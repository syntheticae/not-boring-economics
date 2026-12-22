---
description: Studio guardrails, YouTube YPP policy compliance, Forensic Receipt visual standard v2, Bright Studio 3D, Real Daylight B-Roll, DOM-anchored red-pen precision, energetic narration, and continuous self-improvement rules for Not Boring Economics.
---

# Not Boring Economics — Studio Guardrails & Operating Rules (v2)

## 1. Workspace Isolation & Secrets Hygiene
- Work exclusively inside `D:\Project\Facebook\NotBoringEconomics`. **NEVER modify** `BlueprintEarth/`, `HarusnyaHorror/`, `Paijo/`, or their Google Sheets / VPS directories.
- All API keys (`GEMINI_API_KEYS`, `PIXABAY_API_KEY`, `NBE_SHEET_ID`) live strictly in untracked `.env` (`.gitignore`). NEVER commit, echo, or log raw secret values.
- Always run `node scripts/preflight-public-repo.js` before pushing to GitHub.

## 2. YouTube Monetization & Policy Checklist (2025–2027 YPP Compliance)
From **Feb 1, 2027**, new YPP applicants need **8,000 watch hours / 365d** (or 20M Shorts views / 90d) + 1,000 subs. Stay 100% safe from "inauthentic / mass-produced content" enforcement:
1. **Human-Reviewed Original Script + Primary Sources:** Verify every financial metric against primary filings (Form 10-K / 20-F / SEC / official IR / reputable press) and list source URLs in the description. Never claim unverified lore as a filing fact.
2. **No Fixed Template Loop:** Vary cold opens, visual sequence order, marker chart formats, B-roll pacing, and diorama set-pieces across episodes.
3. **Human-Paced Cadence:** Max **2–3 long-form videos per week** (start 1/wk month 1 -> 2/wk). NO bulk AI uploads.
4. **One Energetic Narrator Persona & Mandatory Audio QA:** **"Sharp Investigative Storyteller"** — energetic, curious, fast, crisp dynamic inflection (`175–190 WPM`, Vox x Johnny Harris x Half as Interesting feel — NEVER sleepy, slow, or monotone). ONE locked Gemini TTS voice & model per episode. Run `scripts/tts_polish.py` (`atempo=1.08–1.14`, hard cap `<= 1.18`, `silenceremove` dead pauses `<= 250ms`), and **MANDATORILY listen to generated WAVs via `read_file` BEFORE rendering a single frame**.
5. **No Realistic Fake People / Events:** Stylized/macro product cutouts, real commercial-safe B-roll, and crisp studio 3D dioramas only. Label anything borderline synthetic per YouTube disclosure policy.
6. **Zero Financial Advice Framing:** Always frame as forensic business/economic explanation — never stock picks, tax advice, or "invest in X".
7. **Manual Upload Only:** User owns posting; Google Sheet `Posting` column stays blank for the user.

## 3. House Visual Identity — Hybrid "Forensic Receipt" v2
- **Palette (strictly distinct from Blueprint Earth cream+navy):**
  - Warm-white graph paper `#FAFAF7` (`32px` minor / `160px` major pale-blue grid `rgba(60,110,180,0.12)`)
  - Receipt/ledger paper `#FDFDFB`, Black ink `#111111`, Muted grey `#6B6B6B`
  - **ONE Accent:** Signal Red `#D7261E` (red pen marks, key bar, key number). Studio Gold `#F5B800`/`#FFD43B` allowed **ONLY** for coins inside `IsoDiorama`.
- **Beloved Typography (LOCKED):** Serif headlines (`Fraunces`), mono receipts/10-K (`JetBrains Mono`), **red-pen marker (`Caveat` — hero accent!)**, UI labels (`Inter`).
- **High-Contrast Brand Mark Law:** **BAN white-on-white 1:1 logos.** Channel avatars MUST use a full-bleed solid high-contrast color anchor (Signal Red `#D7261E`) readable down to `28px` on BOTH Light Mode and Dark Mode UIs.
- **3B. Art-First Brand & Thumbnail Law:** **BAN pure-CSS flat logos, banners, covers, and thumbnails.** Every brand mark, channel banner/cover, and episode thumbnail MUST use the **2-Layer Hybrid System**:
  1. **Art Layer (Nano Banana, 0% baked AI text):** Bespoke text-free editorial collage or modern 3D vinyl cutout sticker artwork with calm negative space reserved for overlaid typography.
  2. **Typography & Depth Layer (Remotion Vector):** Crisp vector typography (`Fraunces` / `Oswald` condensed display / `JetBrains Mono` / `Caveat` spidol) + `<RedPenWrap>` + **Z-depth foreground-over-text sandwiching** (cutout overlapping part of large background letters/numbers).
- **3C. NBE Wordmark, Chroma-Key & Anti-Copycat Adaptive Thumbnail Law:**
  - **Brand v5 Lockup:** Logo 1:1, YouTube Banner (`2560x1440`), and Facebook Cover (`1640x624`) MUST use the v5 lockup: **`EXPLAIN`** (Signal Yellow `#FFD43B` tilted sticker badge) perched above **`~~BORING~~`** (`NOT` dropped; single clean thin 2-stroke red marker `X` via `<RedPenWrap mode="x-strike">`, `strokeWidth 5–8.5px`, NO triple bars!) + generous vertical gap (square logo) / breathing room (banners) + **`FUN`** (`#FFD43B` tilted sticker badge) perched above clean, un-crossed Obsidian Ink **`ECONOMICS`**.
  - **Brand Surfaces:** Logo 1:1 uses full-bleed Signal Red `#D7261E` zine paper framed by **organic, asymmetrical, non-rigid** 3D vinyl cutout economics stickers (Adam Smith bust w/ shades, funny Karl Marx bust w/ cool retro glasses, US dollar bill **with classic engraved portrait face**, gold coins, thermal receipt). Banner & Cover use warm archival cream halftone paper (`#F5F0E6`) with torn-paper Signal Red (`#D7261E`) accents + organic flanking 3D sticker clusters (center 48% safe zone calm).
  - **Adaptive YouTube Thumbnail Law (Anti-Copycat, Research-Backed):** NEVER blindly copy reference thumbnails literally or shoehorn unrelated human faces/reaction shots when the story is about a product or business mechanic. Every episode MUST use `src/components/nbe/NBEThumbnailV2.tsx` following these empirical laws:
    1. **Single Iconic Object / Metaphor** (zero cluttered mascots or multi-panel slide decks).
    2. **Unified Single-Ground Textured Canvas** (one continuous paper/risograph ground — **BAN harsh 2-color horizontal background splits**!).
    3. **Curiosity-Gap Text & Color Restraint:** `0–4` words max (never repeat the full video title verbatim), strictly **`1–2` text colors max**, and bake prices/numbers into **diegetic physical tags** wherever natural.
    4. **Approved v5 Print Archetypes:** `RisographSingleGroundBait` (full-bleed Signal Red grainy halftone + hanging bait object + kraft price tag) and `CleanHalftoneZineCutout` (unified halftone newsprint cream + giant red figure behind Z-depth torn-paper cutout + red/black 2-color text).
    5. **Mobile Readability Gate:** Bottom-right `140x44px` (`x >= 1040, y >= 610`) 100% clear; verify every thumbnail at BOTH `320x180` and `160x90` extreme mobile thumb-scale via `read_file`.
  - **Chroma-Key Safety:** Whenever generating green subjects (e.g., `$100` US bills, money, plants) for cutout keying, ALWAYS prompt a pure `#FF00FF` hot-magenta chroma background (NEVER `#00FF00` green screen) and key via `scripts/key_magenta_cutout.py`.
- **Real Daylight B-Roll Law:** Every episode MUST include **`>= 25%` runtime of real moving Full-HD 1080p footage** (`>= 5` unique clips from Pixabay / Wikimedia / Internet Archive, `$0` commercial-safe), **crisp daylight-graded** (NEVER dark/navy moody filters like Blueprint Earth).
- **Banned Looks:** Generic cream stickman clones, Impact yellow/red thumbnail text, cream newsprint broadsheets, neon multi-color charts, plastic smooth primitives for food/products, baked AI text inside images, blank white-void openings.
- **No Burned-In Subtitles on 16:9:** Clean 16:9 frames; word-level timestamps (`faster-whisper`) drive red-pen cues & separate `.srt` exports.

## 4. Technical Quality Laws (v2 — Zero Exceptions)
- **4A. DOM-Anchored Annotation Law (0% Miss Rate):** **BAN hardcoded global screen `(x, y, width, height)`** for red-pen circles, underlines, strikes, or highlights on receipts, P&L tables, headlines, or banners. Mandate `<RedPenWrap>` relative SVG wrappers directly inside the target DOM element, and deterministic 3D camera projection for `IsoDiorama` callout anchors.
- **4B. Bright Studio 3D Law (`IsoDiorama` Anti-Murk):** **BAN `metalness > 0.1` without `RoomEnvironment`.** Every Three.js scene MUST mount `SceneRendererSetup3D` (`PMREMGenerator` + `RoomEnvironment` + `ACESFilmicToneMapping` + `SRGBColorSpace` + `PCFSoftShadowMap`, exposure `1.12`) + `@react-three/drei` `<Edges />` outlines + bright `#FAFAF7` studio backdrop (`mean_luma >= 165`).
- **4C. Anti-Boring Pacing & Real Audio Bed Law:** Zero Blank-Paper Opening (`0–5s` MUST open on Full-HD moving footage + kinetic `Caveat` marker hook). Target `>= 7` visual shifts in `0–30s`, hard `< 5.5s` static hold ceiling (16:9) / `< 4.0s` (9:16), enforced by `scripts/audit_nbe_pacing.py`. **BAN raw sine-beep BGM** — require `CinemaAudioBedNBE` + `scripts/audio_cc0_fetcher.py` (or rich multi-layered percussive underscore + real foley) with `0.5–0.8s` pre-punchline silence dips.

## 5. Mandatory Pre-Render Still QA Gate & Post-Video 4-Pillar Self-Critique
Before rendering ANY video MP4: run `npx tsc --noEmit`, `py scripts/audit_nbe_pacing.py`, render stills for every beat + thumbnails, and inspect EVERY still via `read_file` (0 missed circles, safe margins `top >= 96px`, clean cutouts, `IsoDiorama` `mean_luma >= 165`, bottom-right `320px` thumbnail corner clear, `320px` downscale legible).

Immediately after finishing every rendered preview or full episode, run a brutal **4-Pillar Self-Critique** (Visual Authenticity, Motion & Transition Choreography + `tempo.py`, Thumbnail & Color Restraint, Production Speed & Efficiency). Append findings to `.agents/skills/nbe-pipeline/SKILL.md` (`## 3. Continuous Evolution Log`) AND save to Engram (`project: "facebook"` until dedicated `nbe` project registration exists, `topic_key: "pipeline/nbe-evolution"`).
