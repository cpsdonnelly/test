# Adding the fan scenarios: data first (Claude, 15 Dec 2026)

211 scenarios are queued (`audit/missionQueue984.json`). Hand-coding each like `missions.js` would take
months and drift from the text. Most of them are built from the same few parts, so the plan is one
declarative record per scenario plus a small interpreter, with code only for the rules that are truly
new.

## One record per scenario: `scenarios/data/<code>-<id>.json`

```json
{
  "code": "30016", "id": "m04-evacuation", "title": "Evacuation",
  "source": "BFG Magazine 4 p.12", "text": "<url of the checked text>",
  "table": [180, 120],
  "sides": { "a": { "role": "attacker", "points": 750 }, "d": { "role": "defender", "points": 1000 } },
  "order": { "deploy": ["d", "a"], "first": "a" },
  "turns": 10,
  "map": ["a 0 0 180 30 Attack", "b 0 90 180 30 Defence", "p 90 60 World", "c 90 60 30 -"],
  "terrain": "roll",
  "objectives": [
    { "kind": "exit", "side": "d", "edge": "top", "vp": "100%", "units": "transports" },
    { "kind": "destroy", "side": "a", "target": "transports", "vp": "x2" }
  ],
  "special": ["reserves:d:turn2:left", "alert:d:-1Ld:d6"],
  "code_rules": []
}
```

- **map** reuses the grid-sketch grammar that Savi's atlas already uses (cm, origin top left): `a`/`b`
  deployment zones, `r` terrain areas, `p`/`o` markers, `c` rings, `l`/`v` lines. It is the corrected
  sketch from `atlas/` (see `atlas/MAP_REVIEW.md`), so the picture the player sees and the zones the
  game uses come from one source and cannot disagree.
- **objectives** and **special** pick from a fixed library (below). Anything the library can't say
  goes in **code_rules** as a named hook, written once and reused.
- **turns** follows thepangaean's rule: 10 unless the scenario states otherwise, and the player's
  turn-limit option still applies.

## The library (build these once)

| Part | Kinds | Already in the game as |
|---|---|---|
| Deployment | zones from the map; deploy order; facing; "anywhere not within X of Y" | `missionZones`, `defFirst`, `atkDeploy` |
| Entry | from an edge or corner on turn N; reserves on a roll; contact markers | rearguard reserves, chance encounter |
| Objectives | exit an edge; destroy or protect a named unit or class; hold a point within X cm at game end; board or capture; survive N turns; bombard (assault points) | blockade, convoy, rescue, domination, planetary assault |
| Scoring | % of points per unit; multipliers; flat VP per objective; who wins on ties | `vp()` |
| Ld and orders | alert -1 Ld for D6 turns; no orders turn 1; unloaded ordnance at start | ambush, rearguard |
| Terrain | rolled; fixed pieces from the map; asteroid ring; planet with gravity well of the stated size | terrain generator |

## Order of work

Work by family code (`scenarios/codes.json`), so each batch reuses the same parts:

1. Booklet variants and edition comparisons (lane D and E, 23): nearly all data, no new code.
2. Family 10 pitched battles and 20 ambushes: deployment and scoring only.
3. Family 30 breakthrough and 40 convoy: exit objectives.
4. Family 50 raids and 60 planetary assault: targets, defences, assault points.
5. Family 70 hunt and 80 rearguard: contact markers, reserves, survival.
6. Family 90 special objectives: most code_rules live here; do them last.

Each scenario is done when: its record validates; its map renders with `atlas/draw.mjs` and matches the
text (the checker reports no unstated distance that isn't grey); it plays 20 bench games Normal against
Normal with no error and exactly 50%; and the record's `code` is added to `scenfam.js`.

No scenario goes live to players until thepangaean approves it (the queue's `approved` flag).

### Source card

`info.source` is a citation, not the book filter label. `info.end` and `info.victory` are printed wording (string or array of consecutive lines), not a restatement of `sourceRules`. Omit end for no separate clause. If the original has no victory condition, use “Not stated in the source” for victory and put the existing decision in `info.ruling` verbatim, never in the quote. Do not fill undocumented gaps. `node scenarios/referenceIndex.mjs` projects the records into sheetInfo.js; `--check` guards against drift. The two readers use the same key, even though an adaptation may not implement the printed victory rule. XR quotes use the identical structure in xrInfo.js.
