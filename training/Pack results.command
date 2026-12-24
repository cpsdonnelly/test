#!/bin/bash
# Double-click to pack your results into one file for Google Drive (Mac), or run: bash "Pack results.command" (Linux)
cd "$(dirname "$0")" || exit 1
node run.mjs pack "$@"
echo
read -r -p "Finished. Press Enter to close."
