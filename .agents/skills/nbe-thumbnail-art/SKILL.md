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

If ANY check fails, refine the prompt and regenerate. Only after all 4 pass, install to both `Final/Thumbnails/EpXX_Thumb_A_v5.png` and `Final/EpXX_Thumb_A.png`:
```bash
py scripts/qa_thumbnail.py --episode epXX --src <generated_path> --install
```
(Fallback: `NBEThumbnailV2.tsx` remains only for manual vector text recovery if a specific glyph repeatedly warps.)

## 5. Pass-2 Solidness & Anti-AI-Render Critique Gate
After Pass-1 passes basic QA, run a brutal craft audit before shipping:
1. **Hero Frame Dominance (`>= 65%`):** Never leave a tiny miniature object floating on empty paper — push macro scale tight so the physical metaphor commands the frame even at `160×90`.
2. **Rotate 4 Layout Geometries (Break `[Top Text / Bottom Object]`):** Never repeat the same geometry back-to-back:
   - `Z-Depth Breakthrough` (giant distressed background figure broken forward by lower-center hero)
   - `Diagonal Close-Up` (weathered object slicing diagonally corner-to-corner)
   - `Asymmetric Split` (dominant tear/object on one side, rugged print headline on opposite band)
   - `Macro Edge-to-Edge` (single object fills viewport with ink-stamped typography on calm area)
3. **Zero CGI / Neon / Smooth-Ad Look:** Ban glowing holographic bars, sterile plastic 3D lids, or sci-fi rim glow. Use real creased paper, brushed metal, torn cardboard fibers, matte painted wood/print, and authentic shadows.
4. **Legible Z-Depth Overlap Rule:** Foreground objects may overlap only the **bottom `30–35%`** of giant background numerals — never split a digit pair apart (e.g., `$6` | GPU | `4B` fails `160×90` readability!).
5. **Active Physical Tension Verb:** Every prompt must show an action happening (`peeling`, `splitting`, `tearing`, `looping`, `slicing`, `wedging`) rather than a passive object sitting still.
