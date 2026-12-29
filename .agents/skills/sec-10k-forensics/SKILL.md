---
name: sec-10k-forensics
description: >-
  Free ($0) SEC EDGAR Form 10-K / 20-F / 10-Q verification playbook using
  `scripts/sec_audit.py` and `edgartools` for Not Boring Economics Track 1 episodes.
  Use whenever auditing revenue, margins, deferred/stored-value float, cash/debt,
  or peer benchmarks before scripting.
---

# SEC 10-K Forensics (`scripts/sec_audit.py` + `edgartools`, `$0`)

Run in **Wave 1** of any Track 1 (`Company Forensics`) episode before scripting financial claims.

## 1. Fast Parallel EDGAR Audit CLI (Run First)
`scripts/sec_audit.py` pulls the latest Form `10-K` (with `20-F` fallback) and `10-Q` in parallel for the primary ticker + up to 3 peers (`ThreadPoolExecutor(max_workers=4)`), reading SEC User-Agent from `SEC_EDGAR_IDENTITY` (or default studio identity):

```bash
python3 scripts/sec_audit.py \
  --ticker SBUX --peers MCD,CMG \
  --out out/epXX_sec_dump.json \
  --md-out out/epXX_sec_table.md
```

Outputs exact accession numbers, EDGAR URLs, fiscal period end dates, revenue, operating income/margin, cash/debt, deferred/stored-value liabilities, and a 3-year audited trend in JSON + concise markdown tables.

## 2. Targeted Footnotes (Only When Thesis Requires Deeper Detail)
Use `edgartools` selectively for disclosures outside top-level XBRL (e.g., breakage revenue, segment margins, working-capital float: `DIO = (Avg Inventory / COGS) * 365`, `DPO = (Avg AP / COGS) * 365`).

## 3. Source Ledger Discipline (`data/<ep>_sources.md`) & YPP Rules
- **Budget:** Keep `data/<ep>_sources.md` **`<= 8 KB`** with **`6–10` primary URLs** (paste `out/epXX_sec_table.md` + verified footnote bullets; never dump raw XBRL walls).
- **Fact vs. Lore:** Explicitly label press quotes/anecdotes as *trade press / historical record — not a 10-K line item*. Always cite fiscal period end dates + accession numbers.
- **Zero Financial Advice:** Pure corporate accounting forensics — never price targets or buy/sell framing.
