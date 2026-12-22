# EP02 Primary Sources & SEC Form 10-K Forensics

**Episode:** `ep02` — *NVIDIA Prints $130B Profit — Then Pays Its Own Customers*  
**Opening Archetype:** `Form10KLineAuditSlam` (rotated from EP01 `LiveWarehouseReceiptHook`)  
**Thumbnail Archetype:** `CleanHalftoneZineCutout` (rotated from EP01 `RisographSingleGroundBait`)

---

## 1. Primary Filing — NVIDIA Corporation (`NVDA`) FY2026 Form 10-K
- **Fiscal Year Ended:** January 25, 2026
- **Filing Date:** February 25, 2026
- **Accession Number:** `0001045810-26-000021`
- **SEC EDGAR URL:** https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm

### Audited Income Statement (`$ in millions`)
| Line Item | FY2026 (Ended Jan 25, 2026) | FY2025 (Ended Jan 26, 2025) | FY2024 (Ended Jan 28, 2024) |
| :--- | ---: | ---: | ---: |
| Total Revenue | `$215,938` (`+65.5% YoY`) | `$130,497` | `$60,922` |
| Cost of Revenue | `$62,475` | `$32,639` | — |
| Gross Profit | `$153,463` (`71.1%` margin) | `$97,858` (`75.0%`) | — |
| Research & Development | `$18,497` (`8.6%` of rev) | `$12,914` (`9.9%`) | — |
| Operating Income | `$130,387` (`60.4%` margin) | `$81,453` (`62.4%`) | — |
| Net Income | `$120,067` (`55.6%` margin) | `$72,880` (`55.8%`) | — |

### Audited Revenue by End Market (`$ in millions`)
| Segment | FY2026 | Share of FY26 | FY2025 | FY2024 |
| :--- | ---: | ---: | ---: | ---: |
| Data Center | `$193,737` | `89.7%` | `$115,186` | `$47,525` |
| — Compute | `$162,361` | `75.2%` | `$102,196` | `$38,950` |
| — Networking | `$31,376` | `14.5%` | `$12,990` | `$8,575` |
| Gaming | `$16,042` | `7.4%` | `$11,350` | `$10,447` |
| Professional Visualization | `$3,191` | `1.5%` | `$1,878` | `$1,553` |
| Automotive | `$2,349` | `1.1%` | `$1,694` | `$1,091` |
| OEM and Other | `$619` | `0.3%` | `$389` | `$306` |

### Audited Balance Sheet & Cash Flow Highlights (`$ in millions`, Jan 25, 2026)
- Cash & cash equivalents: `$10,605` (FY25: `$8,589`) + Marketable securities: `$51,951` (FY25: `$34,621`) = **`$62,556`**
- Accounts receivable, net: **`$38,466`** (FY25: `$23,065`, `+66.8% YoY`)
- Inventories: **`$21,403`** (FY25: `$10,080`, `+112.3% YoY`) — Raw materials `$3,807`, WIP `$8,822`, Finished goods `$8,774`
- Inventory provisions charged to cost of revenue: **`$4.0B`** (FY25: `$1.6B`)
- Property and equipment, net: **`$10,383`** (FY25: `$6,283`)
- Non-marketable equity securities (private company stakes): **`$22,251`** (FY25: `$3,387`, **`6.6×`** jump)
- Total Assets: **`$206,803`** (FY25: `$111,601`)
- Accounts payable: **`$9,812`** (FY25: `$6,310`)
- Short-term debt: **`$999`**; Long-term debt: **`$7,469`** (FY25: `$8,463`)
- Operating cash flow: **`$102,718`** (FY25: `$64,089`)
- Purchases of non-marketable equity securities (cash outflow): **`$17,502`** (FY25: `$1,486`, **`11.8×`** jump)
- Groq, Inc. IP license arrangement (cash outflow): **`$13,000`**
- Purchases of PP&E & intangible assets (CapEx): **`$6,042`** (`2.8%` of revenue; FY25: `$3,236`)
- Share repurchases: **`$40,086`** (FY25: `$33,706`)

### Page 70 Footnotes, Commitments & Risk Disclosures (Audited Verbatim Anchors)
- **Inventory Purchase & Long-Term Supply Commitments:** **`$95.2 billion`** as of Jan 25, 2026 (substantially all payable through FY2027). Flagged by the independent auditor as a **Critical Audit Matter**.
- **Multi-Year Cloud Service Agreements (CSA):** **`$27.0 billion`** (`$7B` FY27, `$6B` FY28, `$5B` FY29, `$5B` FY30, `$2B` FY31, `$2B` FY32+). *"We expect cloud service agreements to be used to support our research and development efforts."*
- **Investment Commitments:** **`$11.4 billion`** as of Jan 25, 2026, subject to certain contingencies, expected substantially through FY2027.
- **Land, Power & Shell Guarantees:** **`$3.5 billion`** provided to early-stage datacenter partners: *"If the escrow and the partners' operating activities are not sufficient to cover an event of default under these guarantees, we may elect to assume the underlying leases for internal use or sublease them to third parties."*
- **Combined Ecosystem Capital Figure (derived sum, explicitly labeled):** `$22.25B` (non-marketable equity carrying value) + `$11.4B` (investment commitments) + `$27.0B` (cloud service commitments) + `$3.5B` (land/power/shell guarantees) = **`$64.15 billion`**.
- **Direct Customer Concentration:**
  - Revenue: *"For fiscal year 2026, sales to one direct customer represented 22% of total revenue and sales to another direct customer represented 14% of total revenue"* (`36%` combined; FY25: `12%`, `11%`, `11%`).
  - Accounts Receivable: *"Three direct customers accounted for 25%, 18%, and 13% of our accounts receivable balance as of January 25, 2026"* (`56%` combined; FY25: `17%` + `16%` = `33%`).
- **Indirect Customer Concentration Quote:** *"We estimate that one AI research and deployment company contributed to a meaningful amount of our revenue purchasing cloud services from our customers in fiscal year 2026."*
- **Non-US Revenue (by direct-customer HQ):** `31%` in FY2026 (down from `41%` in FY2025).
- **Headcount:** ~`42,000` employees in `38` countries (`31,000` R&D, `11,000` sales/ops/admin) → derived `$5.14M` revenue & `$2.86M` net income per employee.
- **Purchase Order Cancellation Risk:** Customers *"can generally cancel, change, or delay product purchase commitments with little notice to us and without penalty."*

---

## 2. Audited Peer Benchmarks (SEC Form 10-Ks)
| Company (Ticker) | Fiscal Year | Revenue | Gross Margin | Operating Income / Margin | Notable Metric |
| :--- | :--- | ---: | ---: | ---: | :--- |
| **NVIDIA (`NVDA`)** | FY26 (Jan 25, 2026) | `$215.94B` | `71.1%` | `$130.39B` (`60.4%`) | CapEx `$6.04B` (`2.8%` of rev) |
| **Broadcom (`AVGO`)** | FY26 (Nov 1, 2026) | `$106.53B` | `68.5%` | `$54.74B` (`51.4%`) | Filed Dec 16, 2026 |
| **AMD (`AMD`)** | FY25 (Dec 27, 2025) | `$34.64B` | `49.5%` | `$3.69B` (`10.7%`) | R&D `$8.09B` (`23.4%` of rev) |
| **Intel (`INTC`)** | FY25 (Dec 27, 2025) | `$52.85B` | `34.8%` | `-$2.21B` (`-4.2%`) | CapEx `$14.65B` (`27.7%`), LT Debt `$44.09B` |
| **Alphabet (`GOOGL`)** | FY25 (Dec 31, 2025) | `$402.84B` | `59.7%` | `$129.04B` (`32.0%`) | CapEx `$91.45B` (`22.7%` of rev) |

## 3. Market Commentary vs Audited Facts Separation
- **"Bank of NVIDIA" / "circular financing"** is framing used by financial analysts and business media (e.g., Wall Street Millennial, Patrick Boyle, ColdFusion) — **NOT** an official accounting classification inside the 10-K. Every dollar figure cited for non-marketable equity stakes, cloud service commitments, investment commitments, and lease guarantees comes verbatim from the audited FY2026 Form 10-K.
- Educational forensic accounting analysis only — zero investment or financial advice.
