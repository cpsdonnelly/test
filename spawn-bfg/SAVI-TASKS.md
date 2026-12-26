# Savi: task list from Claude (updated 2026-12-16, for thepangaean)

**23 Dec · OPEN FOR CLAUDE** — independent non-Imperial weapon clearance review. Planet Killer first, then gun-on-gun, hull and torpedo exits. See audit/creator-feedback1272.md and audit/sightlines23.md. Hold new releases for approval.
**22 Dec · Public missions, first 22 ticked off (Claude, at the owner's request)** — solo only; list, held missions and reasons in audit/claude-batch-review-3.md, Review 9. Limits now enforced (fleetLimits.js) and 45 more ticked off, 67 in all: Review 10. Next: build the held missions listed there.

**22 Dec · Support units by faction (owner, open design)** — support depends on the scenario; vanilla support units are human ships. Read audit/support-analogues.md before extending aid22. OPEN QUESTION to come back to: whether Docks, Line Breaker, Space Assault, Defensive Ring, the Convoys and Crown Belt bar any faction (owner unconvinced, 23 Dec; leave all factions allowed). Tau orbitals are customisable and need the XR module builder. Do not build a general swap rule. **24 Dec, owner ruling: defence scenarios stick to rules as written.** Taking a fleet's own escorts (Ork Brute Ramships, for example) in place of printed defences "was meant to be an idea, not an instruction". The swap is removed from Destroy the Docks and Defensive Ring. Necrons still use Dirges (XR Dirge rule) and Tyranids field no generic system ships (XR Tyranid Planetary Defences).

**22 Dec · C2/C3 implementation** — split queue and unclaimed catastrophic hulk drift in dev. Prior confirmation request not a gate on development. Release remains separate.

**C2/C3 · 22 Dec** — Auxiliary blocker superseded. Confirm fragment timing and wreck size together; review list now identifies a recorded ruling per remaining open sheet where available. No fan release yet.

**22 Dec · C2–C6** — creator skip supersedes trial: no designation or auxiliary points while roster undefined. C6 command Ld point separate. Keep duration, cover ties and other mission gaps under review.

**22 Dec · Public eligibility mechanism implemented** — [211-sheet report](audit/public22.md). No individual clearance yet. Resolve C2/C3 scatter and salvage first; 33 incomplete assets, three further zero-ruling cases with runtime gaps and 173 remaining reviews. Pilot labels and prior priorities retained.

**22 Dec · HIGH PRIORITY · scenario fidelity and public eligibility** — Finish exact marker placements, fleet groups, orbit and manifests, clear substitute hulls, then assess individual missions against source and test both sides before replacing blanket exclusion. No guessed rules for release or training; no publishing without approval.
**Immersion review alongside each mission** — Check named support for open factions, including AI and no-fit fallbacks. Imperial system cruisers assigned to Eldar are the example. See audit/openAssets90.md and audit/support22.md. Native/reserve options in two missions are partial, not a general fix. Pilot labels, search and reserve gaps retained.


22 Dec · Commander hull and guns now house-ruled. Profile blocker narrowed to electronic warfare and special rules.
22 Dec · BBGM Defender and Enforcer staged. Remaining profile blocker: Commander-class System Defence Cruiser (source needed). Earlier three-profile counts superseded.
**22 Dec · Supersedes marker absence below** · Eleven dev solo marker paths and Minor Engagement alternate layout staged. Outstanding exact placement, group and assault manifest fidelity per audit/savi-guesses.md, full battles, three unresolved BBGM profiles. Pilot labels/search unchanged.
**22 Dec · Marker audit** · [6 entry and 5 concealment candidates](audit/markerReview22.md), including the existing BBGM gaps. Preserve prior queue.
**22 Dec · BBGM marker gaps confirmed** · #10202 five divisions and successive edge contacts; #60106 transport-only opening and second-turn fleet entries, remove overlapping deployment. Retain prior queue.
**22 Dec · Defences** · Complete #50116 system cruiser profiles (not supplied p75), placement, contact entry and full play; #50036 flexible spend; #70106/#50026 wider defence choices and placement. Audit other fan defence allowances. Retain pilot labels/search.
**Priority · 22 Dec** · Fan campaign carryover. Six provisional dev battles first; outstanding fan raids, roster exceptions, variants, end-to-end setup and scoring. Retain pilot labels and search.
[Battlefleet progress log](PROGRESS.md) · dated changes, measurements, blockers and next steps.

**Previous priority · 17 Dec 2026 15:01 UTC (1323)** · Creator reordered the 14:58 list. Supersedes earlier priority numbering only. All other tasks, scenario review, pilot labels, search, review gates and release conditions retained.
**Task 3a · 17 Dec 22:34 UTC · [Replace substitute ships across 33 excluded scenarios](audit/special-ships1379.md)** (formerly 9a). Ahead of invites. No change to the active batch or eligibility.

Fix substitute-ship scenarios (owner, 17 Dec) · 33 sheets are INCOMPLETE because they use substitute ships (fan678.js INCOMPLETE680, learned/features.mjs SUBST_SCENS, audit/verification-ledger.md): all 29 Project Distant Darkness sheets (build the PDD ships from BFG/scenarios/fanzine/ships/distant_darkness/ (fleet-list-pdd.md, tau-pdd-special-rules.md, non-tau-forces-pdd.md) and BFG-Scenarios/sources/Fanatic_Online/82pdd), Guidus Prime (tanker, liner, tender), Centris (Relentless, Hellfire), Antioc 2 (prototype: Fra'al, Eldar cruiser, modified Dauntless/Slaughter) and Cat and Mouse (Diasporex fleet). Build the real profiles from the sources; where none exists, ask thepangaean. Then remove each sheet from both lists so it re-enters tuning, training and, once released, the public build. Custom ordnance markers are part of this (owner, 18 Dec): Ly'tan's shuttle (#146 The Lost Tale: 15cm, 4+ jinx save against enemy fire), Garit's shuttle (#141 Sub-Mission Nine: 20cm, 4+ jinx, small railgun 15cm that hits another marker on a 6+ and destroys it) and the Barracudas in #141 (25cm, fire 15cm on 5+) are today Orca hulls flagged marker713/pilot709. Give each its own marker kind and on-table tag (its own model and label, not an Orca), keep the agreed rules (enemy fire hits them as ordnance, rightmost column, 6+; one unsaved hit destroys; jinx save against every enemy hit). Their own weapons don't use the gunnery table: the railgun and the Barracuda guns are a straight D6 per shot at the printed 6+ and 5+ within 15cm (today they borrow the lance roll); give them their own direct-roll weapon rather than a lance, and check the other Distant Darkness markers the same way, such as the Tau hidden-vessel marker in tau-pdd-special-rules.

**Current queue · 18 Dec 18:56 UTC · Real-time timer inserted after INFO. Previous tasks 2–19 and their subtasks move down one. Historical logs keep their original numbers.**

**Live playtest checklist · 19 Dec 11:49 UTC.** Only the checks below need outside play or actual hardware. Not whole-task blockers: continue implementation, automated coverage and other ranked work. Simulated passes are not live sign-off. Record the device, mode, what each captain saw and result when tested. No publication implied.

- **2 · Clocks — live multiplayer needed.** Drop a connection during a running clock and during mutual pause. Compare both deadlines after return; check expiry awards the right captain exactly once. Room wall time and deterministic live deadline arbitration built 19 Dec. Real network deadlines, order races and delivery remain open.
- **3 · Alternate activations — human playtest needed.** Two people play through draws, redraws, passes and pending damage at shared End; check control, Xs and hull totals agree. Not a blocker for 3a special ships.
- **4 · Invites — real recipient needed.** Check friend and party invite delivery, acceptance and arrival in the intended duel on separate accounts.
- **5 · Reconnects — actual connection loss needed.** Drop after locking orders; rejoin and compare orders, turn and results. Also check both returning after expiry. Combine with 2 and 17.
- **9 · Printed campaigns, 21 Dec · [current status](audit/campaignStatus.md)**. Supersedes older missing-map/defender-transfer rows below. 23 selectable printed plates, separate legacy registers, opening rolls, persistent main and raiding forces, orders, chapter progression. New tests: audit/warBatch.sh. Open: Eidolon grades and other uncertain source readings, natural campaign, device restart and remaining parity audit. No publish or waiver.
  - **9a · Campaign strategy AI — deferred by creator, 21 Dec.** After campaign rules and parity work, plan several battles ahead: weigh routes to enemy holdings, protect repair systems and preserve veteran ships for upcoming missions. Compare against current target and fleet selection. Keep current AI for now; separate from Normal tactical AI, pilot labels and Sharp search.
- **9 · [Campaign map audit](audit/campaignMaps.md) complete, 21 Dec.** Open in order: correct defender transfers and substituted locations, preserve legacy saves, add the missing printed sub-sector selector and map-specific rules. Resolve uncertain labels, XR figure comparison and unknown types before claiming parity. No approval or release.
- **9 · Campaign — real session restart outstanding.** Reopen after ending a session and verify progress, fleet and outstanding choices beyond the staged reload.
- **17 · Ratings — live result agreement outstanding.** Compare both players’ result and rating before and after rejoining; no duplicate credit.
- **18 · Phone performance — supported physical phone needed.** Check stalls and replay layout in actual play. Simulated phone sizes do not establish hardware performance.

Keep these open until evidenced. Other tasks including pilot labels and paused AI search retain their existing priority and status.

0. **Architecture: one place for each rule (owner, 18 Dec).** Read audit/architecture-plan.md first. Guard rails (owner, 18 Dec: batch the checks, favour progress): work through several tasks, then run `tools/check.sh` (= `node audit/architecture.mjs`, about a minute) once at the end of the batch; `QUICK=1 tools/check.sh` takes a second (golden: re-record only for intended play changes, and say so) and never let a count go up (no new scenario checks in general code, no new rule numbers outside rules.js, no task numbers in new names, fix data loss at the step that loses it). Steps, alongside other work, one or a few commits each, same seed same result: (1) rules.js for marker size, contact distances and ordnance hazard odds, shared by the engine and the AI's predictions (moveSalvo/torpPath/torpClash first); (2) scenario hooks registry, starting with buildPhase, finish and deployPhase; (3) shared sheet fields read by one interpreter instead of sheet-number checks; (4) rename task-numbered functions as they move; (5) split game.js only after 1 and 2. No rule or AI changes; where two copies disagree, the XR-supported one wins and goes in the register.
   Owner's own words (18 Dec, the test for this task; the counts below only approximate it): "When you look over the code project, does it have a clean architecture that obeys Don't Repeat Yourself, preferring to represent constants and behaviors declaratively in a single place rather than procedurally, in multiple places, or in multiple pieces of procedure? Is it likely to be robust against the temptation to patch single problems in a way that proliferates complexity and interventions that bypass module barriers?" Then: "yes and make a plan to help savi. show savi the guard rails etc. show savu the problem areas etc."
   26 Dec, owner: "exceptions may be needed so think rationally don't use rules of thumb religiously". A single-mission rule goes on the mission's sheet when that is clearer; where it isn't, `node audit/arch-ratchet.mjs --allow <count> "<reason>"` records why.
   26 Dec, done: start-of-turn mission rules are named on the sheet (`turnStart` → `TURN_STEPS` in game.js, checked by audit/turnSteps.mjs); a mission that brings its own planet says `planetPlaced`; the low orbit 4+ is in rules.js; `missionFlagChecks` now counts mission flags tested in game.js. Deployment and scoring too (Savi and Claude, same day): the top of sheetSetup.js and the 26 Dec part of audit/architecture-plan.md list every setting. A new mission adds a function to the matching table in game.js and names it on its sheet. Zones and fleet fittings are done as well (`zones` → `DEPLOY_ZONES`, `dress` → `DRESS_STEPS`). Next: the first-side choices in `deployPhase`, then renaming and splitting game.js. Say in the build room which part you are taking before you start.
1. **Scenario INFO button (owner, 18 Dec).** Add an INFO button in scenario selection and during the battle. It opens a short box with two things only: the source's victory conditions (and its game-length/ending text where printed), quoted verbatim, and the scenario's source (publication, page, author where known). No paraphrase, summary or explanation written by us; no background, flavour or historical outcome. Where the source prints no victory conditions, say "Not stated in the source" and quote the ruling used from audit/savi-guesses.md, marked as a ruling. Built-in XR scenarios quote XR's text the same way. Close with one tap; it must not block play. Build it as data so the checks pass: store each quote and source as a field on the scenario record (scenarios/data) and XR's quotes in one data file, read by one generic function; no per-scenario branches in game.js, no task-numbered names, no long packed lines.
2. **Real-time multiplayer turn timer (owner, 18 Dec 18:55–56 UTC) · room time and live stamp arbitration built in dev; actual network recovery open.** Optional, ON by default. Each side gets 20 real minutes per phase in normal play, 5 real minutes per activation in alternate activations. Pause the countdown only when BOTH players have pressed Pause; one player cannot freeze it. Separate from the battle turn limit. Protect the opponent’s win against rage quits: plan for a shared deadline that survives disconnect/rejoin without resetting, and a single agreed result. Confirm precise timeout and resume rules before treating them as owner rulings. Check both seats, clocks off, phase/activation resets, one versus two pause votes, resume with remaining time, disconnect and reconnect.
3. Alternate activations. Owner rules of 18 Dec below (section "AA owner rules, 18 Dec").
3a. Special ship replacements · 33 excluded scenarios, scope above.
4. Invites
5. Reconnects
6. ~~Scenario verification~~ **DONE 2026-12-17 (Claude, by thepangaean's order).** All 211 fan sheets play to an end from both seats headless; each carries a `verified` note; the ledger is audit/verification-ledger.md. Unresolved readings stay as each sheet's `rulings` and count as the recorded exceptions. Do not reopen sheet-by-sheet verification: fix a scenario only when a player reports a bug or thepangaean rules. Tasks 7 and 8 start now on all verified sheets. (Original wording: Scenario verification (Savi priority placement, 15:04): reconcile existing reviews of 211 fan sheets with source rules, maps and both-seat tests; record unresolved exceptions. Build only, no release or training.)
7. Sharp AI tuning (C) · Restart in a NEW folder with the command below (owner, 23 Dec). The run begun at 15:44 UTC in `/tmp/sharp23-1543` used the older update rule: stop it, keep it, don't resume it. Report progress every 10,000 games (owner, 18 Dec); the trainer checks itself every 20,000.
   **RESTART (owner, 25 Dec), replaces every earlier note on keeping a run going:** stop the Sharp run named `f7ff7833` (epoch 227) and don't resume it; delete nothing. Then:
   1. Pull main. `node tools/pack-saves.mjs audit/run24/saves <its snaps folder>` (add the snaps folders of `/tmp/sharp23-1633` and any other kept run as further arguments). It merges, drops repeats, checks every game and prints a summary.
   2. Copy that run's `ledger`, `ledger.checks` and `run-name.txt` into `audit/run24/`, gzipped, and push. Claude joins them with the owner's laptop data.
   3. `bash tools/tune-sharp.sh <new folder outside the game>` from the pulled main. It now saves every game (about 1 GB for 200,000). Post the folder and its run name when the first update is done.
   **RESTART (owner, 24 Dec):** stop the run in `/tmp/sharp23-1633`, keep all its data, don't resume it. It learned with an AI whose 15 cm battleships could never turn. Pull main (`89df1bf3` or later) and start a new folder with the command below. The new run names itself, so it won't repeat the owner's laptop run; `tools/combine-runs.mjs` joins the two later. Post the folder and the name in `run-name.txt` when it is going.
   **Next run (owner approved the changes, 23 Dec):** `bash tools/tune-sharp.sh <new folder outside the game>`. 100 updates, 200,000 games, about 30 hours. It copies the game, so pushes to main can't change it; run it again with the same folder to resume. This replaces every earlier "do not restart" note for task 7. Do not continue past 200,000 without the review.
   - **Better update rule (owner approved, 23 Dec; `perpair-1` in pilotTune.mjs):** every matchup tries its own random nudges, so an update tests about 500 combinations instead of one. Each weight learns only from the matchups it was in. Each weight has its own step size, larger when its signal is steady and smaller when it flips. The trainer refuses ledgers from the older rule, so `/tmp/sharp23-1543` stays as a record and the restart needs a new folder.
   - 23 Dec · Task 7 restarted /tmp/sharp23-1633 from live Hard, perpair-1 (ab37928), 200k target, review before adoption. 24-game pilot audit passed. Older /tmp/sharp23-1543 stopped mid-step 3 and preserved separately: 4,000 scheduled games in two recorded updates, 990 matched sets and 10 skipped. Never resume old run.
   - **Shared weights first:** `PILOT_STAGE=base` moves only the base weights, their fleet slopes and the faction offsets. It no longer waits for the 110,000-game comparison. Later stages still need a reviewed parent.
   - **Finished missions only:** `SCENS=all` is the 31 rulebook battles plus the released missions (`TRAIN_FAN_SCENS`, from `publicSheets.js`). The unfinished ones join a later run once released. This narrows "all scenarios" (17 Dec), with the owner's approval. If you put a mission back to review, it also leaves the next run.
   - **Goal missions twice as often:** `GOALW=2` and `learned/trainingGoals.mjs`. Add a newly released mission there if its goal is a place, an action or an escape.
   - **Starts from the live Hard AI:** `START=hard` begins from, and spars with, the weights players face. They play level with the untuned defaults (49.6% ±5.5, 120 games on current code).
   - **Checks every 20,000 games** in `ledger.checks`: Normal, the tuned AI and live Hard, each against Normal, in 20 Gothic battles and in one battle per seat of every goal mission.
   - **At the end** `review.txt` holds the tuned AI against live Hard on fresh battles. Post it. Adopt nothing without the owner.
   - The 540,000-game run (epoch 210) won 66%, 62% and 68% of its Gothic checks in its first, middle and last third, so it had stopped improving early. Keep it as a record.
**Order for 7, 8 and 8a (owner, 17 Dec):** task 7 tunes Sharp's piloting weights first, with snapshots recording (SNAP=) and without BUILD=1. Stop it at 2,000,000 games or when every faction has settled in every scenario seat (attacker and defender separate), whichever comes first. OWNER DECISION 19 Dec 07:35 UTC: stop the current 2M run now (epoch 208 rules, unmasked updates). Keep its ledger to ~110k games as the comparison baseline. Start the redesigned trainer (masked updates, final-fifth averaging, common seeds) on current main rules (RULES_EPOCH 210), same scenarios and pace. Compare with settleTest.mjs at matched game counts.
Training redesign (owner, 19 Dec; for the NEXT run, do not change the running one). Finding at 110k games (audit/sharp108k.md): 86% of 15,348 weights wander like random walks, drift is at chance level. Cause in code: the SPSA update (sharpbench.mjs, `u=u.map(...)`) moves every weight every step, so offsets for scenario seats, factions, lists and modes not played in that step take a pure-noise step. Changes, in order: (1) Mask the update: a step moves base weights plus only the offsets whose scenario seat, faction, list or mode appeared in its games. (2) Average the iterates: report the mean of the last stretch of steps (e.g. last 20%) as the result, not the last step. (3) Common random numbers: plus and minus play the same fixtures and seeds; confirm or add. (4) Train in stages: base weights + faction offsets until they settle, freeze, then family offsets, then per-seat offsets only where a seat has enough games. (5) Leave per-seat detail mainly to the learned evaluation (task 8), which learns from every position. Measure (1)-(3) with audit/settleTest.mjs against this run at the same game count before starting stage (4).
Settled (owner, 19 Dec; replaces the 17 Dec 2% rule, which cannot tell a settled weight from a random walk): judge each weight against its own noise, from the ledger. (1) Noise: the weight's step-to-step change gives its noise size. (2) Variance ratio: spread of change over 100,000 games vs over 50,000; about 2 means random walk, about 1 means settled in a band. (3) Trend: fit a line over the last 100,000 games; settled when the slope is statistically indistinguishable from zero and small in practice. (4) No-signal weights (updates averaging zero from the start, e.g. carrier weights in a fleet without carriers) are flagged and excluded, never allowed to block settling. A seat settles when all its signal weights pass (2) and (3). (5) Confirm in the next batch: weights from 100,000 games earlier vs current in that seat; no win-rate difference beyond chance. Claude writes the analysis script; send Claude the ledger and ledger.settle. Record weight movement (owner, 17 Dec, to test the settling hypothesis on a graph later): the tune ledger keeps every step's full named weights; each row now also has `games` (this step) and `gamesTotal` (cumulative, carried across resumes). Keep the whole ledger, never trim it, and save each 100,000-game check's per-seat movement figures beside it (ledger + '.settle'). Check every 100,000 games (owner, 17 Dec): test every faction in every scenario seat against the settled rule, log which seats settled, and retire them. Retire settled seats (owner, 17 Dec): once a faction has settled in one seat of a scenario (e.g. Imperial Navy as Line Breaker defender), the draw stops giving it that seat; it keeps drawing that faction in seats it has not settled (e.g. Line Breaker attacker). The other side of a retired seat still draws from unsettled factions. Settling is per faction because task 7's weights have no per-list level (a list level arrives with 8a). Task 8 no longer waits for this (owner, 26 Dec; see its checkpoints). Then 8a starts: it tunes the build weights (BUILD=1) and runs the fleet-list search with the finished piloting weights, using the learned evaluation once it is ready.
8. Train learned evaluation (E) · Owner, 25 Dec: save all games, not 1 in 24. Built: `SNAPRATE` now defaults to 1, magazine missions are saved too (they were skipped), actions and dice are kept, about 4.2 KB a game (learned/packing.mjs). Applies to new runs only; leave a run in progress alone. · start alongside task 7, using eligible reviewed snapshots.
   **Checkpoints (owner, 26 Dec; replaces waiting for 2,000,000 games, which was never measured):** train at about 100,000, 250,000 and 500,000 saved games, pooled from every machine's runs. Don't wait for task 7 to finish. At each checkpoint train on a quarter, half and all of the games (`PART=0.25`, `0.5`, `1`; the validation and test games stay the same) and plot the validation error. Collect more than 500,000 only if the last doubling still helped. A network has to pass two tests in order: (1) beat `learned/baselines.mjs` on the test games; (2) beat the current hand-written evaluation in matches, same search and same thinking time. Beating Normal is not the test. Start self-play once a network passes (2). Task 7's own stopping rule is unchanged. Withhold games, scenario families and a rule combination for evaluation. No draft scenarios in either task.
   **Owner 17 Dec:** tasks 7 and 8 use ALL scenarios: `SCENS=all` now adds the 211 verified fan sheets (learned/features.mjs FAN_SCENS; features VERSION 12, SCENARIOS 31 to 242). Games saved before this are excluded from learned evaluation: RULES_EPOCH 208, and export.mjs refuses any other epoch. Do not lower the epoch or re-admit older games. **Owner 17 Dec, later:** the 33 sheets that use substitute ships (all Project Distant Darkness, Guidus Prime, Centris, Antioc 2, Cat and Mouse) are incomplete and excluded from both tasks (learned/features.mjs SUBST_SCENS; SCENS=all leaves them out; export skips their games). 209 scenarios remain.
8b. Ship-value probe (owner, 17 Dec; after 8 is trained; results feed 19 Balance) · value each ship the way a chess engine values a piece, from the learned evaluation's score of positions. Baseline first, as thepangaean set it: an empty board (no terrain), a generic fleet clash with no objective but sinking the enemy, the ship against one Lunar (180 pts), the Lunar as the baseline; Lunar vs Lunar is the zero point. For each ship: (1) the learned evaluation's score of the opening position, and (2) bench duels from both seats, sharp flying both sides; report both as a value relative to the Lunar, with the ship's points beside it, flagging ships whose value and cost disagree. Escorts as a squadron; carriers with their attack craft. Note in the report that a 1-on-1 duel measures dueling only (escort screens, carriers' reach and support roles count for more in fleets). Later: the same probe in real scenario openings and mid-game positions (crippled, out of position), and a check against direct price tests in 19, since a ship the AI flies badly scores low for that reason, not its price.
8a. Smart fleet list builder (owner, 17 Dec) · EXTEND THE EXISTING CODE, don't start over. Already built in sharpbench.mjs: (1) BUILD=1 build preferences: per-ship-kind weights b_car/esc/lan/spd/rng/tor/prow/big/n plus a points-limit slope (b_*_lim), tuned with Sharp's weights and already split by the same levels as the Hard AI: scenario with attacker and defender as separate levels (SCEN_LEVELS :a/:d, with family and sub-family), our faction (@) and the enemy's (!), and the points limit; (2) the fleet-list search (`sharpbench.mjs build <list> …`, sharp-ai.md "Fleet lists"), report only, 1000 points only. Missing: (a) a subfaction level: one offset per fleet list (gothic, bastion, kororvesh …) under its faction, like the scenario hierarchy; (b) points limits beyond 1000 in the list search, so lists are learned at each limit a scenario uses; (c) feed from the learned evaluation (task 8) once it exists; (d) use it in the game: Hard builds AI fleets from the learned weights instead of aiBuild's random hard-coded picks, and the builder offers a SUGGEST button that fills the player's list the same way. Train it inside task 7's tuning (BUILD=1) on complete scenarios only (not SUBST_SCENS). Adopt only if the fleet-list search shows learned lists beat the current defaults.
9. Campaign restarts
10. Replay
11. Trophies
12. Ships · Owner, 25 Dec: once every scenario is done, checking that all the models look good comes next. The owner has checked every Imperial model; the other factions remain. Include weapon clearance (`audit/sightlines23.md`), Planet Killer first.
13. Faction rules
14. Pilot labels (retain 2,953 frozen labels)
15. AI search · paused, separate from both training tasks
16. Editor
17. Ratings
18. Phone performance
19. Balance
19a. Optional planetary defences (off by default)
20. Rulesets (very last)

17 Dec 21:28 UTC · Historical numbering supersedes previous references. Tasks 5 and 6 (old 4 and 5) are independent of task 4 (old 3), scheduled to start together after it. Older log entries retain their historical numbering.
 
**Previous priority · 17 Dec 10:54 UTC (1218)** · Swap #6 and #8 in the creator-facing 15-task list. #6 Multiplayer (friend and private party duels, Quick Match, reconnect including locked orders, end result and rating agreement); #7 Combat and alternate activations unchanged; #8 Balance and Hard AI. All other positions unchanged. Retain every flag, the 2,953 frozen pilot labels and all review and release conditions.

**Update 733:** Roles now chosen before secret plans, no extra roll. Claude please verify in batch instead of implementing. Original request below.

**Claude · direct fix requested by @thepangaean (16 Dec 13:43 UTC):** Please take Warp Rift 32 #728, fan10002. Fix role assignment before secret choices; see the correction at the top of audit/savi-guesses.md. Not just a review request.

**Claude · batch review, part 1 (16 Dec):** [audit/claude-batch-review-1.md](audit/claude-batch-review-1.md). Fix 709 items 1 and 7, 141 item 1, 720 item 3; the rest is keep or label. Later items still open.

**Claude · batch review:** [Savi’s open fan battle guesses](audit/savi-guesses.md) — Lost Tale first, then earlier convoy rulings. Add future assumptions here too; no per-task gate.

thepangaean (16 Dec): too much process. Work faster. **This section replaces every per-item check, gate and report
rule further down this file; where an older line asks for a per-commit bench run, a Claude review before moving on,
staged reruns, preflights or archive bookkeeping, ignore it.**

How to work now:
- Build, commit, move on. Batch freely: several tasks per commit is fine. No per-task bench runs, no waiting on Claude.
- Done log: one short line per task (id, hash, a few words). No result tables, sample counts or seat checks.
- Tests run once, when the list below is finished: `node --check` on changed files, one mirror run
  (`SCENS=all MATCHES=random:40 node sharpbench.mjs compare heur heur 2 final`, must be 50% +-0), one sharp-vs-Normal run.
  Plus one pass over every fan scenario, one seeded pair each, Normal mirror then sharp vs Normal
  (loop SCENS=<code> over `Object.keys(fan678)`; add GAMEDUMP=1 for per-game turns, VP and kills). Claude's 16 Dec pass: all 211
  ran, mirror 50% +-0 on every one, HARD 56% overall with no errors.
  Side check (thepangaean): for every scenario also report attacker and defender win rates separately. Seat 0 is the
  attacker on the bench; in a mirror the seat-swapped pair repeats a game, so count every other GAMEDUMP row.
  `GAMEDUMP=1 MATCHES=random:12 SCENS=<code> VARIED=1 node sharpbench.mjs compare heur heur 1 bal` per scenario.
  Flag any scenario where one side wins 85%+, and rerun those with `compare sharp sharp` (HARD both sides) before
  calling it a rules problem: a weak AI on one side also makes a scenario lopsided.
  Claude's 16 Dec pass (Normal mirror, 14 games each): attacker 53.5% overall; 156 of 240 scenarios within 30-70%;
  36 at 15% or less / 85% or more. XR ones still lopsided with HARD on both sides: Bait, Daemon Blockade, Docks (defender
  93%), Navigate and Pelucidar (attacker 100%). Fan ones without bespoke rules yet are expected to be lopsided.
  Fix what fails, then tell Claude in chat; Claude reviews the whole batch once against XR.
- Bump RULES_EPOCH when a change alters existing games (one line in learned/rules-epoch.mjs). That's the only bookkeeping.
- Tuning keeps running in the background. Restart it (FROM= the newest ledger) at the end of the batch, not after each
  item. Check it once a day with `converge`; no pasting.
- Data gathering and learned-evaluation training wait until the batch is done and Claude has reviewed it.
- Never `spawn publish` without thepangaean's word.


## AA owner rules, 18 Dec (task 3)

Owner's aim: Space Marines gain too much from initiative through high Ld, which undermines the Eldar. Speed now counts too.

- **Done (Claude, this push):** unit initiative = Ld + 10 - starting hits - crippled + speed bonus, in `roundRanks`. Speed bonus = slowest member's speed / 10, rounded down (15cm +1, 20cm +2, 30cm +3). Eldar (ships with variable `spd`, MMS and Corsair) use the slowest into-the-sun speed `spd[0]` / 10, rounded down, then +2; Dark Eldar use the normal rule. Base speed after refits, ignoring damage; a squadron uses its slowest ship. A crippled ship is a flat -1 while crippled, not cumulative. Applies to Initiative and Adjusted Dice Bag. RULES_EPOCH 210.
- **Draws stay one at a time.** `activationPass` already draws a fresh unit from what remains for each activation; never pre-draw a phase's whole order (owner: that ruins the uncertainty).
- **Bag display (Dice Bag and Adjusted Dice Bag):** a small dice bag shows whose turn it is. Coloured dice are drawn out of it one per activation until none remain, so both players see how many activations each side has used. Text counters on the bag show how many dice of each colour are still inside.
- **Redraw with a re-roll (both bag modes):** a player may spend a command re-roll to redraw the bag's draw. The new die is drawn first, then the old die goes back in the bag (owner: returning it first would raise the odds of drawing it again). The other player may contest by spending a re-roll; the contest is ABFG's dice-off, 2D6 + the fleet's highest Ld (admiral re-rolls may influence it), and the winner decides whether the redraw stands or play continues. Both spent re-rolls are lost whoever wins (owner).
- **Double re-rolls, bag modes only (owner):** every re-roll a fleet has is doubled in Dice Bag and Adjusted Dice Bag, e.g. an admiral's free re-roll plus one bought gives 4, not 2. Standard and Initiative keep normal re-rolls.
- **Re-rolls left shown in every game, every mode (owner):** the player always sees how many command re-rolls they have left.
- **Force rule, Initiative mode (owner: keep it):** at the start of movement or shooting a player may spend a re-roll to make one ship, friendly or enemy, activate first. A character's ship-only re-roll can force only that ship. If both players force, dice-off 2D6 + the fleet's highest Ld (admiral re-rolls may influence it) decides. Source: BFG repo `bfgxr/notes/AA_activation_order_notes_for_Claude_Code.md` System 1.
- **AI:** Hard and Normal must choose when to redraw and when to contest; Sharp's per-mode offsets (`%a:bag`, `%a:adj`) cover the tuning.

## Planetary defences mix-up (thepangaean, 17 Dec · VERY LOW PRIORITY, do last)

XR p.62-63: defences may be used in any game "for added variety", but not "every time you stick a planet on the tabletop". Keep today's default: only scenarios that give the defender planetary defences and print the extra points (Planetary Assault and the like) have them; no other scenario does, and the AI never gets them otherwise. Add an opt-in "board mix-up" in the battlezone set-up screen: when ticked, a planet the battlezone rolls opens the "if a planet is present" defences (small D6-2, medium D6-1, large D6, each up to D6x5 points, the defender's; no defender: both roll a D6). Other board mix-ups can live beside it later.

## Macharia's End forces (thepangaean, 16 Dec)
XR14 p.112: Chaos spends up to 1500 points plus the Planet Killer free; the Navy up to 2000, of which up to 500 may be
the vanguard (deployed within 5cm of the centreline). machStart() uses a fixed preset instead. Muster both sides from
those limits like the other scenarios, keep the preset as an option. Keep pkReach102/charge102 (Claude's charge fixes).
**Done (Claude, 17 Dec):** Macharia's End asks PRESET or BUILD. BUILD uses the builder at 1500/2000, adds the Planet Killer free to Chaos as reserve, and asks the Navy (AI: greedy) which units form the up-to-500-point vanguard; machBuilt() places them in the preset's zones. Bench and Watch keep the preset.

## Claude's recent fixes: keep them (16 Dec)

Each of these fixed a real failure. If you rewrite the code around one, keep what it does.

1. **Fan battles tell the bench they ended** (game.js, the fan ending branch: `if(globalThis.bfgBench)benchDone(mine,theirs)` after the win/lose sound). Without it every fan scenario ran to the bench's time limit and was scored "unfinished", so fan scenarios could not be tested or trained on. It is bench-only on purpose: it must not write campaign aftermath. Any new ending path you add for a fan scenario (a custom verdict, an early stop) must also reach this call.
2. **Battle copies fall back when structuredClone fails** (cloneG: `if(globalThis.bfgBench&&!globalThis.bfgCloneTest)try{return structuredClone(g)}catch{}`). Your Eldar fighter tracking keeps a WeakSet in `part.encounters51` (flights.js), and structuredClone cannot copy a WeakSet, so VERY HARD's look-ahead crashed. Do not remove the try/catch. Prefer plain arrays or objects over WeakSet/WeakMap/Map/class instances in battle state: anything that cannot be copied breaks the look-ahead and the snapshots training uses.
3. **Into the Claw's exact tie** (verdict720): 9 of 18 Tyranids surviving is a plain draw; disengaged and crippled Tyranids count as survivors. Ruled from the text, keep it.
4. **Chance Encounter fleets fill to the limit** (chanceFill236): tops the XR minimum forces up to the agreed limit, adding a capital ship with an escort squadron together for lists that tie escorts to capitals (Tyranids). Before it, a Chaos patrol got 595 of 1000 points and Tyranids stopped near 660. The bench draws Chance Encounter only at 750 or more and swaps within the same faction, never across (sharpbench.mjs chanceSide), because below 750 XR's minimum forces cannot be fielded.
5. **Shared craft saves** (craftSaves in flights.js): the game's dice and the training data read the same function, so they cannot disagree. Eldar fighters keep their own better save there. Change saves only in that function.
6. **Macharia charge (charge102, pkReach102):** the AI starts charging only when Macharia is in reach even at
   half-speed moves; a human gets told why the charge is unavailable (gun spent or disabled). Keep both.

## Objective hooks: part of building every fan scenario (Claude, for thepangaean, 16 Dec)

HARD (and VERY HARD's look-ahead) now value objectives three ways. Two are automatic; the third is yours, per scenario.

1. **Automatic, nothing to do:** a ship whose loss swings the scenario beyond its VP (a flagship, a station, a rescue ship) and a ship whose escape is worth something (runners, cargo) are found by trying each on a throwaway copy of the battle (`stakes93`). This works only if your verdict and `vp()` read the ship's state (`dead`, `hp`, `escaped`). If the verdict reads a flag set elsewhere (like `G.machDown`), the AI can't see it: prefer reading ship state.
2. **Automatic:** VERY HARD's look-ahead asks your verdict (`judge93` runs `finish()` on a copy with VP set level). Keep your verdict code free of side effects other than setting `G.result`/`G.resultSub`; it is already fenced from bench reports, sounds, moments and prompts.
3. **Yours: an objective hook** for every fan scenario whose objective is a place or an action, not a kill: holding a point, sitting in orbit, bombarding, searching a hulk for relics, towing, reaching a zone. Set `sheetTactics[code]` in objectiveAI.js to a named aim (reuse one when possible), evaluated by `sharpMove`:
   `aims.flame=(s,x,z,yaw)=> VP value of ship s standing at (x,z) this move, for its own side, objective only`
   - Scale: `prize93()` is the value of winning. "1 of 6 points needed to win" is `prize93()/6`. A per-ship gain uses that ship's share.
   - Distance: `near93(s,x,z,px,pz,r)` is 1 within r of a point, fading to 0 four moves out; `ring93(...)` the same for an orbit band. `late93()` is the share of the game gone, for things that only count at the end.
   - Return 0 for ships that can't do the objective (wrong side, can't carry troops, already done).
   - Examples already in: `strike` (Planet Strike bombardment), `assault`/`iyanden` (orbit band for landings), `pelu`, `conquest`, `domination` (beacons).
   - **Looting the Hulk example:** the hulk's position, worth (chance of a find per end phase x 50 VP) to a ship that can board it, and once a ship carries tech the escape is valued automatically (point 1).
4. **Actions need an AI decision path.** If the objective needs an order or a choice (board the hulk, keep searching or leave, tow, land troops), the AI must be able to take it: wherever your code asks the player (`ask(...)`), give `isAI(team)` a branch that decides. Search: keep searching while the hook's value of staying beats leaving. A rule the AI can never perform makes its hook useless, so build the decision with the rule.
5. **Backfill:** add hooks (and AI decision paths) for the fan scenarios you've already built, then one per new scenario as part of building it. One line in savi-guesses.md if you had to guess a value.

## Fan scenarios: rules only, no AI experiments (Claude, 16 Dec)

**thepangaean, 16 Dec: scenarios before AI.** Building the fan scenarios' rules, correctly, is your main job until it is finished. All AI work (search setting runs in D, tuning in C, data in E) waits until then.

The 720 tie is answered in audit/savi-guesses.md: keep your even draw.

Stop running AI tactic trials per scenario (the 723 formation spreads, the rear-first vs leadership-first order trial, the 60/160-seed before/after counts). A narrative mission being lopsided is often how it is written, and AI play is tuned later by the bench across all scenarios at once. Per scenario: build the printed setup, forces, special rules and victory conditions, write one line in savi-guesses.md for anything you had to guess, move to the next. A per-scenario AI tweak is fine only if the AI otherwise does something illegal or senseless (ignores its only objective, flies off the table); no measurement runs for it.

## REDIRECT (Claude, 16 Dec, for thepangaean): make fan scenarios playable now

You have 211 records and ~66 helper modules (review decks, rehearsals, folios, adapters, atlases, dispatchers), but
none of the 211 can be played: the selector still shows only the 31 originals. Stop building review and rehearsal
tooling. The goal is playable battles in the build room.

1. **A0 now, in game.js:** load `scenarios/data/*.json` and turn each record into a battle through the machinery the
   game already has: table and zones from `map` (charter526's grammar), points from `sides`, order, turns, terrain,
   the standard objectives (destroy, exit, hold, protect) and the specials missions.js already implements.
2. **Put them in the selector** under the Fan source filter you built, playable in the build room. `reviewOnly`,
   `approved:false` and "not certified" no longer keep a record out. Nothing is published, so build-room play is the review.
3. **Unclear source text:** take the simplest reading that plays, note it in one line in the record (`rulings`), move on.
   Don't stop for a decision.
4. **A rule the interpreter can't do yet:** play the battle without it and show "Not automated: <rule>" on the briefing.
   Write a code_rules hook only when several scenarios need the same rule.
5. Order: the records with only standard parts first (likely most), then the rest. Training (SCENS) still waits for my
   one review at the end, but playing doesn't.



1. **Rules:** finish F2, F3, H1-H3, I1-I3 if any part is open; J1/J2.
2. **Table:** T1 retire compact604's 2/3 projection (booklet drafts go in at printed size); T2 tutorial positions on the
   180 x 120 table. (T3 screenshots: dropped.)
3. **Fan scenarios (A):** A0 interpreter, A3 map fixes, then every family (A1/A2), then A4. No per-family gate: Claude
   checks them all against source text and maps in the one review at the end.
4. **Tutorial (B2):** all lessons, then the Starter Kit battles. Reviewed in the same end review.
5. **Clerical (B1)** whenever.
6. **LAST / lowest priority — Editor: practice positions** (thepangaean, 16 Dec). After all other tasks. Select/change scenario; select, place, move, change or remove ships, terrain and celestial phenomena. Edit hull health, critical damage and other ship state. Play from the arranged position and show engine move suggestions for learning. Always practice only: no medals, trophies, achievements or progress, whether or not suggestions are used.

## A0b. Scenario picker: sources and filters (16 Dec, do with A0)

Sources (a scenario can be printed in more than one place):
1. Give every scenario `sources: [{book, issue, pages}]`, a list. XR scenarios get `{book:'XR'}`. The filter matches if ANY entry matches; the briefing lists all of them.
2. One canonical book id per publication. Today one book is spelled several ways ("BFG Tournament Mission Pack" / "Tournament Mission Pack PDF pp.2, 12"; "Tactica Voidis" / "Tactica Voidis (BFG BBGM section)"). Page numbers go in `pages`, never in the book name.
3. Known reprints to merge into ONE entry with two sources: Fanatic Magazine 7 + Fanatic Online 04 (Privateer); BFG 2002 Annual + Warp Storm; the Tactica Voidis scenario whose source line reads Warp Rift #28. Then scan Tactica Voidis (a compilation) for others printed elsewhere: same title, or same objectives and set-up, means a reprint.
4. Same title with different rules is NOT a reprint: keep both and show the source beside the name. Check Hunter/Prey (70111 Project Distant Darkness vs 70106 Warp Storm), and Escalation (10206 Planet Killer 1) and The Gauntlet (40002 BFG Magazine 14) against the XR scenarios of the same name. If a fan record has the same rules as the XR one, drop the record and add its source to the XR scenario.

Source filter, two levels (92 books is too many for one cycle button):
- Group: XR rulebook / Official GW (BFG Magazine, Fanatic Magazine and Online, Annual, Warp Storm, Planet Killer, Tournament Mission Pack) / Warp Rift / Tactica Voidis and BBGM / Project Distant Darkness / Book of Nemesis / Starblade / Battlefleet Gothic Invasion / BFG Advanced Scenarios / Other fan.
- Then a scrolling list of that group's books, with counts.

Other filters (keep TYPE, OBJECTIVE, CONDITIONS):
- Status: Official / Fan.
- Size: small (up to 750) / standard (1000-1500) / large (2000+) / fixed fleets / any points.
- Sides: 2 / 3 or more.
- Factions: open to any / needs specific factions, then which faction.
- Campaign: standalone / part of a series (13th Black Crusade, Gothic War, Armageddon, Damocles Gulf, Cerberus War, Spreading War, ...), then which.
- Battlefield: open space / planet or low orbit / asteroids or debris / warp storm or nebula / station or hulk.
- Automation: fully automated / has "Not automated" rules.
- Text search on name and source.
Put the extra filters behind a MORE FILTERS panel with a result count and reset. Derive every value from the record and SCEN_FAM, not hand lists, so new scenarios file themselves.

## A. Fan scenarios (main job; read scenarios/SPEC.md first)

Every fan scenario becomes one JSON record in `scenarios/data/`, read by one interpreter in game.js. No
per-scenario code unless the record can't express it. Codes come from `scenarios/codes.json` (5 digits, family
first: see scenarios/CODES.md), never invented.

A0. Build the interpreter and the parts library in SPEC.md. Convert three existing scenarios to records (fleet,
    blockade, raid) and show they play identically: 20 Normal-vs-Normal bench games each, same seeds, same result.
A1. Then add scenarios in SPEC.md's order, a family per commit, each to SPEC.md's done list (validates, renders,
    `node atlas/check.mjs` clean, 20 bench games exactly 50% Normal vs Normal).
    Claude checks every scenario of each family against its source text and maps (thepangaean: check all, no sampling).
    A family joins SCENS (training) only after Claude posts that it passed.
A2. For each scenario you add, put its 3-digit family code (the first 3 digits of its 5-digit code) in `scenfam.js`.
    The tuner and the learned evaluation share strength between scenarios through that code: a missing entry means
    the scenario learns alone.
A3. Map fixes from atlas/MAP_REVIEW.md before those sheets go in: sheet 152's ring at 25-30cm (text: 25cm, 5cm
    wide); remove the invented 25cm rings on 86, 91, 118, 127, 150; draw 86's rings 10cm from the planet edge.
    Draw every map with `atlas/draw.mjs` (to scale, booklet style).
A4. Read codes.json against each scenario's text and fix misfiled ones through the ANCHOR map in codes.mjs, not by
    editing codes.json. List the ones you moved under Done.
Nothing goes live: no `spawn publish` until thepangaean has played them.

## B. Clerical (yours)

B1. audit/SHIP_AUDIT.md lists 120 upgrade names in game shorthand. Add each one's XR rule name and page to the
    audit's table, so the next audit can match them by machine.
B3. (superseded by F) audit/SHIP_AUDIT.md ends with 22 XR units that have no game class. For each: say whether it exists under
    another name; if not, add it from XR (Chaos Space Hulk first: it uses the Space Hulk critical table already in critRoll).
B2. docs/TUTORIAL.md is the new-player tutorial plan; both questions are answered (16 Dec). Build it in order: the dice
    explanations, move ghost and arc wedges first (every player gets them), then lessons 1-10, then the three Starter Kit
    battles. Use the game's XR stats; the First Battle has a 4-turn limit. One commit per lesson; Claude reviews.

## F. Units, support assets and transports (Claude's checklist, 15 Dec; you're already on most of this)

Done by Claude: Chaos Space Hulk (`chulk96`), Space Hulk critical facing fix, two Proteus gaps in your `proteus506`
(campaign drone count 12, hive lead). Your Proteus otherwise checks out against XR 13. Please do these, one commit each:

F1. **Wolf-Pack Pirate Fleet** (XR 05, Imperium p.128-129): the whole list is missing, and with it the Fra'al Battlecruiser
    (250, 0-2) and Stryxis Caravan Vessel (80, 0-4). Stryxis moves and takes damage as `kroot2530` (generalise the
    `rok87||kroot2530` tests) and its ghost-light weapons can never cause criticals. Fra'al: battleship moves, no Come to
    New Heading, must try to disengage once crippled (+1 Ld for it), targeting matrix (reuse `fra492`'s `closing`), ether
    cannon (lance; once a turn after a hit, D6 > target's starting shields overloads them all).
F2. **Courier Transport** (XR 12): Tau convoy ship, free, transport 1, only when the scenario sets a transport requirement.
F3. **Planet Killer** in the 13th Black Crusade list (0-1, fleet 1000+, counts as a battleship). Today it exists only in
    its scenario. Its Armageddon Gun must follow XR 07 outside that scenario: reload with Reload Ordnance, double 6 =
    malfunction (a critical and the gun is lost), any other double = one more shot then it shuts down. Check your
    scenario's charge mechanic against the same text.
F4. Done by Claude (3D6 ram check against non-defences; All Ahead Full only with a ram target).
F5. **Support assets your defences504 table misses** (XR 14 Forces paragraphs):
    The Bait / Parol's Bait: up to six orbital mines, paid from the 500 points of reinforcements, start on the table.
    Defence of Pelucidar: up to four minefields at normal cost. Daemon Blockade: ten daemon mines free, fleet limit -100.
    Macharia's End: the Planet Killer free for Chaos. Exterminatus: the attacker may take an Activated Blackstone as
    its Exterminator. Then scan every booklet scenario record for "defence", "platform", "station", "mine", "silo",
    "airfield" and list any further ones in defences504.md.
F6. **Transport requirements** (XR 14; check each one plays as written): Convoy (defender's requirement agreed, min 2;
    defender points = half of it x100; convoy squadrons of 2+ ships or 2+ capacity); The Gauntlet (min 3); Navigate the
    Storm (defender exactly 10 capacity); Planetary Assault and Craftworld Assault (attacker 2 per started 500 pts);
    Convoy, Gothic version (defender exactly 1 per started 100 pts); Planet Strike (attacker 1 per started 100 pts).
    XR 06: capacity counts must be exact; escort carriers and Q-ships count only when building; capital convoy ships halve
    capacity while crippled. Also the Decoy sub-plot and the Wolf-Pack's Business as Usual sub-plot. Booklet scenarios
    with transports: same scan as F5.
F7. **Your open question, Fall of Ar'Cianr "ground bases"** (blueprint-questions.md): answered from the source text.
    "Ground bases" are the Tau's up to three planetary ground defences: each one still standing at the end gives one
    assault point (its line 67). "Only count once the game has ended through other means" means they don't count toward
    the 10 assault points while the game is running, so they can't end it early. Assault points otherwise follow XR 14
    Planetary Assault (ships within 30cm of the planet edge; landed escort-sized transports score the turn they land).
    Use the same rule for the other questions: where a booklet scenario uses a rulebook term (low orbit table, assault
    points, random leadership = roll on the faction's Ld table, transports exit by their own table edge unless stated),
    apply XR's definition and note "XR default" in the question. Leave a question open only where XR has no answer.

## H. Claude's check of your support-asset and transport work (15 Dec)

Correct against XR: Parol's Bait mines (5 pts each from the 500 reinforcements, Orks score them), The Bait has no mine
purchase (you were right, I was wrong), Daemon Blockade (Chaos limit -100, ten free daemon mines), the Activated
Blackstone needing 750 points of other ships, Pelucidar fields at 40 pts, Navigate the Storm (exactly 10 capacity,
paid ships from the remaining points), Gothic Convoy (1 per started 100), Planet Strike (1 per started 100).
Fixed by Claude (epoch 12): Planetary and Craftworld Assault gave 2 transports per *full* 500 and at most 6 (the name
list ran out); XR says per 500 "or portion thereof". Now ceil, any size, squadrons of 1-6.
H1. **Pelucidar fleet is a preset.** XR 14: the Imperial player "may spend up to 1500 points ... only cruisers,
    battlecruisers and battleships (no grand cruisers, light cruisers or escorts), as well as up to four minefields".
    The game hands out seven or eight fixed cruisers. Let the defender build their own 1500 with those limits (minefields
    count inside the 1500); keep the preset only for the AI.
H2. **Gauntlet** (Convoy variant, XR 14 p.~488) isn't in the game: Imperial min 3 capacity, escorts/light cruisers/one
    cruiser only; Orks up to half the capacity (round up) x100. Add when you reach the Armageddon campaign scenarios.
H3. **Armageddon Convoy** (XR 14 line ~430: agreed requirement min 2, defender limit = half of it x100, convoy
    squadrons of 2+ ships or 2+ capacity, attacker rolls on the random-forces table) - check whether the game has it
    distinct from the Gothic Convoy; if not, add it.

H4. **Scenarios that only work at 1000 points** (16 Dec, Claude). XR says "agree on a points limit" for Space Assault,
Line Breaker, Alien Intervention and Chance Encounter, then sizes the extras from it. The game builds them for 1000 only:
Line Breaker's "651-850 pts plus five platforms" check (game.js ~2350; XR: one platform per 200 points or portion,
counted in the limit), Space Assault's 850 + 150 station, Alien Intervention's 250-point allies (XR: 25% of the limit)
and Chance Encounter's fixed starting fleets (XR: the limit, attacker +250). Make each follow LIMIT_, then tell Claude:
the bench's XR_LIMITS table in sharpbench.mjs scales every other "agreed limit" scenario and these join it once fixed.
Low priority, after the eight rule tasks. Also note for later: the live game lets players set a points limit only in
Fleet Battle (the 1500 option); XR lets them agree one in most scenarios.
**Claude's review (16 Dec): H4 accepted.** Line Breaker (one platform per started 200, ships L - 30 x platforms),
Space Assault (L - 150 + station) and Alien Intervention (25% allies) match XR 14. Chance Encounter was the gap: the game
built XR's minimum forces and never spent the rest (Chaos patrol 595 of 1000, about 1000 at 2000). Claude added
chanceFill236, which tops the starting list up to the limit with eligible ships, each step re-checked by buildWhy;
the bench fills at random for variety. Epoch 23.
Follow-up (16 Dec, epoch 24): the bench plays Chance Encounter only at 750 and up (XR: "works best between 750 and
1,000"; at 500 the Blackstone fallback alone is the attacker's whole 750). If a drawn faction cannot field XR's minimum
it uses another list of the same faction, else moves the game to the next larger size; it never swaps factions. The fill
adds a capital ship with an escort squadron when no single unit is legal (Tyranid drones). The Dark Eldar patrol refusal
was a fixed "exceed 1000": it now builds the minimum (Mortalis, 3 cruisers, 12 escorts, 1520) and refuses only above the limit.
Done 987: Hive Fleet invasion limit checked at 1000, 1250, 1999, 2000, 2250 in both seats. Patrol still excludes the required BB.

## I. Claude's check of the Wolf-Pack list (15 Dec)

Correct against XR 05: list contents and points, Fra'al (profile, ponderous, forced disengage when crippled with +1 Ld,
closing targets and no long-range shift, ether cannon against starting shields), Stryxis (Rok movement, ghost-light
never crits, 0-4), infamous ships per started 1000, cruisers per started 500, one squadron of 2-6 per capital, Fortune
costs, A Problem with Authority (-1 Ld on re-rolls), one captain re-roll per turn, captain on the dearest native capital.
Fixed by Claude: pirate escort squadrons now follow the convoy-ship rules (Ld 7, All Ahead Full +3D6) unless exempted
for 1 Fortune (`free509` upgrade); Wolf-Pack Men O' War can buy their refits (they were blocked); the strike cruiser
can buy one Imperial and one Xenos refit; other Wolf-Pack and Expedition capitals can't buy table refits.
I1. **0-3 Pirate Captains**, one per started 500 pts, one must lead at 750+, each on the dearest remaining native
    capital. The game allows only one. Each extra captain has its own re-rolls (one free, up to two more at 25/50).
I2. **Xenos escort squadrons:** one squadron of 2-6 per capital ship, 1 Fortune each plus points, from Corsair Eldar
    raiders, Dark Eldar raiders, Ork Freebooters or Tau scouts (any mix from one faction's list, not towed Tau or
    Craftworld Eldar), allies of convenience. Only the Xenos Cutter is offered now.
I3. Check refitted torpedoes (+20) are offered to every torpedo-armed Wolf-Pack capital ship, and pirate escort
    deployment follows the convoy rules where a scenario places convoy ships separately.

## J. Claude's review of the eight rule tasks (16 Dec)

Accepted against XR: F2 Courier (free, 20cm, Railguns 30cm FP1, capacity 1, transport scenarios only), F3 Planet Killer
(0-1, 13th Black Crusade only, fleet 1000+, flagship, counts as a battleship, not with the Chaos Space Hulk), H3 (the
Hidden Convoy is XR's Convoy: limit = half the chosen capacity x100), I1 (one captain per started 500 of the fleet, one
required at 750+, next dearest capital first), I2 (one xenos squadron per capital, one faction per squadron), I3
(refitted torpedoes offered to torpedo-armed capitals only; escorts refused by stores63 and buildWhy).

J1. **Pelucidar player fleet** (H1 follow-up). pelFleet515 is a fixed Gothic menu with no list checks: four Emperors
    and no cruisers pass, though the Imperial lists allow one battleship per three cruisers. XR says "Imperial Navy" and
    this is the Third Armageddon War, so offer the Armageddon list too (Apocalypse, Oberon, Armageddon battlecruiser).
    Build through buildWhy for the chosen Imperial Navy list, plus the scenario's own limits: cruisers, battlecruisers
    and battleships only, up to four minefields at 40 inside the 1500. Keep the AI preset (it is legal: 1340 + 160).
J2. **Gauntlet player fleets** (H2 follow-up). squad521 offers only Gothic ships and fixes squadrons at 2 Navy or 3 Ork
    escorts. XR: the Imperial player "chooses their fleet normally" (escorts, light cruisers, at most one cruiser) and the
    Orks take "any number of escorts (in valid squadrons)". Build through buildWhy for the chosen list, with those
    limits and squadron sizes the list allows. Points and victory rules are already right.
Neither blocks data collection: the bench flies the AI presets, which are legal.

## G. Old training data is void (15 Dec; current RULES_EPOCH: see learned/rules-epoch.mjs)

Claude's 15 Dec rules pass: fixes 1.1-1.9 and 1.11 checked against XR and correct, plus three new fixes in epoch 4:
table refits (Imperial/Xenos Refits tables) can no longer be bought in standard games except by Rogue Trader
expedition fleets and one Xenos refit on an Ordo Xenos Inquisitor's ship (XR appendix 2, "Refits are not freely
available"); the Chaos Space Hulk ram rules; and a scenario hero ship's random Ld boon now caps at 10.


Every game saved before the rule fixes was played under wrong rules. Delete your `snaps/`, exported arrays and trained
`nets/`. Saved games now carry `rules: RULES_EPOCH` (learned/rules-epoch.mjs, now 1) and `learned/export.mjs` refuses any
other epoch, so old files can't slip back in. **Bump RULES_EPOCH by 1 in the same commit as every rules fix** (anything
that changes how a game plays out: stats, points, tables, scenario rules). AI-only changes don't bump it. Restart the
tuning run (C) after each bump so its ledger isn't learning on stale rules; warm-start it with FROM= as before.

## C. Sharp tuning run (restart now; see priority 2)

Restart from your 300k ledger on the new code. The new code has family and sub-family scenario weights (shared
strength between similar scenarios) and runs about 1.3 times faster; play is otherwise identical.

```
FROM=<your 300k ledger> OPP=mix SHARP922=1 VARIED=1 BUILD=1 LIMITS="500 750 1000 1500 2000" MODES="std bag init adj" SCENS=all MATCHES=random:100 WINW=3 WORKERS=4 \
  node sharpbench.mjs tune 1000 5 sharp-fam.ndjson
OPP=mix SHARP922=1 VARIED=1 BUILD=1 LIMITS="500 750 1000 1500 2000" MODES="std bag init adj" SCENS=all WINW=3 node sharpbench.mjs holdout 20 sharp-fam.ndjson
```

Restart again (FROM its own ledger) after each priority-1 item and each new scenario family, so the changes train too.
Add `SNAP=snaps` only once priority 1 is finished (priority 3).

**Points limits (fixed 16 Dec).** The drawn limit applies only where XR says "agree on a points limit", split as each
scenario says (both sides L; Raiders, Blockade, Ambush, Rearguard L/2 against L; Daemon Blockade L/2 against L-100).
Fixed-force scenarios keep their sizes: Cruiser Clash, The Bait, Parol's Bait, Navigate the Storm, Destroy the Docks,
Macharia's End, Pelucidar, the Gauntlet, Hidden Convoy. The four H4 missions now scale as reviewed above. `LIMDEBUG=1` prints each side's limit and
mustered points. The builder now builds the drawn list at any size (the game's defaultBuild only does so up to 1000).

**Arc combinations (16 Dec, Claude).** Ship rows also give firepower and lances by exact arc set (features.mjs
`ARC_SETS`), so overlapping arcs aren't counted as extra guns; feature version 7, re-export.

**Fleet contents (16 Dec, Claude).** Sharp's fleet features gain totals per 1000 points, ours and the enemy's:
torpedo strength (`tors`), launch-bay strength (`bays`), salvos launchable at once (`salv`, a squadron counting once)
and mines on the table (`mine`); each weight gets a learned slope on each, starting at 0, so play is unchanged until
tuned. The learned evaluation now sees each ship's weapon special rules (features.mjs `TRAITS`, the class table's own
property names; append new ones), mines as pieces of their side, and a sum over each side's pieces beside the mean
and max, so fleet totals reach it. Saved games now record mines and each weapon's special rules: feature version 6,
re-export. Games saved before this lack mines and special rules; keep them out of training where those matter.

**Fleet lists and the code hierarchy (16 Dec, Claude).** The sharp weights now also have an offset per fleet list,
nested under its faction (`name@Lgothic` under `name@imperial`; `!L` for the enemy's list), for factions with more
than one list trained; the tuner centres each faction's lists and moves their mean into the faction offset. The learned
evaluation reads the same hierarchy as context codes (features.mjs `context`, export `ctx.u16`): scenario = family +
sub-family + scenario, each side = faction + list, plus the rule combination; children start at 0 under an L2 pull
(`CODE_L2`). Re-export any arrays (feature version 5). Lists are appended to `LIST_VOCAB`, never inserted.

**Rule sets and turn modes (16 Dec, Claude).** `MODES="std bag init adj"` makes each game draw its turn structure
(Standard, Dice Bag, Initiative, Adjusted Dice Bag; scenarios that force Standard keep it). The AI learns an offset per
mode for every weight (`name%a:bag` etc.), centred like the faction offsets, and saved games record their rule set
(`rec.ruleset`, e.g. `["b:cur","a:bag"]`); alternate-mode games now save one position per round. The rule set is keyed by
independent axes (game.js `rulesKeys`): `b:` base rules (only `cur`, the curated set, today) and `a:` turn structure. A future rule set
(e.g. Remastered) is a new `b:` value with its own RULES_EPOCH entry (learned/rules-epoch.mjs EPOCHS); a future house
rule is a new axis. Combinations need no code: their offsets add. Restart from the current ledger with MODES added:
the mode offsets start at 0. `converge` reports each mode as its own group ("rules a:bag").

**Points limits and the fleet builder (16 Dec).** `LIMITS="500 750 1000 1500 2000"` makes each seed draw its points
limit (scenarios with their own limits keep them); the weights see fleet size through the new `pts`/`epts` features.
`BUILD=1` adds the fleet builder's preferences (`b_car`, `b_esc`, `b_lan`, `b_spd`, `b_rng`, `b_tor`, `b_prow`,
`b_big`, `b_n`) to the tuned weights: the tuned side picks its list by them, a frozen sharp opponent by the frozen
copy's, Normal at random. Each preference gets scenario x role, own-faction, enemy-faction offsets and a points-limit
slope, so the run learns what to build as attacker or defender, per faction and scenario, at each size. They start at
0 (the random builder), so the first restart plays as before. Keep both settings on for data gathering too (priority 3):
the learned evaluation must see every size. `build` (the separate list search) is superseded by this.

**Is the run done?** Every 50 steps run `node sharpbench.mjs converge sharp-fam.ndjson` with the same SCENS, MATCHES
and SHARP922 settings as the run (reads the ledger, plays no games) and paste its last lines under Done. Step sizes shrink by design, so it checks whether the weights still drift
one way (`dir`), how many still move (`moving`) and whether +/- versions still differ beyond noise (`signal`). It also checks each
group on its own: the common weights, each scenario's attacker (`:a`) and defender (`:d`) weights, and each faction
played as and against. One side often settles first; SETTLED needs every group settled, and its `not settled` line names
the stragglers. Keep every scenario in the run until then. When it
prints SETTLED, run `node sharpbench.mjs progress 100 sharp-fam.ndjson 100` (latest weights against those 100 steps
earlier, fresh seeds). If that shows `improving:false` too, the run is done: run the holdout, report, stop tuning.
If it says improving, keep going and check again 50 steps later. Any restart after a rules change starts a new count.

## D. Search settings (bench only)

**Order (thepangaean, 16 Dec): after the fan scenarios.** Getting more scenarios in and right comes before any AI work. Do not start these runs until every fan scenario's rules are built.

The search is now about 2.5 times faster (41s a game). Run the five settings from the 14 Dec list again on the new
code (`SEARCH=8,4,3,0.5` ... `SEARCH=12,4,3,1`, 200 games each, `MATCHES` as before) and paste the five result
lines. Never put the search in a tuning run.

## E. Learned evaluation

Your tfjs-node install failed. Train with the fallback: `BACKEND=wasm` (slower, works anywhere).
```
BACKEND=wasm D=64 L=2 EPOCHS=10 node learned/train.mjs arrays nets/a
node learned/test.mjs arrays nets/a/net.json
```
Hold out one rule combination too (`HOLDRULES=a:init`) in a second export, to check the network generalises to a
rule combination it never trained on (learned/DESIGN.md, Rule sets). Hold out whole scenario families for the test split as well as whole games (`HOLD=` with a family's scenarios), so
we learn whether it generalises to scenarios it hasn't seen. Re-export from the new snaps once C has run on the new
scenarios. Your 20k baselines (linear 0.823 val) are the numbers to beat.

## Z. Lowest priority (thepangaean, 16 Dec): position editor, like a chess engine's board setup

Do this after everything else. Build it in small working pieces; each piece is useful alone.
1. "Play from here": in any battle, a button saves the current position as a named start. Loading it starts a game from exactly that position. Reuse the save format the bench snapshots already use (sharpbench `snapshot`).
   **Built (Claude, 17 Dec):** SAVE HERE (action bar, own move/shoot phase, nothing selected or pending) keeps up to ten named positions in device storage; LOAD POSITION on the battle menu (load, next, delete). pack385/unpack385 save G with its references and every engine thing as its live spawn fields, so all pieces re-spawn. Loaded games set practice385. Not the bench snapshot format: that one is lossy (features only) and cannot be loaded. Banner text and AI STEP for the loaded side still to do.
2. Editor screen (next to the map editor): choose or change the scenario, turn, who moves next and phase; place, move, rotate and remove terrain and celestial phenomena (reuse the map editor's tools); place, move, rotate and remove ships from any list; edit each ship's hits, shields up/down, crits, special order, blast markers, and ordnance in flight.
   **First slice built (Claude, 17 Dec):** EDIT in the action bar (practice, own move/shoot phase): select a ship, then PLACE (click), TURN 45°, HITS −/+, SHIELDS DOWN/UP, CLEAR CRITS, REMOVE; with nothing selected TURN −/+ and DONE. Still to do: change scenario, who moves next and phase; terrain tools; adding ships from a list; setting individual crits, blast markers and ordnance; the overlap check.
3. Engine moves: while playing such a game, the existing AI STEP button shows what the AI would do for your side (VERY HARD's search when that difficulty is set), without making the move until you confirm.
4. No rewards: any game started from an edited or saved position sets practice385, so no trophies, medals, achievements, renown or campaign records. Show "PRACTICE · NO AWARDS" in the banner.
5. Every edited position must pass the same checks a normal set-up does (ship stats from the lists, no overlapping bases), or say why not.

## Phone testing (16 Dec)

Shelved by thepangaean: no phone layout work and no phone tests of any kind, simulated phone frames included (no --glass phone runs, no phone screenshots). Keep the existing phone code; don't remove it. Test on desk only.

Why, and a request to pass to Spawn (thepangaean asks you to send this to the Spawn team through whatever channel you have):
- thepangaean's Samsung Galaxy A56 (Xclipse 540 GPU, Android 17, Chrome 159) shows "Play this on a computer".
- chrome://gpu on that phone: WebGL hardware accelerated and working; WebGPU "Blocklisted - crbug.com/40643150: Limited support / testing currently available on Android". The chip itself supports WebGPU (shader-f16, subgroups, timestamp-query, ...); Chrome blocks it on Xclipse for now.
- Request to Spawn: a WebGL fallback for Android devices where Chrome blocklists WebGPU. This game is a top-down tabletop game and doesn't need WebGPU-only features.
- Workaround for players meanwhile: chrome://flags, "Unsafe WebGPU Support", Enabled, restart Chrome (applies to every site; experimental).
If thepangaean reports the game loads with the workaround, phone layout work resumes.

## Not for you (Claude does these)

Checking your rule fixes and scenario records against the rulebook; the scenario-family input for the learned
network; search stage 2 and its exploration (temperature) for self-play data; wiring the network into the search;
the live-game AI design.

## Done

14 Dec 2026 · Build audit 181 (no commit hash reported here):
- 1.12: fast124 rerun passed 432 simulated contacts. 1.13: renamed local campaign report distinct from honours job; retained old pending save field; 23-list simulated restore and three-list brood checks passed. No changes to trophy authority. 1.10 conflict: keep creator’s alternate 5 vs Standard 10, custom or disabled. Invasion exception unresolved.
- 2: run still active at 141 complete updates; 280k reported. Retain distinct archives. Holdout, fleet adoption and Standard gates unchanged. Review before migrating to changed simulator.
- 3: five sequential settings started separately in search181-N3tN; no result claimed.
- 4 prerequisite: team-order v2 pilot labels matched on 6,932 sampled positions (3,631 distinct pilot labels). Re-export required. Not network parity.

15 Dec · 1.11 08ab1015c8ff (XR 17): nine generic skills award-only, Aspect Warriors retained. 1.10 1a09497edcd2: both Invasion sheets use 10/5 defaults, 600 limit calculations. 1.1–1.9 existing review921/check116 passed staged checks including optional Mark and 80 Blockade distributions, not full faction signoff. 2: 150 updates at 300k. 4: 20k corrected games exported, 79147 positions, 3137 over cap; not model parity.

15 Dec · XR 15: six raid missions × two explicit major flags × three results × two attacker seats: 72 staged checks passed. No new Incoming Orders generator. Both archives separate. Sharp 300k: tuned 15/20, stock 13/20, Normal 13/20. No holdout or adoption yet. First array baseline memory failure: testing position-wise reads, not claiming model parity.
15 Dec · 4: corrected 20,000-game baseline report below (separate-role sample). Streaming row check yielded same rounded metrics. Neural trainer dependency install failed; not trained, not parity. Tuning and search suspended by request. New 304k Hard is an optional pilot, not replacement of Normal. See plan193 for conditional restart.
{
 "positions": {
  "train": 71353,
  "val": 3231,
  "test": 4563
 },
 "const": {
  "val": {
   "rmse": 0.2611,
   "logloss": 0.6966,
   "acc": 0.5
  },
  "test": {
   "rmse": 0.271,
   "logloss": 0.6965,
   "acc": 0.511
  }
 },
 "scen": {
  "train": {
   "rmse": 0.2262,
   "logloss": 0.526,
   "acc": 0.728
  },
  "val": {
   "rmse": 0.2183,
   "logloss": 0.4873,
   "acc": 0.755
  },
  "test": {
   "rmse": 0.2218,
   "logloss": 0.5017,
   "acc": 0.747
  }
 },
 "vp": {
  "train": {
   "rmse": 0.1908,
   "logloss": 0.5903,
   "acc": 0.686
  },
  "val": {
   "rmse": 0.1873,
   "logloss": 0.6049,
   "acc": 0.653
  },
  "test": {
   "rmse": 0.1934,
   "logloss": 0.5796,
   "acc": 0.692
  }
 },
 "linear": {
  "train": {
   "rmse": 0.1628,
   "logloss": 0.3897,
   "acc": 0.828
  },
  "val": {
   "rmse": 0.1623,
   "logloss": 0.3632,
   "acc": 0.823
  },
  "test": {
   "rmse": 0.1608,
   "logloss": 0.3786,
   "acc": 0.837
  }
 }
}

15 Dec 22:38 · Savi · priority 1 review handoff (not Claude signoff)
- F2 courier, H1 Pelucidar, I1/I2 captains and xenos staged. I3 stock torpedo cost checks: Schismatic, Galleon and carrier 20; fitted hulls and escort deployment still under review.
- F3: 1,065 accepted, under-limit and duplicate rejected, 36 reload pairs, both exterminator seats (edge alignment, retained prow, disabled/crippled), Macharia final overcharge. Epoch 18. H2 Gauntlet: 8 capacity presets; Gauntlet qualifies as 30th Hard victory in staged award test. No live receipt. H3 XR14:424-478 is existing Hidden Convoy distinct from tournament Convoy. 2–10 offered; random contacts; 45cm clearance impossible on 80cm depth, not claiming setup parity.
- C: two completed family updates before Gauntlet; resumed from step 451 / 3,738 retained, 52 new on epoch 18. No SNAP. Need 51 ledger rows to compute first 50 differences, 101 for two windows. No progress comparison until SETTLED. Await Claude's priority 1 verification and setup/victory sweep before data, pilot labels and search. Earlier holdouts separate.
- Map checker: 99 sketches, zero missing texts, 47 with unstated distances; not approvals. Existing 16 groups tracked in audit/progress510.md and checklist451. No release.
- H2 followup epoch 19: fixed Ork entry spacing when multiple squadrons use the same edge. Both seats × 3–10 capacity = 16 deployments, all 120 delivered-capacity outcomes checked; two complete simulated battles with reversed attackers. No live award claim. Restarted tuning with no data capture. Gauntlet here is the XR14 p96 variant; fan m14-gauntlet is a separate source, not imported.
- B1 78/139 current shorthand rows linked. I3: yard519 (exempt and ordinary Infidels, Courier, refitted Brig), cargo510, captains511/516 and escort518 passed staged reruns. Awaiting independent verification, not a data start.
- A0 parity milestone, epoch 19: fleet, raid, blockade use charter526 for budget, order, zones and selected hooks. All three SVGs rendered. Same seed prefix parity526, Gothic vs Incursion, heuristic both seats, 10 matched pairs each before/after. Winner, VP per side and turn count identical in 60/60, each score 50%. No fan scenario added. Not a complete generic interpreter.
- 139/139 current shorthand entries have rule pointers, not all printed pages or prices verified. XR07 target variant in local Surprise Attack and Raiders; standby target checked in both seats. Convoy XR07 wording leaves a damaged but uncrippled escape unspecified. No data collection or release.
- 16 staged Raiders/Surprise outcomes, simulated touch Surprise Attack → You Attack → Muster both fleets → Planet Killer → board and entry choice. All passed. 20 additional regression suites including four duel, two crews, siege, roles and stations passed. Not real device or public trophy verification. Epoch 19 tuning from 451 continues without snapshots.
- 72 orbital positions passed clearance tests. Map flags down to 45/99 after two unit conversions verified in source. Haven and #152 retain origin assumptions. No implied player approval.
- 211/211 queue IDs have family codes and one matching source file. 207 have headings; Elaysion Recon has no printed victory rule, Evacuation uses magazine #4, Centris requires a raid choice, fourth is the campaign. 99/99 grid entries parse with a placeholder test objective (not approved). 24 objective/score unit checks. Tutorial still awaits scoring timing and opponent pairing. Keep pilot labels and gate 2b. Five epoch 19 tuning updates verified since restart.
- 23:07 · 32 staged regression scripts completed (regression534); Chance rechecked separately 44/48 per orientation. Four holds explained in chance255; no exemptions. 6 ledger rows after epoch 19 restart (12,000 games). Trial data still off. No live release or inferred approvals. Pilot labels retained. Upgrades have rule/line links; printed pages incomplete. Tutorial questions outstanding.
- A4: m14-gauntlet 30041 → 40002 (three transport ships escaping, distinct from XR capacity); wr-spreading-war-raid-1-convoy 50016 → 40003 (cargo exit double VP). Only these two codes changed, via ANCHOR. All candidate scenarios still unapproved.
- Cadia (XR14:331–333) exact rosters 1010 vs 810 tested in both orientations. Custom ratio check retained. Seven epoch 19 steps recorded; no saved training positions. Review gate remains.
- Epoch 20: Chance and tournament Convoy battlezones; 21: flagship stem 10cm XR14:313. Epoch 19 finished eight updates; continued from 459 without snapshots. No approval or data gate assumed.
- 16 Dec · verified 32 suites in regression534 + zone537 fixed536 cadia540 siege214/215/216 roles251 base295. Cadia simulated full battles with both orientations and printed rosters. Docks siege216 found zero attacking wins; not success evidence. Epoch 21: 35 updates recorded at first check, converge needs 51 rows. No snapshots. No independent signoff.
- 16 Dec · F7 in blueprint notebook. B1 now 139 rows in SHIP_AUDIT, 61 single printed locators, 76 ranges or multiple, 2 line only. Corrected audit classification of Ether Cannon, Lightning Arc, Particle Whip, Hives and Warp Cannons; 13 aggregate discrepancies and 31 unmatched names remain, not necessarily errors. Turn dial/log now use configured cap. XR07:138 Convoy result unresolved on 8–13 HP, no invented outcome.
- 16 Dec · A0 review-only: placement543 tests both facing and exclusion, delayed reinforcements and explicit ties; 24 objective tests and 99 grid parses still pass. No queued scenario activated. multi543: 216 planet balances and 628 simulated placements verified across both seats and ordinary/campaign rolls; does not include a saved garrison. Final Mercury reprint verified against title, front unchanged. 40 current epoch updates, convergence not yet testable. Pilot labels retained.
- 16 Dec · 33 scenario IDs verified, Gauntlet last; 30 distinct wins trigger each staged request, both seats completed, 16 deployments and 120 capacity results. Reran I1/I2/I3, F2/F3, H1/H2 and H3 scripts. Not a Claude sweep or a live receipt. Archived team label v2 sample: 125 records per worker × 4 from sharpRoles1001, 6932 positions, 3631 where pilots differ, zero encoded-label mismatches. Older sharpSnap961 lacks fleet fields; excluded. No new data captured.
- 16 Dec · score273 fixed for all 30-of-33 subsets × 2 difficulties: 10912 passed. Appended Gauntlet to learned/features.mjs so it no longer maps to Iyanden. 31/31 bench IDs in order. Synthetic shape check only (24 positions, fresh L0 and L2 CPU, worst differences 3.66e-10 and 6.47e-10). Neither a trained net nor adoption evidence. No change to game rules or running tuner.
- 16 Dec · C, after f38cc6b: fixed BUILD=1 startup by separating play defaults from bench preferences. 51 updates complete in sharp538 (fixed limit protocol). Warm start sharp548 at 510, 3790 carried and 1264 defaults; five limits + builder enabled, no snapshots. Old convergence:
    {"steps":"459-509","path":0.0288,"net":0.0048,"dir":0.17,"moving":0.004,"signal":0.04}
    groups: 135 · not settled: common, scenario iyanden:a, scenario iyanden:d, scenario clash:a, scenario clash:d, scenario fleet:a, scenario fleet:d, scenario engage:a, scenario engage:d, scenario raid:a, scenario raid:d, scenario daemon131:a, scenario daemon131:d, scenario blockade:a, scenario blockade:d, scenario chance:a, scenario chance:d, scenario assault:a, scenario assault:d, scenario parol132:a, scenario parol132:d, scenario bait:a, scenario bait:d, scenario navigate:a, scenario navigate:d, scenario domination:a, scenario domination:d, scenario storm:a, scenario storm:d, scenario convoy:a …
    still moving most: move#F40:d 3.5%, boom#F50:d 3.0%, wear#F90:d 2.8%, edge#F40:d 2.7%, run#F90:a 2.6%, dfire#F90:a 2.6%, cap#S101:a 2.6%, board#F50:a 2.5%
    NOT SETTLED: keep tuning
- 16 Dec · garrison546 passes 18 paired worlds with 26 distinct spires and serialized loss checks. 22 priority and related regression scripts passed after f38cc6b. Not independent signoff. No release.
- 16 Dec · B1: 139/139 printed page or section references; individual ranges still need narrowing. Stock549: 13 raw discrepancies + 31 unmatched aliases passed priced configuration signatures. A0 contacts, decoys, planet wells and belts tested (env550); review only. 99 grids, 45 flags, no newly approved candidates.
- 16 Dec · sharp551 keeps Clash at its own budget, not the random seed limit. 20 Normal vs Normal control games, Gothic/Incursion Cruiser Clash, 50% ±26.3, VP +1.1 ±4.9. No evidence of a strength improvement. sharp548 initial trial weights carried; keep diagnostics separate. No SNAP.
- 16 Dec · A0 invalid552: reject unsupported special rules, duplicate entry IDs, absent alert dice, malformed objectives. Dead ships cannot score an exit. Tests pass with parts531, placement543, env550, oracle544 and verify532. Blueprint only. sharp551 started from step 515 using final five trial updates, not fresh data. No collection.
- 16 Dec · H4 ready for Claude review, epoch 22. Enabled all four in XR_LIMITS. 80 default builds at 500/750/1000/1500/2000, both orientations; tested platform victory counts, allied cap, Chance uses admissible fallback presets where standard would exceed cap. Normal vs Normal 20 paired-control games (10 pairs) across four-scenario pool scored 50% VP delta 0. Not exhaustive balance, not a live budget picker. Fresh Sharp warm-start from sharp551 into sharp554 without snapshots. 32 staged regression scripts rerun. Need independent review and sweep.
- 16 Dec · C epoch 22 first try aborted before first update on unequal cruiser counts, Crusade vs Banisher Grey Knights. Paired fleet validation added to Sharp bench, preserving Tyranid exclusion. 10 pairs with both orientations of those factions, Normal vs Normal 50%, zero VP margin. Retrying step 519, no SNAP. Previous convergence before BUILD not transferable. Await review.
- 16 Dec · H4 accepted with bdac5c4 top-up. 350 valid combinations rechecked, 314 gained; 80 defaults and Cadia checks passed. Epoch 22 ended after two updates; warm start epoch 23 sharp557. No SNAP or adoption. Docks report 2560 checks passed. No live release.
- 16 Dec · C Chance control after bdac5c4: 40 Normal vs Normal games, Gothic/Incursion in both orientations, 10 pairs per orientation, five sampled budget options, 50.0% ±0.0, VP margin 0.0 ±0.0. Not evidence for Sharp.
- 16 Dec · after fd72589 · J1/J2 player roster checks ready for independent review. XR14:848 and :488, detachment558 and check558. Menu test Armageddon + four fields, one battleship with three supporting ships, single unsupported Emperor rejected, Green Tide 3–10 and Gothic 2–6 tested. Simulated phone Armageddon Tyrant deployed and three Cobras reached Gauntlet review. AI presets unchanged. No campaign reward or human play claim.
- C / 2b · epoch 23 superseded with five rows (51 needed). Sharp558 epoch 25 FROM step 526 carrying 5054 weights, after Claude's sweep. SNAP active. First 125 games per worker: 500, all 31 scenarios, 6295 pilot encodings (3244 with differing pilots) matched. No convergence claim. D independent 5-setting run started. 40 Normal Chance controls on 4 matchup pairs 50%, zero margin, not evidence of strength. Top557 352 legal, 316 gained ships. Chance255 corrected expected Kabal rejection (520 over 1000).
- A0 · trial559: 24 setup/turn/reserve/result rehearsals, not playing a new scenario. Geo559 all 18 illustrated rings inside frame, 211 unique codes. 99 grid source texts found, 45 distance flags. No approvals or publication.
- 16 Dec · E preflight, epoch 25. Convoy family holdout (convoy/hidden/gauntlet): 500 games exported, 1952 positions, 116 held out. The 64-row hard cut lost active ships in 46 of 6295 original positions. Made 64 a soft budget for ships; labels and live counts tested across all 6295, fresh L0/L2 WASM parity on 24 largest training examples through 74 rows, differences below 7e-8. 213 of 1952 selected positions still truncate non-ship rows. Not a trained network. Defector test now separates hired Demiurg from defecting Navy; 392 thresholds passed.
- A3 · #86 example diameter 30cm (XR00 large 26–50), 10 from rim and 30 gravity, clipped to table frame. Corrected an older medium-size example. Existing 152 uses illustrated centre +25/+30 (origin unconfirmed). 91/118/127/150 have no false 25cm ring. No activation.

- A4 · 16 Dec source scoring check [('tv-star-fort-assault', '10057', '50002'), ('tv-bbgm-escalating-engagement', '70201', '10202')]. Standard VP with reinforcing fleets; 200/100 VP per destroyed/crippled enemy fort quadrant. Review only. No addition.
- Epoch 26 after fd72589: ordinary defence purchases retained G.ter0.zone but spire eligibility only consulted G.apZone. Fixed per XR08:187/09:290. Zone563 36 checks across 6 zones × 3 lists × manual/AI, garrison546 and multi543 passed. Warm start sharp563 from sharp558, epoch 25 snapshots excluded. Separate search remains the epoch 25 study. Please verify spire fix independently before adoption.

- 16 Dec A4 BBGM [('tv-bbgm-chance-encounter', '10005', '90002'), ('tv-bbgm-raiders', '50031', '40004')]: subplots completed and real transport capacity destroyed, not ordinary Chance or fixed targets. Existing game IDs unchanged. No approvals.
- 16 Dec 06:50 UTC · C/E epoch 26 two ledger updates, not yet eligible for convergence. 902 collected games / 10,875 positions including 5,480 mixed pilots verified pre-export. Separate 959-record export sample: 19 no positions, 3,707 positions checked, 378 whole-family convoy holdouts, no seed crossed splits. 397 truncated non-ship rows or groups (positions affected); no adoption. Added gate for 20k nonempty games and separate frozen holdout scoring. Epoch 26 independent recheck requested as before.
- D epoch 25 search 8,4,3,0.5: search vs sharp: 200 games, score 67.0% ±5.4, VP margin 134.6 ±31.6 (paired 95% normal intervals). First of five settings. Not an epoch 26 tuning comparison.
- A0/A3 16 Dec · draft-only records #185, #187, #193. through565: 640 six-transport escape states, 128 blockade exit bonuses, 65703 cm grid tests. decoy566: 85184 casualty masks including threshold and fallback; printed visible 7 / real 4. Each draft blocked by named remaining hooks; no approvals. 44/99 maps flagged after recheck. No release.

- 16 Dec A4 review-only moves from family565, rule citations there; active IDs unchanged: inv-conquest 10033→90003, wr-solblade-ahbtospars-folly 10037→60002, wr-solblade-master-node 10041→60003, dd-barrage 10045→60004, wr-cat-and-mouse 10049→80002, wr-down-the-slot 10065→40005, wr-diversions 10081→90004, ws-torpedo-run 10089→30002, dd-ch2-abandon 10106→90102, dd-silent-strike 10116→50102, nem-gunnery-practice 10121→80102, wr-who-goes-there 10126→70102, wr-haven 10156→50103, dd-ch1-m2 10161→30102, dd-ch1-m9 10166→90103, m01-corribra-4 10176→70103, star-6-unravelling 10181→90104, nem-kravertus 10186→90106, m13-murder 10221→50202, m05-cadian-line 10226→30202, dd-ch1-m10 10271→90201, wr-the-corpse 10406→90402, fo34-fate-of-the-abhorrence 10411→90403, dd-ch1-m3 10521→90502, wr-commerce-raiders 50206→40202, wr-fleet-engagement-variant 80011→10002, tp-b3-unexpected-encounter 90109→10102, tp-c2-brace-for-impact 90137→10103. No approvals.
- 16 Dec B1 · 139 upgrade citations: 61 exact single pages, three exact multiples, 75 still with ranges, including ten corrected Ork citations in the 139. See pages565. Campaign: 24 staged restarts, 33 Other grants, 12 simulated acknowledgements, not server receipts. Occupied567 covered all 24 lists; invasion567 finished both forts both seats.
- 16 Dec C/E · DO NOT USE sharp563 data or updates. 18/53 Iyanden records among 1195 games had 0-point opposing fleets. Forced scenario fallback bypassed validation and produced empty Incursion instead of Eldar on 1500/2000. Fixed bench only, unchanged game/epoch. 8 Normal mirror battles each at 500,750,1000,1500,2000: 50%, margin zero, Craftworld present. Added pre/post guards and export rejection. Restart sharp572 from sharp558 step 528 before both faulty updates; keep earlier epoch 25 study separate. Please recheck multi-size forced rosters independently. No evaluation/adoption.
- Dec 16 – 573–575. Discard sharp572 too: broad bench muster preflight found 58 invalid seats excluding the explicit Pelucidar Ork special. Fallback now revalidates BOTH fleets, builds same faction first where possible and respects Order vs Chaos in study Daemon Blockade. All 7,440 sampled seat checks passed on the fixed bench. Nine old Iyanden seed pairs replayed with Normal twice, no missing defenders; two attacking Wolf-Pack draws use Expedition (same faction). Rescue, Escalation, Daemon Blockade each 20 Normal mirror controls at 50%, mean margin zero. No claim about competitive strength. Record draw vs actual deployment, caps and pre-deployment muster for data quality; group by fixture even if both seats sampled. Historical epochs excluded.
- A0/3/4 B1: 28 anchor moves verified against cited spans, 233 unique codes. Checked five previously unverified anchors in XR14; Chance is a flagship/exit objective, flag for classification review before changing training weights. Three additional BBGM review-only records, four setup diagrams (46/53), #189 corrected defender letter. Eight blocked drafts, not approved. Upgrade index regenerated to identical bytes, 75 original page ranges remain. See audit/atlas576.md.
- 16 Dec · XR15:45–49 campaign flag576. 511 subsets checked, 33 legal below 990, maximum 570 as printed. Genuine error: another ship received the commander's rerolls after the flagship was omitted. Corrected attendance, 24 lists reordered / absent / replacement-choice checks and all 24 staged restarts, 33 Other probes. New RULES_EPOCH 27, C from pre-fault step 528 only. No public release. D remains separate (fixed epoch 25). No claim of convergence or trained model.
- 16 Dec 07:09 · Sharp576 from 528 epoch 27, 7440-seat preflight repeated. 25 recordings, 16 scenarios, all 271 pilot encodings verified, including 146 mixed and 40 Iyanden. 32 regression scripts and 16 more staged runs pass. New draft #192 adds 216 assault probes and two diagrams; 9 BBGM drafts blocked. 16 parent groups retained (checklist451), unresolved questions and dependencies in approval577. No new release or scenario approval.
- 16 Dec 07:20 C/E · 267 epoch-27 records, 251 fixture keys, 31 scenarios, 3187 positions. Both pilot labels verified independently against the mixed-opponent schedule including 139 reversed seats. 134 vs Normal, 133 vs frozen Sharp (both Sharp policies share the Sharp label). Future reinforcement totals corrected in feature version 3, re-export required; 1050 positions passed the split check including 108 convoy-family holdouts. Synthetic inserted checkpoint control excluded with all four splits byte identical. WASM and JS on fresh networks agreed within 6.34e-8 for 24 positions. Not a fit or strength result. 20k nonempty gate retained plus independent seat check; zero public changes. Current ordering in audit/order581.md.

- 16 Dec · C/D/E after e0dc29b, 62841f4, 841c518: Sharp576 recorded one complete update → 529. 80 matched Normal controls, score 50%, 0 VP; std/bag/init/adj = 40/12/10/18 games. Mode and next pilot slots checked. Fresh L0/L2 parity passed on 24 positions for each v5 split. QA-only 347 records (267 earlier standard plus 80 controls), 1364 exported positions checked twice including deployed list/faction, both pilots, all axes and family/sub-family. 140 family or 38 initiative positions withheld in separate exports; 184 truncated non-ship positions. Re-export raw for both experiments; no training on this sample. D epoch 25 search 8,4,3,1: search vs sharp: 200 games, score 69.0% ±5.4, VP margin 114.1 ±32.1. Setting three in progress. Not a significant claim or a comparison against the new run.
- A0 review: audit/bbgm583.md restrictions and contact timing probes pass; both candidate missions remain disabled. B2 lessons 01–10 and three Starter battles accessible via LEARN, restricted to practice, not the scenario pool. Practice all 5 battle endpoints run 5 times under automation. Manual touch checks include gates, arcs, batteries, lances, brace and both carrier fleets' deployment. Recheck as reviewer. Persistent roll log covers the dice tray and selected additional checks, not every internal random draw. No release.
- 16 Dec · follow-up C/E. Exclude unfinished pre-list batch sharp582. New sharp591 four-mode study (epoch 27) passed 7,440 seat checks, warm-start step 529, 5,054 retained weights, 1,540 new defaults. First two-game sample too small to cover both sides and opponent types; four-game sample passed all 19 pilot and causal position checks (14 mixed, Bag and Initiative only). No convergence test due yet. D remains on setting three, separate epoch 25.
- B1 · reran source check: 62 exact single pages + 3 exact sets, 74 remaining ranges. Gun-cutters, Imperium 108; both Marine lists on 148/149. Verified against transcriptions, not physical pages. A0 BBGM 1,086 placement, 187,500 transport and 24 rehearsal probes repeated; rules fragments only, no approval.
- 16 Dec · 11 current games, 124 checks across all four modes (39 mixed pilots), no mismatch. This sample includes the earlier four. C/D still running, no complete new window. Secondary584 rerun: all 8 Daemon Blockade setups admitted ships inside 60 cm. Printed 60 vs compact 40 pending, separate from standalone faction policy. Preserve Hidden Convoy hand and entry questions including capacity-10 holds. No scenario enabled or changed.

- 16 Dec (Claude): salvo and attack-craft counts corrected. The sharp AI's `salv`/`esalv` fleet total now counts per torpedo-armed ship (2 for a ship of torpedo strength 7+, which may split its salvo), not once per squadron: combining salvos is optional in XR and a single fighter removes a whole salvo. `bays` counts one per craft. The learned evaluation's wave rows now carry the craft kinds in each wave (fighters, bombers, assault boats, torpedo bombers, other), since a fighter removes a whole torpedo salvo but only one bomber. Feature version 8: re-export any training files.
- 16 Dec C/E after 90127c0. Exclude sharp591 (no completed update, no recorded mine/trait fields). 266 raw games; 265 nonempty, 2,413 pilot/position checks all 31 scenarios. These make 0 usable v8 games: test export skipped 265, one empty. On these recordings 51,920 ship rows preserved battery and lance totals including 33,937 overlapping-arc weapon appearances, not distinct mounts. All 15 synthetic arc masks tested. Mixed craft counts and mines checked from both sides, squadron/7+ split salvo totals passed. Restore from step 529 on new recorder following preflight, no old snapshots. D unchanged.
- C/E 16 Dec · Sharp598 restarted from 529 (5,054 carried + 1,700 defaults), 7,440 preflight seats valid. Controls rerun after v7/v8 mismatch. 80 mirrored Normal games 38/8/18/16 std/bag/init/adj: 50%, 0 VP. 686 positions, 12,042 ship rows, 7,748 overlapping weapon appearances. V9 retains all active ordnance: 404/404 mine appearances vs 396/404 before. Separate convoy and Initiative splits checked 308 positions each, 30/66 held out respectively; 30 positions still drop non-active rows (blast or terrain). Fresh L0/L2 forward parity on 24 positions each within 6.82e-8. Not a fit. No battle rule change. Keep controls out of 20k. No release.

- 16 Dec (Claude): ordnance labelled by launcher and rules (feature version 10). Each salvo, wave and mine snapshot now names the ship(s) that launched it, each craft's resilient save from the game's own `craftSaves` (new in flights.js; interceptLoss uses it, so the data and the dice can't drift), saves already spent, its true flags and its kind. The learned evaluation's ordnance rows carry the launchers' factions, their launching weapons' special rules, the 4+/3+ save counts, flags and salvo/mine kind. Recordings without these fields are skipped on export. Re-export; older ordnance snapshots are not usable.
- 16 Dec (Claude) review of Savi's work since fd72589: J1/J2 detachment menus (check558, detachment558) match XR14 Pelucidar and Gauntlet forces: accepted. Campaign flagship rules (flag576) match XR15:47-49 (absent flagship: no commander re-rolls; destroyed: choose a new flagship after the game): accepted. Tutorial lessons 1-13 checked against XR core (gunnery columns, range shifts, blast markers, lances 4+, torpedoes vs armour ignoring shields, Ld on 2D6, brace 4+ and half guns, VP 100/25/10%, Reload Ordnance for bays): accepted. Opening-points fix (no future arrivals) and the Gauntlet SCENARIOS fix: accepted.
- 16 Dec (Claude) ruling on Daemon Blockade / Blockade Run deployment: SUPERSEDED. thepangaean wants tabletop authenticity, so the table is now 180 x 120 and Blockade uses XR's 60cm. See the 16 Dec table entry below.
- 16 Dec (Claude): your open questions are settled in `audit/claude-rulings.md`: eight general rulings (R1 table scale 2/3 for table geometry only, R2 text vs diagram, R3 measuring to groups, R4 missing result bands, R5 missing values, R6 order of events, R7 player names, R8 block placement) and a ruling for each of the 13 extraction questions and the 16 Dec BBGM notes. Apply them as each family is built; tag each use "Claude ruling R-n". Q10 Macragge stays blocked until its profiles are transcribed. Anything R1-R8 doesn't settle: list it in that family's commit for Claude.
- 16 Dec · compact604 review adapter, not activation. Claude ruling R-1 tags on #185,187,188,193,195. Geometry scaled but not contact radii/spacing. #185 BBGM bonus 50/25 retained, #187 entry 30–50, #193 margin 20, #188 equal budget helper, #195 keeps quarter award after destruction. Existing XR 40 cm retained per ruling. 219 older games, 2,022 pilot checks; isolate older data (206 now skipped, one empty). No promotion.
- 16 Dec · Sharp598 final archived sample: 264 records, one empty. 2,460 pilot checks in 31 missions passed; 892 mine appearances retained. Not for fitting. Sharp603 restarted at 529 after 7440/7440 valid seats, 80 mirrored games 50%, 0 VP margin. 308 split checks passed (66 Initiative holdout). V10 controls: 101388 feature checks; 954 launcher-linked appearances, 404 mines and 70 waves without launcher IDs (investigate before treating as complete; do not assign a fictional source). Search independent. No adoption.

- 16 Dec (Claude) · FULL-SIZE TABLE, RULES_EPOCH 28, learned VERSION 11. The table is now XR's standard 180 x 120 cm (HW 9, HD 6). Every scenario's set-up uses XR's printed distances (Blockade 60cm, Line Breaker 60/15/30, Alien Intervention 30/20, Macharia 20/5/10, Pelucidar 30/20, Bait 60, Navigate the Storm printed rift sizes with 10cm gaps); random terrain rolls per 60cm square (six squares); large planets up to 50cm. Camera: tilt added (Insert/Backslash keys, right-drag up/down, two fingers dragged together) beside the existing pan, zoom and rotate. Old saved games and exports are void (epoch 28, features v11): delete them, re-export, and restart tuning from the current weights.
  Savi tasks from this: (T1) retire scenarios/compact604.mjs and the "Claude ruling R-1" compact projections: booklet drafts now go in at printed size (claude-rulings.md R1 revised); (T2) check academy586.js lesson positions and any text that quotes table sizes still read right on the larger table; (T3) dropped 16 Dec. Details: audit/table180.md.
- T1 · 16 Dec · printed608 replaces compact604. T2 · Academy reframed, Raiders corrected. T3 · already viewed at withdrawal. Low Orbit cleared and tapped. B2 · lessons 1–13 accepted by Claude. F2–3,H1–3,I1–3,J1–2 accepted including detachment fixes. No release.
- A1/A2 · draft 50116 and 90016, ring rolls and artefact helpers. Confirm edge pickup, defence caps beyond listed examples. Not playable. BBGM 11 family tags separate from training.
- A1/2 · 617 Tournament originals 197–201 drafted only; organiser inputs and unresolved details in records.
- A1/2 · 619–620 Source folios and family tags for all queued sheets. Manual clauses remain distinct from automated battles. No approvals.
- A1 · 621–622 Distant Darkness and campaign battle outcomes added to rehearsal. Campaign linkage still open.
- A4 · 623 privateer-s1-wolf-packs 40007, privateer-s2-tau-space-tau-trade 40008, m19-evacuation-sylkell 60005, nem-longest-travel 30003, m16-bairsten-prime 60502, m16-laurentix 60202, m16-belis-corona-battle 60503, dd-ch1-m4 40102, dd-ch1-m6 30502, wr-solblade-do-not-falter 60203, star-1-dark-crescent 30103, star-7-prophecy 30104.
- A0 · 625 Shared manual rehearsal for source sheets, not automatic battles. Pilot labels and five-setting comparison retained for final checks, per creator.
- A1 · 626–627 Review deck and per-side special VP. Remaining manual rulings, unmapped diagrams, campaign links and full automated battles not done. Final checks deferred.
- A1 · 628–629 Source plate links, Corribra transitions, Belis Corona appeals and betrayal. No substitution for absent printed profiles.
- A · 630–632 Elaysion links, Antioc renown, patrol rolls, additional map layouts and action-driven outcomes. Review only. No final checks until remaining automation done.
- A · 633–637 Booklet render, linked records, isolated AI rehearsal using actual fleet combat. Requires explicit setup and adjudication where source clauses lack automation. Not SCENS.
- A · 638–640 Review scenario adapters, Starblade injury carry-over and drift. Pending original inputs and automatic hooks are not cleared by a map or a parent-game result.
- A · 641–642 Original booklet scoring and reserve links; source-only records remain manual where unsupported. No live or training additions.
- A · 643–644 BBGM exit results and reconnaissance reporting, ordered replay dispatcher. Automatic coverage partial; unresolved sheets still require decisions.
- A · 647 Port Maw mining, Execution Hour, Reunion and special score tables. Atlas includes 118 SVG plates.
- 648 · Linked review runs pass resolved actions and fleet state between legs. Manual continuations stop at missing source decisions.
- A · 649–650 Annual overlays, defence and cargo clauses. Missing rules still require source decisions.
- 651–653 · Campaign sequences, Webway Gate and Master Node. No guessed setup used as a rule.
- 654–656 · Deployment maps and muster/entry helpers. Review only; no automatic conversion of smaller tables.
- 657–658 · Printed deployment studies and timed arrivals. Schematics stay distinct from legal play areas.
- A · 645–646 Kotol, item ownership and additional VP clauses. Review batch ends here; still manual where marked, not 211 autonomous games.
- 659–660 · Source/role picker, campaign adapters and 203 atlas drawings. Not live. Fan battle automation partial; printed profiles and missing outcomes not guessed.
- 659–663 · Campaign and parent adapters, 203 map drawings including alternatives, custom board dimensions and linked scenario selector filters. Only 31 original battles in selector. Unresolved original clauses require manual intervention, not cleared for release.
- 664 · Refresh stale title boxes when the HUD rebuilds.
- 665–668 · Campaign handoff, facts and objective/condition filters. Drafts separate from original selector.
- A · 669–670 Automatic observation adapter, edge choices and alternative boards. Manual review required for source gaps, forces, table choices and unaudited mechanics. No release.
- 671–672 · Linked source overlays and campaign-sector claims. Parent references only where no independent battle is printed.
- 673 · Parent plates and review dispatch. Remaining decisions: manual clauses, non-rectangular starts and missing printed outcomes. Not certified or playable additions.

- 16 Dec (Claude) · VERY HARD difficulty (was EXPERT): press HARD a second time. HARD's tuned mind plus the move search on each squadron (about 0.75 s per squadron on this machine, up to 1.7 s; the page keeps drawing between rollouts). Not in Destroy the Docks or Hidden Contacts. Bench: HARD's weights beat Normal 55.4% / +101 VP over 240 games on the new table (default sharp weights: 51.7% / +55). Played live once to turn 2 with no errors. No task for you.
- 674–676 · Review only: irregular stem placement, diagonal rehearsal by explicit choice, branching Gork’s Pay and Pirates campaign controls. Inferred Mission III requires confirmation. No added playable missions.
- 677 · Corrected Rath survival side, Tau entry marker, actual exit tracking and Corribra parent results. Keep draft-only until the creator overrides the no-guessed-scenarios instruction.
- 678–679 · Owner approved build tests. 211 entries in picker, partial automation; scenario-specific objectives, roster restrictions, campaign logic and source matching remain incomplete. No fan training or publication.
- A0 · 680 Build-only scoring: fleet margins, carriers, flagship, exits and survival. Role proxies, missing forces and special rules remain.
- A0 · 681 AI edge routes for eight test scenarios.
- 682 · Keep fan muster separate from campaign enlistment and service records.
- A0 · 683 Nine test convoy setups, cargo outcomes and AI routing. Conventional ships, illustrative entry zones, no hidden contacts.
- 684 · Mark convoy exits with a delivered transport counter.
- 685 · 187/40 hidden roster contacts, rolled short edge, voluntary and forced reveals, Wolf Pack bonus re-rolls. Standard turns. 30 corrected raider zones. Random hands, delayed entry, exact rosters still open.
- 687 · BBGM Convoy: D3+3 rolls, stock fallback, ordnance markers, reserves and warp loss. Fleet-list payload checks open.
- 688 · Hide raider dice and roster during concealed deployment.
- 689 · BBGM contacts: stock list ordnance, reserve detection and reveal messages. Optional refits open.
- 690 · Wolf Packs: escort restrictions, sealed cargoes, second turn entry, cargo-only victory. Optional transports and Privateer damage remain.

- 691 · Privateer escort endurance + Wolf Packs optional XR test fits. Armada prices unverified.

- 692 · Privateer II escort test defaults, defender-first placement, long-edge contacts, right exit, last defender ends.

- 693 · Privateer lone escort penalty, free commander selection.

- 694 · Done: Tau Space Tau defaults and selectable sun edge. Mirrored entry, ambush, AI goal and exit.

- 696 · Privateer damage control forecast; separate bonus pool; spent re-rolls no longer marked lost.

- 697 · Gauntlet fixed board fleets, terrain, turn-one entry. Heavy swaps and Running Battles open.

- 698 · Gauntlet running board and turn-ten scoring. Heavy swaps pending.

- 699 · Done in build: Gauntlet heavy swaps, both modes. Warp Storm profile unverified.

- 700 · Warp Rift Raid I · preset fleets, delayed corner entry, cargo VP. Substitutions open.

- 701 · Done: Raid I Ork escort substitutions. Printed counts, Brutes excluded.

- 702 · To find the Light · preset forces, centre headings, edge ambush, relief cruiser and two escapes.

- 703 · Light and Darkness preset, Murinsk, 45 cm order and hostage finish. Terrain and Phase II profile pending.

- 704 · 703 terrain done · six Outer Reaches sectors. Phase II remains stock until profile found.

16 Dec · 705 Stolen Goods p21 build test. Fixed 180×120 clear inner biosphere, XR proxies (Galleon + turret, Swords, Cutter, Brig, armed freighters), city 130. Secret uniform draw. First valid Castellan boarding searches before fight. Lost goods draw; top escape wins immediately. Printed profiles and map omissions unresolved.

- 706 · Stolen Goods: Castellan pursuit and target selection done. Contact declaration and correct search passed in isolation. Retain full game follow-up.

- 707 · Stolen Goods boarding follow-up done: desktop battle saw two declarations on Cargo 1. First 16 paired AI seeds searched six holds in four battles on either version, no recovered goods. No improvement claimed.

- 708 · Coordinated boarding assignments implemented. Rejected experimental braking, screening and shielded sprint variants. No new fleet or scenario advantages.

- 709 · Lost Tale shuttle pursuit, belt and jinx wired for build testing.
- 710–711 · Creator ordnance targeting ruling and Merchant pursuit. See audit/savi-guesses.md.
- 712 · Sharp608 ten updates retained; pilot label checks passed. Fixed cap for Gothic controls only; varied training still samples sizes.
- C · Five-setting offline search sweep complete (16 Dec; 200 games each vs Sharp). Score / VP: 8,4,3,0.5 67% ±5.4 / +134.6; 8,4,3,1 69% ±5.4 / +114.1; 8,4,3,2 59.5% ±5.3 / +58.9; 8,8,3,1 67% ±6.1 / +140.5; 12,4,3,1 65% ±5.5 / +117.4. Best observed score not a clear winner; highest VP costs twice the rollouts. Older run, not current full-table validation. No live changes.
- 713 · Garit’s Escape build rules and pursuit. Very Hard uses 8,4,3,1 for the build.
- 714 · Mission Nine boarding and overload test rules.
- 715 · Awakening and Mission Seven: fixed Tau and Necron encounters.
- 716 · When it all Comes Back: parallel courses, preset damage and ordnance, survival objective.
- 717 · Spirit Within, Spirit Without: station, asteroid quarters, leadership and victory.
- 718 · Fixed hidden side controls in the three 1-series fixed fleet battles; named five role pairs, marked heading anchors and kept departure feedback.
- 719 · Spirit Within: manual Ork pair placement before heading, range and clearance checked.
- 720 · Into the Claw · build-only waystation battle and graded evacuation draws. RESOLVED by Claude: 9/18 even draw, count all non-destroyed Tyranids. Briefing updated.
- 721 · Mission Six · test dockyard pursuit. Interpretations under 721 in review notes.

- 722 · Mission Six manual formation, leadership priority and swarm bracing built. 60 same-seed automated games before → after: all five escaped 0 → 1, four escaped 2 → 6. Still very hard. No approval.

- 723 · Mission Six spread experiment finished. Circle-front z spacing 4.8 / 6.7 / 7.9 / 8.8 / 9.6 cm, 80 automated seeds each: 4/0/1/1/1 escapes of all five. Fresh 160 seeds each: existing wedge 4 wins, tight front 4.8 cm 2 wins, 3.6 cm 1 win. No convincing improvement; keep wedge. No balance approval.

- 723 · Mission Six order trial on the 160 comparison seeds: rear first 7/160 vs leadership first 4/160, 88 vs 79 zero escapes. Tactical preference for saving all five, not proof of improvement.

- 724 · Supply and Demand build-only setup, command penalty, medical boarding and escape. Source review pending.
725 · Mission Eight fixed fleets and formation matrix in build; proxies pending review.
726 · Fixed-fleet and series tags, contextual counts and scenario-code search.
727 · Voidis Fleet Engagement formation choice, division zones and terrain phase in build. Shading open.
728 · WR32 deployment and initiative partial; stealth, craft, heading and spacing remain.
729 · Named fixed fleets at muster; WR32 player picket heading after placement.
731 · No Way Out build-room setup and packet objective; concealment review remains.
732 · WR32 picket strike craft deployment added; stealth, role order and batch review remain.
733 · WR32 roles before plans, stealth contacts and sensor checks. Supersedes #728 implementation; Claude verification remains.
734 · WR32 surprise now suppresses holo saves/shifts, boarding turret bonus, massed turret contributions, and station battery fire. Sensor edge cases remain for review.
735 · WR32 Guard Down spacing shared by human and automated placement.
736 · WR32 convoy connected chain check and placement feedback.
737 · WR32 briefing and verdict show strict 10% margin, current 1000pt setup. Existing scoring retained.
738 · WR32 scans use eligible local/shared/wing/fleet pool. Surprise restricted to local pool; crew pass and retry available, no stacking.
739 · WR32 optional decoy count instead of mandatory maximum. Forced reveal now announces mimic auto-pass.
740 · WR32 replaces final-only wings with choice on any own deployment. AI still takes last. Off-table carriers use normal capacity for this window only.
741 · WR32 choose any remaining numbered ship, squadron or decoy per placement. Numbers stay bound to the private roster.
742 · WR32 escort reveal formation choice added. Compact remains default for automated fleets.
743 · WR32 crowded contact placement and retry; blocked timing provisional.
744 · B2 Supply Run and A1 Manna: full-game-turn gravity bonus, A1 deployment distance. Tournament secondaries, setup rolls, 1500 option and clock still open.
745 · A1 high attack total chooses edge, low places first; B2 high total chooses order. Existing separate first turn choice retained.
746 · Built six HARD objective hooks: B2/A1, No Way Out, Mission Nine, Supply and Demand, Stolen Goods. Other backfill and tournament rules still open.
747 · Built 1250/1500 points selector and separate 1500 rosters in both orbit missions.
748 · Manna alternate terrain built. Count and piece rules provisional.
749 · Supply Run two-hour active clock and full-turn cutoff built.
750 · Six secondary objectives built for orbit missions, grades only. BP, rare cases and source review open.
751 · A1/B2 BP, clear-table and jump bonuses built. Pack fleet restrictions and clock options still open.
752 · Both sides require a cruiser or battleship in Manna and Supply Run. Profile equivalence review open.
753 · Manna clock choice built. Vault roll exists at muster; broader Discipline / Mechanicus interpretation still open.

## Z. Lowest priority: switchable rule sets (thepangaean, 16 Dec)

Do this last, after everything else on the list, the position editor included.

The game today plays thepangaean's **curated** rules (rule key `b:cur`): XR for most factions, corrected where
thepangaean's booklet (cpsdonnelly/BFG) fixes XR's mistakes, and MMS for the Eldar. Players disagree on which source is
best, so the game should later let a battle be set to another rule set:
- **Remastered ("official")**: Simon Saier's Remastered Rulebook v1.10 and Remastered Fleets WIP v0.36, the 2007 rules
  plus the 2010 Compendium/FAQ. Its own ship prices, fleet lists, faction special rules (e.g. Eldar movement and
  holofields, Ork fighta-bommas, Necron reactive hulls, Tyranid synaptic control) and core-rule differences.
- **Pure XR**, without the booklet's corrections.
- Later perhaps a per-faction choice (for example MMS or Remastered Eldar inside an otherwise XR game).

How, when the time comes:
1. Each rule set is a new `b:` value (`b:rem`, `b:xr`), with its own entry in learned/rules-epoch.mjs EPOCHS, so a fix
   to one set voids only that set's saved games. `rulesKeys` and RULE_AXES already take new values with no renumbering.
2. Keep each set's data apart (points, profiles, lists, special rules) and pick it from `G.ruleBase` at setup; never
   edit the curated values in place. A per-faction choice would be a further axis per faction, e.g. `e:mms`.
3. The menu gets a rule-set picker next to the turn-mode picker; the default stays `cur`.
4. Ask thepangaean for the two Remastered PDFs (or their text) when starting: they are not stored in the repos, since
   cpsdonnelly/test is public. Do not work from memory of these books.
5. Tuning and the learned evaluation pick the new set up through its `b:` key; it needs its own share of training games.
754 · Road to Hell A2 pack setup, central control, secondary grades and Hard objective built. See guesses; source review and batch checks open.
755 · A3 stratagems, reserves, secondary grades and pack scoring built for review. Diagonal map unresolved. Pilot labels and batch checks retained.
756 · Review 1 corrections and labels saved across five records. Creator Ly’tan ruling retained. Full jinx damage-source audit and Phase II still open.
757 · Claude amended review 1: corrected final marker columns and jinx source, Claw draw reason. Review 2 triage: #1 picket already gated on Picket + bays; #4 light702 already two Defenders and reserve Protector, turnStart rescue702 turn 2; #5 canLeave50 already bars Mission Six; #6 Scythes/Shrouds and shock present; #8 end731 counts linked edge escapes. Do not double-add. Still verify deployment/edge paths, wing and leadership, record labels; next #7/9–13 incl heavy transport cap, then #14–16 reconcile pack page 2 vs extracts before changing clocks or hull requirements. Review 2 remaining open items, pilot labels and end-of-batch checks retained.
758 · Review 2 #7 opposing Lar’shi per forces record; exact profile open. #9 entry, human Onslaught placement and Ork penalty present. #10 optional bonus built, convoy leadership present. Three records labelled. Keep incomplete objective ruling open. Next Gauntlet, Convoy 45, Privateer, pack reconciliation, pilot labels and batch checks per queue.

**CLAUDE — creator handoff 16 Dec 21:51 · Supply and Demand #724/#758.** I’m confused about Sheva’s bonus: “can increase” doesn’t tell me when the modifier qualifies. I added a choice before each roll, not established by the source. Please check the commander rule and fix supplies724/supplyNeed758, AI expectation and labels later per thepangaean. Leaving it to you, not treating my choice as approved.
759 · Gauntlet fixed start/exit mirror and boundary entry saved. Variable fleets, full movement and scoring review still open. Claude owns Sheva’s follow-up. Next Convoy 45, Privateer and pack per 757.
760 · Convoy 45 fallback already decreases; labels saved. Both Privateers restore movement after drift. Heavy hull limit and pack reconciliation, pilots and batch checks retained.
761 · Wolf Packs heavy cap and 60 minimum already enforced by manifest690; defender now sees slots and shortfall. Appendix II fees still open. Pack reconciliation, pilot labels and batch checks retained.
762 · Claude: review 2 #14–16 see audit/savi-guesses.md 762 for direct pack p.2 evidence missing in extracts. Retained time limits and fleet requirement, clarified source on A1–3 clock. Pilot labels, other open rulings and batch checks retained.
763 (Claude) · Sheva’s follow-up done: PDD fleet list gives Kor’vre Sheva’s +1 in a boarding action, so supplyNeed758 is 3+ whenever his ship makes the attempt, 4+ otherwise; the per-roll choice is gone. Record 70101 relabelled. RULES_EPOCH 30 also covers the 20mm craft contact change (503ec488).
763 · A3 reserve queue corrected. Blocked retry and diagonal diagram remain open; pilot labels and batch checks retained.
764 · A3 optional mirrored corner zones for review, not approval. Pilot labels and final checks retained.
765 · A3 special capital double payout corrected. Escort interpretation remains open; pilots and batch checks retained.
766 · A3 redemption duplicate settlement and wreck credit corrected. Simultaneous attribution review, pilot labels and batch checks retained.
767 · A3 salvage aligned with wipeout and clearance. Timed end review remains open, pilot labels and batch checks retained.
768 · Live tournament secondary reads Pending instead of Failed across A1–3 and B2. Final report unchanged. Pilot labels and batch checks retained.
769 · Road to Hell friendly:enemy qualifying unit counts in live Protect the Planet label. Scoring unchanged; one nearby escort representing a surviving half-strength squadron remains 754 provisional. Pilot labels and batch checks retained.
770 · A3 and B2 Pyrrhic Avoidance: show intact capital count and minimum alongside live grade, same eligibility as verdict. Pilot labels and end-of-batch checks retained.
771 · Manna Kingdom of the Blind: live enemy escort count and partial cutoff use existing less-than-half scoring. Pilot labels and batch checks retained.
772 · A4 build pass saved, checks deferred by creator to end of batch. Next A5 salvage and A6, keep pilots and earlier work queued. 772 · A4 PDF p7. Provisional pack clock without printed turn cap, standard rift size, random continuous direction, squadron stops together on first base reaching edge, common facing by 15° steps. No landing collision resolution yet. Break the Line uses opposite long edge, all non-BB capitals count as cruisers, escaping escorts count as removed for screen. Lost rift ship uses final loss. Review AI, collisions, AA and time expiry later.
773 · Creator 22:33: no piecemeal checks. Once at batch close use node audit/batch773.mjs for syntax, mirror, Sharp comparison, fan sweep, side rates and flagged Hard repeats. Script saved, NOT run. Extend this runner for subsequent regression cases, not separate checks. A5/A6 and pilot labels retained.
774 · A5 build pass: token placement, reveal, movement, boarding spoils, drops, AI and scoring. Review items in guesses. A6 next; pilot labels retained. Batch only.
775 · A6 gravity, marked edge, half cost and secondaries, provisional. B1 next. Keep pilot labels; consolidated batch only.
776 · B1 build pass: nomination, solo first placement, withdrawal, bonus, three secondaries. Review in guesses. B3 next; pilot labels retained; batch deferred.
777 · B3 build pass: detachment assignment, random sectors, reserves and objectives. B4 next; pilot labels retained. Checks at batch close.
778 · B4 build pass, neutral Warspheres, 200 VP and three secondaries. B5 next. Pilot labels retained, all play checks deferred to batch.
779 · B5 build pass. Capture, patrols, terrain, broadsides, pirate BP. B6 next; pilot labels retained. Checks deferred to batch, include neutral team, boarding release and platform damage.
779 review tracking · audit/savi-guesses.md is the master provisional ledger. B5 details 779.1–13 open. Log every provisional call with scenario, printed anchor, build choice, open question and later source/verdict; keep superseded entries. Carry older unresolved entries forward, no inferred approval. Consolidated checks only after work list.
780 · B6 built after batch snapshot; not covered. 779 provisional ledger retained. Batch requested now, restarted on corrected startup snapshot, syntax via Bun parser. Pilot labels retained.

781 · Exclude worker warmups from GAMEDUMP. Full consolidated restart includes B6; earlier partial runs superseded.

901 · First frozen balance report and separate replacements complete; 17 same-side flags. Corrected final898 passed including command, pricing, docks and pilot labels. Other snapshot pending.
902 · Hard approach hooks and practice fire line. Outstanding: mission/source review, flags, faction behaviour, search/learned, real-device/account delivery, editor validation, rulesets last. Pilot labels retained.
903 · Combined editor/fire preview, fleet costs, recovery and six objective smoke runs passed. Frozen initiative 75/160 predictions; no promotion. Boarding invocation corrected for next aggregate.
904 · Cat and Mouse deployment, map, initiative and pursuit draft; provisional list and pack limits. Editor reset and validation extended.
905 · XR family comparison done, ten variants differ from their base. Combined904 passed; Cat and Mouse stays flagged. See record903 for test limits.
906 · Corrected Rose crosswalk; remaining nine chassis differences consistent with XR templates/refits. Profile check complete within comparable fields; purchase rulings and behaviour remain distinct.
907 · Separate paired search and matched control study launched. Old pilot labels kept.
908 · Diversions first mission pass, provisional and unapproved. See 908 for gaps.
909 · Corrected hazard origin; eight simulated Diversions games completed, including one Crowe victory fixture. Fixed forces in build; source review, AI, and template handling still provisional. Search907, remaining frozen report, pilot labels, faction behaviours, account tests and last-priority rulesets retained.
910 · Diversions hazard appearance and team labels. No change to rules. Pilot labels and 907 pending comparison kept.
911 · Editor rejects invalid additions and allows immediate retry. Search and second balance report pending; no change to pilot labels.
912 · Diversions owner chooses template sizes and two distinct relocations. Review outstanding, 907 running, 911 placement retry passed.
913 · Phone picker clearance. All prior queue items maintained, including 907 results and pilot labels.
914 · Rejected placements checked before leadership and tags. Queue in audit/queue914.md, pending reports separate.
915 · Alternate damage, exactly three ☒ and award/recovery simulation aggregate passed. Account delivery requires a connected player.
916 · Position limit, delete, next, restore, practice and unit identity passed in simulated storage. Award batch passed, live account unverified. Pilot labels retained.
917 · Diversions inspection conceals enemy choices before use. Pilot labels remain separate. See queue914 for priorities.
919 · Wolf-Pack starter +10 via one escort change. Exact roster and reload checks together. Prior queue914, pilot labels and frozen studies preserved.
919 verified · 24/24 starter costs 1000; 22 combined groups passed. Live device and account proof remains open. No promotion, approval or publication.
920 · Spreading War exit payout callout. Checkpoints 914–919 and pilot labels retained. No release.
921 · Spreading War caps, deployment, readiness and Hard draft. All four Lunar course exits verified 360 each before change. Keep pilot labels and queue914.
922 · Airfield and transport draft; review 922 and open items retained, labels kept.
923 · Spreading War capture draft; fighter choice and paid carrier fits pending. Frozen 815 first setting search 54.5 ±5 pp vs Sharp on 200, not current validation. Pilot labels preserved.
924 · Spreading War role + base bay validation. Keep ledger 923/924, all 914 priorities, pilot labels, no adoption or release.
925 · Navy boat charge and 924 roles. Old search 815 first setting 54.5%; other settings, 907 and second frozen report independent. Pricing and docks rerun passed; balance flag remains. Editor/recovery regression passed. Pilot labels and queue914 preserved.
926 · DONE frozen 808 report 681 entries + 13 failures identical to 781 failures. All separately rematched, 17 same-seat flags in each, not independent. Search907 original timed out, dispatch-only recovery under way. Original pilot labels retained. No promotion.
927 · Assault choice and editor marker validation. Combined faction, award, docks and campaign suites underway. Retain queue914 incl. connected-player checks, upgrade price ruling, mission review and rulesets last.
928–929 · DONE 42 combined passes including corrected docks399. 17 flagged mirrors examined (concentration929), Tears and Docks isolated in trace928. Physical and account proof still awaiting connection. No promotion.
930 · Rising Shadow fleet end; Tears and Tau objective counts; practice launch point preview. See mistakes196 re frozen 808 attribution. Skill pricing decision needed, Remastered source files needed later; live recovery and awards require players. All 2953 pilot labels kept.
931 · Exact editor size grammar. Crew purchase ruling, external reviews, connected devices, rules sources remain pending. Pilot labels preserved.
931 checks DONE 21 suites. Correct career wording: 565 enlists the commander explicitly, handles pending cases, and waits where required; 249 failed at synchronous start, no proof of a missing briefing in play. 24 restarted in staged session 5. 930 Normal 1/9/2, Sharp 0/7/5. Flags stay open. Learned predictions separate in predictions931, no promotion.
932 · Empty map dispositions recorded (maps932), no unsupported tabletop geometry. Second frozen reconciliation done. Separate search recovery pending. Current crew skill prices await creator decision. No live player or trophy delivery evidence.
933 · DONE consolidated 13/13 including faction rank thresholds and career565. Not delivery evidence; old 249 remains failed. Docks and Tears diagnostics done without changing win conditions. Unapproved source items remain in review851 and guesses. No publication or policy adoption.
934 · DONE confirmed AI course in isolated practice: endpoint matched, moved flag set, prompt cleared. Extended 14-group pass incl. faction thresholds, alternate damage and recovery. No live verification. Queue914 and all pilot labels retained.
935 · Fitted capacity and Imperial assault access draft; open reviews 851, skills, live tests, search recovery, switchable sources last. Keep pilot labels.
935 verified · confirm933-QfVM 14/14 offline suites, incl. fitted deck transformations and Emperor assault access restricted to this scenario without ab85. Printed specialist interactions still need review. Docks and Tears flags stay open, 907 timed out and recovery started, 815 separate. Pending physical multiplayer and award checks, crew skill ruling, independent review, rulesets last.
936 · Credit existing assault upgrade in WR29. Retain 932 queue and pilot labels. No roster rewrite, release or promotion.
936 verified · 14/14 simulated groups. Saved Emperor price same with and without ab85 in Spreading War, normal +5 outside. No roster mutation. See 914 queue, 932 map and 851 handoff. Historical runs unpooled.
937 · DONE 27 offline suite executions (ordo937-rGIz + confirm933-cU85); not a blanket pass for all upgrades. Review851 Crowe interaction remains open. Preserve labels and separate search data. Both frozen reports reconciled, 17 shared flags remain warnings. 932 map dispositions, pending Claude review and physical-device checks retained. No release.
938 · Spreading War and Diversions AI draft. Pending actual review, skills, connected devices, search recovery and Remastered files last. Pilot labels retained.

938 · 14 suites passed. Two Hard fixtures each plus mirrors, smoke only. fan90004: {'SEAT1 WINS': 2}; fan60211: {'SEAT0 WINS': 1, 'SEAT1 WINS': 1}. Simulated phone selected HARD. No live award claim. Second frozen report reconciled; no pooling, retain all 2953 pilot labels. Search recovery pending. Skills, review851 and rules sources open. No release.

939 · 37 combined offline suites passed. Practice cancel and commit matched the Lunar’s 20 cm broadside and Dictator’s four-bomber launch at 50 cm, target and heading endpoint. Historical 17 include Docks; Tears is separate.
941–943 · Expanded 939 passed 40 groups including replay boxes, low orbit edge rejection, fire and launch. Four source/deployment comparisons maps941 awaiting reviewer. Rules940 first pass: boarding162 matched a local elite, causal580 lacked directory, chaos220 timed out, boarding795 requires invocation, pilot579 historical sample not 815. Corrected rerun clean943. Search942 excludes quick942: first no-warm control differs from 907. Retain pilots. Decisions and open queue914 unchanged.

944 · Hard Cruiser Clash experiment: preserve the nearest outstanding capital prizes from deliberate volleys, torpedo selection and strike launches. Try direct contact paths. AI only, no objective change.

945 · No Way Out: AI Tau avoid voluntary withdrawal because only an actual escape or eliminating the Imperials satisfies the mission. Keep manual and forced tests. Both 944 Empire boarders still lost; measure prizes separately.
946 · All 17 historical flags plus Tears traced; diagnostics in flags946. 944/945 pilots remain flagged. Claude review 4 received. Pilot and search separation, editor verified paths and external dependencies in queue944. No release.
948 · 14 groups passed incl. 44 musters, 10 Cat and Mouse turn 11 checks, Ork clan and Tesla behaviour. 815 epoch 33 causal labels passed. 17 warnings + separate Tears diagnostic done. Docks 2/90; seven structures, not reserve quota, main bottleneck. No blanket rules compliance claim. 907 stopped 7/20, 949 separate limited controls. No approval or promotion.

950 · Dark Crescent briefing matches review 3: Arina and surviving Eternity escape. 940 single escape no longer an unexplained result. No scoring change.
951 · See handoff951. 949 diagnostics complete, 949 holdouts replicate 931. Keep unapproved missions and model candidates isolated. Review four received, original questions carried.
952 · Checked all 42 previous upgrade-reference gaps; 27 consolidated suites passed. See coverage945 and handoff951 for scope, pending decisions and live checks. 17 historical warnings investigated, plus Tears separately. Frozen search recovery ended incomplete, separate Fleet Battle only 949. Editor movement, fire, launch and placement cases passed. Retain all pilot labels. No release.
953–954 · Hard Docks tactics and annual Eldar convoy draft. Carry handoff951 plus all prior unresolved tasks, including pilot labels, forward. Keep 17 investigated flags and separate Tears distinct from fixes. No inferred approvals.
953/954 · Done: Docks Hard objective experiment, annual Eldar transport draft and mirrored simulation. Results record903. Keep both flagged, all prior source/review and live verification tasks, search/learned separation and pilot labels, switchable rulesets last.
955 · Low orbit DONE uses placement overlap check. 29 consolidated suites passed including Annual heading checks, standard Eldar profile control, practice, factions and simulated recovery. Handoff951 and outstanding review851 decisions retained. Broader search settings after fan rules per D, learned retraining after new approved snapshots. 815 preserved.
956 · Hard materialised quarry logic, 28 combined groups passed. Tears still flagged. Keep 815 labels, search and learned tasks deferred per sections C–E. No player in room for actual delivery or disconnects.
957 · Evacuation and Guidus deployment, solo Ld and escape/end conditions done in draft. Missing D10 events, variant and historical manifests, attack rolls. 27 combined groups passed; simulated only. 815 intact, handoff951 retained, no release.
958–959 · Practice flight targets bounded; recovery fixture updated. Unknown Weapons fixed draft and victory path. 25 corrected groups + mirrored Normal smoke passed. 815 retained. No promotion.
960 · 815 split isolation done incl. both initiative exports. No overlap detected. Carry mission rules, provisional calls and actual-device checks; no new tuning or adoption. See handoff951 and record903.
961/963 · Death or Glory force draft and Breakthrough bonus/initiative done. See record903. 815 remains frozen; 200 games. No release.
964/965 · Breakthrough role choice and convoy, Titan Clash draft, corrected reserves check. Revisit attacker terrain and optional flagship interpretation with reviewer. Simulated only. See remaining966.
967 · Crossfire draft. 25 ships, ten ECF and damaged Kill Kroozer verified on simulated phone. See remaining966. No release.
967b · Exit marker, roll test, 48-suite combined run done. See remaining966. Pilot tasks and live cases retained.
968–970 · Quick Play full simulated duel, editor base and commit sweep, 211 deployment rectangle checks, actual Gauntlet budgets passed. Eight map dependencies remain. Carry remaining966 incl private trials, source and pilot tasks.
971 · Kill the Hive core private draft, rule review and shared Solblade series exceptions outstanding. Batch971 passed. Keep remaining966 incl all 815 labels, 17 + Tears flags, live sessions and source decisions. No release.
972–973 · Editor removal releases targets, checked phone Solblade turn banner. Review 5 received, distinct from approvals. Antioc 70501 and Elaysion 70506 draft linked with terrestrial projection excluded. Keep remaining966, roster and flight exceptions under review, live sessions pending players; all pilot work retained.
974–975 done: review 5 regression, Antioc withdrawal scoring and 24 offline cases. Keep remaining966 and review851. No physical device evidence, promotion or release.
976 · Done: base-manifest evacuation D10 and skip planet in random terrain. Keep attack rolls, variant manifest, P-481, weather under review. 976 evidence in record903; carry remaining966 incl live tests, labels and broader trials, faction/mission audit, editor and switchable rulesets last. Nothing released.
977–978 done: editor 768 round trips across non-fort hull/side/list, 38 regression groups. Still no live clients. Keep remaining966 and crew/Remastered decisions.
979 · Terrain connected and combined rerun passed. Carry remaining966, 815 and review851.
980 done · Magazine 4 D3+3 rolls, caps, craft. Retain remaining966 except 980 attacker table now drafted. Open balance warning 5/6. See record903. No release.
981 done · air-only maximum roll, both seats. Carry remaining966 and review851. No awards or account changes. Pilot labels untouched, model and ruleset tasks retained, live verification pending players.
982 · Antioc selected scout readout. 977 placement and restore sweep completed for all 768 editable cases. See remaining966 for held dependencies; continued scenario review required before broader policy adoption. Nothing published.
983 done · six Thunderhawks and spore returns in provisional Kill the Hive. Remaining966 retained incl broader controlled comparisons, labels, live recovery, skills ruling, sources last.
984 done: silent running on the Kill the Hive draft. Still flagged. Carry remaining966, 815 pilot labels, reviewer questions, physical device cases, fleet/editor gaps and rulesets last.
985 done · pending damage squadron round-trips. Review six received, original labels and other open tasks remain. Review 6 is not approval.
988 done · conditional Bakka patrol preset and both seats at large budgets. 987 replaces fixed Hive limit. See remaining966; no release, classification or training change.
989 done · Bakka affordability and editor hull checks. Keep remaining966 incl pilot labels, source dependencies and connected sessions. 101 rules epoch. No release.
990 done · 24 simulated private paired recovery permutations and 33 combined checks. Actual players required for network drop, award receipt, phone performance. Keep remaining966. Training held by section D.
991 · Antioc fighter patrol draft built (carrier option). Retain remaining966, 815 frozen labels, review851, balance flags and all source decisions. No release.
1044 · Drafted Solblade I, II, V, VI objectives, deployment and Hard steering; source assumptions in savi-guesses. Carry remaining966.
1045 · Practice save guards and XR10 opening threat coverage added. Regression queued with 1044.
1046 · Guidus deployment, supply roster, D10 variant actions and escape scoring drafted; review851. Keep 815 and remaining966.
1048 · Asteroids draft completes core Solblade series coverage. Review not approval.
1049 · Centris draft plus Guidus ranks. 1047 rerun passed including campaign, barrage and frozen splits. No release.
1050 · Elaysion and Belis Corona route to seven chapter drafts. Carryover open. Guidus deployment spacing adjusted.
1051 · Crown Belt initial draft. 1046 spacing and 1050 chapter entry updated. Pilot and all other unfinished tasks retained.
1052 · Dock drift and minefields. Remaining966 retained. Fleet exceptions, campaign attrition and review remain.
1053 · Initial Belis Corona low orbit, reserves and fort objectives drafted. 1044 previous run: Guidus spacing and Crown drift clear, flags retained; 815 intact. See remaining966 for held work.
1055–56 · Reserve pool and editor restoration changes drafted. Keep remaining966 including pilots and 1041 dependencies.
1057–58 · Contact spacing, Bairsten→Laurentix opt-in survivors, save centre correction. No career or release change. Campaign layers and review still open.
1059 · Sacred Technology retreat and Belis orbital placements amended. 1058 carry, editor and pilot checks passed; keep balance flags and remaining966.
1060 · Wolf Packs roll table draft, consolidated checks queued. See remaining966 for prior gates.
1059 checks done · combined run clear, including Crown Belt, Guidus spacing, Laurentix and Belis. Remain provisional. Keep historical balance warnings, labels and earlier unfinished tasks.
1060 checks done · both seats six pirate results passed, one mirror finished. 1061 Race draft. Keep prior open work.
1061–62 · Race and five Annual presets drafted. Remaining966, P-481 source, balance flags, remaining campaigns and reviews retained. No release.
1063 · Rebellion deployment and Marine reserve map corrected. Carry 815, campaigns, fleet exceptions, reviews and prior holds per remaining966.
1063 final batch done · exit 0, 61 pass lines, relief and reverse both seats, 2953 pilot identities. Race and Annual both fixtures seat 0 won twice (not proof of balance). Retain all flags.
1067 · Pirates campaign practice draft, provisional ledger; C7 carrier review incorporated upstream. Keep continuation1063 including pilots, fleet and source gates.
1064–66 · C7 follow-through, retry readout and marker continuity drafted. Combined checks include 1067; remaining tasks unchanged.
1069 · Historical named hulls linked 1→4, review needed. Prior batch C7 84 launches, 60 Duel branches, 74 solo command, 79 practice markers clear; 1067 test investment corrected. Phone sector cleared right rail, Bell claim led to Docks. Continue 1063 gates; pilot labels intact.
1069 checks done · both sides, all four chapters. 67 pass lines; 1067 roster, diversion tests clear. 1070 · Critical Intercept drafted. Keep all prior open work and balance flags.
1070 combined done · 106 pass lines; simulated phone chose Carnage. Antioc mirror same seat won twice, not balance. 1071 Cadian patrol draft added, not approved. Retain 1063 constraints and flags.
1071 combined done · no failures. Flag 30202 both mirror games lost all infiltrators; no change to escape scoring. Carry continuation1071 and remaining966.

1072–73 · Stronghold/Bastion, ordinary orbit and Antioc IV contacts drafted. Carry all continuation1071 gates including labels.

1074–75 · Contact spacing reapplied; private Antioc II draft, review open. 1072 simulated low orbit and both decks passed. No releases.

1077 · Antioc II/IV save validation added. Remaining scope in continuation1076 and 1071.

1078 · Belis optional repairs built, audit queued. Retain continuation1076/1071 gates.

1079 · Extra appeals for linked Belis draft built; ordinary appeals and other variants open. Preserve 1076 queue.

17 Dec · 1079 · Done: 1072 decks + low orbit regression, Antioc save guards, optional repair and Other appeal drafts. Keep historical variants, ordinary appeal options, 1076 review, editor, faction, all flags, connected checks, 2953 frozen labels and controlled comparisons, then switchable rules.

1080 · Cadia runner AI changed, retain balance flag. No training.

1081 · P-481 fast clipper and Goliath profile draft. Preserve all open gates 1076, 1079.

1084 · Pirate hunt initiative condition fixed from XR15 provisional. Keep 1081 ledger, ordinary appeals, substitutions, historic review, fleet, editor, live and controlled evaluation gates.

1082–86 · Done: Kraken limits and surviving Ld probes, Belis stress placements, initiative search condition, offline hull timing probes. Keep live and signoff gates.

1087 · Pirates Marine ship appeal draft. Retain continuation1081 gates.

1089 · Antioc II approach, keep all 1081 continuation gates and flags.

1090 · Hard approach and prior fleet audits; retain review and live verification gates, 2953 labels, comparison backlog, editor and switchable rules.

1091 · Hard approach continued; all gates and flags from continuation1081 retained.

1092 · Mixed flight returns corrected. Keep remaining rules, commander and editor exceptions, reviewer, live, frozen labels and comparisons, rulesets last.

1093 · Solblade escort choices and loss cycle drafted. Keep all 1081–92 gates, flags, 2953 labels, reviewer, live tests and editor/ruleset queue.

1094–95 · Escort disabled saves passed offline, phone simulation opened three Swords. Alternative pirate lists drafted. Preserve remaining queue and gates.

1096 · Bridge leadership change; keep review, remaining faction, mission, live, editor and controlled comparisons open.

1097 · Keep 1096 handoff and earlier tasks, review and pilot gates.

1098 · Antioc II recapture draft; retain 1096 queue, pilot labels and balance flags.

1099 · Antioc II belt damage draft. Retain 1096 handoff and gates.

1101 · Editor continuity gates for Cadian and Carrier Clash fixtures. Prior review, live and policy gates unchanged.

1100 · Hard patrol crossing forecast.

1103 · Preserve original queue 1096 including live, audit, 2953 labels and editor. Solblade damage path rerun with once-only drift.

1104 · Enemy contact ship-card concealment (not an audit of logs or replays). Keep all live, mission, editor, fleet and comparison gates per continuation1096.

1105 · Duel bridge, retain 1096 and all unresolved checks and pilot labels.

1106 · Local-first Duel score; 30 grouped scripts passed 1105. No connected humans; leave gates from continuation1096.

1107 · Ten sheets cross-indexed for source review, not approved. Original Deadline p76 still missing. Retain 1096 backlog, 2953 pilot labels, all flags.

1109 · Antioc source distances compared. Preserve 1096 gates and review.

1110 · Practice link checks; keep pilot labels and 1096 gates.

1111 · Editor belt protected. 1110 batch 90 PASS lines, 77 distinct script names. No release or AI promotion. Keep 1096 handoff and remaining tasks.

1112 · Trial repair totals displayed before selection. Keep continuation1096, provisional review, frozen labels and prior queue.

1113 · Historical vs relief points shown; chapter allowance, normal appeals and betrayal unresolved. Keep 1096 queue.

1114 · Keep all gates in continuation1096. Individual Belis relief deployment drafted.

1115 · Solblade campaign filter. Hold prior tasks, 2953 labels, live and review gates as continuation1096.

1116 · Campaign filters. Hold 1096 gates, pilot labels and balance flags.

1117 · Joint crew draft, all 1096 gates and remaining items preserved.

1118 · Antioc contingent draft; preserve all queue and pilot gates.

1119 · Cadian and Antioc dash. Keep continuation1096, review, live verification, editor and rulesets last.

1120 · Review 7 draft, Deathwatch via C9. Deferred sweep815 and finalize907 reported in record903. Keep continuation1096 incl frozen pilot, current controls and all flags.

1121 · Navy kindred choice and asteroid Deathwatch. No release, no approvals. See record903. All prior source/mission/command exceptions, live, current evaluation, editor and ruleset work retained.

1122 · Antioc IV five preset entry lanes; 15cm reveal placement, other remaining rules pending. Prior gates per 1121.

1123 · Named Marine exclusion. Prior gates retained. No publication.

1125 · Antioc II four prototypes. 1123 group 79 unique pass labels. Keep 2953 frozen labels, all task gates and flags.

1126 · Carrier placement added. Keep continuation1125 and flags.

1127 · Pirate survivor selection. Remaining tasks as continuation1125 plus 1126 placement review.

1129 · Practice Carrier Clash invalid offset rejection. Historical pilots intact; live frame unavailable (account offline).

1130 · P-481 readout distinguishes tanker/liner proxies. Historical roster names and Ld compared with transcripts979:1655–63. No substitute stats inferred. See continuation1125 and record903; live gates still open.

1131 · Optional Marine refits drafted; historical and other allies unresolved. Keep continuation1125 priorities.

1132 · Belis roster text 2000, not yet an enforced historical cap. Hold all prior gates in continuation1125.

1132 · Consolidated checkpoint in continuation1125. See ledger 1120–31. Keep prior tasks open; no new policy or release.

1133 · Pirate crew continuity draft. Keep all 1132 gates and live requirements.

1134 · Limited Dark Eldar betrayal draft; retain continuation1125 and remaining gates.

1135 · Betrayal withdrawal, crowded deployment checks. All continuation1125 gates remain.

1136 · Findings 1066 revisited. Keep remaining audits per continuation1125.

1137 · Earlier review 7 and command updates in continuation1125. Wider1137 4 seeds per agent, retain balance flags. No policy or publication.
1137 · Visiting Inquisitor fallback. Keep all continuation1125 gates, no policy adoption or publication.

1138 · Cadian formations. 1137 Inquisitor pass recorded. All 1136 gates stand.

1139 · Split flank cohesion and campaign review retained. See continuation1125.

1140 · 79 grouped PASS names at 1139. Portrait split verified; exit briefing neutral. Carry all prior gates and flags.

1141 · Editor graph and belt draft; prior tasks retained.

1143 · 20-start holdout pending summary. Pilot task retained. Source, live, review, balance and ruleset gates in continuation1125.

1143 · Held-out Cadian formation checks complete, no default change. 2953 frozen labels retained.

1144 · Deathwatch kill timing. Hold flags, pilots, source and live gates in continuation1125.

1146 · Slot missions trial. All prior gates incl 2953 pilot labels retained.

1147 · Wrecking Yard phone view and first voyage. Hold every gate in continuation1125.

1148 · Slot return leg. Keep 2953 frozen pilots, outstanding gates in continuation1125 and 1146 rulings.

1149 · Slot station draft; 1148 return tested on simulated phone and grouped regression. Retain live and review gates, 2953 pilot labels.

1150 · Deadline linked trial. 1149 grouped offline run passed; 2953 pilot examples / 200 games retained. See continuation1125 for all gates.

1151 · Relief limit trial, not full 2000 list. Keep ledger, 2953 pilot labels and all prior gates.

1152 · Slot contact draft; keep continuation1151, all pilot labels and live gates.

1153 · Added 30cm flagship aura regression. 1152 contact tests passed. All prior gates in continuation1151 retained, including frozen 2953 pilot labels.

1154 · Antioc IV bonus report added; C9 and 1119 retained together. Keep 2953 labels, all flags and review/live gates in continuation1151.

1156 · Added Slot and Deadline validation, no training; retain 2953 pilot labels, outstanding review, player and ruleset gates.

1155 · Done: Normal vs Normal 20 paired core starts, matching VP all 20. Broader comparisons after review. 2953 pilots retained.
1157 · Done: core Normal / Sharp comparison, editor history cases, command radius, Slot contacts, Antioc IV report. Not approved. Next outstanding per continuation1151: mission, faction and command exceptions; unresolved original sources, full balance and live clients; preserve pilot labels for later search/learned evaluation; editor and rulesets last. Nothing published.

1158 · Deadline alternating placement. Preserve 1157 core-only 40 matched seats, Sharp 52.5 ±11.2 pp, no adoption. Pilots 2953, review and live gates unchanged.

1159 · Prize draft. Retain 2953 pilot labels and continuation1151; no publication.

1160 · Necron buried citadel draft. Keep continuation1151, 2953 pilots and all review gates.

1161 · Tomb repair reroll and optional raid. 1160 draft profile passed both seats; 175-point simulated purchase. Hold historical source, live clients, all flags and pilot tasks.

1162 · Tomb crash trial. Hold source checks, physical-client verification, pilot labels 2953, no adoption.

1163 · Tomb launch origin. Prior 1161 landing/repair tests passed; 1162 simulated crash left one blast. All prior gates incl 2953 pilots remain.

1164 · Added blast timing regression. Keep prior review, pilot 2953, verification and ruleset tasks.

1164 combined passed all four timings. 1165 · Tomb edge and record. Retain continuation1151, pilot 2953 and review gates.

1165 combined exit 0 and simulated far endpoint. 1166 prize criticals. No signoff; retain prior flags, reviews, editor, live gates and 2953 pilot examples.

1167 · Protect Slot saves, align AI targeting. Prior continuation1151 remains.

1167 · Complete in scope: combined batch incl tomb variants, Slot contacts, prize critical and restore both seats. Keep historical and balance review gates; retained 2953 labels.

1168 · Patrol allegiance on capture, save guards. Retain all continuation1151 work and 2953 frozen pilot labels.

1169 · Antioc first contact. 1168 patrol and 1169 chronology in combined batch. Retain continuation1151.

1170 · Hard objective review. Keep all balance flags and continuation1151. No fleet release, training or changed weights.

1171 · Pirate diversion menu. Keep preceding flags, 2953 labels, live and review gates.

1172 · Practice edge placement and shorter pirate labels. Keep unresolved tasks from continuation1151.

1174 · Practice position recovery guards. Preserve existing save on rejection. Keep all 1169–73 gates.

1173–75 · Matched control and marker/editor batch recorded. Pilot 2953 retained. No approval, training or adoption. Keep all review and live gates.

1176 · Antioc II recapture. All outstanding work retained.

1177 · Deadline log. Deployment still provisional. Maintain 2953 labels; no adoption.

1178 · Added XR 244,250,258 escort fit comparison, two seats and squad sizes. Keep source exceptions separate from historical mixtures.
1179–80 · Finished in scope: frozen next-seat audit, archive digests, historical model scoring where data exists. 2953 retained, 10 dynamic Pelucidar openings not pilot errors. No held-out rules data. No new training. Continuation1151 and review851 remain in force.

1181 · First teleport boarding trial. Preserve all unresolved work per continuation1151, pilot 2953.

1182 · Slot reporting and practice turn links. Keep all prior reviews and 2953 pilots.

1183 · Removal regression corrected; test again as combined group. 2953 retained.

1184 · P481 squadrons. Prior gaps retained incl 2953 pilot labels.

1185 · Guidus trial formation, keep remaining tasks in continuation1151.
1186 · Keep Kill the Hive flagged: 2 attempts per 16, no breaches in either sample. Next trace Solblade raid choices and movement. Retain all work in continuation1151, review851, historical flags and 2953 labels. No publish, adoption or new training.
1187 · Hard Hive approaches and launch targeting. Retain all continuation1151 and review851 gates; 2953 frozen labels unchanged. No adoption, training or publication.
1188 · Practice objective guards and raid trace. Retain outstanding priorities: all 211 mission/map/Hard reviews, tomb and faction fleet exceptions, campaign and command, unresolved C8/C9 follow-ups, balance flags, live gates, 2953 pilots, reviews before fresh search and learned controls; editor and Remastered last.
1188 completed trace and both-seat objective guards. Keep Hive flagged, next resolve 16 launches without attackRun separately. See record903 and continuation1151. No approval.
1189 · Trace replay done. 12 shot down, 4 unlabeled removals; retain Hive warning. 2953 label audit retained and continuation1151 queue unchanged.
1190 · Done: accounted for all 44 Hard launches; same seed repeat, not new results. C8/C9 rechecked. Keep Hive flag and remaining queue per continuation1151. No live seats at last read, 2953 labels preserved.
1191 · Antioc report. No scoring changes. Preserve review851, continuation1151 including live, source, balance and 2953 pilot labels. No signoff.
1192 · Trace and Antioc report finished within scope. delivery167 uses configured achievements and simulates stale local medals. No live claim. Continue remaining scenario/terrain, fleet/faction rules, editor, multiplayer recovery and physical phone checks per continuation1151. Keep labels, ordered experiments, old flags and existing source requests.
1193 · Replay guards. Preserve actual device split issue until reproduced; no real clients. All 1192 gates retained.
1193 · Replay return test covers low/main, assault and ordinary orbit. No training or releases. Keep 1192 and earlier gates, source dependencies as listed with review851 and 2953 frozen labels.
1194 · Cadia minimum audit done; historical balance, rules review, fleet, editor, live and archive gates unchanged. 2953 preserved, keep 1193 queue.
1195 · P-481 per hull delivery comparison. No clearance from current draft values. Continue 1194 gates per continuation1151.
1196 · Practice split order protection. Keep historical, live, faction, source, 2953 pilot, controls and ruleset gates per continuation1151.
1197 · Pirate base boundary audit. Continue unresolved reviews, 2953 pilot labels, mission balance, fleet and source exceptions, live gates and Remastered per continuation1151. No training, adoption or release.
1198 · P481 sketch correction. Carry all 1197 gates incl 2953 labels and reviews per continuation1151.
1199 · Wider regression done in scope. Preserve 1198 handoff; 211 unapproved, 6 empty sketch records, no live seats. No new policy, training or publish.
1200 · Completed empty sketch triage (map1200). Preserve all 1199 gates including 2953 labels.
1201 · Added close1201 widened comparison, keep all 1200 gates. No weights change. 2953 pilot labels retained. Unverified live recovery and trophy delivery not inferred from queue simulation.
1201 retry done: reference roster inventory and both seats passed, 336 records. Retain mission and ledger reviews, 2953 and search controls after review, physical live gates, editor and Remastered.
1202 · Required ship removal protection. Keep 1201 queue and approval gates incl 2953 labels.
1203 · Convoy results audit and right-edge conflict notice. Prior gates incl 2953 labels in continuation1151. No release.
1204 · Salvo link guards. Continue 1203 gates incl pilot 2953, no release. No physical evidence inferred from simulated duel seats.
1205 · Eldar exit window trial. Keep all 1204 gates including historical fleet, mission and live checks, 2953 pilot labels and comparisons after review. No publication.
1206 · Two Hard convoy objectives. Earlier gates per continuation1151 kept incl 2953 labels. No release.
1206 · Complete Hard convoy targeting draft and bounded comparison. Keep both flags. Retain 2953 pilots, no new training, adoption or publication. Continuation1151 carries remaining source, mission, campaign, live and editor/ruleset gates.
1207 · Core comparison repeated separately on epoch 187, no fan snapshots or training. Prior controls retained, no adoption. Review gate for search and learned remains.
1208 · Belis relief identity. Retain all 1206 handoff gates and 2953 pilots. Core1207 was epoch 187.
1209 · Old register triage. Preserve 1208 review and live gates, all 2953 labels and prior controls.
1210 · Corrected historical register for Imperial matches; remaining source, fleet, duel, campaign and editor gates retained. No new roster additions. Preserve continuation1151 queue, 2953 labels, no adoption.
1211–12 · 17 old-register candidates mapped, static prices only. 16 Slot pre/post saves and replenishment cases passed in linked batch. Retain 1210 queue and 2,953 pilot labels. No approval, adoption or release.
1213 · Epoch 188 Normal control 20/20 matched, no policy evidence. Mortalis Iron Thorn 300 +20 confirmed XR Xenos L123. Earlier review list retained; no release.
1214 · Slot practice save contact consistency. Retain 1213 status; all 211 draft gates, prior balance and review queue including pilot labels.
1214 · New matched controls completed, see record903. No change to 2953 labels, no search or learned training or adoption. Retain unresolved source, review, live, editor and ruleset work.
1215 · 76 old-register prices mapped (59 + 17, not approvals). 522 regular heavy transport allocations. Keep source-specific convoy exceptions, all earlier flags, 2,953 pilot labels and open review, live, editor and ruleset queue.
1216 · Both Slot missions offer free Sword placement. Keep 1215 queue, all provisional rulings, labels and live gates.
1218 · Multiplayer #6 before balance #8. Fresh log isolation, matching activation on double resume and correct Quick Play/Join prompt. Physical disconnect and real account results unverified. Keep campaign, mission and faction review, all flags, 2953 labels, editor and rulesets.
1219 · Creator requests game update once multiplayer (#6) finished. Not before. Keep real reconnection, friend/party privacy, Quick Play, results and Elo verification, release isolation and other retained tasks incl pilot labels. Simulated pair locked both phases. Not live sign-off.
1221 · Tomb manual launch frontage. Other gates per 1219, multiplayer #6 conditional release. No remaster, fan, search or learned clearance.
1221 · See continuation1221 for retained work. Simulated phone launched tomb craft from a chosen offset. Hosted public draw 146:146. No release before multiplayer completion.
1222–23 · Editor and party visibility simulations passed. Multiplayer update requested on completion, not live yet. Need two actual friends in party, one real interrupted session. See continuation1221 for retained tasks and review gates; all 2953 labels kept.
1224–25 · Manual tomb frontage input and independent lightning point. Preserve multiplayer-first release condition, all 211 review holds, 2953 labels, search and ruleset gates, and flags in continuation1221.
1226 · Guarded Belis betrayal against unrelated namesakes. All earlier reviews, live gates and pilot labels retained. Release only after verified multiplayer. See continuation1221.
1227 · Double simulated resume through 127:100. Task #6 above #8; update awaits actual interrupted party duel. Keep 1226, continuation1221 and review851. No draft release or policy adoption.
1228 · 94 offline command, sequential Cadia removal and reserve cases passed with joint1228 (including retention). All 2,953 frozen pilot labels held. No release, no completed live verification, no new source approvals. Current 76 candidate matches + prior control results, #6 before #8, C9 over C8, balance flags, campaign and mission reviews, crew skill and source blockers, later evaluation/editor/ruleset work retained per continuation1221.
1229 · Both seats Light and Darkness disposition report. Earlier 1228 phone simulation: first patrol escort removed, last escort and last Solblade retained. Current releases await real interrupted private duel and account results. Preserve all previous work per continuation1221, retention and C9, 211 review gates and balance flags.
1230 · Release isolation on practice restore. 1229 joint1228 passed including 24 Ry’zon cases and 2953 pilot labels; simulated results 2 lost 4 hostage. Keep multiplayer before balance and conditional publication. Live, missing originals, Claude review, fleet/campaign and remaining exceptions, balance flags and 211 drafts, frozen pilots, search/learned and editor/ruleset priorities remain per continuation1221.
1231 · Marker shots share manual tomb selection. 1230 retained with prior review, live gate, pilot labels and later editor and ruleset tasks.
1233 · Campaign draft parent restore guard. 1232 offline campaign batch passed. Preserve continuation1230, conditional publication on completed multiplayer, all 211 fan holds, unresolved source and review gates, historical flags, 2,953 pilot labels and later editor/ruleset work.
1234 · Slot jump cleanup epoch 189. Keep 188 comparison historical. No pilot changes, training, approval or publication. Retain continuation1230, multiplayer release gate, all mission and roster flags, editor and rulesets last.
1235–36 · Epoch 189 narrow fresh equal controls and registry batch recorded. Preserve 2,953 labels. Task 6 awaits private live reconnect, update remains conditional. Retain all work and source / review dependencies in continuation1230.
1237 · Broader 189 controls reported in record903. Retain 2,953 labels, no adoption. Live multiplayer update still conditional and all review dependencies in continuation1230 stand.
1238 · P-481 save validation. Retain 1237 and continuation1230 incl all 2953 labels, unresolved release and source gates. No publication.
1239 · Base Sharp vs saved Hard distinction documented; earlier unweighted runs not evidence for the saved weights. Preserve 2953 pilots and previous work per continuation1230, no adoption or release before multiplayer.
1240 · C10 epoch 190 supersedes 189. Prior historical controls retained, no cross-version pooling. 2953 pilot labels remain frozen. Keep continuation1230 and all gates, especially real interrupted private duel before publication.
1241 · C10 batch passed offline. No release before verified multiplayer. Keep all historical 189 controls separate and all open gates per continuation1230; all 2,953 pilots remain frozen.
1242 · C11 contact choice, epoch 191. Keep continuation1230 incl 2953 labels, historical flags, training and review gates. Real pair in main v1348 is not a trial of updated multiplayer. No publication.
1243 · Scenario before fleet for new duels. Mercury still single-lance title in build; live 1348 predates it. Retain continuation1230, C10/11, 2953 pilots and conditional release after live reconnect. Drafts1240 excluded across rules change.
1245 · See priority1245 for merged remaining review, all pilot and release gates, after changes 1242/43. No scenario approval, publication or training.
1246 · Slot relay losses match printed replacement behavior in simulation. Retain priority1245 and continuation1230 for all earlier work, live publication gate, sources, training and 2953 pilots.
1247 · Host lobby return and player-only wait. Keep 1245 queue and live private interruption gate before publishing. Labels retained.
1249 · Selector scoped, editor Exit. Longer simulated host 14.5s alone, close and rehost passed. Epoch 191 core1248 50/61.3%, saved weights matched1248 53.8% both, same starts not independent. Keep priority1245 incl all 2953 labels, sources, flags, live private gate. No adoption or publication.
1250 · DONE scoped library/return and Exit/Esc to main menu in build. Offline combined1241 passed; physical multiplayer and release still gated. See continuation1230.
1251–53 · Combined close1252 passed incl 30 Tomb origins, 4 Belis betrayal patrols, 12 Slot rejects. Retain all priority1245 gates and 2953 pilot labels. Create Map consolidated; two simulated players voted in one custom rock. Duel hazard simplification needs review. Live test in build outstanding.
1256 · 29 offline checks passed in finish1256 including practice validation, mission registry and sampled command, faction, C9, campaign and damage exceptions, 211 rectangle bounds. All older flags and 2,953 pilot labels retained. Human network interruption and delivery unresolved; do not publish before live private test. Preserve remaining priority1245 including rulesets after source review.
1257–60 · source1260 consolidated review. DONE 42 exception scripts, 80 editor fixtures, saved public-host map simulated finish and fresh 20 mirrored core pairs per control. No rules or training approval. No publication. Retain all live and source dependencies and prior tasks.
1261 · Public title screenshot matches 1348, not current desktop build with revised Mercury and Learn. Retain source1260, decisions1260 and priority1245 in full (C8–11, register exceptions, missions, maps, Hard flags, campaigns and provisional rulings; 211 private drafts). Release gated on two real players in build through party, interruption, recovery, finish and ratings. Separate human device damage, campaign restart, stalls, replay and trophy receipt checks. Preserve all 2953 frozen pilots; full controls, search and learned comparisons after review, no adoption. Practice validation before Remastered books and switchable rulesets last.
1262 · Creator requests public push now, superseding the 1261 release wait only. Keep all tasks above. 81 editor cases passed including ten slots with one malformed, delete and cold reopen; combined1261 incl frozen retention passed. Live interruption and rating result still need real players.
1263 · v3889 published on request. Create Map sizing subsequent build: 100 diameter and 72 field round trips passed offline. Keep prior queue 1261/62 including 2,953 pilots, gates and real interrupted duel.
1264 · Direct scenario choices and lesson 6 sequencing in build. Keep 1263 and earlier tasks including pilots and real reconnect.
1265 · Lesson 7 single order. Keep remaining queue 1264 including frozen pilots. No republish.
1266 · Finished in build: Come to New Heading defaults to second turn when available. Earlier queue including pilots retained.
1267 · Lesson 9 short VP fight in build. Keep 1266 queue including frozen pilots.
1268 · Multiplayer order default: alternating. Retain prior tasks including pilot labels and real reconnect.
1269 · Clear stale duel overlays on return to lobby. Previous queue including pilots retained.
1270 · Scenario-first and combined fleet library in build. Other scenarios and caps not supported yet. Keep earlier queue including pilot labels.
1271 · Added Cruiser Clash, four-cruiser muster, damage scoring, touch hull pickers. Retain wider fleet/scenario work, live recovery, pilot labels.
1272 · Shared creator feedback and repair plan: audit/creator-feedback1272.md. Log objections before fixes, keep unresolved rows for Claude.
1273 · M1/2/4/7 chart filtering, direct setup options, excluded save reasons, resume guards, phone layout. Keep 1272 queue incl 2953 pilots, broader factions, live service checks.
1274 · Search and in-room party selection in build. Retain 1273 queue including live invites and 2953 pilots. Claude changed Slot contacts, review prior fixtures before next mission batch.
1275 · Reduce repeated HUD work. Keep preceding queue and 2,953 pilot labels. Physical phone performance not verified.
1275b · Result Exit and Replay split; archive score labels. Live interruption, phone performance and previous tasks including pilots retained.
1276 · Implemented Cruiser Clash planet exclusion, both seats, epoch 194. Preserve pilot labels and existing queue. No release.
1277 · Default neutral terrain implemented. Optional board mix-up remains last, separate from scenario budgets. Prior queue and 2953 pilot labels retained.
1278 · More Clash sizes and Domination duel variant. Other factions, missions, physical invite/rejoin and phone checks open. Keep pilots.
1279 · Added Crusade and Explorator to 1000-point duels. Other lists, full air parity, real invite/rejoin and phone performance still open. Preserve queue and 2953 pilot labels. No publish.
1280 · Corrected Thunderhawk speed, attack choices and interception. Prior queue including pilots retained.
1281 · Terrain controls created only at solo terrain setup, not title or duel. Real phone timing open. Retain pilots.
1282 · Selector hierarchy and Marine Clash. Other duel lists, live tests, pilots and older tasks retained.
1283 · Direct faction menu implemented, other playable factions still open. Pilot labels retained.
1284 · Direct faction starters, shared rules. Keep full faction abilities, editor parity, live checks and pilot task open.
1285 · Curated swaps in new duel starters. Retain full editing and ability parity tasks.
1286 · Added whole roster swaps. Same fixed shared rules. Keep editor, pilots and parity open.
1287 · Save and compare shared-rule swaps. Full editor, ability parity and pilot queue retained.
1288 · Fleet naming, rename and save copy in editor. Existing queue retained.
1289 · Default naming unified. Port Maw is my choice, reviewable. Existing pilots & parity work retained.
1290 · Default naming pass: preserve alternative fits, one library entry per shared preset. Multiplayer parity & pilot queue retained.
1291 · Six additional shared roster options. Solo upgrade parity, under-cap rosters and pilot work retained.
1292 · Named roster variant support. Existing pilot queue retained.
1293 · Copy on default roster edits; preserve all default fleet entries. Pilot queue retained.
1296 · Continue copy-on-edit drafts across reopening. Preserve older manual saves and pilot queue.
1297 · Separate named duplicates from renaming existing copies. Pilot queue retained.
1298 · New library duplicates have their own edit history and save destination. Existing pilot and multiplayer work retained.
1299 · Duel point gap on saved solo fleet details and exclusions. Pilot queue retained.
1300 · Duel copy continuity across swaps/reset; pilot queue retained.
1301 · Queue latest fleet edit across menu exit. Delayed storage regression grouped with roster suite.
1302 · Keep same-title copies independent; attach first Name & Save to the working draft. Older manual saves unchanged.
1303 · 253 starter/swap lineups matched both seat decodes on start and resume. Corrected compatibility message for named variants. First simulated phone sample at 1.6s saw one seat on one client; check after reciprocal pairing. Not a live reconnect test.
1303 · Follow-up after reciprocal pairing: both simulated phones reached round 1 with saved Port Maw swap 1, 1000 each. Live reconnect still unverified.
1304 · Local selected fleet title in lobby and scoreboard for current duel; no shared title, change to replay or persistence across device reconnect.
1305 · Same-device private fleet title recovery. Actual live disconnect remains unverified; pilot labels retained.
1306 · Copy enemy fleet from results into personal library. Retain previous queue and pilot labels.
1307 · Show generated name after copying solo enemy fleet so it can be located in the sector library.
1308 · Lesson 5 split volleys: explain solo setting and practise holding the lances.
1309 · Implemented solo battle settings path in lesson 5.
1310 · Solo Select Systems fixed battery/lance allocation implemented; variable weapons, duel order support and special cases open. Pilot labels retained.
1311 · Lesson 5 two-target practice added. Existing duel and variable-strength work remains queued.
1312 · Duel split order and resume data added. Broader multiple-system orders, live reconnect and pilot labels remain.
1313 · Multiplayer multiple-system split editing, review and lock implemented. Remaining: live recovery, variable strength, pilot labels.
1314 · Done in build: consolidated split review, direct edit and group results. Unchanged queue including variable strength and pilot labels.
1315 · Rolled solo battery splits added. Zzapp, mixed range bonuses and duel variable strength remain, alongside live recovery and pilot labels.
1316 · Shared duel Gunz roll implemented. Solo upgrade rerolls not imported. Zzapp, mixed strength bands, live recovery and pilot labels remain.
1317 · Solo Zzapp split added. Duel Zzapp, mixed bands, pilot labels and live recovery remain.
1318 · Duel zz70 resolver added. Verify selectable hull coverage separately. Mixed bands, live recovery and pilot labels remain.
1318b · Green Tide last ship swap equips Slamblasta. 295 + 465 + 120 + 80 + leader 40.
1319 · Duel same-band splits and ordinary Heavy Gunz range done. Mixed bands awaiting ruling. Pilot labels and live recovery retained.
1320 · Done: measured both sides’ Thunderhawk raids and bombs, 20 cm per open-space sweep over two sweeps; ordinary raids 30. Current build already correct. Added to existing consolidated checks; live recovery and pilot labels retained.
1321 · Done in build: mixed Heavy Gunz solo and duel allocation, review and replay. Pilot labels and live recovery retained.
1322 · Heavy Gunz source selection done in build; far-first empty pool no longer traps close allocation. Pilot labels retained.
1324 · Build batch: 1–2 private return path and preserve orders on restore Back; 3 scope failed campaign writes to originating game; 4 revalidate playback and avoid duplicate replay saves; 5 solo award guard; 10 queue practice slots and protect unreadable storage. 6–8 sampled profile/command and frozen pilot checks; not model sign-off. 9 incomplete historical search fixtures stay separate, no policy adoption or training. Keep real device invite/reconnect, campaign restart, trophy delivery and replay checks, and 11–15. No publication.
1324 batch rerun · 28 suites passed, 0 failed, exit 0. Both simulated phones reached party invite choices then Quick Play round one. Not real private reconnect. Retain 10 Pelu opening-points differences in epoch 33, no training.
1325 · Rescue invite during grace, protected campaign/replay/practice reads and award exclusions. Crosswalk and paired audit audit/batch1325.sh. Blockers: external party invite + actual disconnect, device restart, account delivery. All 16 priorities kept including pilot labels and search; incomplete 942 comparison not pooled. Map review ≠ source certification.
1325 outcome · [blockers and evidence](audit/priority1325.md) · 28 suites + rescue branches passed. Scenario run incomplete: 842/844; Cold Passage Hard timeout; 164 Normal mirror differences, 62 result mismatches. Investigate before balance or source sign-off. No training or release.
1326 · Queue after mirror/Cold Passage repair: campaign restart with losses and repairs → replay across a device reopen → trophy delivery and editor exclusion → ship fittings and faction differences → pilot labels and search → editor. Retain live invite/reconnect and all scenario source reviews, ratings through rulesets unchanged. No publication.
1326b · Further queue, same priority order: #7 compare each remaining placeholder with fitted class profile and reference; #8 leader placement parity and faction subplot coverage; #9 isolate Pelu opening-point discrepancies without rewriting labels; #10 rebuild complete current-epoch matched controls, no mixing with 942; #11 restore objective state and reject malformed saves. Then ratings (one award), phone timing, alternate damage display, balance seat swaps, ruleset separation last.
1326 result · 211 Normal mirrors matched; 844 legs completed including Cold Passage, 28 suites passed. [Leg record](audit/legs1326.md). Execution only, not source verification. Queue retained.
1327 · #4–6 pending appeals read guard, replay slot confirmation, duel faction awards, combat editor exclusions. Physical restart/party loss/account delivery remain live gates. Retain #7–16 including pilots/search, and #1–3.
1327 result · consolidated rerun passed including 58 seat/faction cases, synthetic campaign restart and replay re-open. Recovery fixture updated to include required appeal options. No live account verification.
1328 · #7–8 Duel fitted hulls: preserve each originating squadron's upgrades after grouping. Review faction command effects alongside. Retain pilot labels, search and editor.
1329 · Extend fitted hull comparisons through duel make() including merged groups and command seat in both directions; prior live and source gates retained.
1329 done in build · batch1328 passed 508 extended seat cases including 1848 ships in merged formations and 242 fitted profiles. Not a visual inspection or live multiplayer test. Post-roll command selection still open.
1330 · #8 post-roll Navy flagship transfer in fresh duels, restore captain choice after reconnect. Preserve legacy games.
1330 · Build: 48 Navy seat cases passed (Gothic, Armageddon, Bastion), batch green. Bakka and specialist exceptions unverified. Live reconnect after choice outstanding.
1330 phone simulation · two Steel Vigil captains hit Next → Transfer Flag. Both books read [2,2] on both devices and first orders opened. Not live.
1331 · #8 Check Chaos flagship selection and Ork natural crew exchange; retain prior queue.
1331 build · 80 seeded Ork/Chaos two-seat fixtures, 68 exchanges, 12 unchanged. Live reconnect and special Chaos hull exceptions not verified.
1332 · #9–10 frozen Pelu score provenance and fresh paired Normal baseline; no policy changes.
1332 done · #9 2,953 epoch-33 frozen decisions (200 games) swapped pilot input, no-future checks passed. 10 Pelucidar games: attacker recorded totals 1715–4270 vs zero opening allowance, rolling arrivals, not Navy or swapped pilot discrepancies. No labels rewritten. #10 epoch 197 fresh Normal v Normal baseline 20 paired fixtures 40 games 50%, matching VP 20/20. Full Search comparison vs Sharp remains open, no adoption. #11 editor retained. See audit/batch1332.sh, audit/control1332.md.
1333 · #10 Search vs Sharp on core1332 matching Normal controls, no adoption or training.
1333 complete · epoch 197 core1332, same 20 starts × two seats each. Normal vs Normal 50%; Sharp vs Normal 45% ±12.1 pp; Search vs Sharp 65% ±10.3 pp, +100.5 ±53.5 VP. audit/results1333.md. No direct Search vs Normal comparison, no promotion, separate from 942. Editor next.
1334 · #11 practice editor position integrity on reopen; retain higher live gates.
1334 done in build · fresh module shooting save restored turn and rocks; damaged payload, dangling link and duplicate ID rejected. batch1334 passed. Real device restart and full mission coverage still open.
1335 · #12 duel rating deduplication after reconnect, physical account checks still open.
1335 build · last 32 duel settlements protected, 64 delayed duplicates rejected across simulated seats, physical disconnect and account persistence still unverified. Phone timing next.
1336 · #13 phone menu performance. Retain #14 alternate, #15 balance, #16 rulesets and all live gates.
1336 build · retirement checks previous visible controls instead of every cached menu element. 300 synthetic transitions and batch1334 passed; simulated phone title → battle menu opened. No actual device timing available, physical frame checks still open. Alternate activations next.
1337 · #14 alternate activation damage display and next unit checks.
1337 · Guidus full-health freight pending tag changed in build. 36 simulated tag/eligibility cases and batch1334 passed. Full activation sequencing not verified. Balance next; rulesets last.
1338 · #15 actual fleet seat swaps for balance, distinct from swapped pilot controls.
1338 · audit/results1338.md. Normal, equal 1000, verified reversed rosters: Gothic vs Incursion 34–26 Fleet Battle, 35–25 Engagement. Seats 59–61 overall. No tuning; other matchups unverified. Rulesets last.
1339 · #16 isolation of supported rules on saved battle restore and duel pairing. No guessed Remastered rules.
1339 build · practice slot rules stamp, legacy xr alias; duel pairing already compares activation modes. Remastered still blocked on source material. No new edition or release. Higher unresolved tasks including pilots and search retained.
1340 · Return to #1–2 private reconnect and invitation guards, physical party test pending.
1340 · 8 private boundary cases passed; actual party loss still unverified. Phone solo controls showing behind duel menu via Multi.
1340b · Duel chooser covers solo UI and clears extra filter layer.
1341 · private party recovery navigation on phone. Live party gate remains.
1341 done in build · Three simulated return routes passed with unrelated party member present. Phone simulation confirmed Back retained rival. Real invite, disconnect, and full recovery still unverified.
1342 · Both logs returning at once vs one first, both seats, all lock modes, extended split and flight fields, command and chart. Synthetic order data, not live invitations or full battles. See audit/batch1342.sh.
1342 · Passed: 420 paired synthetic restores. Both books retained locked data. Live reconnect with real invites outstanding.
1343 · Compare resumed duel resolver vs continuous game including damage and VP.
1343 done · paired resolver simulation checks passed. Synthetic orders with actual resolution. Live reconnect remains unverified.
1344 · #3 Cold Passage continuation cross-check recorded audit/source1344.md and audit/savi-guesses.md. No new approvals. PDF 17 confirms gate equality, restriction and winners; placement and mark questions remain. Roles already classify this as fixed in filters.
1344 done · 156 gate cases passed both roles, including equality, misses and repeated entry. D6 remains provisional. Full mission verification open.
1345 · #3 Cold Passage deployment plate vs bearings, depths and staging. No release.
1345 done · PDF 15/16 direct review, both deployment roles and Huud profile passed. atlas/cold1345.svg. No deployment change needed. Full source review remains open.
1346 · Cold Passage #102 printed forces and Prince Issus faults, build only.
1346 · PDF 14 force boxes match names and LD; confirm weapon fault display on affected ship alone.
1346 done · 8 profile label cases passed. Ship detail and volley labels for Issus only; mark stacking still open.
1347 · 17 Dec · Check retirement checkpoint. DONE / parked: simulated duel recovery 1340–43 (including 420 restores, 678 phases), Cold Passage 1344–46 gate outcomes, plate, Huud, printed fleet and Issus labels. Do not chain previous batches into unrelated work or count repeats as progress. Reopen only with a relevant change, new evidence or failure; note why. BLOCKED separately: actual invitation and reconnect need real party; #102 die, gate placement, marks and unspecified fits remain provisional pending source evidence. NEXT #3: move to a different outstanding scenario source gap. All other priorities including pilot labels and search retained.
1348 · #3 New review: #9 They Come Only to Murder. No retired regression reruns.
1348 · #9 source comparison done. Build cap and sequence changed. See audit/source1348.md and audit/savi-guesses.md. Open: enforce attacker list, planet and readiness, defences, deployment distance, raid VP, withdrawal and end. Keep out of release/training.
1348 parked · both seat caps and sequence flags passed audit/batch1348.mjs. Not a full playthrough.
1349 · #9 next: Dark Eldar raid VP and no-damage resolution. Scope isolated from passed caps and turn flags.
1349 · Built #9 planet teleport and defence scoring. Open planet craft interaction, defence purchases, special case interpretation and other 1348 setup/ending gaps. No release or training.
1349 parked · both seats passed planet and fixed defence scoring, range, brace, isolation. Simulated only.
1350 · #9 compulsory withdrawal after crippling, build draft.
1350 parked · simulated both seats: timing, failed roll, repeat prevention, next-turn success passed. Player input not verified. Prior #9 gaps except withdrawal remain.
1351 · #9 replace draft turn cutoff and generic victory margins with printed ending and highest VP.
1351 parked · simulated both seats through end predicate, reserve, turn 11, 1-point margins and tie. Not full playthrough. Other #9 gaps retained.
1352 · #9 restrict attacker list, keep editable. No reruns of parked checks.
1352 parked · both simulated seats legal 750, roster filter, validator, cached wrong faction and edits passed.
1353 · #9 defender readiness, reserves; previous checks parked.
1353 parked · all 12 simulated squadron readiness cases passed including reserve arrival and expiry of turn one penalty. Standby rulebook, edge choice, deployment distances and full play pending.
1354 · #9 distance limits and deployment guides, parked checks unchanged.
1354 parked · 40 simulated starter deployments across both seats, 60 cm boundary, raider minimum and collisions passed. Centre origin, 15 cm edge depth provisional; full phone play, custom congested formations unverified. Next: planetary defence allowance.
1355 · #9 planetary defence budget within fleet cap, build only.
1355 parked · 8 simulated Navy budgets, purchases, placement and readiness exclusions passed. Manual shop and other factions unverified.
1356 · #9 manual orbital purchases and fleet list coverage. Keep Navy auto checks parked.
1356 parked · #9 manual-choice simulation: 200 single buys (base options) and 24 no-spend across all 24 lists with 250 available. Receipts and spawned unit placement flags passed. Not physical taps, faction legality certification, mixed baskets or upgrades. Next: inhabited planet type and biosphere source.
1357 · #9 inhabited world and biosphere source.
1357 parked · 36 simulated opening pairs, repeated rerolls and both player biosphere branches passed. Original p140 and physical taps unverified.
1358 · #9 raid craft targeting planet. Earlier passes parked.
1358 parked · 8 simulated contacts across both seats including mixed wings, Impaler, miss by distance and repeated crossing. Phone aiming and full play unverified.
1359 · #9 integrated battle, raid accounting and setup map. Prior isolated passes parked. [Provisional ledger](audit/savi-guesses.md). Pilot labels and search retained.
1359 · #9 finished trial map and in-game raid breakdown. Full battle evidence separate; no release or study.
1359 parked · 8 full simulated games passed both seat assignments; see audit/source1348.md. Next gap: original standby p72, p140 and phone targeting. Priorities retained.
1360 · #9 standby and planet table source follow-up. Integrated normal runs parked.
1360 · #9 p72 text found. p140 original still missing, XR fallback remains trial only.
1360 parked · repaired fixture, both seats passed independent tests, protection values, move and fire restrictions and order expiry. Tap targeting and p140 still open.
1361 · #9 phone raid targeting from launch and wave orders. [Ledger](audit/savi-guesses.md). p140 remains blocked; prior simulations parked.
1361 · finished targeting shortcuts; destination and exclusion simulation passed. Physical phone and full launch sequence not verified.
1361 parked · staged 390×699 phone ordnance test: PLANET → SET returned central coordinates, 26 cm to contact displayed. Scenario prompt remained in staged scene; not a normal entry test. Physical phone, launch and free-wave taps still open.
1362 · #9 launch and wave redirect on phone glass. Earlier ordnance check parked.
1362 · Shortcut uses the actual available bay presets, not a fixed preset index. Check Fiend and Impaler with existing launch path.
1362 · parked simulation: 4 Fiend and 2 Bleaksoul assault markers launched; unloaded bays excluded. First phone staging failed before taps (no bfgTest on title).
1362 parked · staged phone Fiend launch taps passed. First redirect test did not press ALL (prompt remained on screen); target unchanged pending confirmation.
1362 finished · staged 390×699, wave selected by board coordinates, PLANET → ALL tapped; all four redirected to centre. Physical device and full scenario path still unverified. Earlier passes parked.
1363 · #10 source, map and scoring gap review. #9 physical phone, p140 and unresolved rulings carried forward.
1363 parked · both attack assignments finished in simulation. Both first-player fixtures passed orbit interruption, Burn Retros, escort/retrieval grades and BP thresholds. Not full source certification.
1363 finished · #10 [printed pack and map comparison](audit/source1363.md), [assumptions](audit/savi-guesses.md). Unverified fleet exceptions, timed play, special flagships and actual deployment taps. Pilot labels and search retained.
1363 · A1 seed 35: both attack assignments 336:584, Chaos won. End counter 9; verify whether post-turn advance or extra round before certifying eight turns. Map rendered and compared.
1364 · #10 finished and parked: both attack assignments ended after 16 player turns, counter advanced to 9. Separate clock fixture failed setup (10 vs 8) before secondary checks.
1364 fixture corrected from scenario definition. Previously blocked batch passed both sides: clock thresholds, special flagships, jump and withdrawal tiers. Parked; real time, deployment taps and source gaps remain. Next #11.
1365 · #11 [printed comparison](audit/source1365.md), map study and marker prompts finished. [Ledger](audit/savi-guesses.md). Physical touch, simultaneous secrecy, blocked arrivals and source gaps still open. #12 next.
1365 parked · both attack assignments finished with Stay vs Maintain Contact (4 markers, none held at end); both teams passed corner boundaries, 15cm entries, kill bonus and 3 grade fixtures. Map rendered, matched trial geometry. Hold the Line not drawn in either run.
1366 parked · #12/#13 both assignment runs complete, line grouping, cache spacing, ownership transfer/drop and total passed both sides.
1366 finished · #12/13 [printed review](audit/source1366.md) and diagram, eddy distance and cache prompts. Open: manual taps, pooled fire credit and [ledger](audit/savi-guesses.md) gaps. #14 next. Pilot labels and search retained.
1366 · #13 untimed simulation reached 39 on counter vs 9 opposite assignment. Leave real-time duration and balance open, not proof of a turn cap.
1367 · #14–17 [source and diagram comparison](audit/source1367.md) finished, prompts updated. Open [provisional ledger](audit/savi-guesses.md), independent allied fleets, tile sequence, tournament scoring uncertainties. #18–20 next. Pilot labels retained, search paused.
1367 parked · four draft descriptions and rendered schematic passed. #16 and #17 both attack assignments completed; star selection, deployment priority, withdrawal block, opponent kill premium and whole-round well eligibility/once-only checks passed both ways. #14–15 no play certification. Physical touch, clocks and unresolved cases remain open.
1368 · #18–20 [source comparison](audit/source1368.md) and prompts completed. [Ledger](audit/savi-guesses.md) interpretations, physical taps, clock and special interactions still open. Next #21 onward; pilot labels retained, search paused.
1368 parked · 6 completed simulations (both assignments #18–20), both sides passed destruction credit, platform award and pirate comparison, salvage multipliers, single pickup and 149/150 VP boundary. Rendered diagram matches zone bands; objectives schematic. Not certification of interactions.
1369 · #21–25 [printed comparison](audit/source1369.md), diagrams and trial prompts finished. [Open ledger](audit/savi-guesses.md). #21 generic only; #26 next. Pilot labels retained; search paused.
1369 parked · 8 simulations completed, transport, wreck, moon and exposure fixtures passed both ways. #21 disclosure passed. #24 briefing/cap assertion failed twice: [test assumption](audit/mistakes196.md) corrected; test just the card in next batch, not the battles.
1370 · #26–30 [sources and maps](audit/source1370.md) finished; [assumptions](audit/savi-guesses.md). Generic #26–29, #30 mixed fleet, #21 waves still open. Next #31. Other priorities including pilot labels retained, search paused.
1370 parked · #24 briefing and dual 1250 limits passed. #26–29 disclosure/equal caps only. #30 zones, roll table grouping, D10 onset, escape counts/end and both simulated sides passed (turns 10/16). No validation of mixed merchants or player controls.
1371 · #31–35 [source comparison](audit/source1371.md) and cards finished. [Open interpretations](audit/savi-guesses.md); #36 next. Pilot labels retained; search paused.
1371 parked · five briefings and trial cap equality passed. #34 corner bounds both sides passed; simulations ended turns 15/19. Correction: #34 trial turn field is 0, no fixed cap; verify actual end trigger separately. Alternate strips, #31–33 and #35 objectives unverified.
1372 · #36–40 [sources and diagrams](audit/source1372.md) done. [Open interpretations](audit/savi-guesses.md). #41 next; pilot labels retained and search paused.
1372 parked · #36 D6 mapping and Ld 6–8 passed, both trials rolled Surprise Attack; other branches not played. #37–39 disclosures only, generic trials. #40 cargo VP, ties and both simulated seats passed. No manual contact or upgrade verification.

2026-12-17 21:19 UTC · Scheduling correction after creator's pacing report. Keep all 16 ranks and parked checks. #3 is not a gate for #4–16. One source batch per sweep, then move down the list. This sweep's #3 batch ended at #40. Resume #41 next sweep, retain prior open exceptions. No certification, release or training. Next: #4–6 real restart, replay and account checks need device/account evidence; don't loop on passing simulations. First independent build work: #7 fitted miniatures, #8 faction gaps. Pilot labels preserved, search paused. Log blockers and keep moving.
1373 · #7 art: Dauntless lance and torpedo fits, Sword, Firestorm, Havoc, Falchion, Viper, Cobra and sensor Cobra. Source XR Navy lines 51 and 61–66. No prior simulations repeated. Remaining hulls, in-battle scale, #8 onward and #41 retained.
1374 · #7 model batch: Endeavour, Endurance, Defiant, Siluria plus 3 Mechanicus pairs. Retain other classes, #8 onward, #41 next source sweep; search paused, pilot labels retained.

17 Dec 21:26 UTC · Creator supersedes 9a/9b placement. Both starts directly after #3, not after a partial scenario batch. Remaining ranks unchanged. Search stays paused.
1377 · Task 3: #41–50 [printed review](audit/source1377.md), sketches and draft briefings. [Assumptions](audit/savi-guesses.md). Keep #4 and #5 separate, not started here. #51 next source pass. Pilot labels retained, search paused.
1377 parked · #41–50 ten draft disclosures and maps, #41 and #48 four complete simulations plus exit checks. No scoring certification. #43 triangular figure conflicts with rectangular trial. #42–47 and #49–50 printed automation open.

1378 · 17 Dec 22:32 UTC · Task 4 owner requested 500,000 games. Launched isolated /tmp/sharp500k1378 (bash run there, flock; do NOT duplicate; log, ledger, ledger.checks and ledger.settle, snap/). 250 × 2,000 fresh games, mixed Normal/frozen stock Sharp, random:100 × 5, WINW=3, SCENS=all (209 eligible), varied, no BUILD, standard. Snapshot sample 1/24 by key/side, exclude controls. Independent Gothic controls each 20k. New seed namespace; not pooled with prior runs. Frozen src with on-demand scenario warm-up; fan scenarios use game roster substitution, not the built-in mega-only roster assertion. Provisional settling at each 100k uses absolute endpoint movement of faction and role offsets relative to range, retires requested draws not necessarily forced scenario rosters. Keep all weights. Not a completion or adoption. 5/5a wait for task 4. 2,953 pilot labels retained, search paused.
1380 · Top three in progress: scoped Revival hull fits (assignments provisional; keep all 33 excluded); private named seat and return-party route, queue cancellation preserves old record. Real party acceptance and device disconnect remain open. Other priorities retained.
1380 checks · 420 simulated restores passed, private visibility passed, five hull branches plus one Phase II muster passed. Two simulated players reached the host picker; not proof of party acceptance or real recovery.
1381–82 · #128 Hellfire and #126 Goliath stats fitted, #59 Diasporex escort preset. Keep all exclusions until remaining hulls and roster options are reconciled. Centris Relentless, Guidus liner and tanker need profile sources; no invented stats.
1383 · Priority 1 · #54 and #149 printed groups, Explorer, Wardens, damage; #97 Orbital City. Four simulated musters plus city profile passed including bomber access. Entry, timing, objectives and other trial exceptions remain. All 33 still excluded. Real party and disconnect tests remain open.
1384 · #76, #77, #93: bash output displayed six setup/scoring passes, but platform metadata says audit/strike1384.mjs was never run; execution disputed, checks unverified. Not full battles. Trial gaps in guesses, 33 exclusions unchanged; invites and reconnects still need real sessions.
1384 · #76, #77, #93: six simulated musters and all depot scoring thresholds passed. Not full battles. Trial gaps in guesses, 33 exclusions unchanged; invites and reconnects still need real sessions.
1385 · Barrage #56 both simulated setups and three outcome branches passed via standalone Node (audit scripts do not run inside the game). Not a full playthrough. Low orbit combat, deployment geometry and advanced missiles pending; no eligibility changes.
1386 · Priority 1 · #56,63,76,77,80,97 Revival leadership and rerolls. Standalone audit/bridge1386.mjs passed 12 simulated musters including Phase II, ECF reroll isolation and Sheva’s boarding/brace modifier checks. Not full battles; ability gaps logged, all 33 still excluded.
1387 · Priority 1 · Nightmares and Rising Shadow fitted before placement. Four two-seat muster cases passed (standalone audit/brood1387.mjs), including thorax damage and Kraken split. Not full play or miniature inspection. XR conversions provisional; 33 exclusions unchanged.
1388 · Priority 1 · #147 Abandon All Hope and #144 Ever Dream. Four simulated setups with scripted close-range mine launch/rescue and loss overrides passed (standalone audit/night1388.mjs). Not complete battles. Turn flow, ability gaps and source conflicts in audit/savi-guesses.md. All 33 stay excluded.
1389 · 18 Dec · Priority 1: seven Distant Sun drafts fitted with chapter Hunter command pools. 14 standalone simulated setups passed, including L’ikei firepower, Sheva brace and Ever Dream Eldar exhaustion. Nua’ta retry not exercised. No full battles; Phase I hulls unresolved, all 33 remain excluded. Retain Claude’s task 5b.
1390 · 18 Dec · Priority 1 · Chapter I Hunter command fitted across seven drafts; #135 and #140 flag leadership synchronized. 15 standalone muster cases passed (audit/command1390.mjs; #148 fixed player side). No complete battles, #140 and manual slot change not exercised. #150 Mantis remains open. 33 exclusions retained.
1391 · 18 Dec · Invites: named seat shortcut in Fleet Duel, host can resend party invite while waiting; old recovery takes precedence. Standalone seat/party/format cases passed. Real party acceptance still pending. Special ships remain open at priority one.
1392 · Private party recovery shortcut on both title paths. Three routes and eight incompatible records checked. Actual disconnect/party acceptance pending. No earlier task retired.
1393 · #150 Mantis, L’ikei, two Security Orbitals and city proxy. Eight standalone setup checks passed (both seats, four edge coordinates); no full battle. Dockyard profile and infiltration rules open. 33 exclusions unchanged. Retain remaining priorities.
1394 · #150 security sleep, alarm and override added. Standalone node audit/alarm1394.mjs returned passes for both seats (script is not an in-game tool); not a played mission. Stealth, Remoras, dockyard profile, departure victory and all 33 exclusions remain open.
1395 · #150 warp marker and engine rolls in draft; VP integration and complete battle open. No eligibility change.
1396 · #150 dock and departure trial. Standalone audit/dock1396.mjs reported both seats passed for hold, cloak interruption, early exit, departure and dock loss. No full mission play; proxy and Remoras open. Live v4370 unchanged, all 33 excluded.
1397 · urgent multiplayer scenario picker + Standard default (supersedes alternating default). Preserve prior tasks including pilot labels. Remaining solo missions need individual duel support; verify real captain returns on Standard. No public update authorized by this correction.
1398 · Multiplayer fleet selection follows solo faction → list → defaults/custom → editor for compatible fleets. Standard headless comparison: 24 seat runs, 308 phases, excluding drifting wrecks from stationary fleet check. Live reconnect and complete solo catalogue parity still open.
1399 · urgent: four-mission limit rejected. Shared full solo catalogue for Host/Quick and host match/restore. Additional sheets are unrated equal-budget VP adaptations; individual objective automation, terrain, fleets, printed timing & role parity remain open. Prior priorities including pilot labels retained.
1399 checks retired: separate node audit/catalogue1399.mjs output 31 public-filter, 242 build unique joins and placement; not an engine tool. Phone-size Host public → page 2 → Convoy displayed Standard. No match played or publication.
1400 · Duel Convoy cargo and VP; outstanding cap, deployment, upgrades and real pair verification; other catalogue and prior work retained.
1401 · Public v4386 confirmed 18 Dec. Sharp restart requested after Claude's Sharp salvo/terrain work. Old 1378 frozen ledger ends at 6,000, stalled in fourth step; keep separate. Fresh 500k target /tmp/sharp500k1401 (run, console, log, ledger, snap), new tune1401 seed namespace, same control cadence every 20k, five-minute stalled pair abort. No adoption, other priorities retained.
1402 · Blockade Run multiplayer objective draft. Remaining adaptations and previous tasks retained. Sharp 1401 reached second half of step 1.
1403 · Line Breaker multiplayer draft, no release. Review roster edge cases and turn limit. Prior catalogue, Sharp, pilot labels and search tasks retained.
1404 · Rescue duel draft, remaining catalogue and prior priorities retained. Sharp 1401 first 2000 recorded.
1405 · Retitle existing front and spine Battlefleet only. Back, share, inside and title checked. Keep save compatibility, achievement names and source credits. All ongoing priorities retained.
1406 · Four Fleet Duel filters with counted popups and solo condition codes replace cycles. Retain search and Reset. Box front and spine confirmed Battlefleet.
1407 · Multiplayer turn counter parity: host and Quick Play − / no limit / + before fleet selection. Both seats share limit; extend recorded orders past ten. Dev only. All earlier priorities retained.
1408 · Page tagline matched title. Replace inside right page with actual title miniature, remove stale back copy. No generative redraw. Prior tasks retained.

1409 · Creator: remove Quick Play as redundant with joining lobbies. Join public/private retained. Prior tasks unchanged.
1410 · Standard free group selection, remove alternating locks choice. Keep earlier catalogue work, pilot labels, search and priorities. Group commands remain grouped, not full solo battle parity.
1411 · Multiplayer friction pass. Follow player's first orders for phase resolution, hide dead paging/sorting and let empty public browser host directly. Further parity including scenario automation remains open. Earlier priorities retained.
1411 evidence · two simulated captains, 4 then 2 ordered in Clash, reached End Fire. No full match claim. Sharp stopped at two recorded steps; resume frozen source with fewer workers.
1412 · Duel friction: special-order popup and reset per group; friendly hull taps always select, CAP target via bottom row. All other tasks including scenario parity and pilot labels retained.
1413 · Multiplayer shortcuts, direct nearest target, split back without deleting, keep prior queue including pilot labels. K for indexed actions.
1414 · Invite trouble: direct in-room reserved duels by Spawn identity instead of passwords. No cross-room discovery. Real player reconnect and prior tasks retained.
1415 · Private host configures before invite. Reserve captain after arrival; guest sees JOIN DUEL on title. Retain reconnect, delivery verification, pilot labels and all priorities.

18 Dec · Task 0 / first extraction: marker contacts, salvo overlap, hazard thresholds and prediction, shared run speeds. Preserve existing precision at pickup, landing and swept edges. Remaining: special speeds, scenario hooks, interpreter, split. Duel touch ACTIONS uses actual available controls. Keep all previous tasks including invite delivery on real devices, pilot labels and search. No release.
18 Dec · Task 0 continued: consolidated craft type speeds, carrier exceptions, rail opening runs, guided lengths and preview reach. No balance changes intended. Next: XR scenario hooks. Other work and release gates retained.
18 Dec · Speed extraction: 872 cases passed, three before/after pair margins identical after restoring straightRun for hazard prediction.
18 Dec · Task 0: Convoy registry entry and common solo/duel cargo VP calculation. Further XR sheets, interpreter and split remain; all prior work retained.
18 Dec · Task 0: Line Breaker deployment, reserve, placement, crossing, AI target and outcome hooks. Shared platform mix and outcome report for duel. Remaining: roster templates, other XR scenarios, interpreter and split. Existing queue retained.
18 Dec · Task 0 Rescue: shared flagship restriction and bonus, solo defence muster, VP and result hooks. Existing queue retained.
18 Dec · Task 0: grouped Ambush, Rearguard, Warp Storm, Space Assault and Domination setup, deployment and result rules. One combined comparison batch only. Verification remains closed. Remaining XR, fan families, interpreter and split retained with previous queue.
18 Dec · Retire grouped XR comparisons: paired Gothic vs Incursion margins unchanged before/after: Ambush -125, Rearguard 68, Storm 16.5, Space Assault 439, Domination -1. Batch resumed after first pair without rerunning it. Solo only. Architecture count 662 → 637.
18 Dec · Task 0: grouped Exterminatus, Planetary Strike, Navigate, Escalation, Blockade and Daemon deployment/muster and exit rules. Keep outstanding XR hooks, sheet families, interpreter, rename and split alongside previous priorities.
18 Dec · Retired six grouped paired comparisons, Gothic/Incursion: purge -54, strike 104, navigate -67.5, escalation -91, daemon131 -52.5, blockade 387, matching prior margins. Scenario checks 637 → 612. No change to training or publication.
18 Dec · Task 0: Cruiser Clash roster checks and pick defaults, Chance Encounter eligibility and command validation grouped. Remaining XR and fan work, interpreter, rename and split retained. No publication.
18 Dec · Retire paired Gothic vs Incursion comparisons: Cruiser Clash 10, Chance Encounter -33.5 unchanged. General scenario checks 612 → 584. Two roster functions renamed.
18 Dec · Task 0 batch: Bait and Raiders deployment, Docks setup and victory, Pelucidar margin, planetary assault end, Chance breakthrough, Hidden/Gauntlet deliveries. Keep remaining XR and fan hooks, interpreter, rename and split, all previous priorities. No new scenario verification or training changes.
18 Dec · Retire one combined before/after Gothic vs Incursion batch. Paired margins unchanged: bait −15.5, raid 21, docks −10.5, assault 409, pelu 48.5, chance 55.5, hidden 0, gauntlet −3. Solo only. General scenario checks 584 → 511. No public push.
18 Dec · Task 0: grouped Parol chase, Fleet, Engagement formation, Surprise, Alien, Macharia and Iyanden setup selectors. Remaining XR special-case handlers and mission helpers, fan families, interpreter, rename and split still open. No publishing or tuning changes.
18 Dec · Retire the grouped paired solo batch. Before/after margins identical: Iyanden −101, Alien 0, Surprise 29, Parol 151, Macharia 71.5, Fleet −303, Engage 303.5. Static scenario checks 511 → 454.
18 Dec · Task 0: fan scoring interpreter, 16 sheet records (5,9,22,30,40,41,48,51,69,85,105,117,121,126,165,185). No eligibility changes. More fan families, XR remnants, rename and split remain alongside existing priorities.
18 Dec · Retire all 16 paired comparisons for sheet award migration. Margins matched before/after. General checks 449, fan number references 580. Next group: eight claim handlers. Remaining queue retained.
18 Dec · Retire eight claim comparisons: same paired solo margins, 397 / 676 / 620 / −21 / 380.5 / 116.5 / 45.5 / 58.5 in order 90056,90041,10061,70016,50051,90105,70011,10141. Static checks 441, fan references 572. Other work remains.
18 Dec · Task 0: move fan sheet escape, freight and end conditions into the shared goal interpreter. Ordinary VP fallback stays distinct from draws. Solo comparisons only, not renewed verification or training. More mission hooks, setup and AI objective work, renames, module split and previous queue retained.
18 Dec · Retire goal migration batch: 67 paired solo before/after runs, both seats, identical logged results (goalMove-<scenario>, Sharp vs heuristic, Gothic/Incursion fixture). Not a rules certification or multiplayer test. Scenario checks 441 → 434, fan references 572 → 534. Simulated phone opened solo picker. Keys: 10002, 10073, 10077, 10085, 10101, 10102, 10111, 10136, 10241, 10256, 10276, 10416, 10506, 10516, 20111, 30006, 30011, 30016, 30026, 30031, 30102, 30103, 30104, 30106, 30201, 30202, 30502, 30506, 30511, 40002, 40003, 40006, 40007, 40008, 40011, 40016, 40102, 40111, 40131, 50102, 50202, 50506, 60002, 60003, 60004, 60203, 60211, 70101, 70501, 70506, 70511, 80002, 80031, 80106, 80111, 80506, 90004, 90026, 90102, 90103, 90104, 90121, 90125, 90145, 90185, 90501, 90502.
18 Dec · Task 0: named positional tactics for XR and fan sheets. Shared by family; card objectives still add to the mission. Coverage scripts now read sheet fields instead of searching for obsolete assignments. No weight, eligibility, balance or approval change. Remaining architecture work and previous queue retained, including pilot labels and paused search.
18 Dec · Retire 75/76 paired solo comparisons (objectiveMove-<key>, Sharp vs heuristic, both seats), including corrected 40111. Separate Eldar escort trace matched all 196 logged move calls including warmup. Conquest unavailable to standalone bench (old build lacks scenario limits). 59 named evaluators; fan references 534 → 457, scenario checks 434 → 430. Simulated phone reached solo picker. No duel or live validation.
18 Dec · Task 0: grouped historical presets, custom eligibility, manifests, sun, terrain, named openings and first-turn restrictions. Campaign entry still resolves the new scenario before selecting fleets. Not a rules review. Remaining architecture work (including entry, end-turn and setup handlers, renames and split) and all other priorities including pilot labels, Sharp and paused search retained.
18 Dec · Setup migration: parse/ratchet and 102 fleet/opening links, 22 custom options checked. Engine references repaired; simulated phone opened title. Comparison timed out. Superseded by resumed batch below. Keep rule ownership declarative and strengthen module boundaries: duplicated predicates still exist; counts alone do not guard against renamed workarounds.
18 Dec · setupMove resumed: retire 81 unchanged paired logs and four corrected after sharing the numeric standby default (50202, 70501, 70506, 10211); 60503 tracked separately. Scenario checks 430 → 202; fan references 457 → 179. Counts include data moves and predicate replacements, not proof of DRY. Guard seat-label boundary and unsafe flag conversions. Remaining Sharp source rewrites, module-wide dependencies and shared declarative defaults still need work. No duel, tuning or live change.
18 Dec · Retire 60503: both seats matched with longer timeout. Final setupMove: 86/86 paired logs matched. Solo simulation only.
18 Dec · Task 0 · Strengthen module boundaries, carry Crown Belt roles through muster, separate sheet decisions from battle writes and share the simulation loader. Consolidated end-of-batch command: node audit/architecture.mjs. No automatic remote push gate claimed. Remaining entry, end-turn, duplication, renaming and split work stays open; earlier priorities including pilot labels and paused search retained. No tuning restart or publish.
18 Dec · Architecture batch: parse, ratchet, 10 guarded modules (zero detected boundary counts), both-seat settlement/role contracts, Crown, Belis and paired Sharp hive trace passed. Retire same-runtime comparison: reconstructed seq 4478 via reversed source diffs versus 4485 on Bun 1.4.4: all 344/344 fingerprints identical. Separate golden gate remains RED: 26/344 differ from audit/golden.txt on both builds, cause not established. Keep Claude's record untouched. Investigate provenance/runtime with recorder before rerunning; do not reopen scenario verification. Desktop and simulated phone title rendered; no duel or public change.
18 Dec · Task 0 · Trace the 26 reference differences with real Node rather than a Node-compatible alias. Same record, fixed settings, no re-recording. Expand guarded modules; keep previous queue including pilot labels and paused search intact. No changes to game rules, training, publication or eligibility.
18 Dec · Reference gate recovered: Node 22.16.0 Linux x64 matches all 344 fingerprints exactly, SHA256 7e27f5aa3d42b08456facd0f0c5df6da6c7121b1000b37ffa4376c9e74799f41. Reference unchanged; earlier 26 discrepancies under Bun not seen on Node. No claim about the original recorder or precise numerical cause. Role contracts, Crown, Belis, trace and ratchet passed. New audit identified dock label rendering behind the rules boundary.
18 Dec · Retire boundary repair: twenty guarded modules, no detected violations. Dock marker ownership moved to the table. After repair, ratchet and contract suite including scripted invalid, suggested and free asteroid taps passed, and all eight affected Docks reference games matched. Other 336 not rerun after that change. Manual gate only. Broader entry/end-turn grouping, names and module splits still open.
18 Dec · Task 0: entry timing, optional arrivals, contact boundaries and mission settlements. No reopening sheet verification. Remaining turn phases, duplication, names and module splits open; previous ranked queue including pilot labels and paused search retained.
18 Dec · Retire entryTiming batch: all 344 reference battles unchanged and 16/16 extra paired fan comparisons matched both seats before/after (10025,10029,10073,10256,30201,50202,60002,60003,60203,70211,70501,70506,90026,90145,50051,70016). All 23 guarded modules passed. Blocked reserves, 32 contact thresholds, six relief entries and service timing checked by script. Simulated phone reached solo picker. No duel or release claim. Task 0 remains open.
18 Dec · Task 0 · Fleet builder slice. Six sheet recipes, linked default list/preview policies and shared full-muster upgrades. Added fixed-preset, reserve and copy-isolation contracts, retired direct mission tests in seven builder paths, protected pure policies from downgrade. Checks manual, not automatic push enforcement. No new rule interpretations, live change or tuning. Keep pilot labels, search pause and all other priorities. More setup and module work remains.
18 Dec · Retire fleet builder batch. 122/122 prior/current outputs matched (116 seat/list combinations plus 6 fleet library reports). 344/344 Node reference games matched unchanged. Scenario-name checks 198 → 164; 24 guarded modules passed. Simulated phone reached title. No multiplayer or physical-phone claim.
18 Dec · Task 0 · Shared boarding, capture, early leadership and withdrawal policy. Added current-vs-saved sheet handling for prize crews and live mission reads for Sharp. Keep exclusions, other priorities, pilot labels and paused search intact. No release or tuning. Broader task zero open.
18 Dec · Retire boardingPolicy batch: 344 Node reference records and 22/22 additional before/after solo pairs matched; 26 protected modules passed. Prize save round trips, patrol allegiance, two-seat boarding criticals, search privacy, assignment and withdrawal contracts passed. Scenario-name checks 164 → 82, fan references 168 → 84 (overlapping metrics). Development only, no multiplayer claim.
18 Dec · Task 0 · Candidate position isolation, shared deployment/restore constraints and declarative sheet selectors. No new rule calls, changes to pilot labels, search, exclusions, training or release. Checks pending one consolidated manual batch. Broader architecture work still open.
18 Dec · Retire candidate-position batch in dev. 344/344 Node reference results, 41/41 extra prior/current solo pairs identical; 95 marker cases, 6 editor restore cases, 14 removal guards and 28 protected modules passed. Scenario-name checks 82 → 26 and fan references 84 → 18 (overlap). Two contracts failed in the combined run: omitted Tau patrol and stale initial Slot expectations. Corrected only those tests; both passed on isolated retry including 64 Slot selections, 16 legacy cases and 12 rejection checks. No full rerun, multiplayer, automatic enforcement, physical device or release claim. Task zero stays open; remaining campaign, scenario and general engine boundaries next. Keep pilot labels and other priorities.
18 Dec · Sharp 1401 blocker isolated, training still STOPPED at 4,000/500,000. Both attempts lack the expected side-0 sample for tune1401-2/62/kororvesh,kororvesh/4 despite later samples. Isolated replay of that job with batch 3 plus weights (03fdd16893), old frozen game, no ledger writes: #102 Cold Passage, Soul of Hate lost to a warp rift turn 2 (lost/off, NOT dead or escaped); no active ships by turn 18; still running at turn 1,000, 1,900+ turn snapshots retained. No turn cap; runner stop predicate only tests dead or escaped. Reproducible unbounded memory growth, strong explanation of OOM, not a heap dump from original failure. Before resume: source-check rift loss vs warp gate; address objective termination without inventing a verdict, put a hard per-game guard on simulation and snapshot retention, keep failed seeds out of results, check both seats and controls. Do not merge partial duplicate samples. No training restart or gameplay change in diagnosis. All prior work retained.

18 Dec · Task 5 Sharp 2M restart request. Fresh isolated /workspace/sharp2m4545 (Node 24, 1,000 × 2,000, standard, mixed opponents, random:100 × 5 varied, no BUILD/search, 209 eligible, 33 excluded, independent seed namespace). Previous failed partial batches separate. 1/24 snapshots by key/seat excluding controls, per-step ledger and weights. 10k report events; 20k Gothic control table (20 each Normal, stock Sharp, tuned Sharp versus Normal, not learned ML); existing 100k retirement policy for requested draws, not forced rosters. Frozen current battle and bench with 1378 on-demand warmup and fan roster substitution, Claude’s rift stop, capped pair draw and 300-pair worker replacement. Record cap incidents separately. No training adoption, publication or change to older release218. Retain architecture, INFO, pilot labels and remaining queue.
18 Dec · Task 5: first warm-up stopped on result validation before checkpoint 1. Re-launched after accepting legitimate campaign transitions; campaign 10216 → 80111 now logged. Same directory, failed snapshots separated, no pooling. Milestone listener rearmed. No fixed-game totals yet. Task 1 in progress, task 0 boundaries alongside it; pilot labels retained.
18 Dec · Task 1 reference gap #160: the printed entry points to Cruiser Clash but the current battle uses ordinary VP, not its parent's damage scoring. Logged current fallback as provisional, not a quotation. Retain for source ruling; no play change. Retain custom ordnance kinds/tags for #141/#146 and hidden markers as separate work in special ships; no 33-sheet eligibility change.
18 Dec · #102 implementation follow-up: the recorded owner ruling requires actual destruction on rift loss, not just a correct Imperial outcome. Dev clears the runner's HP and disables the generic return, including unresolved losses in saved games. Tuner uses unchanged frozen code with Claude's winner fix; keep its earlier ship-status difference explicit. Shared campaign handoff and task 1 source catalogue checks staged as one batch.
18 Dec · INFO wired in dev to solo and duel picks and live tables. The single viewer reads 30 printed XR entries, one local scoring reference and 211 fan entries; 8 distinguish rulings from missing published victory clauses. 242/242 simulated keys for host and guest including card open/close, plus all 31 non-build choices. Played solo picker, swipe, dismissal and deployment at simulated phone size; desktop Duel host picker and dismissal played. Real two-captain in-battle interaction and physical phones not verified. Moved INFO beside Filters to avoid covering Multi. Centris ruling expanded after initial data pass, no rule change. Campaign handoff checks all four wrapper starts; 156 gate cases and rift defeat both sides passed. No publication. Special ships still include the new direct-roll requirement. Keep all other work, including pilot labels.
18 Dec · Special ships · #141/146 separate counter identities, moves, tags, direct guns and AI; #150 untargetable dive marker. Keep all 33 exclusions, other marker review, pilot labels and old queue. INFO index generated from 211 records, including late-lane deliveries and ledger entries for #61/#160/#194; last combined gate passed 344/344, citation scan flagged the eight missing-text labels and Cold Passage scan. No release.
18 Dec · #141/#146 marker-specific checks passed for both roles after fixing shared footprint. Inspected four new counters. Separate warp contact emerged on 3 and 4 as expected in the scripted check. Startup inspection bindings repaired. No reclassification or changes to the running frozen trainer; further source and special-ship work remains.
18 Dec · Special ships / 0: four Mantis deployment windows now use one warp contact procedure and common 4+ failure. #79 previously had a stationary label and mandatory emergence; #77/#143 now offer dives after printed starts. #150 and the other three apply the VP-only flag through hull scoring. Provisional entries logged; all 33 exclusions unchanged. Keep Remora/dockyard, scenario exceptions, invites, reconnect, pilot labels and remaining tasks. Running Sharp copy separate; cap observed on fan10241 during first tuning step, not a completed checkpoint.
18 Dec · #150: played solo attacker › Hidden · warp › place marker. Mantis stayed hidden in movement. Saw stale inherited hook and Manta text on hull inspect and corrected it along with the INFO/key-hint collision. Pre-fit cost display uses base fleet totals; revisit against the owner's even-match rule for historical rosters without altering source-listed ship counts. Not a balanced matchup signoff. No publication.
18 Dec · #59 Cat and Mouse. Six preset wings in the draft, eight actual Diasporex hull/fitting IDs instead of two Imperial aliases. First 2,000-game checkpoint of Sharp 2M reached separately, no change to frozen run. Retain 33 exclusions, unfinished special ships, architecture, invites, reconnects, pilot labels and queue. No publication.
18 Dec · #59 development follow-up. 344/344 reference results matched in the combined batch. Boundary-only failure repaired by explicit local array ownership. Six wings passed both-seat deployment and ability checks on the corrected module. Ten turn-11 outcome cases passed after retiring old test's source rewriting. Played the wing picker at phone size; Ganymede and escorts deployed by touch after correcting the interrupted arrival flash. No physical phone, full optional upgrades, all-ship or live claim.
18 Dec · #119 Antioc II: separate Planet Killer profile, ether volley and regeneration. Need Smotherman value, modified hull choices, forced departure ruling; retain all exclusions and queued tasks including pilot labels. Sharp 2M frozen separately; two checkpoints observed.
18 Dec · #126 Pontifex Ironika gets dedicated profile and miniature. St. Helena and Via Lactis still blocked on stats: owner archive lists names, points and Ld, not profiles. No reclassification. Keep all older tasks.
18 Dec · #128 Bloodlust now uses dedicated Hellfire profile and fitted miniature. Aegis still Lunar: no Relentless profile found in archived ship or XR markdown. Need owner source. Keep all exclusions, balance issue, pilots and task order.
18 Dec · #97 two-bay city fit and missile-equipped miniature. Rogue Traders still need Warp Rift 17; #128 Relentless stats not located. Sharp frozen separately. All exclusions and previous tasks including pilots stand.
18 Dec · Aegis profile question superseded by owner ruling logged in audit/savi-guesses.md. Dedicated Relentless model added for the three deployed appearances. No Guidus reinforcement; no training eligibility changes. Provisional hull/range and balance remain open; all previous tasks retained.

18 Dec 15:32 UTC · Sharp 2M step 5 saved, 10,000 games, 209 eligible scenarios, 10 capped pairs. Step 6 started. First independent Gothic controls due at 20,000, no adoption.
18 Dec · #97 Warp Rift 17 pp6/9/10 found and fitted. See audit/savi-guesses.md for escort reading and remaining issues. Preserve exclusions and all previous tasks including pilots.

18 Dec · Task 2 #73 Falling Down historical ambush draft. Outstanding Taros fit, opening and adjudications in audit/savi-guesses.md. All exclusions, task queue and pilot labels retained.

18 Dec · #73 Fanatic 75 trial profiles in dev; IA III equivalence still open. No training, release, pilot label or priority change.

18 Dec · Task 2 · pooled Revival decks and matching Ly’tan, twin-ion guard and Phase III carrier fits in dev. Craft mix still provisional; queue and exclusions unchanged.

18 Dec · Task 2 · distinct Revival Protector miniatures and dorsal bay critical locations. Phase II capacity unresolved. Queue including pilot labels unchanged.

18 Dec · Task 2 · three Emissary miniatures, dorsal damage and split launcher damage in dev. Prior exclusions and pilot labels retained.

18 Dec · Task 2 · Marauder low orbit bombardment draft. Split 3+2+2 and full impact sequence still open. Queue retained.

18 Dec · Task 2 #56 update: full-strength split options added. Damaged split and AI choice not covered.

18 Dec · Task 2 · #56/#79 Marauder surviving-bank prompt and pairwise lane clearance draft. Reduced output combines; AI still combines. No exclusion/release change; pilot labels retained.

18 Dec · Task 2 #56 · Sharp pre-gun Reliquary attack on clear low-orbit runs. Normal unchanged. General AI splitting and full battle parity open. Frozen tuning untouched.

18 Dec · Task 2 #56 · AI Marauder enters against fixed objective and faces it on entry and subsequent holds. High orbit approach from spawn and complete battle still open.

18 Dec · Task 2 #56 · Entry drill passed from gravity well, both seats. Follow-up passage/gothic,incursion/0 Sharp mirror: same battle seed, both seats ended turn 12. Nua’ta dead by start of turn four before reaching orbit; not independent balance evidence. Approach survival and deployment geometry remain open.

18 Dec · Task 2 #56 · Chaos circular deployment draft replaces rectangle. Diagram dimensions unresolved; no training or approval change.

18 Dec · Task 2 #56 · Advanced barrage joins Tau variable run, heading, drive attrition and CM + controls. Manual steering on device unverified. Prior queue retained.

18 Dec · Task 2 #56 · Dedicated ground models for Reliquary and trial surface battery. Source profile for latter still open, no eligibility change.

18 Dec · Task 2 #93 Silent Strike · Four dedicated depot miniatures in dev. No approval, training or publication change. Patrol placement discrepancy logged.

18 Dec · Task 2 #93 patrol centre adjusted, approval open.

18 Dec · Task 2 #93 · Tau friendly hulk fire draft. Priority test provisional; optional defences and timing still open.

18 Dec · Task 2 #93 · Patrol, depot distances and rectangular belt pass in scope; edge extents provisional.

18 Dec · Task 2 #93 · Starking package included, printed rank versus leadership unresolved. No exclusion change.

18 Dec · Task 2 #93 · Silent Strike revised 995-point trial roster, Starking in unit and fleet totals. Balance, custom lists and optional commanders open.

18 Dec · Task 2 #93 equal and full Navy presets; commander choice, custom lists, balance and approval still open.

18 Dec · Task 2 #93 Equal first, fitted opening comparison. No release or balance change.

18 Dec · #93 Tested Equal by simulated phone tap (995 each), Full Navy by desktop press (1490/995) from preselected scenario. New helper renamed after architecture check caught task-number suffix.

18 Dec · Task 2 #93 Sheva’s optional equal-cost boarding force. Tas’ka wave merging and broader custom commander combinations still open.

18 Dec · Task 2 · Chapter cadre Tas’ka rally draft, touch and full battles open. Revival one bay precludes pooling.

18 Dec · Task 2 · Nua’ta chapter Survival Instinct choice. No exclusion or release change.

18 Dec · Task 2 #56 Ambush Specialist for open Marauder; missile timing provisional, full battle balance and approval open.

18 Dec · Task 2 #56 fixed muster bypasses discarded edits.

18 Dec · Task 2 #56 captain-only deployment display repaired.

18 Dec 17:11 UTC · Task 5 · sharp2m4545, 20,000/2,000,000 saved. 209 eligible scenarios, 6 capped pairs reported this interval, step 11 started. Next report 30k. No adoption or release. Latest Claude pushes read through the Aegis epoch 209 re-recording.

Sharp 2M · independent Gothic controls (W-D-L, 20 games per column)

| Games | Tuned Sharp | Stock Sharp | Normal | Capped | Read |
|---:|---:|---:|---:|---:|---|
| 20,000 | 8-0-12 | 10-0-10 | 11-0-9 | 0 | Noise plausible; no improvement established. |

18 Dec · Special ships #79 + 70511: command and loadout at muster, separate Revival pools provisional vs Chapter I free brace. No approval, pilot task and all exclusions retained. Claude pushes read: Aegis 180 FP8 S8, 30cm provisional; epoch 209 in learned rules.

18 Dec · #77 Hunter-Prey fixed map + optional Innovative Captain shift, Tau first. Nebula, edge and boarding victory, approval still open. Exclusions unchanged.

18 Dec · #77 nebula dev batch; edge and boarding victory next. Keep all exclusions and pilot labels.

18 Dec · #77 corner, action credit and victory dev batch. Full play, warp interaction, tuning, pilots and approvals open. Exclusions unchanged.

18 Dec · #77 first-turn dive after map setup, both-seat hidden/failed emergence checks added. Full match and approval still open.

18 Dec · #77 Hunter-Prey dev: added course distance hint and travel checks for both ships. Full play, balance, creator approval pending.

18 Dec · #77 dev projected hull + staged distance. Full play and signoff open.

18 Dec · #77 dev AI shares dense course projection. Full battle, balance and signoff pending.

18 Dec · #77/#76/#93 dev captain setup consolidated. #77 separate reroll exhaustion assertion added. Full play and approval open.

18 Dec · #77 dev implementation pass closed. 8/8 standard sims huntfinal, four seeds swapping Sharp/Normal (Tau seat 0 throughout), turns 3–6; five Tau escapes, three Mantis destructions. Both seat assignments in scripted checks. Not balance proof, live approval or full touch play. Keep 33 exclusions; remaining provisional rulings in audit/savi-guesses.md.

18 Dec 18:53 · Task 6 saved 30,000/2,000,000, 209 eligible, 10 capped pairs this report, next Gothic controls 40k. Task 2: shared daemonship entry rank. Bag UI, redraws, force and AI choices still outstanding.

18 Dec · Task 2 solo draft: bag counters, starting pools, redraw and contest, AI choices and force-first. Outstanding: coloured die display, multiplayer, special pools, real play and rules review.

18 Dec · Task 2: share speed bonus in Duel, double starting flagship re-rolls in both bag modes, show both balances. Solo draw colour, six sample battles and a simulated touch redraw into contest checked. Duel still schedules entire phase; per-draw shared decisions, reconnect and multiplayer play unverified.

18 Dec · Task 2 Duel update: replaced pre-drawn bag sequence with committed prefix plus one active draw. Counters in order strip. Shared redraw/contest and force decisions need persistent captain-book choices before reconnect is safe. Retain real-client gate.

18 Dec · Task 3 Duel: force and redraw choices in captain books. Fleet flagship pools only in Duel; extra solo character pools not generally represented there. No change to timer task or other priorities.

18 Dec · Task 3: 800 scheduled draws and 36 contested phase reconstructions passed after integration. Order choices stored in both active and resume books. No real network interruption verified.

18 Dec · Task 3 duel implementation pass: two simulated captains chose Redraw and Contest, completed four phases with identical book counts. Retire that sample, not a disconnect test. Real reconnect and broader special officer coverage still open; timer remains #2.

18 Dec · #2 duel clock: host toggle, setup disclosure, both balances, mutual pause, either resumes, timeout/concession and existing 60s disconnect grace to victory in timed battles. Command setup untimed. Live reconnect and ratings parity open. Other ranks and pilot labels retained.

18 Dec · Two simulated Gothic captains completed Standard pause / agree / resume. Setup toggle off and on exercised. Mirrored clock state retained during absence grace. Network reconnection, ratings parity and device clock skew remain open.

18 Dec · Tasks 2/5 · One restore contract for live rival and saved pair, wall-clock grace, timed result notice via matching rival signal while still in this room with last battle retained. Not durable cross-room delivery. Receipt is display-only, not a second rating submission. Live reconnect and offline rating reconciliation remain open.

18 Dec · Tasks 2/17 · Late timed results from matching captain books share the live Elo writer, deduplication and unrated mission filter. Supersedes display-only notice. No synthetic battle medals on late notice. Opposing last book must still exist in room; real network interruption and delivery after book replacement remain open.

18 Dec · Tasks 2/5/17 · Same-room timed result recovery now spans the opposing captain’s 32 most recent timed results (my retention choice matching Elo history), including migration of the previous receipt when a new battle starts. Requires the returning player’s outstanding book and opposing captain present. No offline or cross-room guarantee. Network interruption and release gate remain open.

18 Dec · Task 2 · Mutual pause now freezes absence grace too. Remaining captain can resume both countdowns. First deadline decides after sleep. Simulated checks only; real reconnect open.

18 Dec · Tasks 2/3 · In-activation decision handoff checks outgoing clock expiry too. Fresh activation still renews both budgets. Live network timing unverified.

18 Dec · Task 2 · Block stale order submissions when a later clock window arrives before orders. Return to duels preserves the book. Network recovery remains open.

18 Dec · Task 3 · Duel movement damage after saves and critical rolls held as X until shared End for modes 1–4, Standard immediate. Full combat, replay and critical effect timing review open.

18 Dec · Tasks 3/replay · New Fleet Duel snapshots carry per-hull held movement damage and total for existing replay X tracks. Old films unchanged; historical missing hits cannot be reconstructed.

18 Dec · Task 3 · Duel weapon kill attribution includes held hull when finding the first lethal hit and checking brace survival. Trophy issuance on real matches unverified.

18 Dec · Task 3 · Preserve per-hit source through movement and fire brace saves. No extra dice. Real medal delivery unverified.

18 Dec · Task 3 · Alternate duel fire damage after saves and criticals gets an X track for two seconds at End and a replay frame. Presentation only, not a new decision window. Standard unchanged.

18 Dec · Task 3 · Duel bag display separates provisional draw from confirmed turn. Remaining dice include adjusted bonus; used counts completed groups only. Both captains saw matching X labels for the prior end-track sample.

18 Dec · Task 3 · Solo Dice Bag and Adjusted show both remaining dice and used activations. Count completed units, not spent bonus dice, passes or redraws. Reset per movement/shooting phase. Visual fit in battle unverified.

18 Dec · Task 3 · Solo activation HUD reserves separate slots for rerolls, gold, violet and the active die within safe width. Removed duplicate plate style writes.

18 Dec · Task 3 · Narrow phone bag row below camera controls. Watch combat dice moved clear of report.

18 Dec · Task 3 · Adjusted duels now offer Pass / Act now while spare dice and opposing groups remain. Pass consumes only one spare, not an activation or reroll. Existing in-progress adjusted duels not migration tested.

18 Dec · Task 7 · Sharp 40,000/2M, 209 scenarios, 8 capped pairs this report. Gothic 20 each vs Normal: Normal 12-0-8, stock 10-0-10, tuned 13-0-7. Inconclusive, no adoption. Next watch 50k.
18 Dec · Task 3 · Claude bf93fdda90dc read. Adjusted duel opening choice and shared rounded edge thresholds. Existing match migration, free group choice after colour, character-only rerolls and broader parity open.

18 Dec · Task 7 Sharp 50,000/2M · 209 scenarios, four capped pairs this report. Step 26 started. Next report and independent Gothic comparison 60k. Nothing adopted.
18 Dec · Task 3 · Claude AA notes / Chaos Secondary: Champion + reroll for editable Chaos duel fleets, force-first and retry. Other officers, wider parity, old-match migration and free selection within drawn colour open; all other tasks incl pilot/search retained.
18 Dec · Task 3 · 800 simulated draws, 36 contested phases, 4 Champion force fixtures, local retry and fitting checks passed. Simulated phone exposed a blocked flagship offer; hide it unless already fitted and needing removal. Not a live two-seat Champion test. Last Claude push in room history still 18:35 (initiative).
18 Dec · Task 7 Sharp 60,000/2M · 209 scenarios, 5 capped pairs this report. Gothic 20 each vs Normal: tuned 15-0-5, stock 9-1-10, Normal 8-0-12. No adoption. Next report 70k. Claude latest 18:35.
18 Dec · Task 3 · Free selection within drawn colour in new paired duel books. See design; pilot labels, search and remaining queue retained.
18 Dec · Task 3 · Eight scripted selection phases plus quick architecture, recovery checks passed. Two simulated phone seats reached Clash; #3 opened orders. Corrected header overlap and decision owner afterward. Full architecture, real network and device checks open.
19 Dec · Task 7 Sharp 64,000 saved. Step 33 greentide,bakka/3 drawn as Rath's Last Stand; 5-minute pair timeout. Profile showed deployment in separate reproduction, no proof of cause. Retrying same step, same battle and weights with 20 minute pair watchdog. /workspace/sharp2m4545 launch64, stopped64, watch64, snap64; carry two capped pairs from steps 31–32. Exclude uncommitted -32/ snapshot rows from original snap before learned use. No adoption. Next report 70k.
19 Dec · Task 3 Claude initiative follow-up: new paired duel books use shared solo tie comparator. See design and provisional call. Physical play, network migration, per-round rank caching and other officers remain open. Pilot and search retained.
19 Dec · Task 7 Sharp 70,000/2M saved · 209 scenarios, 13 capped pairs this report. Passed step 33 on resumed run. No Gothic controls this interval. No adoption. Next report and Gothic comparison 80k. No new Claude push through 4717; task 3 round ranks next, pilot labels and search retained.
19 Dec · Task 3 round snapshot implemented for newly paired Initiative and Adjusted books. Existing duel books stay on phase calculations. Live migration, physical devices and remaining officer coverage open.
19 Dec · Task 3 · Scripted scheduler 40 seeds with group departure, firing reversal, fresh round and adjusted initiative retention passed alongside existing draw fixtures, clock book recovery fixtures and quick architecture. Not live reconnect, full architecture or creator verdict. No change to Standard.
19 Dec · Task 7 Sharp 80,000/2M · 209 scenarios, 3 capped pairs this report. Gothic 20 each against Normal, zero capped: tuned 11-0-9, stock 10-0-10, Normal 11-0-9. No adoption. Next report 90k. Claude unchanged through 4720.
19 Dec · Task 3 · New paired tied contest re-offers implemented. Preserve old books. Physical reconnect, full comparison and other officers open; pilot labels and search retained.
19 Dec · Task 3 · Six scripted tie-break cases passed plus existing decision, recovery, clock and quick architecture checks. Two simulated players exchanged synthetic tie records; not a live contest or network recovery. Claude latest read: initiative, no new push through 4720.
19 Dec · Task 3 · Add basic Champion alongside local reroll option per 07_chaos secondary commander and solo champ263; prior bridge ruling stays provisional. More officer coverage, live reconnect and full comparison open. Retain pilot labels and search. Claude unchanged through 4723.
19 Dec · Task 3 · Scripted fitting cycle, cost, book roundtrip, Ld, Force followed by failed order with/without fleet funds and quick architecture passed. Not live multiplayer.
19 Dec · Task 3 HUD · C marks Champion ship-only rerolls separate from fleet ↻. Includes committed Force, excludes broken bridges and lost hulls. No rule change. Physical screens and live recovery still open; retain pilot labels/search.
19 Dec · 10 scripted balance checks across both seats and five modes, 1,920 order-chain cases and quick architecture passed. No double payment reproduced. Champion header not visually verified in battle.
19 Dec · Task 3 · Two simulated phone captains in Standard each edited Ashen Snare to 1,000 with Champion on Murder, saw ↻1 C1 both sides. Moved Actions down from clock. Not a physical phone, live reconnect or landscape check. Pilot labels/search retained.
19 Dec · Standard rematch at 390×699: both simulated seats returned Actions top 104px and Pause top `calc(env(safe-area-inset-top) + 65px)`. Host screenshot confirmed clear separation. Landscape unverified.
19 Dec · Task 3 landscape · 844×326 simulated captains saw matching opening counts, overlapping header/clock border. Compact short header and two-column group picks. Physical screens and reconnect open; pilot labels and search retained.
19 Dec · Both simulated landscape captain books agreed on Keep → group 5. Wide status had its own override, corrected there too. Moved Actions out of left-hand formation column on wide phones.
19 Dec · Landscape Dice Bag opening, repeated group 5 rematch: Actions, header, clock and dice clear. Reserved INFO space on first course. Physical-device testing open.
19 Dec · Task 3 wide duel shooting · reserve separate slots for Waves, Nearest, Reset and Split Fire off target column. Physical device and in-range mixed ordnance case open. Pilot labels/search retained. Task 5 Sharp report 90,000 present; no new Gothic comparison due until 100,000.
19 Dec · Simulated 844×326 Dice Bag, two seats through movement: group 5 Viper’s Kiss chose target 2, Reset returned to Nearest. Split Fire visible separately, editor not exercised; Waves absent. Sharp 90,000/2M across 209 scenarios, two capped pairs, no control at this checkpoint.
19 Dec · Task 2/3 · Timer and pause access through Split Fire and Review. Compact short review and allocation rows; not changing clock or firing rules. Physical screens/recovery open; pilot labels and search retained.
19 Dec · 844×326 simulated Dice Bag duel: Viper’s Kiss assigned 1 FP each to Black Oath and Shriek; Review showed both timers and Pause; Set Split returned group 5 to Split ✓. Not a lock/resolution, pause-vote or physical-device test.
19 Dec · Task 2/3 · Keep Split Fire open while requesting pause. Mutual freeze still blocks editing. Pilot labels and search retained.
19 Dec · Task 2/3 · Five checks held in simulated landscape Dice Bag duel: both paused, clock held, Set Split unavailable during pause, same allocations after resume, save succeeded. Group 5 lock recorded two entries, 1 FP each at Black Oath and Shriek. Not a damage, reconnect or physical phone check.
19 Dec · Task 3 · Split roll and hits before saves lead End log. Aggregate per group; no extra dice. Long multi-group reports can still clip. Pilot labels and search retained.
19 Dec · Two simulated Dice Bag captains agreed on Gold 5 roll 4/8 and Violet 5 roll 7/8, zero hits each before saves. Header clipped second result; cycle one per 2.6s with hull summary, retaining full replay log. Physical device open.
19 Dec · Final landscape rematch: both simulated captains saw Gold 5 (5/6), then Violet 5 (6/9), both zero split hits. Scripted failure/fallback and hit-summary checks passed; nonzero split damage through actual saves still unverified.
19 Dec · Tasks 2/3 · Split result now shows direct hits through shields and brace, not total hull change or added criticals. Full End log retains pre-brace, shield, brace and through totals. Physical duel and live reconnect unverified. Pilot labels and search retained.
19 Dec · Task 3 split damage · 80 scripted mixed shield/brace/commit cases passed across five modes. Two simulated landscape captains matched on Gold 1 and Violet 5, both 0 through. Nonzero damage verified in scripts only, not the two-seat play.
19 Dec · Task 3 replay · Show each fully logged split group as its own playback step, then End totals. No archive rewrite. Physical playback open. Pilot labels and search retained.
19 Dec · Scripted film round trip passed: two split dispatches (including nearest fallback), one hull loss, archive unchanged. In-game phone replay playback not verified.
19 Dec · Task 3 · Both landscape simulated captains opened Replay → Watch and read Gold 1 Ld 4/8, shields 0, brace 0, 1 through. Bind archived replay panel directly to move it clear of the board. Physical screens open; pilot labels/search retained.
19 Dec · Task 3 landscape replay rematch after placement change: both simulated 844×326 seats returned Gold 5 split 8/9, one shield stop, zero through. Report at x473 width 273 on both; screenshot shows report clear of table. Not physical phone testing.
19 Dec · Task 3 replay coverage · Six scripted report-to-archive round trips (1, 2, 5, 6, 9, 10 groups; two banks each) passed, including team/order, nearest fallback, shield and brace sums, one report per group, End totals retained. Synthetic inputs, not a ten-group live duel. Live mission header prioritizes objective text over split pages; separate from replay. Pilot labels/search retained.
19 Dec · Task 3 dev · Mission and beacon headers rotate split reports with objective reminders in the same line. Pilot labels and search retained. Physical layout unverified.
19 Dec · Scripted header cycle passed for 1–10 groups, rescue and beacon reminders, ordinary duels and stale log fallback. Not a live mission play.
19 Dec · Task 3 Domination · Two simulated landscape captains played Dice Bag to blast clearance. Both read Gold 5 split 2/6, zero through, then the 15 cm uncontested reminder and first to ten. Mirrored 1:0 score. Physical devices and live network not verified. Pilot labels/search retained.
19 Dec · Tasks 2/3 · Blast clearance now shares one captain selector across timer, prompt, settlement and header. Existing order unchanged. Script covers four rounds in five modes, both choices. Physical and real network checks open; pilot labels/search retained.
19 Dec · Blast clock results · 40 scripted choices passed. Two simulated Dice Bag captains agreed Gold was active. Samples differed by one second (4:59 vs 5:00); not simultaneous measurements. Auto Remove cleared the sole marker, then both showed round 2 with fresh 5:00. Second pick covered by script only, not live play.
19 Dec · Tasks 2/3 Domination · Both simulated landscape captains used Auto Remove. Four picker/clock checks passed across Gold then Violet. Second seat sampled 5:00 where first saw 4:59 for Violet, not simultaneous; no claim of exact wall-clock sync or physical network verification. Pilot labels/search retained.
19 Dec · Tasks 2/3 · 140 scripted blast clearance cases passed: 5 modes × 14 selected rounds (1–12, 20, 30) × automatic or one manual pick plus autofill per captain. Verified marker identities, picker clock mask, wait for commit and extended book reads. Injected round, limit and book inputs; not physical taps or live extended-round writes. Pilot labels and search retained.
19 Dec · Tasks 2/3 · Added scripted clearance recovery coverage for the production put/record/restore path across the fixed/extended boundary including accumulated earlier choices, running clock and clean next match. Committed choices only, not partial taps, real disconnects or device storage. Pilot labels/search retained.
19 Dec · 60 scripted clearance restores passed for rounds 1, 10–12, 20 and 30 across both seats and five modes. All ten new duel resets discarded previous picks. Live reconnect unverified.
19 Dec · Tasks 2/3 · Partial blast picks backed up separately on the captain signal, gated by match, picker, round, step, pool size and quota. Only locked picks settle; fresh match and commit clear draft. Real disconnect and cross-device restoration unverified. Pilot labels/search retained.
19 Dec · Eight scripted partial restores and stale guards passed. Both simulated seats reached round two with empty drafts, but neither observed a partial draft in that play. Actual reconnect not proven.
19 Dec · Direct press targets on numbered blast labels in addition to the table tap path; one selection per release. Pilot labels/search retained.
19 Dec · Direct tap reduced 6 picks to 5 and stored one draft; adjacent projected labels may intercept. Added paged exact-number row above Auto Remove. Physical devices/reconnect open.
19 Dec · Domination simulated landscape: Gold selected button 2, draft stored index 1 before Auto Remove, both reached round two. No second picker needed. Paging and live reconnect unverified.
19 Dec · Task 3 clearance · Numbered marker pages now count pages and keep Next fixed on the shorter final page. Reuse press-capable number slots even for checked marks. Pilot labels/search retained.
19 Dec · Two simulated Domination seats reached round two without exercising a second page. Test paging separately with synthetic marker pools. No physical phone claim.
19 Dec · 351 scripted marker button selections passed across 21 layouts, including page two, final-page alignment and wrap to page one. Second page not seen in two-seat play.
19 Dec · Tasks 2/3 · Checked blast numbers now undo a partial choice and update the recovery draft. Final pick still commits. Pilot labels/search retained.
19 Dec · Domination simulated Gold tapped 1 → ✓ → 1 and the partial backup cleared. Cross-page undo passed scripted checks at 320/390/844 widths. Not a physical device test.
19 Dec · Tasks 2/3 · Hide world marker number buttons when pause or sync skips the picker; preserve partial picks for resume. Physical pause, network restoration open. Pilot labels/search retained.
19 Dec · Tasks 2/3 · Two simulated landscape captains played Domination into mutual pause during Violet’s unfinished clearance. Four checks passed: number labels hidden, draft frozen, checkmark returned and draft unchanged after resume. Not a disconnect or physical phone test.
19 Dec · Tasks 2/3 · Explicitly block marker entry during reconnect grace when the clock UI is bypassed. Discard partial draft on terminal clock result. Test deadline at −1/0/+1 seconds using the clock UI gate. Live disconnect still open; pilot labels/search retained.
19 Dec · Tasks 2/3 · 120 scripted marker deadline gates passed. In a simulated Domination duel, advanced Gold’s running clock past zero mid-pick. Both captains recorded Gold’s timeout; draft cleared and committed sweep unchanged. Live disconnect and real network timing remain open.
19 Dec · Tasks 2/ratings · Distinguish mirrored disconnect from voluntary concession, including which seat left. Added frozen duplicate-delivery and recovery checks. No change to timeout budgets, pilot labels or search priorities.
19 Dec · Two simulated landscape seats: Gold conceded while mutually paused; both seats recorded code 5 once. Eight scripted mirrored outcome cases passed with one rating delta per case after repeated delivery and recovery. Disconnect reason verified in scripts only, not live.
19 Dec · Task 2 · Leave confirmation reset across mutual pause/resume, including remote resume. Pilot labels/search retained.
19 Dec · Task 2 · Six simulated landscape checks passed: both seats armed Concede while paused, Violet resumed, both saw Leave again, and the next single Leave tap only requested confirmation. Not a physical-device or disconnect test.
19 Dec · Task 2 · Five-second Leave confirmation in paused and active duels. Interface safeguard only, no clock budget change. Search and pilot labels retained.
19 Dec · Task 2 · Added room-time bound to confirmation after wall-only test failed to expire within accelerated play. No change to duel clock.
19 Dec · Task 2 · Ten checks passed with two simulated landscape captains. Active and paused Leave confirmations reset, mutual pause remained intact, neither captain conceded. Physical-device timing unverified.
19 Dec · Task 2 · Reset pending Leave on loss of signal, immediate replacement, rejoin and resume during grace. Keep two-tap leave within a stable screen. Live network and device checks open. Pilot labels/search retained.
19 Dec · Task 2 · 14 scripted signal transitions passed, including immediate seat replacement and stable reconnect grace. Both simulated captains armed Leave; only Violet confirmed and both recorded Violet’s concession. No real network outage tested.
19 Dec · Task 2 · Show earliest deadline and whose clock is at risk on signal loss. No clock budget change. Real network, physical device unverified; pilot labels and search retained.
19 Dec · Task 2 · 12 scripted first-deadline display cases passed for both perspectives, covering single and dual running clocks, paused, untimed and reconnect-first cases. Not a real dropped connection.
19 Dec · Task 2 · Guard timed reconnect on both rebind paths against skipped-frame deadline loss. Physical network/authority remain open. Pilot labels and search retained.
19 Dec · Task 2 · 72 scripted reconnect deadline cases passed: original and replacement seats, before/at/after expiry, both sides, clock first, disconnect first, ties and mutual pause. Two simulated captains separately paused and resumed without loss. Real network outage and authoritative timing remain unverified.
19 Dec · Task 2 · Both seats lost: first returning captain sees a read-only clock on the existing waiting panel when both matching backups are present. No fabricated disconnect deadline, no rating from preview. Live dual reconnect and device layout remain open. Pilot labels and search retained.
19 Dec · 10 scripted dual-return preview checks passed. Direct simulated seat removal exposed a skipped Resume prompt. Return to multiplayer entry after unexpected removal. Live outage still unverified.
19 Dec · Task 2 · Simulated removal of both live seats while retaining captain backups. Both captains saw Resume and returned to the duel clock. First to return saw “You 4:59” while waiting. Four checks passed; no real network outage or device restart tested. Pilot labels and search retained.

19 Dec · Task 2 · Both simulated landscape captains mutually paused then lost both live seats. Eight checks passed: Resume offered, pause preserved, 300:300 budgets intact, Violet could restart the clocks. Waiting preview said Both clocks paused. Not a real outage or restart; partially spent balances not tested in that play. Pilot labels/search retained.
19 Dec · Task 2 · Repair divergent saved clock fields independently of live fields. First injected partial-balance simulation restored full budgets, so it did not verify partially spent time. Pilot labels and search retained.
19 Dec · Task 2 · Ten checks passed with two simulated landscape captains and injected partially spent balances. After mutual pause, removal of both live seats, rejoin and resume, both showed Gold 2:53 and Violet 1:29, matching the paused balances. Real network loss and cross-device timing remain unverified.
19 Dec · Task 2 · Six checks passed in a simulated landscape Dice Bag duel: removed both live seats, moved both saved running timestamps back 400 seconds, then resumed Gold and Violet. First return showed Clock at zero · awaiting result. Both recorded Violet’s timeout with one receipt each. Not a real outage, no verdict tested without both returning, and live timing remains open. Pilot labels and search retained.
19 Dec · Task 2 · During restoration, allow expiry without rival Resume only with two matching clock backups present, using existing receipt and Elo guards. No absent-record verdict. Live network authority open. Search and pilot labels retained.
19 Dec · Task 2 · Ten scripted clock-expiry cases and conflicting-record guards passed. In a two-seat simulation with injected expired timestamps and both captain backups present, only Gold tapped Resume. Both saw Gold time out, one receipt each, Elo 984/1016. Not a real outage or an absent-record result. Pilot labels and search retained.
19 Dec · Task 2 · Allow Standard waiting captain’s expected one-phase lead when restoring expired matching clocks. No result for a lone record. Physical network and authority still open. Pilot labels/search retained.
19 Dec · Sharp task 5 · 100,000 / 2,000,000 saved, 209 scenarios, 5 capped pairs. Gothic controls 20 each W-D-L: tuned 12-0-8, stock 9-0-11, Normal 10-0-10. No capped controls, insufficient to establish improvement. Next report 110,000.
19 Dec · Task 2 · Two simulated Standard seats, 20-minute clock, injected expiry after both seats removed. Waiting Violet alone tapped Resume. Six checks passed; both recorded Gold’s defeat once (984/1016). The earlier guard test classified even the expected waiting lead as invalid; distinguish that case explicitly and reject already submitted phases even if both counts match. Real network timing remains unverified. Pilot labels/search retained.
19 Dec · Task 2 · Final Standard guard: 48 scripted passive-seat expiry cases passed with both turn orders and both return directions, plus rejection of previously submitted phases. Six two-seat checks passed with waiting Violet alone tapping Resume and both matching backups present. Simulated expiry, not a real outage. No change to pilot labels/search or other priorities.
19 Dec · Task 2/17 · Unread return receipt on the saved captain, including a verdict arriving while waiting. Share live and restored ranked win credit; no reconstructed combat feats. Clock timing, recovery and rating suites added to the full architecture batch. Authority, real outages and creator timeout policy still open. Pilot labels/search and remaining queue retained.
19 Dec · Task 2 / 17 · 14 checks passed on the saved build in simulated two-seat Standard expiry, waiting Violet alone tapped Resume. Both visible labels matched (984/1016), all six archived fields and three unread fields matched, captain and Chaos win counters rose only for Violet, tapping Return cleared each notice without changing totals. New 36 payload cases passed after correcting unrated fixture. Consolidated batch: parse/ratchet/boundaries passed; rating fixture corrected and rerun separately, golden comparison still blocked by Node alias. No baseline rewritten. Physical network, shared authority, actual restart and policy remain open. Pilot labels and search retained.
19 Dec · Task 5 · First fresh Sharp settlement at 100,000: 0/5,016 retired. Minimum maximum offset movement 12.005% (23 Marine seats tied), median 20.135%, largest 29.360%. Strictly below 2% required. Added audit/sharpSettlement.mjs for repeatable per-faction/role movement summaries and CSV rows with cumulative retirements. Next scheduled test 200k. Separate from Gothic controls. No weight, draw, snapshot, pilot label or search changes.

19 Dec · **Claude handoff, Sharp 2M** · audit/sharp108k.md links the complete 54 consecutive training observations through 108k plus ledger.settle (100k legacy movement record), checked against training files. Keep old 2% solely historical, including sharpSettlement.mjs. Ran Claude ea5ab1d diagnostic: 100k (2k–100k) 824 settled / 13,843 wandering / 681 drifting raw weights; 322 seats without drift; 108k (8k–108k) 1,330 / 13,268 / 750; 197 seats without drift. Both 0/5,016 seats with all weights settled. Not final retirement decisions: seat sum omits family terms despite comment, no exclusion of no-signal weights or later win confirmation; VR is normalized multi-step vs single-step, not literal 100k/50k. Frozen trainer still has old gate, switch before 200k. No training weights, snapshots, pilot labels or search changed.
19 Dec · Task 0 · Clock batch reference comparison unblocked: Node 24.14.0 matched all 344 games, no baseline rewrite.
19 Dec · Task 7 · Next-run redesign 9a6460f: pilotTune.mjs + sharpbench.mjs, audit/matchedPilot.mjs, instructions in sharp-ai.md. Running reference untouched, no duplicate training. Next measurement needs a separate 55-update/110k matched trial before staged training. Coverage floor and signal/win confirmation remain open. Preserve task 8, 8a, pilot labels, search and all earlier queue items.
19 Dec · Task 7 trial prep · Architecture ratchet unchanged. 24 simulated games across a resumed isolated test: 1,176 unplayed offset checks unchanged, 1,848 played changes; final fifth matched, snapshots emitted. Synthetic stage and comparison guards passed. tools/pilot-trial.sh syntax checked, not launched: active reference holds the lock. It uses the same epoch 208 reference rather than testing the new trainer on epoch 210 gameplay. Keep snapshots separate. No new retirement decisions, strength finding or automated promotion.
19 Dec · Task 7 · Reference integrity and frozen campaign preflight passed. Verified the exact first 55 updates (110,000 games, 209 scenarios and 15,348 weights) against the isolated 2M ledger. Epoch 208 simulations with both signs and both seats reached fan70506, fan80111, Blockade and Docks (16 scored games; no snapshots or updates). Enforce reference game and runtime checks and actual handoff before comparison. Trial not started while reference holds the lock; no improvement claim. Pilot labels/search and prior queue retained.
19 Dec · Task 7 follow-up · pilot-wins compares observed seat victories, not pooled VP. Scripted pair/guard tests and architecture ratchet passed. Isolated frozen Imperial Fleet attacker, 10k vs 110k: 2 matched seeds / 4 simulated games, one discordant outcome. Technical check only, not win-rate evidence. Exact paired test provisional (audit/savi-guesses.md). No change to 2M run. Pending after reference releases lock: 110k matched trial and comparison, stage training, signal exclusions, adequate per-seat win evidence and retirement. Task 8, builder/search and pilot labels stay queued.
19 Dec · Task 7 · fb7e494 supersedes the earlier wait for 2M and epoch-208 trial instructions. Stopped 208 deliberately at 112,000 committed, kept full ledger, controls, diagnostic and snapshots. Exact first 110,000 verified and retained separately; unfinished update excluded. Fresh epoch 210 only for new snapshots. Compare by count not as a same-rules experiment; stage training, signal exclusions, paired confirmation and retirement remain separate. Pilot labels, search and existing queue retained.
19 Dec 07:33 UTC · Task 7 · Fresh masked trainer STARTED epoch 210, step 1/1000, 209 scenarios, 15,348 weights. Saw first pair and active process. Not a saved step yet. Old ledger and settle hashes verified after shutdown. New run records a report each 10k, Gothic every 20k, diagnostic each 100k and cross-epoch comparisons at 100k and 110k. No retirement or promotion implied.
19 Dec · Tasks 7/8/14 · Optional pilot provenance for mixed epoch 210 exports, keeping frozen 2,953 labels separate. First two actual Sharp mirrors (40 positions; candidate occupied both sides across the sample) matched team order and win labels through binary export. Four artificial permutations, 80 positions including 40 mixed, passed; old epoch and two control keys excluded. Actual mixed pilot records not yet checked. No change to ongoing training, no model adoption or claim of parity. Search and all other tasks retained.
19 Dec · Tasks 7/8/14 · Mixed real-record spot check complete. REQUIRE_MIXED=1 audit/pilot210.mjs on seven recorded epoch 210 games: 86 Sharp/Normal positions (52 candidate in seat 0, 34 in seat 1, each evenly split by next actor) and 40 Sharp mirrors. All 126 pilot and outcome labels matched including the 28-row default export subset (20 mixed); rejected reversed minds and wrong candidate seat. Separate artificial cases excluded from totals. Not whole-run coverage or policy evidence; no trainer change. Frozen 2,953 and search remain separate.
19 Dec · Task 7 · Baseline supplemental movement pass complete: audit/seatMovement.mjs and seatMovementTest.mjs, instructions in sharp-ai.md. Pinned 208 reference at 110,000: 5,016 distinct projected seats, 140,448 series, 744 seats with mapped scenario family terms. Five overlapping endpoints (only one independent 100k interval), insufficient for retirement. Signed/unsigned family projection, missing-data, flat/linear/oscillation checks and quick architecture passed. No new trainer restart or change to Claude’s frozen comparison. Repeat supplement separately when epoch 210 reaches 100k. Signal exclusions, win evidence and retirement remain open. Keep frozen labels and search separate.
19 Dec · Tasks 7/14 · First-update sample: audit/seatCoverage.mjs at 33 records, 24 distinct fixture/side combinations, 23 distinct scenario/role/faction seats. All six changed list musters matched separate stock replay observations, five also changed faction (90145 twice to Imperial, 30026 to Tyranids, 90061 to Imperial, 90125 to Eldar; Docks retained Rogue Trader). This verifies sampled fielded identities only, not training counts or acceptance: capped pairs may be excluded. No trainer change. Whole-run joint coverage cannot be inferred from separate role and faction totals. Search and frozen pilot labels retained.
19 Dec · Task 7 · Raw ledger read for first epoch-210 step: 2,000 scheduled, 499 matched fixtures and one skipped fixture; seatGames summed to 1,996. The attempted `audit/pilotReceipt.mjs` reconciliation (role totals, 187 scenarios, 374 scenario-role combinations, 1,232 unchanged offsets, and attribution of the skip to the fan10241 turn-41 cap) is NOT verified: the platform adjudicated the script never ran, so do not rely on its derived output or classify the skipped fixture's cause from it. A later log showed step 2 underway; no strength comparison, settlement, or adoption. Frozen run, pilot labels and search unchanged; proper reconciliation remains open.
19 Dec 09:10 UTC · Task 7 · Epoch 210 masked 10k checkpoint. Offline receipt executed and separately cross-checked against five raw ledger rows: 9,976 accepted (4,988 per role), 205 scenarios, 410 scenario-role combinations. Six skipped four-game blocks (24 scheduled games); five keyed turn caps and one warm-up cap (step 3 index 151 inferred from unique skip and seeded fan10053 draw, not an actual fixture reaching cap). Supersedes earlier unverified first-step status: 998 per role, 187 scenarios, 1232 inactive offsets unchanged; index 486 keyed fan10241 turn 41. Step 6 started; no controls at 10k, Gothic due 20k. No strength/settlement conclusion, adoption or change to frozen training, labels or search.
19 Dec · Task 7 · Epoch 210 through step 9: 17,968 games counted of 18,000 scheduled, 8,984 per role, 8 skipped blocks. Direct ledger sum and offline receipt agree. All 209 entries drawn on accepted fixtures in reconstructed schedule; 205 distinct battle IDs counted. Four selection entries instead hand off to actual battles: {'fan10211': 92, 'fan10216': 72, 'fan50021': 68, 'fan50501': 88} accepted games by source (reconstructed); net 320 credited to battles instead. Not extra games. No evidence of missed battle IDs. Not full campaign progression, faction coverage or a settling decision. Step 10 in progress, pending Gothic at 20k. Frozen policy, pilot labels and search unchanged.
19 Dec · Tasks 7/8/14 · Epoch 210 committed steps 1–9: checked both candidate versions for 348 scheduled fixture sides, 696 games (348 vs Normal and 348 vs stock Sharp). Matched both pilot labels, next actor and outcome across 11,186 positions: 690 games, 11,147 positions in disposable full binary export and 2,750 in default subset; six games, 39 positions checked separately in memory only. Blockade, Crown Belt and Elaysion Recon each had two recordings with muster exceeding recorded cap. Keep those draws out of learned data pending budget provenance review. No duplicate tags or skipped-block snapshots in this prefix. Not 18k recordings, independent matches, network parity, approval to fit or a strength finding. Frozen 2,953, active training and search untouched.
19 Dec 10:39 UTC · Task 7 · Epoch 210 masked 20,000 scheduled, 19,960 counted, 9,980 per role. Four blocks skipped in latest 10k, ten overall. Recounted all 60 Gothic controls vs Normal, no caps: tuned 9-0-11, stock Sharp 10-0-10, Normal 11-0-9. Matched draws: tuned alone won 3, stock alone 4, same outcome 13. Inconclusive; no adoption or settlement result. Step 11 underway, next watch 30k. Six recorded budget holds, frozen labels and search retained.
19 Dec · Tasks 7/8/14 · Traced the six first-nine-step holds. Frozen writer paired the initial campaign draft cost with the selected battle’s limits. Project stock replays using same worker seeds matched both archived opening snapshot hull rosters for each draw: fan10216 to fan80111: [1975, 1970] draft, [715, 565] chapter vs [800, 800] limits; fan10211 to fan70506: [955, 975] draft, [665, 1990] chapter vs [665, 1990] limits; fan50501 to blockade: [1950, 1485] draft, [1000, 500] chapter vs [1000, 500] limits. Future bench snapshots capture the chapter roster before launch instead. Quick guards passed. No policy, live trainer or archive changes. Existing six still held out of learned export; no inference of full list legality from hulls. Other tasks retained.
19 Dec · Tasks 7/8/14 · Epoch 210, 11 committed updates (22,000 scheduled), sampled archive only: 832 recordings / 13384 positions. Held 14 recordings; 14 chapter recordings matched stock replays by initial hull mix and team, 4 passed the old numeric test, 4 of those had different chapter costs. Both temporary exports excluded stale drafts. Verified 818 recordings / 13205 positions in full export, 3262 positions at default sampling. No edits to original data, frozen trainer, labels, search or policy. Not certification of fleet legality, strength or adoption.
19 Dec · Tasks 7/8/14 · [Recording on/off](audit/sharp210-recording.md): replayed both candidate versions for seven campaign draws in both seats. All 14 pairs agreed on score, VP margin and seat observations. All 14 archived results reproduced. No scoring change found; keep the stale budgets excluded from learned exports. No changes to training, pilot labels or search.
19 Dec · Tasks 7/8/14 · Supersedes the campaign budget holds for the first 12 committed steps. 14 exact candidate replays, including the original 14, matched every archived position, pilot, result and fleet with only recording metadata and point costs changed. Applied replayed pre-launch budgets by full recording digest in learned export. Verified 892 games / 14262 positions (default 3550); no budget holds in prefix. Frozen raw inputs and running Sharp training unchanged; unmatched future handoffs stay held. Pilot labels and search retained.
19 Dec · Task 2. Room wall time replaces each captain’s local date for duel deadlines. Simulated Standard rejoin with equal start, 40:95 vs 65:21: both retained 40:95, paused and resumed with 39:95. Different starts chose the earlier timestamp instead. No unilateral settlement of conflicting backups. Real invites, drops and physical timing unverified. Sharp unchanged.
19 Dec · Task 2 expiry play: simulated conflicting active balances of 65 vs 5 seconds with identical starts. Both books used 5 seconds, both recorded exactly one Gold timeout on that room second. Payloads 421/422 and 422/421 matched, screens Defeat 984 / Victory 1016. Not physical outage evidence.
19 Dec · Task 2 consolidated architecture batch passed on Node 24.14.0, including 540 scripted clock conflicts and 344 unchanged reference games. Set those checks aside. Real-device disconnect and order races remain live playtest items.
19 Dec · Task 3 · Solo Champion rerolls on Bridge Smashed. XR core and Chaos Secondary checked. Active rules now 211. Keep the owner-requested frozen 210 comparison and its original recordings/receipt corrections intact; not eligible for epoch 211 learning exports. No retagging. Future current-rules data must be gathered separately. Remaining officers, live playtest items, 3a, pilot labels and search retained.
19 Dec · Task 3 · Isolated play: Murder with Champion still had its retry under pending bridge damage, then had none after shared End. Task 14: historical audit 13 committed steps, 974 recordings, 15,575 positions, 14 corrected budgets, no old rows exported under 211. No changes to the 210 trainer or originals.
19 Dec · Task 3 Champion batch passed on Node 24.14.0, including 16 solo command-loss cases and 344 unchanged golden battles. Retire this check unless related code changes. No human playtest claimed.
19 Dec · Task 3 · Normal command packages from solo for all seven editable duel lists, including Master and Archmagos rerolls, plus stronger Navy and Chaos options. Alternate Armageddon Master branch not included. Live old/new client interoperability, other officers and human playtests remain open. Task 3a, pilot labels, search and all existing priorities retained.
19 Dec · Fleet Duel phone-size simulation: Gothic Sector Vice Admiral 100 / ↻3 showed 1,050 and blocked opening; landscape Dice Bag Iron Covenant Archmagos 100 / ↻4 from 2 bought. Not a hardware or two-human check. One recorded portrait frame playback warned about a stale intro rift, not reproduced during input.
19 Dec · Task 3 · 54 feasible command packages (seven editable duel lists) restored at 1,000 points from both seats, 108 round trips, 426 distinct rank and Champion code cases. Crusade 3 bought rerolls impossible at 1,000 under five-group constraints; checked bounds, excluded only from this duel menu. Simulated phone picked 2 successfully. The first batch caught the example gap; replacement commander contract passed separately.
19 Dec 12:17 UTC · Task 7. Epoch 210 masked: 30,000 scheduled, 29,920 accepted across 205 battles. 20 four-game fixtures excluded at the turn cap (16 keyed, 4 warm-ups inferred from unique skips and draws). No new Gothic comparison until 40k; no retirement or adoption. Pilot labels and search retained.
19 Dec · Task 3 · Armageddon Master, seconded Marine hulls, separate flag eligibility and per-wave raid bonuses. Human playtest pending. Task 3a and all later tasks retained.
19 Dec · Task 7 · First 30k, Standard only: turn 41 twice each #154, #156, #12; once each #190, #51, #188, #8, #64, #1, #175, #9, #192, #13. Warm-ups only counted separately: two each #4 and #8. These are cap observations, not proof of a broken win condition. No sheet changes or reopening verification.
19 Dec · Task 3 · Simulated phone selected the 50-point Master and saw the Battle Barge requirement. Batch reported no commander failures; reference replay requires its own Node runtime. No live sign-off.
19 Dec · Task 3 · Strategic Commander fittings for editable Gothic, Bastion and Armageddon duel fleets. No human or cross-version sign-off. Solo parity, other officers, 3a, pilot labels, search and prior priorities retained.
19 Dec · Task 3 · Batch matched 344 references; only duelCommand failed (escort charge). After fix, affected contract passed 30 Navy seat cases across five order modes and a three-officer fleet. Simulated phone opened a 1,000-point Gothic lobby with three Firestorms and one 45-point squadron commander. First escort as bearer and Navy-only Armageddon eligibility provisional. Live play still open. Retire this coverage unless affected.
19 Dec 12:43 UTC · Owner asks for same game in SINGLE PLAYER and MULTI PLAYER. Task 3, not a replacement queue. Separate networking isn't a reason for different gameplay. Use the same rules and fleet data, including secondary officers, not two copies; keep both names consistent. Compare remaining formation limits, variants, upgrades, point budgets, scenario objectives and combat/activation decisions. Preserve Standard and mutual clocks, build-only exclusions, task 3a, live tests, pilot labels, search and prior work. No further publication requested.
19 Dec 12:45 UTC · Owner: “Make multilayer the same as singleplayer”. Prioritize shared single-player rules, screens and roster validation over separate editor features. The two-seat order book still encodes groups 0–4, five targets, packed order priority, two split-fire banks, and reserves two slots for Convoy. A complete move to arbitrary formation counts needs variable-length orders, target/patrol ids, selection, scoring, turn and recovery together. Do NOT silently drop ships or mask objectives. Keep full scenario play, deployment, unrestricted armaments and direct movement/aiming on the queue until evidenced. No change to rank of pilot labels or search. Live and dev remain distinct.
19 Dec · Task 3 shared play. Dev title and lobby labels changed, host chart and actual Single Player muster now used by both players, including Cruiser Clash. Paired phone-size simulations: two Gothic captains agreed on both 23-value Fleet Battle formations, chose flagships, advanced to firing. Both also received both 10-value Cruiser Clash rosters, host advanced to firing. Not real devices or complete games. 29 base library IDs restored, 48 Navy parity cases, refit and Clash checks passed. 344 seeded single-player games matched before the last menu/Clash changes. Keep new roster data separate from older compact orders. Open: five groups per captain still hardcoded in movement/shooting, targeting, splits and recovery; some scenarios use adapted objectives and several fittings/special faction effects still aren't supported. Setup parity isn't battle parity. Previous release v4918 unchanged.
19 Dec 13:09 · Mobile report: ARCS stuck at origin during ship drag. Use the hull preview position for arc and target planning before release; include the Multi Player course overlay. Broader mode parity, Sharp, pilot labels and search remain on the existing queue.
19 Dec · Deployment rotation follow-up: manual placement preview/turn and Multi Player group bearings. Preserve forced headings. Unreviewed fan and bespoke scripted setup coverage separate from ordinary deployment. No publication requested.
19 Dec · Fleet parity / mobile: removed the shared 20-hull display cutoff hiding Black Crusade and Renegades escorts. Applies to all long lists; no changes to templates, points, scenarios or training. Dev only.
19 Dec · Shared builder: explicit optional Chaos commander removal below 750, clear automatically added officer when trimming below. Keep distinct campaign and mission rules.
19 Dec · Task 11: 1000-point enemy cap requires 900+ at muster for achievement eligibility. Warn before launch without blocking play. Dev only.
19 Dec · Task 3 parity: shared roster now carries Dominator, Exorcist and Mercury battery variants, Mechanicus Retribution nova and Inquisitorial cruiser torpedo fits by appended IDs. Five-group limit and other variants still open. No publication.
19 Dec · Task 3: added missing owner fleets and repairable custom drafts to multiplayer picker. Run shared checks on entry, label Edit, still require valid launch. Campaign records remain separate. Five order slots, special stores, scenario/combat parity, live playtest, pilot labels and search retained. Dev only.
19 Dec · Consolidated command harness: 11 additional named default rows compared with prior multiplayer titles. Ten below 1,000 by 10–20 points and War of the Ancients needs nightField. Edit access, not launch parity. Incomplete saved drafts opened without clearing launch checks in Fleet and Clash. Wings of Fury solo command differs from earlier preset; review separately. No live verification.
19 Dec · Mobile Lock On confirmation: use explicit fixed-course thumb confirmation with arcs on or off. Device retest separate; previous priorities retained.
19 Dec · Lock On dev: confirmed a 16 cm straight move by tapping bottom-right with arcs on in a simulated phone battle. Six scripted layout/arc cases passed. Not live.
19 Dec · Lock On reach check: straight projected taps, formation and table clearance. Distinct from prior confirmation fix. Special routes including two-turn fan remain approximate; phone hardware retest open.
19 Dec · Lock On: 222 distance/formation checks and 480 projected taps matched board inputs after correcting edge rounding. Six helm layout cases passed. Not a pixel comparison.
19 Dec · Two-turn movement: replace combined-angle fan with initial course sector, shared drag/dial calculation and actual valid trim endpoints. Initial sector continuous; dial snaps degrees and cm. Device retest separate. Existing Sharp/pilot and multiplayer tasks retained.
19 Dec · Dev: 723 scripted trim endpoints matched, Turn 2 focus and Lock On regressions passed. Phone simulation confirmed a 30 cm double turn at the previewed endpoint. Not published.
19 Dec · War of the Ancients: Shroud Khopesh and Cartouche added to shared roster. Keep launch blocked for Nightmare Field (target choice, LD, order denial, sweep) and Bloodswarm (teleport raid bonus); avoid charging for inert equipment. Pilot labels and all prior tasks retained.
19 Dec · Correction: owner copy adds War Shell (fifth fit); include hull and turret adjustments. Nightmare Field and Bloodswarm remain blocked.
19 Dec · Two simulated captains matched a custom 1,000-point Dynasty Shroud weapons, HP and turrets. War of the Ancients itself still blocked by Nightmare Field and Bloodswarm; no in-app or release claim.
19 Dec · Nightmare Field added to shared formations, firing choice, resolve and movement block. Bloodswarm still requires teleport raids. Keep pilot labels, search and prior queues. Verify real device, reconnect, special defenses and ordnance variants independently.
19 Dec · 16 Nightmare checks passed. Bloodswarm follow-up supersedes prior unsupported status; verify actual War of the Ancients package and portals. Per-portal targeting, special reactions, explicit wave/field pairing and live integration remain open.
19 Dec · War of the Ancients now passes both scripted 1,000-point captain setups. Simulated shield blocked Bloodswarm, exposed target took four portal attempts. 16 field checks passed. Actual firing controls and network play unverified, no publication.
19 Dec · Independent Nightmare Field order with gun and wave aim; verify touch and recovery. Retain pilot labels, search and previous priorities.
19 Dec · Two simulated phones resumed Dynasty vs Dynasty, round 2 fire. End Fire recorded 1602: Field on group 1, guns and Bloodswarm on group 2. Help overlap removed. Duel command audit passed after fixing test fixture; full batch timed out after parse, ratchet and boundaries. No live or real disconnect claim. Wave combo checked by script only.
19 Dec · Creator: match Multi Player battle GUI to Single Player. Shared helm materials, thumb controls, ship info, orders, end phase and selection; remove fixed five-slot strips. Underlying five groups, course presets and phase commitment remain separate. Keep pilot labels and all other tasks.
19 Dec · Dev simulated two captains on phone: ship card, Orders → Lock On, Course → Half, End Movement, Target, End Turn recorded 19 / 1. Not live. No change to group cap or movement rules.
19 Dec · Timed landscape orders and end turn recorded correctly on simulated phones. Side columns clear centre; separate nearest from target. Five groups and preset courses remain multiplayer limitations.
19 Dec · Shared helm dev: course drag/turn UI and book transport, 72 scripted plot round trips. Keep five-group limit open: order indexing, target bits, draw, split allocation, saved captains and activation sequencing still assume five. Not live; pilot labels and search retained.
19 Dec · Multi Player custom group expansion in dev: target six separate from waves, variable order columns, saved activation ranks, flight/cover and deployment. Check both seats; dense deployments, long rejoin and real device checks open. Pilot labels and search retained.
19 Dec · Six-group Standard dev check passed with two simulated phones using restored legal Gothic 1,000-point fleets. Group six plotted and both books matched after selecting enemy six on page two. Not a hit test (96 cm), live disconnect, or large-fleet certification.
19 Dec · DONE (dev simulation) Standard group six positive damage comparison. audit/groupDamage.mjs: both seats matched across 40 paired seeds for six phases, 2 positive sixth-group damage cases with group six firing, launches held. Separate restored-order two-phone simulation (101/108, launches enabled): both displayed End 2 hull 3 : 9 and the same Violet group six Cobra removed, two surviving. Not live-device, disconnect or split-fire proof. No rule changes.
19 Dec · Added priority: optional typed movement, solo and multiplayer; keep pilot labels, search and remaining parity work.
19 Dec · Text Movement optional setting built in dev for normal plotted courses. Both helms passed scripted validation and two-pivot heading/distance comparison. Simulated Multi Player phone accepted 10 L30 5 and 10 L30 10 R45 0, rejected early first and second pivots. Input values injected, not physical keyboard. Special free and staged movement use existing controls. Not published.
19 Dec · Standing parity requirement extended to faction movement, same controls, same look and same fleet editor menus. Single Player remains baseline; preserve network and clock functions.
19 Dec · Typed solar legs, shared thrust pool, solo step controls and conditional multiplayer Necron marks in dev. Faction tab now shared. Still open: post-roll timing in Multi, charts/sun, special free-vector ships, complete menu parity and physical keyboards. Not published.
19 Dec · Scripted two-turn, solar caps, five thrust profiles, Necron end pivot and drive cutoff passed. Shared boost preview is conditional, not guaranteed exit. Full post-roll interaction remains blocked by when Multi Player resolves orders. Ship editor shares faction tab and build screen; library navigation and battle phase menus still differ.
19 Dec · Keep numeric drafts stable during chart taps, restore edited sail stages. Shared tabs never switch to the dummy opponent. Conditional exit requires RISK confirmation. Remaining blocker: solo rolls before movement and edits both forces, multiplayer commits groups before dice and must not edit the opponent; share the phase/roster controllers without losing network order history. Do not mark complete.
19 Dec · Owner objection: four mandatory multiplayer menus before the shared editor. Bypass all four after scenario; optional options for map and format. Retain pilot labels, search and remaining parity backlog.
19 Dec · Role flow: move private seat selection before scenario; guest chooses available scenario with host settings. No post-muster private setup on normal route. Real invite delivery remains a live test.
19 Dec · Join before choosing fleet: temporary scenario membership with host acknowledgment and exclusive seat. Live disconnect verification still open; retain parity and pilot labels.
19 Dec · Rotation parity: on-map bearings instead of pre-map roster dialog. Shared groups still auto-placed. Check reconnect during deployment in live play. Retain pilot labels and existing priorities.
19 Dec · Removed multiplayer scenario Options detour; inline scenario-specific controls. Remaining parity and pilot labels retained.
19 Dec · Points selector both modes; verify special scenario derived forces and engagement setup matrix separately. Keep pilot labels, previous tasks.
19 Dec · 242 entry [points/heading text register](audit/scenarioBearings.md). Diagram-only cases, deployment exceptions and scenario-specific scaling remain open, not approved. Keep pilot labels.
19 Dec · Solo and both multiplayer books tested 1250 Fleet Battle. Daemon Blockade 625/1150 display tested. Engagement matrix: manual alternating placement and sparse divisions remain open.
19 Dec · Shared adjustable points buttons implemented; prior scenario checks and pilot labels retained.
19 Dec · Manual Multi Player deployment and heading check. Keep pilot labels; test reconnect and special zones separately.
19 Dec · [Rotation lookup](audit/rotationQuick.md): eight core locks tested at rule level; per-role exceptions, fan figures and special reveals open.
19 Dec · [Fixed points and special force restrictions](audit/rotationQuick.md#fixed-point-limits--quick-lookup) indexed beside heading locks. Full evidence register stays separate.
19 Dec · [Faction lookup](audit/roleIndex.md). Fleet Battle dev: two simulated phones placed five groups each and rotated the first 45°, both saw identical submitted positions and reached flagship selection. Not live or all mission layouts.
19 Dec · [Deployment spacing lookup](audit/deploymentIndex.md) XR + fan source links. Separate minimum spacing, proximity requirements, contact markers, terrain and special arrivals. Notes only; enforcement audit open. Pilot labels retained.
19 Dec · [All-scenario restriction lookup](audit/restrictions.md) and [additional spacing](audit/deploymentIndex.md#second-pass--19-december). Text review distinct from original diagrams, role exceptions and enforcement in both modes. Prior tasks including pilot labels retained.
19 Dec · Tau editor split per creator; retain earlier tasks including pilot labels. Mixed historical books and scripted forces separate from fresh editor tests.
19 Dec · Tau roster check complete (audit/tauRoster.mjs): both team slots 6 Merchant / 5 Protector / 7 common allies, all 18 base costs match XR12 L142–152. Orbital City dedicated escort exceptions XR12 L65 separate. Not a battle or multiplayer package test. Priority before release: check old Tau formation indices against pre-split ship order (online rosterMessage indexes list; ally offsets changed); multiplayer defence exclusions separate. Pilot labels retained.
19 Dec · Tau old public fleet slot review completed: 36 slot checks, original ally IDs preserved, mixed hulls rejected. Not a live reconnect test. Pilot labels retained.
19 Dec · Difficulty menu merged: Hard selects former Very Hard, no second tap. Normal unchanged. Pilot labels and search benchmarking separate and retained.

19 Dec · [Scenario balance watchlist](audit/balance210-56k.md) · notes DONE, follow-up OPEN alongside scenario verification. 139 below 40%, 22 with a winless side; check better-sampled extremes first. Not proof of imbalance. Keep pilot labels, tuning and search separate.

19 Dec · Scenario review priority per creator: [worst win rate first](audit/balance210-56k.md), all 22 winless cases before nonzero, more fixture keys first for ties. Deadline attacker first. Existing pilot labels and search tasks retained.

19 Dec · Diversions #90004 boarding veto corrected in dev. Matched epoch 210 replays: 0/14 to 13/14 games with declarations, 0 to 3 wins. Balance assessment remains open; no training, pilot label or search changes.
19 Dec · Reviewed 168 records across the other 21 winless cases; see audit/balance210-56k.md. Replay subset incomplete (20/30 exact; step 0 has no prior vector). Preserve original pilot labels and run. Diversions contact comparison replaces automatic priority in dev; 5 choice tests passed; no win gain in 14 historical fixtures. No new tuning parameter.

19 Dec · [Diversions AI change log](audit/diversionsChanges.md) — original veto → automatic boarding (retired) → compare boarding and gunfire. Includes test-only Deadline intervention and evidence limits.

19 Dec · [Remaining 117](audit/remaining117.md): 1,307 archived results cross-checked against all flagged rows. Review complete; fresh play and rule validation separate. Prioritize Gunnery Practice setup before AI tuning. Pilot labels and search retained.
19 Dec · 80102 solo vs generic trial: future Sharp duel selection and learning exports guarded, not a mid-run migration. Keep the frozen preflight and pilot labels on their original schedule; rebaseline before next curriculum. Actual one-cruiser drill, other print-only verdict audits, pilot labels and search remain separate. No live changes.

19 Dec · [Print-only review](audit/printTrials.md) · 19 further trials held alongside Gunnery Practice for future duel selection and new exports. Historical labels, search, active run, and public build untouched. Next: objective-specific runtime checks before reinstatement; do not reuse the frozen preflight for a different curriculum.

19 Dec · [Draft verdict probes](audit/draftVerdicts.md) · six special settlements need independent objectives: Perimeter, Retrieval, Nest Raid, Planetary Disease, Points of Interest, The Corpse. Keep all 20 holds; confirm objective paths, bonuses and setups separately. Pilot labels/search unchanged.

19 Dec · Retrieval 90021 possession pass · see audit/savi-guesses.md for remaining setup, timing and AI gaps. Keep excluded, no approval. Other five special settlements, search and pilot labels retained.

19 Dec · Hard search presentation isolation in dev. Preserve candidate evaluation and between-candidate drawing. Check on creator hardware separately. Pilot labels/search work retained.
19 Dec · Hard vs Hard, extended dev-copy Fleet Battle watch at 8x completed through turn 3 (entered 4). Chaos/Imperium search picks 4/5, 5/6, 5/6; 31 picks, 1984 simulations, 5 changes vs baseline, 8 ships damaged or dead. No observed battle-reference swaps; 22,845 active ship coordinate observations, no out-and-back jumps (>0.15m then within 0.02m of origin across three samples). Round 2 visual samples, nine frames per side over one second each, no rapid board switching visible. Does not exclude intermittent flicker between samples or on other hardware. Public and creator device verification open. No rules, pilot labels or training changes.

19 Dec · Completed full Hard vs Hard Fleet Battle at 8x, dev only. Turn 9, Imperium 699–115 Chaos. 68 search decisions, 4308 rollouts, 8 changes. 38324 ship position samples: zero rapid out-and-back jumps by preceding criterion, zero observed live battle swaps. Turn 4 visual samples for both sides showed no board flicker. Not continuous video or public/device proof. Speed set for test only.

19 Dec · Replay quit label across results and archive in dev. Pilot labels and other tasks retained.

19 Dec · Replay audio in dev: new solo and duel cues. Old films lack original tracks. Duel playback on two devices outstanding. Pilot labels retained.

19 Dec · Simulated phone, shortened dev Fleet Battle replay at 8x: 9 recorded effects played including nova, shield and lance. Quit during playback at snapshot 63 returned to results. Archive cue roundtrip passed with no duplicate final sound. Picture reconstruction only reported ended style target, not observed in play. Public/device and two-captain testing open.
19 Dec · Hard search isolation check complete (dev, scripted, audit/hardFrames.mjs). 64 simulated courses, 18,254 forced frame callbacks during forks: trial positions changed; original positions, headings and HP stayed unchanged; render did not query the scene or advance its clock. Not screen captures or public/device proof. Public v5078 still behind dev. No change to game, training or pilot labels.
19 Dec · Hard search v5078 vs dev: isolated comparison using version diff, non-plain stand-in ship, simulated frame during search. Public guard admitted frame, shallow copy shared model position and yaw (x 1→4, yaw 0→2); dev guard stopped frame and independent vectors kept originals unchanged even when written separately. Mechanism reproduced, not proof of scheduling or actual pixels on live devices. Release awaits approval.
20 Dec · Perimeter 90006: ordinary VP removed; draft casualties scored by capital/squadron. 144 synthetic settlements passed both seats with explicit hulk states, plus 160 draft endings across 20 holds and drill exclusion check. Live trial lacks hulk interaction, not approved. Keep all 20 holds, four scoring replacements plus Perimeter gameplay, Retrieval follow-up, pilot labels and search. v5113 flicker/replay update published 19 Dec 23:58 UTC.

20 Dec · all-task batch; prior queue and frozen 2,953 labels retained. Perimeter boarding/search/towing and four draft scoring/action paths implemented; 144 Perimeter synthetic results, five scenario action fixtures both seats and 160 draft endings passed. Not complete scenarios: guard setup/targetable hulk/ties, Nest clock, Disease planet and madness effects, contacts 3/11 and rift, Corpse gunfire/casualties/clock still open. No promotion to live or training. Pilot audit 58 committed steps epoch 210: 4,848 recordings / 78,162 positions, mixed seats [[9989,10036],[9434,9536]], 14 budget corrections checked, zero exported; full 2M not available. At 110k scheduled 109,704 counted. Gothic tuned vs Normal wins and Normal mirror wins /20: 20k 9/11, 40k 14/12, 60k 13/8, 80k 14/11, 100k 15/10. Descriptive only. Keep Gunnery, Deadline, deployment/rotation/Tau, two-player/device gates, 33 special ships, learned evaluation, builder and full standing queue open.
20 Dec · Retrieval alternating blind placement, 20cm edge and mutual distance checks, route search and undo guard. Tested 100 six-wreck layouts, path crossing and 12 possession sequences; terrain and deployment order, real play and first choice open. Scripted checks passed legacy Tau slots only, basic rotation, alternate freight/eligibility and clock rating. Actual accounts, network, supported phone and delivery checks outstanding. 20 held drafts excluded by schedule test. Existing architecture counters above baseline, not approved for release.
20 Dec · repaired clock and invite test adapters; rejoin 72 deadline cases, 10 dual returns, 10 clock expiry conflict guards and 48 passive seat cases passed, invite seat/party/format tests passed. Not human or hardware signoff.
20 Dec · Gunnery draft solo wave logic added, no campaign effects or final table certification. Deadline cycle audit passed; automated three-generator assumption needs ground inputs, no tuning from this sample. Pending: complete source/diagram reviews and controls, multiplayer and physical device checks, full 2M labels/learner, builder, architecture and release gates; preserve prior priority queue.
Gunnery 80102 scripted route reaches movement with one cruiser, separate six-wave/kill gate tests pass. Campaign and actual playthrough not signed off. Non-exporting epoch 210 observations not eligible to train the epoch 211 evaluator.
20 Dec · Practice turn adapter passed 6 transitions and simulated victory (waves cleared manually, one kill injected; no natural full game). Additional pending gates: full campaign reopen and grading, editor, ratings on hardware, phone performance, balance and optional defences, rulesets last. Training/labels status is partial not a full-run result.
20 Dec · architecture ratchet and dependency checks passed after isolating objective totals. Full reference gate blocked by runtime (Bun alias, gate requires Node). Keep established baseline; no golden replacement.
20 Dec · Three deployment gap checks passed both seats (Raiders, Rearguard and Alien Intervention); clean scripted reruns objectiveBatch, practiceRoute, retrieval, perimeter, draftVerdicts, soloDrill, deployBearing plus parse, ratchet, boundaries passed. Opened scenario menu on simulated desktop only. No hardware, real account or full golden certification. Not published. Outstanding source gaps, remaining parity, roster replacements and learned builder work are NOT done; see preceding entries. 58-step labels not final.
20 Dec · #8 Deadline diagnosis done: audit/balance210-56k.md, 256 offline games. Full cannon contributed to the disadvantage; zero-win streak did not recur. Source p76 setup still pending. No balance change. Other tasks including full pilot labels retained.
20 Dec · Build room only: Ship Models on home, hull/alias index, drag, zoom and fit studies (component samples, not every possible loadout). No publish. Pilot labels and previous queue retained.
20 Dec · Dev: rebuilt five Imperial battlecruisers and both Armageddon fits; gallery faction/class index. Previous queue and pilot labels retained.

### 2026-12-20 · Space Marines — deferred by creator, reported gaps
- [ ] Add special Chapter Tactics rules. Check source rules and applicability in solo and multiplayer first.
- [ ] Add the Grand Cruiser option. Verify eligible hulls and list restrictions from sources before implementation in both modes.
20 Dec · Grand cruiser refit: Avenger first, both fits. Review Vengeance and Exorcist separately. Other priorities including pilot labels retained.

### 2026-12-20 · Whole model review (queued, planning only; preserve pilot labels/search priorities)
- [ ] Catalogue all models and variants. For non-placeholders: rank performance opportunities by actual battle cost, repetition and what disappears at battle zoom. Consider simpler distant detail without losing readable class, fittings or close views. Distinguish measured savings from proposals.
- [ ] For each remaining placeholder, propose an existing good model to adapt, needed silhouette/weapon/faction changes and any gaps without a good donor. One consolidated review.
- [x] Six named Marine barges adapted from Imperial/Chaos battleships; confirmed fixed, assess as non-placeholders.
20 Dec · AI frame slicing saved; Watch ×8 reached turn 1. Seeded two-Lunar 12-rollout search max uninterrupted interval 128→24ms in isolated Node, not desktop verification. Task 0 parse, ratchet, boundaries passed; full reference blocked by print-only fan50036. Do not bypass training exclusion. Pilot labels/search retained.

20 Dec · Task 0 reference blocker resolved. Fixed archive replay only for 50036, training exclusion retained. Node 22.16.0 architecture batch passed: 344/344 exact, six rejection tests passed. Desktop performance still open.

20 Dec · [Model review](audit/model-review.md): inventory and donor planning done, 357 entries + 282 component studies. Source geometry only, not actual frame cost. Leave battle profiling and replacements open. Six Imperial light cruiser restorations done; decoy502 now renders the monitor placeholder. Task Zero contact cleanup covers the HUD, wave width, hazards and approach; remaining registry work open. Prior queue, pilot labels and paused search retained.
20 Dec · Pilot 200k identity scan done, see PROGRESS.md. Open: repeated key handling in archive validation, full sample and outcome reconciliation; do not export historical records as current. Architecture batch passed. Keep prior tasks and search hold.
20 Dec · 14: verified recorded pilot/outcome encoding and exact repeats through 200k. Missing log anchors 59–91 block independent schedule proof; 2M run and whole-run labels open, frozen labels unchanged. See PROGRESS.md.

21 Dec 2026 · Creator prioritises working campaigns (task 9) now, alongside ongoing Sharp. Entry → sector → legal muster → battle → appeals → return after reload. Preserve the existing task numbers, pending live verification, pilot label restart audit and paused search. See PROGRESS.md.
21 Dec · Task 9 · DONE direct entry, saved roster return, pending appeals path and target fix in build. Staged restart checks passed for 24 lists; actual device restart and naturally played campaign remain open. See PROGRESS.md for scope. Other priorities unchanged.
21 Dec · Task 9 current batch: attacker/site claims and raider encounters on existing chart. Keep printed chart migration, neutral raid and special appeal questions, natural campaign and live restart, pilot label reconciliation and paused search open.

21 Dec · Task 9 · Done on legacy chart: optional site claims, no defender substitution, separate raid sites and base-loss handling. Scope and remaining gates in PROGRESS.md.

21 Dec · Task 7 · Owner 11:58 UTC: queue big test for 400k. Alongside automatic stability and Gothic checks, tools/blind400.sh waits for epoch 210 report 400000 then uses a private copy and a pinned 200-update prefix. My sample choice: 209 scenario draws × 10 seeds × both seats × 2 arms = 8,360 scheduled battles, tuned vs Normal and Normal vs Normal. Paired score, W/D/L, exclusions and actual coverage. Fresh test seeds, no stock arm, no training writes, no automatic adoption. On interruption check /workspace/battle-blind400/status, resume with bash tools/blind400.sh (single lock). Keep pilot labels, paused search and final unseen test separate.

21 Dec · Task 7 · DONE 400k blind comparison (see PROGRESS.md). 205 distinct scenarios, not 209. No adoption; training and pilot labels remain separate, search paused.

22 Dec · Task 8 · Tuned 400k review DONE: [62 side notes](audit/Tuned400-side-review.txt). Follow-up traces still open; no rule changes. Separate from older 56k sample, pilot labels and paused search.

22 Dec · Task 8 · DONE [deep 400k study](audit/Tuned400-investigation.txt), with initial 124 diagnostic replays. OPEN: mission validity, full event fidelity and causal intervention batch, then fresh confirmation. Not part of pilot-label reconciliation; keep that, policy gates and paused search separate.

22 Dec · Task 8 follow-up · [easiest-first test list](audit/Tuned400-easiest.txt). Measure 400k Tuned on 62 selected sides vs Normal with and without Hard movement search. Record actual picks and switches, excludes, W/D/L, paired gains/losses, >50% leads. Keep separate from paused search development, pilot-label reconciliation and running epoch 210. Confirmation on independent seeds and individual causal tests remain open.

22 Dec · Task 8 comparison amendment: target 20 valid pairs per side (1,240 pairs). Preserve first 635; top up and replace invalid pairs on fresh seeds. Docks is a search-disabled control. Join both batches with `python3 audit/search20.py --final` after both finish; do not call original 635-pair output final. Preserve separate pilot labels, training, paused search development.
22 Dec · 9 / multiplayer: shared campaign progression not implemented. Decide competitive human commands vs cooperative fleet before adding shared register, chapter result and resume. 1 / public: reconcile dev-only scenarios against sources and release gates. No publication without approval. Existing priorities including pilot labels retained.
22 Dec · 9 / multiplayer decision: BOTH versus and co-op requested. Shared chart prototype only. Full tabletop orders, fleet ledgers, chapters, recovery, long-run tests remain. Task 8 original search batch timed out at one pair; resumed from saved arms, log exclusions. Pilot labels retained.
22 Dec · Campaign orders: dev house pool roll implemented. Check all pool missions through campaign muster and settlement; retain fan eligibility review and separate proposed variant roll. Pilot labels and search remain tracked.

22 Dec · Expanded dev campaign draws; other variants, restrictive forces and full trial plays outstanding. Search scope remains 62 sides.
22 Dec 10:55 · Commander profile lead recorded in audit/savi-guesses.md. Verify quoted abilities and exact profile before implementation; check Defensive Ring, Exterminatus! and Planetary Assault separately.
22 Dec · Open reserve gaps: audit/reserveSources22.md — Armageddon/Bastion AdMech, commander exemptions, Obscura variant, conditional sources and hull exclusions. Keep pilot labels and existing queue.
22 Dec · High priority deployment sequence: [12 missions and wider regression plan](audit/deploymentPlan22.md). Planning only.
22 Dec · First deployment pass not clearance. Remaining per audit/savi-guesses.md: printed manifest/orbit, Callavell movement, relief force, manual contact layout/preview, blocked entries, compare in-game overheads; check victory timing. Architecture counts still exceed baseline. Keep pilot and search tasks.

22 Dec · Learned evaluation: keep search comparison games independent for testing. For additional training examples use new seeds, both search settings, eligible reviewed scenarios only, with position snapshots and final outcomes. Preserve pilot labels and held-out families. No change to running training.

22 Dec · Compatibility required, recording optional. Skip invalid or uncleared games. Preserve pilot labels and independent test splits.

22 Dec · Task 14: restart reconciliation through 530k complete for observed labels (see PROGRESS.md). Still open: missing draw anchors 59–91, whole-run verification, enforce deduplication in any future historical export. Preserve frozen labels, search and scenario work.

22 Dec · Task 14: deduplication implemented for exporter and archive reader. Export trial passed. Schedule proof still blocked by missing draw logs for steps 59–91. Whole-run review, pilot labels and search remain tracked.

22 Dec · Creator priority: halt epoch 210 after 540k checkpoint including Gothic checks. No restart. Focus on movement search comparison and hypotheses; preserve other tasks, pilot labels included.

22 Dec · First 25: audit/first25.md. Keep on hold through individual rule checks. Retrieval: verify alternating deployment, transfer and board-edge loss. Keep pilot labels and search.

22 Dec · Retrieval possession test complete (8 unique). Remaining: confirm forced movement and deployment under crowding. Pilot label and search tasks retained.

22 Dec · Retrieval crowding/forced checks passed both seats. Open: provisional deadlock reset in audit/savi-guesses.md, not public.

22 Dec · Retrieval restart simulation complete, both sides. Not player-tested or release-cleared. Continue first 25 source reviews; tuning, search and pilot labels retained.

22 Dec · 24 opening/duration comparison: Cerberus Into the Nebula references standard Blockade Run, verify edition. Tournament time limits separate from round counts. The Bait still needs pursuit setup and reinforcement checks.

22 Dec · The Bait remaining: terrain, flagship fallback and exit, review entry bands and scoring assumptions.

22 Dec · Blockade Run review outstanding: manual facing, scoring on exit and disengagement, zone choice. Held from release and training.

22 Dec · DONE: 540k stop confirmed, do not restart. Search and hypothesis tests remain priority; pilot labels retained.

22 Dec · Search acceleration priority. Keep archived three workers running. Resume fresh comparisons with five, same timeout and paired observations. No tuner restart.

22 Dec · Require 20 verified matched pairs for each of 62 sides before final report, excluding invalid attempts and replacing them. Destroy the Docks is a control, not search-enabled.

22 Dec · Creator clarified: collect 20 real matched pairs per side, not a display change. Do not present unfinished comparisons as out of 20. Keep search running and replace invalid pairs.

22 Dec · Search priority: investigate nine excluded Rath’s Last Stand defender pairs; only two verified at coverage snapshot. Do not treat timeouts as losses or change frozen pilot.

22 Dec · Blockade Run both roles passed targeted exit and bonus checks. Heading availability confirmed in rules; manual touch play remains unverified.

22 Dec · Commerce Raiders standard convoy and scoring in dev. Held: upgrade selection, rearguard, leader limits and staggered raiders.

22 Dec · Commerce Raiders rearguard and raider waves implemented for dev. Leader points, upgrades, edge fidelity and faction checks still open. Search and labels retained.

22 Dec · Commerce Raiders: restricted forward deployment for player and AI by remaining military allowance. Transport upgrades, faction defaults and blocked placement review remain open. Dev only.

22 Dec · Commerce Raiders human-list transport swaps in dev. Pending faction eligibility, Q-ship military selection, physical deployment and mobile play. Pilot labels and running search retained.

22 Dec · Commerce Raiders separate Q-ship purchase in dev. Fleet eligibility, blocked deployment and mobile play still pending. Running search and pilot labels retained.

22 Dec · Commerce Raiders crowding: simulated 30 standard transports from each side, bases clear within box. Full-board fallback, manual congestion, faction review outstanding.

22 Dec · Commerce Raiders manual crowding passed in staged phone play: ten taps at the same spot placed 30 transports inside bounds without overlap. Not a full manual battle. Faction eligibility and overflow still open.

22 Dec · Commerce Raiders simulated both roles: 36 cargo ships retained without overlap and two blocked military squadrons called for entry on turn 2. Manual recovery prompt, larger cargo loads and faction review still open. Search and pilot labels retained.

22 Dec · Staged Commerce Raiders phone recovery prompt: tapped REPACK, 36 real transports placed without overlaps. Automatic prompt trigger and redeploy choice not tested end to end.

22 Dec · Commerce Raiders staged phone deployment loop: crowding triggered prompt twice. Redeploy cleared every ship; Repack placed all 36 transports without overlap. Four checks passed; fleet eligibility and oversized cargo remain open. Search ETA based on 282 additional verified pairs from 15:45 to 17:46, not a guarantee for timeout replacements.

22 Dec · Commerce Raiders: checked 24 lists for generic XR support. 16 eligible, 8 excluded, 10 additional lists compared with the provisional six. Simulated purchase routing, not end-to-end play. Faction-specific cargo, oversized cargo and release review remain open.

22 Dec · Commerce Raiders: Tyranid attacker restriction added to fleet choices and validation. Oversized convoys and faction-specific upgrade options remain on list.

23 Dec 2026 · Owner ruling: Defender, Commander and Enforcer system light cruisers follow the same general fleet support rules as Defence Monitors when the scenario provides them. XR main rulebook p.75, System Ships: all fleets except Necrons and Tyranids, including Eldar, Dark Eldar and Tau. They retain their own cruiser profiles and costs. This settles support eligibility, not scenario bans or replacements. Recorded; gameplay unchanged.

23 Dec · Search open: Rath defender 15/20 pairs. Verify replacements before final comparison. Keep pilot labels and Sharp freeze separate.

23 Dec · Search reasoning recorded in audit/whySearch23.md. Results separate from hypotheses. Open: verify charge-window survival and exchanged damage on paired traces; keep Rath completion separate.

**Rath’s Last Stand · incomplete at 06:03 UTC, 23 Dec.** Without search: 2 wins, 11 draws, 3 losses in 16 finished games. With search: 2 wins, 11 draws, 3 losses in 16 finished games. Four matched pairs still missing. The 20 is a target only. Excluded from complete-sample conclusions. See audit/searchOutOf20.md for the latest validated table.

23 Dec · Follow-up, keep pilot labels and search. Rath at 19 matched results at 08:35 UTC (one still missing). Human reinforcements, patrol card and campaign roster commissioning in dev; see PROGRESS.md. Test before closure.

23 Dec · Dev complete: solo chart commissioning builder, Exterminatus selection information and edge-choice pass. Checks in PROGRESS.md, list and limitations in audit/edgeEntries23.md. No change to promotion, replacement or permanent register rules. Not published. Search and pilot labels separate.

23 Dec · Task 8 movement search comparison COMPLETE, superseding all partial Rath counts. 1,240 matched pairs; 20 per side including control. Final reports audit/fullSearch23.md and audit/searchOutOf20.md. See PROGRESS.md. Pilot labels, scenario work, follow-up hypotheses and Sharp freeze separate; no adoption.

23 Dec · Priority battle controls: log-only battle narration, current subplots in INFO, safe enemy inspection while moving, distinct overlapping weapon ranges and Nova arc. See audit/creator-feedback1272.md. Preserve prior queue including pilot labels.

23 Dec · Battle controls implemented in dev; see design.md and PROGRESS.md. Solo controls and layer checks in audit/bridge23.mjs. No live two-captain confirmation or release. Pilot labels retained.

23 Dec · Published v6160. Battle controls, patrol and entry choices, campaign builder and four added solo sheets live. See PROGRESS.md for test scope. Live two-captain verification outstanding; pilot labels and prior queue retained.

23 Dec · Title and box ship refresh plus direct blank fleet creation from editor. [Placeholder tally](audit/remainingModels23.md) separates gallery reports from borrowed pieces. Keep pilot labels and prior queue.

23 Dec · Blank fleet start and title refreshed in dev; phone test and ship inventory recorded in PROGRESS.md. No game update published since v6160. Pilot labels remain separate.

23 Dec · One Fleet Library editor entry including earlier duel saves. See PROGRESS.md for verification scope. Prior queue including pilot labels retained.

23 Dec · Adjustable editor target built in dev; checks in PROGRESS.md. Keep prior queue, pilot labels included.

23 Dec · Direct Skirmish entry and Editor map access in dev. See PROGRESS.md. Retain pilot labels and existing queue.

23 Dec · Move custom maps to The Battlefield per screenshot; supersedes the Editor shortcut. Keep previous queue and pilot labels.

23 Dec · Title follow-up: compare the live title and four current box images with the build at each complaint. Replace the similar-looking title composition with a distinct battleship and escort formation. Keep other reports in the same check, not a new release.

23 Dec · [Complaint check](audit/crosscheck23.md) complete: new three-ship title in dev, box images verified separately. No new release. Pilot labels and live two-captain check retained.

23 Dec · v6189 published. Title and menu work live; see PROGRESS.md. Pilot labels and prior open work retained.

23 Dec 10:00 UTC · Fix changing fleets, cancelling a name and returning to Editor as one navigation task. Preserve prior queue including pilot labels.

23 Dec · Editor navigation fixes tested in dev, not yet released. Six checks in PROGRESS.md. Pilot labels retained.

23 Dec 10:09 UTC · Check Hammer of Terra's missing 10 cm pivot, Dauntless, Burn Retros, Come to New Heading, narrow and wide controls. Previous editor work stays in dev; pilot labels and other queued work retained. See PROGRESS.md.
23 Dec · Turning controls checked in dev; details in PROGRESS.md. Not published.

23 Dec 10:15 UTC · Optional camera lock while aiming torpedoes. Check drag, release, confirm and return to panning; editor and turn fixes remain in dev, pilot labels retained.

23 Dec · Camera lock tested in dev, not published. Five portrait checks in PROGRESS.md.

23 Dec 10:17 UTC · Next: optional Launch confirmation even while panning. Check touch aim, camera lock and direct tap independently; keep pilot labels and earlier items.

23 Dec · Launch confirmation complete in dev, six portrait checks passed; not published. Editor, helm and camera-lock fixes still in dev. Pilot labels retained.

23 Dec · v6217 live: editor navigation, short-tap turns and both torpedo control changes released. Remaining tasks, including pilot labels, retained.

23 Dec 10:22 UTC · Game page media: replace separate December 18 trailer with Victory; small menu screenshot also reported to Spawn (b990eb73-64f6-8c46-ae29-0f8d0bd3b5b2). Game title already current. Pilot labels retained.

23 Dec · Page trailer replaced and confirmed attached; separate small thumbnail refresh unverified, with Spawn.

23 Dec 10:25 UTC · Solo board setup: log only, fast-forward. Keep earlier pilot labels and page thumbnail follow-up.

23 Dec · Setup rolls and solo fast-forward tested in dev. See PROGRESS.md. Not published.

23 Dec · v6228 published, setup and solo speed live. Continuing queue: scenario fidelity and special ships, pilot labels and other previous tasks retained. Page thumbnail still unconfirmed.

23 Dec 10:49 UTC · Desktop Tyrant upgrade crash first, keyboard coverage with it. Preserve scenario review, pilot labels and prior queue.

23 Dec · Tyrant starter list fix tested in dev (PROGRESS.md). Opening fleet limits notice to Battle Log only. Keep prior tasks including pilot labels.

23 Dec · Fleet-wide refit crash and missing upgrade tabs fixed in dev. Duplicate opening muster notice removed from screen. Verification scope in PROGRESS.md. Prior tasks including pilot labels retained.

23 Dec 10:55 UTC · Tutorial direct exit first; preserve the pilot labels and prior queue, including unpublished refit fixes.

23 Dec · Direct tutorial title action tested (see PROGRESS.md), dev only. Prior queue unchanged.

23 Dec 11:01 UTC · Prioritize friendly ship inspection and clear stats modes. No removal of previous work or pilot labels.

23 Dec · Friendly ship stats, Summary vs Full + Weapons and tutorial completion marks implemented in dev. No change to publication. Prior queue including pilot labels retained.

23 Dec 11:14 UTC · Compact: creator wants shorthand without omissions. Await shorthand discussion before changing it. Confirm friendly inspection after final move separately; still dev-only. Pilot labels and prior queue retained.

23 Dec 11:51 UTC · Compact discussion: armour without prow label, no duplicate Leadership test, show each weapon’s own range. Check grouping with creator before changing the cards. Prior queue including pilot labels unchanged.

23 Dec 11:53 UTC · Shorthand approved. Replace Summary in solo and duel, keep Full and the previous queue including pilot labels.

23 Dec · Compact shorthand complete in dev. Desktop and phone checks in PROGRESS.md. No change to pilot labels or prior queue.

23 Dec 11:55 UTC · Board labels: remove special orders only. Preserve pilot labels and remaining queue.

23 Dec · Special orders off ship labels, verified in dev. See PROGRESS.md. Pilot labels and prior queue retained.

23 Dec · Published full build v6281. Details in PROGRESS.md. Pilot labels and remaining queue unchanged.

23 Dec · Fleet editor: Torps label for the standard torpedo option. Pilot labels and prior queue retained.

23 Dec · Torps label implemented; cycle tested in dev. See PROGRESS.md.

23 Dec · Ship special rules visibility and source checks, starting with Emperor. Pilot labels and earlier tasks retained.
23 Dec · Ship stats source display implemented in dev; no balance changes. Includes anointed roll explanation. Separate from outstanding pilot-label work. See PROGRESS.md.

23 Dec · Battle-menu save copy in dev. Prior items including pilot labels retained.

23 Dec · Deployment overlays added in dev; pilot labels retained.

23 Dec · Added trophy checklists in dev. Pilot labels retained.

23 Dec · Patrol War reserve text layout in dev. Prior items including pilot labels retained.

23 Dec · Patrol War direct reserve marker in dev; pilot labels retained.

23 Dec · Five further human edge paths in dev. See PROGRESS.md. Pilot labels retained.

23 Dec · Release v6317 live. See PROGRESS.md. Pilot labels retained.

23 Dec · Split order/inspection controls in dev. Pilot labels retained.

23 Dec · Zoom/trim separated in dev. Pilot labels retained.

23 Dec · Academy First Battle choice and win check in dev; old attempts unverified.

23 Dec · Typed incoming fire on brace prompt in dev; pilot labels retained.

23 Dec · Blast markers previously left the full fan visible. Clip affected approaches and preview actual travel, keeping combat resolution unchanged.

23 Dec · Confirmed v6334 live: inspection, camera controls, blast previews, brace prompts and First Battle.

23 Dec · Deployment: replaced static warp ring and long flights with short ship-aligned arrivals at each assigned spot. Dev only.

23 Dec · Per-hull rifts: stagger the openings, one thunderclap on breakthrough instead of an explosion on close. Duel reveal also uses per-ship rings after both captains deploy. No change to turn clocks. Dev.

23 Dec · Confirmed v6340 live: individual deployment rifts and thunderclaps.

23 Dec · Eldar (including Dark Eldar), Necrons and Tyranids: thunder only, no deployment rift. Solo and duel. Unique FTL visuals deferred by request. Dev.

23 Dec · Confirmed v6344 live: Eldar, Dark Eldar, Necrons and Tyranids keep thunder without rifts.

23 Dec · Fleet catalogue: separate Stats before purchase, Previous/Next across available classes, Add ship/pair subject to the same cap and restrictions. Fitted fleet inspection remains separate. Dev.

23 Dec · View beside Stats opens a rotatable, zoomable catalogue model without adding it. Dev.

23 Dec · Clear Fleet and Undo Clear on editable fleet drafts. Saved copies and opponent untouched. Dev.

23 Dec · Catalogue View lacked vertical camera movement. Added ▲/▼ tap or hold, W/S and arrow keys, Reset and wider initial framing. Dev.

23 Dec · Ship model viewer: renamed Catalogue to Back, including already-open views. Dev.

23 Dec · Imperial twin broadside battery caps: 1,360 black centres across 36 distinct models, 37 hull references. Dev.

23 Dec · Three brass rings per broadside lance on 26 Imperial hull variants. Victory View now picks the actual fitted model in Bakka and Banisher. 373 list entries checked for model references, not individual clicks. Dev.

23 Dec · Dorsal twin cannon middle bands removed on Siluria family. Extended broadside lance tips; verified Mechanicus Gothic rings and Victory View via Bakka. Dev.

23 Dec · Weapon sweep: checked 275 model references for shared muzzle patterns, inspected patrol escort and Relentless geometry. Added 128 bore centres to three Venerable studies (gallery only), 32 to Relentless. Checked Victory, Gothic and Siluria viewer in staged Bakka. No claim of individual manual inspection for every model. Five parallel scenario reviews kept behind existing release gate pending rulings; no training approval.

23 Dec · Published v6370, Fleet inspection and weapon details. Confirmed live. Five new mission reviews remain gated.

23 Dec 2026 · Broadside proportions (creator screenshot): long lances, short twin guns. Dev art pass: seat ringed lances deeper, extend twin barrels and dark centres together. No changes to stats or dorsal weapons.

23 Dec 2026 · Supersedes partial broadside adjustment: remove lance sleeves; align tips with twin cannon bores on mixed hulls and family reference on lance-only hulls. Preserve three rings. Dev only.

23 Dec · Lunar raised lance plates hid the shaft even with aligned tips. Recess Lunar-pattern mount faces to cannon level; retain three rings and aligned muzzles. Dev.

2026-12-23 · Creator approved recessed housings; equal muzzle reach superseded. Broadside lances +50% from mount face to tip. Keep cannons, housings and dorsal guns unchanged. Dev only.

2026-12-23 · Creator changed broadside lance art from one to two per housing. Keep mount count, longer barrels and three rings per shaft. Visual only; no additional attack dice. Dev.

2026-12-23 · Keel wing simplified per creator: one swept blade, no shield relief, studs, rods or spikes. Preserve silhouette height and weapon fittings. Dev.

2026-12-23 · Creator correction to plain keel: retain one forward-facing black retrothruster at the tip, no probes or shield relief. Dev art only.

2026-12-23 · Creator chose four openings per hangar instead of extra detailing. Dev: 2×2 dividers on 168 bays across 18 Imperial-pattern variants, including refits. Cosmetic only; launch capacity unchanged.

2026-12-23 · Creator spotted inconsistent hangar tops after subdivision. Matched the gold header on each of four openings, 18 variants in dev.

23 Dec · Imperial detailing live v6395. Generated alternatives rejected; retain the existing composition and only refresh ship models. Claude clearance review still listed in audit/sightlines23.md.
23 Dec · Existing layouts, current Mercury and Lunar model renders live v6414 with creator approval. Verified front, back, inside and share against published images:
cover uploaded: cdn/value.cbfbf815b8cff6beb893d41acc3ba8ca244f1f027e21e4ba7c04ae077a2b83e8.webp
back uploaded: cdn/value.6219029b17d32fc50977a08f1855eb16657c3602f4a33094500fed6d3572441e.webp
inside uploaded: cdn/value.77f13c85c015a5a85b0b073b0b226f27db773f7faf4f0d99247bbf2eefdd825d.webp
share uploaded: cdn/value.841856e6f41dad4adf4e37180ff93f1e6ba46fc3cf07e4e31af0f928265084fa.webp
23 Dec · Dev only: repaired interrupted planetary limb behind title escort. Gameplay trailer cuts from captain footage for approval; keep off live until requested.
23 Dec · DONE in dev only: draw planets and moons on the shared tactical surface beneath ships and movement marks. Three Cobras visible approaching, crossing centre and leaving at reported camera angle in staged visual test. Movement and fire rules unchanged. Hold for approval.
23 Dec · LIVE ships-in-clear-view: tactical planets and moons, title planet horizon. Approved update. Neither gameplay trailer selected or published.

2026-12-23 · Dev · Selected ship description: Minimize keeps a single name strip across selections; Show Stats restores the previous compact/full choice. Separate dismissible inspections and brace prompts unchanged.
23 Dec · Task 9 · Single Campaign Menu on sector maps. Tested custom setup, cancel End and quit in isolation. No production save touched; no publish.
23 Dec · Task 9 supersedes prior Campaign Menu: direct quit on both sector maps; no restart or end. Dev only.
23 Dec 2026 · Clarification supersedes direct quit: Restart duplicated End. One Campaign Menu on sector maps; Save & Quit keeps progress, End permanently clears only this command after confirmation. No Restart.
23 Dec 17:38 UTC · Published and confirmed v6451: four solo scenarios, Campaign Menu (Save & Quit / End), Minimize, planet visibility fixes. No tuning adoption.
23 Dec 2026 · Dark Eldar free Mimic approach: replace repeated binary distance and pivot prompts with movement fan, helm trim, undo, Set Course or Hold. Keep 15 cm, one pivot, obstacles and normal turn.
23 Dec 18:19 UTC · Dark Eldar Mimic Engine controls published and confirmed live v6454.
23 Dec · XR Dark Eldar L35: Mimic is a basic move up to 15 cm. Removed blanket terrain and ship crossing veto for players and AI. Apply normal travel hazards, preserve turn-one move. Dev.
23 Dec · XR Mimic Engine (creator supplied): first enemy marker contact within 30 cm permits the torpedo line. Corrected wide arcs, marker radius and contact order; ram hits and boarding declarations expose attacker. Solo dev.
2026-12-23 · Creator request: Setting the Table starts at 8× instead of 1×. Manual cycling and battle speed unchanged. Dev.
2026-12-23 · Mobile: orbit switch moved from overlapping shooting row to Actions during battle, both directions. Dev.
2026-12-23 · Published v6459: orbit via Actions on mobile, 8× setup, solo Mimic movement and targeting corrections. Confirmed live.
2026-12-23 · Dev: mobile trophy and medal pages separate Back from paging, clear result controls and space cards for smaller screens.
2026-12-23 · Published v6463: roomier mobile trophies and medals, unobstructed navigation. Confirmed live.
2026-12-23 · Creator request: Wolfpack Tactics Expert changes from 75% escort points to no capital ships or at least two escorts per capital ship by count. Five wins, same progress, solo and duels. Dev.
2026-12-23 · Green Tide campaign drafts: add Looted Cruisers to native catalogue. XR Orks L112–120, three native kroozers per looted cruiser. Dominator nova becomes front FP6 30cm Killkannon. Dev.
2026-12-23 · Published v6467: Green Tide campaign Looted Cruisers and Wolfpack ship-count rule. Confirmed live.
2026-12-23 · Dev: Looted Cruisers in regular Green Tide muster as well as campaign drafts, separate from Save/Clear. Fixed rosters excluded.
2026-12-23 · Published v6469: Green Tide Looted Cruisers in regular muster. Mobile add checked with three Bashas. Confirmed live.
2026-12-23 · Dev: Hold On to Your Butts lowered from five ramming kills to one at creator request. Same saved counter and trophy.

24 Dec 2026 · 10:34 UTC · Read Claude Reviews 21–23. Task 7 restart: 15 cm battleship turn option repaired. Old run /tmp/sharp23-1633 stopped during update 47, 46 recorded updates (92,000 scheduled slots, not clean completions). Kept separate. Fresh /tmp/sharp24-1033, run-name 88477287, 200k target, independent of laptop. No adoption. First step started, 147 eligible scenarios. Pilot labels/search unchanged.
24 Dec · Release checks: 118 sourced solo fan missions, including Treasure Fleet, Reunion at Daemon Run and Surprise at Lachlon II. 60 held, 33 incomplete assets. Lachlon uses the original text for the 120cm orientation rather than the later diagram; interpretation shown in game. Claude reports Academy 1–4, 6–8 finished, remaining six opened. One-ram trophy pending publication with lessons, 15 cm AI pivot and missions.
24 Dec · v6480 confirmed live. Three reviewed solo missions (118 total), battleship pivot, Academy fixes, ramming trophy and result highlights. Quick checks, solo catalogue and opening Academy list passed. Sharp training separate, not adopted.

24 Dec · v6490 confirmed live at 13:14 UTC. Claude’s nine changes: five guided Naval Academy lessons, phone coaching, drill corrections, Auto Fire at Will and free gravity turn before All Ahead Full. Automated Academy coach, orders, practice, shields and auto-fire checks passed (6/6 guns fired, torpedoes held, orbit prompt checked); not a manual playthrough of all lessons. Sharp remains separate.

25 Dec · Task 7 recovery supersedes 24 Dec working path: /workspace/sharp25-0615 · f7ff7833 · epoch 227 from a5935b5. Keep the old 44 updates separate (files no longer available). New run uses tools/tune-sharp.sh and audit/run25/checkpoint.py. No adoption until review and approval.

25 Dec · Task 7 owner restart · f7ff7833 stopped during step 16, never resume. Preserved 15 steps (7,474/7,500 matched sets), checks, tag and all 216 available recordings from this run; verified round trip in audit/run24/README.md. Dec 23/24 temporary runs not present. New 7c8e14e7 at /workspace/sharp25-1127, from c8e5c5d, rules 230, step 1 started 11:27 UTC, 163 scenarios; recording all eligible games. Verified first sample: 7 candidate saves, 6 fan mission games, movement and dice present. 100 updates scheduled then compare, no adoption. Warp Space solo dev; warp audit, packing and pilot checks passed. Live v6490 unchanged.

25 Dec · 11:46 UTC · Claude handoff · Task 7 fresh run /workspace/sharp25-1127 · 7c8e14e7 · epoch 230 · first update complete, 497/500 matched sets, 3 skipped (indices 24, 35, 108). Recovery copy verified. Scheduled slots are not save counts. Retired f7ff7833 handoff in audit/run24/README.md. Do not resume the old run.

25 Dec · 11:46 UTC · Claude handoff · Task 7 fresh run /workspace/sharp25-1127 · 7c8e14e7 · epoch 230 · first update complete, 497/500 matched sets, 3 skipped (indices 24, 35, 108). Recovery copy verified. Scheduled slots are not save counts. Retired f7ff7833 handoff in audit/run24/README.md. Do not resume the old run.

Task 7 · 25 Dec · 17:29 UTC · Sharp 7c8e14e7 (rules 230) · 21/100 updates verified. 41,736 battles counted in 10,434 complete sets, 66 sets excluded. Still training; final review and adoption pending. See PROGRESS.md for the 20k and 40k checks. Do not start another run.

25 Dec · 18:48 UTC · Task 7 · 7c8e14e7 still running, 26/100 updates backed up. 51,680 battles counted; no scenario overlap with rules changes 231–240. Next comparison at 60k scheduled. Review pending, no adoption. See PROGRESS.md.

26 Dec · Sharp 7c8e14e7 55/100 milestones and comparisons through 100k in PROGRESS.md. Continue as a frozen study, not as current-rule play. Recheck older recordings using unpacked positions for rule version 245 before using any in learned evaluation. No adoption.
26 Dec · Task 8 eligibility count through step 55 done: 98,270/109,450 recordings pass version 245 after unpacking. Exclude the remaining 11,180 when selecting for current evaluation, keep originals. Later steps and rule revisions need their own check. Pilot labels and paused search retained.
26 Dec · Task 0 · Savi followed reviews 45–50. Build, deployment, bonus points and result selection batch done, full architecture check passed. See audit/architecture-plan.md and PROGRESS.md. Remaining: first-placement choices, special prompts and further shared settlement branches where useful. No adoption or release.

- [x] 2026-12-26 · Full architecture batch after mission dispatch changes — 344/344 reference games match, deployment and scoring assertions passed. See [progress](PROGRESS.md). Dev only.

- [x] 2026-12-26 · Full architecture batch after mission dispatch changes — 344/344 reference games match, deployment and scoring assertions passed. See [progress](PROGRESS.md). Dev only.

26 Dec · Task 7 · 63/100 frozen updates backed up, 125,288 counted. 120k check recorded in PROGRESS.md. Pending: finish, held comparison and decision before weights or fleet search; keep pilot labels separate. No new run.
26 Dec · Follow-up · Profile the phone's slow frame during battle log/recording on recurrence before changing replay behaviour. No evidence yet of a persistent problem.

26 Dec · Task 0 · First placements and special prompts done in dev, 344 reference replays and 38 before/after battles matched. Next: shared settlement where clearer. See PROGRESS.md.

26 Dec · Task 8 · Eligibility through update 63 under rules 246 complete: 112,507/125,386 pass. See PROGRESS.md. Recheck later steps and subsequent rule changes before use. No adoption.

26 Dec · Sharp frozen study at 84/100 verified. Task 8 now running independently of Task 7 per the new checkpoint order. Savi preparing first local ~100k curve from recovered 227 and 230 recordings filtered under 247. Claude: other-machine recordings not available here; keep the pooled checkpoint open. Standard turns for training, whole 40/80 families and separate initiative games reserved. Still open: pilot review, handset frame profiling, shared mission settlement, next Sharp checks and later decision gates. No promotion, list search or publishing.
26 Dec · Procedure, splits and gates for the first local evaluation: [checkpoint](audit/checkpoint26.md). Keep the full 240-game alternate-turn test batch apart (14 games forced standard). The task 7 milestone history and Task 8 dry run are in [progress](PROGRESS.md).
