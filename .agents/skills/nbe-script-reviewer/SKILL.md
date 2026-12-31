---
name: nbe-script-reviewer
description: >-
  Gate S — Independent Fresh-Context Blind Adversarial Script Critic for Not Boring Economics (v5.4).
  Evaluates drafted 16:9 chapters and 2 standalone Shorts BEFORE spending Gemini TTS quota.
---

# Not Boring Economics — Gate S: Blind Script Critic (`nbe-script-reviewer`, v5.4)

Never self-approve scripts before burning Gemini TTS quota. Run **Round 1** in a fresh-context `research` subagent (`Model: "inherit"`) with ZERO Builder chat history.

## 1. Blind Handoff Package (Pass ONLY These Files)
- `data/<epXX>_chapters.json`, `data/<epXX>_verticals.json`, `data/<epXX>_sources.md`
- JSON output of `python3 scripts/audit_script_craft.py --episode <epXX> --strict` (`ttsHazards`, `beatNumbers`, `threeSentenceWindows`, `ungroundedFigures`)
- Previous episode's Ch01 opening sentence (`data/ep(N-1)_chapters.json`)

R1 adversarial framing:
> *"Gate S Blind Script Critic for Not Boring Economics. Assume this script reads like a dense Bloomberg PDF or AI essay losing viewers by 0:25. Audit strictly for spoken-ear clarity, cognitive load, hook stakes, Shorts breathability/looping, and source accuracy. Do NOT flatter. Tag every rewrite `BLOCKER` or `POLISH`."*

## 2. The 5 Grading Axes (`100` pts; R1/R2 Pass `>= 88/100` & `0` Auto-Fails)

| Axis | Wt | Passes (Synced 100% with `audit_script_craft.py`) | Instant Failure Signs |
| :--- | :-: | :--- | :--- |
| **1. Hooks & Variety** | 25 | Ch01/Short1/Short2 `>= 65` on `hookscore.py`; human stakes before `<= 3` nums; distinct vs `N-1` stem/`If...why?`; unique Short stems; core twist inside 40c title. | Hook `< 65`; trivia opener; `N-1` clone; duplicate Short stems. |
| **2. Anti-Number-Wall** | 20 | `<= 14/300w` hard (`<= 12` target); `<= 3` nums/beat (`> 4` fail); `< 6` nums in 3 consecutive sentences; `>= 1` causal turn/120w. | `>= 6` nums in 3 sentences (Auto-Fail #3); `> 14/300w` wall. |
| **3. Spoken-Ear & `"You"`** | 20 | Crisp for `Puck` (`192/180 WPM`); `>= 60%` contractions; `"you"` in `>= 5/7` chs & `0` consecutive `ch02–ch06` deserts; `maxRunNoShort <= 14` (`> 20` fail); `stdev >= 5.5`; `0` buzzwords or `dot-AI` hacks. | Consecutive middle `"you"` desert; monotone `> 20`-sent run; `dot-AI` hack or `cautiously`/`single-` slurs. |
| **4. Shorts & Loop** | 20 | `125–155w` (`105–165w` hard), `<= 6` nums (`<= 5` target), `1–2` `[[PAUSE:0.45..0.65]]`, `0` promos, tokens `<= 16c`, grammatical **open-bridge** loop (no `.`/`!`). | `> 165w` or `> 6` nums; `0` pauses; promo outro; closed/broken loop. |
| **5. Evidence & YPP** | 15 | Every stat matches `sources.md` (`ungroundedFigures` audited); press vs filing separated; zero financial advice or YPP risk. | Contradicted stat; investment advice; YPP breach. |

## 3. Hard Auto-Fails (Any `true` Forces `"verdict": "REVISE"`)
1. `audit_script_craft.py --strict` exited non-zero.
2. Any Short's `END --> OPEN` loop seam breaks grammar/logic or ends on closed `.`/`!`.
3. `>= 6` numeric concepts in 3 consecutive sentences (Bloomberg readout).
4. Any spoken figure contradicts `sources.md` or breaches financial-advice/YPP rules.

## 4. Hybrid R2 Delta & Autonomous Round-3 Tiebreaker
- **R2 (`Model: "flash"` — Delta Checklist ONLY):** Batch 100% of R1 `BLOCKER` + `POLISH` fixes, re-run `audit_script_craft.py --strict`, and send updated scripts + R1 checklist to `flash` to verify fixes & zero regressions (**zero new subjective scope creep!**).
- **Autonomous R3 Tiebreaker (Max 2 revision rounds / 3 passes):** On R2/R3, if **`score >= 85/100` AND `0` Hard Auto-Fails**, lock scripts and launch `generate_episode_vo.py --phase synth --workers 4`.

## 5. Required Strict JSON Output
```json
{
  "verdict": "PASS|REVISE",
  "score": 0,
  "axisScores": {"hooks": 0, "antiNumberWall": 0, "spokenEar": 0, "shortsLoop": 0, "evidenceYpp": 0},
  "autoFails": [],
  "lineRewrites": [{"severity": "BLOCKER|POLISH", "location": "short1:hook", "issue": "...", "rewrite": "..."}]
}
```
