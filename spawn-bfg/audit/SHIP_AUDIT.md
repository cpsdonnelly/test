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
That historical count is superseded by the generated concordance below.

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
Chaos Space Hulk (Claude, `chulk96`), Proteus (Savi, `proteus506`). The Wolf-Pack list, Fra’al Battlecruiser, Stryxis Caravan, Courier Transport and Planet Killer purchase are now present. The original missing-unit list is superseded. Rule exceptions tracked separately in SAVI-TASKS. Proteus564 places 32 attackers on an empty invasion strip from either seat; not a fortress battle or automatic terrain test.

### Upgrade cross-reference · 15 December
`upgrade-index.json` maps UI identifiers to XR names, book:line and printed page where stated. Rebuild with `python audit/alias526.py <rules directory>`. This pass links 139 of 139 currently unmatched UI strings, not price or eligibility certification. Printed page gaps remain; the earlier 120 was before new equipment.

## Shorthand concordance (generated from XR)

Source = chapter:lines (one-based). Page / pages = explicit printed citations in the Companion, not independent scans. Section = at least one unresolved range. See [prior evidence](pages565.md) and [current evidence and remaining spans](pages582.md).

ID | Rule | Source | Printed locator | Precision
---|---|---|---|---
acid | Charybdis thorax | 13:208 | Xenos 111 | page
acid2x | Port and Starboard | 13:210,234 | Xenos 111; 112–113 | section
acid3x | Port and Starboard | 13:210 | Xenos 111 | page
acidS | Bio-Cruiser thorax | 13:232 | Xenos 112–113 | section
ad467 | Carnivore · two different thorax options | 13:226,232 | Xenos 112–113 | section
alpha456 | Charybdis synapse | 13:278 | Xenos 118 | page
arm62 | Merchant · Dal’yth / advanced armour | 12:45 | Xenos 77–101 | section
array83 | Cobra sensors | 01:66 | Imperium 63–88 | section
at467 | Carnivore · two different thorax options | 13:226,232 | Xenos 112–113 | section
attach411Hereticus0 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
attach411Hereticus1 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
attach411Malleus0 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
attach411Malleus1 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
attach411Xenos0 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
attach411Xenos1 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
axe73 | Blood Axes | 11:109 | Xenos 57 | page
bare468 | Minor Synapse Node | 13:238 | Xenos 112–113 | section
bomb413 | Inquisitorial Cruiser special refits | 04:46 | Imperium 102–107 | section
borKan | Explorer Bor’kan Configuration | 12:43 | Xenos 77–101 | section
cad393 | Cadia Veteran Captains | 01:191 | Imperium 91 | page
cadRoll393 | Cadia Veteran Captains | 01:191 | Imperium 91 | page
capRoll409 | Elite Captains | 04:98 | Imperium 108 | page
carrier5 | Reinforced Carapace and Charybdis armament | 13:146,206,208,210 | Xenos 109,111 | pages
cclaw57 | Bio-Cruiser prow | 13:230 | Xenos 112–113 | section
cduct57 | Bio-Cruiser prow | 13:230 | Xenos 112–113 | section
champR263 | Aspiring Champion | 07:230 | Imperium 54–61 | section
claw57 | Charybdis prow | 13:206 | Xenos 111 | page
close396 | Exorcist refit | 01:22 | Imperium 63–88 | section
cryp70 | Crypteks | 10:193 | Xenos 51 | page
crypRoll70 | Crypteks | 10:193 | Xenos 51 | page
ctube57 | Bio-Cruiser thorax | 13:232 | Xenos 112–113 | section
cutters421 | Gun-Cutters · detachment swap and rounded half bays | 04:102 | Imperium 108 | page
dal62 | Merchant · Dal’yth / advanced armour | 12:45 | Xenos 77–101 | section
dauntFish | Dauntless torpedoes | 01:51 | Imperium 63–88 | section
defl62 | Emissary configurations and deflector | 12:56 | Xenos 77–101 | section
discharge | Port and Starboard | 13:210,234 | Xenos 111; 112–113 | section
dorsal83 | Mechanicus light cruiser dorsal lance swap | 02:97–99 | Imperium 6–16 | section
drive280 | Grand Cruiser refits | 01:22–24;07:73–75 | Imperium 63–88; 23–53 | section
dt467 | Carnivore · two different thorax options | 13:226,232 | Xenos 112–113 | section
duct57 | Charybdis prow | 13:206 | Xenos 111 | page
edBio464 | Escort Drone | 13:258 | Xenos 115 | page
edDuct464 | Escort Drone | 13:258 | Xenos 115 | page
edFeed464 | Escort Drone | 13:258 | Xenos 115 | page
fang | Charybdis prow | 13:206 | Xenos 111 | page
feed57 | Feeder Tendrils · prow | 13:230 | Xenos 112–113 | section
feedC57 | Feeder Tendrils · prow | 13:230 | Xenos 112–113 | section
fish280 | Grand Cruiser refits | 01:22–24;07:73–75 | Imperium 63–88; 23–53 | section
fish413 | Inquisitorial Cruiser special refits | 04:46 | Imperium 102–107 | section
fish492 | Xenos Cutter | 05:232 | Imperium 110–129 | section
fra492 | Fra’al Raider | 05:234 | Imperium 110–129 | section
free509 | Pirate escort exemption | 05:305 | Imperium 128–129 | section
ga467 | Guardian · flank batteries or glands | 13:220,234 | Xenos 112–113 | section
gg467 | Guardian · flank batteries or glands | 13:220,234 | Xenos 112–113 | section
ghost53 | Ghostships | 09:232 | MMS 20 | page
gland2x | Port and Starboard | 13:210,234 | Xenos 111; 112–113 | section
gland3x | Port and Starboard | 13:210 | Xenos 111 | page
glands | Port and Starboard | 13:210,234 | Xenos 111; 112–113 | section
goff73 | Goffs | 11:105 | Xenos 57 | page
gp467 | Guardian · thorax spines | 13:220,232 | Xenos 112–113 | section
grab78 | Grabbin’ Klaws | 11:69 | Xenos 55 | page
grav62 | Emissary configurations and deflector | 12:56 | Xenos 77–101 | section
guard5 | Guardian · thorax and launch glands | 13:220,232,234 | Xenos 112–113 | section
guardT5 | Guardian · thorax and launch glands | 13:220,232,234 | Xenos 112–113 | section
helMine | Hellebore mines replacing ordnance | 09:185 | MMS 3–28 | section
heroRails | Hero railguns | 12:44 | Xenos 77–101 | section
hunter430 | Shadowhunter phantom lance | 09:205 | MMS 3–28 | section
ion62 | Emissary configurations and deflector | 12:56 | Xenos 77–101 | section
karrier72 | Assault karriers | 11:206 | Xenos 73 | page
kboss | Mega Armoured Boarding Parties | 11:92 | Xenos 56 | page
keel440 | Wyrm keel pulsar | 09:194 | MMS 3–28 | section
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
lance83 | Murder refit | 07:93 | Imperium 23–53 | section
link280 | Grand Cruiser refits | 01:22–24;07:73–75 | Imperium 63–88; 23–53 | section
longD | Dominator battery range | 01:42 | Imperium 63–88 | section
longT | Tyrant battery range | 01:45 | Imperium 63–88 | section
mercuryReach257 | Mercury refits | 01:32 | Imperium 63–88 | section
mercuryTorp257 | Mercury refits | 01:32 | Imperium 63–88 | section
mind457 | Scylla personal Hive Mind re-rolls | 13:279,307 | Xenos 118,120 | pages
mine5 | Emissary with mine launchers | 12:56,154 | Xenos 77–101; fleet list 99–101 | section
mineSwap | Mine launchers · fleet grants, Bakka and Stormbird exclusions | 01:140,178;02:123;03:163,175;04:76;05:259,285;07:232,263;09:322;12:154,167 | Imperium 89–93,17,148,149,109,126,127,54–61,55–56; Xenos 33–34,99–101,101 | section
moon73 | Bad Moons | 11:107 | Xenos 57 | page
moreAA | Overlord extra turrets | 01:34 | Imperium 63–88 | section
nek492 | Nekulli Whip | 05:235 | Imperium 110–129 | section
nod57 | Optional flank sets · Charybdis / Scylla | 13:210,222 | Xenos 111; 112–113 | section
pair457 | Scylla personal Hive Mind re-rolls | 13:279,307 | Xenos 118,120 | pages
pd467 | Carnivore · two different thorax options | 13:226,232 | Xenos 112–113 | section
pir516_1 | Pirate Captains | 05:297 | Imperium 128–129 | section
pir516_2 | Pirate Captains | 05:297 | Imperium 128–129 | section
pir516_3 | Pirate Captains | 05:297 | Imperium 128–129 | section
plasma2x | Port and Starboard | 13:210,234 | Xenos 111; 112–113 | section
plasma3x | Port and Starboard | 13:210 | Xenos 111 | page
plasma83 | Mechanicus plasma-boosted gunnery | 02:88,90,91,97–99 | Imperium 6–16 | section
pool4111 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
pool4112 | Inquisitors and re-rolls | 04:94 | Imperium 108 | page
prow85 | Despoiler refits | 07:63 | Imperium 23–53 | section
pt467 | Carnivore · two different thorax options | 13:226,232 | Xenos 112–113 | section
pth492 | Pthuxutl War Cruiser | 05:233 | Imperium 110–129 | section
raven340 | Iron Thorn Pattern · Voidraven | 08:123 | Xenos 7 | page
raven341 | Fiend Ascendant Pattern · Voidraven | 08:135 | Xenos 8 | page
raven349 | Burning Scale Pattern · Voidraven | 08:147 | Xenos 9 | page
reach62 | Protector ion range | 12:55 | Xenos 77–101 | section
rtfish | Man O’ War · Brig lance / torpedo alternatives | 05:95,99 | Imperium 110–129 | section
screen472 | Improved defences | 02:123 | Imperium 17 | page
searle356 | Personal Flagship | 12:120 | Xenos 99–100 | section
shell498 | Kroot Warsphere | 12:106 | Xenos 98 | page
sisters415 | Ordo Hereticus Upgrades | 04:104 | Imperium 108 | page
skull73 | Deathskulls | 11:108 | Xenos 57 | page
snake73 | Snakebites | 11:110 | Xenos 57 | page
spine | Charybdis thorax | 13:208 | Xenos 111 | page
spire85 | Despoiler refits | 07:63 | Imperium 23–53 | section
spore5 | Scylla with phage mines | 13:222,234,236 | Xenos 112–113 | section
sun73 | Evil Sunz | 11:106 | Xenos 57 | page
tesla67 | Reciprocating Tesla Pylons · Dynasty price 15 | 10:77,192 | Xenos 51 (price); 39–41 (rule) | section
throat57 | Feeder Tendrils · thorax | 13:232 | Xenos 112–113 | section
tube446 | Hellebore torpedoes | 09:185 | MMS 3–28 | section
vdFeed464 | Vanguard Drone | 13:250 | Xenos 114 | page
vents4 | Extra Discharge Vents | 13:144 | Xenos 109 | page
vetRoll352 | Bakka Veteran Captains | 01:168 | Imperium 93 | page
vicTorp250 | Victory torpedoes | 01:15 | Imperium 63–88 | section
warShell | War Configuration | 10:135 | Xenos 45 | page
warp283 | Daemonships | 07:37 | Imperium 21–22 | section
warpBB283 | Daemonships | 07:37 | Imperium 21–22 | section
warpGC283 | Daemonships | 07:37 | Imperium 21–22 | section
wingDeck | Strike Cruiser launch bays | 03:77 | Imperium 135–147 | section
zzP70 | Zzapp Gunz | 11:46 | Xenos 55 | page
zzS70 | Zzapp Gunz | 11:46 | Xenos 55 | page
