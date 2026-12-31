# EP12 Forensic Dossier — Why Smart People Pay $3 for a $1 Bill (The Dollar Auction)

**Episode:** `ep12` | **Pillar:** Everyday Paradox | **Evidence Track:** Track 3 (Formal Game-Theory Mechanism + Peer-Reviewed Empirical Studies + Official Telecom Spectrum Filings)
**Title:** `Why Smart People Pay $3 for a $1 Bill` | **Thumb Text:** `THE BID TRAP` (`title.py` 100/100, 0% overlap)
**YPP Guardrail:** Standard bright daylight editorial; zero financial advice, zero gambling promotion, zero partisan framing.

---

## 1. Formal Mechanism — Martin Shubik's Dollar Auction (1971)
- **Primary Source:** Martin Shubik (1971), *"The Dollar Auction Game: A Paradox in Noncooperative Behavior and Escalation"*, *Journal of Conflict Resolution*, Vol. 15, No. 1, pp. 109–111. DOI: `10.1177/002200277101500111`
  - Archive/RePEc: https://ideas.repec.org/a/sae/jocore/v15y1971i1p109-111.html
- **Exact Rules:**
  1. An auctioneer holds up a single **$1.00 bill**.
  2. Bids rise in **$0.05 (5-cent) increments** (no communication or collusion).
  3. The highest bidder wins the $1.00 bill and pays their bid.
  4. **The Twist (All-Pay Rule):** The **second-highest bidder ALSO pays their bid** — and receives **$0.00**.
- **The Local Rationality Trap (Verified Arithmetic):**
  - At **$0.95 (Bidder A) vs. $1.00 (Bidder B)**:
    - If Bidder A quits: loses **-$0.95** for certain.
    - If Bidder A bids **$1.05** and wins: pays $1.05, gets $1.00 -> net loss **-$0.05** (cuts loss by **$0.90**!).
  - At **$1.00 (Bidder B) vs. $1.05 (Bidder A)**:
    - If Bidder B quits: loses **-$1.00** for certain.
    - If Bidder B bids **$1.10** and wins: pays $1.10, gets $1.00 -> net loss **-$0.10** (cuts loss by **$0.90**!).
  - **Every single step past $1.00** offers the exact same seductive bargain: *bid one nickel higher to cut your certain loss by $0.90.*
  - **Combined Auctioneer Payout:** Shubik reported from party and classroom play that total bids of **$3.00 to $5.00** for a single **$1.00 bill** are common (e.g., winning bid $3.40 + second-place bid $3.35 = **$6.75** collected by the auctioneer for a $1 bill, leaving both bidders deep in the red!).

---

## 2. Classroom & Behavioral Escalation Baselines (Teger 1980; Murnighan 2002; O'Neill 1986)
- **Allan I. Teger (1980):** *Too Much Invested to Quit* (Pergamon Press). Tracked laboratory pairs playing the Dollar Auction and documented the psychological inflection point: early bids are driven by **economic profit** (*"win a dollar cheap"*), mid-game bids flip to **loss minimization** (*"get my money back"*), and late-game bids flip to **interpersonal rivalry / saving face** (*"make sure the other person loses"*).
- **J. Keith Murnighan (2002):** *"A Very Extreme Case of the Dollar Auction"*, *Journal of Management Education*, Vol. 26, No. 1, pp. 56–69. DOI: `10.1177/105256290202600105`
  - Source: https://www.researchgate.net/publication/240696817_A_Very_Extreme_Case_of_the_Dollar_Auction
  - **Empirical Findings:** Auctioning a **$20 bill** to executive MBA classrooms regularly produced winning bids above **$50**, and in the extreme documented classroom escalation, two bidders pushed the price of a single **$20 bill** to **$2,000** (`100×` face value).
- **Barry O'Neill (1986):** *"International Escalation and the Dollar Auction"*, *Journal of Conflict Resolution*, Vol. 30, No. 1, pp. 33–50.
  - Source: https://ideas.repec.org/a/sae/jocore/v30y1986i1p33-50.html
  - **Formal Solution (Backward Induction):** Proved that when both players have a known, finite cash budget (e.g., **$2.50** each in 5-cent increments), the game has a rational equilibrium: Player 1 opens at **$0.60** and Player 2 immediately stays silent (0 escalation!). Why does escalation still happen in the real world? Because budgets are opaque, rivals don't solve backward induction in real time, and once two players enter, only a **pre-committed hard stop-loss** (or refusing to enter the all-pay arena at all) breaks the spiral.
- **Morone, Nuzzo & Caferra (2019):** *"The Dollar Auction Game: A Laboratory Comparison Between Individuals and Groups"*, *Group Decision and Negotiation*, Vol. 28(1), pp. 79–98. DOI: `10.1007/s10726-018-9595-5`
  - Empirical lab finding: Groups/teams and experienced players escalate significantly less than solo first-time bidders — proving structured pre-commitment and external oversight cool down competitive arousal.

---

## 3. Real-World Digital Dollar Auction — Penny Auctions (Augenblick 2016)
- **Primary Source:** Ned Augenblick (2016), *"The Sunk-Cost Fallacy in Penny Auctions"*, *The Review of Economic Studies*, Vol. 83, No. 1, pp. 58–86. DOI: `10.1093/restud/rdv037` (UC Berkeley Haas School of Business).
  - Source: https://ideas.repec.org/a/oup/restud/v83y2016i1p58-86..html
  - Working PDF: https://faculty.haas.berkeley.edu/ned/penny_auction.pdf
- **Exact Mechanism & Empirical Audit:**
  - Dataset: **166,000 real-world penny auctions** (Swoopo, spanning 4 years).
  - Non-refundable fixed click-bid fee: **$0.75 per bid** (`$0.01` nominal price tick; countdown clock resets on every bid).
  - Rational-agent equilibrium prediction: **0% expected profit** (expected marginal value of a bid = $0).
  - Empirical reality across 166,000 auctions: **Average auctioneer profit margins EXCEED 50%**.
  - **Smoking-Gun Cash Sub-Sample:** Across **more than 2,000 auctions for direct cash prizes**, average auctioneer revenue reached **204% of the cash prize's face value** (`$2.04` paid in total for every `$1.00` of literal cash!).

---

## 4. Billion-Dollar Spectrum Bidding Wars (UK 3G 2000, Germany UMTS 2000, U.S. FCC 5G C-Band 2021)
Why multi-billion-dollar spectrum auctions exhibit Dollar-Auction escalation: Even though non-winners don't wire their losing bid directly to the government, **incumbent carriers have already sunk tens of billions into cell towers, retail stores, and subscriber contracts**. Walking away without next-generation spectrum turns those sunk networks into obsolete stranded assets — making every marginal round feel like *"pay a few billion more vs. lose our entire franchise."*

### 4A. UK 3G Telecom Spectrum Auction (March–April 2000)
- **Primary Sources:**
  - Ken Binmore & Paul Klemperer (2002), *"The Biggest Auction Ever: The Sale of the British 3G Telecom Licences"*, *The Economic Journal*, Vol. 112(478), pp. C74–C96. https://ideas.repec.org/a/ecj/econjl/v112y2002i478pc74-c96.html
  - UK National Audit Office (Oct 2001): https://www.nao.org.uk/reports/radiocommunications-agency-the-auction-of-radio-spectrum-for-the-third-generation-of-mobile-telephones/
  - LSE Business Review (Feb 2023): https://blogs.lse.ac.uk/businessreview/2023/02/13/avoiding-regret-how-mobile-phone-companies-and-others-can-learn-lessons-from-overbidding-in-spectrum-auctions/
- **Verified Figures:**
  - Pre-auction UK Treasury revenue forecast: **£1B–£3B** (top forecast **£3.0B**).
  - Duration: **150 rounds** of ascending bidding across 5 licenses (concluded April 27, 2000).
  - Final winning total: **£22.5 billion** (~**$34 billion**, **2.5% of UK GNP**, **£380 per UK resident**, **7.5×** the £3B high forecast).
  - **Aftermath & Learning Curve:** European telecom valuations fell **~60%** from pre-auction peaks (mmO2 CEO admitted in July 2003 *"too much was paid for 3G licenses three years ago at the top of the market"*). When the UK ran later spectrum auctions, prices plunged: **UK 4G (2013): £2.3B** (`-90%`), **UK 5G (2018): £1.37B**, **UK 5G (2021): £1.38B**.

### 4B. Germany 3G UMTS Spectrum Auction (August 2000)
- **Primary Sources:**
  - Veronika Grimm, Frank Riedel & Elmar Wolfstetter (2001), *"The Third Generation (UMTS) Spectrum Auction in Germany"*, CESifo Working Paper No. 584: https://www.econstor.eu/bitstream/10419/75740/1/cesifo_wp584.pdf
  - MDPI (2021), *"Price Discovery and Learning during the German 5G Auction"*: https://www.mdpi.com/1911-8074/14/6/274
- **Verified Figures:**
  - Raised a world-record **€50.8 billion** (`99.37 billion Deutsche Marks`) in August 2000 — even higher than the UK's £22.5B four months earlier!

### 4C. U.S. FCC Auction 107 — 5G Lower C-Band (Dec 2020 – Feb 2021)
- **Primary Sources:**
  - FCC Auction 107 Official Summary: https://www.fcc.gov/auction/107
  - FCC Public Notice (Feb 24, 2021): https://www.fcc.gov/document/fcc-announces-winning-bidders-c-band-auction
- **Verified Figures:**
  - Qualified Bidders: **57** | Winning Bidders: **21** | Licenses Won: **5,684** (3.7 GHz Lower C-Band).
  - **Total Gross Winning Bids:** **$81,168,677,645 ($81.17B)** | **Net Bids:** **$81,114,481,921 ($81.11B)** — roughly double pre-auction Wall Street consensus (~$30B–$40B).
  - **Top 3 Carriers:**
    - **Verizon:** **$45.45B** (`$45,454,843,197` for 3,511 licenses; announced a $25B JPMorgan Chase loan to fund it)
    - **AT&T:** **$23.4B** (1,621 licenses)
    - **T-Mobile:** **$9.3B** (142 licenses)
    - *(Top 3 combined = ~$78.2B, or 96% of total gross bids)*

---

## 5. Core Visual Proof Mapping (Episode Structure)
- **Ch01 (Cold Open — `PriceTagParadoxSplit`):** `$1.00 FACE VALUE` vs `$3.40 WINNING BID` over sunlit cash/auction B-roll — introduce Shubik's 1971 all-pay twist.
- **Ch02 (The Mechanics — `EscalationBidLadder` Innovation Bet!):** Step-by-step live 2-player ladder (`$0.50 → $0.95 → $1.00 → $1.05 → $2.00 → $3.40`) + `MarkerWaterfallChart` showing how every nickel bid cuts immediate loss by `$0.90` while exploding combined losses (`-$2.40` winner + `-$3.35` loser = `+$5.75` auctioneer profit!).
- **Ch03 (The Psychology Shift — Classroom to Cash):** Teger (1980) 3-phase psychological shift (Profit → Loss Minimization → Spite/Face-Saving) + Murnighan (2002) MBA classroom `$20 → $2,000` (`100×`!) + Augenblick (2016) `166,000` Swoopo penny auctions (`$0.75/click`, `>50%` margin, **`204%`** average revenue on `2,000+` direct cash auctions!).
- **Ch04 (The Billion-Dollar Trap — Spectrum Wars):** UK 3G 2000 (`£3B` forecast → `£22.5B` across `150` rounds, `7.5×`!), Germany UMTS (`€50.8B`), and FCC C-Band 2021 (`$81.17B`: Verizon `$45.45B`, AT&T `$23.4B`, T-Mobile `$9.3B`).
- **Ch05 (Bright Studio 3D — `DollarAuctionDiorama`, compact ~62s):** 3D visual proof of BOTH `bidder_trap` (two raised auction paddles escalating red bid columns around a lone `$1` bill pedestal while gold coins pour to the auctioneer) AND `spectrum_overpay` (3G/5G telecom towers weighed down by massive debt blocks vs the £22.5B → £1.38B UK collapse).
- **Ch06 (The Math Exit — O'Neill 1986 & Real-World Breakpoints):** Barry O'Neill's `$0.60` backward-induction solution under a `$2.50` cap, UK 3G (`£22.5B`) → 4G (`£2.3B`) → 5G (`£1.38B`) learning curve, and Morone et al. (2019) group-vs-solo discipline.
- **Ch07 (The Takeaway — How to Spot All-Pay Games):** 3 structural warning signs of a Dollar Auction in everyday life (non-refundable sunk bids, public rival watching, no pre-committed exit line) + clean receipt sign-off.
