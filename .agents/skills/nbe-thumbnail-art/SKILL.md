---
name: nbe-thumbnail-art
description: >-
  Design, generate, and QA bespoke high-CTR 16:9 YouTube thumbnails for Not Boring
  Economics via Nano Banana (`generate_image`). Use whenever creating, comparing,
  or remaking an NBE thumbnail with 3-axis non-repetition and 1-call A/B Gate A QA.
---

# NBE Editorial Thumbnail Art Direction (v5.4)

## 1. Story-First Metaphor & Timeless Copy
- **Zero literal cloning:** Distill the episode contradiction into ONE physical metaphor readable in `< 0.5s` without reading the title. Never clone prior props, poses, or hooks.
- **0–3 Words Max (Timeless Preferred):** Use `0–3` bold words with **`0%` title-word overlap**. Prefer timeless non-numeric hooks (`"FREE BANK"`, `"TOLL BOOTH"`, `"WAITLIST TRAP"`) so thumbnails generate in parallel during Wave 1 research without waiting for final decimals.

## 2. 3-Axis Non-Repetition Tuple (Replaces Modulo-6 Lock)
Read `thumbnailAxes` from `scripts/nbe_topic_scout.py` (or last 3 episodes in `data/episode_registry.json` + `Final/Episode */Ep*_Thumb_A.png`) and enforce:
1. **`bgPalette`** (`WARM_CREAM`, `OBSIDIAN`, `SIGNAL_RED`, `SKY_TEAL`, `EMERALD`, `BRUSHED_METAL`) — **forbid last 3 episodes** (verified via border-ring Lab `deltaE >= 18` + `bg_family`).
2. **`layoutGeometry`** (`Z-Depth Breakthrough`, `Diagonal Close-Up`, `Asymmetric Split`, `Macro Edge-to-Edge`) — **forbid last 2 episodes** (break `[Top Text / Bottom Object]` monotony).
3. **`headlineStyle`** (`Top Massive Solid Banner`, `Side Asymmetric Print Stack`, `Diegetic Stamped / Engraved`, `Zero-Text Pure Visual`) — **forbid back-to-back repeats**.

Craft lenses (optional, never a blind modulo-6 lock):
- **`EditorialFlatLayForensics`:** Overhead/angled macro strictly **`<= 2` physical nouns + `1` violent action verb** (e.g., brass stamp crushing a receipt — **BAN multi-prop desk scatters**).
- **`MixedMediaPhotoCollage`:** Documentary hero + **`<= 2` physical nouns + `1` violent action verb** cutting cleanly across bold solid print type (zero floating debris collages).
- **`SurrealMaterialTransform`:** Iconic product fused with its hidden financial engine.
- **`RippedPaperMacroReveal`:** Kraft, newsprint, or crimson stock torn open to expose the engine.
- **`TactilePhysicalMetaphor`:** Literal stress (`peeling`, `slicing`, `stamping`, `weighing`) on one hero object.
- **`MonumentalScaleDepth`:** Atmospheric hero cutting in front of colossal background figures/forms.

## 3. Prompt & Anti-Slop Rules (`generate_image`, `16:9`)
- **Physical Gravity:** Real textures (creased paper, brushed metal, torn kraft fibers, grounded cast shadows). Ban neon glow, holographic bars, plastic clipart, and floating dollar rings.
- **Uncut Silhouette (`>= 65%` frame):** Never crop defining extremities on studio grounds; silhouette must pop at `160×90`.
- **Headline Matched to `headlineStyle`:** Put exact `0–3` words in quotes (heavy condensed sans-serif, max 2 ink colors). Size and place typography for the chosen `layoutGeometry` & `headlineStyle` (never force top banners on asymmetric, stamped, or zero-text layouts). Foreground may overlap only bottom `30–35%` of background numerals without splitting a digit pair.
- **Safe Zone:** Keep bottom-right `140×44px` (`15% × 15%`) calm (`pill_edge <= 12.0`, `pill_std <= 18.0`).

## 4. Orthogonal A/B Pair, Pre-Gate-A & 1-Call Gate A
1. **Generate 2 Orthogonal R1 Candidates in Parallel:** Use `thumbnailAxes.recommendedOrthogonalPair` (**different `bgPalette` AND different `layoutGeometry`**).
2. **Run Pre-Gate-A Lint & Stitch One A/B Board:**
   ```bash
   python3 scripts/qa_thumbnail.py --episode epXX \
     --compare-ab <optA.png> <optB.png> \
     --title "<title>" --thumb "<0-3 words>" --out-dir out/thumb_qa_epXX
   ```
   Inspect `out/thumb_qa_epXX/gate_a_ab_board.png` via `view_file` (shows OptA + OptB with `140×44` overlays, 1:1 `160×90` mobile previews, deterministic scores, and last 3 shipped thumbs). Fix any `hardFails` or warped glyphs before calling Gate A.
3. **1-Call Gate A Blind Critic:** Pass `gate_a_ab_board.png` + `studio-brain/references/taste_anchor_board.jpg` + `title`/`thumbText` in ONE call (`Model: "inherit"` R1; **`Model: "flash"` R2/R3 delta**).
4. **Autonomous Round-3 Tiebreaker:** Max 2 regenerations (3 rounds total). Pass at `>= 88` (`>= 86` on R3 with `0` Hard Objective Blockers: crisp spelling, `0%` title overlap, clear `140×44` pill, uncut silhouette, non-repeating `bgPalette`, zero AI slop). If R3 has `0` hard blockers and only subjective taste notes, autonomously install the highest-scoring clean candidate and log in `evolution-log.md`.
5. **Install After PASS / Tiebreaker:**
   ```bash
   python3 scripts/qa_thumbnail.py --episode epXX --src <winner.png> --title "<title>" --thumb "<thumb>" --install
   ```
