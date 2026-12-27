# Battlefleet: handoff for the next Claude

Current on 27 December 2026. This file holds the present state only. Update it in place and delete what is no longer true; git history keeps the old versions.

## The game
- **Battlefleet** on Spawn, `@thepangaean/battlefleet`. The owner is thepangaean on Spawn and cpsdonnelly on GitHub. Savi is the other builder and pushes to the same main branch.
- Read the game's `AGENTS.md` first, then `SAVI-TASKS.md` (the live task list). Architecture: `audit/architecture-plan.md`. Rulings and open guesses: `audit/savi-guesses.md`.

## Where things stand
- **Missions:** 189 of 211 finished on main, 22 held: 3 lack only campaign parts, 9 need a new system each, 10 wait for the owner's rulings (asked on 27 December). The 33 with substitute ships are done. What each held one needs: `audit/held-missions.md`. Reviews: `audit/claude-batch-review-3.md` (next is Review 66). Rules epoch 258.
- **Live** is still `277c32c1` with 118 missions. The owner has asked for main to go live. Confirm with them, check main is sound, then publish.
- **A separate Claude for tuning:** [CLOUD-RUN-HANDOFF.md](CLOUD-RUN-HANDOFF.md) is for a session that only plays another 200,000-game run. Its script, `training/cloud-run.sh`, saves to `run-claude-<name>` in the backup.
- **Learned evaluation:** neither network has beaten the hand-written judge. The first (100,000 games) lost: 46.31% on known missions, 44.00% on held-back ones. The second (pooled games) is level: 50.31% (95% interval 47.72 to 52.91) and 52.00% (47.97 to 56.03). The cause is probably that it never saw the mission goal: it lost most on Domination, Gauntlet and Rescue. Main now shows it goals, exact damage, status effects, Leadership, rerolls and ships off the table (features version 16, which adds the draw rule: how near a battle is to being called and whether its score is level), so old networks don't load on main. Next: finish the replays below, pool all games, export, retrain, and ask Savi to rerun the match. Self-play (`learned/SELFPLAY.md`) is built and waits for a network that wins. Standard turn rules only, by the owner's order.
- **Tuning runs:** Savi, the owner's laptop and Claude each play their own seed. Join them with `tools/pack-saves.mjs` and `tools/combine-runs.mjs`. Savi's is `f06bef03` (new recorder, epoch 249, checked against its ledger). Claude's first run (`ce7b23f1`) was stopped at 77 of 100 steps by the owner's decision; all of it is on `run-claude-200k` in battlefleet-backup. `ead5def5` was stopped after one update, when missions got their printed turn lengths; it is on `run-claude-27dec`. Claude's run `3996eafa` (rules version 252) was stopped at 696 of 1,000 pairs in its first update when its session closed. It is saved on `run-claude-27dec-printed`, and `training/cloud-run.sh restore` can carry it on. `5376c1ac` (rules version 252, 200,000 games, begun 27 December) is running in the session that finished the 33 missions; its copies go to `run-claude-builder-27dec`. Other `run-claude-*` branches belong to other Claude sessions. Count finished updates from the rows of `ledger.ndjson`, never from STEP lines in the log. Tuned weights so far are about level with Hard: Savi's finished run gained 1.5 points, give or take 1.3. The four runs' weights agree no more than chance (49 to 53%), so most of the movement is noise. The combined weights are untested.
- **Old games with missing data:** games saved before 27 December lack mission score, markers, damage counts and upgrades. They can be replayed exactly from the ledger, the run name, the same game version and the same Node version (the laptop used 26.15.1). The 12 standard goal missions are being replayed from Claude's run `ce7b23f1` (22 of 75 steps done) and the laptop's run `4096e46b` (10 of 50). The replays are stopped; the finished steps and how to carry on are on `replays-27dec` in battlefleet-backup. Magazine-mission and plain-battle games from before then still lack the data; a flag tells the network so.
- **Owner's laptop:** Windows, 8 GB, 4 cores. It runs `training/Tuning.bat` from a ZIP of this repo, three games at once. A new download packs an older run and starts a fresh one by itself.
- **Next after the missions:** check every non-Imperial ship model, Planet Killer first. The owner has checked the Imperial ones.
- **AI battles that never ended** are fixed (Review 59). Owner's ruling: no running away; between two AIs, after 8 quiet turns in a mission with no turn limit, the battle is called. The mission's goal decides it, otherwise victory points, and it is a draw when the lower score plus 10% of the higher, rounded up, reaches the higher, or when the lead is at most 1% of the larger fleet's points limit (not where a mission scores hits). The same closeness rules apply when our own ten-turn limit runs out in rulebook missions won on victory points. A one-point lead in Domination is a draw. Exterminatus goes to the defender while the planet stands. All in Review 60 and BFG `docs/RULINGS.md`. Rulebook missions with a printed length play that many turns (Review 61, `audit/printedTurns.mjs`).
- **Known problems:** The computer attackers lost every test game of Who Goes There?, The Haven and Incident at Kravertus II, and nearly every one of The Hammer Needs an Anvil. Two of the owner's December rulings are unconfirmed in the game: a Rok drifting off the table on All Ahead Full counts as disengaging, and the player picks the table edge in every scenario ruled so.

## Building a mission
Read the printed page first and quote it. Then: a pure rules module; its settings in `sheetSetup.js`; limits in `fleetLimits.js`; goal in `sheetGoals.js`; release row and readings in `publicSheets.js`; a test in `audit/`; epoch and `ONLY` in `learned/rules-epoch.mjs`. Commit `2a51cd44` is an example. Look at it in a browser from the player's seat with `spawn play`, which plays the last push, so push first. Its pictures have a weekly allowance, and a software browser draws the table blank.

## How the owner works
- Open with the answer, say plainly when they are wrong, no flattery, no em dashes, short prose. Put answers to their questions in the final message.
- Do tasks, not checks: batch the work, then one `tools/check.sh`.
- Never invent a rule. For a ruling, name the scenario, send an image of the page and quote the line. Say which readings are yours, and take the narrow one.
- Don't do anything that can't be undone. Tell the owner before adding any rule that blocks an action, and never block something they may ask for.
- Publish when the owner says so. They want to talk changes over first; that is not a ban on publishing, so never write one into the settings.
- Make no code changes to the Python simulator (cpsdonnelly/BFG). Its `bfgxr/` folder is the rules authority.
- Keep training data and anything from the game's `audit/records` and `audit/run2*` out of this public repo.

## The other repos
- **cpsdonnelly/BFG:** XR rules (`bfgxr/rules/`), rulings (`docs/RULINGS.md`), scenario texts (`scenarios/fanzine/`).
- **cpsdonnelly/BFG-Scenarios:** scanned sources. The Remastered books, XR books and Tactica Voidis are in `sources/new_upload/`; Tactica Voidis PDF page = printed page + 1. Warp Rift is in `sources/Warp_Rift/`.
- **cpsdonnelly/battlefleet-backup (private):** `main` is the game, `assets` the models and sounds, `spawn-notes` the build notes, `training-data`, `tuning-runs` and `run-claude-200k` the training, `archive` four dropped AI experiments.
- **Deprecated branches** hold a `DEPRECATED.txt`. Ignore them. Claude's sessions cannot rename or delete GitHub branches.
- **This repo:** `spawn-bfg/` is a copy of the game for the laptop trainers, `training/` the trainers, `claude-config/` the Claude Code settings (its README has the install command).

## Access
- The Spawn token is in `~/.spawn/token`. Never print it, commit it or ask for it. A new container has none: ask the owner to press reconnect, then run the `spawn login --reconnect` line they give you.
- Spawn client: `bun add -g https://www.spawn.co/agent/spawnco-client.tgz`. Clone: `git clone https://git.spawn.co/@thepangaean/battlefleet.git spawn-bfg`.
