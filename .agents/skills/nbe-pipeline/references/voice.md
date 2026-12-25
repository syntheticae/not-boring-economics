# Not Boring Economics — Spoken Voice Profile (`voice.md`)

Read before scripting ANY 16:9 chapter or 9:16 Short. Every word goes out loud through locked narrator **`Puck`** (`gemini-3.8-flash-tts`). Write for the **ear**, never for Wikipedia or a Wall Street memo.

## Who we are talking to
One sharp, curious **25–44 global English viewer** (US/CA/UK/AU) who wants hidden corporate and economic mechanics explained clearly over coffee — smart, skeptical, impatient with filler.

## How `Puck` should sound
- **Target cadence:** `12–18` words per sentence (keep `<= 20%` over `25` words; never a `35–48` word run-on sentence).
- **Mandatory natural contractions:** target **`>= 60%`** (`don't`, `it's`, `doesn't`, `won't`, `can't`, `that's`, `here's`, `you're`). Formal uncontracted prose (`it is`, `does not`, `will not`) sounds robotic in TTS.
- **Concrete contradiction BEFORE numbers:** Open the first 15 seconds with a recognizable human object + stakes/curiosity gap (`<= 2` numbers in the opening 60 words). Earn the Form 10-K / BLS / archive figures *after* the hook lands — never dump 5–6 dollar stats in sentence 1–2.
- **Causal turns:** Connect beats with **`but` / `so` / `yet`** (tension → surprise → proof), never `"and then"` lists.
- **Varied length:** Follow a medium setup with a crisp 4–8 word punchline.

## Selective `humanizer` Pass-2 (Strip AI tells, KEEP spoken warmth)
Clean ONLY these patterns from `blader/humanizer` (override its flat Wikipedia tone — keep humor, contractions, and tension!):
- **§1 Not X, but Y:** ban `"It's not just X, it's Y"` / `"This doesn't mean X. It means Y."` State the claim directly.
- **§2 Empty one-line closers:** cut `"That distinction matters."`, `"Read that again."`, `"Let that sink in."`
- **§3 Deep-sounding aphorisms:** cut `"at its core"`, `"fundamentally"`, `"the real question is"`.
- **§4 Staged run-ups:** cut repeated `"Slam open..."`, `"Flip inside..."`, `"Here is the part nobody reads"`, `"Pause and compare"`, `"Let's dive in"`.
- **§6 Forced triads:** keep 3 items only when the facts truly have 3 parts.
- **§8 Em-dash spam:** **hard budget `<= 6` em-dashes (`—`) per episode** — replace the rest with periods or commas so TTS breathes naturally.
- **§12 Stock AI words:** ban `delve`, `tapestry`, `pivotal`, `crucial`, `underscores`, `testament`, `quietly`, `meticulously`, `robust` (figurative).
- **§15 Shallow `-ing` riders:** cut trailing `"...highlighting/underscoring/reflecting..."` clauses.

## Packaging & Shorts hook law
- **Score Ch01 opening sentence** with `python3 .agents/skills/nbe-yt-hooks/hookscore.py --hook "..."` before TTS. Aim for concrete `CURIOSITY` + `STAKES`, not plain descriptive setup.
- **Shorts titles (`<= 65` chars):** **`Teaser1` is retired (`EP14+`) — produce 2 standalone Shorts only**; **BAN `"— Launch Teaser"`** (data proved teasers swipe away at `76–81%` vs `40%` on standalone paradox Shorts!). Every Short title must stand alone with a concrete contradiction/number.

## What we never claim
- Zero financial, tax, or stock-picking advice.
- Never present press estimates or illustrative examples as audited SEC Form 10-K / official figures.
