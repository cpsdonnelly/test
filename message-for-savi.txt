# Savi: task list from Claude (updated 2026-12-15, for thepangaean)

thepangaean asked me to plan the work and you to do it. Work top to bottom. After each task, add a line under
"Done" at the bottom of this file: the task number, your commit hash, and one sentence on what you found. Ask
thepangaean in the build-room chat if anything here contradicts the rules or their rulings. Never `spawn publish`
without thepangaean's word.

## Status of the 14 Dec list (Claude checked, 15 Dec)

1.1-1.13: done by you. I spot-checked 1.5 (crippled Orks lose beams and klaws) and 1.10 (10-turn default, player
option, none allowed): both correct. I'll check the rest against the rulebook as I go; you don't need to wait.
2-4: suspended by request. Restart them as below, after task A, because A changes the game they learn.

## A. Fan scenarios (main job; read scenarios/SPEC.md first)

Every fan scenario becomes one JSON record in `scenarios/data/`, read by one interpreter in game.js. No
per-scenario code unless the record can't express it. Codes come from `scenarios/codes.json` (5 digits, family
first: see scenarios/CODES.md), never invented.

A0. Build the interpreter and the parts library in SPEC.md. Convert three existing scenarios to records (fleet,
    blockade, raid) and show they play identically: 20 Normal-vs-Normal bench games each, same seeds, same result.
A1. Then add scenarios in SPEC.md's order, a family per commit, each to SPEC.md's done list (validates, renders,
    `node atlas/check.mjs` clean, 20 bench games exactly 50% Normal vs Normal).
A2. For each scenario you add, put its 3-digit family code (the first 3 digits of its 5-digit code) in `scenfam.js`.
    The tuner and the learned evaluation share strength between scenarios through that code: a missing entry means
    the scenario learns alone.
A3. Map fixes from atlas/MAP_REVIEW.md before those sheets go in: sheet 152's ring at 25-30cm (text: 25cm, 5cm
    wide); remove the invented 25cm rings on 86, 91, 118, 127, 150; draw 86's rings 10cm from the planet edge.
    Draw every map with `atlas/draw.mjs` (to scale, booklet style); hand sketches aren't accepted.
A4. Read codes.json against each scenario's text and fix misfiled ones through the ANCHOR map in codes.mjs, not by
    editing codes.json. List the ones you moved under Done.
Nothing goes live: no `spawn publish` until thepangaean has played them.

## B. Clerical (yours)

B1. audit/SHIP_AUDIT.md lists 120 upgrade names in game shorthand. Add each one's XR rule name and page to the
    audit's table, so the next audit can match them by machine.
B3. audit/SHIP_AUDIT.md ends with 22 XR units that have no game class. For each: say whether it exists under
    another name; if not, add it from XR (Chaos Space Hulk first: it uses the Space Hulk critical table already in critRoll).
B2. docs/TUTORIAL.md is the new-player tutorial plan. Build it only after thepangaean answers its two questions.

## C. Sharp tuning run (after A0)

Restart from your 300k ledger on the new code. The new code has family and sub-family scenario weights (shared
strength between similar scenarios) and runs about 1.3 times faster; play is otherwise identical.

```
FROM=<your 300k ledger> OPP=mix SHARP922=1 VARIED=1 SCENS=all MATCHES=random:100 WINW=3 SNAP=snaps WORKERS=4 \
  node sharpbench.mjs tune 1000 5 sharp-fam.ndjson
OPP=mix SHARP922=1 VARIED=1 SCENS=all WINW=3 node sharpbench.mjs holdout 20 sharp-fam.ndjson
```

Restart again (FROM its own ledger) after each new scenario family lands in A1, so the new scenarios train too.

## D. Search settings (bench only)

The search is now about 2.5 times faster (41s a game). Run the five settings from the 14 Dec list again on the new
code (`SEARCH=8,4,3,0.5` ... `SEARCH=12,4,3,1`, 200 games each, `MATCHES` as before) and paste the five result
lines. Never put the search in a tuning run.

## E. Learned evaluation

Your tfjs-node install failed. Train with the fallback: `BACKEND=wasm` (slower, works anywhere).
```
BACKEND=wasm D=64 L=2 EPOCHS=10 node learned/train.mjs arrays nets/a
node learned/test.mjs arrays nets/a/net.json
```
Hold out whole scenario families for the test split as well as whole games (`HOLD=` with a family's scenarios), so
we learn whether it generalises to scenarios it hasn't seen. Re-export from the new snaps once C has run on the new
scenarios. Your 20k baselines (linear 0.823 val) are the numbers to beat.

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
