---
name: sec-10k-forensics
description: Free ($0) SEC EDGAR Form 10-K / 20-F quantitative verification playbook using edgartools for Not Boring Economics episodes. Use whenever auditing a public company's revenue, margins, membership/deferred revenue, DIO/DPO working capital float, or peer comparisons before drafting a script.
---

# SEC 10-K Forensics (`edgartools`, `$0`)

Use this skill in **Step 1** of `nbe-pipeline` before writing any financial claim into a script.

## 1. Setup & Identity
SEC EDGAR requires a descriptive User-Agent email (`edgartools` handles it via `set_identity`):

```python
from edgar import Company, set_identity
set_identity("NotBoringEconomics research@notboringeconomics.example")
```

Install once on Remote Linux via `scripts/bootstrap_remote_env.sh` (`pip install edgartools`).

## 2. Pull Latest Audited Form 10-K / 20-F
```python
co = Company("COST")  # e.g. DAL, UAL, AAL, SBUX, MCD, NKE, LYV, ABNB
filing = co.get_filings(form="10-K").latest()
print(filing.filing_date, filing.accession_no, filing.homepage_url)

fin = filing.obj().financials
print(fin.income_statement())
print(fin.balance_sheet())
print(fin.cash_flow_statement())
```

## 3. Forensic Ratios to Extract (Always Cite Fiscal Year End!)
1. **Revenue Split & Gross Margin:** Merchandise/core product vs recurring fees/loyalty/high-margin segments.
2. **Operating Income Decomposition:** Compare operating profit WITH vs WITHOUT the hidden profit engine (e.g., membership fees, credit-card loyalty sales, franchise royalties).
3. **Working-Capital Float (Cash Conversion Cycle):**
   - `DIO = (Average Inventory / COGS) * 365`
   - `DPO = (Average Accounts Payable / COGS) * 365`
   - Add **Deferred Revenue / Air Traffic Liability / Loyalty Liability** from the Balance Sheet to quantify zero-interest customer float.
4. **Peer Benchmark:** Always pull 2–3 public peers' latest 10-Ks for side-by-side comparison (`PnLStatement` / `MarkerChart`).

## 4. Truthfulness & Compliance Rules
- **Audited 10-K Fact vs. Press/Interview Lore:** Explicitly label quotes, founder stories, or unreported plant CapEx as *"reported in interviews / trade press — NOT a printed 10-K line item"*.
- Record exact URLs, accession numbers, and fiscal year-end dates inside `data/<ep>_sources.md` (and copy core links into the YouTube description `PRIMARY SOURCES` block).
- Never frame forensic metrics as stock recommendations, price targets, or investment advice.
