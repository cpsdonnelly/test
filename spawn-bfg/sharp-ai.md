# Sharp AI mind: handoff (Claude, 2026-12-13)


## For Savi: next steps (2026-12-14)

Changes since your 922 run:

1. `SCENS=all` trains on all 30 scenarios, including ones with their own points limits or fixed fleets.
2. Faction weights: each weight has an own-faction and an enemy-faction offset, held at a sum of zero over the factions trained. `node sharpbench.mjs factions` shows coverage.
3. The sharp mind now prices both fleets' losses with the deciding side's weights; it used the enemy's for its own losses.
4. `FROM=<old ledger>` starts a new run from an old run's learned weights; new weights start at defaults and the step schedule carries on.
5. `OPP=mix` trains against Normal and a frozen copy of sharp in alternating pairs, so it doesn't only learn Normal's blind spots. Holdout then compares against the frozen copy.
6. `MATCHES=random:100` draws 100 matchups afresh each step from all 78 faction pairings (each of the 12 factions against each, itself included), with a random legal list of each faction. With 5 pairs each that is the same 500 pairs a step as your 20 x 25, so the same cost, but every faction and pairing is trained evenly over the run, Dark Eldar and Rogue Traders included. The `fixture count` check now asks for 500 pairs a step either way.
7. `SNAP=<dir>` keeps positions for a learned evaluation later (see learned/DESIGN.md): every game (`SNAPRATE=1`, the default; N keeps one in N) records the board after every player turn, each ship's own stats and weapons, the current VP and every plain field of the game state, with the final VP, plus every action and die roll (`tape`), into `<dir>`. About 4 to 5 KB a game, so 200,000 games take about 1 GB. Always read the files through `learned/packing.mjs` (`savedFiles`, `gamesIn`). Play is unchanged (checked: identical results with and without it).
8. Attacker and defender learn separately. Each scenario offset is now two: `name#scen:a` for the attacker and `name#scen:d` for the defender (the game's `ATK()` names the attacker), because playing one side of a scenario doesn't teach the other. All of them, over scenarios and roles, are held at a sum of zero. With `FROM=`, an old single offset `name#scen` is copied into both roles as a starting guess. A weight set from before the split still plays: a missing role key falls back to `name#scen`.

Please stop the 922 run (old code, 7 scenarios), keep `sharp922.ndjson`, then:

```
SNAP=snaps FROM=sharp922.ndjson OPP=mix MATCHES=random:100 SHARP922=1 VARIED=1 SCENS=all WINW=3 WORKERS=4 node sharpbench.mjs tune 1000 5 sharp-mix.ndjson
OPP=mix MATCHES=random:100 SHARP922=1 VARIED=1 SCENS=all WINW=3 node sharpbench.mjs holdout 20 sharp-mix.ndjson
```

Adopt only if holdout says `adopt`, then run the fleet-list search with the adopted weights. Don't publish to players without thepangaean's approval.


## The search mind (bench only, 2026-12-14)

`search` flies the sharp mind and chooses each squadron's move by playing candidates forward on a copy of the battle
(the rest of its turn and the enemy's reply), see learned/DESIGN.md "Search, stage 1". Measured 60.9% ±9.6 against
plain sharp over 64 games. Run: `SEARCH=8,4 node sharpbench.mjs compare search sharp <pairs> <tag>`. It costs about
80 seconds of compute per game, so don't put it in the tuning batches; the tuned sharp weights carry into it as they are.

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
- **Boarding**: exact odds of the boarding roll (each side's D6, Tyranids the better of two, plus every modifier the game uses, through the same `boardMods`), the hull hits and criticals either way, and a draw's grapple. Boards when that beats the guns it gives up; picks the target worth most to raid.
- **Ramming**: exact chance of passing the Ld test on 1-3D6, the rammer's dice against the armour it meets and the hits back (head on or not), no shields, and the half guns All Ahead Full costs. The sharp mind may now burn to ram a ship dead ahead (Normal only burns when the enemy is over 60cm away, so it never rams). **Default off** (`ram` 0): at 1 it cost 17-29 VP a game, so the tuner decides.
- **Teleport raids** (Space Marines, Necron portals and others): the target where a raid is worth most, not the most expensive.
- **Deployment** (`dfire`, `dsafe`, default 0 = Normal's placement): adds the best volley the unit could fire after one move at the enemy already placed, less what they could fire back.
- **Torpedo aim**: a salvo that can't reach its target this ordnance phase is aimed `lead` x the target's move ahead along its heading. Attack craft home on their target, so they need no lead.
- **Scenario objectives**: the scenario's own target priorities count `obj` times; an enemy that scores by leaving the table (a runner, cargo, a rescue) is worth (1 + `obj`) times its VP to stop; our own runner gains `run` x its points x the share of the table it closes, and the table-edge penalty never applies to a ship meant to leave.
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
| bold | 0.5 | late in the game, less caution when behind on VP and more when ahead (+); the reverse (−). Signed: range −2 to 2 |
| torp | 1 | torpedo value in the movement term (prow-on approach) |
| edge | 1 | weight of the forced next move (table edge, hazards) |
| board | 1 | weight of a boarding action's expected VP against the guns given up |
| grip | 0.5 | cost of a grapple (draw) as a share of both ships' guns |
| ram | 0 | weight of a ram's VP taken; 0 never rams (measured best so far) |
| dfire | 0 | deployment: deploy into (+) or out of (−) first-turn range of the placed enemy (VP; Normal's placement terms are about 1). Signed: range −0.2 to 0.2 |
| dsafe | 0 | deployment: return fire from placed enemies |
| lead | 0.7 | torpedo lead as a share of the target's full move |
| obj | 1 | scenario target priorities and stopping enemy runners |
| run | 0.5 | our runners' value for closing on their exit edge |

## Adapting to the fleets
Every weight is its base value, plus a slope for each fleet feature times that feature, plus an optional per-faction offset (`SHARP['threat@tyranids']`). It never goes below 0. Slopes are named like `threat_car`.

Features, for both fleets as mustered (`e` prefix = enemy): `car` / `esc` / `tor` / `prow` share of points on carriers / escorts / torpedo ships / armoured prows; `lan` lances' share of the guns; `spd` (average speed − 20) / 10; `rng` (average longest gun − 45) / 30. So one tuned set can fly a torpedo-and-prow Imperial fleet, a Tau Protector carrier-and-missile fleet, a Chaos gun line and an Ork escort swarm differently, and covers builds it has never seen. All slopes start at 0.

## Adapting to the scenario
Each weight has a multiplier per scenario, learned from the scenario's id alone (the AI never reads the scenario's rules): in scenario s the AI uses W_i x e^(x_is), where `SHARP['threat#raid']` is x for `threat` in the Raiders.

**Disentangling the weight from the scenario.** Only the product W_i x e^(x_is) ever reaches a game: double a weight and lower all its multipliers to match, and every game plays the same. So the split needs one rule, and it treats every scenario alike (Fleet Battle is one scenario among them, not a default): for each weight, the x over the scenarios played sum to zero. In log space this is log W_is = w_i + x_is with Σ_s x_is = 0, the main-effects model of a two-way analysis of variance. w_i is then the geometric mean of what every scenario wants, the common game; x_is is how far scenario s pulls away from it. After every tuning step the tuner moves each weight's mean x into the weight (base and fleet slopes x e^mean) and subtracts it from the x; checked to leave every game identical. The split is only as good as the scenarios in `SCENS`: w_i is the common factor of those, and a scenario never played keeps x = 0.

Each x stays within ±1 (x0.37 to x2.7), so scenarios change behaviour a little and share the rest, as intended.

**Amounts and directions.** For almost every weight the rules fix the sign (a negative `crit` would prefer weaker hits, a negative `threat` would spare the ships that hurt us), so those are amounts: multiplied per scenario and floored at 0, which also stops a noisy run from flipping them. Two are directions the rules don't settle, listed in `SHARP_SIGNED`: `bold` (late caution when ahead, or when behind) and `dfire` (deploy into or out of first-turn range). These may go negative, take an additive scenario offset instead of a multiplier (within ± half their range), and their offsets also sum to zero across scenarios, the mean moving into the base (an arithmetic mean, where the amounts use a geometric one).

How it learns the victory condition: the tuning fitness is VP margin / 100 + `WINW` x (score − ½) x 2, so with `WINW=3` a win is worth about 300 VP on top of the VP margin, and the multipliers climb toward whatever wins each scenario. Limits: a multiplier can only reshape behaviour some weight already controls (more caution, more weight on stopping runners); it can't invent a new plan. A weight whose common value is 0 (`ram`, `dfire`, `dsafe` by default) stays 0 in every scenario; the tuner has to raise the weight itself first. And if a weight hits the edge of its range when the mean moves into it, the product there shifts slightly.

## Adapting to the factions

Each weight also takes an offset for our own faction (`name@faction`) and one for the enemy's (`name!faction`), learned from the faction's id alone, the same way as the scenario offsets: log W = w + x(scenario) + f(our faction) + e(enemy faction). Signed weights (`bold`, `dfire`) add the offsets instead. A side's faction is the faction of the list it mustered, by the game's own muster rule (the list's `fac`, else Imperial or Chaos by the list's side), so allied, support or looted ships don't decide it. Scenario and faction enter as separate main effects, not one value per scenario-faction pair: pairs would be about 9,000 numbers per few dozen weights, far more than the games can pin down.

**Constrained to sum to zero, to make the split unique.** Only the sum w + x + f + e reaches a game, so adding c to w and taking c off every faction offset plays identically. The tuner removes that freedom after every step: each group's offsets (scenario, own faction, enemy faction) are constrained to sum to zero, with their mean moved into the weight. This is a convention, not a finding: w reads as the common factor across the levels trained, and each offset as that level's difference from the unweighted average of those levels. It changes no game, which was checked (moving a faction mean into the weight left 12 games identical).

**Coverage.** Faction offsets are created only for factions the MATCHES lists fly, and centred only over those. A faction that is never played would otherwise random-walk under SPSA (every step moves every parameter by the noise of the rest) and leak that noise into the weight through the centring. `node sharpbench.mjs factions` prints which factions are trained; `tune` prints those left out. The default MATCHES fly every faction but `darkeldar` and `rogue`; add a matchup with a Dark Eldar and a Rogue Trader list to train them. A rarely played faction still gets a small share of the signal and a full share of the noise; if a run shows such offsets wandering, a pull toward 0 for rare levels is the next step, left out until a run shows it is needed.

**Whose weights price a loss.** Each sharp decision records the team deciding (`G.sharpBy`), and the valuation of hits, threat, guns and raids uses that team's weights for both fleets' ships. Before, a ship's own losses were priced with the enemy's weights, which did not matter while both sides shared one set but would have once fleet slopes or faction offsets differ by side.

## Measured (paired seeds, sides swapped, 1000-pt Fleet Battle, random legal builds)
| Version | Games | Score | VP margin |
|---|---|---|---|
| Targeting, threat, Brace (previous handoff) | 1,120 | 56.8% ±2.6 | +74 ±20 |
| + attack craft, torpedoes, Lock On, order sequencing | 840 | 57.6% ±2.8 | +62 ±21 (same seeds as previous: +68) |
| same, carrier and torpedo matchups only | 1,000 | 58.0% ±2.7 | +91 ±22 (previous: +46) |
| + firing order, nova, crits, explosions | 1,120 | 58.6% ±2.5 | +94 ±18 (previous: +74) |
| + boldness, forced moves, disengaging, re-rolls | 1,120 | 56.3% ±2.3 | +67 ±17 (previous on these seeds: +66) |
| mixed scenarios (fleet, engage, raid, blockade, chance, assault, bait) | 420 | 50.4% ±3.7 | +47 ±29 |
| attack-craft handoff, fresh seeds, all 14 matchups | 1,400 | 57.9% ±2.3 | +81 ±16 (previous handoff on the same seeds: 55.0%, +59) |
| + boarding, ramming (on, `ram` 1), teleports, deployment, lead, objectives | 1,120 | 56.2% ±2.5 | +62 ±18 (previous on these seeds: +79) |
| same, ramming off | 1,120 | 59.0% ±2.5 | +91 ±17 |
| same, torpedo lead off | 1,120 | 54.3% ±2.5 | +54 ±18 |
| **this handoff (ramming off), fresh seeds** | 1,120 | **59.8% ±2.5** | **+95 ±18** (previous on the same seeds: 56.9%, +77) |
| this handoff, mixed scenarios | 420 | 50.5% ±3.8 | +36 ±28 (previous: 50.7%, +40) |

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
- **Scenarios:** `SCENS=all` plays every one of the game's 30 scenarios (each seed draws one) and adds the scenario multipliers to the tune; `SCENS="raid blockade ..."` picks a subset. Each side musters at its own points limit in that scenario (Raiders 500 against 1000, and so on). Where a scenario fixes a side's faction or fleet (Craftworld Assault's Eldar, the Daemon Blockade's Chaos, Parol's Bait's Orks, Cruiser Clash's cruisers, Pelucidar's Ork arrivals), that side flies the scenario's own fleet, so every scenario trains. A worker stops with an error if the game gains a scenario `ALL_SCENS` doesn't list. Run the Fleet Battle tune first, then copy its ledger and continue it with scenarios and wins counted; the ledger resumes by weight name, so the new multipliers start at 0 and everything learned carries over (the weights then drift from Fleet Battle values toward the common factor of all the scenarios):
  ```
  cp /tmp/sharp-tune.ndjson /tmp/sharp-scen.ndjson
  SCENS=all WINW=3 VARIED=1 WORKERS=8 node sharpbench.mjs tune 800 15 /tmp/sharp-scen.ndjson
  SCENS=all WINW=3 VARIED=1 node sharpbench.mjs holdout 60 /tmp/sharp-scen.ndjson
  ```
  Steps are numbered on from the copied ledger, so 800 means about 400 more steps after a 400-step Fleet Battle tune.
- **Reproducibility:** a seed now plays the same game whatever worker or order it runs in, for every scenario. Two bench fixes made that true: scenarios with their own points limits built a fleet before the dice were seeded, and the first game of a scenario in a worker played differently from later ones (each worker now plays one throwaway game per scenario first). Fleet Battles were already reproducible, so the Fleet Battle results below stand; the earlier mixed-scenario rows were noisier than their ± suggests.
- Start a fresh ledger whenever the sharp code changes.

**Carrying an aborted run into a new one.** `FROM=<old ledger>` starts a fresh ledger from the old run's last weights, matched by name: everything it learned carries over, and weights it never had (faction offsets, scenarios it didn't play) start at their defaults, which changes nothing in play. The step-size schedule and the seeds continue from the old run's step count, so the carried values aren't thrown about by large early steps and the old run's seeds aren't reused. The old ledger is only read. For Savi's aborted `sharp922.ndjson` (20 matchups, so `SHARP922=1`):

```
FROM=sharp922.ndjson SHARP922=1 VARIED=1 SCENS=all WINW=3 WORKERS=4 node sharpbench.mjs tune 1000 25 sharp-fac.ndjson
FROM=sharp922.ndjson SHARP922=1 VARIED=1 SCENS=all WINW=3 node sharpbench.mjs holdout 100 sharp-fac.ndjson
```

`tune N` counts the new run's steps only. The carried values were learned on the older code (before the rule fixes and the faction factor), so they are a starting point, not a result: the holdout check on the new code still decides adoption. Within one stage of the 922 run, the unrounded state carries over when the parameter list is unchanged; across a change like this one the weights carry at four decimals, which is far below a step.

**Opponents: Normal and a frozen copy of sharp.** Tuning only against Normal learns Normal's blind spots, which a human or a better AI won't share. `OPP=mix` alternates pairs between Normal and a frozen copy of sharp; `OPP=sharp` uses the copy alone; the default `OPP=heur` is Normal alone. The copy holds still for the whole run, so the score being climbed doesn't move (sharp against itself with the same weights cancels out and teaches nothing). Its weights are `OPPW=<ledger or JSON>`, else the weights the run started from (with `FROM=`, the older run's), and they are saved beside the ledger as `<ledger>.opp` so a resumed run and its holdout face the same copy. With a frozen copy, `holdout` measures the tuned weights against that copy's weights as well, so "adopt" means better than what we have. After an adopted run, the next run's copy is the newly adopted weights: that is how the opponent gets stronger step by step.

Each team now reads its own weights in the game (`globalThis.bfgSharpT[team]`, set only by the bench), so two sharp sides can fly different weights. Checked: swapping the two weight sets flips every game's result exactly, a sharp mirror is exactly 50%, and sharp against Normal is unchanged.

```
SNAP=snaps FROM=sharp922.ndjson OPP=mix MATCHES=random:100 SHARP922=1 VARIED=1 SCENS=all WINW=3 WORKERS=4 node sharpbench.mjs tune 1000 5 sharp-mix.ndjson
OPP=mix MATCHES=random:100 SHARP922=1 VARIED=1 SCENS=all WINW=3 node sharpbench.mjs holdout 20 sharp-mix.ndjson
```

The fleet-list search already flies sharp on both sides with one set of weights, so only the list differs; give it the adopted weights (`build ... [weights]`) so lists are judged under the best pilot.

**Training data for a learned evaluation (`SNAP`).** With `SNAP=<dir>` the bench records every game of the rulebook battles and finished magazine missions (`SNAPRATE=N` keeps one in N, picked by the seed key so the choice doesn't depend on play). `learned/packing.mjs` packs each game without losing a value and explains the layout. Unpacked, a record holds: the code hash of game.js, seed key, seat, scenario, lists, minds, a hash of the weights flown, the terrain, the final result and VP, and `snaps`: the position after every player turn (turn, turn limit, whose turn just ended, every ship with team, class, faction, squadron, position, heading, hull, shields, crippled-relevant state, crits, order and status, the blast markers, torpedo salvos and attack-craft waves). Each position's `tape` lists what was done and rolled since the one before: M move, O order, F fire, N nova, T torpedoes, W attack craft, R hit-and-run, B boarding, L disengage, D fire at ordnance, then the ship's number, details, a colon and the dice (a, b, c for a D3). Games are written one at a time to `.ndjson.gz` and pressed into `.ndjson.br` blocks of 100. The same game code, seed key, seat and weights replay a game exactly; the weights of a tuning game come from its ledger. The games are sharp (perturbed) against Normal or the frozen copy, so the final results reflect those players: good for a first evaluation, to be refined by self-play data later. Terrain is saved at each position (from 26 December) and stored only when it changes, with every piece on the table, a mission's own planet included.

## Fleet lists
```
VARIED=1 node sharpbench.mjs build gothic 32 4 /tmp/gothic-lists.ndjson
```
Races 32 random legal builds of a list with the sharp mind flying both sides, so only the list differs. Opponents are the second lists of the `MATCHES` entries that start with this list (set `MATCHES` to choose them), each seed with a random build. Each round the better half plays twice the pairs on fresh seeds; the winner then plays against random builds on fresh seeds and reports `gainVsRandom` ± `se`. The ledger keeps every round with the units. Run it after the tuning batch (so the pilot can fly carriers and torpedoes well), and treat it as advice for the AI's own list choice and for players, never as a points change. At 32 candidates and 4 pairs, about 2,000 games per opponent list.

With `SCENS=all` the list search plays its candidates in every scenario where the list is legal at 1000 points; seeds that draw a scenario with other points or a fixed faction are skipped for the candidate and its comparison alike (a 1000-point list can't fly there). Searching lists for those scenarios would need candidates drawn at their limits: not built yet.

## Known limits
- Fitness is measured against Normal. Weights tuned only against Normal can learn to exploit it: before adopting, also `compare` the tuned weights against `sharp` at the defaults.
- Scenario objectives have weights but no scenario-specific planning: at default weights sharp still wins scenarios no more often than Normal. Tune with `SCENS` and `WINW=1`; if that doesn't move the score, the next step is per-scenario goals (for example, a runner's path to its exit edge as a search, not a pull).
- Boarding odds ignore boarding re-rolls (Space Marine training, titans and others) and Dark Eldar pain tokens.
- Deployment places the biggest unit first, as Normal does; the order units deploy in isn't chosen.
- Holding the Field hulk VP isn't counted: Spawn doesn't score it yet (rules review finding 5).
- Escort kills assume each escort needs shields + hits; Spawn's exact hit spreading isn't modelled.
- `sharpbench.mjs` uses the shared loader. Campaign setup records its selected episode before deployment; validate the finished scenario against that record and the eligible draw, never rewrite battle rules; keep `BASE` and `FEAT` in it in step with `SHARP` and `SHARP_F`.

## 23 Dec · How to run tuning now (replaces the launch steps below)

`bash tools/tune-sharp.sh <new folder>` does everything: a private copy of the game, 200,000 games on the shared weights, checks every 20,000 games, then a comparison with the live Hard AI. `WORKERS` sets how many games run at once. The settings are in the script; SAVI-TASKS.md task 7 says why.

### How an update works (23 Dec, `perpair-1`)

1. For each matchup, every weight in play is nudged up or down at random by about 0.1 of its scale. The matchup is played with those nudges and again with all of them reversed, on the same seeds.
2. For each weight, average (plus result minus minus result) x its nudge, over only the matchups it was in: a Tau offset uses only Tau matchups.
3. Move the weight by that average divided by its usual size (Adam: 0.9 and 0.99 memory). Steps start near 0.012 of the weight's scale and shrink. A weight that wasn't played doesn't move.

`audit/pilotRedesign.mjs` tests all three. The earlier rule nudged every matchup the same way, so 2,000 games gave one number for all weights.

## 19 Dec · Next pilot trial (9a6460f; supersedes all-weight tuning for piloting)

The in-progress 2M control is on a frozen copy. **Do not restart, modify or duplicate it.** The task-7 trial starts later with a clean destination, same frozen battle rules and eligible 209-scenario catalogue, same order of parameters, opponents, seeds, 2,000 games/update. No BUILD or SEARCH. For an isolated copy of this project with the new bench and pilotTune.mjs:

```
SHARP922=1 SCENS=all MATCHES=random:100 WINW=3 VARIED=1 OPP=mix SNAP=/new/snap node sharpbench.mjs tune 55 5 /new/ledger
node audit/matchedPilot.mjs /reference/ledger /new/ledger /new/review.json
```

The control namespace is deliberate, not an independent holdout. No snapshots from the two arms may be pooled as independent games. Both signs use the same full fixture list, game keys, opponent schedule, sides and deterministic streams. Decisions may consume different numbers of dice. Workers report the actual post-muster context, not just the draw. Exclude unmatched capped pairs from gradients and evidence on both sides. Reject a context mismatch. Commit shared parameters plus only observed suffixes; no global recentering that moves unseen siblings. Keep every raw weight and full precision state; ledger.result is the mean of the most recent ceil(steps/5) rows, recomputed on resume. Use this for controls and assessments, not as next-step state. Snapshot sampling and pilot labels stay separate from training decisions.

Compare Claude's diagnostic on the reference, raw trial and running means separately at exactly 110,000 games; a quieter mean is not evidence of stronger play. Match epoch/source before interpreting. No automatic promotion or adoption. Review the comparison before marking reviewed. Only then start separate ledgers with PILOT_GATE pointing at that review and PILOT_STAGE=base (base, slopes and own/enemy factions). After noise analysis and paired win confirmation enter the reviewed parent result id in confirmed.base and pass its .result in PILOT_PARENT for PILOT_STAGE=family (F/S offsets only). Likewise confirmed.family before PILOT_STAGE=seat. The latter needs an explicit PILOT_MIN_GAMES and a reviewed seats array of scenario:role keys. Inadequately observed seats get no update. No floor is assumed. List and mode offsets stay frozen in staged training. Keep most situational detail for task 8; builder experiments remain separate.

Use `bash tools/pilot-trial.sh <frozen-reference> <separate-new-directory>` on the reference Node runtime after the reference releases its lock. It copies the verified frozen game into the isolated trial, substitutes only the new trainer and comparison helpers, and stops at the review. The reference is rules epoch 208, not the current 210; keep the trial snapshots out of the current learned evaluator. No cross-epoch performance claims.

Reference identity: the comparison is against the exact first 55 records from the 2M reference, not just another ledger of that length. The staged launcher also copies audit/pilotReference.mjs. Before any updates, run the locked-game campaign preflight for both signs and both seats, with no snapshots. No output of this check feeds training. Current builds must still report their own playedScenario. Trial records carry runtime, game digest, rules epoch, opponent, catalogue and matchup settings for the match check.

### Per-seat confirmation (19 Dec)
After the noise review, use the separate trial copy and the same clean training environment, but **unset SNAP**. Run `node sharpbench.mjs pilot-wins LEDGER END_GAMES scenario:role:faction ATTEMPTS NEW_REPORT`. Use `a` or `d` and set the number of attempts before seeing the results. The pinned old control supports END_GAMES=110000; staged ledgers require the identical rule and run configuration. Unlike pooled progress, compare the final-fifth estimates exactly 100,000 games apart (the starting weights at 0; raw rows on the historical control), same fresh seed / opponent / list draw / side. Only count the requested actual seat. Distinguish unmatched, capped and forcibly reassigned samples. A wrapper or mandated fleet may yield no eligible games. Store the paired outcomes alongside the report. Exact two-sided paired win test, not VP; neither an empty set nor a high p-value proves equivalence. Never use these games for training or automatic retirement. Review power and noiseless/unsampled cases separately before retiring any seat.

### 19 Dec · owner cutover fb7e494 (supersedes waiting for the old run, using epoch 208 for a new trial, and tools/pilot-trial.sh)
Stopped the old trainer at 56 committed steps (112,000 games). Record 57 incomplete, not a checkpoint. Kept the whole old ledger, controls, settlement, snapshots and a pinned 55-step / 110,000-game prefix. The redesigned trainer starts fresh on the current epoch **210** with the same seed schedule, 209 scenarios, 2,000 games per step, snapshots every 24 by key, an independent Gothic control every 20k, and progress every 10k. The new and old ledgers and snapshots must stay separate. Compare at 100k and 110k using Claude's diagnostic. Report raw vs raw and trailing averages separately. **Rules changed too**: this comparison cannot isolate a trainer effect or prove stronger play. Neither staged training nor automatic adoption follows a low drift statistic.

### Supplement to the 19 Dec settlement comparison
The frozen run still produces the original settleTest readout. Do not silently replace that test. For additional movement evidence use `node audit/seatMovement.mjs LEDGER END_GAMES NEW_FILE`, or add `--reference` for the pinned older prefix. Run separately, once per 100k endpoint. The companion file has one JSON line per seat, then a metadata footer. No footer means incomplete. Never mix ledgers. The old ledger starts at 2,000 games so a true 100k window isn't available there until 102,000; the new one supplies its exact starting values.

The 28 neutral weights combine base, scenario role, mapped family and subfamily role, and own faction, with signed vs exponential effects as in W0. Other context offsets are held at zero, not a reconstructed fleet. Where scenfam has no family mapping no family is inferred. This is not direct observations for every faction. `trend` = fitted end-to-end change over 100k, `net` = observed change, `meanStepT` = mean update over its estimated standard error, not a significance test of fitted slope. `ratio` compares mean squared 100k and 50k changes at the same endpoints across available history, including drift. Overlap matters. At 100k there is only one long interval. A zero denominator yields null. Neither a flat nor unobserved series is proof of settling. Keep the full ledger and the original .settle for Claude. These reports never retire a seat.

### Sampled seats, 19 Dec
`node audit/seatCoverage.mjs ../sharp210 NEW_REPORT` samples first-update archive records. Counts are by fixture key plus candidate side, not by weight variant. Infer the faction from the recorded fleet list using the pinned bench's faction map, never from an allied or looted ship. Independently replay list substitutions with the frozen bench under stock weights and no snapshot writer, comparing the returned scenario, role, faction and list. A matched muster does not imply identical decisions or outcomes. The 1-in-24 sample cannot establish whole-run coverage, eligibility for retirement or even whether a paired fixture survived both time caps. The active ledger counts scenario/role games and lists observed offsets separately: neither implies a complete joint faction-by-role count.

### Accounting for masked updates
Run `node audit/pilotReceipt.mjs ../sharp210 COMMITTED_GAMES NEW_REPORT` on a saved 2,000-game boundary. A fixture is two candidate sides under each of two perturbations. When one simulation exceeds the bench limit the update excludes the entire four-game block; a thrown simulation can also end a pair early. Thus milestone counts are scheduled games, not guaranteed completed battles. The report reconciles skipped fixture indices with logged cap events, verifies role totals against accepted fixtures, and checks unobserved offsets against their previous saved values. It deliberately refuses unresolved log/ledger discrepancies (including stray events from interrupted attempts). Do not infer faction coverage, improvement or settlement from these counts.

The first attempt is not evidence. For the revised offline check, preserve the output and compare role sums independently with the raw ledger. The bench can throw before a fixture starts: `RUNAWAY warm` names only a scenario. In that case require exactly one unexplained skipped index and one warm event within that step, a reconstructed draw checked against the step’s logged anchors, and agreement with the pinned scenario selector. Label that association inferred, never a keyed battle cap. Missing anchors or ambiguous evidence stop reconciliation. Do not change frozen training to repair historical logging.

### Selection entries versus actual battles (epoch 210)
The offline receipt uses `audit/pilotDraws.mjs` to request only the frozen worker’s legal list pool and factions and reproduce random:100 × 5. It checks the game identity, every tenth draw against logged anchors, every keyed skip’s requested matchup and every uniquely inferred warm-up against its selected scenario. Scheduled and accepted draw counts are reconstructions; `seatGames` is the actual played-role ledger. They must not be added together.

The four entries with episodes or pirate/corsair prologues in the pinned sheet setup are selectors. The bench enters Elaysion (10211) and Belis Corona (10216) at the first chapter; Pirate Raid (50021) and Pirates (50501) roll or choose an encounter. The bench records `playedScenario`, not the selector. Only the battle receives training coverage. Compare the selectors’ accepted total with the net extras across destination battles per step. Do not assign a pooled surplus to individual pirate encounters, count the selectors as missing battles or infer full campaign play. This check does not simulate a new training game or change the frozen run.
