# Tactica • native tier study, 14 December 2026

Claude’s Python headless game, not Spawn’s Normal or Sharp. 180-point Lunar each; mirrored 40cm horizontal separation with seed-dependent lateral offset, Ld8, 120x90 board, 8-turn limit, both seats vs native Normal. Eight planned seeds 13201–13208. Pilot receives one point for a win, half for draw. Shared seed is not a guarantee of identical downstream rolls. No policy changes. Completed fully paired seeds: [13201, 13202, 13203, 13204, 13205, 13206, 13207, 13208] 

Pilot | W | D | L | Score | Game seconds (median) | Search moves logged | Depth reached (histogram) | Budget cuts | Mean work/move
---|---:|---:|---:|---:|---:|---:|---|---:|---:
very_easy | 1 | 10 | 5 | 6.0 | 0.89 | 0 | {} | 0 | -
easy | 3 | 8 | 5 | 7.0 | 1.12 | 0 | {} | 0 | -
normal | 4 | 8 | 4 | 8.0 | 1.3 | 48 | {1: 5, 2: 5, 3: 38} | 0 | 782
hard | 4 | 8 | 4 | 8.0 | 1.44 | 48 | {1: 5, 2: 5, 3: 38} | 0 | 1353
expert | 3 | 8 | 5 | 7.0 | 2.06 | 46 | {1: 4, 2: 5, 3: 4, 4: 5, 5: 28} | 0 | 3989
master | 3 | 9 | 4 | 7.5 | 2.57 | 49 | {1: 5, 2: 5, 3: 5, 4: 6, 5: 6, 6: 6, 7: 8, 8: 8} | 0 | 4859
hard 6 / [4, 3] | 5 | 7 | 4 | 8.5 | 1.58 | 48 | {1: 5, 2: 5, 3: 38} | 0 | 793
hard 12 / [2, 1] | 4 | 8 | 4 | 8.0 | 1.53 | 48 | {1: 5, 2: 5, 3: 38} | 0 | 782
hard 6 / [2, 1] | 5 | 7 | 4 | 8.5 | 1.21 | 48 | {1: 5, 2: 5, 3: 38} | 0 | 464

Time includes the opponent, under concurrent training, not a hardware benchmark. Missing search logs do not imply no computation. Width variants change ordinary root count and/or reply beam only on Hard; default Hard 12 / [4,3], 66,000 work cap, same depth rule and mandatory strategy moves. Equal ceiling, not equal actual work. Default tiers have different budgets. Small mirror sample; not a general difficulty ranking. No pooling with prior probes.
