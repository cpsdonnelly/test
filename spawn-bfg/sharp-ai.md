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

## Measured (paired seeds, sides swapped, 1000-pt Fleet Battle, default fleets)
- Sharp vs Normal: 53.0% ±2.4, VP margin +28 ±16 over 1,200 games on fresh seeds across 12 matchups. After the Necron save fix, Necrons vs Armageddon went from 42% to 54.7% ±3.3 (600 games).
- EV vs Normal on the same seeds: 48.8% ±2.5 (no better).
- The `move` term at 0.5 and 1.5 showed no gain by hand; the tuner should test it together with `risk`.

## Running a big batch
From the world root, offline only:
```
node sharpbench.mjs compare sharp heur 50 check1
node sharpbench.mjs tune 200 25 /tmp/sharp-tune.ndjson
node sharpbench.mjs holdout 100 /tmp/sharp-tune.ndjson
```
- `compare` gives the pooled score and VP margin over the 14 matchups in `MATCHES`.
- `tune` is a (1+1) search with common random numbers. Each generation draws fresh seeds and plays the current weights and one changed set on the same seeds. It keeps the change only when the paired VP-margin gain beats two standard errors. A generation of 25 pairs is 1,400 games, about 90 s on 4 workers (`WORKERS=8` for more). It resumes from the ledger.
- `holdout` plays the final weights against the defaults on seeds no generation used. Adopt the new weights (edit the `SHARP` defaults) only if it prints `"adopt":true`.

## Known limits
- The fitness is VP margin against Normal in 1000-pt Fleet Battles with default fleets. Weights tuned only against Normal can learn to exploit Normal. Before adopting, also run `compare` with the tuned weights against `sharp` at the defaults.
- Not modelled in target value: critical hits, catastrophic explosions, the chance the target disengages, blast markers set up for the next squadron, firing order, attack craft, torpedoes, Holding the Field hulk VP. Spawn doesn't score the last one yet (see the rules review).
- Escort kills assume each escort needs shields + hits; Spawn's exact hit spreading isn't modelled.
- `bench` patches two lines of game.js and stops with an error if they change.
