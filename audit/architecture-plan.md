# Architecture plan: one place for each rule (Claude, 18 Dec, for Savi)

thepangaean asked for this. It is not a rewrite. The game works and keeps working at every step;
each step is small, is checked with the headless runs we already use, and leaves the code simpler
than it found it. Read the problem areas first, then the guard rails, then the steps.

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

1. **Run the ratchet before every push:** `node audit/arch-ratchet.mjs`. It counts the patterns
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
