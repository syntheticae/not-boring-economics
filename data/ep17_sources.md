# Episode 17 Primary Forensic Sources — Toast, Inc. (`TOST`) & Peer POS Platforms

- **Episode ID:** `ep17`
- **Title:** `Why Tip Screens Are Sold at a $220M Loss`
- **Pillar:** `Company Forensics`
- **Primary Evidence Track:** `Track 1 — SEC EDGAR Form 10-K & Form 10-Q (via edgartools)`
- **YPP Guardrail:** Zero financial advice, zero stock recommendations or price targets; strict separation between audited SEC XBRL/filing figures and clearly labeled industry/press context.

---

## 1. Primary Audited SEC Filings — Toast, Inc. (`NYSE: TOST`, CIK `0001650164`)

1. **Toast, Inc. FY2025 Form 10-K** (Fiscal Year Ended December 31, 2025; filed February 18, 2026)
   - **Accession No.:** `0001650164-26-000057`
   - **SEC EDGAR URL:** https://www.sec.gov/Archives/edgar/data/1650164/000165016426000057/0001650164-26-000057-index.html
2. **Toast, Inc. Q3 2026 Form 10-Q** (Quarter & Nine Months Ended September 30, 2026; filed November 4, 2026)
   - **Accession No.:** `0001650164-26-000216`
   - **SEC EDGAR URL:** https://www.sec.gov/Archives/edgar/data/1650164/000165016426000216/0001650164-26-000216-index.html

### A. Revenue, Cost of Revenue & Segment Gross Margins (Audited FY2023–FY2025 + Unaudited 9M 2026, `$ in millions`)

| Line Item | FY2023 | FY2024 | FY2025 | 9M 2026 (YTD Sep 30) | Q3 2026 (3M Sep 30) |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Total Revenue** | **$3,865M** | **$4,960M** | **$6,153M** (`+24.1%`) | **$5,519M** (`+22.1%`) | **$1,981M** (`+21.3%`) |
| 1. `Financial technology solutions` rev | $3,189M (`82.5%`) | $4,053M (`81.7%`) | **$5,037M (`81.9%`)** | **$4,512M (`81.8%`)** | $1,619M (`81.7%`) |
|    - Cost of `Financial technology solutions` | $2,503M | $3,175M | **$3,891M** | $3,461M | $1,239M |
|    - **Fintech Gross Profit** | **$686M** (`21.5%`) | **$878M** (`21.7%`) | **$1,146M (`22.8%`)** | **$1,051M (`23.3%`)** | **$380M (`23.5%`)** |
| 2. `Subscription services` rev | $500M (`12.9%`) | $706M (`14.2%`) | **$936M (`15.2%`)** | **$875M (`15.9%`)** | $317M (`16.0%`) |
|    - Cost of `Subscription services` | $166M | $219M | **$264M** | $191M | $67M |
|    - **Subscription Gross Profit** | **$334M** (`66.8%`) | **$487M** (`69.0%`) | **$672M (`71.8%`)** | **$684M (`78.2%`)** | **$250M (`78.9%`)** |
| 3. `Hardware and professional services` rev | $176M (`4.6%`) | $201M (`4.1%`) | **$180M (`2.9%`)** | **$132M (`2.4%`)** | $45M (`2.3%`) |
|    - Cost of `Hardware & prof. services` | $357M | $371M | **$400M** | **$357M** | $130M |
|    - **Hardware Gross Loss (`Subsidy`)** | **`-$181M` (`-102.8%`)** | **`-$170M` (`-84.6%`)** | **`-$220M` (`-122.2%`)** | **`-$225M` (`-170.5%`)** | **`-$85M` (`-188.9%`)** |
| Amortization of acquired intangibles (COGS) | $5M | $5M | $5M | $4M | $2M |
| **Consolidated GAAP Gross Profit** | **$834M** (`21.6%`) | **$1,190M** (`24.0%`) | **$1,593M (`25.9%`)** | **$1,506M (`27.3%`)** | **$543M (`27.4%`)** |
| **GAAP Operating Income (Loss)** | **`-$287M`** | **`+$16M`** | **`+$292M`** | **`+$427M`** | **`+$165M`** |
| **GAAP Net Income (Loss)** | **`-$246M`** | **`+$19M`** | **`+$342M`** | **`+$449M`** | **`+$169M`** |

- **3-Year Cumulative Hardware Subsidy (FY2023–FY2025):** `-$181M + -$170M + -$220M = -$571M` (plus `-$225M` in 9M 2026 = **`-$796M` across 3.75 years**).
- **Recurring Harvest Ratio (FY2025):** Combined Recurring Gross Profit (`$1,146M` Fintech GP + `$672M` SaaS GP = **`$1,818M`**) is **`8.26×` (`~8.3×`)** the `-$220M` annual hardware & installation loss!

### B. Scale, Gross Payment Volume (`GPV`) & Take-Rate Mechanics (FY2025 10-K & Q3 2026 10-Q)

- **Active Locations:**
  - As of Dec 31, 2025: **`~164,000` Locations** (`+22%` YoY), representing **`~20%` of all U.S. restaurant locations** (per Toast FY2025 Form 10-K Item 1: *"we estimate that U.S. restaurant locations on our platform account for approximately 20% of the U.S. restaurant market"*).
  - As of Sep 30, 2026 (Q3 2026 10-Q): **`~189,000` Locations** (`+21%` YoY).
- **Gross Payment Volume (`GPV`):**
  - FY2024: **`$159.1B`**
  - FY2025: **`$195.1B`** (`+23%` YoY; average `~$1.19M` GPV per location)
  - Trailing 12 Months ended Sep 30, 2026 (Q3 2026 10-Q): **`$225B`** (`$173.8B` in 9M 2026 vs `$143.6B` in 9M 2025; `$61.8B` in Q3 2026 alone).
- **Annualized Recurring Run-Rate (`ARR`):**
  - Dec 31, 2024: `$1,626M` → Dec 31, 2025: **`$2,047M`** (`+26%` YoY) → Sep 30, 2026: **`$2,503M`** (`+24%` YoY).
- **Audited Fintech Take-Rate Math on `$195.1B` FY2025 GPV:**
  - **Gross Fintech Revenue / GPV:** `$5,037M / $195,100M = 2.582%` (**`258 bps`** — includes interchange & card-network fees passed through to issuing banks + Visa/Mastercard, plus Toast's net payment spread and Toast Capital loan fees).
  - **Fintech Cost of Revenue / GPV (Interchange, card networks & processing costs):** `$3,891M / $195,100M = 1.994%` (**`199 bps`**).
  - **Net Fintech Gross Profit / GPV (Toast's net fintech spread incl. Toast Capital):** `$1,146M / $195,100M = 0.587%` (**`59 bps`** — roughly `59 cents` of pure gross profit kept by Toast on every `$100` swiped, after paying banks and card networks!).
  - **Verbatim 10-K GPV-to-Revenue Mechanism (FY2025 Form 10-K, Item 7 MD&A):**
    > *"Gross Payment Volume represents the sum of total dollars processed through the Toast payments platform across Toast Processing Locations in a given period. GPV is a key measure of the scale of our platform, which in turn drives our financial performance. As our customers generate more sales and therefore more GPV, we generally see higher financial technology solutions revenue."*
  - Because `GPV` equals **total dollars processed on the card swipe (food subtotal + tax + digital tip)**, shifting counter-service transactions from `$0` cash-jar tips to **`18% / 20% / 25%`** digital card tips directly expands `GPV` without adding a single extra physical swipe.

### C. `Toast Capital` Embedded Daily-Swipe Lending & Balance Sheet / Cash Flow (FY2025 10-K)

- **Mechanism (FY2025 Form 10-K, Item 1 & Note 4):**
  > *"These loans provide eligible customers with access to financing up to $300 thousand dollars, and loan repayment occurs automatically through a fixed percentage of every payment transaction processed on Toast's platform."*
  > *"In these arrangements, Toast Capital's bank partner originates all loans, and Toast Capital then services the loans using Toast's payments infrastructure to remit a fixed percentage of daily sales to our bank partner until the loan is repaid."*
- **Credit Risk & Cash Generation (FY2025 10-K):**
  - Credit loss expense (Cash Flow Statement): `$64M` (FY23) → `$70M` (FY24) → **`$91M` (FY25)**.
  - Contingent liability for expected credit losses on Toast Capital loan servicing (Dec 31, 2025): **`$46M`** (plus `$71M` restricted cash collateral).
  - Operating Cash Flow: `$135M` (FY23) → `$360M` (FY24) → **`$661M` (FY25)**; CapEx `-$53M` → **Free Cash Flow `$608M`** in FY2025!
  - Balance Sheet Liquidity (Dec 31, 2025): **`$1,991M` (`~$1.99B`)** unrestricted cash & marketable securities (`$1,353M` cash + `$638M` marketable securities), **`$0` long-term bank debt**!

---

## 2. Primary Audited SEC Peer Filings (`Track 1` Benchmarks)

1. **Block, Inc. (`NYSE: XYZ` — Square & Cash App) FY2025 Form 10-K** (filed February 26, 2026)
   - **Accession No.:** `0001628280-26-012254`
   - **SEC EDGAR URL:** https://www.sec.gov/Archives/edgar/data/1512673/000162828026012254/0001628280-26-012254-index.html
   - **Key Audited Metrics:** Total net revenue `$24.19B` (`Commerce enablement` `$11.51B` rev / `$5.35B` cost; `Financial solutions` `$4.18B` rev / `$0.34B` cost; `Bitcoin ecosystem` `$8.50B` rev / `$8.08B` cost); Consolidated Gross Profit `$10.36B`; Operating Income **`$1.71B`**; **Square GPV:** **`$259.6B`** in FY2025 (`$240.8B` FY24, `$227.7B` FY23) across `>4.5M` general-purpose sellers.
2. **Shift4 Payments, Inc. (`NYSE: FOUR` — SkyTab POS) FY2025 Form 10-K** (filed February 27, 2026)
   - **Accession No.:** `0001794669-26-000010`
   - **SEC EDGAR URL:** https://www.sec.gov/Archives/edgar/data/1794669/000179466926000010/0001794669-26-000010-index.html
   - **Key Audited Metrics:** Gross revenue **`$4,180M`** (up from `$3,331M` FY24 & `$2,565M` FY23), Cost of sales `$2,752M`, Operating Income **`$351M`**, Net Income `$147M`; deploys `SkyTab POS` restaurant workstations with low/zero upfront hardware cost bundled with end-to-end payment processing.
3. **Fiserv, Inc. (`NYSE: FISV` — Clover POS) FY2025 Form 10-K** (filed February 19, 2026)
   - **Accession No.:** `0000798354-26-000009`
   - **SEC EDGAR URL:** https://www.sec.gov/Archives/edgar/data/798354/000079835426000009/0000798354-26-000009-index.html
   - **Key Audited Metrics:** Total revenue **`$21,193M`** (`Processing and services` `$16,879M`, `Product` `$4,314M`), Operating Income **`$5,818M`** (`27.5%` operating margin); operates `Clover` POS & `Clover Capital` merchant cash advances.

---

## 3. Clearly Labeled Industry, Behavioral & Regulatory Context (Non-10-K Line Items)

- **Toast's July 2024 `$0.99` Order Processing Fee Reversal *(Press / Official Company Blog History — NOT a current 10-K fee)*:** In late June / July 2024, Toast introduced a `$0.99` consumer fee on online orders `>= $10` placed through Toast platforms; following widespread restaurant operator backlash and scrutiny, Toast officially canceled and removed the `$0.99` fee in July 2024 within weeks, reinforcing why invisible percentage take-rates on merchant GPV face far less friction than visible `$0.99` consumer line items.
- **Choice Architecture & Digital Tipping Uplift *(Behavioral Economics / Industry Data — NOT a Toast 10-K disclosure)*:** Peer-reviewed default-option research (Haggag & Paci, *American Economic Journal: Applied Economics*, 2014, NYC taxi touchscreen preset study showing higher default tip buttons raised average tips by `>10%`) and public POS industry benchmarks (Square / Toast Restaurant Trends reports showing quick-service / counter-service card transactions carry digital tips on roughly `~45–50%+` of orders averaging `~15–16%` when prompted vs near-zero on unprompted cash/legacy terminals). Always label `$5.00 coffee + $1.25 (25%) tip = $6.25` swipe breakdowns as **illustrative checkout math applying Toast's audited `2.58%` gross / `0.59%` net fintech rates**, never as a printed Form 10-K line item.
- **U.S. Tipped Wage Baseline *(U.S. Department of Labor WHD — Official Federal Baseline)*:** Federal FLSA minimum cash wage for tipped employees remains **`$2.13/hour`** (unchanged since 1991, provided tips bring total pay to at least the `$7.25/hr` federal minimum wage, with higher state floors in states like CA/NY/WA), explaining why restaurant owners actively keep `18% / 20% / 25%` preset screens enabled to recruit and retain counter staff without raising menu sticker prices.
