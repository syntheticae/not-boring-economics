---
name: nbe-yt-hooks
description: >-
  Deterministic YouTube hook scorer (`hookscore.py` + 21 formulas in `hooks.json`)
  for Not Boring Economics Ch01, Short1, and Short2 opening lines. Pair with
  `nbe-scriptwriter` and `nbe-script-reviewer` before TTS synthesis.
---

# Not Boring Economics — Hook Scoring Tool (`nbe-yt-hooks`, v5.4)

Do not eyeball opening hooks. Run `hookscore.py` directly on every candidate opening line for **Ch01**, **Short1**, AND **Short2**:

```bash
python3 .agents/skills/nbe-yt-hooks/hookscore.py --hook "Your opening sentence here"
python3 .agents/skills/nbe-yt-hooks/hookscore.py hooks.txt
```

## NBE v5.4 Standards & Calibrated Economics Lexicon
- **Calibrated Lexicon (`hookscore.py` v5.4):** `STAKE` (`pay/charge/tax/fine/fee/bill/rent/debt/cash/bankrupt/crash/ban/prison/trap/squeezed/refuse/reject/keeps/takes/worth/zero/$0`) and `CURIOSITY` (`yet/while/still/more than/without/even though/banned/illegal/refuses/tiny/half`) are calibrated for real economics contradictions — write natural, punchy hooks without robotic `"You risk..."` keyword stuffing.
- **Voice Profile:** Read `.agents/skills/nbe-pipeline/references/voice.md` (locked narrator `Puck`, **`~192 WPM`** `0.88–1.12×` Long-Form; **`~180 WPM`** `0.88–1.08×` Standalone Shorts).
- **Full Workflow:** Follow `.agents/skills/nbe-scriptwriter/SKILL.md` (5-hook competition per unit, non-repeating `N-1` opener stem/`If...why?`, unique Short1/Short2 stems, `<= 3` opening numbers) and clear Gate S via `.agents/skills/nbe-script-reviewer/SKILL.md` before Gemini TTS.
- **Hard Pass Bar (`EP21+`):** **`>= 65/100`** on Ch01, Short1, AND Short2 (verified automatically by `scripts/audit_script_craft.py --episode <epXX> --strict` and `scripts/pre_flight_lint.py --episode <epXX> --pre-tts`).
