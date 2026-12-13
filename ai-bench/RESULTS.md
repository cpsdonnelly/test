# Sharp AI mind: bench results (2026-12-13)

`bench.mjs` loads the Spawn game headless and plays seeded Fleet Battles at 1000 points with default fleets. Each pair plays the same seed twice with the two AIs swapping sides, so Normal against Normal scores exactly 50%. Score counts a draw as half; ± is about a 95% interval on the pair means.

The sharp mind (Spawn commit b4aff9a) changes the target choice (expected VP from exact dice odds through shields, Brace and the VP thresholds, with wear 0.2 and gun-removal 0.35 of points) and prices Brace for Impact. Movement and everything else is Normal's.

| Matchup (seat 0, seat 1) | Games | Sharp score | VP margin |
|---|---|---|---|
| incursion, incursion | 300 | 57.7% ±4.9 | +36 |
| gothic, incursion | 300 | 53.8% ±4.9 | +33 |
| incursion, gothic | 300 | 52.0% ±4.7 | +28 |
| gothic, gothic | 300 | 50.0% ±5.0 | +19 |
| explorator, crusade13 | 120 | 61.3% ±7.0 | +49 |
| harvest, armageddon | 120 | 45.0% ±8.6 | -14 |
| corsair, incursion | 120 | 62.5% ±8.3 | +74 |
| greentide, renegades | 120 | 58.3% ±4.8 | +115 |
| bakka, banisher | 120 | 54.2% ±4.8 | +40 |
| kororvesh, gothic | 120 | 45.8% ±5.4 | -22 |
| crusade, greentide | 120 | 51.2% ±7.6 | +21 |
| hivefleet, bastion | 120 | 54.2% ±7.1 | +19 |

The first four rows were run before the switch to wear 0.2 and priced Brace (wear 0.15, no Brace change); the last eight with the committed version.

Tried and left off: expected-VP movement scoring (weights 0.5 and 1.5: no gain); wear 0.1-0.25 and gun weights 0.15-0.8 (no difference).
Tau and Eldar keep their own targeting branch, so sharp targeting does not apply to them yet.
