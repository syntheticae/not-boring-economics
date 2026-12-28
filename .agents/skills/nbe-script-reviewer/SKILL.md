---
name: nbe-script-reviewer
description: >-
  Gate S — Independent Fresh-Context Blind Adversarial Script Critic for Not Boring Economics (v5.1).
  Evaluates drafted 16:9 chapters and 2 standalone Shorts BEFORE spending Gemini TTS quota.
---

# Not Boring Economics — Gate S: Blind Script Critic (`nbe-script-reviewer`, v5.1)

Never let the scriptwriter self-approve its own prose before burning Gemini TTS quota. Invoke this skill inside a **fresh-context `research` subagent (`Model: "inherit"`)** with ZERO Builder chat history.

## 1. Blind Handoff Package (Pass ONLY These Files)
- `data/<epXX>_chapters.json`
- `data/<epXX>_verticals.json`
- `data/<epXX>_sources.md` (primary evidence fact-check sheet)
- Output JSON of `python3 scripts/audit_script_craft.py --episode <epXX> --strict`
- Previous episode's Ch01 opening sentence (from `data/episode_registry.json` or `evolution-log.md`) to prevent opener formula cloning.

Paste this adversarial framing verbatim:
> *"Gate S Blind Script Critic for Not Boring Economics. Assume this script reads like a dense Bloomberg PDF or generic AI essay that loses viewers by 0:25. Audit strictly for spoken-ear clarity, cognitive load, hook curiosity/stakes, Shorts breathability/looping, and primary-source accuracy. Do NOT validate or flatter. Grade brutally across all 5 axes."*

## 2. The 5 Grading Axes (`100` Points Total; Pass Bar `>= 88/100` & `0` Auto-Fails)

| Axis | Weight | What Passes | Instant Failure Signs |
| :--- | :--- | :--- | :--- |
| **1. Hook Velocity & Formula Variety** | 25 | Ch01, Short1, and Short2 ALL score `>= 65` on `hookscore.py`; concrete human contradiction before numbers; distinct formula vs `N-1` AND distinct 2-word opener stems between Short1 & Short2; core title twist survives 40-char mobile feed. | Any Short `< 65` (`WEAK`); textbook trivia opener; repeating `"If [X]..., why [Y]?"` back-to-back; duplicate Short1/Short2 opener stems. |
| **2. Anti-Number-Wall & Story Flow** | 20 | `<= 3` spoken numbers per beat (`<= 12/300w`); crisp `but/so/yet` causal escalation; supporting breakdown delegated to visuals. | Reading 6–15 sequential corporate stats aloud in one paragraph ("Bloomberg memo syndrome"). |
| **3. Spoken-Ear Naturalness & Direct `"You"`** | 20 | Reads effortlessly aloud for `Puck`; `>= 60%` contractions; `"you"` present in `>= 5/7` chapters; varied short/medium sentence rhythm; `0` AI tells. | `0` `"you"` in 3+ consecutive middle chapters; monotone `16w` sentence march; `> 4` `-ing` riders or `§12` buzzwords. |
| **4. Standalone Shorts Breathability & Loop** | 20 | `125–155w` (`<= 165w`), `<= 6` numbers, `1–2` `[[PAUSE:0.45..0.65]]` twist breaths, ZERO promo outro, and a grammatically & logically **TRUE** loop seam (`END --> OPEN`). | Stuffed `> 165w` or `> 6` numbers; promo outro (`"Full 10-minute..."`, `"Subscribe"`); forced/nonsensical loop seam. |
| **5. Primary-Evidence & YPP Fidelity** | 15 | Every spoken stat matches `data/<epXX>_sources.md`; press estimates clearly distinguished from audited SEC 10-K / official records; zero financial advice framing. | Unverified claim presented as filing fact; investment/stock-picking language; YPP guardrail breach. |

## 3. Hard Auto-Fails (Any `true` Forces `"verdict": "REVISE"`)
1. `audit_script_craft.py --strict` exited non-zero (unresolved hook `< 65`, number wall, missing `"you"`, promo outro, or AI buzzwords).
2. Any Short's `END --> OPEN` loop seam breaks grammar or logic when read back-to-back.
3. Any chapter sounds like a dense earnings-call readout (`>= 6` unrelated numbers stacked in 3 consecutive sentences).
4. Any spoken figure contradicts `data/<epXX>_sources.md` or crosses into financial advice.

## 4. Required Strict JSON Output
```json
{
  "verdict": "PASS|REVISE",
  "score": 0,
  "axisScores": {
    "hooks": 0,
    "antiNumberWall": 0,
    "spokenEar": 0,
    "shortsLoop": 0,
    "evidenceYpp": 0
  },
  "autoFails": [],
  "lineRewrites": [
    {"location": "short1:hook", "issue": "...", "rewrite": "..."}
  ]
}
```
Max **2 revision rounds** (3 passes total). Once `PASS` (`>= 88/100`, `0` auto-fails), lock `data/<epXX>_chapters.json` & `data/<epXX>_verticals.json` and launch `generate_episode_vo.py --phase synth`.
