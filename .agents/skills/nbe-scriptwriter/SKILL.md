---
name: nbe-scriptwriter
description: >-
  Draft high-retention, human-sounding spoken scripts for Not Boring Economics (v5.5) —
  covering 16:9 7-chapter episodes and 2 standalone 9:16 Shorts for locked narrator Puck.
  Use BEFORE spending Gemini TTS quota on any new NBE episode.
---

# Not Boring Economics — Scriptwriter Playbook (`nbe-scriptwriter`, v5.6)

Every word goes aloud through locked narrator **`Puck`** (`gemini-3.8-flash-tts`): steady **`~192 WPM`** (`0.88–1.12×`) on 16:9, breathable **`~180 WPM`** (`0.88–1.08×`) on 9:16 Shorts. Follow tone & `humanizer` rules in `.agents/skills/nbe-pipeline/references/voice.md`.
- **Mid-Roll Budget Law (`EP35+`):** Total 16:9 spoken words MUST hit **`1,600–1,800w`** (**`>= 1,550w` hard floor**; `>= 510s` / `8m30s` pre-still floor @ `192 WPM`) so every Master reliably clears YouTube's `8:00` mid-roll threshold.

## 1. Mandatory 5-Hook Competition (Ch01, Short1, Short2)
Draft **5 distinct openers** each for **Ch01**, **Short1**, and **Short2** (`nbe-yt-hooks/hooks.json`) and score with `hookscore.py`:
```bash
python3 .agents/skills/nbe-yt-hooks/hookscore.py --hook "Your candidate opening line"
```
- **Hard Floor:** Ch01, Short1, AND Short2 MUST score **`>= 65/100`**.
- **Anti-Clone & Title:** Never repeat `N-1` Ch01's 2-word stem or back-to-back `"If..., why...?"`; never duplicate 2-word stems across Short1/Short2. Keep core title twist inside first **`40c`** (`<= 44c` target).
- **Stakes First & Anti-Template Arc (`v5.5`):** Open with direct `"you"` stakes and **`<= 3` numeric concepts** in the first 60 words. Rotate cold-open formats (*concrete human scene*, *audited receipt anomaly*, *historical paradox*), NEVER spill the full explanation inside `Ch01`, and **BAN** sentence-2 AI reaction fillers (`"Wait a second."`, `"Sounds backward."`, `"Sounds like free money."`, `"Look past the..."`, `"Think about that..."`).
- **Mid-Video Open Loops & End-Screen Bridge (`v5.6`):** Plant **2 nested open loops / reversals (`Ch02` + `Ch03/Ch04`)** to stop the `0:30 → 4:30` retention slide. In `Ch07`, **BAN** closed essay wraps (`"You aren't really..."`, `"Next time you..."`, `"didn't die because... it died because"`); close the final `10–15s` with a **forward curiosity bridge** that hands momentum directly into the End Screen video.
- **Engagement Metadata (`v5.6`):** Provide a crisp 1-line debate question in `pinnedComment` inside `EpXX_Metadata.json` so every upload ships ready to pin.

## 2. Anti-Number-Wall & Spoken Rhythm (Synced 100% with Gate S)
- **Numeric Caps:** **`<= 14/300w` hard (`<= 12/300w` target)** per chapter; **`<= 3` nums/`[[BEAT:...]]` target (`> 4` fail)**; **`< 6` nums in any 3 consecutive sentences** (`>= 6` = Auto-Fail #3). Offload tables to charts/receipts.
- **Direct `"You"`:** Present in **`>= 5/7` chapters** + both Shorts; **`0` consecutive middle chapters (`ch02–ch06`) lacking `"you"`**.
- **Anti-Monotony & Pacing:** `12–18w` avg sentences (`<= 20%` `> 25w`), **`maxRunNoShort <= 14`** consecutive `> 9w` sentences (`> 20` fail), **`stdev >= 5.5`**, **`>= 12%` `<= 8w` punchlines**, **`>= 1` causal turn** (`but/so/yet/instead/until/however`) per `120w`, **`ch05 <= 250w`** (~78s 3D render budget).

## 3. Standalone Shorts (`short1`, `short2`, `v5.6`)
- **Budget & `0–2s` Anti-Swipe (`EP36+`):** **`90–115w` (`30–38s` @ `180 WPM`; `< 75w` or `> 125w` fail)**, opening sentence strictly **`<= 11w` (`6–9w` target, `<= 1` num; `> 14w` fail)**, **`<= 6` nums hard (`<= 5` target)**, **`1–2` mandatory `[[PAUSE:0.45..0.65]]`** twist breaths (`0` = fail; spliced post-Whisper).
- **Option 1A Closing & Captions:** End EITHER with ONE natural 2s cliffhanger pointer to the Related Video (`"linked right below"`) **OR** an **open grammatical bridge** (`where/why/yet/so/that/though/which/...` — NEVER closed `.`/`!`). **BAN** spammy promos (`"Full 10-minute..."`, `"Subscribe"`, `"Part 2"`, `"Link in bio"`). Keep single display tokens **`<= 16c`** (`VerticalCaptionBand` safety).

## 4. Pronunciation Layer & Puck Diction Hygiene
- **Automatic `.tld` + `pronunciationOverrides` (`scripts/tts_pronunciation.py`):** ALWAYS write clean display text (`.ai`, `.io`, `.tv`, `.si`, `.com`, `.org`, `.net`, `.co`, `.gov`, `.edu`). `generate_episode_vo.py` auto-expands TLDs for Puck (`dot A I`, `dot com`) and remaps timings back 1:1 onto clean `.ai` for captions & `.en.srt`. **NEVER write phonetic hacks (`dot-AI`, `dot A-I`) in visible text (hard ERROR)!** Add optional `"pronunciationOverrides": {".agent": "dot agent"}` for custom TLDs/names.
- **Avoid Puck Slurs:** Swap `cautiously` → `slowly`/`carefully`, sentence-initial `Add <noun>` → `Plus`, `single-<noun>` → `individual`/`one`, 3+-part hyphens, slashes (`\w+/\w+`), Latin abbrevs (`e.g./i.e./etc./vs.`), Roman numerals, and multi-word proper-noun possessives.

## 5. Pre-TTS Gate Sequence
1. `python3 scripts/audit_script_craft.py --episode <epXX> --strict` (`0` errors; inspect `ttsHazards` & `ungroundedFigures`).
2. `python3 scripts/pre_flight_lint.py --episode <epXX> --pre-tts` (`0` errors).
3. Pass Gate S (`nbe-script-reviewer`) → run `python3 scripts/generate_episode_vo.py --episode <epXX> --phase synth --target all --workers 4` → check `qa_diff_report.json` + listen to `out/<epXX>_vo/qa_mp3/*.mp3` via `view_file` → `--phase align`.
