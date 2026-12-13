# Sharp AI mind: handoff (Claude, 2026-12-13)

## What it is
An opt-in AI mind in `game.js` (search `sharp mind`). Select it with `globalThis.bfgMind = ["sharp", ...]`. The live game is unchanged until something selects it (for example a difficulty setting).

Every decision below is worked out in expected VP, from the exact chance of every dice outcome (no dice are rolled while it thinks). VP use the real thresholds: crippled 1/4, destroyed all; for a squadron, half lost 1/4, wiped out all. Where the rules give an answer it computes it; where they don't, a weight (next section) decides, and the tuner learns that weight.

- **Targets**, every faction. Gunnery dice, lances, Lock On re-rolls, each face of random Ork firepower, through shields (blast markers included), Brace, Necron reactive hulls and Tyranid exo-plating. Plus: the threat the target's real guns pose to our ships next turn, a critical on each hull hit's 6, and the catastrophic table on a kill (9-12 explode, 3D6cm, friends' losses counted against it).
- **Firing order**: battery-heavy squadrons fire before lance-heavy ones, so the lances choose targets with the shields already stripped.
- **Brace for Impact**: braces when the VP the saves keep beats half its guns next turn.
- **Attack craft**: every legal bay mix against every enemy within reach: bombers' hits past the turrets (each turret, touching allies and aegis, exact), assault boats as raids, discounted per turn of flight, bonus when other waves or salvos of ours hit the same ship this turn (its turrets track one kind per phase; not Orks). Holds fighters back as intercept/CAP when the enemy's striking waves would take more than the best strike.
- **Torpedoes**: the prey worth most in expected VP: turrets shoot down half the salvo, hits roll against the armour facing the launcher, no shields, a run longer than a turn discounted; never fired through a friend.
- **Nova cannon**: exact scatter (5+ dead on, else kD6cm with k by range), the hole's D6 hits and the template's 1 hit on every ship under it, friends counted against it.
- **Special orders**: squadrons act biggest guns first, so a failed command check (which ends orders for the fleet) falls on the cheapest. Lock On when the VP its re-rolls add from the straight-ahead position is worth the turn it gives up.
- **Commander re-rolls**: spent when chance-to-pass x the squadron's guns beats the fleet's average squadron, scaled by turns left per re-roll left. Brace re-rolls keep Normal's rule (always).
- **Disengaging**: only a crippled capital ship, and only when what the enemy could take from it next turn outweighs what its guns can take now. Never an uncrippled ship (that hands over a tenth for nothing, the cowardice seen in the BFG sim).
- **Movement** (only when `move` > 0): Normal's move score plus (best volley from the end position + torpedo value with the prow on target − return fire there x boldness − the forced next move). The forced move is half speed straight on: off the table counts as disengaged (a tenth, a quarter crippled, and its guns), across asteroids, a gas cloud or a rift costs about one and a half hits. Terrain also enters through the shot itself: gas-cloud shields, lines of sight, range shifts.

## Weights (`SHARP` in game.js; `globalThis.bfgSharp` or the tuner overrides them)
| Weight | Default | Meaning |
|---|---|---|
| wear | 0.2 | value of a hull hit short of a threshold, as a share of the points per starting hit |
| threat | 2 | crippling or killing removes half or all of the VP that ship's guns could take from us next turn; how many turns of that to count |
| guns | 0 | older proxy: the same from the ship's points |
| crit | 0.5 | a critical as a share of one hull hit's points |
| boom | 1 | how much a catastrophic explosion's damage around the target counts |
| brace | 1 | how much the half-guns cost of bracing counts |
| raid | 0.5 | an assault-boat or boarding-torpedo raid as a share of a hull hit's points |
| combo | 0.15 | extra hits per other wave or salvo of ours on the same target this turn (turret split) |
| far | 0.7 | discount per extra turn a wave or salvo needs to arrive |
| cap | 1 | weight of the enemy strikes fighters could stop, against the best strike |
| lock | 0.1 | Normal move-score points given up per VP Lock On adds |
| reroll | 0.3 | how sparing with commander re-rolls (0 spends freely) |
| flee | 0.5 | how much the danger to a crippled ship counts against its guns when deciding to disengage |
| move | 0 | movement term on (0 = Normal's movement) |
| risk | 0.5 | caution in the movement term |
| bold | 0.5 | late in the game, less caution when behind on VP and more when ahead |
| torp | 1 | torpedo value in the movement term (prow-on approach) |
| edge | 1 | weight of the forced next move (table edge, hazards) |

## Adapting to the fleets
Every weight is its base value, plus a slope for each fleet feature times that feature, plus an optional per-faction offset (`SHARP['threat@tyranids']`). It never goes below 0. Slopes are named like `threat_car`.

Features, for both fleets as mustered (`e` prefix = enemy): `car` / `esc` / `tor` / `prow` share of points on carriers / escorts / torpedo ships / armoured prows; `lan` lances' share of the guns; `spd` (average speed − 20) / 10; `rng` (average longest gun − 45) / 30. So one tuned set can fly a torpedo-and-prow Imperial fleet, a Tau Protector carrier-and-missile fleet, a Chaos gun line and an Ork escort swarm differently, and covers builds it has never seen. All slopes start at 0.

## Measured (paired seeds, sides swapped, 1000-pt Fleet Battle, random legal builds)
| Version | Games | Score | VP margin |
|---|---|---|---|
| Targeting, threat, Brace (previous handoff) | 1,120 | 56.8% ±2.6 | +74 ±20 |
| + attack craft, torpedoes, Lock On, order sequencing | 840 | 57.6% ±2.8 | +62 ±21 (same seeds as previous: +68) |
| same, carrier and torpedo matchups only | 1,000 | 58.0% ±2.7 | +91 ±22 (previous: +46) |
| + firing order, nova, crits, explosions | 1,120 | 58.6% ±2.5 | +94 ±18 (previous: +74) |
| + boldness, forced moves, disengaging, re-rolls | 1,120 | 56.3% ±2.3 | +67 ±17 (previous on these seeds: +66) |
| mixed scenarios (fleet, engage, raid, blockade, chance, assault, bait) | 420 | 50.4% ±3.7 | +47 ±29 |
| **this handoff, fresh seeds, all 14 matchups** | 1,400 | **57.9% ±2.3** | **+81 ±16** (previous handoff on the same seeds: 55.0%, +59) |

Rows compare versions on the same seeds; different rows' seeds differ, so compare within a row. The disengage and re-roll rules made no measurable difference at default weights; the tuner decides them. `move` = 1 with every movement term: 60.0% ±5.0 over 280 games (not significant). In objective scenarios sharp wins VP but not games: it doesn't know scenario objectives beyond Normal's scenario bonuses, which is what `WINW` tuning on `SCENS` is for.

## Running a big batch
From the world root, offline only:
```
VARIED=1 node sharpbench.mjs compare sharp heur 25 check1
VARIED=1 WORKERS=8 node sharpbench.mjs tune 400 25 /tmp/sharp-tune.ndjson
VARIED=1 node sharpbench.mjs holdout 100 /tmp/sharp-tune.ndjson
```
- `VARIED=1` musters a random legal 1000-pt build of each list for every seed (the game's own muster check). Without it the fleet slopes can't be learned.
- `tune` is SPSA over all 18 bases and 13 x 14 fleet slopes. Each step moves every weight at once by a small random ± amount, plays both versions on the same fresh seeds against Normal, and steps every weight toward the better side.
  - **Cost:** 2 x 14 matchups x pairs x 2 games a step; at 25 pairs, 1,400 games, about 90 s on 4 workers. 400 steps is about 10 hours on 4 workers.
  - **Ledger:** every step is appended; a rerun resumes from the last line. If `fPlus` and `fMinus` stay within `diffSE` of each other for hundreds of steps, there's nothing left to learn at this sample size.
- `holdout` plays the final weights against the defaults on seeds no step used. Adopt (copy `weights` into the `SHARP` defaults in game.js) only on `"adopt":true`.
- **Scenarios:** `SCENS="fleet engage raid blockade chance assault bait"` makes each seed draw one. Use it with `WINW=1`, which adds (score − ½) x 2 to the fitness so winning the scenario counts, not only VP. Run a fleet-only tune first, then a scenario tune from its ledger (copy the file).
- Start a fresh ledger whenever the sharp code changes.

## Fleet lists
```
VARIED=1 node sharpbench.mjs build gothic 32 4 /tmp/gothic-lists.ndjson
```
Races 32 random legal builds of a list with the sharp mind flying both sides, so only the list differs. Opponents are the second lists of the `MATCHES` entries that start with this list (set `MATCHES` to choose them), each seed with a random build. Each round the better half plays twice the pairs on fresh seeds; the winner then plays against random builds on fresh seeds and reports `gainVsRandom` ± `se`. The ledger keeps every round with the units. Run it after the tuning batch (so the pilot can fly carriers and torpedoes well), and treat it as advice for the AI's own list choice and for players, never as a points change. At 32 candidates and 4 pairs, about 2,000 games per opponent list.

## Known limits
- Fitness is measured against Normal. Weights tuned only against Normal can learn to exploit it: before adopting, also `compare` the tuned weights against `sharp` at the defaults.
- Not decided by the sharp mind yet: deployment (scripted per scenario), boarding, ramming and teleports (Normal's rules), scenario objectives (Normal's scenario bonuses only), aiming a salvo or wave at where the target will be rather than where it is.
- Holding the Field hulk VP isn't counted: Spawn doesn't score it yet (rules review finding 5).
- Escort kills assume each escort needs shields + hits; Spawn's exact hit spreading isn't modelled.
- `sharpbench.mjs` patches two lines of game.js and stops with an error if they change; keep `BASE` and `FEAT` in it in step with `SHARP` and `SHARP_F`.
