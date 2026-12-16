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

## XR units with no class in the game (corrected 15 Dec)

The first list of 22 was wrong: its name match missed classes Savi already had (Fast Clipper, Armed Freighter,
Stronghold/Bastion/Citadel commerce vessels, Kroot Warsphere, Fire Ship) and things modelled as upgrades or terrain
(Ghost Dragon/Wraith ghostships, the Notable Xenos cutters, minefields, Deathseed mines, spore fields). Since added:
Chaos Space Hulk (Claude, `chulk96`), Proteus (Savi, `proteus506`). Still missing: the Wolf-Pack Pirate Fleet list
with the Fra'al Battlecruiser and Stryxis Caravan, the Courier Transport, and the Planet Killer as a purchase in the
13th Black Crusade list. All four are task F in SAVI-TASKS.md.

### Upgrade cross-reference · 15 December
`upgrade-index.json` maps UI identifiers to XR names, book:line and printed page where stated. Rebuild with `python audit/alias526.py <rules directory>`. This pass links 139 of 139 currently unmatched UI strings, not price or eligibility certification. Printed page gaps remain; the earlier 120 was before new equipment.

## Shorthand concordance (generated from XR)

Ranges are section locators, not claimed individual pages. Source = chapter:lines.

ID | Rule | Source | Printed locator | Precision
---|---|---|---|---
acid | Charybdis thorax | 13:208 | Xenos 111 | page
acid2x | Port and Starboard | 13:210,234 | Xenos 111–113 | section or multiple
acid3x | Port and Starboard | 13:210 | Xenos 111 | page
acidS | Bio-Cruiser thorax | 13:232 | Xenos 112–113 | section or multiple
ad467 | Carnivore | 13:226 | Xenos 112–113 | section or multiple
alpha456 | Charybdis synapse | 13:278 | Xenos 118 | page
arm62 | Merchant · Dal’yth / advanced armour | 12:45 | Xenos 77–101 | section or multiple
array83 | Cobra sensors | 01:66 | Imperium 63–88 | section or multiple
at467 | Carnivore | 13:226 | Xenos 112–113 | section or multiple
attach411Hereticus0 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
attach411Hereticus1 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
attach411Malleus0 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
attach411Malleus1 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
attach411Xenos0 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
attach411Xenos1 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
axe73 | Blood Axes | 11:109 | Xenos 56 | page
bare468 | Minor Synapse Node | 13:238 | Xenos 112–113 | section or multiple
bomb413 | Inquisitorial Cruiser special refits | 04:46 | Imperium 102–107 | section or multiple
borKan | Explorer Bor’kan Configuration | 12:43 | Xenos 77–101 | section or multiple
cad393 | Cadia Veteran Captains | 01:191 | Imperium 91 | page
cadRoll393 | Cadia Veteran Captains | 01:191 | Imperium 91 | page
capRoll409 | Elite Captains | 04:98 | Imperium 108 | page
carrier5 | Charybdis package | 13:206–214 | Xenos 111 | page
cclaw57 | Bio-Cruiser prow | 13:230 | Xenos 112–113 | section or multiple
cduct57 | Bio-Cruiser prow | 13:230 | Xenos 112–113 | section or multiple
champR263 | Aspiring Champion | 07:230 | Imperium 54–61 | section or multiple
claw57 | Charybdis prow | 13:206 | Xenos 111 | page
close396 | Exorcist refit | 01:22 | Imperium 63–88 | section or multiple
cryp70 | Crypteks | 10:193 | Xenos 51 | page
crypRoll70 | Crypteks | 10:193 | Xenos 51 | page
ctube57 | Bio-Cruiser thorax | 13:232 | Xenos 112–113 | section or multiple
cutters421 | Gun-Cutters | 04:11 | Imperium 99–101 | section or multiple
dal62 | Merchant · Dal’yth / advanced armour | 12:45 | Xenos 77–101 | section or multiple
dauntFish | Dauntless torpedoes | 01:51 | Imperium 63–88 | section or multiple
defl62 | Emissary configurations and deflector | 12:56 | Xenos 77–101 | section or multiple
discharge | Port and Starboard | 13:210,234 | Xenos 111–113 | section or multiple
dorsal83 | Mechanicus refits | 02:88,91,97–99 | Imperium 6–16 | section or multiple
drive280 | Grand Cruiser refits | 01:22–24;07:73–75 | Imperium 63–88; 23–53 | section or multiple
dt467 | Carnivore | 13:226 | Xenos 112–113 | section or multiple
duct57 | Charybdis prow | 13:206 | Xenos 111 | page
edBio464 | Escort Drone | 13:258 | Xenos 115 | page
edDuct464 | Escort Drone | 13:258 | Xenos 115 | page
edFeed464 | Escort Drone | 13:258 | Xenos 115 | page
fang | Charybdis prow | 13:206 | Xenos 111 | page
feed57 | Feeder Tendrils · prow | 13:230 | Xenos 112–113 | section or multiple
feedC57 | Feeder Tendrils · prow | 13:230 | Xenos 112–113 | section or multiple
fish280 | Grand Cruiser refits | 01:22–24;07:73–75 | Imperium 63–88; 23–53 | section or multiple
fish413 | Inquisitorial Cruiser special refits | 04:46 | Imperium 102–107 | section or multiple
fish492 | Xenos Cutter | 05:232 | Imperium 110–129 | section or multiple
fra492 | Fra’al Raider | 05:234 | Imperium 110–129 | section or multiple
free509 | Pirate escort exemption | 05:305 | Imperium 128–129 | section or multiple
ga467 | Guardian | 13:220 | Xenos 112–113 | section or multiple
gg467 | Guardian | 13:220 | Xenos 112–113 | section or multiple
ghost53 | Ghostships | 09:232 | MMS 20 | page
gland2x | Port and Starboard | 13:210,234 | Xenos 111–113 | section or multiple
gland3x | Port and Starboard | 13:210 | Xenos 111 | page
glands | Port and Starboard | 13:210,234 | Xenos 111–113 | section or multiple
goff73 | Goffs | 11:105 | Xenos 56 | page
gp467 | Guardian | 13:220 | Xenos 112–113 | section or multiple
grab78 | Grabbin Klaws | 11:69 | Xenos 54 | page
grav62 | Emissary configurations and deflector | 12:56 | Xenos 77–101 | section or multiple
guard5 | Guardian | 13:220 | Xenos 112–113 | section or multiple
guardT5 | Guardian | 13:220 | Xenos 112–113 | section or multiple
helMine | Hellebore mine option | 09:185,322 | MMS 3–28; Xenos 33–34 | section or multiple
heroRails | Hero railguns | 12:44 | Xenos 77–101 | section or multiple
hunter430 | Shadowhunter phantom lance | 09:205 | MMS 3–28 | section or multiple
ion62 | Emissary configurations and deflector | 12:56 | Xenos 77–101 | section or multiple
karrier72 | Assault karriers | 11:206 | Xenos 73 | page
kboss | Mega Armoured Boarding Parties | 11:92 | Xenos 55 | page
keel440 | Wyrm keel pulsar | 09:194 | MMS 3–28 | section or multiple
krBio464 | Kraken | 13:244 | Xenos 114 | page
krClaw464 | Kraken | 13:244 | Xenos 114 | page
krDuct464 | Kraken | 13:244 | Xenos 114 | page
krFeed464 | Kraken | 13:244 | Xenos 114 | page
krootHP11 | Kroot Warsphere | 12:106 | Xenos 98 | page
krootHP12 | Kroot Warsphere | 12:106 | Xenos 98 | page
krootHP13 | Kroot Warsphere | 12:106 | Xenos 98 | page
krootHP14 | Kroot Warsphere | 12:106 | Xenos 98 | page
krootHP15 | Kroot Warsphere | 12:106 | Xenos 98 | page
krootHP16 | Kroot Warsphere | 12:106 | Xenos 98 | page
krootHP6 | Kroot Warsphere | 12:106 | Xenos 98 | page
krootHP7 | Kroot Warsphere | 12:106 | Xenos 98 | page
krootHP8 | Kroot Warsphere | 12:106 | Xenos 98 | page
krootHP9 | Kroot Warsphere | 12:106 | Xenos 98 | page
lance83 | Murder refit | 07:93 | Imperium 23–53 | section or multiple
link280 | Grand Cruiser refits | 01:22–24;07:73–75 | Imperium 63–88; 23–53 | section or multiple
longD | Dominator battery range | 01:42 | Imperium 63–88 | section or multiple
longT | Tyrant battery range | 01:45 | Imperium 63–88 | section or multiple
mercuryReach257 | Mercury refits | 01:32 | Imperium 63–88 | section or multiple
mercuryTorp257 | Mercury refits | 01:32 | Imperium 63–88 | section or multiple
mind457 | Scylla personal Hive Mind re-rolls | 13:279,307 | Xenos 118,120 | section or multiple
mine5 | Emissary with mine launchers | 12:56,154 | Xenos 77–101; fleet list 99–101 | section or multiple
mineSwap | Mine launchers | 01:140;02:123;03:175;04:76;05:259,285;07:232;09:322;12:154,167 | Imperium 89–93,17,149,109,126–127,54–61; Xenos 33–34,99–101 | section or multiple
moon73 | Bad Moons | 11:107 | Xenos 56 | page
moreAA | Overlord extra turrets | 01:34 | Imperium 63–88 | section or multiple
nek492 | Nekulli Whip | 05:235 | Imperium 110–129 | section or multiple
nod57 | Port and Starboard | 13:210,234 | Xenos 111–113 | section or multiple
pair457 | Scylla personal Hive Mind re-rolls | 13:279,307 | Xenos 118,120 | section or multiple
pd467 | Carnivore | 13:226 | Xenos 112–113 | section or multiple
pir516_1 | Pirate Captains | 05:297 | Imperium 128–129 | section or multiple
pir516_2 | Pirate Captains | 05:297 | Imperium 128–129 | section or multiple
pir516_3 | Pirate Captains | 05:297 | Imperium 128–129 | section or multiple
plasma2x | Port and Starboard | 13:210,234 | Xenos 111–113 | section or multiple
plasma3x | Port and Starboard | 13:210 | Xenos 111 | page
plasma83 | Mechanicus refits | 02:88,91,97–99 | Imperium 6–16 | section or multiple
pool4111 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
pool4112 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
prow85 | Despoiler refits | 07:63 | Imperium 23–53 | section or multiple
pt467 | Carnivore | 13:226 | Xenos 112–113 | section or multiple
pth492 | Pthuxutl War Cruiser | 05:233 | Imperium 110–129 | section or multiple
raven340 | Iron Thorn Pattern · Voidraven | 08:123 | Xenos 7 | page
raven341 | Fiend Ascendant Pattern · Voidraven | 08:135 | Xenos 8 | page
raven349 | Burning Scale Pattern · Voidraven | 08:147 | Xenos 9 | page
reach62 | Protector ion range | 12:55 | Xenos 77–101 | section or multiple
rtfish | Man O’ War prow torpedoes | 05:99 | Imperium 110–129 | section or multiple
screen472 | Improved defences | 02:123 | Imperium 17 | page
searle356 | Personal Flagship | 12:120 | Xenos 99–100 | section or multiple
shell498 | Kroot Warsphere | 12:106 | Xenos 98 | page
sisters415 | Ordo Hereticus Upgrades | 04:104 | Imperium 108 | page
skull73 | Deathskulls | 11:108 | Xenos 56 | page
snake73 | Snakebites | 11:110 | Xenos 56 | page
spine | Charybdis thorax | 13:208 | Xenos 111 | page
spire85 | Despoiler refits | 07:63 | Imperium 23–53 | section or multiple
spore5 | Scylla with phage mines | 13:222,234,236 | Xenos 112–113 | section or multiple
sun73 | Evil Sunz | 11:106 | Xenos 56 | page
tesla67 | Reciprocating Tesla Pylons | 10:77 | Xenos 38–51 | section or multiple
throat57 | Feeder Tendrils · thorax | 13:232 | Xenos 112–113 | section or multiple
tube446 | Hellebore torpedoes | 09:185 | MMS 3–28 | section or multiple
vdFeed464 | Vanguard Drone | 13:250 | Xenos 114 | page
vents4 | Extra Discharge Vents | 13:144 | Xenos 104–109 | section or multiple
vetRoll352 | Bakka Veteran Captains | 01:168 | Imperium 93 | page
vicTorp250 | Victory torpedoes | 01:15 | Imperium 63–88 | section or multiple
warShell | War Configuration | 10:135 | Xenos 45 | page
warp283 | Daemonships | 07:37 | Imperium 21–22 | section or multiple
warpBB283 | Daemonships | 07:37 | Imperium 21–22 | section or multiple
warpGC283 | Daemonships | 07:37 | Imperium 21–22 | section or multiple
wingDeck | Strike Cruiser launch bays | 03:77 | Imperium 135–147 | section or multiple
zzP70 | Zzapp Gunz | 11:46 | Xenos 54 | page
zzS70 | Zzapp Gunz | 11:46 | Xenos 54 | page
