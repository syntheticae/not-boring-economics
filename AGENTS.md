---
description: Studio guardrails, YouTube YPP policy compliance, Forensic Receipt visual standard, and continuous self-improvement rules for Not Boring Economics.
---

# Not Boring Economics — Studio Guardrails & Operating Rules

## 1. Workspace Isolation & Secrets Hygiene
- Work exclusively inside `D:\Project\Facebook\NotBoringEconomics`. **NEVER modify** `BlueprintEarth/`, `HarusnyaHorror/`, `Paijo/`, or their Google Sheets / VPS directories.
- All API keys (`GEMINI_API_KEYS`, `PIXABAY_API_KEY`, `NBE_SHEET_ID`) live strictly in untracked `.env` (`.gitignore`). NEVER commit, echo, or log raw secret values.
- Always run `node scripts/preflight-public-repo.js` before pushing to GitHub.

## 2. YouTube Monetization & Policy Checklist (2025–2027 YPP Compliance)
From **Feb 1, 2027**, new YPP applicants need **8,000 watch hours / 365d** (or 20M Shorts views / 90d) + 1,000 subs. Stay 100% safe from "inauthentic / mass-produced content" enforcement:
1. **Human-Reviewed Original Script + Primary Sources:** Every episode verifies every financial metric against primary filings (Form 10-K / 20-F / SEC / official IR / reputable press) and lists source URLs in the description. Never claim unverified internet lore as a filing fact.
2. **No Fixed Template Loop:** Vary cold opens, visual sequence order, marker chart formats, and diorama set-pieces across episodes.
3. **Human-Paced Cadence:** Max **2–3 long-form videos per week** (start 1/wk month 1 → 2/wk). NO bulk AI uploads.
4. **One Consistent Narrator Persona:** "The Auditor" — calm, dry, witty forensic accountant, ONE locked Gemini TTS voice. Write scripts cleanly for speech flow (no choppy vocative commas).
5. **No Realistic Fake People / Events:** Stylized/macro product cutouts and low-poly dioramas only. Label anything borderline synthetic per YouTube disclosure policy.
6. **Zero Financial Advice Framing:** Always frame as forensic business/economic explanation — never stock picks, tax advice, or "invest in X".
7. **Manual Upload Only:** User owns posting; Google Sheet `Posting` column stays blank for the user.

## 3. House Visual Identity — Hybrid "Forensic Receipt"
- **Palette (strictly distinct from Blueprint Earth cream+navy):**
  - Warm-white graph paper `#FAFAF7` (`32px` minor / `160px` major pale-blue grid `rgba(60,110,180,0.12)`)
  - Receipt/ledger paper `#FDFDFB`, Black ink `#111111`, Muted grey `#6B6B6B`
  - **ONE Accent:** Signal Red `#D7261E` (red pen marks, key bar, key number). Gold `#C9A227` allowed **ONLY** for coins inside `IsoDiorama`.
- **Fonts:** Serif headlines (`Fraunces`), mono receipts/10-K (`JetBrains Mono`), red-pen notes (`Caveat`), UI labels (`Inter`).
- **Banned Looks:** Generic cream stickman clones, Impact yellow/red thumbnail text, cream newsprint broadsheets, neon multi-color charts, plastic smooth primitives for food/products, baked AI text inside images.
- **No Burned-In Subtitles on 16:9:** Clean 16:9 frames; word-level timestamps (`faster-whisper`) drive red-pen cues & separate `.srt` exports.

## 4. Mandatory Pre-Render Still QA Gate
Before rendering ANY video MP4:
1. Render diagnostic stills for every beat + full-res thumbnails (`npx remotion still ...`).
2. Inspect every still via `read_file`: verify zero clipped text, accurate red-pen circle alignment, clean sticker cutout edges (zero green halo on light/dark QA split), and bottom-right `320px` thumbnail corner clear for YouTube timestamp.
3. Also verify a `320px`-wide thumbnail downscale stays legible on mobile.

## 5. Mandatory Post-Video 4-Pillar Self-Critique (NEVER SKIP)
Immediately after finishing every rendered preview or full episode and inspecting its QA frames + `scripts/tempo.py` output, run a brutal **4-Pillar Self-Critique**:
1. **Visual Authenticity & Anti-Slop Audit:** Any clip look flat, generic, or template-like? Flag the exact frame & upgrade.
2. **Motion & Transition Choreography Audit:** Does every 4–7s beat advance visually? Are red-pen cues locked to spoken words? Run `tempo.py` to catch slow stretches.
3. **Thumbnail & Color Restraint Audit:** Strictly white/black/ONE Signal Red? Zero clutter? Readable at 320px mobile width?
4. **Production Speed & Efficiency Audit:** Log wall-clock render time, bottlenecks (e.g., Three.js WebGL cost vs 2D beats), and >= 1 concrete upgrade for the next episode.

Append findings into `.agents/skills/nbe-pipeline/SKILL.md` (`## Continuous Evolution Log`) AND save to Engram (`project: "facebook"`, `topic_key: "pipeline/nbe-evolution"`).
