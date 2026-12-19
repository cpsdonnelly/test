#!/usr/bin/env bash
# Every check that must pass before a push. Exits non-zero and lists what failed.
#   tools/check.sh          the full batch: node audit/architecture.mjs (parse, ratchet, boundaries, contracts,
#                           344 seeded golden games; about a minute). Run it once at the end of a batch of tasks.
#   QUICK=1 tools/check.sh  parse, ratchet and boundaries only (about a second)
# The boundary check needs acorn and eslint-scope; they are installed once into ~/.cache/bfg-check.
cd "$(dirname "$0")/.." || exit 1
dep="$HOME/.cache/bfg-check"
if [ ! -d "$dep/node_modules/acorn" ] || [ ! -d "$dep/node_modules/eslint-scope" ]; then
  mkdir -p "$dep" && (cd "$dep" && npm i -s --no-audit --no-fund acorn eslint-scope >/dev/null 2>&1)
fi
export NODE_PATH="$dep/node_modules${NODE_PATH:+:$NODE_PATH}"
failed=()
run(){ local name=$1; shift; local out; if out=$("$@" 2>&1); then echo "ok   $name"; else echo "FAIL $name"; printf '%s\n' "$out" | tail -15 | sed 's/^/     /'; failed+=("$name"); fi; }
run parse "$dep/node_modules/.bin/acorn" --ecma2022 --module --silent game.js
run ratchet node audit/arch-ratchet.mjs
run boundaries node audit/boundaries.mjs
[ -n "$QUICK" ] || run batch node audit/architecture.mjs
if [ ${#failed[@]} -gt 0 ]; then echo "failed: ${failed[*]}"; exit 1; fi
echo "all checks passed"
