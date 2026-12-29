# Not Boring Economics — Spoken Voice Profile (`voice.md`, v5.4)

Write for the **ear**, never for Wikipedia or a Wall Street memo. Locked narrator: **`Puck`** (`gemini-3.8-flash-tts`, zero fallback). Full numeric/Short/Gate S caps live in `.agents/skills/nbe-scriptwriter/SKILL.md`.

## Audience & Locked Tempo (v5.4)
- **Viewer:** Smart, skeptical **25–44 global English listener** (US/CA/UK/AU) learning hidden economic mechanics over coffee.
- **Two-Sided Tempo Lock:** **16:9** steady **`~192 WPM`** (`0.88–1.12×`, `max_silence=0.24s`); **9:16 Shorts** breathable **`~180 WPM`** (`0.88–1.08×`, `max_silence=0.28s`, `1–2` `[[PAUSE:0.45..0.65]]`).
- **Natural Delivery:** **`>= 60%` contractions** (`don't`, `it's`, `won't`, `can't`, `you're`), varied `12–18w` sentences (`maxRunNoShort <= 14`, `>= 12%` `<= 8w` hits). Never write phonetic hacks (`dot-AI`); rely on `tts_pronunciation.py` + `pronunciationOverrides`. Ban `cautiously`, `single-` compounds, and sentence-initial `Add <noun>`.

## Selective `humanizer` Pass-2 (Strip AI Tells, Keep Warmth)
Keep humor, contractions, and tension; cut ONLY these AI tells:
- **§1 Not X, but Y:** ban `"It's not just X, it's Y"` — state claims directly.
- **§2–3 Empty closers/aphorisms:** cut `"That distinction matters."`, `"Read that again."`, `"Let that sink in."`, `"at its core"`, `"fundamentally"`.
- **§4 Staged run-ups (`<= 2`/ep):** cut `"Here's the catch"`, `"Slam open..."`, `"Pause and compare"`, `"Let's dive in"`.
- **§8 Em-dashes (`<= 6`/ep):** use periods/commas so Puck breathes cleanly.
- **§12 AI buzzwords (`0`):** ban `delve`, `tapestry`, `pivotal`, `underscores`, `testament`, `quietly`, `meticulously`, `robust`.
- **§15 Trailing `-ing` riders (`<= 4`/ep):** cap `", letting/locking/forcing/highlighting..."`.

## Factual & YPP Boundaries
- Zero financial, tax, or investment advice. Ground every stat in `data/<epXX>_sources.md`; separate press estimates from audited SEC/official records.
- **`Teaser1` is retired (`EP14+`)** — 2 standalone Shorts only; zero `"Launch Teaser"` or promo outros.
