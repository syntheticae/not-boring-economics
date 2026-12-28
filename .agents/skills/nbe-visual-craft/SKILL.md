---
name: nbe-visual-craft
description: >-
  Context-first editorial motion, kinetic explanatory typography, hand-drawn data visualization,
  tactile transition, cutout choreography, kinetic 3D editorial stages, and continuous single-track
  studio audio playbook for Not Boring Economics (v5.3). Use whenever storyboarding, writing, or
  reviewing Remotion chapter/vertical TSX compositions.
---

# Not Boring Economics — Editorial Visual Craft & Data-Viz Playbook (v5.3)

## 1. Context-First Anti-Clutter Law
- **Max 1 hero visual + 1 annotation layer per beat.** Never stack a chart + cutout + receipt + stamp simultaneously.
- **Ban plain text-only slides:** Every key claim MUST be anchored by real footage, a physical filing/receipt, a cutout, a 3D diorama, or a data visualization.
- **Zero neon / zero glow / zero CSS animations:** Keep strict Forensic Receipt DNA (`#FAFAF7` paper, `#111111` ink, `#C6C6C1` neutral, **ONE** Signal Red `#D7261E` accent; `#FFD43B` strictly inside 3D coins only). Always memoize `roughjs` generators in `useMemo` before any early returns.

## 2. Chart-to-Story Decision Matrix (`MarkerChart` + `MarkerCharts.tsx`)
Never default to bar charts back-to-back. Pick the chart whose shape matches the economics claim:

| Data Relationship | Component | When to Use |
| :--- | :--- | :--- |
| Static comparison (2–5 items) | `MarkerChart` | Vertical revenue vs profit bars (`FY25` vs `FY26`, pass `startFrame={-28}`). |
| Ranked horizontal comparison (3–5 items) | `EditorialBarChart` | Horizontal `roughjs` hachure bars (`cream`/`ink`/`crimson`) with bar-synced label reveal & `*italic*` headline emphasis (zero CSS blur). |
| Multi-period trend / divergence | `MarkerLineChart` / `StagedMarkerLineChart` | Margin erosion, ad share climbing, gap shading (`fillGapBetweenFirstTwo`). |
| Unit-economics / profit bridge | `MarkerWaterfallChart` | `$299` ticket → fuel → crew → `$29` net + `$41` card check. |
| Share / concentration (`%`) | `MarkerDonutChart` | `89.7%` Data Center share, `21%` loan book (red pop-out slice). |
| Quick 3s ratio (great on 9:16) | `MarkerSplitBar` | 100% stacked proportion bar with bracket callout. |
| Money / incentive loops (2–4 nodes) | `MarkerFlowDiagram` | Circular financing, co-brand card flows, swap cycles. |

## 3. Tactile Transitions (`NBETransitions.tsx`)
Keep **hard cuts at ~65%** so pacing stays crisp. Reserve tactile transitions (**~35%**, at major story turns) using `BeatTransitionWrap` paired with `NBE_TRANSITION_SFX`:
- `paperTearWipe()` → `audio/sfx/paper_snap.wav` (exposing a hidden layer / chapter pivot)
- `redMarkerWipe()` → `audio/sfx/sfx_marker_squeak.wav` (punchline / forensic reversal)
- `deskSlideTransition()` → `audio/sfx/sfx_paper_slide.wav` (new filing or exhibit on desk)
- `whipPanCut()` → `audio/sfx/whip.wav` (fast kinetic jump across comparisons, `8–10` frames)
- `shutterSnapCut()` → `audio/sfx/shutter-modern.wav` (cutting straight into daylight B-roll)

## 4. Core Storytelling Components & Promoted Catalog
- **`EditorialTextReveal.tsx` (v5.3):** Swangle-safe masked baseline serif headline reveal (`EditorialHeadlineReveal` supporting `*italic*` focal words), staggered line-by-line subtitle reveal (`EditorialSubtitleReveal`), and bar-synced character reveal (`SyncedLabelWipe`). Built into `MarkerCharts.tsx`, `MarkerChart.tsx`, and `StagedMarkerLineChart.tsx` by default — use as flexible craft tools, never rigid copy-paste templates.
- **`CutoutStage.tsx`** (`z-depth-sandwich`, `peel-reveal`, `stack-multiply`, `callout-pin` with `noteColor="#FAFAF7"` on `ink`/`crimson`).
- **`EvidenceHighlightCard.tsx`**: Archival excerpt with `highlightColor="red"` (yellow wash banned EP16+).
- **`ComparisonScaleBoard.tsx`**, **`DeskCameraCanvas.tsx`** (keep exhibits inside `[96..1820]`), **`ThermalReceipt.tsx`** (`printStartFrame={-45}`, single-token circled price), **`PnLStatement.tsx`**.
- **Promoted EP05–EP21 Forensic Boards (`18` reusable components):** See full reference catalog in [references/promoted-components.md](references/promoted-components.md). Reuse before inventing; always wrap multi-shot promoted boards (`MatchingChainBoard`, etc.) in `<MotionHold>` + timed margin callouts so `tempo.py` never hits `0.0%` dead windows.

## 5. Visual-Action ↔ Foley Pairing (`volume <= 0.22` on 16:9)
- Chart draw / line reveal → `audio/sfx/sfx_pen_scratch.wav`
- Red pen circle / spidol arrow / marker wipe → `audio/sfx/sfx_marker_squeak.wav`
- Paper tear / exhibit reveal / stamp slam → `audio/sfx/paper_snap.wav`
- Cutout / 3D sticker slam → `audio/sfx/sfx_card_slap.wav`
- Biggest forensic twist → **`0.5s` BGM dip** (`silenceDipsSec`) + `audio/sfx/sub_drop.wav`

## 6. Per-Episode Diversity Budget (EP05+)
- `>= 3` distinct chart types (zero consecutive identical chart types), placed on beat midpoints (`50%`) so Gate B grids sample them cleanly
- `>= 2` tactile transition types (`BeatTransitionWrap`), `>= 1` `EvidenceHighlightCard`, `>= 1` `CutoutStage`, `>= 1` `DeskCameraCanvas`

## 7. NBE v5.0 / v5.1 Surfaces, Maps & Zero-Promo Shorts
- **Channel Identity Firewall vs. Blueprint Earth:** NBE owns **Warm Archival Cream (`cream`)**, **Obsidian Ink (`ink`)**, and **Signal Red (`crimson`)** with **editorial printer's registration marks** (`GraphPaperDesk`) — **NEVER cyanotype blue (`#1456A6`/`#0E2A4D`), CAD dimension arrows, or 2D gold**.
- **Daylight B-Roll Overlays (`BrollOverlayKitNBE.tsx`, `>= 2`/ep):** Mount `BrollStickerPopupNBE`, `BrollFloatingStatChartNBE`, and `BrollRedMarkerSpotNBE` inside `<SplitFootageDesk mode="fullbleed">`.
- **`ForensicMapCanvas.tsx` (v5.1):** 2-path merged world map with greedy 2D pin collision avoidance + dashed leader lines (`labelSide` override for dense European clusters).
- **`VerticalForensicSlab` & Zero Promo Shorts:** Use `VerticalForensicSlab` on 9:16 `ink`/`crimson` beats for staggered reveals and balanced lower evidence anchors; keep surface alternation `<= 3.5s`; strictly ban channel promo end-cards (`pre_flight_lint.py` enforced).

## 8. NBE v5.3 Strict Single-Track Rotated Master Audio & Kinetic 3D Editorial Stage (`EP23+`)
- **Curated 3-Track Full-Groove CC0 Studio Palette (`public/audio/nbe_studio/`, `manifest.json` `v5.2.1`):** Use ONLY the 3 user-approved bright editorial grooves (`#1 bgm_nbe_market_a.mp3` *Funkeriffic*, `#2 bgm_nbe_forensic_a.mp3` *Gotta Keep On Movin*, `#3 bgm_nbe_market_b.mp3` *Take the Ride* — 0% overlap with Blueprint Earth). **PERMANENTLY BAN** dramatic thriller/sad tracks (`bgm_nbe_tension_a.mp3` *Final Step*, `bgm_nbe_tension_b.mp3` *Asking Questions*), retired tracks (`bgm_nbe_forensic_b/payoff_a/payoff_b.mp3` banned `EP22+`), and legacy `nbe_grooves`.
- **Strict Single-Track Cross-Episode Rotation (`EP23+` Hard Gate):** Starting at **`EP23+`**, assign **strictly `1` single continuous BGM track across all 7 chapters** of a 16:9 episode (**zero mid-episode track crossfades**, hard-enforced by `pre_flight_lint.py` and `master_v5_singlepass.py`). Rotate across episodes cleanly through `bgm_nbe_market_a.mp3 → bgm_nbe_forensic_a.mp3 → bgm_nbe_market_b.mp3`, and always persist `bgmActs: ["bgm_nbe_*.mp3"]` on the completed episode entry in `data/episode_registry.json`.
- **Zero-Seam Master Mixing:**
  - Pass **`bgmMode="master"`** on every 16:9 chapter `<CinemaAudioBedNBE>` (emits dry VO + SFX from `render-matrix`), and store per-chapter local `silenceDipsSec` in `src/data/<ep>_timeline.json`. `master_v5_singlepass.py --bgm-timeline` synthesizes one unbroken `qsin` groove-looped bed (`loopStartSec`, zero fade-holes, `bgmActCount: 1`), applying deterministic beat pause-blooms & pre-punchline dips before 2-pass `loudnorm` + dual-stage `alimiter`.
  - Keep `bgmMode="embedded"` (`bgmUnderVoVol=0.28`) on single-file 9:16 Shorts (`Short1`, `Short2`).
- **Kinetic 3D Editorial Stage (`DioramaEditorialLayer.tsx`):**
  - Never leave a Bright Studio 3D diorama frozen on flat beige void after frame 30 or fake pacing by slicing one static diorama into duplicate consecutive `<Sequence>` blocks.
  - Every 3D diorama hold `> 6s` (`> 210f`, enforced by `pre_flight_lint.py`) MUST combine:
    1. **Continuous Mid-Beat 3D Physics/Action** (e.g., `BlockedAttemptStream` rebounding parcels, cascading dominoes, gliding courier streams, multi-stage camera zoom push-in), AND
    2. **`DioramaEditorialLayer`** evolving every `3–4s` synced to narration + foley SFX: subtle archival ledger grid + timed `Caveat` spidol notes with curved `roughjs` arrows pointing to 3D objects + `roughjs` marker accents (`x-strike`/`circle`) + hoisted `media/nbe/...` Nano Banana 3D cutout stickers + floating Forensic mini-chart card + slamming verdict stamp (`mean_luma >= 165`, zero 2D gold, keep shared diorama components 100% episode-agnostic via `editorialLayer` props!).
