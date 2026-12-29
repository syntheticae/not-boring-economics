#!/usr/bin/env python3
"""Not Boring Economics — Reusable $0 SEC EDGAR 10-K/10-Q Audit CLI (`edgartools`).

Fetches the latest Form 10-K (with 20-F fallback) and Form 10-Q in parallel for a
primary ticker plus up to 3 peers, extracting accession numbers, EDGAR filing URLs,
fiscal period dates, revenue, operating income/margin, deferred/stored-value
liabilities, cash/debt, and 3-year trends into clean JSON + concise markdown tables
ready for `data/<ep>_sources.md`.

Usage:
  python3 scripts/sec_audit.py --ticker SBUX --peers MCD,CMG --out out/ep26_sec_dump.json --md-out out/ep26_sec_table.md
"""

from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
import json
import math
import os
import re
from pathlib import Path
from typing import Any

DEFAULT_IDENTITY = "NotBoringEconomics research@notboringeconomics.example"

REV_CONCEPTS = (
    "us-gaap_RevenueFromContractWithCustomerExcludingAssessedTax",
    "us-gaap_Revenues",
    "us-gaap_SalesRevenueNet",
    "us-gaap_RevenueFromContractWithCustomerIncludingAssessedTax",
    "ifrs-full_Revenue",
)
OPINC_CONCEPTS = (
    "us-gaap_OperatingIncomeLoss",
    "ifrs-full_ProfitLossFromOperatingActivities",
)
NETINC_CONCEPTS = (
    "us-gaap_NetIncomeLoss",
    "us-gaap_ProfitLoss",
    "ifrs-full_ProfitLoss",
)
CASH_CONCEPTS = (
    "us-gaap_CashAndCashEquivalentsAtCarryingValue",
    "us-gaap_CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents",
    "ifrs-full_CashAndCashEquivalents",
)
ST_DEBT_CONCEPTS = (
    "us-gaap_ShortTermBorrowings",
    "us-gaap_CommercialPaper",
    "us-gaap_LongTermDebtCurrent",
    "us-gaap_DebtCurrent",
    "us-gaap_LongTermDebtAndCapitalLeaseObligationsCurrent",
)
LT_DEBT_CONCEPTS = (
    "us-gaap_LongTermDebtNoncurrent",
    "us-gaap_LongTermDebt",
    "us-gaap_LongTermDebtAndCapitalLeaseObligations",
)
DEFERRED_RE = re.compile(
    r"(deferred\s*revenue|stored\s*value|unearned|gift\s*card|contractwithcustomerliability"
    r"|air\s*traffic\s*liability|loyalty|membership\s*fee\s*deferred|funds\s*payable)",
    re.I,
)


def _to_float(val: Any) -> float | None:
    if val is None:
        return None
    try:
        f = float(val)
        return None if (math.isnan(f) or math.isinf(f)) else f
    except Exception:
        return None


def _pct(num: float | None, den: float | None) -> float | None:
    if num is None or den is None or den == 0:
        return None
    return round((num / den) * 100.0, 2)


def _fmt_money(val: float | None) -> str:
    if val is None:
        return "n/a"
    sign = "-" if val < 0 else ""
    av = abs(val)
    if av >= 1e9:
        return f"{sign}${av / 1e9:.2f}B"
    if av >= 1e6:
        return f"{sign}${av / 1e6:,.1f}M"
    if av >= 1e3:
        return f"{sign}${av / 1e3:,.1f}K"
    return f"{sign}${av:,.0f}"


def _fmt_pct(val: float | None) -> str:
    return "n/a" if val is None else f"{val:.1f}%"


def _clean_df(stmt: Any):
    if stmt is None or not hasattr(stmt, "to_dataframe"):
        return None, []
    df = stmt.to_dataframe()
    if df is None or df.empty:
        return None, []
    if "dimension" in df.columns:
        df = df[df["dimension"] == False]  # noqa: E712
    if "abstract" in df.columns:
        df = df[df["abstract"] == False]  # noqa: E712
    val_cols = [c for c in df.columns if re.match(r"^\d{4}-\d{2}-\d{2}", str(c))]
    return df, val_cols


def _find_row(df: Any, concepts: tuple[str, ...], label_re: str | None = None):
    if df is None or df.empty:
        return None
    con_col = df["concept"].astype(str) if "concept" in df.columns else None
    if con_col is not None:
        for c in concepts:
            hit = df[con_col == c]
            if not hit.empty:
                return hit.iloc[0]
    if label_re and "label" in df.columns:
        hit = df[df["label"].astype(str).str.contains(label_re, case=False, regex=True, na=False)]
        if not hit.empty:
            return hit.iloc[0]
    return None


def _extract_bs_lines(bs_df: Any, val_cols: list[str]) -> dict[str, Any]:
    out: dict[str, Any] = {
        "cashAndEquivalents": None,
        "shortTermDebt": None,
        "longTermDebt": None,
        "totalDebt": None,
        "deferredCurrentTotal": None,
        "deferredNoncurrentTotal": None,
        "deferredAndStoredValueLiabilities": [],
    }
    if bs_df is None or not val_cols:
        return out
    c0 = val_cols[0]
    c1 = val_cols[1] if len(val_cols) > 1 else None

    cash_row = _find_row(bs_df, CASH_CONCEPTS, r"^cash\s+and\s+(cash\s+)?equivalents$")
    if cash_row is not None:
        out["cashAndEquivalents"] = _to_float(cash_row[c0])

    # Debt lines: sum distinct short-term / current-portion lines without double-counting DebtCurrent
    st_parts: list[float] = []
    seen_st: set[str] = set()
    for concept in ST_DEBT_CONCEPTS:
        if concept == "us-gaap_DebtCurrent" and st_parts:
            continue
        row = _find_row(bs_df, (concept,))
        if row is not None and concept not in seen_st:
            v = _to_float(row[c0])
            if v is not None:
                st_parts.append(v)
                seen_st.add(concept)
    if st_parts:
        out["shortTermDebt"] = sum(st_parts)

    lt_row = _find_row(bs_df, LT_DEBT_CONCEPTS, r"^long[- ]term\s+debt$")
    if lt_row is not None:
        out["longTermDebt"] = _to_float(lt_row[c0])

    if out["shortTermDebt"] is not None or out["longTermDebt"] is not None:
        out["totalDebt"] = (out["shortTermDebt"] or 0.0) + (out["longTermDebt"] or 0.0)

    # Deferred / stored-value / unearned revenue liabilities (exclude deferred income taxes)
    def_items: list[dict[str, Any]] = []
    def_cur, def_noncur = 0.0, 0.0
    has_cur, has_noncur = False, False
    for _, row in bs_df.iterrows():
        concept = str(row.get("concept") or "")
        label = str(row.get("label") or "").strip()
        hay = f"{concept} {label}"
        if "tax" in hay.lower():
            continue
        if not DEFERRED_RE.search(hay):
            continue
        v0 = _to_float(row[c0])
        v1 = _to_float(row[c1]) if c1 else None
        if v0 is None and v1 is None:
            continue
        is_noncur = ("noncurrent" in concept.lower()) or ("long-term" in label.lower()) or ("nestle" in label.lower())
        def_items.append({
            "concept": concept,
            "label": label,
            "classification": "noncurrent" if is_noncur else "current",
            "latestValue": v0,
            "priorValue": v1,
        })
        if v0 is not None:
            if is_noncur:
                def_noncur += v0
                has_noncur = True
            else:
                def_cur += v0
                has_cur = True

    out["deferredAndStoredValueLiabilities"] = def_items
    out["deferredCurrentTotal"] = def_cur if has_cur else None
    out["deferredNoncurrentTotal"] = def_noncur if has_noncur else None
    return out


def _extract_filing_pack(filing: Any, include_trend: bool = False) -> tuple[dict[str, Any], list[str]]:
    diags: list[str] = []
    pack: dict[str, Any] = {
        "form": str(getattr(filing, "form", "")),
        "filingDate": str(getattr(filing, "filing_date", "")),
        "periodEndDate": str(getattr(filing, "report_date", "")),
        "accessionNumber": str(getattr(filing, "accession_no", "")),
        "edgarUrl": str(getattr(filing, "homepage_url", "")),
        "metrics": {},
    }
    try:
        fin = filing.obj().financials
    except Exception as exc:
        diags.append(f"{pack['form']} financials unavailable: {str(exc)[:140]}")
        return pack, diags

    raw_metrics: dict[str, Any] = {}
    try:
        raw_metrics = fin.get_financial_metrics() or {}
    except Exception as exc:
        diags.append(f"{pack['form']} get_financial_metrics error: {str(exc)[:120]}")

    is_df, is_cols = None, []
    try:
        is_df, is_cols = _clean_df(fin.income_statement())
    except Exception as exc:
        diags.append(f"{pack['form']} income_statement error: {str(exc)[:120]}")

    bs_df, bs_cols = None, []
    try:
        bs_df, bs_cols = _clean_df(fin.balance_sheet())
    except Exception as exc:
        diags.append(f"{pack['form']} balance_sheet error: {str(exc)[:120]}")

    rev = _to_float(raw_metrics.get("revenue"))
    opinc = _to_float(raw_metrics.get("operating_income"))
    netinc = _to_float(raw_metrics.get("net_income"))
    rev_row = _find_row(is_df, REV_CONCEPTS, r"^(total|net)?\s*revenues?$")
    op_row = _find_row(is_df, OPINC_CONCEPTS, r"^operating\s+income")
    net_row = _find_row(is_df, NETINC_CONCEPTS, r"^net\s+(income|earnings)")

    if is_cols:
        if rev is None and rev_row is not None:
            rev = _to_float(rev_row[is_cols[0]])
        if opinc is None and op_row is not None:
            opinc = _to_float(op_row[is_cols[0]])
        if netinc is None and net_row is not None:
            netinc = _to_float(net_row[is_cols[0]])

    bs_lines = _extract_bs_lines(bs_df, bs_cols)
    pack["metrics"] = {
        "revenue": rev,
        "operatingIncome": opinc,
        "operatingMarginPct": _pct(opinc, rev),
        "netIncome": netinc,
        "netMarginPct": _pct(netinc, rev),
        "operatingCashFlow": _to_float(raw_metrics.get("operating_cash_flow")),
        "capitalExpenditures": _to_float(raw_metrics.get("capital_expenditures")),
        "freeCashFlow": _to_float(raw_metrics.get("free_cash_flow")),
        "totalAssets": _to_float(raw_metrics.get("total_assets")),
        "stockholdersEquity": _to_float(raw_metrics.get("stockholders_equity")),
        **bs_lines,
    }
    for key in ("revenue", "operatingIncome", "cashAndEquivalents"):
        if pack["metrics"].get(key) is None:
            diags.append(f"{pack['form']} missing XBRL line: {key}")

    if include_trend and is_cols:
        trend: list[dict[str, Any]] = []
        for idx, col in enumerate(is_cols[:3]):
            r_val = _to_float(rev_row[col]) if rev_row is not None else (rev if idx == 0 else None)
            o_val = _to_float(op_row[col]) if op_row is not None else (opinc if idx == 0 else None)
            n_val = _to_float(net_row[col]) if net_row is not None else (netinc if idx == 0 else None)
            trend.append({
                "period": str(col),
                "revenue": r_val,
                "operatingIncome": o_val,
                "operatingMarginPct": _pct(o_val, r_val),
                "netIncome": n_val,
            })
        for i in range(len(trend) - 1):
            cur_r, prev_r = trend[i]["revenue"], trend[i + 1]["revenue"]
            trend[i]["yoyRevenuePct"] = _pct(cur_r - prev_r, prev_r) if (cur_r is not None and prev_r) else None
        if trend:
            trend[-1]["yoyRevenuePct"] = None
        pack["threeYearTrend"] = trend

    return pack, diags


def audit_ticker(ticker: str, role: str) -> dict[str, Any]:
    from edgar import Company

    tk = ticker.strip().upper()
    rec: dict[str, Any] = {
        "ticker": tk,
        "role": role,
        "ok": False,
        "companyName": None,
        "cik": None,
        "fiscalYearEnd": None,
        "latestAnnual": None,
        "latestQuarterly": None,
        "diagnostics": [],
    }
    try:
        co = Company(tk)
        rec["companyName"] = str(getattr(co, "name", "") or tk)
        cik_raw = getattr(co, "cik", None)
        rec["cik"] = f"{int(cik_raw):010d}" if cik_raw is not None else None
        rec["fiscalYearEnd"] = str(getattr(co, "fiscal_year_end", "") or "") or None
    except Exception as exc:
        rec["diagnostics"].append(f"Company lookup failed for {tk}: {str(exc)[:160]}")
        return rec

    # Latest Annual (10-K, fallback 20-F for foreign private issuers like RACE)
    annual_filing = None
    for form in ("10-K", "20-F"):
        try:
            f = co.get_filings(form=form).latest()
            if f is not None:
                annual_filing = f
                break
        except Exception as exc:
            rec["diagnostics"].append(f"{form} lookup error: {str(exc)[:120]}")

    if annual_filing is not None:
        pack, diags = _extract_filing_pack(annual_filing, include_trend=True)
        rec["latestAnnual"] = pack
        rec["diagnostics"].extend(diags)
        rec["ok"] = True
    else:
        rec["diagnostics"].append("No Form 10-K or 20-F found")

    # Latest Quarterly (10-Q)
    try:
        q_filing = co.get_filings(form="10-Q").latest()
        if q_filing is not None:
            q_pack, q_diags = _extract_filing_pack(q_filing, include_trend=False)
            ann_end = (rec["latestAnnual"] or {}).get("periodEndDate") or ""
            q_pack["isNewerThanAnnual"] = bool(q_pack.get("periodEndDate") and ann_end and q_pack["periodEndDate"] > ann_end)
            rec["latestQuarterly"] = q_pack
            rec["diagnostics"].extend(q_diags)
    except Exception as exc:
        rec["diagnostics"].append(f"10-Q lookup error: {str(exc)[:120]}")

    return rec


def render_markdown(payload: dict[str, Any]) -> str:
    primary = payload["primary"]
    peers = payload["peers"]
    all_rows = [primary] + peers
    lines: list[str] = [
        f"# SEC EDGAR Forensic Audit — {primary.get('companyName') or primary['ticker']} (`{primary['ticker']}`)",
        "",
        f"> Generated `{payload['generatedUtc']}` via `scripts/sec_audit.py` (`edgartools`, $0). Verify qualitative footnotes directly in the linked official EDGAR filings before citing.",
        "",
        "## 1. Audited Primary SEC Filings",
        "",
        "| Company (Ticker) | Form | Period Ended | Filed Date | Accession Number | Official SEC URL |",
        "| :--- | :--- | :--- | :--- | :--- | :--- |",
    ]
    for item in all_rows:
        name = item.get("companyName") or item["ticker"]
        tk = item["ticker"]
        for key in ("latestAnnual", "latestQuarterly"):
            f = item.get(key)
            if not f:
                continue
            note = " *(pre-10K)*" if (key == "latestQuarterly" and not f.get("isNewerThanAnnual")) else ""
            lines.append(
                f"| **{name}** (`{tk}`) | {f['form']}{note} | {f['periodEndDate']} | {f['filingDate']} | `{f['accessionNumber']}` | {f['edgarUrl']} |"
            )

    lines.extend([
        "",
        "## 2. Latest Annual Peer Comparison",
        "",
        "| Ticker | FY End | Revenue | Op Income | Op Margin | Cash | Total Debt | Deferred / Stored-Value (Cur / Noncur) |",
        "| :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |",
    ])
    for item in all_rows:
        ann = item.get("latestAnnual") or {}
        m = ann.get("metrics") or {}
        def_str = f"{_fmt_money(m.get('deferredCurrentTotal'))} / {_fmt_money(m.get('deferredNoncurrentTotal'))}"
        lines.append(
            f"| `{item['ticker']}` | {ann.get('periodEndDate') or 'n/a'} | {_fmt_money(m.get('revenue'))} | "
            f"{_fmt_money(m.get('operatingIncome'))} | {_fmt_pct(m.get('operatingMarginPct'))} | "
            f"{_fmt_money(m.get('cashAndEquivalents'))} | {_fmt_money(m.get('totalDebt'))} | {def_str} |"
        )

    trend = ((primary.get("latestAnnual") or {}).get("threeYearTrend")) or []
    if trend:
        lines.extend([
            "",
            f"## 3. `{primary['ticker']}` 3-Year Audited Trend",
            "",
            "| Fiscal Period | Revenue | YoY | Op Income | Op Margin | Net Income |",
            "| :--- | ---: | ---: | ---: | ---: | ---: |",
        ])
        for row in trend:
            lines.append(
                f"| {row['period']} | {_fmt_money(row.get('revenue'))} | {_fmt_pct(row.get('yoyRevenuePct'))} | "
                f"{_fmt_money(row.get('operatingIncome'))} | {_fmt_pct(row.get('operatingMarginPct'))} | {_fmt_money(row.get('netIncome'))} |"
            )

    lines.extend(["", "## 4. Deferred / Stored-Value Lines & Diagnostics", ""])
    for item in all_rows:
        ann_m = ((item.get("latestAnnual") or {}).get("metrics")) or {}
        defs = ann_m.get("deferredAndStoredValueLiabilities") or []
        if defs:
            detail = "; ".join(
                f"{d['label']} ({d['classification']}): {_fmt_money(d['latestValue'])}" for d in defs[:4]
            )
            lines.append(f"- **`{item['ticker']}` Deferred/Float:** {detail}")
        if item.get("diagnostics"):
            lines.append(f"- **`{item['ticker']}` Diagnostics:** {'; '.join(item['diagnostics'][:3])}")
    return "\n".join(lines).strip() + "\n"


def main() -> None:
    ap = argparse.ArgumentParser(description="Not Boring Economics Reusable $0 SEC EDGAR Audit CLI")
    ap.add_argument("--ticker", required=True, help="Primary public ticker (e.g. SBUX)")
    ap.add_argument("--peers", default="", help="Comma-separated peer tickers, max 3 (e.g. MCD,CMG)")
    ap.add_argument("--out", required=True, type=Path, help="Output JSON dump path")
    ap.add_argument("--md-out", type=Path, default=None, help="Optional concise markdown summary path")
    args = ap.parse_args()

    from edgar import set_identity

    identity = os.environ.get("SEC_EDGAR_IDENTITY") or os.environ.get("EDGAR_IDENTITY") or DEFAULT_IDENTITY
    set_identity(identity)

    primary_tk = args.ticker.strip().upper()
    peer_list: list[str] = []
    for raw in args.peers.split(","):
        tk = raw.strip().upper()
        if tk and tk != primary_tk and tk not in peer_list:
            peer_list.append(tk)
    peer_list = peer_list[:3]

    jobs = [(primary_tk, "primary")] + [(p, "peer") for p in peer_list]
    with ThreadPoolExecutor(max_workers=min(4, len(jobs))) as pool:
        results = list(pool.map(lambda item: audit_ticker(item[0], item[1]), jobs))

    payload = {
        "schemaVersion": 1,
        "generatedUtc": datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z"),
        "primaryTicker": primary_tk,
        "peerTickers": peer_list,
        "ok": bool(results and results[0].get("ok")),
        "primary": results[0],
        "peers": results[1:],
    }

    args.out.parent.mkdir(parents=True, exist_ok=True)
    tmp_json = args.out.with_suffix(args.out.suffix + ".tmp")
    tmp_json.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    os.replace(tmp_json, args.out)

    if args.md_out is not None:
        args.md_out.parent.mkdir(parents=True, exist_ok=True)
        tmp_md = args.md_out.with_suffix(args.md_out.suffix + ".tmp")
        tmp_md.write_text(render_markdown(payload), encoding="utf-8")
        os.replace(tmp_md, args.md_out)

    print(
        json.dumps(
            {
                "ok": payload["ok"],
                "out": str(args.out),
                "mdOut": str(args.md_out) if args.md_out else None,
                "tickers": [
                    {
                        "ticker": r["ticker"],
                        "role": r["role"],
                        "ok": r["ok"],
                        "annualForm": (r["latestAnnual"] or {}).get("form"),
                        "annualEnd": (r["latestAnnual"] or {}).get("periodEndDate"),
                        "revenue": ((r["latestAnnual"] or {}).get("metrics") or {}).get("revenue"),
                        "opMarginPct": ((r["latestAnnual"] or {}).get("metrics") or {}).get("operatingMarginPct"),
                        "diagnosticsCount": len(r["diagnostics"]),
                    }
                    for r in results
                ],
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
