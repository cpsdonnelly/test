#!/bin/bash
# Double-click to start (Mac), or run: bash "Fleet builder.command" (Linux)
cd "$(dirname "$0")" || exit 1
node run.mjs fleet-builder "$@"
echo
read -r -p "Finished. Press Enter to close."
