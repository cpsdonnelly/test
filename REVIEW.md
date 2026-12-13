# Spawn "Battlefleet: Heretek's Tactica" vs the BFG repos: rules review

Snapshot reviewed: `spawn-bfg/` in this repo (Spawn world @thepangaean/battlefleet-heretek-s-tactica, commit 898b41e, 894 commits; full log in `spawn-bfg-git-log.txt`).
Reference: `cpsdonnelly/BFG` (`bfgxr/rules/*.md` as the rules authority, `src/*.py` as the earlier Claude Code engine).

Scope: the core rules engine in `spawn-bfg/game.js` (7,656 lines, 778 KB) and `victory.js`. Faction-specific rules (Eldar MMS, Necrons, Tyranids, Dark Eldar, Orks), scenarios, campaign and AI were not reviewed line by line.

## Rule mistakes (verified in code)

### 1. (Withdrawn) Damage control and fires for both fleets
I was wrong here; Savi caught it. In the standard turn `endPhase(team)` is called with no `upkeep` argument, so `upkeep?team:null` gives `null` and `service54` repairs both fleets, as core s.36 and BFG `end_phase.py:413` do. The only remaining difference is order: XR has the player whose turn it is roll first, and Spawn goes in roster order.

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

# Phase 2: faction rules, scenarios, campaign

Same snapshot (Spawn commit 898b41e). Rules authority: `BFG/bfgxr/rules`.

## Rule mistakes found

1. **Mark of Slaanesh only applies to command checks.** `slaNear` (`game.js:1541`) is used only in `cmdLd` (`game.js:2094`). XR 07 gives enemy ships within 15cm -1 Ld, so it also belongs in disengage tests (`game.js:2904`) and other Ld tests. BFG applies it in `disengage.py:307`, `refits.py:267` and `movement.py:950`.
2. **Ork Magno-Tracktor Beams work on crippled ships** (`game.js:3489`, no crippled check). XR 11: "Crippled vessels cannot use them."
3. **Ork Grabbin' Klaws work on crippled ships** (`game.js:3118`). XR 11: "Crippled ships cannot use grabbin' klaws."
4. **Disciplined Crew and Elite Command Crew only help command checks.** Both are used only inside the command check (`game.js:3201`, `game.js:3208`). Appendix 2 says "leadership test or command check", so disengage, warp rift, asteroid and standby tests should be able to use them too.

5. **Holding the Field VP is missing.** XR s.38: the fleet that holds the field (no enemy vessels left, at least one operational ship of its own) scores 50% of the points of every hulk on the table, friendly and enemy, on top of the kill VP. Spawn's `vp()` (`game.js:5829`, build b4aff9a) has no such term; hulks are only counted for campaign renown (`game.js:1275`). BFG scores it (`src/victory_points.py:157`).

## Minor or open readings

- **Mark of Chaos Undivided is spent automatically** at the first command check where the marked ship's Ld is higher (`game.js:3198`). The rule makes it the player's choice, and it may also be used before a Ld test.
- **Blockade Run escort scoring.** Spawn scores an escaped squadron in proportion to the ships that escaped (`u.pts * escaped / len`, in `vp()` near `game.js:5745`) and never applies the 25% crippled rate to a squadron. BFG scores each escort separately (`scenarios.py:2310-2321`). The book says capital ships and escort squadrons score 100% if not crippled, else 25%, which neither engine does for a squadron that lost under half its ships. Low confidence in which reading the owner wants.
- **Renown for raids outside "war" mode.** In the solo register without a war, a raid win gives +2 like a battle (`game.js:1280`). XR 15 gives +1 for a raid. The war mode (`tour89`, `game.js:1268`) does it right.
- **Commander promotions are not implemented.** The renown promotion tables (rank, Ld, re-rolls, Marks, Gifts) are not used; the commander is bought from the list as in a one-off game.

## Checked and correct

Factions:
- Leadership tables for Mechanicus, Astartes, Orks, Eldar and Dark Eldar; Grey Knights on the Astartes table, other Inquisition ships on the default one.
- Imperial: Emperor/Oberon +1 Ld, Apocalypse lance overload, Dauntless-type +D6 on All Ahead Full.
- Chaos: Marks of Khorne, Nurgle and Tzeentch; Chaos boarding bonus.
- Space Marines: bombardment cannon 4+ to hit and crit on 4+, raids and elite boarding modifiers.
- Orks: turrets 5+, 'Ere We Go!, +3D6 AAF, Mob Rule cap of 8, Zzapp, Killkannon, Fighta-Bommerz, Big Mek.
- Eldar: holofields, turrets, ordnance against Eldar, Pulsar Lock On re-roll, fragility, asteroids, warp rift -2 Ld.
- Tyranids: navigation Ld 10, boarding, raids, spore cysts. Necrons: power conservation, awakened VP, star pulse and nightmare field limits, AAF D6x10.
- Tau: tracking systems 20cm/10cm; missile strength loss follows BFG's owner ruling.
- Dark Eldar: raids and crew bonuses. Phantom lances are not implemented, but no ship in Spawn's roster carries them.

Scenarios:
- Turn limits, forces and first turn for the booklet scenarios, with Planetary Assault's 10-turn cap already listed as a Spawn choice.
- Cruiser Clash damage scoring, Line Breaker defence, Space Assault station, Convoy 100/50.
- Raiders and Rearguard -1 Ld for D6 turns; Ambush no orders or disengaging.
- Surprise Attack: D3 on alert, standby restrictions, wake-up Ld test with no special orders that turn, planetary defences.
- Exterminatus: Armageddon weapon 4+, virus bombs 3+ for battle barges and Inquisitorial Cruisers with torpedoes (booklet 04), patrol arrival 5+/4+/3+ by speed.
- Alien Intervention: 2D6 against D6 for first turn, ally arrival 4+/3+/2+/2+/auto, eight turns.
- Navigate the Storm: 750 against 1000, lost attackers return on 2+ within 20cm.
- Warp Storm: Ld test for disengaged ships. Domination: 15cm control, contested scores nothing, first to 10.

Campaign:
- Renown table in war mode, including the bigger-fleet and higher-renown bonuses; minimum 1.
- Ship experience: 2D6 over Ld, Ld 6-7 must take Ld, crippled -1 Ld to a minimum of 6, destroyed ships reset to Ld 6 with no skills or refits, escorts crippled at 50% losses.
- Crew skill pools match the Imperial and Xenos tables.
- System repair table, including penal worlds' D6-x with a minimum of 1.
- Appeals: number by renown (1/2/3/4), up to two of each type, reinforcements 2+, refits 4+, refit category 1-2 ship / 3-4 engine / 5-6 weapon, +10% points per refit.

## Owner decisions (2026-12-13)
- Turn limits: standardise to 10 turns in every game mode, with an option for players to set their own limit or switch it off.
- AI doctrine thresholds: acceptable as Spawn's own values.
- All other values listed under "Values the Spawn AI says it chose itself" need fixing from the booklet.
- Blockade Run: XR scores "capital ships and escort squadrons" at 100%, or 25% if crippled, so a squadron is scored as a unit. For a partial escape, scoring only the escaped ships' share avoids paying the runner for ships the blockader already scored as destroyed.
- Commander promotions: 12 faction tables in XR 15 (checked).
