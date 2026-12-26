# Architecture plan: one place for each rule (Claude, 18 Dec, for Savi)

thepangaean asked for this. It is not a rewrite. The game works and keeps working at every step;
each step is small, is checked with the headless runs we already use, and leaves the code simpler
than it found it. Read the problem areas first, then the guard rails, then the steps.

The question behind it, the exceptions rule and progress to 26 December are in SAVI-TASKS.md, task 0.

## Why

`game.js` is 1.7 MB in about 15,000 lines, some over 60,000 characters long. Of its 1,389 functions,
833 are named after the task that added them (`pelEntry83`, `defences1051`). 250 game-state fields and
302 ship fields are too. Scenario rules mostly live as checks inside general code: 702 tests of
`scen === '...'` and 588 references to a fan sheet's number. A rule is often written in several
places, and the copies drift apart. Nothing stops the next patch from adding one more copy, and our
checks ("it parses", "headless games finish") pass whether a rule lives in one place or five.

The cost is real and already showed up: rules fixed in one place and missed in another.

## Problem areas (with locations, game.js line numbers as of 18 Dec)

1. **The 20mm attack-craft marker is not one constant.** `WR` exists (half a marker), but contact
   distances are written as offsets in 14 places: `base+WR+.001` (9659, 9666, 9719), `base+WR+.002`
   (6029), `WR+1e-6` (3255), `BM+WR+1e-7` (9704), `WR+.1` (9655, 14916, 14920), `WR+.15` (2624),
   `2*WR` (2499, 9663). The tolerances differ for no rule reason. Earlier these copies had drifted to
   0.6, 1.6 and 0.5 of the true size, and fixing that took a hunt through the file (503ec488).
2. **Ordnance hazard odds are typed twice.** `moveSalvo` (9149) applies blast markers and gas/dust
   clouds (6 destroys, seeking 5+). The AI's prediction `torpPath` (11085, mine) re-types the same
   odds as `5/6` and `4/6`. `torpClash` (11075, mine) re-derives salvo-on-salvo contact. If the rule
   changes in `moveSalvo`, the AI quietly predicts the old rule. I made this problem; step 1 fixes it.
3. **Scenario rules inside the engine.** The functions holding the most scenario special cases:
   `buildPhase` 110, `finish` 46, `deployPhase` 39, `scenarioPhase` 32, `rollPackages100` 30,
   `buildWhy` 29, `domin93` 27, `run1080` 23, `vp` 22, `defaultBuild` 21, `muster` 15. Core turn code
   is mostly clean (`click` 11, `moveWave` 2, `endMovement` 2, `moveSalvo` 1): keep it that way.
4. **Flags patched across a module boundary.** Example (mine): Crown Belt defence platforms were
   marked on fleet-list units, the mark did not survive list-to-ships, so `roster1051` re-marks them
   after the ships exist. The fix belongs in the list-to-ships step: units carry a role field and it
   is copied with them.
5. **Very long lines.** 10 lines exceed 2,000 characters. A diff of one of them shows nothing
   useful, and a stray `//` comment on one swallows the rest of the line (this broke game.js twice).
6. **Task numbers as names.** `pelEntry83` tells the next reader which request added it, not what
   it does. The register already records the request; the name should say the job.

## Guard rails (start using now)

**The checks, run once at the end of a batch of tasks, not before every push (owner, 18 Dec: favour progress). `tools/check.sh` runs them all through `node audit/architecture.mjs` in about a minute; `QUICK=1` runs the first two in a second:**
- `node audit/arch-ratchet.mjs`: patch-shaped code in game.js may not grow (now also counts list-style scenario tests).
- `node audit/boundaries.mjs`: each logic module keeps its boundary. rules.js and sheetPoints.js are pure
  (no imports beyond rules.js, no G/globalThis, no Math.random, no changing objects passed in); objectiveAI.js
  reads and decides but never changes state; scenario hooks work through the context object the engine passes
  and never read G directly; no module imports game.js. Known violations sit in audit/boundaries-baseline.json
  (2 writes in sheetGoals.js, 9 direct G reads in scenarioHooks.js) and may only go down. A new module gets an
  entry in MODULES at the top of the script when it is created.
- `node audit/golden.mjs check`: 344 seeded headless games over 43 scenarios (all 31 XR, 12 fan sheets) must
  end exactly as recorded in audit/golden.txt. A pure refactor must pass. A change meant to alter play runs
  `node audit/golden.mjs record` and says so in its commit message. Two unchanged runs match in all 344 games;
  a slip in one hazard's odds changed 13. It plays through sharpbench.mjs, so it also catches the bench breaking.

These catch some shortcuts, not every boundary violation: the ratchet counts surface patterns and can be
dodged by rewording, and the boundary check only covers modules listed in it. Code still inside game.js has no
boundaries to check until it moves into a module, so review remains the guard there.

1. **Run the ratchet at the end of each batch:** `node audit/arch-ratchet.mjs`. It counts the patterns
   above in game.js and fails if any count goes up. When a count goes down, run
   `node audit/arch-ratchet.mjs --save` to lock in the lower number. Baseline: `audit/arch-baseline.json`.
2. **No new scenario checks in general code.** If a scenario needs different behaviour in deployment,
   entry, movement, shooting, scoring or the end of the game, give it a hook (step 2), not an `if`.
3. **No new rule numbers in code.** Distances, odds, speeds and limits go in `rules.js` (step 1) and
   are read from there by the engine and by the AI. The AI never re-types a rule to predict it.
4. **Name by job, not by task.** New functions and fields are named for what they do. Put the
   task number in the register and the commit message.
5. **Fix at the source.** If data is lost between two steps (list to ships, save to load), fix the
   step that loses it; do not re-mark things afterwards.
6. **One rule, one change.** A commit that changes a rule changes it in one place. If you find you
   are editing the same rule in two places, stop and move it into one first.
7. **Keep lines short.** New code goes on normal-length lines, and comments use `/* */`, never `//`
   in the middle of a line.
8. **Still check as before:** acorn parse, engine verdict, headless games of what you touched.

## Steps (in order; each is one or a few commits)

1. **`rules.js`, the rules-constants module.** Move in: marker size (`WR`, one contact tolerance),
   contact distances (ship, wave-to-wave, blast, mine), ordnance hazard odds, torpedo contact, and the
   speeds and ranges of ordnance. Export small functions where a rule is more than a number
   (`touches(a, b)`, `hazardSurvival(salvo)`, `salvosMeet(a, b)`). Make `moveSalvo` and `torpPath`
   call the same function, and the same for `torpClash`. Check: the 14 inline marker offsets and 5
   inline odds in the ratchet drop to 0; headless games give the same results with the same seeds.
2. **Scenario hooks.** One registry: `SCEN_HOOKS[scen] = { build, deploy, entry, endTurn, score, end }`.
   The engine calls `hook('deploy', ...)` where it now tests scenario names. Move one scenario at a
   time, starting with the hot spots (`buildPhase`, `finish`, `deployPhase`), XR scenarios first,
   then fan sheets by family (`scenfam.js` already groups them). Check after each scenario: both
   seats play headless to the end, same seed gives the same result.
3. **Fan sheets declare, code interprets.** Where several sheets share a rule shape (timed entry,
   escape edge, objective markers, carried damage), make it a sheet field read by one interpreter,
   not a sheet-number check. `fan678.js` and the JSON sheets are the right home.
4. **Rename as you touch.** When a step moves a task-numbered function, give it a job name and keep a
   one-line alias only if the bench or saved games still call the old name.
5. **Split game.js along the seams the steps create:** rules, scenario hooks, AI, UI, set-up. Only
   after steps 1 and 2, so each move is a cut along a line that already exists.

## What this plan does not change

No rule changes and no AI changes. Every step must play the same as before (same seed, same
result) unless a step finds two copies of a rule that disagree: then the copy XR supports wins, the
other is a bug fix, and it goes in the register like any ruling. Do not restart the tuning run for
pure moves; restart it after a step that fixes a disagreement.

## 18 Dec · Task 0 batch entry point

Run `node audit/architecture.mjs` from the world root at batch end. `--save` lets only the two structural baselines fall, never updates the recorded games. This is a developer command, not a server-side push hook and not a game tool. Requires Node with acorn and eslint-scope available. Golden uses up to three independent scenario processes with one worker each, retaining the fixture order. Recording remains separate. Check battles from the same revision, with normal bench environment defaults.

The shared loader now owns platform stubs, import relocation and binding exports; Sharp supplies fleets, clock reset, draft policy, seat labels and an optional event observer rather than rewriting engine functions. The observer's trace belongs to the benchmark, never to battle state. The structural guard checks the listed modules and their declared dependencies; the old count of nine G matches in hooks counted explicit parameters and their uses, not nine proven global reads. Scope analysis now distinguishes them. Pure-module checks include computed assignments, deletes and common mutation methods, not arbitrary effects via helpers. No blanket purity guarantee for gameplay code still in game.js.

## Battle record discipline

Run the architecture batch with real Node, not an executable identified by its name alone. The reference comparison prints runtime, engine version, system and a digest. It launches isolated Standard fixtures without inheriting the training environment. The check compares the original lines exactly, in order. `probe` can diagnose a runtime or subset (`GOLDEN_SCENS`); it is never a passing substitute for `check`. Only a deliberate gameplay change warrants a new `record`; a complete record now saves a runtime receipt beside it. No receipt is inferred for an old file. Diagnostics show scenario, zero-based seed index/seat and affected fields. The single gate never issues `record`.

Guarded logic has to pass all platform data, time, random choices and state explicitly. Pure modules cannot import action modules even through an allowed list. Check the module registry into the baseline with `--save` when coverage grows. A protected module cannot simply be dropped from the list. The static audit is still not an interprocedural proof of purity.

Known matching runtime on Linux x64 (2026-12-18): Node 22.16.0, V8 12.4.254.21-node.26. Use that binary explicitly for the batch (acorn 8 and eslint-scope 8). The Bun 1.4.4 compatibility output from the earlier run did not match the reference; the runtime used for the original recording was not logged. Do not rewrite history to assign it one.

### Fleet selection
The sheet `muster` key names a recipe, not permission to replace a chosen fleet. Only forced starts ignore the supplied list. `presetVerdict` distinguishes a completed check (null or error) from ordinary list validation (undefined). `fullMuster` owns full-strength list upgrades. Scenario policy supplies patrol overrides, availability, reserved points and defaults. Add rules there, not to a builder. The audit guards selected multi-line builder bodies and protects recorded pure policies from being downgraded. Optional `MUSTER_PRIOR` is an absolute directory containing the pre-batch world's modules; compare fleets, limits, points and refusals in addition to the fixed battle record. This is a local batch, not a remote push hook.

### Boarding and withdrawal
Keep ship choices, prize arithmetic, search assignment and cargo display separate from battle mutations. Selection may use checked status, never hidden cargo identity. Use the current mission, even if the AI evaluator was built in another scenario. Use the saved mission for save validation. `BOARD_PRIOR` optionally points to a previous world snapshot including learned modules and the bench, to compare both seats of additional affected sheets against identical inputs. This exercises scenarios as a regression check only, never changes release or training status.

### Candidate positions
Validate the decoded graph against its own plan, class and list tables. Never install a candidate in the active game to see whether it is valid. Check common marker links first for editor and saved positions alike; require rendered parts and board extents on resume. Keep wire fields and old Slot masks intact. Put fleet-specific invariants in missionState and shared placement geometry in positionPolicy. A POSITION_PRIOR directory with the prior modules, audit/loadgame.mjs and learned/ enables additional scripted save cases and paired comparisons in the one end-of-batch gate. This is manually invoked.

18 Dec · Reference data: write each sheet’s `info` in `scenarios/data`, then run `node scenarios/referenceIndex.mjs`. This builds the small runtime projection; never patch it directly. Both captain views and solo use the same non-modal card. XR quotes live in one table, not in the HUD. Campaign groups declare episodes once in sheet setup. The simulation consumes the selected scenario from setup rather than cataloguing campaign keys again.

### 26 Dec · Fleet choices, deployment and scoring (Savi)
`sheetSetup.js` names the action once for each timing window. `fleetSeats` runs after the printed fleets are seated and before printed captains; `beforeFormation` precedes formation selection. `afterDraft` is for the draft only. `beforePlacement` precedes the deployment prompt, `beforeRoll` follows scenario stations. `nextPlacement` chooses the next side, not the first, with a snapshot of all unplaced non-reserves. `afterPlacement` runs before the initiative step, `afterInitiative` only after standard initiative. Use the existing shared branches for fleets, tournament packs and other cross-mission rules. Keep the list of handlers and their consumers in sync (`audit/missionSteps.mjs`, also in the batch).

Before deployment (Claude): `world` lists the terrain a page prints itself, `setOut` lists what the mission lays out, in order, and `manifest` names one cargo choice. `zones` names a deployment area only that mission has, and `dress` lists the named ships and fittings its fleet carries. Garrisons, late groups, arrivals and bought defences stay shared settings, read by `beaconSetup` after the steps. Checked by `audit/turnSteps.mjs`.

`extraVP` adds a mission award to ordinary losses, not a replacement total. `finalReport` selects an existing special report and optionally a winner policy. If no winner function is present, use the ordinary sheet verdict; a winner function returning undefined means preserve the VP decision, null means draw, 0 and 1 are sides. Do not substitute truthiness or a nullish fallback. A shared scenario's `orbitControl` or `flagshipHunt` hook is used by set-up, scoring and the display. No save keys changed. Remaining: special placement choices and first-side prompts, then more shared scoring/settlement branches where clearer than the current code.

### 26 Dec · First placement, prompt timing and initiative (Savi, after Claude 51–53)

`firstPlacement` names the opening decision when ordinary deployment would choose a first side. It consumes the existing roll, not a fresh one. Do not move these decisions ahead of fixed orders or behind pack deployment. `placementOverride` acts **after** the choice and any minor first side: Resvar's defender still places first without removing its earlier dice. `placementStep` sees the current side and edge, before corner pair and unit selection. It can run on every pass, including a retry: keep the chosen corner, table end or die even if the result is 0 or false. `placementHint` addresses only a human with a unit to place. `nextPlacement` is unchanged.

`initiative` names a turn-one roll, never a placement roll. Rating and Breakthrough go straight to approach. Shadowsun still passes through the ordinary after-initiative window. The shared tournament, flagship, patrol and late-field sequencing stays in deployment. The human prompt check in audit/placementChoices.mjs uses the actual choice callbacks without changing the game. No new save keys or intended rule changes.
