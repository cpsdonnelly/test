# Sharp AI mind: handoff (Claude, 2026-12-13)

## What it is
An opt-in AI mind in `game.js` (search `the sharp mind`). Select it with `globalThis.bfgMind = ["sharp", ...]`. The live game is unchanged until something selects it (for example a difficulty setting).

It keeps Normal's movement, orders and ordnance, and changes two decisions:
- **Target choice**, for every faction including Tau and Eldar. It works out the exact chance of every hit count: gunnery dice, lances, Lock On re-rolls, and each face of random Ork firepower. These hits go through shields (blast markers included), Brace, Necron reactive hulls and Tyranid exo-plating. Each outcome is then turned into VP by the real thresholds: crippled 1/4 and destroyed all; for a squadron, half lost 1/4 and wiped out all. To that it adds the weights below. No dice are rolled while it thinks.
- **Brace for Impact**: it braces when the VP the saves keep beats half its guns next turn.

## Weights (`SHARP` in game.js; `globalThis.bfgSharp` or the tuner overrides them)
| Weight | Default | Meaning |
|---|---|---|
| wear | 0.2 | value of a hull hit short of a threshold, as a share of the points per starting hit |
| threat | 2 | crippling or killing removes half or all of the VP that ship's guns could take from us next turn (computed from its real guns after it moves); this is how many turns of that to count |
| guns | 0 | older proxy: the same, but from the ship's points |
| brace | 1 | how much the half-guns cost of bracing counts |
| move | 0 | movement: add this x (best volley from the end position − risk x return fire there) to Normal's move score; 0 = Normal's movement |
| risk | 0.5 | caution in that movement term: 0 bold, 2 very cautious (only matters when move > 0) |

## Adapting to the fleets
Every weight is its base value, plus a slope for each fleet feature times that feature, plus an optional per-faction offset (`SHARP['threat@tyranids']`). It never goes below 0. The slopes are named like `threat_car`.

The features describe both fleets as mustered:
- `car` / `esc`: share of points on carriers / escorts.
- `lan`: lances' share of the guns.
- `spd`: (average speed − 20) / 10.
- `rng`: (average longest gun − 45) / 30.
- The same five with an `e` prefix for the enemy fleet.

So one tuned set of weights can play a Chaos gun fleet, a Chaos carrier fleet and an all-escort fleet differently, and covers builds it has never seen. All slopes start at 0, which is the version measured below.

## Measured (paired seeds, sides swapped, 1000-pt Fleet Battle, default fleets)
- Sharp vs Normal: 53.0% ±2.4, VP margin +28 ±16 over 1,200 games on fresh seeds across 12 matchups. After the Necron save fix, Necrons vs Armageddon went from 42% to 54.7% ±3.3 (600 games).
- EV vs Normal on the same seeds: 48.8% ±2.5 (no better).
- With random legal builds (`VARIED=1`): sharp vs Normal 54.3% ±3.2, VP margin +38.5 ±24 over 700 games.
- The `move` term at 0.5 and 1.5 showed no gain by hand; the tuner should test it together with `risk`.

## Running a big batch
From the world root, offline only:
```
VARIED=1 node sharpbench.mjs compare sharp heur 25 check1
VARIED=1 WORKERS=8 node sharpbench.mjs tune 400 25 /tmp/sharp-tune.ndjson
VARIED=1 node sharpbench.mjs holdout 100 /tmp/sharp-tune.ndjson
```
- `VARIED=1` musters a random legal 1000-pt build of each list for every seed (the game's own muster check). Without it the bench uses the default fleets, and the fleet slopes can't be learned.
- `tune` uses SPSA over all 56 weights: the 6 bases and 50 fleet slopes. Each step moves every weight at once by a small random ± amount. It plays both versions on the same fresh seeds against Normal and steps every weight toward the better side by the VP-margin difference.
  - **Cost:** 2 × 14 matchups × pairs × 2 games a step. At 25 pairs that's 1,400 games, about 90 s on 4 workers.
  - **Recommended run:** 400 steps (about 10 hours on 4 workers; less with `WORKERS=8`).
  - **Ledger:** every step goes to the ledger, and a rerun resumes from its last line. If `fPlus` and `fMinus` stay within `diffSE` of each other for hundreds of steps, there's nothing left to learn at this sample size.
- `holdout` plays the final weights against the defaults on seeds no step used. Adopt them (copy the `weights` line into the `SHARP` defaults in game.js) only if it prints `"adopt":true`.
- Whenever the sharp code changes, start a fresh ledger: old steps were measured against the old code.

## Known limits
- The fitness is VP margin against Normal in 1000-pt Fleet Battles. Weights tuned only against Normal can learn to exploit Normal. Before adopting, also run `compare` with the tuned weights against `sharp` at the defaults.
- Not modelled in target value: critical hits, catastrophic explosions, the chance the target disengages, blast markers set up for the next squadron, firing order, attack craft, torpedoes, Holding the Field hulk VP. Spawn doesn't score the last one yet (see the rules review).
- Escort kills assume each escort needs shields + hits; Spawn's exact hit spreading isn't modelled.
- `bench` patches two lines of game.js and stops with an error if they change.
