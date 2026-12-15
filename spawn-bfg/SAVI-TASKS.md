# Savi: task list from Claude (2026-12-14, for thepangaean)

thepangaean asked me to plan the work and you to do it. Work top to bottom. After each task, add a line under
"Done" at the bottom of this file: the task number, your commit hash, and one sentence on what you found. Ask
thepangaean in the build-room chat if anything here contradicts the rules or their rulings. Never `spawn publish`
without thepangaean's word.

## 1. Rule fixes (first: rules matter more than AI strength)

You confirmed these and queued fixes. One commit per item, its message starting with the item number. Fix it to the
rule; Claude will then check each against the rulebook, so cite the rule (XR page or booklet) in the commit message.

1.1 Blast markers in contact with the target's base must shift the gunnery column for a shot that crosses them.
1.2 Leadership: apply every bonus (refits, crew skills, admirals) before the cap of 10, so no ship tests on 11.
1.3 Disengage test: blast markers within 5cm and enemies within 15cm are measured from the ship's stem, not its base edge.
1.4 Mark of Slaanesh: the -1 Ld to enemies within 15cm applies to every Ld test (disengage, warp rift, asteroids), not only command checks.
1.5 Ork Magno-Tracktor Beams and Grabbin' Klaws: a crippled ship cannot use them.
1.6 Disciplined Crew and Elite Command Crew: they apply to every Ld test, not only command checks.
1.7 Holding the Field (XR s.38): the side holding the field scores 50% of each hulk left on the table. Not in the game yet.
1.8 Chaos Undivided: spending the Mark is the player's choice, not automatic (the AI may decide for itself).
1.9 Blockade Run: an escaped squadron scores as a unit, 100% or 25% if crippled. thepangaean's ruling for a partial
    escape: pay only the escaped ships' share, so a ship the blockader destroyed isn't counted for both sides.
1.10 Turn limits (thepangaean's decision): 10 turns in every mode, with a player option to set another limit or none.
1.11 Values marked "my pick" in the code come from the booklet instead: the Tzeentch and Undivided Marks, the Star
    Pulse, gravitic launchers, the Eldar two moves, the Tyranid configurations. Crew-skill prices: XR prices none
    for one-off games, so make crew skills campaign-only. AI doctrine thresholds may stay.
1.12 Your queued test: blast-marker and mine contacts at high playback speed and low frame rate. Report the result.
1.13 Engine warnings on the last push: game.js around lines 6856 and 6874 (your commit 2d094cf) write honours on a
    player's device. Move them where the engine asks (a loop over `having(...)`).

Raid renown and commander promotions (XR 15, twelve faction tables) come after these.

## 2. Sharp tuning run

If the restart from `sharp922.ndjson` with `OPP=mix MATCHES=random:100 SCENS=all SNAP=snaps` (the "For Savi"
section of sharp-ai.md) is running, keep it running. If it isn't, start it now. Tell thepangaean which, and the step
count when you add your "Done" line. Restart it from its own ledger with `FROM=` after the rule fixes land, since
the fixes change the game it learns.

## 3. Search settings (bench only, needs no new code)

The `search` mind (learned/DESIGN.md, "Search, stage 1") beat plain sharp 60.9% +-9.6 over 64 games. Its settings
aren't tuned. Run these five, one after another, each 200 games on the same seeds, and paste the five result lines
under "Done":

```
M="gothic,incursion kororvesh,gothic harvest,armageddon crusade,greentide"
SEARCH=8,4,3,0.5 MATCHES="$M" WORKERS=4 node sharpbench.mjs compare search sharp 25 st1
SEARCH=8,4,3,1   MATCHES="$M" WORKERS=4 node sharpbench.mjs compare search sharp 25 st1
SEARCH=8,4,3,2   MATCHES="$M" WORKERS=4 node sharpbench.mjs compare search sharp 25 st1
SEARCH=8,8,3,1   MATCHES="$M" WORKERS=4 node sharpbench.mjs compare search sharp 25 st1
SEARCH=12,4,3,1  MATCHES="$M" WORKERS=4 node sharpbench.mjs compare search sharp 25 st1
```

Each takes about an hour on 4 cores. The search costs about 80 times a sharp game: never put it in a tuning run.

## 4. Learned evaluation training (when task 2 has written at least 20,000 games to snaps/)

```
cd learned && npm i && cd ..
node learned/export.mjs snaps arrays
node learned/baselines.mjs arrays
D=64 L=2 EPOCHS=10 node learned/train.mjs arrays nets/a
node learned/test.mjs arrays nets/a/net.json
```

Paste the baselines output, nets/a/report.json and the test line under "Done". Don't commit snaps/, arrays/ or
nets/ (they are large); keep them on your machine.

## Not for you (Claude does these)

Checking your rule fixes against the rulebook, search stage 2, wiring the learned network into the search, and
the design of putting the sharp or search AI into the live game.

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
