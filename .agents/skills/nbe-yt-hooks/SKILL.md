---
name: nbe-yt-hooks
description: >-
  Deterministic YouTube hook scorer (`hookscore.py` + 21 formulas in `hooks.json`)
  for Not Boring Economics Ch01, Short1, and Short2 opening lines. Pair with
  `nbe-scriptwriter` and `nbe-script-reviewer` before TTS synthesis.
---

# Not Boring Economics — Hook Scoring Tool (`nbe-yt-hooks`)

Do not eyeball opening hooks. Run `hookscore.py` directly on every candidate opening line for **Ch01**, **Short1**, AND **Short2**:

```bash
python3 .agents/skills/nbe-yt-hooks/hookscore.py --hook "Your opening sentence here"
python3 .agents/skills/nbe-yt-hooks/hookscore.py hooks.txt
```

## NBE v5.1 Standards
- **Voice Profile:** Read `.agents/skills/nbe-pipeline/references/voice.md` (locked narrator `Puck`, `~190–200` active WPM Long-Form, `~178–188` active WPM Shorts).
- **Full Drafting & Review Workflow:** Follow `.agents/skills/nbe-scriptwriter/SKILL.md` (5-hook competition per unit, varied formulas vs `N-1`, `<= 3` opening numbers, anti-number-wall rules) and clear Gate S via `.agents/skills/nbe-script-reviewer/SKILL.md` (`>= 88/100`) before calling Gemini TTS.
- **Hard Pass Bar (`EP21+`):** `>= 65/100` on Ch01, Short1, AND Short2 (verified automatically by `scripts/audit_script_craft.py --episode <epXX> --strict` and `scripts/pre_flight_lint.py --episode <epXX> --pre-tts`).
