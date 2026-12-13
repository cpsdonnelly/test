# Spawn "Battlefleet: Heretek's Tactica" vs the BFG repos: rules review

Snapshot reviewed: `spawn-bfg/` in this repo (Spawn world @thepangaean/battlefleet-heretek-s-tactica, commit 898b41e, 894 commits; full log in `spawn-bfg-git-log.txt`).
Reference: `cpsdonnelly/BFG` (`bfgxr/rules/*.md` as the rules authority, `src/*.py` as the earlier Claude Code engine).

Scope: the core rules engine in `spawn-bfg/game.js` (7,656 lines, 778 KB) and `victory.js`. Faction-specific rules (Eldar MMS, Necrons, Tyranids, Dark Eldar, Orks), scenarios, campaign and AI were not reviewed line by line.

## Rule mistakes (verified in code)

### 1. Damage control and fires run only for the active player's ships
`game.js:5589` (`endPhase`, called from the standard turn at `game.js:5524` → `service54(false, upkeep==='both'?null:upkeep?team:null)`). In standard (IGOUGO) turns `upkeep` is undefined, so `only = team`: only the ships of the player whose turn it is roll repairs and take fire damage.

Core s.2 and s.36: "Both players may attempt to repair critical damage" in each end phase, the player whose turn it is rolling first. BFG does this: `src/end_phase.py:413` loops over every ship for damage control and for fires.

Effect: each fleet gets half the repair rolls it should, and a fire burns once per game turn instead of twice. Alternate-activation rounds call `service54(false)` for both fleets (`game.js:5368`) and are unaffected. The comment above `endPhase` itself says "damage control on every ship".

### 2. Blast markers touching the target's base give no gunnery shift
`game.js:4076`: the "through blast" right shift counts a marker only if `Math.hypot(b.x - t.x, b.z - t.z) > t.base + BM`, i.e. it skips every marker touching the target.

Core s.11: "If a ship's line of fire passes through any blast markers (including those in contact with a ship's base) it suffers a column shift to the right." BFG's standard mode (`src/los.py:66`, `line_touches_trefoil` on every marker) counts them.

Effect: shield hits place markers on the target's base on the side facing the attacker, so the second and later ships firing at a target are routinely missing a right shift. This makes batteries stronger than the rules allow.

### 3. Leadership can exceed 10 for command checks
`game.js:3200`: `ld = cmdLd(s,mob) + uo.ld`. `cmdLd` clamps to 10, but the order bonuses from `upOrder` (`game.js:1546`: Arrester Engines, Superior Fire Control, Auto-loaders and similar) are added after the clamp.

Core s.3: "under no circumstances can a ship's leadership be modified higher than 10 ... a roll of 11 or 12 always fails." Example: Ld 9, an enemy on special orders (+1, clamped to 10), Superior Fire Control on Lock On (+1) gives Ld 11, and a roll of 11 passes. (`retryLd` for the Ork `axe73` re-roll is clamped; the main path is not.)

### 4. Disengage test distances measured from the base edge, not the stem
`game.js:2905` (`disengageLd`): `within` uses `hypot(...) - m.base <= cm`, so blast markers within 5cm and enemies or ordnance within 15cm are measured from the edge of the disengaging ship's base.

Core s.1 measures stem to stem, and BFG's `src/disengage.py:248-289` uses `distance_to`. Effect: more blast markers (+1 Ld each) and more enemies (−1 Ld each) count than should, by the base radius (1.6cm small, 3cm large).

## Plausible, not verified

### 5. Movement contacts depend on the animation frame rate
`game.js:3501-3545` (`moveShip`): contact with blast markers (the 5cm slow and the D6 damage roll for unshielded ships), CAP loss and mines is tested only at the ship's position on each animation frame. At high playback speed (▶▶ ×8) or a low frame rate, a ship can step over a small marker between frames and never touch it. I did not measure frame steps; this is a code-reading concern.

## Matches the rules and the BFG engine
- Gunnery table (`game.js:40`) equals Appendix 7 row for row, with the FP>20 split. Range shifts (≤15cm left, >30cm right), escort column +1, defences/stationary column, clamping to the table edges.
- Leadership table (Default 6,7,7,8,8,9) and command-check modifiers (−1 under fire for the squadron, +1 enemy contacts, failed check stops further orders).
- Critical hits table, including "apply the next highest" for impossible or unrepairable results, escorts taking 1 damage instead, and no criticals from critical damage.
- Catastrophic table (2-6 drifting, 7-8 burning, 9-11 plasma half hits, 12 warp full hits, 3D6cm, ordnance in radius removed).
- Crippled threshold (half hits rounded up) and effects: half FP, lances, ordnance, turrets, shields; −5cm; no nova cannon.
- Brace for Impact: after shields, 4+ per hit, once per attacker, lasts to the end of the ship's own next turn, halves guns.
- Nova cannon: fires with no order, Lock On or Reload only; not crippled or braced; scatter 1/2/3D6 by 45/60/150cm; hole D6 hits.
- Torpedoes (turrets 4+, armour by facing, strength spent per hit), bombers (D6 minus turrets, massed turrets excluded), boarding table and modifiers, hit-and-run order.
- Victory points (`victory.js`) follow BFG's `victory_points.py` integer convention, including the commander's points on Bridge Smashed.
- Ship profiles: hits, speed, shields, armour and turrets of all 98 ship classes I could match by name agree with `bfgxr/data/ships.json`. The six Rogue Trader "Man O' War" variants did not match by name and were not checked.

## design.md text that disagrees with its own code
- "Each damage rolls a D6: 6 = critical (+1 damage)": the code rolls the 2D6 critical table.
- "Only Lock On / Reload let it fire" (nova cannon): the code also allows no order, which is correct.

These are stale notes from the first build, not code bugs.

## Values the Spawn AI says it chose itself
`design.md` marks many values "my pick", which goes against the BFG repo's standing rule "Never invent rules, stats or values". The main ones:
- Crew-skill prices (Expert Gunnery 10, Disciplined Crew 15, Elite Command Crew 25 and others).
- An 8-turn limit for Fleet Battle, and a 10-turn cap on Planetary Assault.
- The Tzeentch and Undivided Mark approximations.
- The Star Pulse generator as a battery.
- Gravitic launchers as ordinary torpedoes.
- The Eldar two-move approximation.
- Tyranid fixed configurations and their points.
- Doctrine thresholds for the AI.

Each one needs owner sign-off, or the rule from the booklet.

## Not a rules issue, but different from BFG
`d6()` is `Math.random()` (`game.js:1960`), unseeded. Spawn's replay records positions rather than re-rolling dice, so it doesn't break its own replay, but games can't be reproduced from a seed the way BFG's golden games are.
