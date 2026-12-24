# Handoff for the next Claude (current state, 18 Dec 2026)

Older dated sections are in `handoff-archive.md`. Read them only when you need history.

## Who and what
- The owner is thepangaean on Spawn (GitHub cpsdonnelly). Preferences: open with the answer, say plainly when they are wrong, no sycophancy, no em dashes, prose over bullet labels, state confidence.
- The game is the Spawn world @thepangaean/battlefleet-heretek-s-tactica, cloned at /home/user/spawn-bfg. Savi is the other builder and writes most of the code. Pushing to main shares in the build room only.
- The game's working rules are in its `AGENTS.md`: read them first. They cover batching the checks, `tools/check.sh`, `tools/push.sh`, `tools/post-room.sh`, the epoch rule, comment style in game.js, `spawn publish` only when the owner asks, and the token.
- Task order: `SAVI-TASKS.md` in the game. Rulings and guesses: `audit/savi-guesses.md`. Architecture: `audit/architecture-plan.md`.

## Standing owner instructions
- Favour fast progress over checking. Work through a batch of tasks, then run `tools/check.sh` once (about a minute). `QUICK=1 tools/check.sh` takes a second. No balance benches unless a task asks for one.
- Do tasks, not checks. Review Savi's work against the sources, fix bugs, then post a pointer of 200 characters or fewer to Savi: `tools/post-room.sh "..."` (last post seq 62).
- Never change the Python sim's code (cpsdonnelly/BFG). Its docs may change. Another Claude session works on its branch `claude/battlefleet-gothic-simulator-3sUkl`; leave it alone.
- Never `spawn publish` unless the owner asks. The owner asked on 23 Dec for main to go live with the validated scenarios (now 100 fan missions, solo only, on Spawn main `ffcdbc94`; 78 more are held (the earlier "94" was a miscount, it was 86), plus 33 with substitute ships, see audit/claude-batch-review-3.md Reviews 12 to 15; what each held mission still needs is in audit/held-missions.md, and the review of Savi's search test is in audit/search-review23.md). On 23 Dec Savi was asked in the build room to publish, at the owner's request. Owner ruling 23 Dec: Defender, Enforcer and Commander cruisers share the Defence Monitor's eligibility only (own profile, Leadership and 4D6). When a ruling can be read narrowly or widely, take the narrow reading and say so. The old session could not publish because its installed settings still denied it; the copy in `claude-config/` no longer does. If `spawn here` still shows v5527 live, publish main after one full `tools/check.sh`.

**Goal-driven AI (23 Dec, main `42b072f0`).** Normal, tuned and search now play for the mission's goal through firing solutions, shared targets and guards that block. Method, results, dropped ideas and the plan for each gap (team plans, the Commerce Raiders deployment loop) are in `audit/goal-ai.md`. Not on live until main is published.

**Later on 23 Dec (main `09774885`).** AI fixes for tuning are finished: new tunable weights `fire`, `guard`, `dash`; the Commerce Raiders hang and Tau Space's illegal fleet are fixed; all released missions were swept. Savi was asked to start a new tuning run on epoch 218 (task 7); not confirmed started. Fleet plans in the search were tried and shelved (about 48%). Shadow of the Comet is built and released solo: 101 ready, 77 held, 33 with substitute ships. Savi published live v6189 at 09:52 UTC, before this mission. Next held missions: the BFG Advanced Scenarios versions in `audit/held-missions.md` (The Black Hole, Wrecks O'Plenty, The Road to Hell, Brace for Impact), whose tournament versions are already released.
**Evening of 23 Dec (main `4dbbdb93`).** Live is v6317 (Savi), with the new menus and Shadow of the Comet. All five BFG Advanced Scenarios missions are built and released solo on main, not live yet: 106 ready, 72 held, 33 with substitute ships. Their scoring is data in `advancedPack.js`. Next held missions: the lists in `audit/held-missions.md`, in order. Campaign setup now goes Back to the sector map, then the Campaigns page, and "CAMPAIGN OFF" is "ADD TO CAMPAIGN". Menu leftover: Back sits lower on trophies, campaign and lesson cards.
**Late 23 Dec (main `f3f34c03`).** Live was v6334 with the five Advanced missions. Five more held missions are on main, solo, not live: Evacuation, Convoy Run Variants (Eldar convoy only), Scenarios Involving Space Marines, Deadline, Rath's Last Stand. 111 ready, 67 held, 33 with substitute ships. Section 1 of `audit/held-missions.md` now holds three campaign frames; section 2 (small builds) starts with Recon in Force. A sheet's `page` field in `sheetSetup.js` replaces draft notes with the printed map, turn order and rule line. Removing or adding a `Math.random` in visual code shifts every regression game.
**Tuning, 23 Dec (main `ab37928a`).** Update rule `perpair-1`: per-matchup nudges, credit only from a weight's own matchups, adaptive steps. The run in Savi's /tmp/sharp23-1543 used the older rule and is to be stopped and kept; Savi was asked to restart in a new folder. The owner approved four trainer changes and they are on main: shared weights first (`PILOT_STAGE=base`, no gate), finished missions only (`TRAIN_FAN_SCENS` reads `publicSheets.js`), goal missions twice as often (`GOALW=2`, `learned/trainingGoals.mjs`), and checks against live Hard. Start with `bash tools/tune-sharp.sh <new folder>`; it stops at 200,000 games and compares with live Hard. Savi was asked to start it. The live Hard weights play level with the untuned defaults on current code (49.6% +-5.5, 120 games). Savi's v6370 left the five missions of Review 18 out of the release list; `bf8a590e` restores them and Savi was asked to publish again. `spawn-bfg/` here is main `ecc44bda` without `audit/records`, `audit/run22` and `audit/run23` (private training records, kept in the backup repo). Owner's how-to files are in `training/`.
**Night of 23 Dec (main `b2957fd6`).** Recon in Force, The Chart, Gunnery Practice and The Trap are built and released solo on main, not live: 115 ready, 63 held, 33 with substitute ships (Review 19). Next in section 2: Treasure Fleet, then Reunion at Daemon Run; Ahriman's Arrival is skipped for now because it needs Ahriman's character rules and two subplots. Open: in `spawn play` pictures the orange deployment zone and sunward edge are missing on the player's own placing turn, in Cruiser Clash too; the zone data is right. Savi was asked whether real browsers show it. `spawn play` runs the last pushed main, not local commits.
**24 Dec (main `89df1bf3`).** Surprise at Lachlon II is built and released solo on main: 118 ready, 60 held, 33 with substitute ships (Review 22). Live was `c5a1218f` with 115; Savi has been asked to publish. AI fix: ships whose speed equals their turning distance (Emperor-size battleships) could never turn, so weights tuned before this commit, including Savi's run in /tmp/sharp23-1633, learned from the old behaviour. The owner said restart (24 Dec): the order is at the top of task 7 and in the build room, not confirmed yet. Tuning runs now have names (`RUN_TAG`, automatic in the start files and `tools/tune-sharp.sh`), so the owner's laptop run and Savi's differ; `tools/combine-runs.mjs` averages them. The owner plans 200,000 games on a laptop, shared by Google Drive: the Drive connector was not connected on 24 Dec. Open: Lachlon II's table orientation (the reprint's map differs from the text). Next held missions: section 2 of `audit/held-missions.md`, from The Siege.
**24 Dec, later (main `d1c2b478`).** Savi's work reviewed and the 13 Academy lessons checked (Review 23): Cruiser Clash is eight turns, leftover battle buttons cleared.

**Later on 24 Dec (main `1cfdf284`, epoch 221).** Owner rulings: stations by XR (`stations.js`), nova template removes attack craft and mines, mine launchers replace all launch bays, Necron centre station is a placeholder. Every faction brings its own transports. Case-by-case support table in `spawn-bfg/audit/support-analogues.md`. Trainers fixed for Windows (no `/tmp`, file URLs, optional native TensorFlow) but not run on a real Windows computer; the owner will run `training/Quick check.bat`. Lessons 19 to 21, the squadron break and these changes are not live yet.
- Token: `~/.spawn/token`. Never print it, commit it or ask for it. A new container has none: ask the owner to press reconnect and run the `spawn login --reconnect ...` they give you.
- Fan game: pushing its code to the public cpsdonnelly/test repo is fine.

## Claude Code settings for this setup
Spawn refuses a `.claude` folder in a game, so the deny rules and the Stop hook live in `claude-config/` here. Install them in a new container with the command in `claude-config/README.md`. They load when a session starts in /home/user.

## State of the work
- Task 4 (scenario verification) is closed: all 211 fan sheets play to an end from both seats. Don't reopen it. The 33 substitute-ship sheets are marked incomplete, kept out of tuning, training and the public build; task 10a fixes them.
- Tasks 5 and 6 (renumbered 18 Dec; the INFO button is task 1): tuning and learned evaluation use every complete scenario; RULES_EPOCH 208 excluded all games saved before 17 Dec. Settled rule: a faction settles in a scenario seat when no weight moved more than 2% of its range over 100,000 games; check every 100,000 games and stop drawing settled seats. End at 2 million games or all seats settled. Then 6 (learned evaluation), 6a (fleet builder, extending the existing BUILD weights) and 6b (ship-value probe against a Lunar) start together.
- Savi's tuning run (/tmp/sharp500k1378 on Savi's machine, started 17 Dec 22:32 UTC) predates the torpedo aiming fixes 86adf808 and 74373231. A restart from its ledger was proposed and not answered. Savi's note says 500,000 games; the task list says 2,000,000. Both are open.
- Task 0, architecture: Savi built rules.js, scenarioHooks.js and the batch command `node audit/architecture.mjs`. Guard rails: the ratchet and boundary counts only go down; the golden set is 344 seeded games over 43 scenarios. The `unslop` branch here holds a snapshot and the first harness; the cleanup has moved to Savi's work on main.
- Open, owner's call: whether a bench should ever refuse to run (the owner prefers no blocking; the bench only warns now).

## Sources
- XR export and rulings: cpsdonnelly/BFG `bfgxr/` (rules authority) and `docs/RULINGS.md` on the sim branch.
- PDFs: cpsdonnelly/BFG-Scenarios `sources/new_upload/` (Remastered rulebook and fleets, XR books, Tactica Voidis in five parts with PDF page = printed page + 1, Eldar MMS, Starter Kit) and `sources/Warp_Rift/`.
- Fanzine scenario texts: cpsdonnelly/BFG `scenarios/fanzine/`.

## Access
- Git for the world: the clone line from GET https://www.spawn.co/api/agent/v1/me sets up the git helper.
- Push verdicts: `tools/push.sh` prints them. Spawn client: `bun add -g https://www.spawn.co/agent/spawnco-client.tgz`.

## Menu overhaul (23 Dec)

Owner agreed the plan. The full scenario list stays on the battle screen.
- Done and live: Back goes one step and keeps choices (`menuSteps.js`), one FILTERS window instead of four dropdowns, turn order on the battle list, MULTI PLAYER / MEDALS / REPLAYS links removed from it.
- Stage 2 done and live: `goBack()` in `online.js` is the one Back button; title is PLAY, CAMPAIGNS, MULTI PLAYER, SHIPYARD, LEARN, RECORD, SETTINGS; Record holds trophies, medals, replays and campaign honours; Shipyard holds fleets, maps and ship models.
- Left: Back sits at the bottom on trophies, campaign and lesson cards.
- Test menus with `spawn play`; it plays the last push, not local edits. `spawn preview` crashes on this container's software GPU.
- Held missions after that: The Black Hole, Wrecks O'Plenty, The Road to Hell, Brace for Impact.

## 24 December · held missions

- Treasure Fleet and Reunion at Daemon Run are built and released solo on Spawn main (`393d5e6b`): 117 released, 61 held, 33 with substitute ships. Not live until Savi publishes. Readings and results: Spawn `audit/claude-batch-review-3.md`, Review 21.
- Next: Surprise at Lachlon II (its own table, a station that can be knocked out but not destroyed, a 10-hit flagship that wins by docking). Then the rest of `audit/held-missions.md` section 2.
- Missing deployment zones, sun edge and gravity wells in `spawn play` pictures: the game sends the right data every frame and the zones draw once anything on the table changes, so this looks like the picture tool. Not confirmed on a real screen.
