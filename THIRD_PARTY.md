# Third-Party Assets, Dependencies & Status

All cherry-picked files below were cloned to scratch, inspected (commit SHA, license, and source code read before copying), and copied into `NotBoringEconomics` without modifying sibling project folders or existing VPS workers.

## 1. `Jakeschincariol/youtube-agent-skill`

- **URL:** https://github.com/Jakeschincariol/youtube-agent-skill
- **Pinned SHA:** `a2feb2104981a375ffd4f87ee04f4f5344ac43c6`
- **License:** MIT (Copyright (c) 2026 Jake Schincariol)
- **Copied Files:**
  - `skills/yt-script/hooks.json` → `.agents/skills/nbe-yt-hooks/hooks.json`
  - `skills/yt-script/hookscore.py` → `.agents/skills/nbe-yt-hooks/hookscore.py`
  - `skills/yt-script/SKILL.md` → `.agents/skills/nbe-yt-hooks/SKILL.md`
  - `skills/yt-package/SKILL.md` → `.agents/skills/nbe-yt-package/SKILL.md`
  - `skills/yt-package/title.py` → `.agents/skills/nbe-yt-package/title.py`
  - `skills/yt-retention/SKILL.md` → `.agents/skills/nbe-yt-retention/SKILL.md`
  - `skills/yt-retention/retention.py` → `.agents/skills/nbe-yt-retention/retention.py`
- **Safety & Compatibility Notes:**
  - Read every copied script verbatim. Pure Python stdlib; no network calls, no subprocess execution, no file writes.
  - `retention.py --transcript` imports `deadair.load` from `../yt-edit/deadair.py` (not copied; basic CSV retention mode works standalone, `--transcript` requires adding `deadair.py` or wiring a local SRT loader).
  - `title.py` and `hookscore.py` call `open(...)` without `encoding="utf-8"` (may fail on non-ASCII Windows cp1252 files).
  - Verified: `py_compile` passed for all three `.py` files; `title.py` and `hookscore.py` CLI smoke checks passed.

## 2. `doorlessai/explainer-video`

- **URL:** https://github.com/doorlessai/explainer-video
- **Pinned SHA:** `54a75ec737d3f184998b5efeff1e823d6253c048`
- **License:** MIT (Copyright (c) 2026 Crazy Mei / `@CrazyKaomei`)
- **Copied Files (reference only, no executable code):**
  - `styles/finance-diorama-3d/STYLE.md` → `references/explainer-styles/finance-diorama-3d_STYLE.md`
  - `styles/system-arch-iso/STYLE.md` → `references/explainer-styles/system-arch-iso_STYLE.md`
  - `styles/civic-infra-exploded/STYLE.md` → `references/explainer-styles/civic-infra-exploded_STYLE.md`
- **Notes:**
  - Pure Markdown style specs; no code copied.
  - Other relevant styles observed in `styles/` (not copied): `polymatter-vector-econ`, `wealth-scale-skyscraper`, `industrial-flow-cutaway`, `github-3d-skyline`.

## 3. `Leonxlnx/cinetic`

- **URL:** https://github.com/Leonxlnx/cinetic
- **Pinned SHA:** `3f7836b6b7b49f09c4b9768d8930b1ca8004164b`
- **License:** MIT (Copyright (c) 2026 Leonxlnx)
- **Copied Files:**
  - `skills/cinetic-studio/scripts/tempo.py` → `scripts/tempo.py`
  - `skills/cinetic-studio/scripts/study.py` → `scripts/study.py` (required sibling import by `tempo.py`)
  - `skills/cinetic-studio/references/catalog.json` → `references/cinetic/catalog.json`
  - `skills/cinetic-studio/references/directing.md` → `references/cinetic/directing.md`
  - `skills/cinetic-studio/references/effects.md` → `references/cinetic/effects.md`
  - `skills/cinetic-studio/references/launch.md` → `references/cinetic/launch.md`
  - `skills/cinetic-studio/references/tools.md` → `references/cinetic/tools.md`
  - `skills/cinetic-studio/references/type-and-vfx.md` → `references/cinetic/type-and-vfx.md`
- **Safety & Dependency Review:**
  - Read `tempo.py` (150 lines) and `study.py` (829 lines) verbatim. Zero network calls; spawns local `ffmpeg`/`ffprobe` with list args (`shell=False`) and reads local video files only.
  - `tempo.py` requires `numpy` (installed: `2.4.6`), `ffmpeg`, and `ffprobe` (both on Windows PATH via WinGet Gyan.FFmpeg).
  - `opencv` (`cv2`), `scipy`, and `skia` are **not** installed and **not** required by `tempo.py` (`cv2` is an optional import only inside `study.study()`).
  - `study.pair()` references `../assets/pair.html` (not copied; unused by `tempo.py`).
  - `tempo.py --out` opens with mode `"x"` (fails safely if output JSON already exists).
  - Verified: `py_compile` passed for `tempo.py` and `study.py`; `py scripts/tempo.py --help` passed.

## 4. `faster-whisper` (Local CPU Word Timestamps)

- **Status:** Installed & import verified (`PASS`)
- **Environment:** Windows default `py` (`Python 3.14.4`), `faster-whisper 1.2.1` (`ctranslate2 4.9.4`, `onnxruntime 1.32.0`, `av 19.1.0`, `tokenizers 0.23.3`) via `py -m pip install --user faster-whisper`.
- **Script Created:** `scripts/word_timestamps.py`
  - Uses `WhisperModel("base.en", device="cpu", compute_type="int8")` with `word_timestamps=True` and `vad_filter=True`.
  - CLI: `py scripts/word_timestamps.py <audio_path> [out_json_path]` (writes JSON to stdout if `out_json_path` is omitted).
  - Verified: `py_compile`, `--help`, and `import faster_whisper` passed; live-verified on Ep01 preview VO (`150` words extracted in `24s` using ffmpeg 16k mono float32 decode to bypass PyAV mismatch).

## 5. `Kokoro` (Emergency EN TTS Fallback)

- **Status:** **Deferred** (did not produce `out/kokoro_test.wav`)
- **Python 3.14.4 (default `py`):** `kokoro 0.9.4` declares `requires_python: <3.13,>=3.10`. Dry-run failed at `metadata-generation-failed` building `numpy 1.26.4` via Meson (`Unknown compiler(s): [['icl'], ['cl'], ['cc'], ['gcc'], ['clang'], ['clang-cl'], ['pgcc']]`).
- **Python 3.12.10 (`py -3.12`):** `kokoro-0.9.4`, `soundfile-0.14.0`, `espeakng-loader-0.2.4` (bundled by `misaki[en]`, so system `espeak-ng` is not on PATH and was not the failure point), `en-core-web-sm-3.8.0`, and `hexgrad/Kokoro-82M` weights downloaded/installed; `import kokoro, soundfile` passed. However, `KPipeline(lang_code='a')` failed inside `spacy.load('en_core_web_sm')` because `spacy-curated-transformers` triggers `curated_transformers\models\output.py:9` (`@torch.jit.script`) under `torch 2.16.0`:
  ```text
  AttributeError: module 'torch.jit' has no attribute 'script'. Did you mean: '_script'?
  ```
- **Remediation if revisited:** Pin an earlier `torch` supporting `torch.jit.script` (or uninstall unused `spacy-curated-transformers` in Python 3.12) and rerun the `am_michael` synthesis check.

## 6. `mvanhorn/last30days-skill` on Linux VPS

- **Status:** **Stopped / Deferred** (Python version gate failed)
- **VPS Check:** `ssh -o BatchMode=yes <vps-host> "python3 --version"` returned **`Python 3.10.12`** (`/usr/bin/python3`). No `python3.12`, `python3.13`, `uv`, `conda`, or `pyenv` were found.
- **Action Taken:** Stopped immediately per instructions — did **not** upgrade system Python, did **not** clone `last30days`, did **not** create `<vps-worker-dir>`, and did **not** modify existing VPS workers. No paid keys were added.

## 7. FreePD CC0 1.0 Studio Music Bank (`public/audio/nbe_studio/`)

- **Source:** FreePD.com CC0 1.0 Universal Public Domain catalog (mirrored via `SoundSafari/CC0-1.0-Music` and Internet Archive `abook-music-freepd-cc0`), built deterministically by `scripts/build_nbe_music_bank.py`.
- **License:** CC0 1.0 Universal Public Domain Dedication (`https://creativecommons.org/publicdomain/zero/1.0/`) — zero attribution required, zero Content ID, 100% public-repo safe.
- **Tracks (8 total, `<= 12 MB`, exact `-16.0 LUFS`, 0% overlap with Blueprint Earth):**
  - `forensic_groove`: *Gotta Keep On Movin* (Bryan Teoh), *Beat One* (Kevin MacLeod)
  - `market_pulse`: *Funkeriffic* (Kevin MacLeod), *Funky Energy Loop* (Kevin MacLeod)
  - `ledger_tension`: *Final Step* (Rafael Krux), *Asking Questions* (Rafael Krux)
  - `payoff_lift`: *3 am West End* (Kevin MacLeod), *Groovin* (Brian Boyko)
