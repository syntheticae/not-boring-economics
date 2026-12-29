---
name: nbe-visual-craft
description: >-
  Context-first editorial motion, auto-dark surface context, kinetic typography,
  hand-drawn charts, tactile transitions, cutout choreography, kinetic 3D stages,
  and continuous single-track studio audio for Not Boring Economics (v5.4). Use
  whenever storyboarding, writing, or reviewing Remotion chapter/vertical TSX.
---

# Not Boring Economics — Editorial Visual Craft & Data-Viz Playbook (v5.4)

## 1. Anti-Clutter Law & `NbeSurfaceContext` Auto-Dark
- **Max 1 hero visual + 1 annotation layer per beat.** Never stack chart + cutout + receipt + stamp simultaneously.
- **No text-only slides or empty lower halves:** Anchor every claim with footage, filing/receipt, cutout, 3D diorama, or chart. On every 16:9 bridge, `crimson`, or compact flow/stamp/counter beat (`<= 560px` primary exhibit), mount `LowerLedgerAnchor` (or `CutoutSpecimenStrip`) from `EpisodeEditorialKit.tsx`.
- **Channel Firewall & Zero Blur:** NBE owns **Cream (`cream`)**, **Obsidian Ink (`ink`)**, and **Signal Red (`crimson`)** with editorial print crop marks (`GraphPaperDesk`) — **NEVER** Blueprint Earth cyanotype blue (`#0E2A4D`/`#1456A6`), CAD arrows, 2D gold (`#FFD43B` strictly 3D coins), CSS animations, or `filter: blur()`. Always memoize `roughjs` in `useMemo` before early returns.
- **`NbeSurfaceContext` Auto-Dark (v5.4):** `<GraphPaperDesk surface={...}>` provides `NbeSurfaceContext` (`useNbeSurface()`). All 6 `MarkerCharts.tsx` components + `MarkerChart.tsx`, `CutoutStage`, and `EpisodeEditorialKit` auto-adapt to `cream`, `ink` (`#181B22` box/pill fills, `NBE_SURFACES.ink.accentText` `#FF625B` red labels, `#FAFAF7` text, `rgba(250,250,247,0.72)` neutral bars), and `crimson` (`#8F140E` box/pill fills, `#FFFFFF` accent text). **Never hardcode `#D7261E` text on `ink`** — use `NBE_SURFACES.ink.accentText` (`#FF625B`).

## 2. Chart-to-Story Matrix (`MarkerChart` + `MarkerCharts.tsx`)
Never repeat chart types back-to-back. Every chart defaults to `useNbeSurface()` (optional `surface` prop) with tightened settled reveal defaults:

| Data Relationship | Component | When to Use |
| :--- | :--- | :--- |
| Static comparison (2–5 items) | `MarkerChart` | Vertical bars (`stagger=5`, `dur=12`; `startFrame={-28}` if pre-settled). |
| Ranked horizontal comparison | `EditorialBarChart` | `roughjs` hachure bars + bar-synced labels (`stagger=6`, `dur=14`, header delay `6`). Auto-fits right column (`<= 34%`); **keep `displayValue <= 12c`** (`<= 10c` in 9:16). |
| Multi-period trend / gap | `MarkerLineChart` / `StagedMarkerLineChart` | Margin erosion, share surge, gap shading (`fillGapBetweenFirstTwo`). |
| Unit-economics bridge | `MarkerWaterfallChart` | `$299` ticket -> costs -> `$29` net + `$41` card check. |
| Share / concentration (`%`) | `MarkerDonutChart` | Concentration share (`stagger=5`, `dur=14`, red pop-out slice). |
| Quick 3s ratio (9:16-ready) | `MarkerSplitBar` | 100% stacked bar with surface-matched halo text. |
| Incentive / money loops | `MarkerFlowDiagram` | 2–4 node loops (`stagger=3`, `fade=8`); pair with `LowerLedgerAnchor` when `height <= 560`. |

## 3. Core Kits, Transitions & Promoted Catalog
- **Tactile Transitions (`NBETransitions.tsx`):** ~65% hard cuts; ~35% tactile wipes via `BeatTransitionWrap` + `NBE_TRANSITION_SFX`: `paperTearWipe` (`paper_snap.wav`), `redMarkerWipe` (`sfx_marker_squeak.wav`), `deskSlideTransition` (`sfx_paper_slide.wav`), `whipPanCut` (`whip.wav`), `shutterSnapCut` (`shutter-modern.wav`).
- **`EpisodeEditorialKit.tsx` & `src/lib/episodeHelpers.ts` (v5.4):** Shared kit (`MotionHold`, `SafeKicker`, `ContrastPenTag`, `SourceBadge`, `HeroMetricCard`, `CutoutSpecimenStrip`, `LowerLedgerAnchor`, `VerticalEvidenceStrip` requiring explicit `sourceRight`) + timeline helpers (`sliceSubShots`, `buildBeatSfx`, `buildBeatBlooms`, `wordCueLocal`, `createChapterHelpers`, `createVerticalHelpers`) so episode helpers stay ~10 lines.
- **`EditorialTextReveal.tsx`:** Swangle-safe masked serif `*italic*` headlines, staggered subtitles, and `SyncedLabelWipe` (craft tool, never rigid template).
- **`CutoutStage.tsx`:** 4 modes (`z-depth-sandwich` auto-scales word & clamps cutout `<= 42%` width; `callout-pin` uses `useNbeSurface()` for `#FAFAF7` dark notes & clamps `noteY >= 196`; `peel-reveal`; `stack-multiply`). Never combine `EvidenceHighlightCard` with `z-depth-sandwich`.
- **Desk & Receipt Tools:** `EvidenceHighlightCard` (`highlightColor="red"`), `ComparisonScaleBoard`, `DeskCameraCanvas` (`[96..1820]`), `ThermalReceipt` (`printStartFrame=-18`, `framesPerLine=4`), `SplitFlapCounterNBE` (`flipFrame=8`, `flipDuration=10`, `#FF625B` ink flip), `PnLStatement`, `ForensicMapCanvas` (2D pin collision avoidance + `labelSide`).
- **Promoted Forensic Boards:** See the living catalog in [references/promoted-components.md](references/promoted-components.md). Reuse before inventing; wrap multi-shot promoted boards in `<MotionHold>` + timed margin callouts so `tempo.py` never stalls.

## 4. Pre-TSX 1080p B-Roll Screening, Overlays & Zero-Promo Shorts
- **Pre-TSX 1080p Crop Screening (v5.4):** Inspect BOTH `out/<ep>_broll_verify.jpg` (`960x540` tiles) AND `out/<ep>_broll_1080p_crops.jpg` (1:1 native 1080p center + upper-third crops) before wiring TSX to catch foreign text, dials, watermarks, or non-English keycaps. Zero within-chapter or adjacent-chapter duplicate B-roll clips.
- **B-Roll Overlays (`BrollOverlayKitNBE.tsx`, `>= 2`/ep):** Mount `BrollStickerPopupNBE`, `BrollFloatingStatChartNBE` (`#FF625B` on dark `tone="ink"`), and `BrollRedMarkerSpotNBE` inside `<SplitFootageDesk mode="fullbleed">`. Never mount bottom-left `ContrastPenTag` alongside `badgeSub`.
- **9:16 Shorts (`VerticalEditorialKit.tsx`):** `VerticalForensicSlab` defaults `revealStartFrame=-12`, `staggerFrames=4`, `#FF625B` dark-backing `bottomCallout.label` (always pass `bottomCallout` or children). `VerticalCaptionBand` auto-fixes `dot-ai/io/com/...` -> `.AI/.IO` and accepts `displayMap`. Keep shifts `<= 3.5s`; zero promo end-cards.

## 5. Audio Pairing, Diversity Budget & Kinetic 3D Stage
- **Foley (`volume <= 0.22` on 16:9):** Chart draw -> `sfx_pen_scratch.wav`; red pen/marker wipe -> `sfx_marker_squeak.wav`; tear/stamp -> `paper_snap.wav`; cutout/sticker -> `sfx_card_slap.wav`; twist -> `0.5s` `silenceDipsSec` + `sub_drop.wav`.
- **Single-Track Master BGM (`EP23+`):** Strictly **1** continuous CC0 track across all 7 chapters from `public/audio/nbe_studio/` (`bgm_nbe_market_a.mp3 -> bgm_nbe_forensic_a.mp3 -> bgm_nbe_market_b.mp3`), `bgmMode="master"` on 16:9 (`bgmMode="embedded"` on 9:16). Ban dramatic/retired/legacy tracks.
- **Diversity Budget:** `>= 3` distinct chart types (no consecutive duplicates), `>= 2` tactile wipes, `>= 1` `EvidenceHighlightCard`, `>= 1` `CutoutStage`, `>= 1` `DeskCameraCanvas`.
- **Kinetic 3D Stage (`DioramaEditorialLayer.tsx`):** Every 3D hold `> 6s` (`> 210f`) combines continuous mid-beat 3D physics with `DioramaEditorialLayer` evolving every `3-4s` (ledger grid, timed `Caveat` spidol arrows, `roughjs` markers, 3D cutout stickers, mini-chart, stamp; `mean_luma >= 165`, zero 2D gold). Notes clamp inside safe `x` bounds & `y >= 176`; pass `avoidRects` to auto-flip quadratic Bezier `curveOffset` away from obstacles.
