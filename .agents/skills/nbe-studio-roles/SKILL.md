---
name: nbe-studio-roles
description: >-
  Autonomous 3-role studio separation (R&D Researcher, Builder + 3-worker disjoint
  TSX wave, Fresh-Context Blind Adversarial Critic) with unified Hybrid 1C (inherit
  R1 -> flash R2 delta + R3 Tiebreaker) across Gates S, A, and B, 1-call orthogonal
  A/B Gate A, and pre-dispatch promotion for Not Boring Economics (v5.4).
---

# Not Boring Economics — Autonomous 3-Role Studio & QC Protocol (v5.4)

No single agent may invent, build, **and** approve its own script, thumbnail, or video frames. Separate roles cleanly to compound craft within the `<= 75–85m` budget.

## 1. The 3 Separated Roles

### Role 1 — R&D Researcher (Wave 0, `<= 3m`)
1. Run `python3 scripts/session_brief.py --episode auto` (`< 3 KB`) + `python3 scripts/nbe_topic_scout.py --out out/topic_queue.json --limit 10 --curated-fast --rnd-board out/rnd_outlier_board.jpg`.
2. Inspect `out/rnd_outlier_board.jpg` + `studio-brain/references/taste_anchor_board.jpg` in 1 `view_file` turn.
3. Write `out/<epXX>_rnd_brief.json` (honoring `curatedAssignment`, else live #1 Company Forensics): `pillar`, `evidenceTrack`, `topic`, `ticker`, `primaryTwist`, `yppGuardrail`, `title`, `thumbText` (`0–3` words, `0%` overlap via `title.py`), `bgmActs` (1 rotated `nbe_studio` track), `thumbnailBrief` (`{family, bgPalette, layoutGeometry, headlineStyle, activeVerb, heroSilhouette}` obeying the 3-Axis Tuple), and **1 scoped `innovationBet`**.

### Role 2 — Director / Builder + 3-Worker Disjoint TSX Wave
- Owns Waves 1–4 (`studio-brain/runbook/cycle.md`): delegates Track 1/2/3 primary research to a subagent (`data/<epXX>_sources.md <= 8 KB`), drafts script + runs 4-wide `Puck` VO + screens `broll_1080p_crops.jpg`, builds the `1` `innovationBet` board & `Ch05` 3D diorama during async TTS, then fans out **3 disjoint TSX workers** (`W1: Ch01–Ch04`, `W2: Ch05–Ch07`, `W3: Short1+Short2`) with `< 2 KB` `timeline_summary.py` + `scaffold_episode_tsx.py`.
- **FORBIDDEN** from self-approving TTS, `--install`, or cloud dispatch without clearing Gates S, A, and B.

### Role 3 — Fresh-Context Blind Critic (Unified Hybrid 1C Across ALL 3 Gates)
Invoke via **`invoke_subagent`** (`TypeName: "research"`, read-only, **zero Builder history or excuses**):
- **R1 (`Model: "inherit"`):** Maximum editorial rigor; tag every finding `"BLOCKER"` (hard objective fail) or `"POLISH"`.
- **R2 / R3 (`Model: "flash"` — Delta Check ONLY):** Batch 100% of R1 fixes into 1 pass and send ONLY updated artifacts + R1's checklist. **Anti-Oscillation Rule:** verify fixes & regressions only — never veto a prior round's requested change or invent new subjective scope creep.
- **Autonomous Round-3 Tiebreaker (Zero AFK Deadlock):** Max **2 forced rebuilds (3 passes)**. If R3 still vetoes strictly on subjective/oscillating polish with **0 Hard Objective Blockers**, **DO NOT pause for the user** — ship the highest-scoring clean candidate, honor any `KILL`, log transparently in `evolution-log.md`, and proceed. Pause ONLY on unrecoverable objective blockers or quota/credential outages.

## 2. The 3 Mandatory Blind Gates

### Gate S — Pre-TTS Script Critic (Wave 2, BEFORE `generate_episode_vo.py`)
- **Prereqs:** `audit_script_craft.py --strict` + `pre_flight_lint.py --pre-tts` (`0` errors).
- **Handoff:** Subagent loads `.agents/skills/nbe-script-reviewer/SKILL.md` with `chapters.json`, `verticals.json`, `sources.md`, and `audit_script_craft.py --json` (`ungroundedFigures`, `ttsHazards`).
- **Pass Bar:** R1 `inherit` **`>= 88/100` & `0` auto-fails**; R2 `flash` delta confirms checklist; R3 tiebreaker **`>= 85` & `0` hard auto-fails**.

### Gate A — Orthogonal A/B 1-Call Thumbnail Critic (Wave 1, BEFORE TSX)
- **Prereqs:** Generate **2 orthogonal Nano Banana R1 candidates** differing in BOTH `bgPalette` and `layoutGeometry` (distinct from last 3 `bgPalette` & last 2 `layoutGeometry`). Run:
  `python3 scripts/qa_thumbnail.py --compare-ab <srcA> <srcB> --out-dir out/thumb_qa_<epXX> --title "<TITLE>" --thumb "<HOOK>"`
  Must clear deterministic checks (`pill_edge <= 12`, `pill_std <= 18`, `0%` overlap, `0–3` words) and emit ONE stitched **`gate_a_ab_board.png`**.
- **Handoff (2 image reads total):** Pass ONLY `title`, `thumbText`, `gate_a_ab_board.png`, `qa_thumbnail.py` JSON, and `studio-brain/references/taste_anchor_board.jpg`.
- **Prompt Framing (VISUAL-ONLY):**
  > *"Adversarial Gate A A/B audit (VISUAL-ONLY — no code reads). Evaluate Candidate A vs B on `gate_a_ab_board.png` against `taste_anchor_board.jpg` and the last-3 strip. Check the 5 binary Hard Blockers, score each 0–100 for mobile scroll-stop, and pick `A` or `B` if `>= 86` with `0` Hard Blockers; else return `NONE` with concrete fixes for the stronger concept only."*
- **5 Hard Objective Blockers:** (1) Misspelled glyph/digit; (2) `> 0%` title overlap or `> 3` words; (3) Bottom-right `140×44` pill intrusion; (4) Cropped hero silhouette / `< 0.2s` mobile fail / multi-prop desk clutter / neon slop; (5) Repeats last-3 `bgPalette` or last-2 `layoutGeometry` or clones reference.
- **Strict JSON:** `{"winner":"A|B|NONE","scoreA":0,"scoreB":0,"hardBlockersA":[],"hardBlockersB":[],"concreteFix":""}`
- **Pass Bar:** `winner` in `{"A","B"}` with **`>= 86/100` & `0` Hard Blockers** → `--install`. Else rebuild ONLY the higher-scoring concept and verify via R2 **`flash`** delta.

### Gate B — Pre-Dispatch Visual-Only Craft & R&D Critic (Wave 3, AFTER Stills)
- **Prereqs:** `pre_flight_lint.py --pre-still` (`0` errors), `npx tsc --noEmit`, `render_episode_stills.py --build` (`sparseLowerHalfStills == []`, `allDioramaGe165 == true`), and `out/<epXX>_lint_report.txt`.
- **Handoff (HARD BAN on reading `.tsx`/`.ts`!):** Pass ONLY `chapters_grid.png`, `teasers_grid.png`, isolated `innovationBet` still, `lint_report.txt`, `luma_report.json`, `rnd_brief.json` (contract only), and `N-1` row of `evolution-log.md` (plus R1 checklist on R2/R3 `flash` delta after `--only <changed_clips> --build`).
- **Pass Bar:** **`>= 90/100` & `0` auto-fails** (R1/R2), or **`>= 86` & `0` auto-fails** (R3) / Autonomous R3 Tiebreaker.
- **Strict JSON:** `{"verdict":"PASS|VETO","score":0,"autoFails":[],"fixes":[],"rndVerdict":"PROMOTE|EPISODE_ONLY|KILL","rndReason":""}`
- **Pre-Dispatch Promotion Rule (v5.4):**
  - **`PROMOTE`** → run `python3 scripts/closeout_episode.py promote --episode <epXX> --board <Board.tsx> [--diorama <Diorama.tsx>] --score <N> --fit "..."` **BEFORE** pushing to cloud so Actions compiles final `src/components/nbe/`.
  - **`EPISODE_ONLY`** → keep in `src/episodes/<epXX>/`. **`KILL`** → swap before dispatch.

## 3. Structural R&D Cadence
Every **3 episodes** (or on-demand), audit the last 3 `evolution-log.md` rows + fresh `out/rnd_outlier_board.jpg` to land shared upgrades outside live deadlines.
