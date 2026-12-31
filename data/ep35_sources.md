# EP35 Sources — Planet Fitness (`PLNT`): How a $10 Gym Makes $1.3B Off No-Shows

- **Episode:** `ep35` | **Track:** 1 (Company Forensics) | **YPP:** Educational economics; daylight props; zero financial advice.
- **Cutoff:** Audited FY25 10-K (`2025-12-31`, filed `2026-02-25`) + Q3 26 10-Q (`2026-09-30`, filed `2026-11-05`) [1][2].

## Title Fact Check (Director Lock)
- **`$1.3B` (EXACT):** FY25 GAAP rev = **$1,324.1M ($1.32B)** (`+12.1%` YoY vs `$1.18B` FY24, `$1.07B` FY23); 9M 26 `$1,062.4M` (`+12.1%`) [1][2]. System-wide billings = **$5.3B** (`$4.7B` franchised + `$552.2M` corp) [1].
- **`$10 Gym` (NUANCE):** Classic was **$10/mo** ~26 yrs (FY23 10-K [3]); pre-**Jun 28, 2024** members remain **grandfathered at $10**. New U.S. Classic starts at **$15/mo** [1][2]; **66.5%** (FY25; **68%** Q3 26 call) pay **$24.99/mo** Black Card -> **$19.51/mo** avg dues + **$49/yr** annual fee (`~$23.59/mo` eff.) [1].
- **Rec:** `"How a $10 Gym Built a $1.3B Empire Off No-Shows"` (past-tense `"Built"` = airtight), OR clarify Jun 2024 `$10->$15` hike + grandfathering in Ch01–Ch02.

## 1. Audited SEC Filings (`sec_audit.py` + `edgartools`)
| Company | Form | Period End | Filed | Accession | Src |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Planet Fitness (`PLNT`) | 10-K | 2025-12-31 | 2026-02-25 | `0001637207-26-000011` | [1] |
| Planet Fitness (`PLNT`) | 10-Q | 2026-09-30 | 2026-11-05 | `0001637207-26-000051` | [2] |
| Planet Fitness (`PLNT`) | 10-K | 2023-12-31 | 2024-02-29 | `0001637207-24-000020` | [3] |
| Life Time (`LTH`) | 10-K | 2025-12-31 | 2026-02-24 | `0001869198-26-000010` | [4] |
| Xponential (`XPOF`) | 10-K | 2025-12-31 | 2026-03-04 | `0001802156-26-000016` | [5] |

## 2. FY2025 Peer Comparison & `PLNT` 3-Year Trend
| Ticker | FY25 Rev | Op Inc | Op Mgn | Net Inc | Cash | Total Debt* | Def. Rev (C/NC) |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **`PLNT`** | **$1.32B** | **$394.7M** | **29.8%** | **$219.1M** | $345.7M | **$2.48B** ($2.51B prin.)* | $58.6M/$29.7M |
| `LTH` | $3.00B | $481.3M | 16.1% | $373.7M | $204.8M | $1.51B | $60.3M/n/a |
| `XPOF` | $314.9M | $19.8M | 6.3% | -$38.7M | $45.9M | $505.8M | $19.3M/$69.6M |

*\*Debt Fix:* `sec_audit.py` caught only `$23.9M` current debt (`LongTermNotesAndLoans` missed `$2,458.4M` LT debt). Note 10 confirms **$2,514.2M principal** (`$2,482.3M` carrying) Securitized Senior Notes (`$2,571.8M` `2026-09-30` w/ `$75M` VFN) + `$415.8M` TRA & `$500M` FY25 buybacks -> `-$482.8M` equity deficit [1][2].
- **3-Yr Trend [1]:** FY23 `$1,071.3M`/`$272.9M` (`25.5%`)/`$138.3M` -> FY24 `$1,181.7M` (`+10.3%`)/`$324.2M` (`27.4%`)/`$172.0M` -> FY25 **$1,324.1M (+12.1%)/$394.7M (29.8%)/$219.1M** (`$418.4M` OCF, `$254.8M` FCF). 9M 26 [2]: `$1,062.4M` (`+12.1%`), `$324.0M` op (`30.5%`), `$438.8M` Adj. EBITDA.
- **Peers [4][5]:** **LTH**: **189** clubs (`18M+` sq ft, `~95K`/club), `44K+` staff, `~873K` memberships (`~1.6M` people) paying **$3,531/yr** (`~$294/mo`), `122M+` visits/yr (`~140`/mbrshp), `$891.5M` CapEx, **-$21.0M FCF**, `16.1%` margin. **PLNT**: **2,896** `20K` sq ft clubs (`89.9%` franchised), `4,393` corp staff, `+$254.8M` FCF, `29.8%` margin. **XPOF** (`~704K` paying): `6.3%` margin, `-$38.7M` loss.

## 3. `PLNT` 3-Segment Economics (FY25, Note 19 & Item 7)
| Segment (`$M`) | FY25 Rev | % | Seg. EBITDA | Mgn | Breakdown [1] |
| :--- | ---: | ---: | ---: | ---: | :--- |
| **Franchise** | **$468.0** | 35.4% | **$336.6** | **71.9%** | `$314.6M` royalty + `$42.6M` fees + `$22.9M` placement + `$87.0M` NAF (`88.4%` ex-NAF) |
| **Corp. Clubs** | **$546.1** | 41.2% | **$206.3** | **37.8%** | 292 clubs; `~$2.0M` mature AUV; `42.7%` 4-wall (`35.3%` royalty-adj.) |
| **Equipment** | **$310.1** | 23.4% | **$94.5** | **30.5%** | Mandatory franchisee sales; `$213.5M` COGS -> **$96.6M GP (31.2% GM)** |
| **Consolidated** | **$1,324.1** | 100% | **$551.6*** | **41.7%*** | *`$637.4M` Seg. EBITDA less `-$85.8M` corp overhead = `$551.6M` Adj. EBITDA |

## 4. Verified 10-K / 10-Q Disclosures (`PLNT`)
- **Clubs & Density [1][2]:** `2025-12-31`: **2,896 clubs** (`2,604` franchised/86 groups = `89.9%`, `292` corp; `98%` in `>=3`-club groups) & **~20.8M members** -> **~7,182/club** (`20,000 sq ft` = **2.78 sq ft/member** if all showed up). `2026-09-30`: **2,962 clubs** (`2,660`/`302`), **~21.5M members** (`~7,259`/club), `>650` pipeline (`~750` FY25).
- **Pricing & ACH [1][2]:** Classic **$15/mo** new (`$10` legacy [3]); Black Card **$24.99/mo** (regional hikes Q2 2027, Q3 26 call); **$49** annual fee; `$0-$59` join fee (amortized over **~2-yr est. life**, Note 2(e)). Black Card mix `62.6%` ('21) -> **66.5%** (FY25) -> **68%** (Q3 26 call); avg dues `$17.63` -> **$19.51** (vs `$69` HFA 2024 avg). **~87%** system dues (`92%` corp) draft via **ACH** near the **17th** (*"less frequent expiration... reduced exposure to subjective chargeback or dispute claims"* [1]).
- **Franchise Tollbooth [1][2]:** U.S. royalty **7.0%** (`63%` of clubs; avg **6.7%**, up from `6.4%` '21), auto-deducted by POS *before* net remittance. Ads: FY25 **2% NAF** (`$98.1M`) + **7% local** (`>$360M`); **2026** vote shifted `1%` to **3% NAF / 6% local** (Q3 26 NAF `+48.5%`). 12-yr term; yr-12 remodel.
- **Equipment Cycle [1][2]:** Franchisees buy PF gear from PLNT & replace **"approximately every five to nine years, based on club volume"** (New Growth Model). FY25 Equipment rev `+$54.0M` (`+21.1%`) to `$310.1M` — **$47.4M (87.8% of growth)** from re-equips vs `$6.6M` new clubs (9M 26: `+$46.5M` to `$235.3M`, `$43.2M` re-equips; ~60% Q4 25 rev was re-equip, Q4 25 call). Upfront deposits + `$22.9M` placement fees.
- **No-Show & Churn [1][2]:** Item 1A: *"A portion of our member base does not regularly use our clubs and may be more likely to cancel."* Item 7: *"we do not rely upon membership attrition as an operating metric."* Same-club sales cooled `+6.7%` (FY25) -> `+2.3%` (9M 26; `+1.5%` Q3 26) post-hike lapping + May 2025 online cancel; net members grew `+1.1M` FY25 & to `21.5M` Q3 26.

## 5. Academic, Regulatory & Fact-vs-Lore Firewall
- **Academic [6]:** DellaVigna & Malmendier (2006), *AER* 96(3):694-719 (**7,752 members**, 3 clubs, 3 yrs): `>$70/mo` monthly members visited **4.3x/mo** -> **>$17/visit** vs **$10** (10-visit pass; **+70%** overpay); **80%** better off paying per visit; **17% more likely** to stay >1 yr than annual members; **2.31 mos (~70 days)** cancel delay (`~$187` unused); survey expected **9.5 visits/mo** vs ~4.2 actual.
- **FTC Click-to-Cancel — VACATED [7][8]:** Oct 2024 rule **vacated Jul 8, 2025** by 8th Cir. (*Custom Comm. v. FTC*, 142 F.4th 1060; noted in PLNT 10-K Item 1A [1]). FTC restored pre-2024 text Feb 12, 2026 (91 FR 6507) & opened ANPRM Mar 13, 2026 (91 FR 12318); **no federal rule active Dec 2026** (ROSCA 15 U.S.C. §8403, state laws e.g. CA AB 2863, & NYC Oct 1, 2026 rule active).
- **Press/Lore (NOT 10-K) [9]:** NPR *Planet Money* #590 (Dec 2014) reported ~**6,500 members/club** vs **~300 capacity**. PLNT's 10-K omits fire-code capacity & visit rates — label NPR as 2014 journalism beside 10-K math (`20,000 / 7,182 = 2.78 sq ft/member`).

## 6. Primary Source URLs (9 Verified)
1. PLNT FY25 10-K: https://www.sec.gov/Archives/edgar/data/1637207/000163720726000011/0001637207-26-000011-index.html
2. PLNT Q3 26 10-Q: https://www.sec.gov/Archives/edgar/data/1637207/000163720726000051/0001637207-26-000051-index.html
3. PLNT FY23 10-K: https://www.sec.gov/Archives/edgar/data/1637207/000163720724000020/0001637207-24-000020-index.html
4. LTH FY25 10-K: https://www.sec.gov/Archives/edgar/data/1869198/000186919826000010/0001869198-26-000010-index.html
5. XPOF FY25 10-K: https://www.sec.gov/Archives/edgar/data/1802156/000180215626000016/0001802156-26-000016-index.html
6. DellaVigna & Malmendier (2006): https://www.aeaweb.org/articles?id=10.1257/aer.96.3.694
7. 8th Cir. *Custom Comm. v. FTC*: https://ecf.ca8.uscourts.gov/opndir/25/07/243137P.pdf
8. FTC Negative Option Rule: https://www.ftc.gov/legal-library/browse/rules/negative-option-rule
9. NPR *Planet Money* #590 (2014): https://www.wosu.org/2015-12-16/episode-590-the-planet-money-workout
