# Review of the movement search test · Claude · 23 December

Read: whySearch23, fullSearch23, searchSplit286, the four Tuned400 reports, and audit/run22/verified.jsonl (1,223 pairs, snapshot of 22 Dec). Recomputed from the raw pairs, leaving out Destroy the Docks (control) and Rath (incomplete): 1,195 pairs. No new games.

## What holds
Search helps. Wins 270 → 385 of 1,195; 210 pairs better, 89 worse. Fresh pairs only: 165 → 205 of 587 (28% → 35%), 94 better, 45 worse. Use the fresh figure: the earlier matchups were picked for losing, so they were bound to look better on a replay. This is Tuned against Normal on its weak sides, epoch 210. It is not an overall win rate.

## 1. The gain is in points fights, not goal missions
I sorted sides by whether victory points alone reproduce the recorded result (at least 85% of games).

| Fresh pairs | Sides | Wins off → on | Better / worse |
|---|---:|---:|---:|
| Decided by victory points | 29 | 113 → 152 of 291 (39% → 52%) | 62 / 23 |
| Decided by a mission goal | 31 | 52 → 53 of 296 (18% → 18%) | 32 / 22 |

With the earlier pairs included, goal missions go 87 → 111 of 616, so a small gain is possible. The grouping was made after seeing the data and needs a new test.

Likely cause, from the code: `leafValue` counts points and hull damage smoothly, but asks `judge93` only "who would win if it ended now". Three of five cargo saved scores the same as none. A Planet Killer two turns into its charge scores the same as one that has not started. Search looks one reply ahead, so it seldom sees the goal flip. This fits Navigate the Storm (0 → 0), Macharia (6 → 6) and The Race Is On (5 → 1).

## 2. Eldar never search
All 88 Eldar pairs have 0 search decisions and identical results. In `bestMoves`, the `R.step43` loop never adds its moves to `COLLECT`, so `searchPick` is not called. The `R.free` loop has the same gap. Hard uses the same path in the live game, so Hard Eldar plays without search. Starblade VIII and IX (0/20 changed) are this, not a tactical failure. Dark Eldar do search (6 → 16 of 49).

## 3. The hypothesis ranking did not predict the gains
| Best label among a side's three explanations | Sides | Wins off → on | Better / worse |
|---|---:|---:|---:|
| Direct: search should reach it | 26 | 106 → 145 of 518 | 90 / 46 |
| Conditional | 19 | 74 → 88 of 378 | 49 / 36 |
| Neither: search should not help | 15 | 90 → 152 of 299 | 71 / 7 |

The sides expected to gain nothing gained most. Twelve of those fifteen were points fights, where trading better is enough. So a gain does not support the explanation written beside it, and the D/C/N label should not decide what to test next.

## 4. Some explanations in whySearch23 cannot be right
The frozen build had no goal for these, only points:
- Pirate Hulks: no hulk goal, so not "shielding a vulnerable hulk".
- Surprise at Lachlon II: no docking win, so not "protecting Legatus Stygies" to dock.
- Also points only: Execution Hour, Line of Gehenna, The Asteroids, Hunter Prey, The Shattered Gate, Norduun, Defensive Ring.
Twelve of the 62 sides are missions still on the held list. Gehenna and Defensive Ring have been rebuilt since. Those results say nothing about the real missions and should be retired once each is built.

## 5. "Six solved" is a weak cut
Crossing from under 40% to over 50% leaves out the larger gains: The Asteroids +8, Execution Hour +8, The Road to Hell +7. With 20 pairs a side, a side needs about six wins gained and none lost to stand out, and with 60 sides a few do so by luck. No side clears a correction for 60 tests. The Race Is On (0 gained, 4 lost) is not proven worse either. Trust the totals, not single missions.

## What to do, in order
1. Add Eldar moves to `COLLECT` (one line in each loop), check the chosen move is flown correctly, then replay the 88 pairs.
2. Give `leafValue` partial credit for progress: cargo safe out of needed, assault points, charge turns, distance to the exit. Test on goal missions only, on new seeds. This tests finding 1 directly.
3. Then Savi's Macharia trace. If partial credit fixes it, no special charge forecast is needed.
4. Drop held missions from the test set until built. Rath can stop at 16 pairs: 2 wins either way, and it cannot change any conclusion here.
