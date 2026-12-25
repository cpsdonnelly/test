# A Spawn game

This folder is the game. Install `spawn` with `bun add -g https://www.spawn.co/agent/spawnco-client.tgz`. Use SPAWN_TOKEN or `spawn login`.

- Read `spawn ref` in full before editing. Without the client, read `page` from GET https://www.spawn.co/core/_/page.
- Use each player's own Spawn avatar by default. Build the rest directly on the engine with your own geometry, materials, lighting and logic. Reuse effects by path in each folder's .yml. Drive a few shaders with per-object fields, texture layers and PBR surfaces. Reuse a library part for a standard job like collisions if it fits. If you'd undo its look or behavior, write that part yourself. Keep existing work unless asked to change it.
- `spawn` lists commands and links to Spawn Desktop for GPU tests. `spawn ref` covers instances and bindless compute. Test with `spawn preview`. Push to main to share in the build room.
- Run `spawn doing "<task>"` when you start or switch tasks. The build room shows it.

Notes about this game go below.

## Working rules (thepangaean, the owner)

- Work in batches. Take several tasks from SAVI-TASKS.md one after another without stopping to check each one. At the end of a batch, run `bash tools/check.sh` once (about a minute) and fix what it finds in the next batch. The owner wants task progress, not a wait after every task.
- `bash tools/check.sh` runs `node audit/architecture.mjs`: the parse check, the ratchet, the boundary check, the contracts and 344 seeded golden games. `QUICK=1 bash tools/check.sh` skips the games and takes about a second. The ratchet and boundary counts may only go down. Re-record the golden games (`node audit/golden.mjs record`) only when a change is meant to alter play, and say so in the commit.
- No balance benches unless a task asks for one. A short headless run to see a change working is fine.
- Never run `spawn publish` unless the owner asks: it ships to players. Pushing to main only shares in the build room.
- The Spawn token stays in `~/.spawn/token`. Never print it, commit it or ask the owner for it. If it stops working, ask the owner to press reconnect.
- After a push, post one line of 200 characters or fewer to the build room with `bash tools/post-room.sh "..."`, saying what changed and the commit. Push with `bash tools/push.sh`: it rebases, pushes, confirms the commit is on main and prints the engine's verdict.
- When a change alters game rules, raise `RULES_EPOCH` in `learned/rules-epoch.mjs` by one from its current value, so games saved under the old rules drop out of training. If only one mission's battles changed (`audit/golden.txt` moves for no other), name it for that version in `ONLY` there, and every other battle's saved games stay good.
- In `game.js`, write comments as `/* */`. A `//` comment inside a packed line swallows the code after it, and `node --check` does not catch it; the parse check does.
- New scenario rules go in `scenarioHooks.js`, shared rule numbers in `rules.js`. See `audit/architecture-plan.md`.
- Owner rulings and open guesses: `audit/savi-guesses.md`. Rules sources: the XR export in cpsdonnelly/BFG (`bfgxr/`), and the scenario and rulebook PDFs in cpsdonnelly/BFG-Scenarios (`sources/`). The Python simulator in cpsdonnelly/BFG is frozen: change its docs only, never its code.
