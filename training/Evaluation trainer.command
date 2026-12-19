#!/bin/bash
# Double-click to start (Mac), or run: bash "Evaluation trainer.command" (Linux)
cd "$(dirname "$0")" || exit 1
node run.mjs evaluation "$@"
echo
read -r -p "Finished. Press Enter to close."
