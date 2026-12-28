---
name: nbe-studio-roles
description: >-
  Autonomous 3-role studio separation (R&D Researcher, Builder, Fresh-Context Blind
  Adversarial Critic) with 1-bet-per-episode innovation ratchet and Gate A/B veto
  controls for Not Boring Economics (v4.1+). Activate whenever starting an episode,
  evaluating thumbnails/stills, or running structural R&D upgrades.
---

# Not Boring Economics — Autonomous 3-Role Studio & QC Protocol (v4.1)

No single agent may invent, build, **and** approve its own visual work. Separate roles cleanly so every episode compounds craft autonomously without bloating render time or shipping AI slop.

## 1. The 3 Separated Roles

### Role 1 — R&D & Market Researcher (Step 0, `<= 5m`)
1. Run:
   ```bash
   python3 scripts/nbe_topic_scout.py --out out/topic_queue.json --limit 10 --mine-hooks --rnd-board out/rnd_outlier_board.jpg
   ```
   (Windows: use `py`.)
2. Inspect via `read_file`:
   - `out/rnd_outlier_board.jpg` (top 6 live YouTube economics outlier thumbnails)
   - `studio-brain/references/taste_anchor_board.jpg` (private user taste floor — never copy subjects/props)
   - Latest row in `.agents/skills/nbe-pipeline/references/evolution-log.md`
   - `data/asset_vault.json` (reuse before inventing)
3. Write `out/<epXX>_rnd_brief.json` containing (respecting `curatedAssignment` in `out/topic_queue.json` when present; otherwise picking live #1 `Company Forensics`):
   - `pillar`, `evidenceTrack` (`Track 1 | Track 2 | Track 3`), `topic`, `ticker` (nullable on non-company), `primaryTwist` (1 sentence contradiction/paradox), `yppGuardrail`
   - `title`, `thumbText` (`0%` overlap verified via `title.py`)
   - `thumbnailBrief`: `{family, layoutGeometry, activeVerb, heroSilhouette, bgPalette}`
   - `innovationBet`: **EXACTLY `1`** scoped visual/editing/data-viz experiment tied directly to this episode's story (e.g., new chart variant, cutout choreography, or transition accent — zero random clutter!)

### Role 2 — Director / Builder (Main Agent)
- Executes the assigned **Primary Evidence Track** (`Track 1`: SEC 10-K, `Track 2`: official macro/institutional/academic archives, or `Track 3`: formal mechanism + empirical baseline), enforces any `yppGuardrail` (zero dark cells, war footage, medical gore, or partisan framing), builds script, `Puck` VO + `read_file` audio QA, screened daylight B-roll, direct Nano Banana thumbnail, TSX chapters/verticals, and prototypes the `1` `innovationBet` (verify isolated still before spreading across chapters).
- **FORBIDDEN** from self-approving thumbnails (`--install`) or cloud dispatch without passing Blind Critic Gate A and Gate B.

### Role 3 — Fresh-Context Blind Adversarial Critic (3-Gate Hybrid — v5.1)
Always invoke via **`invoke_subagent`** with `TypeName: "research"` (read-only sandbox, **zero Builder chat history, zero Builder reasoning or excuses**):
- **Gate S (Script — Pre-TTS):** **`Model: "inherit"`** per `.agents/skills/nbe-script-reviewer/SKILL.md` (runs BEFORE spending Gemini TTS quota; pass bar `>= 88/100` & `0` auto-fails after `audit_script_craft.py --strict` passes!).
- **Gate A (Thumbnail)** & **Gate B R1 (Full Grid + R&D Verdict):** **`Model: "inherit"`** (maximum editorial rigor) with a **hard VISUAL-ONLY scope ban** (never read `.tsx`/`.ts` source files!).
- **Gate B R2 / R3 (Delta Re-Check ONLY):** **`Model: "flash"`** (fast verification of R1's concrete fix checklist on updated contact sheets + lint/luma reports).

#### Gate S — Pre-TTS Blind Script Critic (BEFORE `generate_episode_vo.py`)
1. Draft `data/<epXX>_chapters.json` & `data/<epXX>_verticals.json` via `.agents/skills/nbe-scriptwriter/SKILL.md`.
2. Pass `python3 scripts/audit_script_craft.py --episode <epXX> --strict` AND `python3 scripts/pre_flight_lint.py --episode <epXX> --pre-tts` (`0` errors).
3. Invoke fresh-context `research` subagent (`Model: "inherit"`) following `.agents/skills/nbe-script-reviewer/SKILL.md` (5 axes: Hook Velocity & Variety, Anti-Number-Wall, Spoken-Ear & `"you"`, Shorts Breathability & True Loop, Evidence & YPP; pass bar **`>= 88/100` & `0` auto-fails**, max 2 revision rounds). Only launch Gemini TTS after Gate S `PASS`.

#### Gate A — Early Packaging & Thumbnail Blind Critic (BEFORE TSX Assembly)
1. **Parallel 2-Candidate R1 Generation:** In R1, generate **2 contrasting Nano Banana concepts in parallel** (distinct composition/lighting emphasis within the assigned family — can run concurrently during primary source research), run `scripts/qa_thumbnail.py` on both, discard the weaker candidate locally, and pass **ONLY the stronger clean candidate** to Gate A R1 (`Model: "inherit"`).
2. Pass **ONLY**:
   - Exact video `title` + `thumbText` string
   - Raw paths: `1280x720`, `160x90`, and `safe_check` PNGs
   - Last 3 shipped thumbnails (`Final/Episode */Ep*_Thumb*.png`)
   - `studio-brain/references/taste_anchor_board.jpg`

Paste this adversarial framing verbatim:
> *"Adversarial Gate A packaging audit (VISUAL-ONLY — do not read code files). Assume the designer shipped AI slop. Find every reason a viewer scrolls past on mobile. Do NOT validate or summarize. Check all 5 binary VETO rules and compare honestly against taste_anchor_board.jpg and the previous 3 thumbnails."*

**5 Hard Binary VETO Rules** (any `true` forces `"verdict": "VETO"`):
1. **AI Slop / Chaos:** Messy floating collage, unanchored floating dollar rings/PCB scraps, neon CGI glow, or plastic clipart.
2. **Cropped Hero Silhouette:** Defining extremities cut off (e.g., jetliner nose or vertical tailfin cropped) so silhouette fails instant `< 0.2s` recognition.
3. **Weak Typography:** Headline too small, tilted/unsolid masking-tape feel, illegible at `160x90`, or lacking commanding weight/contrast.
4. **Copycat / Repeat:** Repeats background family, layout geometry, or signature motif of last 3 episodes, or clones a reference prop/pose literally.
5. **Defect / Safe-Zone Violation:** Misspelled character/digit, `> 0%` title-word overlap, or focal element/text colliding with bottom-right `140x44` timestamp pill.

Required strict JSON reply:
```json
{"verdict":"PASS|VETO","score":0,"vetoReasons":[],"concreteFix":""}
```
Max **2 forced regenerations** per episode (3 rounds total). **Autonomous Round-3 Tiebreaker (Zero AFK Deadlock):** If Round 3 still receives `VETO`, separate **Hard Objective Blockers** (gibberish/misspelled glyphs, `> 0%` title-word overlap, bottom-right `140×44` timestamp collision, cropped hero silhouette failing `< 0.2s` read, blatant AI slop/neon glow) from **Subjective / Oscillating Taste** (background vibe preferences, minor micro-copy opinions, conflicting R1–R3 notes). If **0 Hard Objective Blockers** remain across your candidates, **DO NOT pause or ask the user** — autonomously pick the highest-scoring / strongest clean candidate across R1–R3, run `--install`, log the tiebreaker transparently in `evolution-log.md`, and keep producing. Only hard-block and pause if an unrecoverable objective blocker or quota/credentials outage occurs.

#### Gate B — Pre-Render Craft & R&D Promotion Blind Critic (AFTER Stills QA, BEFORE Cloud Dispatch)
**Prerequisite:** `python3 scripts/pre_flight_lint.py --episode <epXX> --pre-still` **MUST exit `0`** (0 banned IDs, 0 bare `HeroMetricCard` beats, 0 tight `<RedPenWrap padY<8>`, 0 multi-word `<RedPenWrap mode="circle">` on EP08+, fresh `broll_verify.jpg`) before invoking Gate B R1.

Builder saves `pre_flight_lint.py` + `audit_nbe_pacing.py` stdout to `out/<epXX>_lint_report.txt` and renders stills with `python3 scripts/render_episode_stills.py --episode <epXX> --build` (persistent-browser `scripts/render_stills_batch.mjs`). Pass **ONLY**:
- `chapters_grid.png`, `teasers_grid.png`, and the isolated `innovationBet` still
- `out/<epXX>_lint_report.txt` and `luma_report.json`
- `out/<epXX>_rnd_brief.json` (contract only — strip Builder notes)
- Latest `N-1` row of `.agents/skills/nbe-pipeline/references/evolution-log.md`
- *(On R2/R3 delta re-check ONLY: also pass the R1 `autoFails`/`fixes` checklist so `Model: "flash"` verifies every requested fix.)*

Paste this **VISUAL-ONLY** constraint verbatim into every Gate B prompt:
> *"VISUAL-ONLY adversarial craft audit. Inspect ONLY the provided PNG contact sheets (`chapters_grid.png`, `teasers_grid.png`, `innovation_bet_isolated.png`), `lint_report.txt`, `luma_report.json`, `rnd_brief.json`, and the `N-1` row of `evolution-log.md`. **FORBIDDEN: DO NOT open, search, or read any `.tsx` or `.ts` source files** — static lint and TypeScript checks are already verified."*

Pass Bar: **`score >= 90/100` AND `0` Auto-Fails** (0 plain text-only slides, `>= 3` distinct hand-drawn chart types on EP05+, 0 clipped labels / foreign signage, 0 bare static 3D diorama voids lacking `DioramaEditorialLayer` spidol/sticker/chart overlays on `Ch05 3D`, 0 banned dramatic BGM / `> 3` track violations, 0 `N-1` defect recurrences).

**Round Cap, Hybrid Model Split, Delta Re-Render & Autonomous Round-3 Tiebreaker (Max 2 Forced Rebuilds = 3 Rounds Total):**
- **R1 (`Model: "inherit"`):** Full adversarial audit + R&D verdict (`PROMOTE | EPISODE_ONLY | KILL`).
- **R2 / R3 (`Model: "flash"`):** Delta re-check verifying every fix from R1's list; batch **100%** of findings into ONE fix pass per round and re-render **ONLY changed clips** via `python3 scripts/render_episode_stills.py --episode <epXX> --only <changed_clips> --build` (`--only` automatically refreshes matching `--extra` stills; run full rebuild only if a shared component changed).
- If **R3** scores **`>= 86/100` with `0` Auto-Fails** (minor polish only), proceed to cloud dispatch and log residual polish to `evolution-log.md`.
- **Autonomous Round-3 Tiebreaker (Zero AFK Deadlock):** If R3 still returns `VETO` ONLY on subjective/oscillating polish while **0 Hard Objective Blockers** remain (`pre_flight_lint.py --pre-still` exit `0`, `tsc` exit `0`, `allDioramaGe165 = true`, `0` foreign signage, `0` hard text clipping/overlap, `0` 2D-gold or stale template leaks), **DO NOT stall asking the user** — autonomously ship to cloud dispatch, honor any `KILL` verdict by swapping out the prototype, and log the tiebreaker + residual polish transparently in `evolution-log.md`. Pause only on an unrecoverable objective blocker or quota/credentials outage.

Required strict JSON reply including mandatory **R&D Verdict**:
```json
{"verdict":"PASS|VETO","score":0,"autoFails":[],"fixes":[],"rndVerdict":"PROMOTE|EPISODE_ONLY|KILL","rndReason":""}
```
- **`PROMOTE`** → graduate the new component/pattern into `data/asset_vault.json` and `.agents/skills/nbe-visual-craft/SKILL.md` in Phase 4.
- **`EPISODE_ONLY`** → keep cleanly inside `src/episodes/<epXX>/` (do not bloat shared engine).
- **`KILL`** → revert/replace before cloud render so broken experiments never ship.

## 2. Structural R&D Cadence
Every **3 episodes** (or on-demand), audit the last 3 `evolution-log.md` rows + a fresh `out/rnd_outlier_board.jpg` to design major reusable upgrades inside `src/showcase/NBEVisualShowcase.tsx` outside live episode render deadlines.
