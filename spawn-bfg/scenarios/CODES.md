# Scenario codes

Every scenario gets a five-digit code **FF S VV** (`scenarios/codes.json`, made by
`node scenarios/codes.mjs <BFG-Scenarios catalogue/scenarios.json>`).

- **FF, family (10-99):** the primary objective. 10 pitched battle, 20 ambush and surprise,
  30 breakthrough and blockade run, 40 convoy and escort, 50 raid on a fixed target,
  60 planetary assault, 70 hunt and search, 80 rearguard and last stand, 90 special objective.
  Free family numbers between them (11-19, 21-29 ...) take new kinds of scenario.
- **S, sub-family (0-9):** what most changes play inside the family. 0 standard, 1 terrain or
  hazard dominated, 2 reinforcements and escalation, 3 three or more sides, 4 small game or set
  roster, 5 campaign chapter, 6-9 free.
- **VV, variant (01-99):** ordered so neighbours are the most alike (text similarity chain from the
  most typical scenario), spaced up to 5 apart so a new scenario can go next to its nearest kin.

Room: 99 x 10 x 100 = 99,000 codes against about 240 today.

The rulebook scenarios are placed by hand and anchor their families. The rest are placed by
keywords in the title, then the summary; that pass is a draft and needs a read-through
(SAVI-TASKS.md). Fix a wrong placement by adding the scenario to `ANCHOR` in `codes.mjs`, not by
editing the JSON.

**Why the structure matters for the AI:** the tuner gives each weight a scenario offset. With
codes, the offset is built as family + sub-family + scenario, so a scenario with few games
borrows what its family has learned, and a new scenario starts from its family's values.
