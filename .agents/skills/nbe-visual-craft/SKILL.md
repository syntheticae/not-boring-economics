---
name: nbe-visual-craft
description: >-
  Context-first editorial motion, hand-drawn data visualization, tactile transition,
  cutout choreography, and foley pairing playbook for Not Boring Economics (v4+).
  Use whenever storyboarding, writing, or reviewing Remotion chapter/vertical TSX
  compositions so every beat uses the right visual explanation tool with zero bloat.
---

# Not Boring Economics — Editorial Visual Craft & Data-Viz Playbook (v4)

## 1. Context-First Anti-Clutter Law
- **Max 1 hero visual + 1 annotation layer per beat.** Never stack a chart + cutout + receipt + stamp simultaneously.
- **Ban plain text-only slides:** Every key claim MUST be anchored by real footage, a physical filing/receipt, a cutout, a 3D diorama, or a data visualization.
- **Zero neon / zero glow / zero CSS animations:** Keep strict Forensic Receipt DNA (`#FAFAF7` paper, `#111111` ink, `#C6C6C1` neutral, **ONE** Signal Red `#D7261E` accent; `#FFD43B` only inside 3D coins or highlighter markers). Always memoize `roughjs` generators in `useMemo`.

## 2. Chart-to-Story Decision Matrix (`MarkerChart` + `MarkerCharts.tsx`)
Never default to bar charts back-to-back. Pick the chart whose shape matches the economics claim:

| Data Relationship | Component | When to Use |
| :--- | :--- | :--- |
| Static comparison (2–5 items) | `MarkerChart` | Revenue vs profit side-by-side (`FY25` vs `FY26`). |
| Multi-period trend / divergence | `MarkerLineChart` | Margin erosion, ad share climbing vs retail, gap shading (`fillGapBetweenFirstTwo`). |
| Unit-economics / profit bridge | `MarkerWaterfallChart` | `$299` ticket → fuel → crew → `$29` net + `$41` card check. |
| Share / concentration (`%`) | `MarkerDonutChart` | `89.7%` Data Center share, `21%` of Amex loan book (red pop-out slice). |
| Quick 3s ratio (great on 9:16) | `MarkerSplitBar` | 100% stacked proportion bar with bracket callout. |
| Money / incentive loops (2–4 nodes) | `MarkerFlowDiagram` | Circular financing, co-brand card flows, seller tollbooths. |

## 3. Tactile Transitions (`NBETransitions.tsx`)
Keep **hard cuts at ~65%** so pacing stays crisp. Reserve tactile transitions (**~35%**, at major story turns) using `@remotion/transitions` `<TransitionSeries>` (or `BeatTransitionWrap`) paired with `NBE_TRANSITION_SFX`:
- `paperTearWipe()` → `audio/sfx/paper_snap.wav` (exposing a hidden layer / chapter pivot)
- `redMarkerWipe()` → `audio/sfx/sfx_marker_squeak.wav` (punchline / forensic reversal)
- `deskSlideTransition()` → `audio/sfx/sfx_paper_slide.wav` (new filing or exhibit on desk)
- `whipPanCut()` → `audio/sfx/whip.wav` (fast kinetic jump across comparisons, `8–10` frames)
- `shutterSnapCut()` → `audio/sfx/shutter-modern.wav` (cutting straight into daylight B-roll)

## 4. Interactive Storytelling Components
- **`CutoutStage.tsx`** (4 context-driven modes — replace repetitive static sticker drops):
  - `z-depth-sandwich`: giant condensed word behind keyed cutout.
  - `peel-reveal`: cover object slides away to expose hidden profit engine underneath.
  - `stack-multiply`: 2–6 fanned copies stamping in for ratio claims (`4.1×`).
  - `callout-pin`: cutout + curved `RedPenArrow` + `RedPenNote` pointers.
- **`EvidenceHighlightCard.tsx`**: Archival 10-K / press excerpt with gentle optical settle and irregular `roughjs` marker sweeping **BEHIND** verified phrases (zero invented quotes).
- **`ComparisonScaleBoard.tsx`**: Universal scale contrast (e.g., `80` tickets/boxes/coins/servers ticking in vs `1` slamming Signal Red card).
- **`DeskCameraCanvas.tsx`**: Unbroken `2600×1480` archival graph-paper world where camera glides smoothly from Receipt → Chart → Cutout in one continuous shot (use **1–2 signature shots per episode**).
- **`PerforatedStubTeardown.tsx`** *(promoted from EP05 Gate B `92/100`)*: Tactile physical tear-open reveal — ticket/receipt/boarding-pass splits along a serrated perforation seam (spring physics + `paper_snap.wav` foley) to expose a hidden stacked breakdown with DOM-anchored `<RedPenWrap>` callouts.
- **`PriceTagFlipCompare.tsx`** *(promoted from EP06 Gate B R6 `91/100`)*: Side-by-side die-cut hanging cardboard retail tag (SVG chamfered border + red string + spring pendulum sway) vs serrated thermal service receipt bridged by a Signal Red divergence-ratio badge, DOM-anchored `<RedPenWrap>` marks, zero 2D gold, and `compact` 9:16 mode. Reusable across inflation, markup, and price-paradox episodes.
- **`EndorsedChequeChain.tsx`** *(promoted from EP07 Gate B R3 `89/100`)*: 3-card perforated cheque/ledger endorsement chain (`steps`, `amount`, `signatures`, `stampLabel`, `footerCaption`, `sourceNote`, plus `compact` 9:16 `780px` vertical stack with downward arrows strictly inside `SAFE_9X16`) with spring-slammed Signal Red rubber stamp above Card 03 and zero 2D gold. Reusable across clearing, shadow-money, and multi-party credit-chain episodes.
- **`PaperVsCashReconciler.tsx`** *(promoted from EP08 Gate B R2 `94/100`)*: Two-column SEC forensic ledger comparing Paper GAAP Profit (`leftRows` with ink-struck non-cash items) bridged by an animated `roughjs` Signal Red transfer arrow to Real Cash Flow (`rightRows`, DOM-anchored `<RedPenWrap mode="circle">` bottom line, and spring-slammed Signal Red audit stamp positioned cleanly left of the `PAGE` badge), zero 2D gold, with full `compact` 9:16 vertical stack support. Reusable across accounting-illusion, earnings-quality, and CapEx/FCF divergence episodes.
- **`DoctrineAuditDossier.tsx`** *(promoted from EP09 Gate B R2 `94/100`)*: Archival split forensic exhibit pairing a primary-source treatise/law excerpt leaf (warm parchment, animated `roughjs` Signal Red margin bracket & inline underline) bridged by a `roughjs` Signal Red transfer arrow to a modern SEC Form 10-K / empirical audit ledger (`filingRows`, DOM-anchored `<RedPenWrap mode="circle">` bottom KPI with right-border padding clearance, configurable `treatiseBadge` / `filingBadge`, and dual-polarity spring-slammed verdict stamp `"red" | "ink"`), zero 2D gold, with full `compact` 9:16 vertical stack support. Reusable across Economic Thought Experiments, Regulatory vs. Filing, and Historical Doctrine vs. Modern Data episodes.
- **`StampScripDecayCard.tsx`** *(promoted from EP10 Gate B R2 `96/100`)*: Tactile 1932-style archival demurrage/decay banknote exhibit pairing an engraved face-value certificate panel + live decaying real-value meter (`100 -> 88`, DOM-anchored `<RedPenWrap mode="underline">`) across a dashed perforation seam to a 12-period stamp grid where `-1%` Signal Red relief stamps physically slam frame-by-frame with subtle paper recoil; supports 16:9 side-by-side (`3×4` grid) and `compact` 9:16 stacked (`4×3` grid strictly inside `SAFE_9X16`), zero 2D gold. Reusable across inflation, currency debasement, demurrage, gift-card breakage, and expiring-voucher episodes.
- **`FranchiseFeeSplitCard.tsx`** *(promoted from EP11 Gate B R2 `93/100`, `23/25`)*: Tactile folio/card sleeve (`$190.33` + peeking RFID card) bridged by an animated `roughjs` Signal Red split fork to dual asymmetric Brand Franchisor/Platform vs. Asset-Heavy Operator ledgers (`DOM-anchored <RedPenWrap mode="circle">`, spring-slammed Signal Red rubber audit stamp above the top ledger, parameterized compact footer strip), zero 2D gold, with full 16:9 and `compact` 9:16 vertical stack support. Reusable across franchising, marketplace take-rate, licensing, and platform-vs-supplier episodes (McDonald's, Airbnb, Uber, App Store).
- **`EscalationBidLadder.tsx`** *(promoted from EP12 Gate B R2 `95/100`, `23/25`)*: Animated 2-player all-pay / escalation ladder (`rungs`, `trapCallout`, `settlements`, `stampLabel`) with live loss-pressure bars, `roughjs` Signal Red lock-in bracket, DOM-anchored `<RedPenWrap>` underline & settlement circle, and spring-slammed rubber audit stamp cleanly above the top border; zero 2D gold, supporting full 16:9 and `compact` 9:16 vertical layouts. Reusable across game-theory escalation, price wars, auction fever, tariff retaliation, and sunk-cost episodes.
- **`DualPriceStickerTicker.tsx`** *(promoted from EP13 Gate B R2 `95/100`, `24/25`)*: Tactile dual supermarket price-sticker comparison exhibit pairing an animated multi-layer price-gun volatile currency stack (`volatileSteps`, slamming tilted layers with micro-recoil + grounded 5-node escalation trajectory strip) beside a dead-still obsidian/archival anchor-unit tag (`anchorValue`, `anchorUnit`, DOM-anchored `<RedPenWrap>` circle/underline + flat 5-node anchor strip), bridged by a `roughjs` Signal Red daily-parity arrow and spring-slammed rubber audit stamp cleanly above the top border; zero 2D gold, supporting 16:9 side-by-side and `compact` 9:16 stacked layouts (`4.25×` multiplier badge, strictly inside `SAFE_9X16`). Reusable across hyperinflation, FX devaluation, dual-currency, shrinkflation, and pricing-power episodes.
- **`MarketplaceFloatSiphonCard.tsx`** *(promoted from EP14 Gate B R2 `95/100`, `24/25`)*: Forensic marketplace transaction-to-float exhibit pairing a 3-band consumer checkout breakdown (`bands`, proportional pass-through vs siphon cost vs real GAAP operating profit with DOM-anchored `<RedPenWrap mode="underline">`) bridged by an animated `roughjs` Signal Red siphon conduit (`2–5 YR LAG`) to a multi-year captive reserve/float vault ledger (`rollforwardRows`, DOM-anchored `<RedPenWrap mode="circle">` reserve pool hero, 3-tile collateral/yield summary strip, and spring-slammed rubber audit stamp cleanly above the top border); zero 2D gold, supporting 16:9 side-by-side and `compact` 9:16 stacked layouts strictly inside `SAFE_9X16`. Reusable across marketplace take-rate, insurance/gift-card/escrow float, and working-capital episodes.
- **`CommodityBarterRateBoard.tsx`** *(promoted from EP15 Gate B R2 `95/100`)*: Forensic dual-price commodity-money purchasing-power exhibit pairing a Base Monetary Specimen card (`specimenStickerPrice`, hero cutout, DOM-anchored `<RedPenWrap mode="circle">`, and intrinsic survival/shelf-life/labor-hour attributes) bridged by an animated `roughjs` Signal Red purchasing-power conduit (`YARD TRADE · UP TO 9.2×`) to a 4-row informal exchange board (`rows`, official sticker price vs commodity-unit price with DOM-anchored `<RedPenWrap mode="underline">`, multiplier pills, and spring-slammed Signal Red rubber audit stamp cleanly above the top card border); zero 2D gold, supporting full 16:9 side-by-side and `compact` 9:16 vertical stack layouts strictly inside `SAFE_9X16`. Reusable across commodity-money, barter/shadow-FX, purchasing-power parity, prison/ration/camp economies, and inflation-arbitrage episodes.
- **`HotellingLineArena.tsx`** *(promoted from EP16 Gate B R2 `96/100`)*: Interactive 2-stage spatial duopoly equilibrium exhibit comparing Stage A (Socially Optimal 1/4 & 3/4 Split: 50%/50% share, 0.125-mi walk) against Stage B (Selfish Nash Dead-Center 1/2 Cluster: still 50%/50% share, 0.250-mi walk = `2.0×` travel penalty) with sliding store-cutout pins, `roughjs` Signal Red stranded-edge hachure zones & inward-leapfrog conduit, DOM-anchored `<RedPenWrap mode="circle">`, above-border rubber stamp, zero 2D gold, and full 16:9 + `compact` 9:16 `SAFE_9X16` layouts. Reusable across spatial competition, duopoly, median-voter, product-spectrum, and schedule-clustering episodes.
- **`RazorBladeLockInBoard.tsx`** *(promoted from EP17 Gate B R1 `97/100`)*: Forensic 2-stage hardware loss-leader vs. recurring cohort harvest exhibit pairing Stage 1 (Subsidized Hardware Bait: exact-percentage billed revenue bar vs. `roughjs` Signal Red cross-hatched manufacturing/install cost bar + DOM-anchored `<RedPenWrap mode="circle">` negative margin badge) bridged by an animated `roughjs` Signal Red lock-in conduit (`164K LOCKED · 189K BY Q3 '26`) to Stage 2 (Recurring Cohort Harvest: dual Fintech + SaaS gross-profit progress bars + dark-ink combined gross-profit verdict box with `<RedPenWrap mode="circle">` and payback multiplier pill + above-border spring rubber audit stamp); zero 2D gold, supporting 16:9 side-by-side and `compact` 9:16 vertical stack (`SAFE_9X16`) with auto-rotated downward arrow. Reusable across razor-and-blades, hardware wedge, game-console subsidy, printer/ink, and aftermarket tollbooth episodes.
- **`PositionalScarcityBoard.tsx`** *(promoted from EP18 Gate B R2 `95/100`)*: Forensic 2-stage supply-elasticity vs. post-price rationing comparison exhibit pairing Stage 1 (Zero-Elasticity Positional Bottleneck: 100%-elastic manufactured goods progress bar vs. `roughjs` Signal Red cross-hatched fixed positional supply bar + hero cutout + DOM-anchored `<RedPenWrap mode="circle">` contention ratio badge `3,000 : 1`) bridged by an animated `roughjs` Signal Red allocation conduit (`BAN $ CASH? -> 4 CURRENCIES`, auto-rotated downward in compact 9:16) to Stage 2 (4-Mechanism Rationing Matrix: Time Queue vs. Lottery/Shadow Cash vs. Committee Rank vs. Commons Lease Dividend with DOM-anchored `<RedPenWrap mode="underline">` winner row and above-border spring rubber audit stamp); zero 2D gold, supporting 16:9 side-by-side and `compact` 9:16 vertical stack (`SAFE_9X16`). Reusable across scarcity, rent-control/waitlist, housing supply, market-design, and non-price allocation episodes.

## 5. Visual-Action ↔ Foley Pairing
- Chart draw / line reveal → `audio/sfx/sfx_pen_scratch.wav`
- Red pen circle / marker wipe → `audio/sfx/sfx_marker_squeak.wav`
- Paper tear / exhibit reveal → `audio/sfx/paper_snap.wav`
- Cutout slam / card hit → `audio/sfx/sfx_card_slap.wav`
- Biggest 10-K twist → **`0.5s` BGM dip** + `audio/sfx/sub_drop.wav`

## 6. Per-Episode Diversity Budget (EP05+)
- `>= 3` distinct chart types (zero consecutive identical chart types)
- `>= 2` tactile transition types (`TransitionSeries` or `BeatTransitionWrap`)
- `>= 1` `EvidenceHighlightCard`
- `>= 1` `CutoutStage` interactive choreography
- `>= 1` `DeskCameraCanvas` continuous shot

## 7. NBE v5.0 Studio Upgrade (EP19+ — Preserve Real B-Roll Baseline & Channel Identity Firewall)
- **Strict Channel Identity Firewall vs. Blueprint Earth:** NBE owns **Warm Archival Cream (`cream`)**, **Obsidian Ink (`ink`)**, and **Signal Red (`crimson`)** with **editorial printer's registration marks** (`+` / `L` corner crop ticks) — **NEVER cyanotype blue (`#1456A6`/`#0E2A4D`)**, **NEVER CAD dimension arrows**, and **NEVER 2D gold** (`#FFD43B`/`#F5B800` remains strictly 3D IsoDiorama coins).
- **Upgraded 3-Surface Studio-Lit Ledger Grid (`GraphPaperDesk`):** Use `surface="cream" | "ink" | "crimson"` for rhythmic contrast across chapters and Shorts (`24px/120px` precision ledger grid + overhead studio radial lighting, zero `mixBlendMode: "multiply"`).
- **Transient B-Roll Overlays (`BrollOverlayKitNBE.tsx`, required `>= 2`/episode in `EP19+`):** Mount `BrollStickerPopupNBE` (Nano Banana 3D cutout + `roughjs` red arrow), `BrollFloatingStatChartNBE`, and `BrollRedMarkerSpotNBE` inside `<SplitFootageDesk mode="fullbleed">{children}</SplitFootageDesk>` so real daylight footage stays visually dynamic every 3 seconds.
- **Selective Motion Pieces (complementing — NEVER replacing — real B-roll):**
  - `ForensicMapCanvas.tsx`: merged 2-path `d3-geo` + `topojson-client` world map on `cream` or `ink` ledger grid with animated Signal Red capital/trade arcs.
  - `StagedMarkerLineChart.tsx`: narration-synced progressive borderless line chart (`framed={false}` default).
  - `SplitFlapCounterNBE.tsx`: tactile mechanical price/metric flip counter (`ink | paper | red`).
- **Audible CC0 Studio Music Bank (`public/audio/nbe_studio/`, `<= 12 MB`, 8 distinct CC0 1.0 tracks at exact `-16.0 LUFS`):** Rotate A/B variants across `forensic_groove`, `market_pulse`, `ledger_tension`, and `payoff_lift`. Keep `CinemaAudioBedNBE` `bgmUnderVoVol` at `0.28` (`>= 0.22` floor in `EP19+`, looped seamlessly, with `pauseBloomWindows` + pre-punchline `silenceDips`).
- **Shorts Velocity (`EP19+`):** Target `<= 3.5s` per visual cut with bold `cream` / `ink` / `crimson` / `daylight B-roll` alternation.
