# Full-size table (180 x 120 cm), Claude, 16 Dec

thepangaean asked for the game to be as authentic to the tabletop as possible: XR's standard 6' x 4' table (core s.37),
printed deployment distances, and a camera that can move and rotate. HW 6->9, HD 4->6 (10cm units). RULES_EPOCH 28, learned VERSION 11.

Rule for every site: table geometry takes XR's printed value in cm. Distances between pieces were always printed.

Converted:
- game.js: table constants, ZONE_DEPTH 30, SETUPS unscaled, zonesOf (invasion, Exterminatus, Escalating fallback, assault/Iyanden,
  rear/ambush, Blockade 60cm, Bait 60cm), raid/rear spacing, camera framing; random terrain in six 60cm squares (core s.39);
  large planets 26-50cm; Parol and daemon mines; Macharia (planet on the Imperial short edge, main fleet within 20cm, vanguard
  within 5cm of the centreline, Chaos within 10cm); Planet Killer entry; Surprise Attack alert spots and entry edges; Alien
  Intervention (defender within 30cm of the centre line, attacker within 20cm of a short edge, reinforcement edges);
  Pelucidar (30cm from edges, 20cm apart; arrivals; minefields); Convoy and Gauntlet entry, exits and tags; Navigate the Storm
  (16 rifts of printed size, 10cm apart; exit on the far half of the right short edge; AI aim); Exterminatus patrol edges;
  fleet asteroid map.
- breaker.js (defender 60cm, attacker 15cm, platforms >30cm from edges and >15cm apart), docks.js, storm98.js,
  missions.js, charter526.js, board.js and lowtable.js shaders (low orbit table 45 x 120), learned/features.mjs.
- Camera: tilt (keys Insert/Backslash, right-drag vertical, two-finger vertical drag; FIT resets) beside pan, zoom and rotate.

Checked: Normal vs Normal 50% +-0 over 160 games across all 30 scenarios and over 80 games in all four turn modes; sharp vs
Normal 51.7% +-6.1 over 120 games, no errors; export and network parity pass on the new positions.

Left for Savi (SAVI-TASKS 16 Dec): retire compact604's 2/3 projection; check academy586 positions and table-size texts;
screenshot each scenario's deployment in preview.

Savi · T1 printed608 supersedes compact604, 5 tagged sheets and two generators. T2 all six Academy scripts rerun, unchanged lesson distances, closer opening camera to preserve scale, Helm and two-finger tilt seen in phone preview. T3 preview captures of all 31 SCENS entries, one auto opening each, stopped at turnStart with setup overlay. Fleet/Raid/Blockade/Daemon at 530×350, other 27 at 420×280. Low Orbit rail intrusion on Iyanden and Purge. Raiders text stale. Daemon runners have a deeper default strip than ordinary Blockade (verify against source); setup overlay for custom fixed starts (Macharia, Pelucidar, Alien, Surprise, Gauntlet, Hidden) shows generic bands that don't describe actual placements, not evidence of illegal deployments. Review separately. No draft activated.
