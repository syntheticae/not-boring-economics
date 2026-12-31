# Episode 20 — Primary Forensic Sources & Audited SEC Verification (`WFC` vs `JPM`, `BAC`, `C`)

- **Episode:** `EP20` (`auto_scout_company` / Track 1 — `Company Forensics`)
- **Working Title:** `How $2.6M in Fake Fees Froze Wells Fargo` (`title.py`: 40 chars, `100/100`, `0%` overlap with thumbnail hook `$1.95T CAP`)
- **Compliance & Framing:** Pure corporate accounting, balance-sheet mechanics, and regulatory incentive economics. Zero investment, stock-picking, or financial advice framing.

---

## 1. Primary Audited SEC Filings (Pulled via `edgartools` & `data.sec.gov` XBRL CompanyFacts)

| Company | Ticker | CIK | Latest Form 10-K (FY2025) | Latest Form 10-Q (Q3 2026) | Official SEC Index URL |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Wells Fargo & Company** | `WFC` | `0000072971` | Filed `2026-02-24` (`0000072971-26-000133`, incl. Exhibit 13) | Filed `2026-10-28` (`0000072971-26-000327`, period `2026-09-30`) | https://www.sec.gov/Archives/edgar/data/72971/000007297126000133/0000072971-26-000133-index.html |
| **Wells Fargo & Company (FY2017 Baseline)** | `WFC` | `0000072971` | Filed `2018-03-01` (`0000072971-18-000272`) | — | https://www.sec.gov/Archives/edgar/data/72971/000007297118000272/0000072971-18-000272-index.html |
| **JPMorgan Chase & Co.** | `JPM` | `0000019617` | Filed `2026-02-13` (`0001628280-26-008131`) | Filed `2026-11-03` (`0001628280-26-069523`, period `2026-09-30`) | https://www.sec.gov/Archives/edgar/data/19617/000162828026008131/0001628280-26-008131-index.html |
| **Bank of America Corp.** | `BAC` | `0000070858` | Filed `2026-02-25` (`0000070858-26-000157`) | Filed `2026-10-30` (`0000070858-26-000548`, period `2026-09-30`) | https://www.sec.gov/Archives/edgar/data/70858/000007085826000157/0000070858-26-000157-index.html |
| **Citigroup Inc.** | `C` | `0000831001` | Filed `2026-02-20` (`0000831001-26-000011`) | Filed `2026-11-05` (`0000831001-26-000056`, period `2026-09-30`) | https://www.sec.gov/Archives/edgar/data/831001/000083100126000011/0000831001-26-000011-index.html |

---

## 2. Audited Balance-Sheet & Earnings Comparison (`2017–2026`, `$ Billions`, SEC XBRL `us-gaap`)

### A. Total Assets (`$B`, Year-End + Q3 2026)
| Year | Wells Fargo (`WFC`) | JPMorgan (`JPM`) | Bank of America (`BAC`) | Citigroup (`C`) |
| :--- | ---: | ---: | ---: | ---: |
| **2017 (Fed Cap Baseline)** | **$1,951.76B** | $2,533.60B | $2,281.23B | $1,842.46B |
| 2018 | $1,895.88B | $2,622.53B | $2,354.51B | $1,917.38B |
| 2019 | $1,927.56B | $2,686.48B | $2,434.08B | $1,951.16B |
| 2020 (COVID Stimulus Wave) | $1,952.91B | $3,384.76B | $2,819.63B | $2,260.00B |
| 2021 | $1,948.07B | $3,743.57B | $3,169.49B | $2,291.00B |
| 2022 | $1,881.02B | $3,665.74B | $3,051.38B | $2,417.00B |
| 2023 | $1,932.47B | $3,875.39B | $3,180.15B | $2,412.00B |
| **2024 (Last Full Cap Year)** | **$1,929.85B (-1.1%)** | **$4,002.81B (+58.0%)** | **$3,261.30B (+43.0%)** | **$2,352.95B (+27.7%)** |
| **2025 (Cap Lifted Jun 3, 2025)** | **$2,148.63B (+11.3% YoY)** | $4,424.90B | $3,411.74B | $2,657.20B |
| **Q3 2026 (Sep 30, 2026 10-Q)** | **$2,253.29B (+$323.4B vs '24)** | $5,091.55B | $3,427.70B | *(FY25 latest 10-K: $2,657.20B)* |

### B. Total Deposits (`$B`, Year-End + Q3 2026)
- **WFC:** `2017`: `$1,335.99B` → `2021`: `$1,482.48B` → `2024`: `$1,371.80B` (`+2.7%` across 7 years!) → `2025`: `$1,426.21B` → `Q3 2026`: **`$1,502.65B`** (`+$130.9B` post-cap!).
- **JPM:** `2017`: `$1,443.98B` → `2021`: `$2,462.30B` (`+$1.02T`!) → `2024`: `$2,406.03B` (`+66.6%`) → `2025`: `$2,559.32B` → `Q3 2026`: `$2,780.79B`.
- **BAC:** `2017`: `$1,309.55B` → `2021`: `$2,064.45B` → `2024`: `$1,965.47B` (`+50.1%`) → `2025`: `$2,018.73B` → `Q3 2026`: `$2,038.76B`.
- **C:** `2017`: `$959.82B` → `2024`: `$1,284.46B` (`+33.8%`) → `2025`: `$1,403.57B`.

### C. Net Interest Income (NII) & Net Income (`$B`, 2017 vs. 2024 vs. 2025)
- **Net Interest Income (NII):**
  - **WFC:** `2017` `$49.56B` → `2021` `$35.78B` → `2024` `$47.68B` (`-3.8%`) → `2025` **`$47.48B`** (`-4.2%` vs 2017!).
  - **JPM:** `2017` `$50.10B` (only `$0.54B` above WFC!) → `2024` `$92.58B` (`+84.8%`) → `2025` **`$95.44B`** (`+90.5%` vs 2017!).
  - **BAC:** `2017` `$45.24B` (`$4.32B` BELOW WFC!) → `2024` `$56.06B` → `2025` **`$60.10B`** (`+32.8%` vs 2017!).
  - **C:** `2017` `$45.06B` → `2025` `$59.79B`.
- **Net Income (Annual & Cumulative 2018–2024 Cap Window):**
  - **WFC:** `2017` `$22.18B` → `2020` `$3.38B` → `2024` `$19.72B` → `2025` **`$21.34B`** (EPS `$6.26`). **Cumulative 2018–2024 Net Income = `$120.13B`**.
  - **JPM:** `2017` `$24.44B` → `2024` `$58.47B` → `2025` **`$57.05B`**. **Cumulative 2018–2024 Net Income = `$292.06B`** (`+$171.93B` more than WFC!).
  - **BAC:** `2017` `$18.23B` (`$3.95B` BELOW WFC!) → `2024` `$26.97B` → `2025` **`$30.51B`**. **Cumulative 2018–2024 Net Income = `$186.25B`** (`+$66.12B` more than WFC!).

### D. Wells Fargo FY2025 Segment P&L & Operational Metrics (FY2025 10-K Exhibit 13 & Q3 2026 10-Q)
- **Total Revenue (FY2025):** `$83.70B` (`$47.48B` NII + `$36.22B` Noninterest Income; `43.3%` fee/noninterest share vs `40.4%` in 2023).
- **4 Operating Segments (FY2025 Revenue, Table 9, EX-13):**
  1. **Consumer Banking & Lending:** `$37.36B` (`$29.18B` NII + `$8.18B` fee income)
  2. **Corporate & Investment Banking (CIB):** `$19.23B` (`$7.56B` NII + `$11.68B` fee/markets income)
  3. **Wealth & Investment Management (WIM):** `$16.33B` (`$3.68B` NII + `$12.64B` fee/advisory income)
  4. **Commercial Banking:** `$11.98B` (`$7.90B` NII + `$4.08B` fee income)
- **Noninterest Expense (FY2025):** `$54.84B` (incl. `$36.28B` Personnel, `$5.20B` Technology/Equipment `+14% YoY`, `$3.15B` Occupancy).
- **Post-Cap Expansion (Q3 2026 Form 10-Q):**
  - Period-end **Total Assets:** `$2,253.29B` (`+$323.4B` vs Dec 2024 `$1,929.85B`).
  - Period-end **Trading Assets (excl. derivatives):** `$200.01B` (`$200,006M` vs `$177,045M` at end-2025 and `$138.45B` FY24 avg — deploying freed balance sheet into Markets & Financing!).
  - **Total Loans (Q3 2026):** Crossed `$1.03T` (`$1,033.39B` vs `$956.8B` in 2017).
  - **Net Interest Margin (Q3 2026, taxable-equivalent):** `2.43%` (down from `2.61%` a year earlier as Wells expanded lower-yielding Markets assets).
- **Footprint & Scale Contraction (`2017` vs `2025–2026`):**
  - **Active Employees:** `~205,000` at Dec 31, 2025 (`76%` U.S., FY2025 10-K) vs `~262,700` FTE at Dec 31, 2017 (`-22%`).
  - **Retail Bank Branches:** `4,090` (Dec 2025) → `4,068` (Sep 2026) vs `~5,800+` in 2017 / `>6,000` in 2016.
  - **U.S. Bank Ranking (Verbatim WFC 10-K/10-Q):** `2017`: *"ranked third in assets and in the market value of our common stock among all U.S. banks"* → `FY2025`: *"fourth in assets and third in the market value"* → `Q3 2026`: *"fourth in assets and fifth in the market value"*.
- **Verbatim FY2025 Form 10-K Consent Order Note:** *"On February 2, 2018, the Company entered into a consent order with the FRB requiring the Company's Board of Directors to further enhance the Board's governance and oversight... On June 3, 2025, the Company confirmed that the FRB had removed the Company's limitation on growth in total assets imposed in the consent order. The remaining provisions of the consent order are still in place."*

---

## 3. Official Regulatory, Congressional & Academic Sources (Explicitly Distinguished from 10-K Lines)

1. **Sept 8, 2016 — CFPB / OCC / Los Angeles City Attorney Consent Orders (`$185M` fine + `$2.6M` initial customer fee refunds):**
   - Initial fine: `$100M` CFPB + `$35M` OCC + `$50M` LA City Attorney = `$185M`.
   - Initial count: `~2.1M` unauthorized deposit (`1,534,280`) & credit card (`565,433`) accounts (`2011–2016`), **`$2.6 million`** initially refunded in unauthorized fees (averaging `~$25` per refunded account), later expanded in August 2017 third-party review (`165M` accounts back to 2009) to **`~3.5 million`** potentially unauthorized accounts and **`$6.1 million`** total direct fee refunds (Stanford Closer Look Series, Brian Tayan 2019: *"less than $6 million in direct fees"*). ~`5,300` retail employees fired (`2011–2016`).
   - Source: CFPB Sept 8, 2016 Press Release; Stanford Closer Look Series (Tayan, 2019), https://corpgov.law.harvard.edu/2019/02/06/the-wells-fargo-cross-selling-scandal-2/
2. **Feb 2, 2018 — Federal Reserve Board Consent Order (Asset Cap):**
   - Froze Wells Fargo's consolidated total assets at its Dec 31, 2017 level (`$1.95 trillion` two-quarter average) until governance and risk-management remediation passed third-party & Fed review.
   - Source: Board of Governors of the Federal Reserve System (Feb 2, 2018 & June 3, 2025 via FRASER St. Louis Fed: https://fraser.stlouisfed.org/title/9237/item/731631).
3. **Major Follow-On Direct Fines & Settlements (Regulatory Records):**
   - **April 2018:** `$1.0B` CFPB + OCC fine (auto-loan insurance & mortgage rate-lock abuses).
   - **Feb 21, 2020:** `$3.0B` DOJ & SEC Deferred Prosecution Agreement (`$500M` to SEC for investors; admitted creating false bank records & identity theft across `2002–2016`).
   - **Dec 20, 2022:** `$3.7B` CFPB enforcement order (`$1.7B` civil penalty + `>$2.0B` consumer redress across auto, mortgage, and deposit accounts).
4. **Academic Empirical Study — Systemic Spillover to Regional Banks (2023 Crisis):**
   - **Tianyue Ruan & Siddharth Vij (Oct 2024)**, *"Size-Based Regulation and Bank Fragility: Evidence from the Wells Fargo Asset Cap"* (Terry College of Business, University of Georgia / SMU): https://siddharthvij.com/pdf/WellsFargo.pdf
   - Key empirical finding: Because `Assets = Deposits + Equity`, the `$1.95T` asset cap functioned as a **de facto deposit cap**, forcing Wells Fargo to leave a **deposit gap equal to `2.2%` of aggregate U.S. bank deposits by 2021**. Those mostly **uninsured corporate deposits** migrated to smaller, less-regulated banks geographically proximate to Wells Fargo branches — amplifying run fragility during the **2023 regional banking crisis** when Fed rates rose!
5. **Executive Press/Trade Commentary (Explicitly Labeled as Management/Press Statements, NOT 10-K Line Items):**
   - **CEO Charlie Scharf (`Fortune`, Oct 9, 2025):** Estimated the 7-year asset cap forced Wells Fargo to leave **`~$600 billion`** of customer cash/deposits on the table; noted Wells spent **`~$2.5 billion/year`** extra on risk/compliance and added **`10,000`** risk & compliance managers. (https://fortune.com/article/wells-fargo-was-reeling-from-scandal-jamie-dimon-protege-charlie-scharf-bet-his-career-on-saving-the-173-year-old-bank/)
   - **"Eight is Great" Cross-Sell Quota:** Reported in WFC's 2010 Annual Report (`"eight rhymed with great"`) and Darden / Stanford case studies (`6.3` products per household reported by 2015 vs `< 3` industry average).
   - **Goodhart's Law (Charles Goodhart, 1975):** *"When a measure becomes a target, it ceases to be a good measure."*
