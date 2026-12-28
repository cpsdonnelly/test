# Sharp tuning

**27 December update: get the new download before your next run.** Saved games now hold everything the learned evaluation needs: the mission score and progress, objective markers, exact damage, orders, upgrades and Marks, Leadership and rerolls.

1. In your old `training` folder, close the tuning window, double-click `Pack results`, and upload the `.tar` file it makes in `send`. Those games and results still count.
2. Download this repository again (green **Code** button, **Download ZIP**, branch `main`) and extract it to a **new** folder.
3. Double-click `Tuning` in the new `training` folder. It starts a new run with its own random battles.

If you copy an old `runs` folder across, the trainer packs it, keeps it under another name and starts a new run.

Sharp (the Hard AI) scores its options with named weights (`SHARP` in `game.js`), each with offsets per scenario seat (attacker or defender), scenario family, own faction, enemy faction, fleet list and turn mode. The tuner (`sharpbench.mjs tune`) improves them by SPSA: each step plays the weights nudged up against the same weights nudged down, on the same fixtures, and moves every weight toward the side that scored better.


**Easy way:** double-click `Tuning` in this folder (`.bat` on Windows, `.command` on a Mac). See [README.md](README.md). The commands below are what it runs.

## Run it

On Windows or a Mac, use the start file above. On Linux, one command does the whole run, from the `spawn-bfg` folder:

```bash
bash tools/tune-sharp.sh ../my-run
```

It copies the game into `../my-run`, plays 200,000 games, and compares the result with the live Hard AI at the end. Run the same command again to resume. `WORKERS=8` in front of it plays 8 games at once (about 400 MB of memory each). Savi's machine took about 30 hours for 200,000 games; yours depends on how many games it plays at once.

The same run by hand:

```bash
SHARP922=1 SCENS=all MATCHES=random:100 WINW=3 VARIED=1 OPP=mix PILOT_STAGE=base START=hard GOALW=2 SNAP=snaps SNAPRATE=1 WORKERS=4 \
  node sharpbench.mjs tune 100 5 ledger.ndjson
```

`tune STEPS PAIRS LEDGER`: STEPS updates, PAIRS games per matchup (with `MATCHES=random:100` that makes 2,000 games per update), results added to LEDGER. Rerunning the same command resumes. Don't change the game's code during a run: the trainer refuses to resume on changed code.

How it learns: every matchup gets its own small random changes to the weights and is played twice, once with the changes and once with them reversed. Each weight then moves according to the matchups it took part in, in steps sized to how steady its signal is.

| Setting | Meaning |
|---|---|
| `PILOT_STAGE=base` | move only the shared weights: the base weights, how they change with the fleet, and the faction offsets. Offsets for single missions come in later stages |
| `START=hard` | begin from the weights the live Hard AI uses, and use them as a sparring partner. Leave it out to begin from the untuned defaults |
| `GOALW=2` | draw missions with a goal (escape, orbit, salvage and so on) twice as often as plain battles |
| `SCENS=all` | every finished battle: 31 from the rulebook and released missions (117 are released on 24 Dec, though a few are kept out of training). Unfinished missions are left out |
| `MATCHES=random:100` | 100 random faction and fleet-list matchups per update |
| `OPP=mix` | opponents: half Normal, half the frozen starting weights |
| `WINW=3` | weight of the result against the victory point margin |
| `VARIED=1` | random legal fleet builds |
| `SNAP=dir`, `SNAPRATE=1` | save every game for the learned evaluation: positions, actions and dice, about 1 GB for 200,000 games |
| `MODES="std bag init adj"` | also train under the alternate-activation turn modes |
| `BUILD=1` | tune the fleet builder instead (see fleet-builder.md) |

## Separate runs and combining them

`RUN_TAG=name` gives a run its own random battles and its own trial changes. The start files choose a random tag for each new run and keep it in `runs/tuning/run-name.txt`. Without a tag, two computers replay the same run and the second one adds nothing.

```bash
node tools/combine-runs.mjs combined.json ledger-a.ndjson ledger-b.ndjson
```

This averages the final weights, counting each run by the games it played. It refuses runs with the same seeds, a different trainer version or different starting weights. It also prints how often the runs moved a weight in the same direction: 50% is what chance gives, so a figure close to 50% means the runs haven't found anything they agree on.

## Check progress

```bash
node audit/settleTest.mjs ledger.ndjson                  # settled / wandering / drifting, per weight and seat
node sharpbench.mjs holdout 20 ledger.ndjson             # final weights vs the starting weights on fresh seeds (use the run's settings)
node audit/sharpSettlement.mjs ledger.ndjson.settle      # the tuner's own 100,000-game movement report
```

`settleTest.mjs` judges each weight against its own noise: SETTLED (no trend, stays in a band), WANDERING (no trend, but moving like a random walk) or DRIFTING (still trending). Expect about 5% DRIFTING by chance alone.

Every 20,000 games the trainer also adds a line to `ledger.ndjson.checks`: wins, draws and losses for Normal, the tuned AI and the live Hard AI, each against Normal. `goals` is the same comparison in the goal missions. If tuned is no better than hard after 200,000 games, more games are unlikely to help.

## Status (23 Dec)

Two long runs came before this set-up. The first (112,000 games) moved every weight on every step, so 86% of them wandered at random. The second (540,000 games, rules epoch 210) fixed that but still trained 15,348 weights at once: it won about 65% of its checks against Normal in its first third and in its last, so it had stopped improving early. The new set-up tunes the shared weights first, leaves out unfinished missions, plays goal missions more, and checks itself against the live Hard AI. On 23 Dec the update rule was replaced too: before, all 2,000 games of an update gave one number shared by every weight; now each weight learns from its own matchups. It has passed its tests and a short trial, but no full run has finished yet.

## Use the result in the game

The tuned weights are in `ledger.ndjson.result`, the average of the last fifth of the run. Adopting them in `game.js` is a deliberate step, only after the holdout shows more wins than the current weights.

## If the computer crashes

Start `Tuning.bat` (or `Tuning.command`) again. Each pair of games is saved as it finishes, so only the games being played at that moment are lost (copies downloaded before 16:20 UTC on 25 December lose the update in progress, up to 2,000 games). If the crash cut the last save short, the start file sets the damaged copy aside and carries on from the last whole one. Keep the `training/runs/tuning` folder: that is the run.

The start files play four games at once, or one for each core on a smaller computer. If the computer gets hot or slow, open a terminal in this folder and run `node run.mjs tuning --workers 2`. The number of games at once can change between restarts.

## If it stops with an error

Everything the window shows is also kept in `training/runs/tuning/log.txt`, with the date, Node version and memory at the top of each start. It goes into the packed file too, so sending that file is enough.
