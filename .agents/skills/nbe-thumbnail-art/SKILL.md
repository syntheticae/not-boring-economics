---
name: nbe-thumbnail-art
description: >-
  Design, generate, and QA bespoke high-CTR 16:9 YouTube thumbnails for Not Boring
  Economics directly via Nano Banana (image-generator). Use whenever creating,
  critiquing, or remaking an NBE episode thumbnail so every episode has a distinct,
  story-first editorial visual metaphor with zero template repetition or reference cloning.
---

# Not Boring Economics — Bespoke Editorial Thumbnail Art Direction

## 1. Core Principle: Context Over Templates
- **Never copy a reference thumbnail literally** (never clone specific hands, maps, fires, chains, faces, or Ep01's fishing hook).
- **Start from the 10-K contradiction:** Write down the single jaw-dropping twist in one line, then invent a **physical, tangible visual metaphor** a viewer grasps in `< 0.5 seconds` without reading the title.
- **No competing numbers:** Pick ONE anchor figure or short hook (`1–3` words max, `0%` overlap with the video title — verify with `python3 .agents/skills/nbe-yt-package/title.py --title "..." --thumb "..."`).

## 2. The 6 Non-Repeating Editorial Visual Families
Read the last 3 episodes in `data/episode_registry.json` and choose a family whose **background color family, camera angle, and visual device** have NOT appeared in the previous 3 episodes:

1. **`EditorialFlatLayForensics`** — Overhead/angled photorealistic studio flat-lay of authentic physical evidence (hardware, bills, receipts, contracts) arranged around one dramatic central mechanism on dark slate, wood, or desk leather.
2. **`SurrealMaterialTransform`** — One iconic real-world product/asset physically morphing or fused with the hidden business engine (e.g., jetliner fuselage transforming into a gold credit card) over clean archival graph/blueprint paper with crisp natural studio shadows.
3. **`RippedPaperMacroReveal`** — Tactile physical material (kraft cardboard, newsprint, receipt tape, or textured crimson paper) jaggedly torn open in macro depth-of-field to expose the hidden financial engine underneath.
4. **`MixedMediaPhotoCollage`** — High-contrast documentary photography layered in Z-depth over/around colossal bold condensed typography (`Red`/`White`/`Yellow` accent block) with subtle print grain and torn-paper accents.
5. **`TactilePhysicalMetaphor`** — Literal physical action or stress applied to an iconic business object (peeling, stamping, weighing, slicing open, burning a clean hole) on archival technical/ledger paper or moody studio slate.
6. **`MonumentalScaleDepth`** — Dramatic atmospheric hero subject cutting cleanly in front of colossal translucent background figures/years with a clean condensed top masthead.

## 3. Nano Banana Prompt Blueprint (Direct Full-Frame Generation)
Invoke the `image-generator` subagent (powered by Nano Banana) requesting a complete **`16:9` widescreen YouTube thumbnail**:
- **Subject & Materiality:** Describe real physical textures (brushed titanium, embossed metallic foil, matte archival grid paper, corrugated kraft fibers, engraved banknote intaglio, soft studio cast shadows, shallow camera depth-of-field). Ban "3D cartoon sticker", "flat vector clipart", and "neon sci-fi glow".
- **Exact Typography Spec:** Put exact `1–3` words in double quotes (`"FLYING BANK"`), specify bold condensed editorial display sans-serif (Oswald/editorial heavy weight, clean kerning), maximum 2 text colors, optional 1 hand-drawn red marker underline where natural.
- **Composition & Safe Zone:** Reserve calm negative space for text and keep the **bottom-right corner (`15%` width × `15%` height)** completely calm and free of text or crucial subject detail (for the YouTube `140×44px` duration pill).

## 4. Mandatory Verification Gate (Never Ship Unchecked)
Run `scripts/qa_thumbnail.py` on the generated image:
```bash
py scripts/qa_thumbnail.py --episode epXX --src <generated_path>
```
Inspect ALL 3 outputs via `read_file` (`EpXX_Thumb_1280x720.png`, `thumb_160x90.png`, `thumb_safe_check.png`):
- [ ] **Spelling:** Every single character & digit 100% crisp and spelled right (no warped letters or missing decimal dots).
- [ ] **Mobile `160×90` Pop:** Subject silhouette and headline instantly readable at thumbnail scale.
- [ ] **Safe Zone:** Zero text or focal object inside the dashed yellow `140×44` bottom-right box.
- [ ] **Zero Copycat / Zero Repeat:** Visually distinct from the last 3 episodes in `Final/Thumbnails/`.

If ANY check fails, refine the prompt and regenerate. Next, run **Gate A Blind Packaging Critic** (fresh-context `research` subagent per `.agents/skills/nbe-studio-roles/SKILL.md` comparing `1280x720`, `160x90`, `safe_check`, last 3 shipped thumbnails, and `studio-brain/references/taste_anchor_board.jpg`). **Never run `--install` until Gate A returns `"verdict": "PASS"`** (max 2 forced regenerations; Round 3 failure escalates to user):
```bash
py scripts/qa_thumbnail.py --episode epXX --src <generated_path> --install
```
(Fallback: `NBEThumbnailV2.tsx` remains only for manual vector text recovery if a specific glyph repeatedly warps.)

## 5. Pass-2/3 Solidness, Uncut Silhouette & Anti-AI-Slop Rules
After Pass-1 passes basic QA, enforce these hard gates (audited by Blind Critic Gate A):
1. **Hero Frame Dominance (`>= 65%`) & Full Uncut Silhouette:** Never leave a tiny miniature object floating on empty paper, AND **never crop off defining extremities** (e.g., jetliner nose cone or vertical tailfin) — keep the entire iconic silhouette crisp and unmistakable at `160×90`.
2. **Massive Straight Solid Typography:** When placing a headline above the hero, default to straight, level, ultra-heavy solid editorial sans-serif spanning **`>= 75%` of top width**, pairing clean solid ink with a crisp straight rectangular accent block (e.g., Signal Yellow `#FFD43B` + Obsidian Black text, or Signal Red `#D7261E` + white text). Avoid weak, small, or tilted masking-tape strips unless intentionally monumental.
3. **Rotate 4 Layout Geometries (Break `[Top Text / Bottom Object]`):** Never repeat the same geometry back-to-back:
   - `Z-Depth Breakthrough` (giant distressed background figure broken forward by lower-center hero)
   - `Diagonal Close-Up` (weathered object slicing diagonally corner-to-corner)
   - `Asymmetric Split` (dominant tear/object on one side, rugged print headline on opposite band)
   - `Macro Edge-to-Edge` (single object fills viewport with ink-stamped typography on calm area)
4. **Anti-Slop Physical Gravity Test (Zero CGI / Neon / Floating Chaos):** Ban glowing holographic bars, sterile plastic 3D lids, sci-fi rim glow, floating motherboard fragments, or unanchored floating dollar rings. Every object must rest with believable physical gravity, contact shadows, real creased paper, brushed metal, torn cardboard fibers, or matte painted wood/print.
5. **Legible Z-Depth Overlap Rule:** Foreground objects may overlap only the **bottom `30–35%`** of giant background numerals — never split a digit pair apart (e.g., `$6` | GPU | `4B` fails `160×90` readability!).
6. **Active Physical Tension Verb:** Every prompt must show an action happening (`peeling`, `splitting`, `tearing`, `looping`, `slicing`, `printing`, `wedging`) rather than a passive object sitting still.
