# Ship, upgrade and table audit (Claude, 15 Dec 2026)

Reference: the XR rulebook data in cpsdonnelly/BFG, branch claude/battlefleet-gothic-simulator-3sUkl
(`bfgxr/data/ships.json`, `bfgxr/rules/*.md`).

## Ship classes

`node audit/ships_vs_xr.mjs <ships.json>` compares every class in `CLASSES` (points from `POINTS`) with XR:
points, hits, speed, turn, shields, turrets, front and side armour, and the totals and ranges of batteries,
lances, torpedoes, launch bays and nova cannon.

Result: **no wrong stat or price found** in the 167 classes it can match by name. What it still prints is
parser noise, checked by hand: weapons XR gives as dice or options (Ork, Tyranid, Eldar, Necron), the Tau and
Necron weapon names, and Tyranid prices that include the chosen weapon configuration (Charybdis 165 + prow
pyro-acid 30 + thorax glands 20 + one flank set 20 = 235; Kraken 30 + pyro-acid 15 = 45).

Checked by hand because the names differ: all 19 Dark Eldar Kabal variants (prices and weapons match the
variant rules), the Rogue Trader Man O' War presets (they are XR's own example builds; the Brig's 115 adds
up), the Hammer's Kustom Kannon (flag `dual74` makes kannon and torps a choice, as the rule says), the
Activated Blackstone's warp cannons (lances, as the rule says).

## Upgrades

`node audit/upgrades_vs_xr.mjs <rules dir>` finds each upgrade's name in the XR text and the prices written
near it. 72 match. Of the 57 it flags, the ones checked by hand match too (Marks of Chaos 25/15, Dark Eldar
crews 15/20/25, Ork kustom upgrades, Seer Council 50, Tiger Sharks +30 Custodian and +40/+20 Explorer,
Tyranid biomorphs from their table). The real exceptions are the crew skills (Excellent Pilots, Expert
Gunnery, Skilled Engineers, Adept Trimsmen, Disciplined Crew, Elite Command Crew and the like): XR gives them
no price because they are campaign rewards. That is the open ruling from the first review.

120 upgrades carry names that don't appear in the XR text (game shorthand such as "Kraken · Claws S2").
Matching each to its rule line is clerical and is on Savi's list.

## Tables

Checked against XR appendices 3 to 7: gunnery, Leadership, the default critical and catastrophic tables (first
review), and the faction critical tables for Necrons (Ld losses 1,1,1,2,3,2,2 and extra damage), Dark Eldar,
Eldar (Infinity Circuit Smashed -3 Ld, +1 on 7 and 9), Tyranids (+1 on 6 and 8, bio-plasma on 12) and the
Tyranid catastrophic bands. All match, including "apply the next highest result" when a result already holds.
Not re-checked: the Space Marine, Chaos and star fort tables and the campaign tables (first review covered
the campaign rolls).

## Space Marine, Chaos and star fort tables (Claude, 15 Dec, second pass)

- **Star Fort / Fortress-Monastery critical table** (`station272.js`, XR 18): all eleven results match, including
  the reactor's +1, the hull breach's +D3, the command tower's -2 Ld, the basilica breach (+D3 to every quadrant,
  basilica weapons lost) and the reactor strike (+D6 to every quadrant, roll again on the same quadrant).
- **Star fort catastrophic table:** 1-2 wrecked, 3 collapse to a 15cm asteroid field, 4-5 meltdown (8 lance shots
  within 4D6cm, 2D6 blast markers), 6 warp implosion (4 lance shots, rift, 15cm pull). Matches.
- **Quadrant profiles:** Ramilies (FP12 60cm, lances 5 60cm, bays 4, basilica FP4 45cm and torps 9) and
  Fortress-Monastery (FP18, lances 3 at 45cm, bays 3, basilica FP8 60cm and torps 9) match; a quadrant cripples at 6.
- **Leadership tables** (XR 19): Default, Mechanicus, Astartes, Orks and Eldar columns match. Grey Knights roll
  Astartes, Inquisitorial ships Default, Chaos Space Marine crews Astartes with a Lord's +1 (max 10). Match.
- **Chaos special torpedoes:** +50, D3 seeking/melta/vortex, capital ships only. Matches.
- **Space Hulk critical table** (XR 18, used by the Ork Space Hulk; the game has no Chaos Space Hulk): the 1-2 and
  5-6 results matched. **Fixed:** result 3-4 cut the hulk's biggest weapon wherever it faced; the rule limits
  gunnery and torpedoes to those facing the attacker (any launch bay may be chosen).

## XR units with no class in the game

A name search finds no game class for these 22 XR units (some may exist under another name; check before adding):
Chaos Space Hulk; Proteus hive ship; Kroot Warsphere; Stronghold, Bastion and Citadel commerce vessels; Courier
Transport; Ghost Dragon and Ghost Wraith ghostships; Fra'al Battlecruiser and Raider; Stryxis Caravan; Pthuxutl War
Cruiser; Nekulli Whip; Minefield, Fire Ship, Fast Clipper, Armed Freighter (support assets); Deathseed minefield and
mine; Spore Field; the generic Tyranid Bio-Cruiser (built as its four strains, which match XR at 130/110/130/100).
Also hand-checked this pass: Dominus Astra (an Emperor at 365) and the Zzapp Onslaught (FP2 gunz plus a 5+ zzapp gun).
