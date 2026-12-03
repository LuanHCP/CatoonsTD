#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "[1/5] JavaScript syntax"
node --check src/game.js
node --check src/events.js
node --check src/rogue.js
node --check src/expansion.js
node tools/test-expansion.mjs
node tools/test-rogue.mjs
node --check src/identity.js
node --check src/multiplayer.js
node tools/test-event-progression.mjs
node tools/test-lan-recovery.mjs
node tools/test-eclipse.mjs

echo "[2/5] i18n wrappers glued to keywords (ex.: return\$t)"
if grep -nE '[A-Za-z0-9_]\$[tT][(`]' src/game.js; then
  echo "Found an i18n wrapper glued to an identifier/keyword. Add a space before \$t/\$T."
  exit 1
fi

echo "[3/5] Release structure and HTML5 assets"
node scripts/validate-release.mjs

echo "[4/5] Required desktop file"
test -f index.html
test -f src/style.css
test -f desktop/launcher.go

echo "[5/5] Sensitive file check"
if find . -type f \( -name '*.pfx' -o -name '*.p12' -o -name '*.key' -o -name '.env' \) | grep -q .; then
  echo "Sensitive/signing file detected. Do not commit it."
  exit 1
fi

echo "OK — portfolio beta validation passed."
