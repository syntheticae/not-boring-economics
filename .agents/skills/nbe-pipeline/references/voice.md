# Not Boring Economics — Spoken Voice Profile (`voice.md`)

Read before scripting ANY 16:9 chapter or 9:16 Short. Every word goes out loud through locked narrator **`Puck`** (`gemini-3.8-flash-tts`). Write for the **ear**, never for Wikipedia or a Wall Street memo.

## Who we are talking to
One sharp, curious **25–44 global English viewer** (US/CA/UK/AU) who wants hidden corporate and economic mechanics explained clearly over coffee — smart, skeptical, impatient with filler.

## How `Puck` should sound (v5.1 Tempo & Clarity Lock)
- **Decoupled Tempo:** Keep 16:9 Long-Form energetic and brisk (`~190–200` active WPM, `max_silence=0.24s` — DO NOT slow down!), while giving 9:16 Standalone Shorts slight breathing room (**`~178–188` active WPM**, adaptive `0.92–1.06×`, `max_silence=0.28s`, plus `1–2` explicit `[[PAUSE:0.50]]`–`[[PAUSE:0.60]]` twist breaths spliced post-Whisper with 0 extra TTS calls).
- **Target cadence:** `12–18` words per sentence (keep `<= 20%` over `25` words; never a `35–48` word run-on sentence).
- **Mandatory natural contractions:** target **`>= 60%`** (`don't`, `it's`, `doesn't`, `won't`, `can't`, `that's`, `here's`, `you're`). Formal uncontracted prose (`it is`, `does not`, `will not`) sounds robotic in TTS.
- **Concrete contradiction BEFORE numbers & Anti-Number-Wall:** Open the first 15 seconds with a recognizable human object + stakes/curiosity gap (`<= 3` numeric concepts — digits OR spelled-out words — in the opening 60 words). Keep chapters `<= 12` spoken numeric concepts per 300 words (`<= 3` per beat) and delegate supporting tables to charts/receipts so prose never reads like a Bloomberg memo.
- **Direct `"you"` Engagement:** Include direct 2nd-person address (`you`/`your`) in **`>= 5/7` chapters** and in **both Shorts** so the story stays conversational.
- **Causal turns:** Connect beats with **`but` / `so` / `yet`** (tension → surprise → proof), never `"and then"` lists.
- **Varied length:** Follow a medium setup with a crisp 4–8 word punchline.

## Selective `humanizer` Pass-2 (Strip AI tells, KEEP spoken warmth)
Clean ONLY these patterns from `blader/humanizer` (override its flat Wikipedia tone — keep humor, contractions, and tension!):
- **§1 Not X, but Y:** ban `"It's not just X, it's Y"` / `"This doesn't mean X. It means Y."` State the claim directly.
- **§2 Empty one-line closers:** cut `"That distinction matters."`, `"Read that again."`, `"Let that sink in."`
- **§3 Deep-sounding aphorisms:** cut `"at its core"`, `"fundamentally"`, `"the real question is"`.
- **§4 Staged run-ups:** cut repeated `"Slam open..."`, `"Flip inside..."`, `"Here is the part nobody reads"`, `"Pause and compare"`, `"Let's dive in"` (`<= 2`/ep).
- **§6 Forced triads:** keep 3 items only when the facts truly have 3 parts.
- **§8 Em-dash spam:** **hard budget `<= 6` em-dashes (`—`) per episode** — replace the rest with periods or commas so TTS breathes naturally.
- **§12 Stock AI words:** ban `delve`, `tapestry`, `pivotal`, `crucial`, `underscores`, `testament`, `quietly`, `meticulously`, `robust` (figurative).
- **§15 Shallow `-ing` riders:** cap trailing `", letting/locking/forcing/highlighting..."` riders at `<= 4`/ep.

## Packaging, Shorts Loops & Gate S Law (v5.1)
- **Score Ch01, Short1, AND Short2 opening sentences (`>= 65/100`)** via `python3 .agents/skills/nbe-yt-hooks/hookscore.py --hook "..."` and pass `scripts/audit_script_craft.py --episode <epXX> --strict` + Gate S (`nbe-script-reviewer`, `>= 88/100`) BEFORE spending Gemini TTS quota. Never repeat the previous episode's `"If..., why...?"` opener template.
- **Shorts (`125–155w`, `<= 6` numbers, `1–2` `[[PAUSE:0.50]]` breaths, `<= 65` char titles):** **`Teaser1` is retired (`EP14+`) — produce 2 standalone Shorts only**; **BAN `"— Launch Teaser"`** and **BAN channel promo end-cards** (`"Full 10-minute audit on Not Boring Economics"`, `"Subscribe"`, `"Link in bio"`) in BOTH narration and TSX. End every Short on a logical, grammatical seamless loop back into line 1.

## What we never claim
- Zero financial, tax, or stock-picking advice.
- Never present press estimates or illustrative examples as audited SEC Form 10-K / official figures.
