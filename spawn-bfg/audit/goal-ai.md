# Goal-driven AI (23 Dec)

How Normal, tuned and search play for a mission's goal, and what is still missing.
Percentages are the new AI against the old one on the same seeds; 50% is no change.

## How it works
1. **Which ships matter.** `stakes93` asks the victory rules who would win if a ship died, was crippled or
   escaped, and adds its share of partial progress (`goalProgress.js`). Goals the rules can't price hull by
   hull are declared as `marks` in `objectiveAI.js`: one line naming the ships, no movement advice.
2. **Firing solutions** (`goalFire.js`). A position counts for the damage it lets a ship do to an enemy that
   matters, or to one that can hit a ship we need. Being near a target counts for little.
3. **Same target.** Movement and target choice read the same worth; a damaged target is worth more.
4. **Guards.** Only where one of our ships has to get somewhere (convoys, rescues, a lone runner, landing
   transports), its guards stand on the line between it and where the attacker must be after its minimum move.
   Missions with no such ship, Cruiser Clash for one, don't use this rule.
   **When the VIP runs** (`escapeTiming.js`): All Ahead Full if its chance of living through the enemy's answer,
   times the distance covered, beats cruising. Attackers who have passed it, or who have a guard closer, count
   for less. A whole armed fleet breaking through (Blockade Run) keeps its guns instead.
   **Goals added:** Line Breaker (platforms, then one capital ship out), Blockade Run and its variants (value that
   gets through), Rescue (the flagship out by its own edge), Down the Slot 1 and 2 (the Iconoclasts), Tau Space
   (every defender out), Ork Twin Raids (the installations). Raid was listed as missing by mistake: XR prints
   ordinary victory points only.
5. **Places** (orbit, salvage, scans, boarding, beacons) keep positional aims: being there is the goal.
6. The search also counts partial progress, scaled by the tuned `goal` weight (0 to 3, per scenario, side and
   faction; not in the shipped weights yet, so 1 until the next training run).

Battles with no goal beyond points play exactly as before (Fleet Battle: 50.0% ±0).

## Search level (small samples)
Eldar turns now give the search their whole set of moves; before, it had none to choose from. Craftworld against
Incursion, 6 pairs each: Cruiser Clash 58% ±16, Fleet Battle 58% ±16. An earlier build gave 17% ±33 and 67% ±33
from 3 pairs each. Two pairs each on goal missions, same earlier build: The Longest Travel 75% ±49, flagship
hunt 63% ±25, Torpedo Run 50%. None of these is proof of a gain. The rulebook Convoy test hit its 25-minute limit
with no result.

## Tried and dropped
- "Stay near the ship": Normal fell to 14% in the rulebook Gauntlet.
- Screening by nearest-target rule, self-preservation for Normal, torpedoes in the firing solution: no
  measurable gain together (60.0% to 59.5%). Parked on the backup repo's `goal-ai-extras` branch.
- Guards beside the VIP against guards between: even overall; between did better where one ship must escape.

## Gaps and the plan for each
- **Teamwork.** Left to the tuned `fire`, `guard` and `dash` weights; the plan search is shelved (last section).
- **Later turns.** Normal and tuned see one move ahead. Teach the learned evaluation from search games.
- **Commerce Raiders** no longer hangs. In a 32-pair test 2 pairs still found no legal convoy formation and were scored as draws.

## Teamwork weights, and a plan search that did not pay (23 Dec)

Three tuned weights now carry the teamwork, so the tuner can set them per mission, side, faction and fleet list:

- `fire`: worth of a firing solution on a target the mission cares about.
- `guard`: worth of standing between an attacker's next move and a ship that must get away.
- `dash`: how much sooner All Ahead Full must bring that ship home before it is ordered.

Their defaults are the fixed numbers they replace. An older ledger has no entries for them, so a new run starts from the defaults.

Letting the search choose a whole-fleet plan each turn (run, screen, strike, hold) was tried and shelved. Six pairs on each
of eight missions, tuned AI with plan switching against plain tuned: 50, 50, 54, 50, 50, 46, 46 and 40%, so about 48%.
Ten pairs with each plan fixed for the whole game found no plan clearly better than none. The code is on the backup
repo's `team-plans` branch.

Sweep of all 131 released missions with random fleets: 89 have a goal the AI plays for. The other 36 seen print
victory points, or are scored by the tuned AI's older mission terms (planet raids, harvest squads, loot).
Six did not report. Two faults could stop a long training run and are fixed: a convoy deployment that retried one
unplaceable squadron for ever, and Tau Space's illegal starting fleet. `audit/starters24.mjs` checks the starting fleets.
