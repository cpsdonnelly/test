#!/bin/bash
# Double-click to check all three trainers work, in a few minutes (Mac), or: bash "Quick check.command" (Linux)
cd "$(dirname "$0")" || exit 1
for j in tuning evaluation fleet-builder; do node run.mjs $j --quick || { read -r -p "A check failed. Press Enter to close."; exit 1; }; done
echo; echo "All three trainers work."
read -r -p "Press Enter to close."
