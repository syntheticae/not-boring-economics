# EP23 Primary Source Forensic Audit — How McDonald's Makes $10.4B on Rent

**Episode:** `ep23` | **Pillar:** Company Forensics | **Evidence Track:** Track 1 (Audited SEC Form 10-K / 10-Q via `edgartools`)
**Primary Ticker:** `MCD` (McDonald's Corporation, CIK `0000063908`)
**Peer Tickers Audited:** `CMG` (Chipotle), `YUM` (Yum! Brands), `QSR` (Restaurant Brands International), `DPZ` (Domino's Pizza), `WEN` (Wendy's)
**YPP & Editorial Guardrail:** Standard bright daylight editorial; zero financial, stock-picking, or investment advice framing; strictly separate audited SEC Form 10-K/10-Q figures from press commentary and historical lore.

---

## 1. Audited Primary Filings (SEC EDGAR — Verified via `edgartools`, $0)

| Entity | Filing | Period Ended | Filed Date | Accession Number | Official SEC URL |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **McDonald's Corp (`MCD`)** | FY2025 Form 10-K | Dec 31, 2025 | Feb 24, 2026 | `0000063908-26-000035` | https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/0000063908-26-000035-index.html |
| **McDonald's Corp (`MCD`)** | Q3 2026 Form 10-Q | Sep 30, 2026 | Nov 6, 2026 | `0000063908-26-000083` | https://www.sec.gov/Archives/edgar/data/63908/000006390826000083/0000063908-26-000083-index.html |
| **McDonald's Corp (`MCD`)** | FY2021 Form 10-K | Dec 31, 2021 | Feb 24, 2022 | `0000063908-22-000011` | https://www.sec.gov/Archives/edgar/data/63908/000006390822000011/0000063908-22-000011-index.html |
| **McDonald's Corp (`MCD`)** | FY2020 Form 10-K | Dec 31, 2020 | Feb 23, 2021 | `0000063908-21-000013` | https://www.sec.gov/Archives/edgar/data/63908/000006390821000013/0000063908-21-000013-index.html |
| **McDonald's Corp (`MCD`)** | FY2018 Form 10-K | Dec 31, 2018 | Feb 22, 2019 | `0000063908-19-000010` | https://www.sec.gov/Archives/edgar/data/63908/000006390819000010/0000063908-19-000010-index.html |
| **McDonald's Corp (`MCD`)** | FY2015 Form 10-K | Dec 31, 2015 | Feb 25, 2016 | `0000063908-16-000103` | https://www.sec.gov/Archives/edgar/data/63908/000006390816000103/0000063908-16-000103-index.html |
| **McDonald's Corp (`MCD`)** | Nov 10, 2015 Investor Release (REIT Rejection & Turnaround) | Nov 10, 2015 | Nov 10, 2015 | Form 8-K Exhibit 99.1 | https://corporate.mcdonalds.com/content/dam/sites/corp/nfl/pdf/McDonalds_Executing_the_Turnaround_Plan.pdf |
| **Chipotle Mexican Grill (`CMG`)** | FY2025 Form 10-K | Dec 31, 2025 | Feb 4, 2026 | `0001058090-26-000009` | https://www.sec.gov/Archives/edgar/data/1058090/000105809026000009/0001058090-26-000009-index.html |
| **Yum! Brands (`YUM`)** | FY2025 Form 10-K | Dec 31, 2025 | Feb 20, 2026 | `0001041061-26-000084` | https://www.sec.gov/Archives/edgar/data/1041061/000104106126000084/0001041061-26-000084-index.html |
| **Restaurant Brands Int'l (`QSR`)** | FY2025 Form 10-K | Dec 31, 2025 | Feb 20, 2026 | `0001618756-26-000017` | https://www.sec.gov/Archives/edgar/data/1618756/000161875626000017/0001618756-26-000017-index.html |
| **Domino's Pizza (`DPZ`)** | FY2025 Form 10-K | Dec 28, 2025 | Feb 23, 2026 | `0001193125-26-062321` | https://www.sec.gov/Archives/edgar/data/1286681/000119312526062321/0001193125-26-062321-index.html |
| **The Wendy's Co. (`WEN`)** | FY2025 Form 10-K | Dec 28, 2025 | Feb 23, 2026 | `0000030697-26-000009` | https://www.sec.gov/Archives/edgar/data/30697/000003069726000009/0000030697-26-000009-index.html |

---

## 2. McDonald's Audited Revenue & Margin Decomposition (FY2025 10-K + Q3 2026 10-Q)

### A. Revenue Mix ($ Millions)
- **Systemwide Sales (FY2025):** `$139,365M` (reported as `$139.4B`; `+7%` YoY)
  - Franchised systemwide sales: `$129,675M` (`$93,761M` conventional franchised + `$22,451M` developmental licensed + `$13,463M` foreign affiliated)
  - Company-owned & operated restaurant sales: `$9,690M`
- **Total Consolidated Revenues (FY2025):** **`$26,885M`** (FY24: `$25,920M`; FY23: `$25,494M`)
  - **Revenues from franchised restaurants:** **`$16,548M`** (`61.6%` of total revenue)
    - **Rents:** **`$10,442M`** (`38.8%` of total revenue, `63.1%` of franchised revenue; FY24: `$10,017M`; FY23: `$9,840M`) — **McDonald's #1 revenue line!**
    - **Royalties:** **`$6,018M`** (`22.4%` of total revenue; FY24: `$5,606M`; FY23: `$5,531M`)
    - **Initial fees:** **`$88M`** (FY24: `$92M`; FY23: `$66M`)
  - **Sales by Company-owned and operated restaurants:** **`$9,690M`** (`36.0%` of total revenue; FY24: `$9,782M`; FY23: `$9,742M`)
  - **Other revenues** (tech/digital recovery fees + brand licensing): **`$647M`** (`2.4%`)
- **Nine Months Ended Sept 30, 2026 (Q3 2026 10-Q):**
  - Total revenues: `$20,773M` (vs `$19,876M` in 9M 2025)
  - Franchised revenues: `$12,887M` → **Rents `$8,069M`** (vs `$7,752M` 9M 2025), **Royalties `$4,757M`**, Initial fees `$60M`
  - Company-owned sales: `$7,322M` (expenses `$6,258M` → `14.5%` margin)
  - Franchised occupancy expenses: `$2,042M` (`84.2%` franchised margin)
  - Operating income: `$9,887M` (`47.6%` operating margin!)

### B. The Margin Chasm (FY2025 Audited, $ Millions)
| Business Line | Revenue | Direct Costs | Restaurant Margin ($) | Restaurant Margin (%) | Share of Margin Dollars |
| :--- | ---: | ---: | ---: | ---: | ---: |
| **Franchised (Rent + Royalties + Fees)** | `$16,548M` | `$2,618M` (occupancy: leases + depr.) | **`$13,930M`** | **`84.2%`** | **`90.7%`** ("approx. 90%" in MD&A) |
| **Company-Owned Burger Stores** | `$9,690M` | `$8,269M` (Food/Paper `$3,006M` + Payroll `$2,905M` + Occupancy/Other `$2,358M`) | **`$1,422M`** | **`14.7%`** | **`9.3%`** |
| **Consolidated Operating Income** | `$26,885M` | `$14,492M` total opex | **`$12,393M`** | **`46.1%`** op margin | Net income: `$8,563M` (`31.9%`) |

- U.S. Company-owned restaurant margin fell **-14% YoY** in FY2025 (`$488M` FY23 → `$417M` FY24 → `$360M` FY25), while U.S. Franchised margin rose **+3% YoY** to **`$6,078M`**!

---

## 3. Real Estate Balance Sheet, Ownership Reality & Rent Mechanics (FY2025 10-K, pp. 3, 20, 52–54)

### A. Store Structure Myth-Bust (Dec 31, 2025 vs Sept 30, 2026)
- **Total Systemwide Restaurants (Dec 31, 2025):** **`45,356`** (`46,554` at Sept 30, 2026) across 100+ countries:
  - **Conventional Franchised (pay McDonald's RENT + royalty):** **`22,570`** (`49.8%` of global stores; `22,930` at Q3 2026)
  - **Developmental Licensed (royalty only; licensee holds real estate):** **`9,675`** (`21.3%`; `9,952` at Q3 2026)
  - **Foreign Affiliated (China/Japan equity affiliates; royalty only):** **`11,072`** (`24.4%`; `11,748` at Q3 2026)
  - **Company-Owned & Operated:** **`2,039`** (`4.5%`; `1,924` at Q3 2026)
  - **Global Franchised Share:** `95.5%` (U.S. `95%` at YE25 / `96%` at Q3 26; International Operated `89%`; IDL `99%`).
- **Consolidated Markets Real Estate Ownership (p. 20):**
  - Owns approximately **`56%` of the land** and **`80%` of the buildings** in consolidated markets.
  - On the other `~44%` of land (`~20%` of buildings), McDonald's acts as **master tenant** under long-term ground leases / improved leases (typically 20-year terms; weighted-average remaining operating lease term **`16 years`**, finance leases `28 years`) and subleases to the franchisee.

### B. Balance Sheet Property & Lease Footprints ($ Millions, Dec 31, 2025)
- **Property & Equipment, at historical cost:** **`$49,290M`** (`$49.3B`) — carried at original historical acquisition cost, NOT current appraised market value!
  - Land: **`$8,169M`**
  - Buildings & improvements on owned land: **`$22,202M`**
  - Buildings & improvements on leased land: **`$15,506M`**
  - Equipment, signs & seating: **`$2,954M`**; Other: `$459M`
  - Accumulated depreciation & amortization: `$(21,049M)`
  - **Net Property & Equipment:** **`$28,241M`** (`47.5%` of `$59,515M` total assets; of which **`$22.8B`** net PP&E including `$7.1B` land sits under franchise arrangements).
- **McDonald's as Lessee (Master Tenant):**
  - Lease right-of-use asset, net: **`$14,606M`**
  - Total lease liabilities: **`$14,841M`** (`$694M` current + `$14,147M` long-term)
  - Annual rent expense paid to third-party landlords (FY2025): **`$1,631M`** (`$1,573M` restaurants + `$58M` other; total cash lease payments ~$1.7B).
- **The Floor + Sales-Linked Ratchet (Page 53):**
  - Contracted future gross minimum rent due from conventional franchisees: **`$31,451M`** total (`$15,843M` owned sites + `$15,608M` leased sites).
  - **2026 minimum rent floor: `$3,045M`** (`$1,509M` owned + `$1,536M` leased) — only **`29.2%`** of FY2025's `$10,442M` total rent!
  - **Variable sales-linked rent above the floor: `~70.8%` (`~$7.40B`)!**
  - **Derived Implied Take Rates (our arithmetic from 10-K totals):**
    - Implied Rent / Conventional Franchised Sales: `$10,442M / $93,761M` = **`11.1%`**
    - Implied Royalty / Total Franchised Sales: `$6,018M / $129,675M` = **`4.6%`**
    - Combined Conventional Landlord + Royalty Take ≈ **`15.7%` of gross sales** (before food, paper, labor, property tax, insurance, or maintenance — all paid by the franchisee under 20-year agreements!).
- **Capital Structure & Leverage Risk:**
  - Long-term debt: **`$39,973M`** (`$40.0B`, `97%` fixed rate, `4.0%` avg interest rate; FY2025 interest expense `$1,582M`).
  - Treasury stock at cost: `$(79,316M)` → Shareholders' equity (deficit): **`$(1,791M)`**.
  - Cash provided by operations: `$10,551M`; CapEx: `$3,365M` (mostly new restaurant real estate & remodels); Free Cash Flow: `$7,186M` (`$7.2B`); Returned `$7,131M` (`$5,115M` dividends + `$2,016M` buybacks).

---

## 4. Historical Transformation & Stress Tests (Audited 10-Ks + Official Disclosures)

- **1956 Origin — Harry Sonneborn & Franchise Realty Corporation (Historical / Institutional Record):**
  - Rosenberg International Franchise Center (University of New Hampshire Paul College): https://paulcollege.unh.edu/rosenberg/pioneers/raymond-ray-kroc — documents 1956 creation of Franchise Realty Corporation (engineered with finance chief Harry Sonneborn) to buy/lease land and act as landlord to franchisees, solving Ray Kroc's early cash crunch and securing lease-backed brand enforcement. *(Note: Popular attribution of Sonneborn's "we are in the real estate business" quote is historical/biographical lore — label accurately as reported history, not a 10-K filing quote.)*
- **Nov 10, 2015 REIT Spin-Off Rejection & Refranchising Pivot (Official McDonald's Form 8-K / Investor Release):**
  - URL: https://corporate.mcdonalds.com/content/dam/sites/corp/nfl/pdf/McDonalds_Executing_the_Turnaround_Plan.pdf
  - Quote (CAO Pete Bensen / Management): *"any potential value creation from a REIT is out-weighed by the significant financial and operational risks to our business... we do not believe that pursuing a REIT would be in the best interest of McDonald's at this time."*
  - Announced refranchising target: raise global franchised share from `81%` → `93%` by 2018 → `95%` long-term.
- **10-Year Audited Refranchising Trajectory (`MCD` FY2015–FY2025 10-Ks):**
  - **FY2015:** `6,444` company stores (`82.4%` franchised) | Rev `$25.41B` | Rents `$5.86B` | Op Income `$7.15B` | **Op Margin `28.1%`**
  - **FY2018:** `2,770` company stores (`92.7%` franchised) | Rev **`$21.03B`** (`-17.3%` rev drop!) | Rents `$7.08B` | Op Income **`$8.82B`** | **Op Margin `42.0%`**
  - **FY2019 → FY2020 (COVID Stress Test):** Rents dropped **`-8.7%`** (`$7,500M → $6,845M`), proving percentage rent falls when drive-thru/dining sales drop; McDonald's also deferred ~$1B in rent/royalties.
  - **FY2025:** `2,039` company stores (`95.5%` franchised) | Rev `$26.89B` | Rents **`$10.44B`** (`+78%` vs 2015) | Op Income **`$12.39B`** | **Op Margin `46.1%`**
- **Jan 1, 2024 New U.S. Franchise Royalty Hike (Press / Franchisor Update — clearly labeled as press/FDD, not 10-K line):**
  - Reported by CNBC / Restaurant Dive (Sept 22, 2023): https://www.restaurantdive.com/news/mcdonalds-raises-royalty-rate-on-new-restaurants-by-25-percent/694463/ — raised royalty rate on new U.S. restaurants from `4%` to `5%` starting Jan 1, 2024 (first hike in ~30 years; existing renewals/family transfers exempt; matches international `5%` rate).

---

## 5. Audited FY2025 QSR Peer Benchmarks (SEC Form 10-Ks via `edgartools`)

| Company (Ticker) | Operating Model | FY2025 Total Rev | FY2025 Op Income | **GAAP Op Margin** | Net PP&E (Book) |
| :--- | :--- | ---: | ---: | ---: | ---: |
| **McDonald's (`MCD`)** | Landlord + Franchise (`95.5%` franchised) | `$26.89B` | `$12.39B` | **`46.1%`** | **`$28.24B`** |
| **Yum! Brands (`YUM`)** | Asset-light Franchisor (KFC/Taco Bell/PH) | `$8.21B` | `$2.57B` | **`31.3%`** | `$1.61B` |
| **Restaurant Brands (`QSR`)** | Franchise + Supply Chain (BK/Tim Hortons) | `$9.43B` | `$2.20B` | **`23.3%`** | `$2.30B` |
| **Domino's Pizza (`DPZ`)** | Dough Supply Chain + Franchise | `$4.94B` | `$0.95B` | **`19.3%`** | `$0.32B` |
| **Chipotle (`CMG`)** | 100% Company-Owned Kitchens | `$11.93B` | `$1.94B` | **`16.2%`** | `$2.68B` |
| **Wendy's (`WEN`)** | Hybrid Franchise (`$0.24B` real estate rev) | `$2.18B` | `$0.34B` | **`15.8%`** | `$0.86B`* |

*(\*Wendy's net PP&E / real estate is a fraction of MCD; Wendy's real estate revenue was `$235.8M` vs `$125.8M` franchise rental expense in FY2025 10-K.)*
