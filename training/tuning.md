# Sharp tuning

Sharp (the Hard AI) scores its options with named weights (`SHARP` in `game.js`), each with offsets per scenario seat (attacker or defender), scenario family, own faction, enemy faction, fleet list and turn mode. The tuner (`sharpbench.mjs tune`) improves them by SPSA: each step plays the weights nudged up against the same weights nudged down, on the same fixtures, and moves every weight toward the side that scored better.


**Easy way:** double-click `Tuning` in this folder (`.bat` on Windows, `.command` on a Mac). See [README.md](README.md). The commands below are what it runs.

## Run it

```bash
SHARP922=1 SCENS=all MATCHES=random:100 WINW=3 VARIED=1 OPP=mix SNAP=snaps SNAPRATE=24 WORKERS=8 \
  node sharpbench.mjs tune 1000 5 ledger.ndjson
```

`tune STEPS PAIRS LEDGER`: STEPS updates, PAIRS games per fixture per step (with `MATCHES=random:100` that makes 500 pairs, 2,000 games, per step), results appended to LEDGER. Rerunning the same command resumes from the ledger's last line.

| Setting | Meaning |
|---|---|
| `SCENS=all` | every scenario (209 eligible fan and XR scenarios); or a space-separated list |
| `MATCHES=random:100` | 100 random faction and fleet-list matchups per step |
| `OPP=mix` | opponents: a mix of Normal and a frozen copy of Sharp, so it doesn't learn only Normal's blind spots |
| `WINW=3` | weight of the result against the VP margin in the score |
| `VARIED=1` | random legal fleet builds |
| `SNAP=dir`, `SNAPRATE=24` | record positions for the learned evaluation from one game in 24 (default one in 4) |
| `MODES="std bag init adj"` | also train under the alternate-activation turn modes |
| `BUILD=1` | also tune the fleet builder (see fleet-builder.md) |
| `FROM=old.ndjson` | start from an earlier ledger's last weights |

## Check progress

```bash
node audit/settleTest.mjs ledger.ndjson                  # settled / wandering / drifting, per weight and seat
node sharpbench.mjs holdout 20 ledger.ndjson             # final weights vs the game's defaults on fresh seeds
node audit/sharpSettlement.mjs ledger.ndjson.settle      # the tuner's own 100,000-game movement report
```

`settleTest.mjs` judges each weight against its own noise: SETTLED (no trend, stays in a band), WANDERING (no trend, but moving like a random walk) or DRIFTING (still trending). Expect about 5% DRIFTING by chance alone.

## Status (19 Dec)

The first 2,000,000-game run was stopped at 112,000 games: at 110,000, 86% of 15,348 weights were wandering, because every step moved every weight, including offsets for scenarios not played in that step. The redesigned trainer (task 7 in `SAVI-TASKS.md`; details in `sharp-ai.md`, "19 Dec") moves only offsets that were in play, averages the final fifth of steps, and trains in stages (`PILOT_STAGE=base`, then `family`). It runs on rules epoch 210. Follow `sharp-ai.md` for the staged commands: they change faster than this page.

## Use the result in the game

The tuned weights are the last ledger row's `weights` (or the final-fifth average). Adopting them in `game.js` is a deliberate step, only after the holdout shows more wins than the current weights.
