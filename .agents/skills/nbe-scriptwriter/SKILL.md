---
name: nbe-scriptwriter
description: >-
  Draft high-retention, human-sounding spoken scripts for Not Boring Economics (v5.1) —
  covering 16:9 7-chapter episodes and 2 standalone 9:16 Shorts for locked narrator Puck.
  Use BEFORE spending Gemini TTS quota on any new NBE episode.
---

# Not Boring Economics — Scriptwriter Playbook (`nbe-scriptwriter`, v5.1)

Every word goes out loud through locked narrator **`Puck`** (`gemini-3.8-flash-tts`) — energetic, skeptical, fast, conversational (`~190–200` active WPM on 16:9 Long-Form; breathable `~178–188` active WPM on 9:16 Shorts). Write for a smart viewer listening over coffee, **NEVER** like an equity research PDF or Bloomberg transcript.

## 1. Mandatory 5-Hook Competition (Ch01, Short1, AND Short2)
Before writing a single body paragraph, draft **5 distinct opening sentences** each for **Ch01**, **Short1**, and **Short2** using varied formulas from `.agents/skills/nbe-yt-hooks/hooks.json` (never recycle the previous episode's `"If [X]..., why [Y]?"` formula back-to-back!):
```bash
python3 .agents/skills/nbe-yt-hooks/hookscore.py --hook "Your candidate opening line"
```
- **Hard Floor (`EP21+`):** Winning Ch01, Short1, AND Short2 hooks MUST score **`>= 65/100`** (`STRONG` or upper `WORKABLE`).
- **Opener Diversity & Mobile Title (`v5.2`):** Never let `Short1` and `Short2` share the same opening 2-word stem (e.g. both opening with `"You risk..."` — enforced strictly on `EP22+` in `audit_script_craft.py`). Keep the episode title's core paradox/number inside the first **`40` characters** (`<= 44c` target) so it survives mobile home feeds without truncating the twist.
- **Stakes + Personal Address (`"you"`):** Name what the economic twist costs or changes for a real person/customer/business in line 1–2. Never open a Short with dry textbook trivia (e.g. `"Only 15% of adults have a bank account."`).
- **Opening Number Cap:** At most **`3`** quantitative number concepts (digits OR spelled-out words like `"two point six million"`) in the first 60 words. Earn the SEC Form 10-K / empirical figures *after* the contradiction hooks the viewer.

## 2. Anti-"Bloomberg Number Wall" Law (Speak the Contrast, Put the Table on Screen)
- **Max 3 spoken numbers per beat (`<= 12` numeric concepts per 300 spoken words per chapter).**
- Never read 4 rival banks' 2017–2025 balance sheets in a single breathless paragraph. Speak the **1 hero contrast** (*"JPMorgan nearly doubled its interest income while Wells Fargo actually shrank"*), and let `MarkerChart`, `ThermalReceipt`, or `AssetCapCeilingBoard` carry the supporting breakdown visually.
- **Direct `"you"` Engagement (`>= 5/7` Chapters + Both Shorts):** Pull the viewer onto the desk with concrete 2nd-person scenarios (*"Walk into a branch..."*, *"When you swipe your card..."*, *"Look at line three..."*). Never let `Ch02–Ch06` turn into a detached 3rd-person corporate memo.
- **Causal Turns:** Link beats with **`but` / `so` / `yet` / `instead`**, never encyclopedic `"and then"` lists.

## 3. Standalone Shorts Craft (`short1`, `short2` — Breathable & True Loop)
- **Word & Number Budget:** **`125–155` spoken words** (`<= 165w` hard cap, targeting `45–54s` at `~180 WPM`), **`<= 6` numeric concepts** total.
- **Mandatory Twist Breaths:** Place **`1–2` explicit `[[PAUSE:0.50]]`–`[[PAUSE:0.60]]` markers** right before the core economic reveal or punchline (`generate_episode_vo.py` splices clean room-tone silence post-Whisper with **0 extra TTS calls**).
- **Logical Seamless Loop & Zero Promo Outro:** End on a cliffhanger/payoff clause that grammatically and logically flows back into word 1 on replay. **Strictly BAN** channel promos, `"Full 10-minute audit on Not Boring Economics"`, `"Subscribe"`, `"Part 2"`, or `"Link in bio"` in BOTH script text and visual TSX cards.

## 4. Spoken-Ear & Selective `humanizer` Hygiene
- Sentence cadence: **`12–18` words average** (`<= 20%` over `25w`), mixing setups with punchy 4–8w hits.
- Natural contractions **`>= 60%`** (`don't`, `it's`, `can't`, `you'll`, `won't`).
- Hard caps per episode: `<= 6` em-dashes (`—`), `<= 4` `§15` trailing `, -ing` participle riders, `<= 2` `§4` staged run-ups (`"Here's the catch"`), **`0` `§12` AI buzzwords** (`pivotal`, `tapestry`, `delve`, `underscores`, `testament`, `quietly`), `<= 3` stock clichés.
- **Primary Evidence & YPP Discipline:** Every figure traces to `data/<epXX>_sources.md` (Track 1 SEC 10-K/10-Q, Track 2 official archives/papers, or Track 3 formal model + empirical baseline). Zero financial or investment advice framing.

## 5. Mandatory Pre-TTS Verification Sequence (Before Calling `generate_episode_vo.py`)
1. Run `python3 scripts/audit_script_craft.py --episode <epXX> --strict` (`0` errors).
2. Run `python3 scripts/pre_flight_lint.py --episode <epXX> --pre-tts` (`0` errors).
3. Pass fresh-context **Gate S Blind Script Critic** (`.agents/skills/nbe-script-reviewer/SKILL.md`, **`>= 88/100`**, `0` auto-fails) BEFORE spending a single Gemini TTS key.
