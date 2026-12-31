# EP14 Primary Source Forensics — Uber Technologies, Inc. (`UBER`)

- **Episode:** `ep14`
- **Title:** `Where Your $30 Uber Fare Actually Goes`
- **Thumbnail Hook:** `SECRET VAULT` (`SurrealMaterialTransform`, `0%` title overlap, `title.py` `100/100`)
- **Pillar / Evidence Track:** `Company Forensics` / `Track 1` (SEC Form 10-K & Form 10-Q via `edgartools`)
- **YPP Guardrail:** Zero financial advice, zero stock recommendations or price targets; purely forensic business-model and accounting analysis.

---

## 1. Primary Audited SEC Filings Verified

1. **Uber Technologies, Inc. (`UBER`) — FY2025 Form 10-K** (For the Fiscal Year Ended December 31, 2025)
   - **Filing Date:** February 13, 2026
   - **Accession Number:** `0001543151-26-000015`
   - **SEC EDGAR URL:** https://www.sec.gov/Archives/edgar/data/1543151/000154315126000015/0001543151-26-000015-index.htm
2. **Uber Technologies, Inc. (`UBER`) — Q3 2026 Form 10-Q** (For the Quarterly Period Ended September 30, 2026)
   - **Filing Date:** November 4, 2026
   - **Accession Number:** `0001543151-26-000041`
   - **SEC EDGAR URL:** https://www.sec.gov/Archives/edgar/data/1543151/000154315126000041/0001543151-26-000041-index.htm
3. **Lyft, Inc. (`LYFT`) — FY2025 Form 10-K** (Peer Benchmark, Fiscal Year Ended December 31, 2025)
   - **Filing Date:** February 11, 2026
   - **Accession Number:** `0001628280-26-006960`
   - **SEC EDGAR URL:** https://www.sec.gov/Archives/edgar/data/1759509/000162828026006960/0001628280-26-006960-index.htm
4. **DoorDash, Inc. (`DASH`) — FY2025 Form 10-K** (Peer Benchmark, Fiscal Year Ended December 31, 2025)
   - **Filing Date:** May 6, 2026
   - **Accession Number:** `0001792789-26-000035`
   - **SEC EDGAR URL:** https://www.sec.gov/Archives/edgar/data/1792789/000179278926000035/0001792789-26-000035-index.htm

---

## 2. Platform Scale & The `$193.5B` Gross Bookings Split (`UBER` FY2025 10-K, Item 7)

| Metric | FY2023 | FY2024 | FY2025 | YoY Change (24→25) | Q3 2026 (3M / 9M) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Monthly Active Platform Consumers (MAPCs)** | — | 171M | **202M** | `+18%` | **215M** (`+14%` YoY) |
| **Trips** | — | 11,273M (`11.27B`) | **13,567M (`13.57B`)** | `+20%` | **4,061M** in Q3 (`+16%` YoY) |
| **Gross Bookings** | — | `$162,773M` | **`$193,454M` (`$193.45B`)** | `+19%` (`+20%` CC) | **`$59,819M`** in Q3 (`+20%` YoY) |
| **GAAP Revenue** | `$37,281M` | `$43,978M` | **`$52,017M` (`$52.02B`)** | `+18%` | `$14,766M` (Q3) / `$42,160M` (9M) |
| **Implied Driver & Merchant Pass-Through** (`Gross Bookings - Revenue`) | — | `$118,795M` (`73.0%`) | **`$141,437M` (`73.1%`)** | `+19%` | `$45,053M` in Q3 (`75.3%`, incl. UK model shift) |
| **Blended Platform Revenue Margin (`Revenue / Gross Bookings`)** | — | `27.0%` | **`26.9%`** | `-10 bps` | `24.7%` in Q3 (`$1.1B` UK VAT/principal change) |

### Illustrative `$30.00` Blended Platform Transaction Anatomy (Proportional to Audited FY2025 `$193,454M` Gross Bookings — *explicitly labeled as proportional unit illustration of FY2025 platform totals*):
- **`$21.93` (`73.11%`)** → Retained by / passed through to **Drivers & Merchants** (`$141,437M` never recorded as Uber GAAP revenue).
- **`$8.07` (`26.89%`)** → Recorded as **Uber GAAP Revenue** (`$52,017M`):
  - **`$4.86` (`16.20%` of Gross Bookings / `60.25%` of Revenue)** → **Cost of Revenue** (`$31,338M`, led by commercial auto-insurance reserves, payment processing/card fees, and freight carrier payments).
  - **`$2.35` (`7.82%` of Gross Bookings / `29.06%` of Revenue)** → **Platform Operating Expenses** (`$15,114M`: S&M `$4,898M`, R&D `$3,402M`, G&A `$3,241M`, Ops & Support `$2,854M`, D&A `$719M`).
  - **`$0.86` (`2.88%` of Gross Bookings / `10.70%` of Revenue)** → **GAAP Operating Profit** (`$5,565M` Income from operations).

### Segment Breakdown (`UBER` FY2025 Form 10-K, Item 7 & Note 13):
- **Mobility (Rideshare + Financial Partnerships + Journey Ads):**
  - FY2025 Gross Bookings (Q1 `$21,182M` + Q2 `$23,762M` + Q3 `$25,111M` + Q4 `$27,442M`): **`$97,497M` (`$97.50B`)**
  - FY2025 Revenue: **`$29,670M`** (`+18%` YoY vs `$25,087M` in FY24; **`30.4%`** Revenue Margin on Mobility Gross Bookings; `15%` of Mobility Gross Bookings originate or end at an airport).
  - FY2025 Segment Adjusted EBITDA: **`$7,899M`** (`+22%` YoY vs `$6,497M` in FY24).
- **Delivery (Uber Eats + Grocery & Retail + Uber Direct + Sponsored Ads):**
  - FY2025 Gross Bookings (Q1 `$20,377M` + Q2 `$21,734M` + Q3 `$23,322M` + Q4 `$25,431M`): **`$90,864M` (`$90.86B`)**
  - FY2025 Revenue: **`$17,248M`** (`+25%` YoY vs `$13,750M` in FY24; **`19.0%`** Revenue Margin on Delivery Gross Bookings).
  - FY2025 Segment Adjusted EBITDA: **`$3,572M`** (`+45%` YoY vs `$2,471M` in FY24).
- **Freight:**
  - FY2025 Revenue: **`$5,099M`** (`-1%` YoY vs `$5,141M`); Segment Adjusted EBITDA: **`$(33)M`** (improved from `$(74)M`).
- **Corporate G&A and Platform R&D:** `$(2,708)M` in FY25 (`$(2,410)M` in FY24) → Total Consolidated **Adjusted EBITDA: `$8,730M`** (`+35%` YoY vs `$6,484M`).

---

## 3. Twist #1 — The Hidden `$12.46B` → `$13.71B` Captive Insurance Float (`UBER` Balance Sheet, Cash Flow & Schedule II)

Uber operates a **wholly-owned captive insurance subsidiary** alongside third-party reinsurance/indemnification structures to underwrite commercial automobile liability, comprehensive/collision, and uninsured/underinsured motorist coverage on Mobility trips.

### Balance Sheet Insurance Reserves (`$12.46B` in FY25 → `$13.71B` in Q3 2026):
- **As of December 31, 2024:** Short-term `$2,754M` + Long-term `$7,042M` = **`$9,796M` (`$9.80B`)** (`34.1%` of `$28,768M` total liabilities).
- **As of December 31, 2025:** Short-term `$3,387M` + Long-term `$9,076M` = **`$12,463M` (`$12.46B`)** (**`36.96%` / `~37.0%` of Uber's `$33,719M` total liabilities** — larger than Uber's entire `$10,521M` long-term debt!).
- **As of September 30, 2026 (Q3 2026 10-Q):** Short-term `$4,220M` + Long-term `$9,489M` = **`$13,709M` (`$13.71B`)** (`32.6%` of `$42,104M` total liabilities).

### Schedule II — Insurance Reserves Rollforward (Audited 10-K, Item 8 Schedule II):
- **FY2023:** Beginning `$4,754M` + Additions `$3,544M` − Claim Deductions `$(1,526)M` + Other `$214M` = **`$6,986M`**
- **FY2024:** Beginning `$6,986M` + Additions `$4,489M` − Claim Deductions `$(1,696)M` + Other `$17M` = **`$9,796M`**
- **FY2025:** Beginning `$9,796M` + Additions **`$4,879M`** − Claim Deductions **`$(2,421)M`** + Other `$209M` = **`$12,463M`**
  - *Forensic takeaway:* In FY2025 alone, Uber accrued **`$4.88B`** of insurance expense out of fares while paying out **`$2.42B`** in settled claims — retaining **`+$2.66B` in net operating cash flow add-back** (`Accrued insurance reserves: +$2,660M` on the Statement of Cash Flows; `+$7,709M` cumulative cash float across FY23–FY25!).

### Restricted Cash & Bond Float Yield:
- **Restricted Cash + Restricted Investments (Collateral & Captive Portfolio, Dec 31, 2025):**
  - Current restricted cash: `$631M`
  - Non-current restricted cash: `$1,911M`
  - Non-current restricted investments (debt securities / bonds): **`$8,874M`**
  - **Total Restricted Cash & Bond Collateral:** **`$11,416M` (`$11.42B`)** (plus `$7,105M` unrestricted cash, `$528M` short-term investments, and `$9,178M` investments).
  - As of Q3 2026 (`Sep 30, 2026`): `$616M + $1,988M + $8,768M = $11,372M` restricted cash & investments (plus `$9,558M` unrestricted cash).
- **Interest Arbitrage (FY2025 Income Statement):**
  - **Interest Income:** **`+$743M`** (`+$721M` in FY24, `+$484M` in FY23)
  - **Interest Expense on Debt:** **`$(440)M`** (`$(523)M` in FY24)
  - **Net Interest Surplus:** **`+$303M`** — Uber earns more interest on its cash and insurance reserve bond float than it pays on `$10.52B` of corporate debt!

---

## 4. Twist #2 — Paper Profit vs. Operating Profit (`-$4.35B` Tax Benefit in FY25 & Q3 2026 `-92%` Optical Drop)

| Income Statement Line (`$M`) | FY2023 | FY2024 | FY2025 | Q3 2025 (3M) | Q3 2026 (3M) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Revenue** | `$37,281` | `$43,978` | **`$52,017`** | `$13,467` | **`$14,766`** (`+10%`) |
| **Income from Operations (EBIT)** | `$1,110` | `$2,799` | **`$5,565`** (`+99%`) | `$1,113` | **`$1,447`** (`+30%`) |
| **Pre-Tax Income** | `$2,321` | `$4,125` | **`$5,800`** | `$2,620` | `$855` (equity marks `$(616)M`) |
| **Income Tax Provision / (Benefit)** | `$213` | **`$(5,758)`** | **`$(4,346)`** | **`$(4,046)`** | `$244` |
| **GAAP Net Income (Attributable to Uber)** | `$1,887` | `$9,856` | **`$10,053`** | `$6,626` | **`$512`** (`-92%`) |
| **Cash Paid for Income Taxes** | `$234` | `$324` | **`$345`** | — | `$446` (9M 26) |

- **Why Net Income exceeded Pre-Tax Profit by `$4.25B` in FY2025:** Years of startup losses left Uber with `$20,726M` in accumulated deficit at year-end 2024 (`$10,628M` at year-end 2025; `$7,381M` by Q3 2026) and huge net operating loss carryforwards. Once Uber became consistently profitable, GAAP required releasing its **Deferred Tax Asset Valuation Allowance**:
  - **FY2024:** Released **`$7,919M`** from valuation allowance (primarily U.S. federal & state DTAs) → **`$(5,758)M`** net tax benefit.
  - **FY2025:** Released **`$5,021M`** from valuation allowance (**`$5.0B` benefit from Netherlands deferred tax assets**) → **`$(4,346)M`** net tax benefit, lifting `$10,951M` of Deferred Tax Assets onto the balance sheet while cash taxes paid were just **`$345M`**.
- **The Q3 2026 Optical Crash Proof:** In Q3 2026, headline GAAP net income appeared to plunge **`-92%` YoY (`$6,626M → $512M`)** strictly because Q3 2025 included the one-time `$(4,046)M` tax benefit and `$1,426M` investment markups — while **real Operating Income grew `+30%` (`$1,113M → $1,447M`)** and **9M 2026 Operating Income jumped `+39%` (`$3,791M → $5,260M`)**!

---

## 5. Twist #3 — Real Cash Flow, Asset-Light Moat, `Uber One` Lock-In & Peer Comparison

- **Asset-Light Balance Sheet & Free Cash Flow (`UBER` FY2025 10-K):**
  - **Property & Equipment, net:** **`$1,897M`** (`3.07%` of `$61,802M` total assets in FY25; **`$1,816M` / `2.55%` of `$71,067M` assets in Q3 2026**). Drivers own, fuel, depreciate, and maintain the cars.
  - **Operating Cash Flow:** `$3,585M` (FY23) → `$7,137M` (FY24) → **`$10,099M` (FY25, `+42%` YoY)**; `$7,852M` in 9M 2026.
  - **Capital Expenditures (`Purchases of PP&E`):** Only **`$336M`** in FY25 (`0.65%` of revenue!; `$239M` in 9M 2026).
  - **Free Cash Flow:** `$6,895M` (FY24) → **`$9,763M` (`$9.76B` in FY25, `+42%` YoY)**; **`$7,613M`** in 9M 2026 (`+9%` YoY).
  - **Share Repurchases:** **`$6,523M`** in FY25 (up `5.2×` from `$1,252M` in FY24) + **`$4,279M`** in 9M 2026 = **`$10.80B` returned via buybacks in 21 months!**
- **Cross-Platform Lock-In (`Uber One` & Ads, FY2025 10-K Item 1 & Item 7):**
  - **`Uber One` Subscribers:** Reached **`46 million` members** across `30+` countries as of December 31, 2025.
  - **The `> 3×` Cross-Sell Multiplier (Audited MD&A Quote):** *"Consumers who used both Mobility and Delivery generated over three times the Gross Bookings as compared to consumers who used a single offering in countries where both Mobility and Delivery were offered... only approximately one in five eligible consumers uses both."*
  - **Advertising (`Uber Journey Ads` & Sponsored Eats):** Launched October 2022 across Mobility and Delivery to monetize high-intent checkout & in-ride attention with near-zero incremental CapEx.
- **Peer Benchmark (FY2025 Form 10-Ks):**
  - **Uber (`UBER`):** Revenue **`$52.02B`**, GAAP Operating Income **`+$5,565M` (`+10.7%` margin)**, Insurance Reserves **`$12.46B`**.
  - **DoorDash (`DASH`):** Revenue **`$13.72B`**, GAAP Operating Income **`+$723M` (`+5.3%` margin, first full-year GAAP operating profit after `$(38)M` in FY24)**.
  - **Lyft (`LYFT`):** Revenue **`$6.32B`**, GAAP Operating Loss **`-$(188.4)M` (`-3.0%` margin)** — lacks Uber's Delivery cross-sell & global ad scale, yet still carries **`$2.18B` in Insurance Reserves** (`37.9%` of Lyft's `$5.76B` liabilities!).
- **The Autonomous Vehicle Risk Factor (FY2025 10-K & Q3 2026 10-Q Item 1A + Equity Stakes):**
  - Owning zero cars saved Uber from `$100B+` of fleet depreciation when humans drove — **but** Item 1A explicitly warns that if autonomous vehicle developers scale robotaxi networks without Uber's platform, Uber's aggregator position faces existential pressure (meanwhile Uber holds minority stakes/partnerships in `Aurora`, `Waabi`, `Didi`, `Grab`, and `Lucid`, taking an `$802M` unrealized mark loss on `Aurora` and `$155M` on `Lucid` in FY25).
