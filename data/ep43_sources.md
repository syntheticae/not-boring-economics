# EP43 Source Dossier: Why a 26-Lane Freeway Made Traffic Worse
**Braess's Paradox, Induced Demand & Congestion Pricing** | **Track 3 (Formal Model + Empirical)** | **Verified:** Jan 2, 2027 | **URLs:** 10

> **YPP Strict:** 100% empirical game theory, transport economics & official/academic records. Zero financial/policy advocacy, zero partisan politics (omit NYC legal disputes), zero crashes, zero unverified Stuttgart 1969 folklore. Daylight props & math boards only.

## 1. Formal Model: Braess's Paradox & Selfish Routing (`[S1][S2]`)
Under decentralized Nash/Wardrop User Equilibrium, drivers minimize *private* time and ignore externalities imposed on others (`[S1]`). Adding an unpriced shortcut shifts selfish routing onto shared bottlenecks, slowing **all drivers** with **zero new cars**.

|Model|Baseline (2 Routes)|Expanded (+Shortcut `A -> B`)|Delta & PoA|Ref|
|---|---|---|---|---|
|**4,000-Driver Board** *(EP43 `Ch02`/Shorts)*|`4,000` cars; `T/100` (`Start->A`,`B->End`) & `45m` fixed (`Start->B`,`A->End`). Split `2,000/2,000` -> **`20+45 = 65 min`** (`260k` min)|Add `0m` one-way `A->B`. Dominant strategy (`4000/100=40<45` both legs): all `4,000` take `Start->A->B->End` -> **`40+0+40 = 80 min`** (`320k` min)|**`+15 min` (`+23.1%`)**; PoA **`80/65 ≈ 1.23`**; **`0` new cars**|`[S1][S2]`|
|**Braess Original (1968/2005)**|`6` units; `10x` & `x+50`. Split `3/3` -> **`30+53 = 83`**|Add `x+10`. Split `2/2/2` across 3 paths -> **`92`** for all|**`+9` (`+10.8%`)**; holds for `2.58<d<8.89` (Pas-Principio '97)|`[S1]`|
|**Linear-Latency Ceiling** *(Roughgarden & Tardos '02)*|Unit diamond (`x` & `1`): Social Opt `0.5/0.5` -> **`1.5`**|`0`-cost shortcut puts all flow on `x+x` -> **`2.0`**|Worst-case linear **PoA `<= 4/3` (`+33.3%`)**; general `<= OPT(2x)`|`[S2]`|
|**Pricing Cure** *(Vickrey '63/'69; Dafermos '71)*|Unpriced Nash diverges from System Optimum|Marginal-cost toll `r_l = c'_l(f_l) - c_l(f_l)` (or closing/tolling `A->B`)|Restores **`65 min`** System Optimum as Nash Equilibrium|`[S1][S7]`|

## 2. Empirical Case Ledger (`[S3]`–`[S10]`)

|Case / Study|Scope & Intervention|Verified Empirical Outcome|Context & Mechanism|Ref|
|---|---|---|---|---|
|**Fundamental Law of Road Congestion** *(Duranton & Turner 2011, AER)*|`228` US MSAs (`1983–2003`), IV lane-km -> VKT|**Interstate VKT elasticity `~1.03`** (`1:1` backfill; OLS w/ controls `0.71–0.94`; major urban roads `1.00–1.14`)|`+10%` lanes -> **`9–39%`** household driving, **`19–29%`** trucks (`13%` base), **`~10%`** migration (`+2.1%` pop); **buses alone don't cut VKT**|`[S3]`|
|**Houston Katy Freeway (I-10 W)** *(Done 2008)*|**`$2.8B`** widening to up to **`26` total lanes** (`12` main+`4` managed+`6–8` frontage+aux)|Post-2008 relief faded; TranStar (`2011–14`, 2 segs): AM **`+25m (+30%)`**, PM **`+23m (+55%)`**|Houston pop **`+77%`** (`1993–2017`), lane-mi `+28%`, delay **`+221%`**. Top 100 US metros: lane-mi **`+42%`** > pop **`+32%`**, delay **`+144%`**|`[S4]`|
|**Seoul Cheonggyecheon** *(Jul '03–Sep '05)*|Demolished **`5.8 km` (`3.6 mi`)** elevated highway (`~168k` veh/d: `102.7k` elev+`65.8k` surface); cut road 4->2 lanes/dir|No gridlock; short dip -> **"self-compliance"**: fewer car trips, **`+15.1%`** bus & **`+13.7%`** subway (`2003–08`); downtown cars `-9%`|Paired w/ BRT median bus lanes, longer subway hours & parking fees. **Cairns et al. ('02)** (`70+` road cuts): **median `11%`** traffic vanished|`[S5][S6]`|
|**Singapore ALS->COE->ERP** *('75/'90/'98)*|**1975** ALS (`S$3/d` CBD); **1990** 10-yr COE quota; **1998** RFID **ERP**|1975 ALS cut peak CBD traffic **`~45%`** (`~70%` cars); 1998 ERP cut **`-15%`** more. Quarterly tuning locks **`45–65 km/h`** expressways (`20–30` arterials)|Dynamic loop: `>65 km/h` -> toll cut; `<45 km/h` -> toll raised. Rolling out satellite **ERP 2.0**|`[S8]`|
|**Stockholm Tax** *('06 Trial->'07 Perm.)*|7-mo trial (`Jan 3–Jul 31,'06`), `SEK 10/15/20` cordon (`SEK 60` cap)+`7%` transit|Cordon traffic **`-22%`** (`~20%` perm.); arterial delays **`-33%` AM / `-50%` PM**; inner VKT `-15%`, CO2 `-14%`, transit `+6%` (`+4.5%` toll); retail flat|**Opinion flip:** `55%` opposed (`'05`) -> `53%` approval (`Apr '06`) -> **`53%` Yes** (`Sep 17,'06` City vote) -> **`>70%`** post-rollout; `SEK 650M/yr` surplus (`4-yr` payback)|`[S9]`|
|**NYC Congestion Relief Zone** *(Jan 5, 2025)*|Manhattan `<60th St`; **`$9`** peak / `$2.25` night E-ZPass auto (`$12` '28, `$15` '31)|**Year-1 MTA (`Jan 5,'26`):** **`27M` fewer cars** (`>73k`/d, **`-11%`**); AM crossings **`+23%` faster** (Holland **`+51%`**, Queensboro **`+29.3%`**, Lincoln **`+24.7%`**); **`>$550M`** net rev (`$518M` thru Nov)|CRZ VMT `-7.1%`, truck speed `+5.6%`, crashes `-7%`, injuries `-8%`, PM2.5 **`-22%`** (Cornell), subway entries **`+9%`**, unlocks **`$15B`** capital; sales tax `+6.3%`, Broadway `+23%`|`[S10]`|

## 3. Denominator, Attribution & Puck TTS Guardrails (Gate S Firewall)
1. **Braess vs. Induced Demand:** Braess (`[S1][S2]`) = **fixed demand (`0` new cars)**, selfish rerouting. Duranton & Turner (`[S3]`) + Downs (`1962`, *Traffic Quarterly* 16:393–409, *triple convergence*: time/route/mode) = **elastic demand** filling new lanes `1:1`.
2. **`80/65` vs. `4/3`:** Never equate them. Teaching board (`45m` fixed) gives `80/65 ≈ 1.23` (`+23%`); Roughgarden & Tardos's (`[S2]`) **`4/3` (`+33%`)** is the worst-case bound across all linear-latency networks.
3. **Katy Freeway Scope (`[S4]`):** Specify **`26` total lanes** *incl. managed & frontage roads* (`16–18` freeway-only), date `+30% AM / +55% PM` to **`2011–2014`** TranStar (3–6 yrs post-2008), and note Houston's growth.
4. **Seoul Nuance & Zero Folklore:** Credit BRT/subway expansion + self-compliance (`[S5]`). **BAN** unverified Stuttgart 1969 anecdotes.
5. **Vickrey Origin (`[S7]`):** William Vickrey (`1963` *AER* 53(2):452–465; `1969` *AER* 59(2):251–260; **1996 Nobel**) proved tolls replace deadweight queue time with revenue ("tax switching") and proposed electronic transponders decades early.
6. **Puck TTS Cues (`tts_pronunciation.py`):** `Braess` (*BRESS*, `Braess's`=*BRESS-iz*, *DEE-trikh BRESS* — NEVER *"brace"*), `Cheonggyecheon` (*chong-gyeh-chon*), `Vickrey` (*VIK-ree*), `Duranton` (*doo-RAHN-tohn*), `Tardos` (*TAR-dosh*), `Eliasson` (*eh-LEE-ah-son*), `Katy` (*KAY-tee*), spell out `VMT/VKT` first.

## 4. Verified Primary Sources (`[S1]`–`[S10]`)
- **[S1]** Braess, Nagurney & Wakolbinger (2005; orig. 1968), *Transp. Sci.* 39(4):446–450: https://homepage.rub.de/Dietrich.Braess/Paradox-BNW.pdf
- **[S2]** Roughgarden & Tardos (2002), *How Bad is Selfish Routing?*, *JACM* 49(2):236–259: https://doi.org/10.1145/506147.506153
- **[S3]** Duranton & Turner (2011), *Fundamental Law of Road Congestion*, *AER* 101(6):2616–2652: https://doi.org/10.1257/aer.101.6.2616
- **[S4]** Rice Univ. Kinder Institute (2020), Katy Freeway & 100-City FHWA/TTI Audit: https://kinder.rice.edu/urbanedge/what-if-we-spent-billions-improve-access-instead-gridlock
- **[S5]** Chung, Hwang & Bae (2012), *Cheonggyecheon Restoration*, *Transp. Policy* 21:165–178: https://doi.org/10.1016/j.tranpol.2012.01.009
- **[S6]** Cairns, Atkins & Goodwin (2002), *Disappearing Traffic?*, *Mun. Eng.* 151(1):13–22: https://nacto.org/wp-content/uploads/disappearing_traffic_cairns.pdf
- **[S7]** Nobel Prize Committee (1996), *William Vickrey — Advanced Info* (1969 *AER*): https://www.nobelprize.org/prizes/economic-sciences/1996/advanced-information/
- **[S8]** Singapore MOT, *How ERP Works as a Speed Booster* (`1975` ALS/`1998` ERP): https://www.mot.gov.sg/news-resources/resources/how-erp-works-as-a-speed-booster/
- **[S9]** Eliasson et al. (2009), *Stockholm Trial 2006*, *Transp. Res. A* 43(3):240–250: https://doi.org/10.1016/j.tra.2008.09.007
- **[S10]** MTA (Jan 5, 2026), *NYC Congestion Pricing 1st Anniversary Results*: https://www.mta.info/press-release/icymi-less-traffic-better-transit-its-first-anniversary-governor-hochul-celebrates
