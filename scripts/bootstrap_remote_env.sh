#!/usr/bin/env bash
# Not Boring Economics v5.4 — Idempotent 1-Command Remote Linux Environment Bootstrap.
# Installs ONLY missing OS/Python/Node deps, pulls lightweight `ffmpeg-skill` scripts
# into $HOME/.local/share/nbe-ffmpeg-skill (0 KB Git bloat!), and verifies shared audio vaults.
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "[nbe-bootstrap] Checking Remote environment in $ROOT_DIR..."

# 1. OS tools (ffmpeg + Chromium headless shared libraries)
NEED_APT=()
command -v ffmpeg >/dev/null 2>&1 || NEED_APT+=(ffmpeg)
for pkg in libnss3 libatk1.0-0 libatk-bridge2.0-0 libcups2 libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 libxrandr2 libgbm1 libpango-1.0-0 libcairo2; do
  dpkg -s "$pkg" >/dev/null 2>&1 || NEED_APT+=("$pkg")
done

if [ "${#NEED_APT[@]}" -gt 0 ]; then
  echo "[nbe-bootstrap] Installing ${#NEED_APT[@]} missing apt packages..."
  sudo apt-get update -qq
  sudo apt-get install -y -qq "${NEED_APT[@]}"
  sudo apt-get install -y -qq libasound2t64 2>/dev/null || sudo apt-get install -y -qq libasound2 || true
else
  echo "[nbe-bootstrap] OS packages ready — skipping apt."
fi

# 2. Python deps (numpy, pillow, faster-whisper, edgartools, python-dotenv)
python3 - <<'PY' || pip install --quiet --break-system-packages numpy pillow faster-whisper edgartools python-dotenv
import importlib
for mod in ("numpy", "PIL", "faster_whisper", "edgar", "dotenv"):
    importlib.import_module(mod)
print("[nbe-bootstrap] Python deps (numpy, pillow, faster_whisper, edgartools, python-dotenv) ready.")
PY

# 3. Node deps
if [ ! -d "$ROOT_DIR/node_modules" ] || [ ! -x "$ROOT_DIR/node_modules/.bin/remotion" ]; then
  echo "[nbe-bootstrap] Running npm ci..."
  npm ci --no-audit --no-fund
else
  echo "[nbe-bootstrap] node_modules + remotion CLI ready."
fi

# 4. Lightweight ffmpeg-skill scripts (check.py / look.py) OUTSIDE Git repo (0 KB bloat!)
FFSKILL_DIR="$HOME/.local/share/nbe-ffmpeg-skill"
if [ ! -f "$FFSKILL_DIR/scripts/check.py" ]; then
  echo "[nbe-bootstrap] Installing lightweight kajisho5/ffmpeg-skill scripts into $FFSKILL_DIR..."
  mkdir -p "$HOME/.local/share"
  git clone --depth 1 --filter=blob:none --sparse https://github.com/kajisho5/ffmpeg-skill.git "$FFSKILL_DIR" >/dev/null 2>&1 || true
  if [ -d "$FFSKILL_DIR/.git" ]; then
    git -C "$FFSKILL_DIR" sparse-checkout set scripts >/dev/null 2>&1 || true
  fi
fi

# 5. Auto-link sibling mounted private brain repo (prevents accidental duplicate clones)
SIBLING_BRAIN="$ROOT_DIR/../not-boring-economics-brain"
if [ -d "$SIBLING_BRAIN/.git" ] && [ ! -e "$ROOT_DIR/studio-brain" ]; then
  ln -sfn ../not-boring-economics-brain "$ROOT_DIR/studio-brain"
  echo "[nbe-bootstrap] Linked studio-brain -> ../not-boring-economics-brain"
fi

# 6. Verify reusable audio vaults (3-track CC0 1.0 nbe_studio bank + SFX) & repo pack budget
STUDIO_COUNT="$(find "$ROOT_DIR/public/audio/nbe_studio" -maxdepth 1 -type f -name '*.mp3' 2>/dev/null | wc -l | tr -d ' ')"
SFX_COUNT="$(find "$ROOT_DIR/public/audio/sfx" -maxdepth 1 -type f -name '*.wav' 2>/dev/null | wc -l | tr -d ' ')"
GIT_KB="$(du -sk "$ROOT_DIR/.git" 2>/dev/null | awk '{print $1}')"
GIT_MB="$(( ${GIT_KB:-0} / 1024 ))"
echo "[nbe-bootstrap] Ready! Studio BGM (nbe_studio)=${STUDIO_COUNT}/3, SFX=${SFX_COUNT}, .git=${GIT_MB} MB."
if [ "$STUDIO_COUNT" -ne 3 ]; then
  echo "[nbe-bootstrap] WARNING: expected 3 curated CC0 tracks in public/audio/nbe_studio, found ${STUDIO_COUNT}." >&2
fi
if [ "$GIT_MB" -gt 500 ]; then
  echo "[nbe-bootstrap] WARNING: .git pack is ${GIT_MB} MB (> 500 MB). Schedule a preventive vault+squash before approaching VM clone timeout." >&2
fi
echo "[nbe-bootstrap] Optional Linux-only social trend scout: clone mvanhorn/last30days-skill outside this repo."
