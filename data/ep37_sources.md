# EP37 Sources - Why 10x Efficiency Raises Total Demand (Jevons Paradox)

- **EP37** | **Track 3** (Formal Mechanism + Empirical Baselines) | **Verified:** 2026-12-31
- **YPP:** Strictly empirical microeconomics (elasticity, satiation, latent demand). Zero partisan climate/policy framing, zero financial advice; daylight props only.

## 1. Verified Master Number Sheet

|Metric|Verified Value|Period|Source|
|---|---:|---|---|
|Watt vs. Newcomen fuel|**~75% less coal (~4x)** (50% vs. Smeaton's Newcomen: 8.8 lb/hp-hr)|1769/1776|Britannica; Hills (1989); [1]|
|Steam efficiency gain|**>=10x** in <100 yrs|1769-1859|Jevons (1865), Ch. VII [1]|
|England & Wales coal|**84,000->140,810->408,680->1,689,100 TJ** (**12x** 1750s-1850s; **4.1x** 1800s-1850s)|1700s-1850s|Wrigley (2013), Tbl 1 [2]|
|England & Wales coal/cap|**14,719->21,403->41,373->88,779 MJ/person**|1700s-1850s|Wrigley (2013), Tbl 3 [2]|
|British coal output|**~10M->~80M (1860)->~86M (1863)->~93-95M tons** (~3.5%/yr)|~1800-1865|Jevons (1865/66), Ch. XII [1]|
|UK real price (1M lm-h)|**<1/3,000th** of 1800 (**£1.7** in 2000; ~£34k in 1300->£2.15 in 2023, 2000£)|1300-2023|Fouquet & Pearson/OWID [4]|
|UK avg light efficiency|**30->25,000 lm-h/kWh** (~1,000x; `1,000 lm-h/kWh = 1 lm/W`)|1700-2000|Fouquet & Pearson/OWID [4]|
|Luminous efficacy|Candle **0.10**->gas **0.25**->1883 bulb **2.6**->incand. **13-14.2**->CFL **68**->LED **100-166 lm/W**|1800-2020s|Nordhaus (1997) [3]; DOE|
|UK light output vs. GDP|**6,500x** per capita; **25,000x** total (real GDP/cap **15x**)|1800-2000|Fouquet & Pearson/OWID [4]|
|Labor per 1,000 lm-h|**5.4 hrs** (1800)->**0.22 hrs** (1900)->**0.00012 hrs** (~0.4 sec, 1992)|1800-1992|Nordhaus (1997) [3]|
|Household direct rebound|**5-30%** (heat **10-30%**, auto **10-30%**, cool **1-26%**, appliances **<5%**; <=**60%** w/ macro)|Surveys|Sorrell [5]; Gillingham [6]|
|New US fridge energy|**1,800 kWh/yr (1974)->450 (2001/09)** (**-75%**)->**411** (2022 std); size ->~20 cu ft|1974-2022|Rosenfeld (1999); EIA [7]|
|Koomey's Law (ops/kWh)|Doubled every **1.57 yrs** (~100x/dec; PCs **1.52 yrs**); **2.6 yrs** (~16x/dec) post-2000|1946-2009+|Koomey et al. (2011/2016)|
|LLM cost (GPT-3.5 lvl)|**$20.00->$0.07 / 1M tokens** (**>280x drop**, MMLU >=64.8%)|Nov 22-Oct 24|Stanford HAI [9]; Epoch [10]|
|LLM cost (GPT-4/trend)|**$37.50->$0.18 / 1M tokens** (**>200x**); **9x-900x/yr** (median **50x/yr**, 6 benchmarks)|Mar 23-Feb 25|Epoch AI (Mar 2025) [10]|
|Global data center power|**~415 TWh (2024, ~1.5%)->485 TWh (2025, +17%)->~945-950 TWh (2030 Base, ~3%)**|2024-2030|IEA (2025 [8]; 2026 *Key Qs*)|

## 2. Four Core Evidence Pillars & Caveats

### Pillar 1: Jevons (1865), *The Coal Question* & British Coal
- **Quotes [1]:** 1st ed. **1865** (2nd ed. 1866), Ch. VII: *"It is wholly a confusion of ideas to suppose that the economical use of fuel is equivalent to a diminished consumption. The very contrary is the truth."* And: *"Whatever, therefore, conduces to increase the efficiency of coal, and to diminish the cost of its use, directly tends to augment the value of the steam-engine, and to enlarge the field of its operations."*
- **Trigger:** Newcomen's 1712 engine converted **~0.5%-1%** of coal heat to work [2], confining it to mine pitheads. Watt's separate condenser (**1769** patent, **1776** rollout; ~500 Boulton & Watt engines by 1800) cut coal/hp ~75%, unlocking factories, iron, and rail. In Scottish hot-blast iron, cutting coal/ton *"to less than one-third"* drove *"a ten-fold total consumption"* [1].
- **Caveats:** UK coal peaked in 1913 (~292M tons), half Jevons's extrapolation, as oil/rivals emerged; population, rail, and iron amplified coal use alongside Watt [2].

### Pillar 2: Historical Lighting Efficiency & Consumption
- **Collapse & Surge [3][4]:** In 1300, English homes averaged ~8.4 lm-h/day (~3,000 lm-h/yr, <1 hr of one modern LED) [4]. Over 1800-2000, real UK light cost fell <1/3,000th while per-capita light rose 6,500x and total light 25,000x [4]. Nordhaus showed standard CPIs missed this ~1,000x quality-adjusted drop [3].
- **Caveats:** Don't conflate **lumen-hours (+25,000x)** with **lighting energy**. Once rich-world rooms saturated, incandescent->LED **cut** US lighting bills (EIA RECS: $147 in 2015 -> $91 in 2020).

### Pillar 3: Formal Elasticity & Refrigerator Counter-Example
- **Identity [5]:** With service `S = ε * E` and effective price `P_S = P_E / ε` (fixed `P_E`), efficiency elasticity of energy is **`η_ε(E) = η_ε(S) - 1 = |E_d| - 1`** (`|E_d|` = service own-price elasticity):
  - `|E_d| < 1` (inelastic; rebound <100%) -> `η_ε(E) < 0`: efficiency **cuts** energy use.
  - **`|E_d| > 1` (elastic; rebound >100%) -> `η_ε(E) > 0`**: **Backfire (Jevons Paradox)**—energy rises.
- **Consensus [5][6]:** Gillingham et al. (2013 *Nature* 493: 475-476): *"behavioural responses shave 5-30% off intended energy savings, reaching no more than 60% when combined with macroeconomic effects."* Gillingham et al. (2016 *REEP* [6]): *"little support for the so-called backfire hypothesis."* Sorrell (2009): economy-wide backfire is *"far from conclusive."*
- **Steelman Counter-Example (US Fridges) [7]:** New US fridge kWh fell 75% (1974-2001/09) while volume grew to ~20 cu ft and real price dropped ~two-thirds (Rosenfeld 1999; EIA [7]; ASAP). **Why no backfire?** Cold storage is **satiated** (`|E_d| << 1`)—homes don't buy five fridges. Backfire hits **unsaturated general-purpose inputs**, not satiated appliances.

### Pillar 4: Modern Compute, AI Inference & Data Centers
- **Compute & AI [9][10]:** Koomey's Law doubled ops/kWh every 1.57 yrs (1946-2009), slowing to 2.6 yrs post-2000 (Dennard end ~2005). AI hardware cost fell **30%/yr** and energy efficiency rose **40%/yr** [9]; GPT-3.5 cost fell >280x, GPT-4 >200x [9][10]; enterprise adoption hit **78% (2024)** vs. **55% (2023)** [9].
- **Grid Load [8]:** IEA *Energy & AI* (Apr 2025, excl. crypto): ~415 TWh (2024, +12%/yr prior 5 yrs) -> ~945 TWh (2030 Base; AI servers +30%/yr; 2035: ~700 TWh Headwinds to >1,700 TWh Lift-Off) [8]. IEA 2026 *Key Questions*: 485 TWh (2025, +17%; AI-focused **+50%**, tripling by 2030 to ~950 TWh total)—per-task AI energy drops **>=10x/yr**, yet reasoning/video/agentic queries use **100x-1,000x** more energy than plain text.
- **Quote:** Satya Nadella (X, Jan 27, 2025): *"Jevons paradox strikes again! As AI gets more efficient and accessible, we will see its use skyrocket, turning it into a commodity we just can't get enough of."* (Intuition only; zero stock framing.)
- **Caveat:** Total data center power (415-485 TWh) includes cloud/storage/streaming—never call it "AI-only" or mix with crypto.

## 3. Primary Reference URLs (10 Verified)
1. Jevons (1865/66), *The Coal Question* (OLL): https://oll.libertyfund.org/titles/jevons-the-coal-question
2. Wrigley (2013), *Phil. Trans. R. Soc. A*: https://royalsocietypublishing.org/rsta/article/371/1986/20110568/59463/Energy-and-the-English-Industrial-RevolutionEnergy
3. Nordhaus (1997), *History of Lighting* (NBER): https://www.nber.org/system/files/chapters/c6064/c6064.pdf
4. OWID, *Light at Night* (Fouquet & Pearson): https://ourworldindata.org/light-at-night
5. Sorrell et al. (2009), *Energy Policy*: https://downloads.regulations.gov/NHTSA-2021-0053-1643/attachment_123.pdf
6. Gillingham, Rapson & Wagner (2016), *REEP*: https://resources.environment.yale.edu/gillingham/GillinghamRapsonWagner_Rebound.pdf
7. US EIA, *Today in Energy* (Fridges): https://www.eia.gov/todayinenergy/detail.php?id=3030
8. IEA, *Energy and AI* (Apr 2025): https://www.iea.org/reports/energy-and-ai/energy-demand-from-ai
9. Stanford HAI, *2025 AI Index*: https://hai.stanford.edu/ai-index/2025-ai-index-report
10. Epoch AI, *LLM Inference Prices* (2025): https://epoch.ai/data-insights/llm-inference-price-trends
