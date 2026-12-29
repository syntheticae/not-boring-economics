---
name: yt-package
description: >-
  Write and lint YouTube title and thumbnail text as one unified click-surface
  pairing, checking mobile truncation, word overlap, and specificity before Gate A.
  Use for title drafting, thumbnail hooks, CTR packaging audits, or repackaging.
---

# NBE Title + Thumbnail Pairing (`yt-package`)

The title and thumbnail are ONE unit. Repeating words across both wastes half the click surface.

```bash
python3 .agents/skills/nbe-yt-package/title.py --title "..." --thumb "FREE BANK"
python3 .agents/skills/nbe-yt-package/title.py titles.txt   # one per line, ranked
```

`scripts/qa_thumbnail.py --title "..." --thumb "..."` runs this linter inline during Pre-Gate-A QA.

## Hard Pairing Rules
- **Channel Voice & Grounding:** Match NBE's dry forensic voice (`.agents/skills/nbe-pipeline/references/voice.md`); ban hype adjectives (`amazing`, `insane`, `secret`, `ultimate`) and invented numbers. Prefer timeless non-numeric thumbnail phrases (`"FREE BANK"`, `"TOLL BOOTH"`) so thumbnails generate during Wave 1 research.
- **`0%` Word Overlap (Hard Fail):** Non-stopword tokens in `--thumb` must never repeat in `--title`.
- **`0–3` Words Max on Thumbnail (Hard Fail):** Four words smear at `160×90` mobile scale.
- **Truncation:** Keep titles `<= 60c` desktop (`<= 54c` target) with core twist intact inside the **`<= 44c` mobile cut** (`40c` ideal).
- **Specificity & Caps:** One concrete figure, date, or entity beats any adjective; cap ALL-CAPS emphasis at `2` words.

## Autonomous Flow
Draft `5–10` titles + `2–3` zero-overlap hooks, rank via `title.py`, lock the winner into `out/<epXX>_rnd_brief.json`, and hand directly to `.agents/skills/nbe-thumbnail-art/SKILL.md` for orthogonal A/B generation and Gate A review (inspect boards via `view_file`).
