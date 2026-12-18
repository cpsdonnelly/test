# XR faction and exception ledger
Uploaded BFG-main/bfgxr/rules, books 01–13. Source line packets, not atomic rules. Includes fleet legality, campaign and background for context. Hull rows with 32/60mm bases in companion ship register instead. Open = not behaviour-tested; key word hits are navigation suggestions only, not evidence. See findings for reviewed cases.

## 01_imperial-navy.md

### Imperial Navy (Imperium p.63-88)

**L3** Imperial Navy carriers launch Fury Fighters (ASF, 30cm) and Starhawk Bombers (BMR, 20cm); Shark assault boats (AB, 30cm) and Marauder torpedo bombers (TB, 20cm) are attack-craft options.  
Open · shark game.js:6493; carriers game.js:516, game.js:536; fighters game.js:4687, game.js:4797

**L5** **Arcs:** each bracket is one weapon mount at the listed FP or S. (L), (R) = two mounts, one per side, firing separately. (L/F/R) = one mount that can fire into any of those arcs, at one target.  
Open · listed game.js:6917; separately game.js:2980; firing game.js:1802, game.js:6123

### Battleships

**L9**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Grand Cruisers

**L20**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Battlecruisers

**L28**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Cruisers

**L39**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Light Cruisers

**L49**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Escorts

**L59**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Defences

**L70**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Imperial Navy Ship Special Rules

### Ramilies Star Fort (Imperium p.87)

**L78** An immense orbital fortress; follows normal ship rules except as below.  
Open · except game.js:2739; below game.js:2877, game.js:2911; rules game.js:5983, game.js:6937

**L80** **Leadership & orders:** rolls Leadership normally but comes with one free command re-roll, and may use Reload Ordnance, Lock On, and Brace for Impact. May buy up to three more re-rolls at +25pts each, usable only by the fort itself unless a fleet commander is aboard. A fleet commander may always be assigned to it (regardless of other requirements); then the fort's purchased re-rolls add to the commander's and the whole fleet may use them, but the fort must use the commander's Leadership even if it is lower.  
Open · normally game.js:6445; lower game.js:2241, game.js:2269; unless game.js:649, game.js:950

**L82** **Movement:** before the game the owner chooses whether it rotates (unchangeable). A rotating fort pivots exactly 45° at the start of each movement phase, always in the same direction; this cannot be altered by any order or effect and continues even if the station is destroyed, and allied ships may not dock with it. Otherwise it does not move at all.  
Open · effect game.js:2980; chooses game.js:675, game.js:2241; direction game.js:3175, game.js:3222

**L84** **Quadrants:** its weapons, hits, and defences are split into four quadrants. An attack hits the quadrant found by tracing a line from the firing ship's stem to the station's centre; ordnance hits the first quadrant its marker touches. Each quadrant has its own shields; blast markers go against the matching edge of the base and affect that quadrant plus the two adjacent, and in the end phase D6 are removed from the whole model. On a rotating fort, un-removed markers stay in place and affect whatever quadrants they touch after it turns.  
Open · matching game.js:1395, game.js:1413; whole game.js:3171, game.js:3196; firing game.js:1802, game.js:6123

**L86** **Damage:** damage and criticals affect only the quadrant hit. Quadrants are crippled individually once they are reduced to 6 Damage Points. Once a quadrant's hits are reduced to 0, any further hits do no further damage; treat that quadrant as an asteroid field from now on. Damage control is per quadrant. The fort itself is only destroyed once all four quadrants are reduced to 0 hits, at which point a single roll on the catastrophic damage table must be made. Nova cannons and Armageddon guns can only score a 'full on' D6 hits against the quadrant most under the centre hole of the marker when it hits. Hit-and-run raids affect only their target quadrant. Critical hits use the Ramilies Star Fort Critical Hits table (p.223).  
Open · catastrophic game.js:3043; individually docks.js:140; reduced game.js:6483

**L88** **The Basilica:** The basilica cannot be targeted separately by enemy attacks and is only destroyed when the rest of the station is reduced to zero hits. If the basilica would take damage (such as from its own ordnance exploding due to critical hits, etc), the opposing player distributes this damage between any remaining quadrants.  
Open · opposing game.js:4239; player game.js:7011; reduced game.js:6483

**L90** **Split orders:** quadrants may take different special orders at once; group them into squadrons and make one command check per group. Basilica weapons operate under every quadrant's orders simultaneously (so they can be Locked On, Reloading, and Braced at the same time); Brace for Impact still halves their firepower and strength.  
Open · operate game.js:597, game.js:1595; different game.js:4122, game.js:4127; firepower game.js:560, game.js:4003

**L92** **Boarding:** only a space hulk can board it. Its troop rating for that fight is the total remaining hits of all four quadrants plus the boarded quadrant's turret value; resulting hits apply only to that quadrant. In its own end phase it may instead board any enemy ship in base contact, choosing how many quadrants take part; the rest fire normally.  
Open · normally game.js:6445; apply game.js:2352, game.js:6246; boarded game.js:3032, game.js:3043

**L94** **Massing turrets:** each quadrant automatically masses turrets with its two neighbours plus any docked ships (crippled or destroyed quadrants do not contribute; the +3 cap still applies).  
Open · applies game.js:2980; automatically game.js:6078; docked game.js:7241

**L96** **Teleport attacks:** Each quadrant that is not crippled or destroyed allows the Ramilies star fort to launch one teleport hit and run attack.  
Open · attacks game.js:614, game.js:4295; teleport game.js:503, game.js:614; destroyed game.js:707, game.js:711

**L98** **Docking:** friendly ships in base contact may halt as if in a gravity well and may use Burn Retros to turn without a command check. A ship fully docked at one of the four inter-quadrant piers gains +4 damage-control dice, and every two complete turns docked without bracing may auto-reload ordnance without a check. Even while fully docked the ship is still targeted and attacked separately to the station, although it counts as being in close formation with the fort for massed turret fire.  
Open · docked game.js:7241; separately game.js:2980; formation game.js:711, game.js:2490

**L100** **Ordnance:** An Imperial Navy fleet may always count its launch limit as equal to the surviving bays on the Ramilies star fort, or in the normal manner, whichever is greater.  
Open · equal game.js:1130, game.js:4005; normal game.js:2001, game.js:2590; always game.js:560, game.js:567

**L102** **Deployment:** deployed as a high-orbit defence, following the Fleet Support orbital-satellite rules except as modified above. With your opponent's permission it may also be used as a replacement for a planet, with a high-orbit range of 30cm from the stem of its base. Its cost is always included in the fleet list (it cannot be bought separately like other planetary defences), and it may only be fielded in a fleet of at least 2000 points; in all other respects it is a normal planetary defence choice for an Imperial Navy fleet.  
Open · above game.js:6443; except game.js:2739; separately game.js:2980

**L104** **Campaign:** it can only be gained by a commander of 11+ renown via a dedicated appeal (5+ to succeed), or by surrendering control of one forge world or hive planet in exchange. It generates repair points like a pirate base and can be attacked like one, and it lets one capital ship or escort squadron withdrawn for full repairs return before the owner's next game on a 4+. If found, it may relocate: roll a D6, on a 1 it is lost in the Warp and struck from the roster, on a 2+ it relocates and must be found again before it can be attacked.  
Open · appeal game.js:1258, game.js:1579; generates musterRules.js:13, musterRules.js:14; withdrawn game.js:1580, game.js:6084

### Lord Admiral Zaccarius Rath (Imperium p.94)

**L108** An Imperial Navy Bakka Sector fleet of 1500+pts may include Lord Admiral Rath (Ld10) for 150pts, assigned to a battleship if one is present, and to the Dominus Astra specifically if it is taken.  
Open · dominus game.js:827; include game.js:3813; taken game.js:1268, game.js:2945

**L110** **Command Genius:** comes with an extra fleet-commander re-roll at no cost, for two free re-rolls in total (including the one for being an Admiral); may buy more normally.  
Open · including game.js:2733; normally game.js:6445; comes game.js:2052, game.js:2785

**L112** **Inspiring Presence:** His ship adds +1 to its roll when defending against an enemy boarding action.  
Open · defending docks.js:16; against game.js:498, game.js:1320; action game.js:1355, game.js:1356

**L114** **The Pride of Bakka:** his ship gains one Ship Refit and one Weapon Refit from the Imperial Refits table for free, both rolled randomly before each game or campaign. In a campaign, a ship refitted this way must remain his flagship unless it is destroyed.  
Open · refitted game.js:6246; remain game.js:7161; unless game.js:649, game.js:950

**L116** **The Dominus Astra:** a Rath-led fleet may include (0-1) The Dominus Astra 365, a standard Emperor class battleship in all respects (it may take normal refits in addition to Rath's), counting against the fleet's battleship allowance.  
Open · dominus game.js:827; include game.js:3813; emperor game.js:442, game.js:827

### Fleet Composition (Sector Fleet Lists)

**L120** Several sector battlefleets share the structure below; each sector then sets its own ships and ratios.  
Open · below game.js:2877, game.js:2911; share game.js:1120, game.js:5116; sector game.js:475, game.js:481

### Shared structure:

**L124** **Fleet commander:** 0-1 Admiral. You may include up to one Admiral, who may be assigned to any ship in the fleet. If the fleet is worth at least 750 points, an Admiral must be included to lead it. For all rules purposes, the term 'Admiral' refers to all three types: Vice Admiral (Ld8) 50 points, Fleet Admiral (Ld9) 75 points, Solar Admiral (Ld10) 100 points. An Admiral comes with one fleet commander re-roll for free, and may purchase up to three additional re-rolls (one 25 points, two 50 points, three 75 points).  
Open · include game.js:3813; additional game.js:1076, game.js:7156; included game.js:673, biofit.js:66

**L126** **Secondary:** 0-3 Strategic Commanders (+1 Ld, Max 9) 30 points each. Each strategic commander in the fleet may purchase a single re-roll for +15 points. This re-roll may only be used on their assigned vessel or squadron.  
Open · strategic game.js:1019; secondary game.js:1070, game.js:1130; vessel game.js:6090, game.js:6407

**L128** **Escorts:** any number in squadrons of 2-6.  
Open · squadrons game.js:714, game.js:1632; escorts game.js:534, game.js:535

**L130** **Ordnance:** Imperial Navy attack craft follow all the normal rules for their type, and any vessel with torpedo tubes is armed with ordinary torpedoes. Any capital ship armed with torpedoes may be equipped with either short burn torpedoes, guided torpedoes, or barrage bombs (choose only one) for +5 points per point of its torpedo strength. Alternatively, for +50 points, it may roll on the following table at the start of the game, gaining the appropriate torpedo type shown in addition to its regular torpedoes:  
Open · rules game.js:5983, game.js:6937; vessel game.js:6090, game.js:6407; tubes game.js:1130, game.js:1798

**L132**  ·  D3  ·  Torpedo Type  ·   
Open · torpedo game.js:31, game.js:267

**L134**  ·  1  ·  Seeking Torpedoes\*  ·   
Open · seeking game.js:886, game.js:4073

**L135**  ·  2  ·  Melta Torpedoes\*  ·   
Open · melta game.js:886, game.js:3735

**L136**  ·  3  ·  Vortex Torpedoes\*  ·   
Open · vortex game.js:886, game.js:3735

**L138** \*Usable only once per game.  
Open · no distinctive search term, inspect manually

**L140** Up to two cruisers or battlecruisers in the fleet may replace all of their launch bays with mine launchers for +5 points per bay replaced. Any capital ship in the fleet with 6+ prow armour may purchase a power ram for +5 points, which imparts an automatic hit against the target when ramming an enemy ship (in addition to any other hits scored normally). Only one nova cannon armed vessel may be included for every 500 points or part thereof in your fleet.  
Open · normally game.js:6445; replaced mineFits.js:11; thereof game.js:650

**L142** **Reserves:** from any Imperial Navy or Adeptus Mechanicus list.  
Open · adeptus game.js:498, game.js:503; reserves game.js:724, game.js:1026; imperial game.js:440, game.js:621

### Gothic Sector, Segmentum Obscurus (Imperium p.89)

**L146** The simplest list, recommended for new players.  
Open · simplest game.js:475

**L148**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L150**  ·  Battleships  ·  one per three cruisers/battlecruisers  ·  Emperor 365, Retribution 355  ·   
Open · retribution game.js:157, game.js:858; battlecruisers game.js:479, game.js:485; emperor game.js:442, game.js:827

**L151**  ·  Battlecruisers  ·  one per two cruisers  ·  Mars 260, Overlord 220  ·   
Open · battlecruisers game.js:479, game.js:485; overlord game.js:53, game.js:433

**L152**  ·  Cruisers (0-12)  ·  \-  ·  Dictator 210, Dominator 190, Gothic 180, Lunar 180, Tyrant 175, Dauntless Light Cruiser 110  ·   
Open · dominator game.js:250, game.js:433; dauntless game.js:56, game.js:433; dictator game.js:160, game.js:239

**L153**  ·  Escorts  ·  any, squadrons of 2-6  ·  Firestorm 35, Sword 35, Cobra 30  ·   
Open · squadrons game.js:714, game.js:1632; firestorm game.js:60, game.js:433; cobra game.js:275, game.js:433

### Armageddon Sector, Segmentum Solar (Imperium p.92)

**L157** Fields seconded Space Marine vessels (allies of convenience: no Chapter Tactics or Tactical Flexibility). The fleet commander may be either an Admiral (if your fleet includes at least one Imperial Navy capital ship) or a Master of the Fleet (Ld10) 50 points (if your fleet includes a Space Marine Battle Barge). Note that an Admiral cannot be assigned to a Space Marine vessel, and a Master of the Fleet must be assigned to a Battle Barge. Ordnance & Upgrades in this list apply to Imperial Navy vessels only: any Imperial Navy vessel with torpedo tubes is armed with ordinary torpedoes, and only Imperial Navy capital ships may buy the torpedo upgrades or a power ram.  
Open · apply game.js:2352, game.js:6246; tactics game.js:10, game.js:5031; vessel game.js:6090, game.js:6407

**L159**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L161**  ·  Battleships  ·  one per three cruisers/battlecruisers  ·  (0-1) Space Marine Battle Barge 425, Apocalypse 365, Emperor 365, Oberon 355  ·   
Open · battlecruisers game.js:479, game.js:485; emperor game.js:442, game.js:827; battleships game.js:563, game.js:607

**L162**  ·  Battlecruisers  ·  one per cruiser  ·  Mars 260, Armageddon 235  ·   
Open · battlecruisers game.js:479, game.js:485; armageddon game.js:481, game.js:1096

**L163**  ·  Cruisers (0-12)  ·  max 2 Endurance/Defiant combined per 500pts (or portion thereof)  ·  Dictator 210, Gothic 180, Lunar 180, Tyrant 175, (0-4) SM Strike Cruiser 145; Endeavour LC 110, Endurance LC 110, Defiant LC 110  ·   
Open · endurance game.js:170; thereof game.js:650; defiant game.js:172, game.js:857

**L164**  ·  Escorts  ·  any, squadrons of 2-6  ·  Nova 45, Gladius 40, Hunter 40, Firestorm 35, Sword 35, Falchion 35  ·   
Open · squadrons game.js:714, game.js:1632; gladius game.js:86, game.js:223; hunter game.js:88, game.js:225

### Bakka Sector, Segmentum Tempestus (Imperium p.93)

**L168** Light-cruiser-heavy, close Mechanicus ties; \*when taken from the Bakka Sector Fleet, these classes have +1 Turret added to their profile; the cost of this upgrade is already included in the list. Secondary commanders are 0-3 Veteran Captains (+1 Ld, Max 10) 30 points; each may purchase a single re-roll for +15 points, usable only on their assigned vessel or squadron. Lord Admiral Rath (Ld10) 150 is available at 1500+pts.  
Open · upgrade game.js:1389; included game.js:673, biofit.js:66; secondary game.js:1070, game.js:1130

**L170**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L172**  ·  Battleships  ·  one per 750pts (or portion thereof)  ·  Retribution 355, Victory 355, (0-1) The Vae Victis 330  ·   
Open · thereof game.js:650; retribution game.js:157, game.js:858; portion game.js:3932, game.js:3935

**L173**  ·  Battlecruisers  ·  one per three cruisers/light cruisers  ·  Dominion 260, Mercury 255, Cardinal 200  ·   
Open · cardinal game.js:856; battlecruisers game.js:479, game.js:485

**L174**  ·  Cruisers  ·  one per two light cruisers  ·  Gothic\* 185, Lunar\* 185, Tyrant\* 180  ·   
Open · tyrant game.js:50, game.js:166

**L175**  ·  Light Cruisers (0-12)  ·  (0-2) Dauntless  ·  Dauntless\* 115, Endeavour\* 115, Endurance\* 115, Siluria 100  ·   
Open · endurance game.js:170; endeavour game.js:68, game.js:168; dauntless game.js:56, game.js:433

**L176**  ·  Escorts  ·  any, squadrons of 2-6  ·  Havoc 35, Viper 35, Firestorm 35, Sword 35  ·   
Open · viper game.js:449, game.js:876; squadrons game.js:714, game.js:1632; havoc game.js:154, game.js:433

**L178** **Bakka reserves:** A Bakka Sector fleet can only take reserves from Imperial Navy fleet lists, and only at a 4:1 ratio of regular ships to matching reserves (rather than the usual 3:1 ratio). The Bakka list has no mine launcher upgrade. The Forgeworld of Bakka: due to the Bakka sector's close ties with the Mechanicus, you may substitute Mechanicus cruisers for any number of your allowed battlecruisers, treating them as a normal part of the fleet (rather than as reserves and/or allies of convenience). In addition, any Imperial Navy capital ship in the fleet may purchase Fleet Defence Turrets from the Mechanicus Gifts table (despite the usual limit against using another faction's refits).  
Open · upgrade game.js:1389; matching game.js:1395, game.js:1413; ratio game.js:3013, game.js:3014

### Bastion Sector, Segmentum Obscurus (Imperium p.90-91)

**L182** The fortress-world fleets around the Eye of Terror; wide access to grand cruisers and to older or scarcer classes.  
Open · around game.js:6297; terror game.js:98; world game.js:26, game.js:1234

**L184**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L186**  ·  Battleships  ·  one per three cruisers/battlecruisers (grand cruisers don't count)  ·  Apocalypse 365, Emperor 365, Retribution 355  ·   
Open · retribution game.js:157, game.js:858; battlecruisers game.js:479, game.js:485; emperor game.js:442, game.js:827

**L187**  ·  Battlecruisers & Grand Cruisers  ·  one per two cruisers  ·  Mars 260, Armageddon 235, Overlord 220, Exorcist GC 260, Vengeance GC 230, Avenger GC 200  ·   
Open · vengeance game.js:843; battlecruisers game.js:479, game.js:485; overlord game.js:53, game.js:433

**L188**  ·  Cruisers (0-12)  ·  max 2 Endurance/Defiant combined per 500pts (or portion thereof)  ·  Dictator 210, Gothic 180, Lunar 180, Tyrant 175, Dauntless LC 110, Endeavour LC 110, Endurance LC 110, Defiant LC 110  ·   
Open · endurance game.js:170; thereof game.js:650; defiant game.js:172, game.js:857

**L189**  ·  Escorts  ·  any, squadrons of 2-6  ·  Firestorm 35, Sword 35, Cobra 30  ·   
Open · squadrons game.js:714, game.js:1632; firestorm game.js:60, game.js:433; cobra game.js:275, game.js:433

**L191** **Battlefleet Cadia** (*Imperium p.91*): a Bastion fleet may instead be Battlefleet Cadia. *Inexperienced Crews:* every ship and squadron rolls two dice and takes the lower for Leadership. *0-5 Veteran Captains:* a special secondary commander, +1 Ld (max 10) 15pts each, may buy one re-roll +15 usable only on their own ship or squadron. You may wait until after rolling for leadership before deciding where to assign your veteran captains. Ships assigned a veteran captain must be squadroned on the tabletop. You may even assign veteran captains to escort squadrons, in which case the entire squadron receives the leadership bonus. You should still mark out one particular escort as bearing the captain, and if this vessel is destroyed the bonus is lost.  
Open · should game.js:4821; squadroned game.js:599; which game.js:7156

**L193** **Reserve Fleets of Segmentum Obscurus** (*Imperium p.91*): a Battlefleet Obscura reserve fleet uses the Bastion list, but its reserve choices may instead be Chaos vessels representing very old Imperial hulls: Repulsive 230, Executor 210, Hades 200, Carnage 180, Murder 170. These are picked in the normal manner and are not allies of convenience, but may take none of the refits in their profiles. *Strange Happenings:* any ship or squadron that rolls a double on a command check becomes unreliable for the rest of the game (it will not fight on once crippled and always attempts to disengage every turn, moving towards the closest point on the nearest table edge if it fails). If that command check is also failed, the ship may do nothing that turn but its minimum move directly ahead. Against Chaos fleets, an unreliable ship that rolls a second double must attempt to disengage as if crippled; if that second double is also a failed command check, the ship immediately defects to the Chaos player for the rest of the game, and victory points for it go to neither player.  
Open · player game.js:7011; closest game.js:3953, game.js:5954; immediately game.js:2248, game.js:4245

## 02_adeptus-mechanicus.md

### Adeptus Mechanicus (Imperium p.6-16)

### Faction Rules

**L7**  ·  D6 Roll  ·  Leadership  ·   
Open · leadership game.js:652, game.js:728

**L9**  ·  1  ·  7  ·   
Open · no distinctive search term, inspect manually

**L10**  ·  2-3  ·  8  ·   
Open · no distinctive search term, inspect manually

**L11**  ·  4-6  ·  9  ·   
Open · no distinctive search term, inspect manually

**L13** **Boarding & Hit-and-Run:** crews are mostly techpriests and hardwired servitors, so any attacker boarding or hit-and-running a Mechanicus ship may re-roll the result (second result stands, even if worse).  
Open · running game.js:935; worse game.js:3143; crews game.js:728, game.js:1141

**L15** **Sacred Technology:** when taken as reserves in another fleet, any crippled Mechanicus capital ship must try to disengage whenever possible, or, if it fails, move towards the nearest table edge (squadroned ships only when at least half the squadron is crippled). A destroyed Mechanicus vessel left as a hulk may be fired on by friendly Mechanicus ships via a target priority leadership test (not by non-Mechanicus ships).  
Open · sacred game.js:6090; squadroned game.js:599; technology game.js:1061

**L17** **Campaigns:** +1 Repair point per 10 renown (or part) the commander holds; +1 to appeals for refits but -1 to appeals for anything else (such as reinforcements or Space Marines). Note that refits earned via appeal use the normal Imperial Refits table (and not the Mechanicus Gifts table). Only your flagship may have multiple Gifts, as determined by the fleet commander's renown (see the Adeptus Mechanicus Promotion Table, p.209).  
Open · promotion expedition.js:4; appeal game.js:1258, game.js:1579; adeptus game.js:498, game.js:503

**L19** **Ships & refits:** Mechanicus capital ships and light cruisers use Fury Fighters (ASF, 30cm) and Starhawk Bombers (BMR, 20cm), same as Imperial Navy. Most Mechanicus hulls are refitted Imperial Navy patterns at different costs, stats, and turret counts than their Navy counterparts (extra anti-ordnance turrets are standard on Mechanicus capital ships). "Mechanicus Refits" on cruisers and light cruisers are ship-specific point options, distinct from the general Mechanicus Gifts (p.50) and Imperial Refits (p.218). The escort classes on this list share a profile with an Imperial Navy or Space Marine escort of the same name, but are exclusively Adeptus Mechanicus vessels and follow only the Mechanicus faction rules (p.49), not Navy or Space Marine rules.  
Open · refitted game.js:6246; specific game.js:7112; rules game.js:5983, game.js:6937

### Might of the Forge Worlds.

**L23** - *Gifts of the Omnissiah:* Mechanicus vessels roll an extra D6 when attempting to repair critical damage.  
Open · omnissiah game.js:834, game.js:5481; repair game.js:567, game.js:984; gifts game.js:1215, game.js:1228

**L25** - *Tech-Priest Enginseers:* each Mechanicus capital ship may buy one upgrade from the Mechanicus Gifts table.  
Open · upgrade game.js:1389; capital game.js:537, game.js:571; gifts game.js:1215, game.js:1228

**L27** - *Refitted Torpedoes:* on purchase, roll a D6 at game start for an extra torpedo type (in addition to any others), as below.  
Open · refitted game.js:6246; below game.js:2877, game.js:2911; others game.js:1375, game.js:3248

**L29**  ·  D6  ·  Torpedo Type  ·   
Open · torpedo game.js:31, game.js:267

**L31**  ·  1  ·  Short Burn Torpedoes  ·   
Open · no distinctive search term, inspect manually

**L32**  ·  2  ·  Barrage Bombs  ·   
Open · bombs game.js:730, game.js:4036; barrage game.js:886, game.js:895

**L33**  ·  3  ·  Guided Torpedoes  ·   
Open · guided game.js:886, game.js:895

**L34**  ·  4  ·  Seeking Torpedoes\*  ·   
Open · seeking game.js:886, game.js:4073

**L35**  ·  5  ·  Melta Torpedoes\*  ·   
Open · melta game.js:886, game.js:3735

**L36**  ·  6  ·  Vortex Torpedoes\*  ·   
Open · vortex game.js:886, game.js:3735

**L38** \*Usable only once per game.  
Open · no distinctive search term, inspect manually

**L40** **Mechanicus Gifts** (one per capital ship; the D6 column is also used by Vault of Technology to roll a random Gift):  
Open · technology game.js:1061; vault game.js:1057, game.js:1061; column game.js:3604, game.js:3851

**L42**  ·  D6  ·  Cost  ·  Gift  ·   
Open · no distinctive search term, inspect manually

**L44**  ·  1  ·  Free  ·  Emergency Energy Reserves. While crippled, reduce shields, turrets, and weapons by 25% instead of 50% (round down); Speed cannot drop below 15cm.  ·   
Open · emergency game.js:1026; below game.js:2877, game.js:2911; instead game.js:2978, game.js:6123

**L45**  ·  2  ·  5pts  ·  Fleet Defence Turrets. Reduces its Turrets value by 2 but adds +1 massed turret to all allied ships within 15cm (including itself; limit +3 as normal for massed turrets).  ·   
Open · including game.js:2733; normal game.js:2001, game.js:2590; massed game.js:4275, game.js:4281

**L46**  ·  3  ·  5pts  ·  Advanced Engines. Gains the Auxiliary Power Relays and Secondary Reactors refits (see the Imperial Refits table) for free.  ·   
Open · auxiliary game.js:1069; relays game.js:1041, game.js:1069; secondary game.js:1070, game.js:1130

**L47**  ·  4  ·  10pts  ·  Advanced Shields. Gains the Overloaded Shield Capacitors refit (see the Imperial Refits table) for free and imposes a right column-shift on all gunnery attacks made against it while it has any active shields.  ·   
Open · overloaded game.js:956; capacitors game.js:956, game.js:1048; advanced game.js:1040, game.js:1047

**L48**  ·  5  ·  10pts  ·  Advanced Weapons. Gains the Targeting Matrix refit (see the Imperial Refits table) for free and increases the firepower of its dorsal lance battery (if any) by +1.  ·   
Open · targeting game.js:1082, game.js:1130; firepower game.js:560, game.js:4003; advanced game.js:1040, game.js:1047

**L49**  ·  6  ·  Free  ·  Vault of Technology. At the start of the game, roll a D6; the ship gains the corresponding Gift from this table for free. If a 6 is rolled, you may instead choose one of the above refits to apply.  ·   
Open · above game.js:6443; technology game.js:1061; apply game.js:2352, game.js:6246

**L51** **The Quest for Knowledge:** In addition to any sub-plots rolled normally, an Adeptus Mechanicus Explorator Fleet must take a random Quest for Knowledge sub-plot from the table below. Bracketed values are the (renown gained / lost) for meeting or failing the victory condition.  
Open · normally game.js:6445; below game.js:2877, game.js:2911; plots game.js:6066, game.js:6067

**L53**  ·  D6  ·  Sub-plot  ·  Effect & victory condition  ·   
Open · effect game.js:2980

**L55**  ·  1  ·  Extended Duty  ·  Roll a D6 for each Mechanicus capital ship in your fleet. On a result of 1, the ship suffers D3 damage at the start of the game (ignoring shields, bracing, and so forth). On a result of 2, the ship suffers a -1 Ld penalty while attempting Lock On and Reload Ordnance special orders during the game. VC: you must destroy or cripple more ships in the enemy fleet than are crippled or destroyed in yours. (+1/0)  ·   
Open · ignoring game.js:1320; extended game.js:6062, game.js:6090; suffers game.js:1094, game.js:3117

**L56**  ·  2  ·  Xenos Logic Engine  ·  Roll a D6 for each Mechanicus capital ship in your fleet: on a 1, 2, or 3, roll once on the Critical Damage table and apply the result to the ship at the start of the game. VC: none; the sub-plot succeeds if you win the battle and fails if you lose. (+2/-1)  ·   
Open · succeeds game.js:5519; apply game.js:2352, game.js:6246; logic game.js:834, game.js:1072

**L57**  ·  3  ·  Mimic Drive  ·  Add a cruiser to the fleet, keeping its identity a secret. This vessel actually has all the characteristics of a conventional transport (see Conventional Transport in the Convoy Ships table, p.87) and is worth zero victory points. VC: the decoy must be fired upon. (+1/-1)  ·   
Open · conventional game.js:256; decoy game.js:6062; secret game.js:2490, game.js:6078

**L58**  ·  4  ·  Sacred Vessel  ·  Choose one Mechanicus capital ship in your fleet to represent the sacred vessel. VC: the sacred vessel must not be crippled or destroyed. (+1/-1)  ·   
Open · sacred game.js:6090; vessel game.js:6090, game.js:6407; capital game.js:537, game.js:571

**L59**  ·  5  ·  The Prize  ·  Nominate one enemy capital ship. VC: cripple or destroy it; if it explodes or is detonated after becoming a hulk, no renown is gained or lost. (+1/-2)  ·   
Open · nominate game.js:730; cripple game.js:735, game.js:2339; detonated game.js:3469, game.js:4245

**L60**  ·  6  ·  Experimental Ship  ·  Pick one cruiser; roll once on each table below for an Improvement and a Side Effect. These modifications are in addition to any refits taken normally by a Mechanicus vessel. Re-roll any result that cannot be applied to the vessel. VC: it must not be crippled or destroyed. (+1/-1)  ·   
Open · effect game.js:2980; improvement game.js:1166; normally game.js:6445

**L62** Experimental Ship (D6 on each table):  
Open · experimental game.js:1166, game.js:1589

**L64**  ·  D6  ·  Improvement  ·  Side Effect  ·   
Open · effect game.js:2980; improvement game.js:1166

**L66**  ·  1  ·  +15cm range on all direct fire weapons  ·  All gunnery and lance firepower halved  ·   
Open · halved game.js:4004, game.js:6490; firepower game.js:560, game.js:4003; gunnery game.js:999, game.js:1084

**L67**  ·  2  ·  +1 Shield  ·  -2 starting Hit Points  ·   
Open · starting biofit.js:56; shield game.js:814, game.js:831

**L68**  ·  3  ·  Re-roll missed turret hits  ·  -2 Turrets  ·   
Open · missed game.js:2974, game.js:4872; turret game.js:493, game.js:494

**L69**  ·  4  ·  Turn rate set to 90 degrees  ·  Minimum turn distance +5cm  ·   
Open · minimum game.js:579, game.js:1027; distance game.js:2454, game.js:2456

**L70**  ·  5  ·  Friendly ships within 15cm gain +1 Ld vs enemies on special orders (max Ld10)  ·  -5cm Speed  ·   
Open · friendly game.js:732, game.js:2352; enemies game.js:1093, game.js:2352; special game.js:908, game.js:1589

**L71**  ·  6  ·  Dorsal and prow lances ignore shields on a to-hit roll of 6  ·  Dorsal and prow lances only hit on a to-hit roll of 6  ·   
Open · ignore game.js:567

**L73** **Arcs:** each bracket is one weapon mount at the listed FP or S. (L), (R) = two mounts, one per side, firing separately. (L/F/R) = one mount that can fire into any of those arcs, at one target.  
Open · listed game.js:6917; separately game.js:2980; firing game.js:1802, game.js:6123

### Battleships

**L77**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Cruisers

**L86**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Light Cruisers

**L95**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Escorts

**L103**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Fleet Composition (Explorator Fleet List)

**L115** Single fleet list (*Imperium p.17*). **Fleet commander (0-1 Archmagos):** Archmagos Explorator (Ld9) 50 pts; must ride the Ark Mechanicus if it is present, otherwise any capital ship. An Archmagos is required to lead a fleet of 1000+ points (this replaces the usual 750-point commander rule), and may buy up to two fleet commander re-rolls (one 25 points, two 50 points). If your fleet is worth at least 1000 points, you may include the Ark Mechanicus Omnissiah's Victory, counting against your allowed number of battleships. **Secondary:** 0-3 Magi Explorators (Magos Explorator Ld8) 25 pts each, each assigned to a capital ship.  
Open · include game.js:3813; archmagos game.js:498, game.js:500; omnissiah game.js:834, game.js:5481

**L117**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L119**  ·  Battleships  ·  one per three cruisers  ·  (0-1) Omnissiah's Victory 405, Mechanicus Emperor 390, Mechanicus Retribution 380, Mechanicus Oberon 380  ·   
Open · omnissiah game.js:834, game.js:5481; retribution game.js:157, game.js:858; emperor game.js:442, game.js:827

**L120**  ·  Cruisers (0-15)  ·  \-  ·  Dictator 245, Gothic 215, Lunar 215, Tyrant 215; light cruisers Endeavour 130, Endurance 130, Defiant 130  ·   
Open · endurance game.js:170; defiant game.js:172, game.js:857; endeavour game.js:68, game.js:168

**L121**  ·  Escorts  ·  any number, squadrons of 2-6  ·  Nova 45, Gladius 40, Hunter 40, Firestorm 35, Sword 35, Falchion 35, Cobra 30  ·   
Open · squadrons game.js:714, game.js:1632; gladius game.js:86, game.js:223; hunter game.js:88, game.js:225

**L123** **Upgrades:** any vessel with torpedo tubes is armed with ordinary torpedoes in addition to any refitted torpedoes it has purchased; up to two cruisers may swap all launch bays for mine launchers (+5/bay); any escort squadron may take improved defences (+1 Turret per member, +5/escort). These are all Adeptus Mechanicus escorts, so they may be squadroned together normally in any mix desired. **Reserves:** A Mechanicus Explorator Fleet may take reserves from any Imperial Navy fleet list, as well as the Space Marine Dominion Fleet list (treating Battle Barges as battleships and strike cruisers as cruisers).  
Open · normally game.js:6445; refitted game.js:6246; squadroned game.js:599

## 03_space-marines.md

### Space Marines (Imperium p.135-147)

### Faction Rules

**L7**  ·  D6 Roll  ·  Leadership  ·   
Open · leadership game.js:652, game.js:728

**L9**  ·  1-2  ·  8  ·   
Open · no distinctive search term, inspect manually

**L10**  ·  3-4  ·  9  ·   
Open · no distinctive search term, inspect manually

**L11**  ·  5-6  ·  10  ·   
Open · no distinctive search term, inspect manually

**L13** **Boarding & Hit-and-Run:** +2 crew damage bonus when boarding, +1 to their (or their ordnance's) hit-and-run attacks, and enemy hit-and-run attacks against a Space Marine ship subtract 1.  
Open · against game.js:498, game.js:1320; attacks game.js:614, game.js:4295; marine game.js:73, game.js:78

### Planetary Assaults & Exterminatus.

**L17** - *Drop Pods:* in assault/bombardment-point scenarios, all strike cruisers and battle barges count as transport capacity 1 for scoring.  
Open · scenarios game.js:2241, game.js:7064; capacity game.js:516, game.js:530; bombardment game.js:76, game.js:81

**L19** - *Virus Bombs & Cyclotronic Warheads:* a battle barge may act as an Exterminator without removing prow armaments and succeeds at Exterminatus on a 3+ rather than 4+.  
Open · succeeds game.js:5519; exterminator game.js:730, game.js:5653; exterminatus game.js:730, game.js:1576

### Weapons.

**L23** - *Bombardment Cannons:* fire as macrobatteries but always hit on 4+ regardless of Armour (even vs ordnance), and any critical from them succeeds on 4+ instead of 6.  
Open · succeeds game.js:5519; instead game.js:2978, game.js:6123; always game.js:560, game.js:567

**L25** - *Thunderhawks:* multi-role (fighter/bomber/assault boat), 4+ resilient save (speed 20cm), keeping the +1 hit-and-run bonus as assault boats.  
Open · resilient game.js:4512, game.js:4775; bomber game.js:1006, game.js:4512; thunderhawks game.js:1232, game.js:2101

**L27** **Chapter Tactics** (the Master of the Fleet may take one, affecting all relevant ships): Dark Age Plasma Batteries, Lightning Thrusters, Pack Hunter Protocols, Promethean Unguents, Siege Cannons, Wings of Fury, Shadow Engines, Tactical Reserves, and Heed the Machine Spirit. A fleet with no chosen tactic instead gets **Tactical Flexibility** (-10 pts on Strike Cruiser Variant refits, min 0). This includes the cost of specialist torpedoes, but not secondary shields. Only Space Marine fleets may use Chapter tactics.  
Open · tactic game.js:6280; variant game.js:1620; secondary game.js:1070, game.js:1130

**L29** *Dark Age Plasma Batteries:* All capital ships have their Speed reduced to 20cm (unless already slower), but as long as they do not move more than 10cm, their macrobatteries have 45cm range and do not suffer a right column-shift for firing at targets more than 30cm away.  
Open · reduced game.js:6483; slower game.js:2809; suffer game.js:6123

**L31** *Lightning Thrusters:* Vanguard cruisers may still conduct teleport attacks and either fire macrobatteries at full effectiveness or turn up to 45° while on All Ahead Full special orders. In addition, you may count up to 4 vanguard cruisers against your fleet's maximum number of strike cruisers (rather than the normal limit).  
Open · either game.js:2113, game.js:3117; normal game.js:2001, game.js:2590; against game.js:498, game.js:1320

**L33** *Pack Hunter Protocols:* Escorts and vanguard cruisers add +1 to their troop rating while fighting a combined boarding action against a larger ship if they combine their efforts only with other members of their own squadron. This bonus applies per member, so three members boarding the same target would add a total of +3 to their combined troop rating.  
Open · applies game.js:2980; fighting game.js:3024, game.js:7323; members game.js:5170, game.js:5171

**L35** *Siege Cannons:* Whenever a battle barge or strike cruiser fires its macrobatteries and bombardment cannons together, add both weapons' firepower together and look up the corresponding number of to-hit rolls on the gunnery table. Any of these in excess of the bombardment cannons' firepower are first made by the macrobatteries, and the rest are then made by the bombardment cannons. However, when a ship with bombardment cannons fires its macrobatteries on their own, they suffer an extra right column-shift.  
Open · suffer game.js:6123; these game.js:6494, tauEmpire.js:20; firepower game.js:560, game.js:4003

**L37** *Wings of Fury:* Your Thunderhawks have 30cm speed and may re-roll the results of their hit-and-run raids. The second result stands, even if it is worse.  
Open · worse game.js:3143; thunderhawks game.js:1232, game.js:2101; results game.js:5129, game.js:5160

**L39** *Shadow Engines:* Escort squadrons automatically pass leadership tests to navigate asteroid fields and cannot be targeted by lances or gunnery weapons beyond 30cm if they are not the closest target (regardless of target priority). This tactic has no effect against Tyranids or Necrons.  
Open · automatically game.js:6078; beyond docks.js:86; effect game.js:2980

**L41** *Tactical Reserves:* Battle barges only reduce the effectiveness of their gunnery weapons by 25% (rounding up) instead of 50% while on All Ahead Full or Burn Retros special orders and are only slowed by blast markers if they are in contact with two or more markers simultaneously.  
Open · instead game.js:2978, game.js:6123; slowed game.js:3416, game.js:3420; gunnery game.js:999, game.js:1084

**L43** *Promethean Unguents:* Your barrage bombs always hit on a roll of 4+ but do not inflict damage. Instead, for each hit, place a blast marker in contact with the target's base (fanning out from where the salvo made contact, just like shield impacts). If at least one hit is scored, the target's Turrets value is also halved (rounding up) for the next ordnance attack resolved against it in the same turn. In addition, your Thunderhawks may move through blast markers without requiring a roll.  
Open · halved game.js:4004, game.js:6490; resolved game.js:3094, game.js:4735; thunderhawks game.js:1232, game.js:2101

**L45** *Heed the Machine Spirit:* After making saving throws, a braced capital ship may take a leadership test counting as Leadership 7 (ignoring all modifiers). If the test is passed, one failed saving throw is treated as successful instead. A ship may only use this ability once per attacker per turn.  
Open · ignoring game.js:1320; throw game.js:1178; passed game.js:3127, game.js:3149

**L47** **Teleport Assault:** Space Marines may teleport-attack targets with more remaining hits than the attacker. All other restrictions still apply normally. *Honour Guards* (one per ship) double teleport range: a Veteran honour guard rolls 2D6 choosing one result; a Terminator honour guard rolls 3D6 choosing two.  
Open · normally game.js:6445; apply game.js:2352, game.js:6246; remaining game.js:2667, game.js:4681

**L49** Space Marine attack craft are Thunderhawks (MR, 20cm; multi-role fighter/bomber/assault boat, 4+ resilient save: see Thunderhawks in the faction rules, p.56) and Shark Assault Boats (AB, 30cm). "Standard or Boarding" torpedoes means the ship may fire either type as normal. Several escort classes (Firestorm, Sword, Falchion, Cobra "Rapid Strike Vessels") are reprints of the identical Imperial Navy profile and gain no Space Marine special rules; the Nova, Gladius, and Hunter classes are shared with the Mechanicus and Grey Knights sub-lists (same profile everywhere).  
Open · shark game.js:6493; rapid game.js:1781, game.js:1800; resilient game.js:4512, game.js:4775

**L51** **Arcs:** each bracket is one weapon mount at the listed FP or S. (L), (R) = two mounts, one per side, firing separately. (L/F/R) = one mount that can fire into any of those arcs, at one target.  
Open · listed game.js:6917; separately game.js:2980; firing game.js:1802, game.js:6123

### Venerable Battle Barges

**L55** These six profiles share names and stats with Imperial Navy or Chaos battleships, but are considered Space Marine vessels in all respects: they follow only the Space Marine faction rules (p.56) and do not use any Imperial Navy or Chaos special rules or refits from their namesakes. All are Ponderous (no Come to New Heading). Because they represent revered relic vessels, each is worth 50% of its cost in victory points if crippled, or 125% if destroyed (instead of the normal VP rules). A fleet may instead design its own venerable battle barge from an Imperial Navy or Chaos profile; see Space Marine Ship Special Rules.  
Open · venerable game.js:696; rules game.js:5983, game.js:6937; these game.js:6494, tauEmpire.js:20

**L57**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Battle Barges

**L68**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Cruisers

**L75**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Escorts

**L82**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Defences

**L94**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Space Marine Ship Special Rules

### Designing a Venerable Battle Barge (Imperium p.136)

**L102** With the opponent's permission, a venerable battle barge may be custom-designed instead of using one of the six listed profiles. Guidelines: Pick a non-unique Imperial Navy or Chaos battleship that does not already have a battle barge profile. If representing a post-Heresy ship, set Armour to 6+ and add +100pts. If its Speed is under 20cm, set it to 20cm and add +10pts. Adjust weapons: it cannot have both lances and a nova cannon; lance firepower in one arc should not exceed 3-4; launch bays should have their strength halved and only launch Thunderhawks; bombardment cannon conversions use a 1:2 ratio for lances and 5:3 for macrobatteries; prow weapons can become a Thunderhawk launch bay (two bays if replacing a nova cannon); otherwise replace one dorsal weapon with a single bombardment cannon (30cm FP8 L/F/R). Try to keep at least 50% of the original armament. Keep or discard special rules as agreed with the opponent. Same VP rule as the standard profiles (50%/125%).  
Open · conversions game.js:617; listed game.js:6917; replacing mineFits.js:41

### Designing a Venerable Strike Cruiser (Imperium p.137)

**L106** May be any grand cruiser, battlecruiser, or heavy cruiser from an Imperial Navy or Chaos list, at normal cost +25pts for its Space Marine crew. Considered a Space Marine vessel in all respects (follows only Space Marine faction rules); may not use its own profile's refits (its own special rules still apply), and instead uses:  
Open · apply game.js:2352, game.js:6246; rules game.js:5983, game.js:6937; vessel game.js:6090, game.js:6407

**L108** **Launch Bays and Thunderhawks:** must replace all attack craft with Thunderhawks, launch bay strength halved (round up); cannot launch any other craft type.  
Open · halved game.js:4004, game.js:6490; thunderhawks game.js:1232, game.js:2101; cannot game.js:534, game.js:1111

**L110** **Strike Cruiser Prow:** Any venerable strike cruiser may have a strike cruiser prow, providing it with a 6+ Prow Armour and prow torpedoes (Speed: 30cm, Strength 6, Front), replacing any existing prow armament. Free if the ship already has 6+ Prow Armour; otherwise +25pts.  
Open · replacing mineFits.js:41; venerable game.js:696; armament game.js:2962, game.js:3731

**L112** **Torpedoes:** short-burn torpedoes +5pts, or barrage bombs +10pts; otherwise gains boarding torpedoes free.  
Open · bombs game.js:730, game.js:4036; barrage game.js:886, game.js:895

**L114** **Nova Cannon:** a ship with a nova cannon must take the Strike Cruiser Prow to replace it, but gets a 10pt cost reduction.  
Open · replace game.js:883, game.js:1065

**L116** - Same VP rule as venerable battle barges (50%/125%).  
Open · venerable game.js:696

### Fortress-Monastery (Imperium p.145-147)

**L120** Deployed as a high-orbit defence; follows the Fleet Support orbital-satellite rules except as modified here.  
Open · except game.js:2739; rules game.js:5983, game.js:6937; deployed game.js:711, game.js:1580

**L122** **Leadership & orders:** fixed Ld 10. May use Reload Ordnance, Lock On, and Brace for Impact. May purchase up to 3 re-rolls at +25pts each, usable only by the fortress-monastery itself, unless the Master of the Fleet is aboard (then they add to his re-rolls and the whole fleet may use them). The Master of the Fleet may always be assigned here regardless of other requirements.  
Open · unless game.js:649, game.js:950; whole game.js:3171, game.js:3196; leadership game.js:652, game.js:728

**L124** **Movement:** before the game, the owning player chooses whether it rotates. A rotating fort pivots exactly 45° at the start of each movement phase, always the same direction (chosen on the first rotation); this cannot be altered by special orders and continues even if the station is destroyed. Allied ships cannot dock with a rotating fort. Otherwise it does not move at all.  
Open · player game.js:7011; chooses game.js:675, game.js:2241; direction game.js:3175, game.js:3222

**L126** **Quadrants:** weapons, hits, and defences are split into four quadrants (front/back/left/right of the station). Attacks and ordnance hit the quadrant found by tracing a line from the firing ship's stem to the station's centre (or the first quadrant an ordnance marker touches). Each quadrant has its own shields; blast markers go against the matching edge of the base and affect the quadrant taking fire plus the two adjacent quadrants (unremoved markers stay in place through a rotation). In the end phase, D6 blast markers are removed from the whole model, not from each quadrant. Each quadrant automatically counts as massing turrets with its two neighbours, plus any docked ships (subject to the normal +3 cap); crippled/destroyed quadrants don't contribute. Nova cannons and Armageddon guns can only score a 'full on' D6 hits against the quadrant most under the centre hole of the marker when it hits.  
Open · automatically game.js:6078; docked game.js:7241; matching game.js:1395, game.js:1413

**L128** **Damage:** All damage and criticals only affect the quadrant that they are inflicted against unless specifically noted otherwise. A quadrant is crippled individually at 6 Damage Points remaining; once a quadrant's hits are reduced to 0, any further hits do no further damage, and that quadrant is treated as an asteroid field from then on. Damage control is rolled per quadrant. The whole fort is destroyed only when all four quadrants reach 0 hits, triggering one Catastrophic Damage roll (see the Fortress-Monastery Catastrophic Damage table, p.223). Critical hits use the Fortress-Monastery Critical Hits table (p.223) instead of the normal table. Hit-and-run raids are resolved only against the quadrant they are directed at and will not affect other quadrants.  
Open · catastrophic game.js:3043; individually docks.js:140; reduced game.js:6483

**L130** **The Basilica:** the central weapons (Macrobatteries, Torps) cannot be targeted separately and are destroyed only when the whole station is; damage that would hit the Basilica (such as its own ordnance detonating from a critical) is instead distributed by the opposing player among the remaining quadrants. Basilica weapons act under every quadrant's special orders simultaneously (so they can be Locked On, Reloading, and Braced all at once); Brace for Impact still halves their firepower and strength as normal.  
Open · central game.js:2290; opposing game.js:4239; player game.js:7011

**L132** **Split orders:** the owning player may group quadrants into "squadrons" and issue different special orders to each group, making one command check per group.  
Open · player game.js:7011; different game.js:4122, game.js:4127; squadrons game.js:714, game.js:1632

**L134** **Boarding:** cannot be boarded by ships, only by a space hulk. Its troop rating for that fight equals the total remaining hits of all four quadrants plus the turret value of the quadrant being boarded; resulting hits apply only to that quadrant. In its own end phase, the fort may instead board any enemy ship in base contact, choosing how many quadrants participate; quadrants not participating may still fire normally.  
Open · normally game.js:6445; apply game.js:2352, game.js:6246; boarded game.js:3032, game.js:3043

**L136** **Teleport attacks:** Each quadrant that is not crippled or destroyed allows the fortress-monastery to launch one teleport hit and run attack. The fort automatically counts as having a Terminator honour guard (First Company garrison) for no extra cost, and so cannot also benefit from any other honour guard purchased for an embarked commander.  
Open · automatically game.js:6078; cannot game.js:534, game.js:1111; honour game.js:858, game.js:1232

**L138** **Docking:** friendly ships in base contact may halt as if in a gravity well, and may use Burn Retros to turn without a command check. A ship docked at one of the four inter-quadrant piers gains +4 dice for damage control, and every two complete turns fully docked without bracing may auto-reload ordnance without a command check. Even while fully docked the ship is still targeted and attacked separately to the station, although it counts as being in close formation with the fort for massed turret fire.  
Open · docked game.js:7241; separately game.js:2980; formation game.js:711, game.js:2490

**L140** **Ordnance limits:** the fleet's launch limit may count as the fortress-monastery's surviving bays, or be calculated normally, whichever is greater.  
Open · normally game.js:6445; limits game.js:705, game.js:713

**L142** **Campaign acquisition:** in a campaign, only a commander of 11+ renown can gain one, either by a dedicated appeal (5+ to succeed) or by surrendering control of one forge world or hive planet in exchange.  
Open · appeal game.js:1258, game.js:1579; either game.js:2113, game.js:3117; world game.js:26, game.js:1234

**L144** **Campaign function:** it generates repair points like a pirate base and can be attacked like one, and it lets one capital ship or escort squadron withdrawn for full repairs return before the owning player's next game on a 4+. If found, it may be relocated: roll a D6, on a 1 it is lost in the Warp and struck from the roster, on a 2+ it relocates and must be found again before it can be attacked.  
Open · player game.js:7011; generates musterRules.js:13, musterRules.js:14; withdrawn game.js:1580, game.js:6084

### Fleet Composition (Crusade & Dominion Fleet Lists)

**L148** Two fleet lists share the commander below. The Crusade list is a pure, insular Space Marine force; the Dominion list draws on Imperial Navy reserves.  
Open · below game.js:2877, game.js:2911; force game.js:626, game.js:834; share game.js:1120, game.js:5116

**L150** **Fleet commander (0-1 Master of the Fleet, Ld10) 50 pts (required at 750+ pts):** if the fleet includes any battle barges, he must be assigned to one (specifically the Chapter flagship, if it is present); otherwise he may be assigned to any capital ship (any Space Marine capital ship in a Dominion fleet). May employ a Chapter tactic +15, buy up to three re-rolls (25/50/75), and embark a Terminator honour guard +25.  
Open · tactic game.js:6280; honour game.js:858, game.js:1232; assigned game.js:4081, game.js:4082

### Crusade Fleet List (Imperium p.148)

**L154** Aggressive, insular Chapters such as the Black Templars; attack rating 3.  
Open · rating game.js:521, game.js:538; black game.js:212, game.js:449

**L156**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L158**  ·  Battle barges  ·  one per 1000pts (Chapter flagship needs 1000+pts)  ·  (0-1) Chapter Flagship: Venerable Battle Barge (varies), Ultima Battle Barge 450, Space Marine Battle Barge 425; (0-2) Command Ships: Space Marine Battle Barge 425  ·   
Open · venerable game.js:696; barge game.js:73, game.js:215; marine game.js:73, game.js:78

**L159**  ·  Strike Cruisers (0-10)  ·  If the fleet is worth at least 1000 points, it may include up to one venerable strike cruiser for every three standard strike cruisers (including any strike cruiser variants), to a maximum of two.  ·  (0-2) Venerable Strike Cruiser (varies), Space Marine Strike Cruiser 145  ·   
Open · include game.js:3813; including game.js:2733; venerable game.js:696

**L160**  ·  Vanguard Cruisers (0-6)  ·  \-  ·  Space Marine Vanguard Cruiser 130  ·   
Open · marine game.js:73, game.js:78; vanguard game.js:82, game.js:425

**L161**  ·  Escorts  ·  any, squadrons of 2-6  ·  Nova 45, Gladius 40, Hunter 40  ·   
Open · squadrons game.js:714, game.js:1632; gladius game.js:86, game.js:223; hunter game.js:88, game.js:225

**L163** **Reserves:** A Space Marine Crusade Fleet cannot normally take any reserves, and cannot be joined by any fleet detachments except an Inquisitorial Fleet Detachment (in which case it uses that list's reserve options). Upgrades: any Space Marine capital ships in the fleet may embark a veteran honour guard for +10 points each. Up to two cruisers in the fleet may replace all of their launch bays with mine launchers for +5 points per bay replaced.  
Open · detachment game.js:675; except game.js:2739; normally game.js:6445

### Dominion Fleet List (Imperium p.149)

**L167** Chapters with close local ties; attack rating 3, dropping to 2 if it takes any allies of convenience. **Secondary commanders:** any Imperial Navy reserve capital ship may embark a Space Marine Captain 25pts; vessels that do so use the Space Marine leadership table instead of the standard table, and are no longer subject to the rules for allies of convenience; in all other respects they remain Imperial Navy ships. Any Space Marine capital ships (or capital ships led by a Space Marine Captain) may embark a veteran honour guard for +10 points each. Rapid strike vessels are not allies of convenience, even though they are Imperial Navy ships. When mixing them with Space Marine escorts, the squadron uses the Space Marine leadership table but will suffer -1Ld if all of its Space Marine members are destroyed.  
Open · remain game.js:7161; suffer game.js:6123; rapid game.js:1781, game.js:1800

**L169**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L171**  ·  Battle barges  ·  one per 1000pts (Chapter flagship needs 1000+pts)  ·  (0-1) Chapter Flagship: Venerable Battle Barge (varies), Ultima Battle Barge 450, Space Marine Battle Barge 425; (0-2) Command Ships: Space Marine Battle Barge 425  ·   
Open · venerable game.js:696; barge game.js:73, game.js:215; marine game.js:73, game.js:78

**L172**  ·  Strike Cruisers (0-10)  ·  If the fleet is worth at least 1000 points, it may include up to one venerable strike cruiser for every three standard strike cruisers (including any strike cruiser variants), to a maximum of two.  ·  (0-2) Venerable Strike Cruiser (varies), Space Marine Strike Cruiser 145  ·   
Open · include game.js:3813; including game.js:2733; venerable game.js:696

**L173**  ·  Escorts  ·  any, squadrons of 2-6  ·  Nova 45, Gladius 40, Hunter 40, Firestorm\* 35, Sword\* 35, Falchion\* 35, Cobra\* 30 (\*rapid strike vessels)  ·   
Open · rapid game.js:1781, game.js:1800; squadrons game.js:714, game.js:1632; gladius game.js:86, game.js:223

**L175** **Upgrades:** Up to two cruisers in the fleet may replace all of their launch bays with mine launchers for +5 points per bay replaced. **Reserves:** a Space Marine Dominion Fleet may take vessels from any Imperial Navy fleet list as reserves, according to the following rules (this is the only way it may take Imperial Navy reserves, even if joined by a fleet detachment with different reserve options): one battleship or grand cruiser for every three strike cruisers, counting against the fleet's battle barge limit; one battlecruiser, standard cruiser, or light cruiser for every two strike cruisers, counting against the fleet's strike cruiser limit; no more than one Nova Cannon armed ship for every 1000 points (or portion thereof) in the fleet. These rules replace the normal ratio-based reserve limits when taking Imperial Navy reserves. A Dominion Fleet may also take reserves normally from any Adeptus Mechanicus fleet list, counting battleships against the fleet's battle barge limit and cruisers (of any type) against the fleet's strike cruiser limit, in addition to the usual 3:1 limit on reserves. These vessels are always allies of convenience.  
Open · detachment game.js:675; normally game.js:6445; replaced mineFits.js:11

## 04_inquisition-grey-knights.md

### Inquisition & Grey Knights (Imperium p.102-107)

### Faction Rules

**L7** **The Ordos Majoris:** the fleet's Inquisitor belongs to one Ordo (Hereticus, Xenos, or Malleus); a ship may not mix upgrades or rules from different Ordos (the embarked Inquisitor's Ordo takes precedence, otherwise the highest-Ld Inquisitor's).  
Open · belongs game.js:605; rules game.js:5983, game.js:6937; different game.js:4122, game.js:4127

**L9** **Inquisitorial Retinues:** a ship embarking a retinue may force an attacker to re-roll a boarding action or hit-and-run raid against it (second result stands; cancels out against an attacker who can also re-roll).  
Open · cancels game.js:957; retinues game.js:552; force game.js:626, game.js:834

**L11** **Gun-Cutters:** multi-role attack craft (fighter + assault boat), 4+ resilient save (speed 20cm); ships refitted for them halve launch bay strength (round up) and cannot launch other attack craft.  
Open · refitted game.js:6246; resilient game.js:4512, game.js:4775; fighter game.js:1006, game.js:4512

### Ordo upgrades.

**L15** - *Hereticus:* **Battle Sister Detachment:** a ship with a battle sister detachment benefits from a +1 crew damage bonus (increased to +2 if Celestian bodyguards are also aboard). **Celestian Bodyguards:** a ship embarking Celestian bodyguards may re-roll the results of its teleport attacks. If combined with a battle sister detachment, instead roll 2D6 and choose one result to apply when conducting a teleport attack. Celestians cannot be combined with any type of Space Marine honour guard and do not benefit from any of the bonuses afforded to Space Marine hit-and-run attacks, even when aboard a Space Marine ship. **Inferno Torpedoes:** inferno torpedoes count as melta torpedoes, but may be fired any number of times per game. However, a critical hit to the location of the ship's torpedo launcher inflicts an extra D6 Fire critical hits instead of only D3.  
Open · celestians game.js:672; detachment game.js:675; apply game.js:2352, game.js:6246

**L17** - *Xenos:* **Hellfire Sentry Guns:** a ship equipped with hellfire sentry guns adds +2D3 to its troop rating when fighting as the defender in a boarding action. **Deathwatch Kill-Team:** This upgrade counts as an honour guard. When a ship carrying a Deathwatch kill-team conducts a teleport attack, roll 2D6 and choose one result to apply. Add +2 to the chosen result (instead of any other bonus the attack would normally have). **Deathwatch Terminators:** This upgrade counts as an honour guard. When a ship carrying Deathwatch Terminators conducts a teleport attack, roll 3D6 and choose two results to apply. Add +2 to both chosen results (instead of any other bonus the attack would normally have). A non-Space Marine ship embarking any type of Deathwatch honour guard is subject to the Teleport Assault rules (Space Marines faction rules).  
Open · deathwatch game.js:672; normally game.js:6445; terminators game.js:1234

**L19** - *Malleus:* **Grey Knight Interceptors:** This upgrade counts as an honour guard. A ship with Grey Knight Interceptors may re-roll the results of its teleport attacks. **Grey Knight Purifiers:** This upgrade counts as an honour guard. When a ship carrying Grey Knight Purifiers conducts a teleport attack, roll 2D6 and choose one result to apply. Add +2 to the chosen result (instead of any other bonus the attack would normally have). **Grey Knight Paladins:** This upgrade counts as an honour guard. When a ship carrying Grey Knight Paladins conducts a teleport attack, roll 3D6 and choose two results to apply. Add +2 to both chosen results (instead of any other bonus the attack would normally have). A non-Space Marine ship embarking any type of Grey Knight honour guard is subject to the Teleport Assault rules (Space Marines faction rules). A ship may take only one honour guard of any type.  
Open · knight game.js:672; normally game.js:6445; purifiers game.js:672

### Radical Inquisitors.

**L23** - *Hereticus:* one battleship or Inquisitorial Cruiser in the fleet may be designated as a Purgator vessel, which always counts as an Exterminator; each Fire critical it or its ordnance inflicts on an enemy causes two Fire results (extinguished separately; the bonus Fire does not itself cause further fires). Every capital ship taken alongside a Purgator vessel operates at -2 Ld unless it embarks an Inquisitor, Elite Captain, or battle sister detachment.  
Open · cause game.js:1143; detachment game.js:675; operates game.js:653

**L25** - *Xenos:* the fleet may take one of its reserves from the following list (instead of an allowed fleet list): any Demiurg capital ship, any Corsair Eldar cruiser, or any Tau cruiser. In addition, a vessel embarking an Ordo Xenos Inquisitor may purchase one upgrade from the Xenos Refits table at the normal cost (see Ships of the Xenos). A ship cannot have any duplicate Imperial or Xenos refits. No xenos vessels or xenos refits may be included if there are any Space Marines (or members of the Deathwatch) present in the fleet.  
Open · deathwatch game.js:672; duplicate game.js:5061; upgrade game.js:1389

**L27** - *Malleus:* a ship with an Ordo Malleus Inquisitor may take a Mark of Chaos (except Undivided) for +15 pts, and any capital ship may embark daemonhosts (+D3 crew damage but -2 Ld); no Grey Knights may be taken if any Marks of Chaos or daemonhosts are included. For the Marks of Chaos rules and costs, see *Marks of Chaos* in the Chaos faction rules (p.89).  
Open · except game.js:2739; included game.js:673, biofit.js:66; rules game.js:5983, game.js:6937

**L29** **Grey Knights** (Chapter 666, Chamber Militant of the Ordo Malleus): use all Space Marine faction rules, but always use the **Knights of Titan** chapter tactic for free (and never benefit from Tactical Flexibility): re-roll any boarding action involving a friendly Grey Knights ship (second result stands), and Marks of Chaos cannot modify a ship's characteristics or rolls against it while it is in base contact with a Grey Knights vessel (or is one); if this removes a ship's last damage point it becomes a drifting hulk and stays so even after contact ends.  
Open · tactic game.js:6280; rules game.js:5983, game.js:6937; stays game.js:3203, game.js:5020

**L31** The Inquisition fields two distinct sub-lists on these pages: **Inquisitorial** vessels (commandeered Imperial Navy hulls, considered Inquisition ships in all respects, not Navy ships) and **Grey Knights** vessels (Chapter 666, which follow the Grey Knights faction rules, p.65). The Grey Knights escorts are identical to the standard Space Marine Nova, Gladius, and Hunter classes (p.59). Attack craft: Thunderhawks (MR, 20cm) for Grey Knights ships; Gun-Cutters (20cm) for the Inquisitorial Cruiser (see Gun-Cutters in the faction rules, p.64).  
Open · which game.js:7156; rules game.js:5983, game.js:6937; these game.js:6494, tauEmpire.js:20

**L33** **Arcs:** each bracket is one weapon mount at the listed FP or S. (L), (R) = two mounts, one per side, firing separately. (L/F/R) = one mount that can fire into any of those arcs, at one target.  
Open · listed game.js:6917; separately game.js:2980; firing game.js:1802, game.js:6123

### Battleships

**L37**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Cruisers

**L44**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Escorts

**L51**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Fleet Composition (Banisher List & Fleet Detachment)

**L62** The Inquisition fields the standalone Ordo Malleus Banisher Fleet, or attaches an Inquisitorial Fleet Detachment to another fleet.  
Open · detachment game.js:675; malleus game.js:543, game.js:659; inquisitorial game.js:209, game.js:549

### Ordo Malleus Banisher Fleet List (Imperium p.109)

**L66** **Fleet commander: 0-1 Master Daemonhunter.** You may include up to one Master Daemonhunter, who must be assigned to a battleship or battle barge if one is present. If the fleet is worth at least 750 points, a Master Daemonhunter must be included to lead it. Grey Knights Grand Master (Ld10) 75 points; Ordo Malleus Inquisitor Lord (Ld10) 75 points. A Master Daemonhunter comes with one fleet commander re-roll for free, and may purchase up to two additional re-rolls (one re-roll 25 points, two re-rolls 50 points). In addition, a Grey Knights Grand Master is always accompanied by Grey Knight Paladins for no extra cost. Lastly, if an Ordo Malleus Inquisitor Lord's ship is armed with torpedoes, it may be equipped with vortex torpedoes for +50 points.  
Open · daemonhunter game.js:1619; include game.js:3813; knight game.js:672

**L68** **Secondary commanders: 0-3 Elite Daemonhunters.** Up to three capital ships or escort squadrons in the fleet may embark an Elite Daemonhunter. An Elite Daemonhunter comes with one re-roll for free, usable only for their assigned ship or squadron. Grey Knights Brother-Captain (Ld9) 30 points; Ordo Malleus Inquisitor (Ld9) 30 points.  
Open · brother game.js:826; daemonhunter game.js:1619; secondary game.js:1070, game.js:1130

**L70**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L72**  ·  Battleship (0-1)  ·  If the fleet is worth at least 1000 points, it may include a single battleship. An Inquisitorial battleship may only be included if the fleet is led by an Inquisitor Lord. It is chosen from among any of the non-unique battleships shown in the Imperial Navy faction list at its normal cost (counting as an Inquisition vessel in all respects). A Grey Knights battle barge may only be included if the fleet is led by a Grey Knights Grand Master.  ·  Inquisitorial Battleship (varies), Grey Knights Battle Barge 430  ·   
Open · include game.js:3813; unique game.js:563; included game.js:673, biofit.js:66

**L73**  ·  Cruisers (0-12)  ·  You cannot include more than three Inquisitorial cruisers unless the fleet includes at least one Inquisitor (of any rank). Likewise, you cannot include more than three Grey Knights strike cruisers unless the fleet includes at least one Grey Knights commander (of any rank).  ·  (0-6) Inquisitorial Cruiser 250, (0-6) Grey Knights Strike Cruiser 165  ·   
Open · include game.js:3813; unless game.js:649, game.js:950; inquisitorial game.js:209, game.js:549

**L74**  ·  Escorts  ·  The fleet can have any number of escorts, in squadrons of two to six vessels. \*When mixing both Inquisitorial and Grey Knights escorts, the squadron uses the Space Marine leadership table but will suffer -1Ld if all of its Grey Knights members are destroyed.  ·  Grey Knights Nova 45, Gladius 40, Hunter 40; Inquisitorial Firestorm\* 35, Sword\* 35, Cobra\* 30  ·   
Open · suffer game.js:6123; members game.js:5170, game.js:5171; inquisitorial game.js:209, game.js:549

**L76** **Ordnance & Upgrades:** up to two cruisers in the fleet may replace all of their launch bays with mine launchers for +5 points per bay replaced.  
Open · replaced mineFits.js:11; upgrades game.js:1234, game.js:6425; launchers game.js:614, game.js:1589

**L78** **Honour guard and retinues:** any battle barge or strike cruiser in the fleet may embark Grey Knight Interceptors for +5 points. Any capital ship embarking a Grey Knights Brother-Captain or Inquisitor Lord may carry a squad of Grey Knight Purifiers for +15 points. Remember that a ship cannot have more than one honour guard. Any Inquisitorial cruiser or vessel embarking an Inquisitor (of any rank) may have an Inquisitorial retinue for +15 points.  
Open · brother game.js:826; knight game.js:672; purifiers game.js:672

**L80** **Blessing of Chaos:** to represent the vile corruption of Chaos pervading the enemy fleet, your opponent may nominate one of their capital ships (or D3 if they are using an actual Chaos fleet) to receive a blessing of Chaos before the start of the battle. Chaos-blessed ships make an automatic teleport attack in their end phase against the nearest enemy ship within 30cm without any active shields, ignoring the usual restrictions and adding +1 to the result. (No other bonuses except the Mark of Tzeentch may be applied to this attack, but penalties from the defending ship will still apply normally.)  
Open · blessed game.js:865; defending docks.js:16; except game.js:2739

**L82** **Radical Inquisitors:** the fleet cannot include any of the options for radical Inquisitors (p.64), as purity is paramount to the fleet's mission.  
Open · include game.js:3813; mission game.js:6062, game.js:6092; cannot game.js:534, game.js:1111

**L84** **Attack Rating:** due to the Grey Knights' unique 'Psychic Communion' ability, a banisher fleet normally has an attack rating of 3. However, if more than half the fleet consists of non-Grey Knights vessels, its attack rating is reduced to 2.  
Open · normally game.js:6445; reduced game.js:6483; unique game.js:563

**L86** **Sub-Plots:** in addition to any sub-plots rolled normally, an Ordo Malleus Banisher fleet led by an Inquisitor Lord must take a randomly rolled Secret Ploys sub-plot. When playing against any Chaos fleet, you may choose to exchange any one of your sub-plots for the 'Vendetta' or 'Desperate Mission' sub-plot.  
Open · desperate game.js:6062; normally game.js:6445; ploys game.js:6078

**L88** **Reserves and Allies:** an Ordo Malleus Banisher fleet cannot be joined by any fleet detachments. Furthermore, besides the directly commandeered vessels shown in this list, the fleet cannot take any ships from or provide any ships to any other fleet list as reserves or allies.  
Open · malleus game.js:543, game.js:659; cannot game.js:534, game.js:1111; shown game.js:6338, game.js:6340

### Inquisitorial Fleet Detachment (Imperium p.108)

**L92** An Inquisitorial Fleet Detachment cannot function on its own: it must join an Imperial Navy, Adeptus Mechanicus, or Space Marine fleet as described in Fleet Detachments (section 4). Joined fleets never regard units from this detachment as allies of convenience, and any capital ship that embarks an Inquisitor or Elite Captain may purchase upgrades as if it were an Inquisition vessel. Remember that ships cannot take upgrades from more than one Ordo, however.  
Open · detachment game.js:675; vessel game.js:6090, game.js:6407; upgrades game.js:1234, game.js:6425

**L94** **Inquisitors: 1-3.** The detachment must include between one and three Inquisitors, one of whom may serve as the joined fleet's required commander. Each Inquisitor may be assigned to any capital ship, and must represent one of the three Ordos (p.64). For all rules purposes, the term 'Inquisitor' refers to both standard Inquisitors and Inquisitor Lords. Inquisitor (Ld9) 50 points; (0-1) Inquisitor Lord (Ld10) 75 points. Inquisitors may purchase up to two re-rolls, usable for any ship in the fleet (one re-roll 25 points, two re-rolls 50 points). In addition, an Inquisitor Lord's vessel may equip its torpedo tubes with vortex torpedoes for +50 points.  
Open · detachment game.js:675; equip game.js:6283; include game.js:3813

**L96** **Inquisitorial Retinue:** Any Inquisitorial cruiser or vessel embarking an Inquisitor (of any rank) may have an Inquisitorial retinue for +15 points.  
Open · vessel game.js:6090, game.js:6407; inquisitorial game.js:209, game.js:549; inquisitor game.js:543, game.js:544

**L98** **Secondary commanders:** a fleet led by an Inquisitor may have up to three Elite Captains: (0-3) Elite Captains (+1 Ld, Max 9) 30 points. Each elite captain may purchase a single re-roll for +15 points. This may only be used for their assigned vessel or squadron.  
Open · secondary game.js:1070, game.js:1130; vessel game.js:6090, game.js:6407; single game.js:1130, game.js:1419

**L100** **Inquisitorial Cruisers: 0-3.** The joined fleet may include up to one Inquisitorial cruiser for every three of its own cruisers (of any type). Additionally, these count against the fleet's battlecruiser limit in an Imperial Navy or Adeptus Mechanicus fleet. Inquisitorial Cruiser 250 points.  
Open · include game.js:3813; these game.js:6494, tauEmpire.js:20; adeptus game.js:498, game.js:503

**L102** **Ordnance and Upgrades:** every Inquisition capital ship armed with torpedo launchers is equipped with boarding torpedoes at no extra cost. Imperial Navy and Adeptus Mechanicus vessels embarking an Inquisitor may replace all their attack craft (if any) with gun-cutters for free. A ship upgraded this way reduces its launch bay strength by half (rounding up), as described in Gun-Cutters (p.64).  
Open · upgrades game.js:1234, game.js:6425; adeptus game.js:498, game.js:503; inquisitor game.js:543, game.js:544

**L104** **Ordo Hereticus Upgrades:** the following options are available to any fleet accompanied by an Ordo Hereticus Inquisitor. Any capital ship in the fleet may carry a battle sister detachment for +5 points. Inquisition vessels may also embark Celestian bodyguards for +5 points and/or equip their torpedo tubes with inferno torpedoes for +20 points.  
Open · detachment game.js:675; equip game.js:6283; hereticus game.js:659, game.js:662

**L106** **Ordo Xenos Upgrades:** the following options are available to any fleet accompanied by an Ordo Xenos Inquisitor. Any Inquisition vessel may be equipped with hellfire sentry guns for no extra cost, and/or embark a Deathwatch kill-team for +15 points. In addition, an Inquisitor Lord's ship may embark a squad of Deathwatch Terminators for +30 points.  
Open · deathwatch game.js:672; terminators game.js:1234; hellfire game.js:673, game.js:837

**L108** **Ordo Malleus Upgrades:** the following options are available to any fleet accompanied by an Ordo Malleus Inquisitor. One Inquisition vessel may embark Grey Knight Purifiers for +15 points. In addition, an Inquisitor Lord's ship may embark a squad of Grey Knight Paladins for +30 points. The joined fleet may also take the following: (0-1) Grey Knights Battle Barge 430 points; (0-3) Grey Knights Strike Cruiser 165 points. The fleet must be worth at least 1000 points to include a Grey Knights battle barge, and may only have one Grey Knights strike cruiser per 500 points in the fleet (or portion thereof). Outside of a Space Marine fleet, these vessels count as battleships and cruisers respectively. Also note that Grey Knights ships cannot take any upgrades except those from the Ordo Malleus.  
Open · except game.js:2739; include game.js:3813; knight game.js:672

**L110** **Radical Inquisitors:** an Inquisitor may be made a radical by selecting any of the options described on p.64. Note that some options may restrict a fleet's choices of ships and upgrades.  
Open · upgrades game.js:1234, game.js:6425; inquisitor game.js:543, game.js:544

**L112** **Attack Rating:** a joined fleet uses its normal attack rating.  
Open · normal game.js:2001, game.js:2590; rating game.js:521, game.js:538

**L114** **Scenarios & Sub-Plots:** the joined fleet may take Black Ships as convoy vessels in any relevant scenario, fulfilling a portion of its transport capacity requirement as described in the Black Ship profile. In addition, a fleet that includes an Inquisitor must take a random Secret Ploys sub-plot for each different Ordo represented within it.  
Open · ploys game.js:6078; plots game.js:6066, game.js:6067; scenarios game.js:2241, game.js:7064

**L116** **Reserves and Allies:** if an Inquisitor serves as the joined fleet's commander, the fleet may take ships from any Imperial Navy, Adeptus Mechanicus, or Space Marine fleet list as reserves, even if it would normally be forbidden from doing so. Note that Space Marine fleets still cannot take extra Space Marine ships as reserves, however.  
Open · normally game.js:6445; adeptus game.js:498, game.js:503; inquisitor game.js:543, game.js:544

### Ship Special Rules

### Black Ship (Imperium p.104)

**L122** Ponderous (no Come to New Heading).  
Open · heading game.js:1086, game.js:1486; ponderous game.js:49, game.js:73

**L124** **Gellar Field:** The ship is sheathed in an especially powerful Gellar Field to shield its cargo of untrained psykers from the ravages of the warp. If it suffers a Shields Collapsed critical hit, roll a D6: on a 4+ the Gellar Field is also damaged and needs repair. If the ship leaves the table or disengages without repairing it, the vessel counts as destroyed. The Gellar field may be repaired exactly like other critical damage, though this does not repair the Shields Collapsed critical hit.  
Open · collapsed game.js:6481; repairing game.js:498; suffers game.js:1094, game.js:3117

**L126** **Inquisitorial Stormtroopers:** A Black Ship always counts as embarking an Inquisitorial retinue for no extra cost.  
Open · inquisitorial game.js:209, game.js:549; always game.js:560, game.js:567; counts game.js:603, game.js:1592

**L128** **Convoy Ship:** follows the normal fleet support and convoy ship rules, but with a fixed Leadership of 9 (instead of 7) and +4D6cm Speed on All Ahead Full (instead of +3D6cm). Transport capacity 6. Cannot account for more than 50% of the fleet's total transport capacity (so the fleet normally needs at least 12 total capacity to include one).  
Open · include game.js:3813; normally game.js:6445; rules game.js:5983, game.js:6937

## 05_rogue-traders.md

### Rogue Traders (Imperium p.110-129)

### Faction Rules

**L7**  ·  Warrant Origin  ·  Fortune  ·  Special Option  ·   
Open · warrant game.js:516, game.js:538; option game.js:668, game.js:669; special game.js:908, game.js:1589

**L9**  ·  Exiled from Power  ·  1  ·  Each non-Rogue-Trader capital ship adds +1 Fortune.  ·   
Open · exiled expedition.js:4; trader game.js:195, game.js:197; rogue game.js:195, game.js:197

**L10**  ·  Imperial Trade Mandate  ·  3  ·  Convoy ship Fortune increased by 50% (round down).  ·   
Open · mandate expedition.js:4; trade game.js:7, game.js:893; fortune game.js:178, game.js:180

**L11**  ·  Recognition of Service  ·  5  ·  Men O' War may not purchase Xenos refits, but may purchase an extra Imperial refit (for a total of three refits instead of two).  ·   
Open · recognition expedition.js:4; instead game.js:2978, game.js:6123; refits game.js:1275, game.js:1336

**L12**  ·  Cloak and Dagger Scheme  ·  5  ·  Men O' War may not purchase Imperial refits, but may purchase an extra Xenos refit (for a total of three refits instead of two).  ·   
Open · cloak expedition.js:4; scheme expedition.js:4; dagger game.js:828, expedition.js:4

**L13**  ·  Ministorum Bequest  ·  7  ·  Convoy ship Fortune halved (round up).  ·   
Open · bequest expedition.js:4; ministorum expedition.js:4; halved game.js:4004, game.js:6490

**L14**  ·  Self-Promotion  ·  9  ·  Each non-Rogue-Trader capital ship costs +1 Fortune.  ·   
Open · promotion expedition.js:4; trader game.js:195, game.js:197; rogue game.js:195, game.js:197

### The Best That Money Can Buy.

**L18** - *Customised Starships:* Rogue Trader ships are represented by the highly customizable Rogue Trader Man O' War.  
Open · trader game.js:195, game.js:197; rogue game.js:195, game.js:197

**L20** - *Refitted Torpedoes (+20pts):* roll a D6 at game start for an extra torpedo type (in addition to any others):  
Open · refitted game.js:6246; others game.js:1375, game.js:3248; start game.js:1167, game.js:2430

**L22**  ·  D6  ·  Torpedo Type  ·   
Open · torpedo game.js:31, game.js:267

**L24**  ·  1  ·  Short Burn Torpedoes  ·   
Open · no distinctive search term, inspect manually

**L25**  ·  2  ·  Barrage Bombs  ·   
Open · bombs game.js:730, game.js:4036; barrage game.js:886, game.js:895

**L26**  ·  3  ·  Guided Torpedoes  ·   
Open · guided game.js:886, game.js:895

**L27**  ·  4  ·  Seeking Torpedoes\*  ·   
Open · seeking game.js:886, game.js:4073

**L28**  ·  5  ·  Melta Torpedoes\*  ·   
Open · melta game.js:886, game.js:3735

**L29**  ·  6  ·  Vortex Torpedoes\*  ·   
Open · vortex game.js:886, game.js:3735

**L31** \*Usable only once per game.  
Open · no distinctive search term, inspect manually

**L33** **Rogue Trader Convoy Ships:** follow the normal fleet-support/convoy rules; if they disengage without scoring or counting toward victory they are treated as destroyed (crippling/destroying an enemy counts as scoring); each point of their transport capacity adds +1 Fortune. This does not apply to any generic or non-Rogue Trader vessels.  
Open · destroying game.js:730; generic game.js:7111; apply game.js:2352, game.js:6246

**L35** **Business as Usual:** a fleet with any Rogue Trader convoy ships rolls on the Business as Usual table (unless other scoring or victory conditions already apply to the fleet's convoy ships, such as when playing as the defender in a Convoy scenario or as the attacker in a Planetary Assault scenario), in addition to any standard sub-plot. Bracketed values are the (renown gained / lost) for meeting or failing the victory condition.  
Open · apply game.js:2352, game.js:6246; playing game.js:6468, game.js:6805; unless game.js:649, game.js:950

**L37**  ·  D6  ·  Sub-plot  ·  Effect & victory condition  ·   
Open · effect game.js:2980

**L39**  ·  1  ·  Trooping the Colour  ·  Your sloops, caravels, and carracks are worth double the normal number of victory points if crippled or destroyed. VC: at least one convoy ship must survive the battle (not counting crippled capital ships), and the enemy must not score more than 10% of its points limit in victory points due to crippling or destroying your convoy ships. (+2/-1)  ·   
Open · caravels game.js:536; carracks game.js:531; colour game.js:6090

**L40**  ·  2  ·  Punitive Strike  ·  Enemy direct fire weapons must target a sloop, caravel, or carrack if possible, unless the enemy vessel first passes a leadership test for target priority. VC: at least half your transport capacity survives. (+1/-1)  ·   
Open · caravel game.js:203; punitive game.js:6090; sloop game.js:201

**L41**  ·  3  ·  Colony Settlement  ·  Sloops, caravels, and carracks use the following victory point rules instead of the normal scoring rules: each destroyed by a boarding action or hit-and-run raid awards the enemy 100% of its cost in victory points; otherwise, the player who initiated the action that resulted in its destruction loses 100% of the vessel's cost in victory points (this may result in negative victory points if a player is careless!). VC: at least one sloop, caravel, or carrack must survive the battle, and your opponent must not hold the field at the end of the game. (0/-1)  ·   
Open · caravel game.js:203; caravels game.js:536; carracks game.js:531

**L42**  ·  4  ·  Reclamation Crusade  ·  Your sloops, caravels, and carracks increase the range of their weapons to 30cm. VC: attacks from your sloops, caravels, and carracks must destroy at least one enemy capital ship or at least 6 enemy escorts. (+1/0)  ·   
Open · caravels game.js:536; carracks game.js:531; reclamation game.js:6090

**L43**  ·  5  ·  Expeditionary Group  ·  When a carrack, caravel, or sloop contacts an un-surveyed tabletop feature (such as a gas cloud, asteroid field, planet, etc), mark that feature as surveyed. At the end of the game, each surveyed feature adds +50 victory points to your total. VC: at least half of the features on the table (rounding up) must be surveyed at the end of the game. (+1/-1)  ·   
Open · caravel game.js:203; expeditionary game.js:6090; sloop game.js:201

**L44**  ·  6  ·  Treasure Haul  ·  Give each sloop, caravel, and carrack a unique identifier (name, number, or letter), write these down separately, and secretly mark one as carrying the treasure. When any sloop, caravel, or carrack is boarded or suffers a hit-and-run raid, reveal whether it is carrying the treasure. If it is, the treasure is stolen by the ship that made the attack (or the nearest enemy ship with launch bays, if stolen by attack craft). The treasure may then be stolen from that ship and other subsequent ships in the same way, and its location remains open to both players for the rest of the game. The player who controls the ship with the treasure at the end of the game earns 1000 victory points! If it ends up on a hulk, the player who holds the field controls it, if any. Otherwise, if the ship carrying the treasure is destroyed, it is lost for good. VC: you must control the treasure at the end of the game. (+1/-2)  ·   
Open · caravel game.js:203; controls game.js:6407; player game.js:7011

**L46** **Arcs:** each bracket is one weapon mount at the listed FP or S. (L), (R) = two mounts, one per side, firing separately. (L/F/R) = one mount that can fire into any of those arcs, at one target.  
Open · listed game.js:6917; separately game.js:2980; firing game.js:1802, game.js:6123

### Convoy Ships

**L50**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Man O' War

**L61**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Man O' War Configuration

**L67** A Man O' War is assembled from the options below, paying both points and (where shown) Fortune; Fortune comes from the fleet commander's rating. Any weapons sharing the same range, type, and firing arc must be combined into a single weapon.  
Open · below game.js:2877, game.js:2911; single game.js:1130, game.js:1419; comes game.js:2052, game.js:2785

**L69** **Chassis.** Starts as a Brig (the stat row above); may take one chassis refit:  
Open · above game.js:6443; chassis expedition.js:17, expedition.js:19; starts game.js:732, musterRules.js:9

**L71** - Galleon 20pts, 2 Fortune: +2 Hits, -5cm Speed, gain a Dorsal Weapon.  
Open · galleon game.js:180, game.js:183; fortune game.js:178, game.js:180; weapon game.js:463, game.js:598

**L73** - Grand Galleon 40pts, 4 Fortune: +4 Hits, -5cm Speed, gain a P/S Weapon Set.  
Open · galleon game.js:180, game.js:183; grand game.js:142, game.js:185; fortune game.js:178, game.js:180

**L75** - Ship of the Line 60pts, 6 Fortune: +6 Hits, -10cm Speed, becomes a Battleship, gains a Dorsal Weapon and a P/S Weapon Set, cannot use Come to New Heading.  
Open · cannot game.js:534, game.js:1111; heading game.js:1086, game.js:1486; fortune game.js:178, game.js:180

**L77** **Defences.** Any of:  
Open · defences game.js:723, game.js:3987

**L79** - (0-2) +1 Turret 10pts.  
Open · turret game.js:493, game.js:494

**L81** - (0-1) +1 Shield 15pts, 1 Fortune.  
Open · fortune game.js:178, game.js:180; shield game.js:814, game.js:831

**L83** - (0-1) +2 Shields (10+ Hits only) 30pts, 2 Fortune.  
Open · fortune game.js:178, game.js:180

**L85** - (0-1) 6+ Prow Armour 20pts.  
Open · armour game.js:567, game.js:591

**L87** **Dorsal Weapon.** If the chassis grants one, up to one of:  
Open · chassis expedition.js:17, expedition.js:19; weapon game.js:463, game.js:598

**L89** - Dorsal Macrobatteries 25pts (60cm FP6, L/F/R).  
Open · no distinctive search term, inspect manually

**L91** - Dorsal Lances 35pts (60cm FP2, L/F/R).  
Open · no distinctive search term, inspect manually

**L93** **Prow Weapon.** A man o' war may choose one of the following options:  
Open · choose game.js:732, game.js:1062; weapon game.js:463, game.js:598

**L95** - Prow Lances (Brig only) 25pts, 1 Fortune (30cm FP3, F).  
Open · fortune game.js:178, game.js:180

**L97** - Prow Macrobatteries (non-Brig) 25pts (60cm FP6, L/F/R; not with 6+ Prow Armour).  
Open · armour game.js:567, game.js:591

**L99** - Prow Torps 25pts (30cm S6, F).  
Open · torps game.js:112, game.js:113

**L101** **P/S Weapon Sets.** Choose one, plus one more per extra set granted by the chassis; each arms both port and starboard (firing L and R). Any chassis:  
Open · chassis expedition.js:17, expedition.js:19; granted game.js:1375, game.js:6085; firing game.js:1802, game.js:6123

**L103** - Small Macrobatteries 15pts (30cm FP6, or 45cm FP4).  
Open · small game.js:28, game.js:2151

**L105** - Cargo Module + Macrobatteries 20pts (+2 Transport Capacity and Fortune rating; 30cm FP4).  
Open · module game.js:2967, game.js:2968; rating game.js:521, game.js:538; capacity game.js:516, game.js:530

**L107** - (0-1) Launch Bay, 1 squadron each side, 25pts (ASF 30cm / BMR 20cm).  
Open · no distinctive search term, inspect manually

**L109** Galleon or larger (8+ Hits):  
Open · galleon game.js:180, game.js:183

**L111** - (0-2) Large Macrobatteries 30pts (30cm FP10, 45cm FP6, or 60cm FP4).  
Open · no distinctive search term, inspect manually

**L113** - (0-1) Heavy Lances 45pts, 2 Fortune (30cm FP4; not with a Dorsal Lances).  
Open · fortune game.js:178, game.js:180

**L115** - (0-1) Long-Range Lances 45pts, 2 Fortune (45cm FP2).  
Open · fortune game.js:178, game.js:180

**L117** - (0-1) Launch Bays, 2 squadrons each side, 50pts (ASF 30cm / BMR 20cm).  
Open · squadrons game.js:714, game.js:1632

**L119** A Man O' War with 8+ Hits may take an extra P/S weapon set for +2 Fortune (plus the chosen weapon's cost), still subject to each weapon's own limit.  
Open · chosen game.js:1234, game.js:1348; still game.js:714, game.js:2003; fortune game.js:178, game.js:180

**L121** **Special Refits.** Up to two total from the Imperial and/or Xenos Refits tables. The first refit in each category (Engine / Ship / Weapon) costs 1 Fortune, the second 2, the third 3, and so on, plus the usual points.  
Open · category game.js:6261, game.js:6267; third game.js:531, game.js:717; refits game.js:1275, game.js:1336

### Example Builds

**L125** These examples are not from the sourcebook; they show the configuration rules above applied to each chassis. Every Man O' War starts as a brig hull: 60 points, Cruiser/6, 25cm, 45°, 1 shield, 5+ armour, 2 turrets, no weapons. Examples 5 and 6 cost more Fortune than any Warrant starts with, so they need convoy ships in the fleet to raise its Fortune rating.  
Open · above game.js:6443; chassis expedition.js:17, expedition.js:19; configuration game.js:6483, biofit.js:3

### Example 1: Brig (115 points, 2 Fortune)

**L129**  ·  Option taken  ·  Points  ·  Fortune  ·   
Open · taken game.js:1268, game.js:2945; option game.js:668, game.js:669; fortune game.js:178, game.js:180

**L131**  ·  Brig hull  ·  60  ·    ·   
Open · no distinctive search term, inspect manually

**L132**  ·  Small Macrobatteries (45cm option)  ·  15  ·    ·   
Open · option game.js:668, game.js:669; small game.js:28, game.js:2151

**L133**  ·  Prow Lances (brig only)  ·  25  ·  1  ·   
Open · no distinctive search term, inspect manually

**L134**  ·  +1 shield  ·  15  ·  1  ·   
Open · shield game.js:814, game.js:831

**L136** Result: Cruiser/6, 25cm, 45°, Sh2, 5+, Tur2. Macrobatteries 45cm FP4 (L), (R); Prow Lances 30cm FP3 (F).  
Open · no distinctive search term, inspect manually

### Example 2: Galleon (250 points, 7 Fortune)

**L140**  ·  Option taken  ·  Points  ·  Fortune  ·   
Open · taken game.js:1268, game.js:2945; option game.js:668, game.js:669; fortune game.js:178, game.js:180

**L142**  ·  Brig hull  ·  60  ·    ·   
Open · no distinctive search term, inspect manually

**L143**  ·  Galleon chassis (+2 hits, -5cm speed, dorsal weapon)  ·  20  ·  2  ·   
Open · chassis expedition.js:17, expedition.js:19; galleon game.js:180, game.js:183; weapon game.js:463, game.js:598

**L144**  ·  Large Macrobatteries (45cm option), first set  ·  30  ·    ·   
Open · option game.js:668, game.js:669

**L145**  ·  Extra port/starboard set  ·    ·  2  ·   
Open · no distinctive search term, inspect manually

**L146**  ·  Long-Range Lances, second set  ·  45  ·  2  ·   
Open · no distinctive search term, inspect manually

**L147**  ·  Dorsal Lances  ·  35  ·    ·   
Open · no distinctive search term, inspect manually

**L148**  ·  Prow Torpedoes  ·  25  ·    ·   
Open · no distinctive search term, inspect manually

**L149**  ·  6+ prow armour  ·  20  ·    ·   
Open · armour game.js:567, game.js:591

**L150**  ·  +1 shield  ·  15  ·  1  ·   
Open · shield game.js:814, game.js:831

**L152** Result: Cruiser/8, 20cm, 45°, Sh2, 6+ prow / 5+, Tur2. Macrobatteries 45cm FP6 (L), (R); Lances 45cm FP2 (L), (R); Dorsal Lances 60cm FP2 (L/F/R); Prow Torps 30cm S6 (F).  
Open · torps game.js:112, game.js:113

### Example 3: Galleon carrier (260 points, 5 Fortune)

**L156**  ·  Option taken  ·  Points  ·  Fortune  ·   
Open · taken game.js:1268, game.js:2945; option game.js:668, game.js:669; fortune game.js:178, game.js:180

**L158**  ·  Brig hull  ·  60  ·    ·   
Open · no distinctive search term, inspect manually

**L159**  ·  Galleon chassis  ·  20  ·  2  ·   
Open · chassis expedition.js:17, expedition.js:19; galleon game.js:180, game.js:183

**L160**  ·  Launch Bays, 2 squadrons each side (galleon or larger), first set  ·  50  ·    ·   
Open · galleon game.js:180, game.js:183; squadrons game.js:714, game.js:1632

**L161**  ·  Extra port/starboard set  ·    ·  2  ·   
Open · no distinctive search term, inspect manually

**L162**  ·  Launch Bay, 1 squadron each side (any chassis), second set  ·  25  ·    ·   
Open · chassis expedition.js:17, expedition.js:19

**L163**  ·  Dorsal Lances  ·  35  ·    ·   
Open · no distinctive search term, inspect manually

**L164**  ·  Prow Torpedoes  ·  25  ·    ·   
Open · no distinctive search term, inspect manually

**L165**  ·  6+ prow armour  ·  20  ·    ·   
Open · armour game.js:567, game.js:591

**L166**  ·  +1 turret  ·  10  ·    ·   
Open · turret game.js:493, game.js:494

**L167**  ·  +1 shield  ·  15  ·  1  ·   
Open · shield game.js:814, game.js:831

**L169** Result: Cruiser/8, 20cm, 45°, Sh2, 6+ prow / 5+, Tur3. Launch Bays port S3 + stbd S3 (Fighters 30cm, Bombers 20cm); Dorsal Lances 60cm FP2 (L/F/R); Prow Torps 30cm S6 (F).  
Open · fighters game.js:4687, game.js:4797; bombers game.js:1067, game.js:1130; torps game.js:112, game.js:113

**L171** The two launch bay options are separate weapons, so both may be taken; the bays on each side combine into one S3 launch bay.  
Open · separate game.js:3081, game.js:4586; taken game.js:1268, game.js:2945; combine game.js:6, game.js:678

### Example 4: Grand Galleon carrier (225 points, 5 Fortune)

**L175**  ·  Option taken  ·  Points  ·  Fortune  ·   
Open · taken game.js:1268, game.js:2945; option game.js:668, game.js:669; fortune game.js:178, game.js:180

**L177**  ·  Brig hull  ·  60  ·    ·   
Open · no distinctive search term, inspect manually

**L178**  ·  Grand Galleon chassis (+4 hits, -5cm speed, second set; no dorsal weapon)  ·  40  ·  4  ·   
Open · chassis expedition.js:17, expedition.js:19; galleon game.js:180, game.js:183; grand game.js:142, game.js:185

**L179**  ·  Launch Bays, 2 squadrons each side (galleon or larger), first set  ·  50  ·    ·   
Open · galleon game.js:180, game.js:183; squadrons game.js:714, game.js:1632

**L180**  ·  Launch Bay, 1 squadron each side (any chassis), second set  ·  25  ·    ·   
Open · chassis expedition.js:17, expedition.js:19

**L181**  ·  Prow Macrobatteries (no prow armour allowed with it)  ·  25  ·    ·   
Open · armour game.js:567, game.js:591; allowed game.js:12, game.js:1421

**L182**  ·  +1 turret  ·  10  ·    ·   
Open · turret game.js:493, game.js:494

**L183**  ·  +1 shield  ·  15  ·  1  ·   
Open · shield game.js:814, game.js:831

**L185** Result: Cruiser/10, 20cm, 45°, Sh2, 5+, Tur3. Launch Bays port S3 + stbd S3 (Fighters 30cm, Bombers 20cm); Prow Macrobatteries 60cm FP6 (L/F/R).  
Open · fighters game.js:4687, game.js:4797; bombers game.js:1067, game.js:1130

### Example 5: Grand Galleon (295 points, 11 Fortune)

**L189**  ·  Option taken  ·  Points  ·  Fortune  ·   
Open · taken game.js:1268, game.js:2945; option game.js:668, game.js:669; fortune game.js:178, game.js:180

**L191**  ·  Brig hull  ·  60  ·    ·   
Open · no distinctive search term, inspect manually

**L192**  ·  Grand Galleon chassis  ·  40  ·  4  ·   
Open · chassis expedition.js:17, expedition.js:19; galleon game.js:180, game.js:183; grand game.js:142, game.js:185

**L193**  ·  Long-Range Lances, first set  ·  45  ·  2  ·   
Open · no distinctive search term, inspect manually

**L194**  ·  Large Macrobatteries (60cm option), second set  ·  30  ·    ·   
Open · option game.js:668, game.js:669

**L195**  ·  Extra port/starboard set  ·    ·  2  ·   
Open · no distinctive search term, inspect manually

**L196**  ·  Large Macrobatteries (60cm option), third set  ·  30  ·    ·   
Open · third game.js:531, game.js:717; option game.js:668, game.js:669

**L197**  ·  Prow Macrobatteries  ·  25  ·    ·   
Open · no distinctive search term, inspect manually

**L198**  ·  +2 shields (10+ hits only)  ·  30  ·  2  ·   
Open · no distinctive search term, inspect manually

**L199**  ·  +1 shield  ·  15  ·  1  ·   
Open · shield game.js:814, game.js:831

**L200**  ·  +1 turret, twice  ·  20  ·    ·   
Open · twice game.js:652, game.js:653; turret game.js:493, game.js:494

**L202** Result: Cruiser/10, 20cm, 45°, Sh4, 5+, Tur4. Lances 45cm FP2 (L), (R); Macrobatteries 60cm FP8 (L), (R); Prow Macrobatteries 60cm FP6 (L/F/R).  
Open · no distinctive search term, inspect manually

**L204** The two 60cm macrobattery sets share range, type and arcs, so they combine into one FP8 battery on each side.  
Open · macrobattery game.js:89, game.js:226; share game.js:1120, game.js:5116; combine game.js:6, game.js:678

### Example 6: Ship of the Line (350 points, 13 Fortune)

**L208**  ·  Option taken  ·  Points  ·  Fortune  ·   
Open · taken game.js:1268, game.js:2945; option game.js:668, game.js:669; fortune game.js:178, game.js:180

**L210**  ·  Brig hull  ·  60  ·    ·   
Open · no distinctive search term, inspect manually

**L211**  ·  Ship of the Line chassis (+6 hits, -10cm speed, battleship, dorsal weapon and second set, no Come to New Heading)  ·  60  ·  6  ·   
Open · chassis expedition.js:17, expedition.js:19; heading game.js:1086, game.js:1486; battleship game.js:49, game.js:107

**L212**  ·  Long-Range Lances, first set  ·  45  ·  2  ·   
Open · no distinctive search term, inspect manually

**L213**  ·  Large Macrobatteries (45cm option), second set  ·  30  ·    ·   
Open · option game.js:668, game.js:669

**L214**  ·  Extra port/starboard set  ·    ·  2  ·   
Open · no distinctive search term, inspect manually

**L215**  ·  Large Macrobatteries (60cm option), third set  ·  30  ·    ·   
Open · third game.js:531, game.js:717; option game.js:668, game.js:669

**L216**  ·  Dorsal Lances  ·  35  ·    ·   
Open · no distinctive search term, inspect manually

**L217**  ·  Prow Macrobatteries (no prow armour allowed with it)  ·  25  ·    ·   
Open · armour game.js:567, game.js:591; allowed game.js:12, game.js:1421

**L218**  ·  +2 shields  ·  30  ·  2  ·   
Open · no distinctive search term, inspect manually

**L219**  ·  +1 shield  ·  15  ·  1  ·   
Open · shield game.js:814, game.js:831

**L220**  ·  +1 turret, twice  ·  20  ·    ·   
Open · twice game.js:652, game.js:653; turret game.js:493, game.js:494

**L222** Result: Battleship/12, 15cm, 45°, Sh4, 5+, Tur4, cannot use Come to New Heading. Lances 45cm FP2 (L), (R); Macrobatteries 45cm FP6 (L), (R); Macrobatteries 60cm FP4 (L), (R); Dorsal Lances 60cm FP2 (L/F/R); Prow Macrobatteries 60cm FP6 (L/F/R).  
Open · cannot game.js:534, game.js:1111; heading game.js:1086, game.js:1486; battleship game.js:49, game.js:107

### Special & Allied Ships

**L226** Ships hired or captured through a Warrant of Trade. Points and Fortune costs, and which lists may take them, are given in the fleet lists below.  
Open · which game.js:7156; below game.js:2877, game.js:2911; warrant game.js:516, game.js:538

**L228**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Fleet Composition (Fleet Detachment, Expedition & Pirate Lists)

**L239** A Rogue Trader force is built with both points and Fortune. It is one of three lists: the Fleet Detachment (which joins a host fleet), the standalone Expedition Fleet, and the standalone Wolf-Pack Pirate Fleet. All three follow the Rogue Trader Special Rules above.  
Open · above game.js:6443; detachment game.js:675; joins docks.js:264

### Rogue Trader Fleet Detachment (Imperium p.126)

**L243** A Fleet Detachment cannot fight alone; it joins another fleet (any except Necron or Tyranid) and is subject to the allies-of-convenience rules unless stated otherwise. Its Rogue Trader may also serve as the joined fleet's required fleet commander.  
Open · detachment game.js:675; except game.js:2739; joins docks.js:264

**L245** **Fleet commander, 1 Rogue Trader.** Lord Captain (Ld8) 50, Venerable Lord Captain (Ld9) 75; one free re-roll, up to two more (25/50), usable by any Rogue Trader ship or squadron. He or she must be assigned to the most expensive man o' war present (by points and Fortune cost combined).  
Open · expensive game.js:1627; venerable game.js:696; assigned game.js:4081, game.js:4082

**L247** **Secondary, 0-3 Bond-Captains.** +1 Ld (max 8) 10pts and 1 Fortune each; assign to a Man O' War if possible, otherwise a convoy ship. Each may buy one re-roll +15 for its own ship or squadron.  
Open · secondary game.js:1070, game.js:1130; assign game.js:636, game.js:645; fortune game.js:178, game.js:180

**L249** **Men O' War.** Up to one per Rogue Trader and/or Bond-Captain. A man o' war counts against the joined fleet's limits based on the subtype matching its chassis (light cruiser for brigs, cruiser for galleons, grand cruiser or battlecruiser for grand galleons, and battleship for ships of the line). In a Space Marine fleet, all men o' war count as strike cruisers except grand galleons and ships of the line, which count as battle barges instead. Rogue Trader Man O' War: Varies.  
Open · except game.js:2739; which game.js:7156; chassis expedition.js:17, expedition.js:19

### Convoy ships.

**L253** - (0-1) Universe Class Mass Conveyor 200 (no more than 75% of the joined fleet's total transport capacity).  
Open · universe game.js:193, game.js:828; conveyor game.js:193, game.js:529; capacity game.js:516, game.js:530

**L255** - Rogue Trader Carrack 40 (no more than one third of the joined fleet's total transport capacity).  
Open · carrack game.js:195, expedition.js:35; third game.js:531, game.js:717; capacity game.js:516, game.js:530

**L257** - Convoy escorts, any number in squadrons of 2-6 (max four two-hit escorts per squadron): Escort Carrier 60 / 2 Fortune, Convoy Monitor 60 / 2 Fortune, Sloop 20, Caravel 10. Escort Carriers and Convoy Monitors are limited to one per point of the fleet's total transport capacity.  
Open · caravel game.js:203; sloop game.js:201; monitors game.js:516, game.js:536

**L259** **Ordnance & upgrades.** Standard torpedoes and craft; Men O' War with torpedoes may take refitted torpedoes +20. Up to two Rogue Trader men o' war may replace all of their launch bays with mine launchers for +5 points per bay replaced (to a maximum of two cruisers equipped with mine launchers among the entire fleet).  
Open · refitted game.js:6246; replaced mineFits.js:11; upgrades game.js:1234, game.js:6425

**L261** **Reserves & allies.** Any number of xenos cutter squadrons at 1 Fortune (1-3 ships) or 2 Fortune (4-6), points still paid, not counting as reserves. For every 750pts, one Demiurg or Kroot capital ship as a reserve (not in a Tau or Ork joined fleet). If the joined fleet chooses to include any Space Marine ships, honour guards, or commanders, no xenos allies (not even xenos cutters) may be included. In all other respects, the joined fleet's reserve options are unchanged. Attack rating: a Rogue Trader's presence does not affect a fleet's attack rating unless otherwise specified. Scenarios & sub-plots: in a scenario that gives the joined fleet a transport capacity requirement, convoy ships from this list cannot be mixed in squadrons with those from the generic fleet support list; in any other scenario, the joined fleet must take a random Business as Usual sub-plot if it includes at least one Rogue Trader convoy ship.  
Open · generic game.js:7111; include game.js:3813; cutter game.js:205, game.js:4512

### Rogue Trader Expedition Fleet (Imperium p.127)

**L265** A standalone Rogue Trader fleet, for when no host fleet is available or the prize is too valuable to share.  
Open · share game.js:1120, game.js:5116; prize game.js:1211, game.js:1246; available game.js:1186, game.js:1227

**L267** **Fleet commander, 0-1 Rogue Trader.** Lord Captain (Ld8) 50, Venerable Lord Captain (Ld9) 75; one must lead at 750+pts; one free re-roll, up to two more (25/50). Assign to the most expensive Man O' War.  
Open · expensive game.js:1627; venerable game.js:696; captain game.js:7, game.js:518

**L269** **Secondary, Veteran Bond-Captains.** Up to one per two Men O' War; Ld8 50, one free re-roll for its own ship or squadron, or any escort squadron with at least one Rogue Trader convoy ship.  
Open · secondary game.js:1070, game.js:1130; veteran game.js:1234, game.js:1299; least game.js:516, game.js:536

### Capital ships.

**L273** - (0-1) Expedition Flagship (fleet 1000+pts; Men O' War with a grand galleon or ship-of-the-line chassis count here).  
Open · chassis expedition.js:17, expedition.js:19; galleon game.js:180, game.js:183; flagship game.js:516, game.js:526

**L275** - (0-6) Expedition Cruisers (Men O' War with a brig or galleon chassis count here; the light cruisers count as Rogue Trader vessels): Rogue Trader Man O' War Varies, Dauntless LC 110, Endeavour LC 110, Siluria LC 100.  
Open · chassis expedition.js:17, expedition.js:19; galleon game.js:180, game.js:183; trader game.js:195, game.js:197

**L277** - Recommissioned Cruisers, up to one per expedition cruiser (count as Rogue Trader vessels): Lunar 180 / 1 Fortune, Carnage 180 / 1 Fortune, Tyrant 175 / 1 Fortune, Murder 170 / 1 Fortune.  
Open · recommissioned game.js:516, game.js:528; trader game.js:195, game.js:197; rogue game.js:195, game.js:197

**L279** - Demiurg & Kroot Mercenaries, up to one per three expedition cruisers (allies of convenience, from the Tau Empire list): Stronghold 350 / 2 Fortune, Bastion 255\* / 1 Fortune, Citadel 185 / 1 Fortune, (0-1) Kroot Warsphere 145 / 1 Fortune.  
Open · empire game.js:614; bastion game.js:487, game.js:831; fortune game.js:178, game.js:180

**L281** **Escorts.** One squadron of 2-6 per capital ship (max four two-hit escorts): Xenos Cutter 35, plus supporting-fleet escorts (see Reserves & allies).  
Open · cutter game.js:205, game.js:4512; supporting game.js:1104, game.js:1108; xenos game.js:205, game.js:534

**L283** **Convoy ships.** (0-1) Universe Class Mass Conveyor 200 (no more than 75% of transport capacity); Carrack 40 (no more than one third of transport capacity); at least one squadron of 2-6 convoy escorts: Escort Carrier 60 / 2 Fortune, Convoy Monitor 60 / 2 Fortune, Sloop 20, Caravel 10.  
Open · caravel game.js:203; sloop game.js:201; carrack game.js:195, expedition.js:35

**L285** **Ordnance & upgrades.** Rogue Trader ships with torpedo tubes are armed with ordinary torpedoes; any torpedo-armed Rogue Trader capital ship may buy refitted torpedoes +20; Men O' War with launch bays launch standard fighters and/or bombers; up to two capital ships may swap all launch bays for mine launchers (+5 per bay). Attack rating 3. Sub-plots: when playing any scenario that does not have its own transport capacity requirement, the fleet must take a random Business as Usual sub-plot if it includes any convoy ships.  
Open · refitted game.js:6246; playing game.js:6468, game.js:6805; plots game.js:6066, game.js:6067

**L287** **Reserves & allies.** Choose a supporting fleet from another faction (not Dark Eldar, Ork, Necron, or Tyranid). Its escorts may be taken in the Escorts section above (allies of convenience; not Tau escorts needing hooks). Its capital ships may be taken as reserves at 3:1: cruisers other than grand cruisers count against the recommissioned-cruiser limit, while grand cruisers and battleships count against the expedition-flagship limit; Demiurg and Kroot cannot be taken this way. A Space Marine supporting fleet bars all xenos.  
Open · above game.js:6443; recommissioned game.js:516, game.js:528; tyranid game.js:591, game.js:652

**L289** *\*Ships of the Imperium prints 225 points for the Bastion in the Rogue Trader list; its profile in Ships of the Xenos gives 255, and this booklet uses 255.*  
Open · booklet game.js:31; imperium game.js:552, game.js:655; profile game.js:2, game.js:9

### Wolf-Pack Pirate Fleet (Imperium p.128-129)

**L293** A Rogue Trader list in all respects (it has a Fortune rating, and the first Pirate Captain requires a Warrant of Trade origin, treated as the pirates' origin story). The non-Rogue Trader classes below are found in the Chaos fleet list, and will count as Rogue Trader ships in all respects.  
Open · below game.js:2877, game.js:2911; found game.js:2602, game.js:2610; rating game.js:521, game.js:538

**L295** **A Problem with Authority.** Rogue Trader ships in the fleet suffer a -1Ld penalty while re-rolling a command check or leadership test.  
Open · authority game.js:1405; suffer game.js:6123; leadership game.js:652, game.js:728

**L297** **Fleet commander, 0-3 Pirate Captains.** One per 500pts (or portion thereof), and one must lead at 750+pts; assign to the most expensive capital ship(s) available (excluding xenos ships). Pirate Captain (Ld8) 50; one free re-roll, up to two more (25/50); a single Pirate Captain may not use more than one re-roll per turn.  
Open · expensive game.js:1627; thereof game.js:650; single game.js:1130, game.js:1419

### Capital ships.

**L301** - Infamous Pirate Ships, up to one per 1000pts (or portion thereof) (grand galleon or ship-of-the-line Men O' War count here): Rogue Trader Man O' War Varies, (0-2) Fra'al Battlecruiser 250.  
Open · thereof game.js:650; galleon game.js:180, game.js:183; portion game.js:3932, game.js:3935

**L303** - Pirate Cruisers, up to one per 500pts (or portion thereof) (brig or galleon Men O' War count here; Chaos classes count as Rogue Trader vessels): Rogue Trader Man O' War Varies, Murder 170 / 1 Fortune, Slaughter 165 / 1 Fortune, (0-1) Space Marine Strike Cruiser 145 / 2 Fortune, Fanatic LC 125, Schismatic LC 125, Heretic LC 120. The strike cruiser rolls Leadership on the standard table, takes no refits from its profile or the Space Marine list, and may instead buy one upgrade each from the Imperial and/or Xenos Refits tables.  
Open · thereof game.js:650; upgrade game.js:1389; galleon game.js:180, game.js:183

**L305** **Escorts & special ships.** At least one squadron of 2-6 per capital ship (max four two-hit escorts). Pirate escorts (Chaos classes count as Rogue Trader vessels): Escort Carrier 60 / 2 Fortune, Convoy Monitor 60 / 2 Fortune, Infidel 40, Havoc 35, Iconoclast 25, Sloop 20, Caravel 10. Pirate escort squadrons follow the convoy-ship rules for Leadership, orders, and deployment; a squadron may be exempted for 1 Fortune, letting every member (including actual convoy ships) act as normal escorts.  
Open · caravel game.js:203; including game.js:2733; sloop game.js:201

**L307** - Xenos escort squadrons, one squadron of 2-6 per capital ship at 1 Fortune each plus points (any mix from a faction's list, but not towed Tau or Craftworld Eldar; allies of convenience): Xenos Cutter 35, Corsair Eldar Raider Varies, Dark Eldar Raider Varies, Ork Freebooter Varies, Tau Scout Varies.  
Open · freebooter game.js:693; towed tauEmpire.js:14; cutter game.js:205, game.js:4512

**L309** - Other xenos allies: (0-4) Stryxis Caravan Vessel 80.  
Open · vessel game.js:6090, game.js:6407; xenos game.js:205, game.js:534; other game.js:534, game.js:1332

**L311** **Ordnance & upgrades.** Pirate ships with torpedo tubes are armed with ordinary torpedoes; any torpedo-armed capital ship may buy refitted torpedoes +20; Men O' War with launch bays launch standard fighters and bombers. Attack rating 3. Sub-plots: when playing any scenario that does not have its own transport capacity requirement, the fleet must take a random Business as Usual sub-plot if it includes any convoy ships.  
Open · refitted game.js:6246; playing game.js:6468, game.js:6805; plots game.js:6066, game.js:6067

**L313** **Scenarios & campaigns.** May always roll on the Raids table for a scenario; if the attacker and worth 1500+pts, it may swap a rolled 6 for Planetary Assault. In a campaign, a pirate fleet always operates from a pirate base, and earns extra crew skills rather than earning any refits.  
Open · operates game.js:653; scenarios game.js:2241, game.js:7064; worth game.js:2003, game.js:2030

**L315** **Reserves & allies.** Apart from the options above, it neither gives nor takes ships as reserves or allies, and may not be joined by any fleet detachment.  
Open · above game.js:6443; detachment game.js:675; neither game.js:2911, game.js:3022

### High-Risk Convoys (Imperium p.129)

**L319** The threat tables below may be used as alternatives to the one presented in the Convoy Run scenario. If used, the defending player may add up to +50 points or +2 Fortune rating to their fleet's limit for every 2 points of transport capacity required. While these alternate tables are well-suited to Rogue Traders and pirates, there is absolutely no reason why they cannot be used in one-off games or campaigns between any two fleets, regardless of their respective factions.  
Open · alternate game.js:6312; alternatives game.js:709; defending docks.js:16

**L321** **The Cruiser Trap.** This table represents a stronger force of attacking capital ships being in the area the convoy is traversing.  
Open · attacking game.js:560, game.js:2978; force game.js:626, game.js:834; capital game.js:537, game.js:571

**L323**  ·  D6  ·  Result  ·   
Open · no distinctive search term, inspect manually

**L325**  ·  1  ·  Two deadfall torpedo or attack craft clusters.  ·   
Open · deadfall game.js:2436, game.js:2462; torpedo game.js:31, game.js:267; craft game.js:1416, game.js:4267

**L326**  ·  2  ·  Three deadfall torpedo or attack craft clusters (in any mix desired).  ·   
Open · deadfall game.js:2436, game.js:2462; desired game.js:2853, game.js:2854; torpedo game.js:31, game.js:267

**L327**  ·  3  ·  One squadron of escort ships worth up to 150 points.  ·   
Open · worth game.js:2003, game.js:2030

**L328**  ·  4  ·  One capital ship worth up to 185 points.  ·   
Open · worth game.js:2003, game.js:2030; capital game.js:537, game.js:571

**L329**  ·  5  ·  One capital ship worth up to 210 points.  ·   
Open · worth game.js:2003, game.js:2030; capital game.js:537, game.js:571

**L330**  ·  6  ·  One capital ship worth up to 250 points.  ·   
Open · worth game.js:2003, game.js:2030; capital game.js:537, game.js:571

**L332** **Stalkers of the Abyss.** This table represents the dangers of passing through a dark and frightening corner of the galaxy.  
Open · corner game.js:2290

**L334**  ·  D6  ·  Result  ·   
Open · no distinctive search term, inspect manually

**L336**  ·  1  ·  One daemon mine cluster.  ·   
Open · cluster game.js:2461; daemon game.js:715, game.js:786

**L337**  ·  2  ·  Two daemon mine clusters.  ·   
Open · daemon game.js:715, game.js:786

**L338**  ·  3  ·  2D6 Warp Beasts! These use the profile and rules of Behemoth protoforms (see the Tyranids faction list in Ships of the Xenos). They are armed with feeder tendrils and operate as a squadron.  ·   
Open · behemoth game.js:810; operate game.js:597, game.js:1595; rules game.js:5983, game.js:6937

**L339**  ·  4  ·  Giant Warp Beast! This uses the profile and rules of a Carnivore bioship (see the Tyranids faction list in Ships of the Xenos). It is armed with only dorsal massive claws and keel feeder tendrils (instead of its usual set of weapons).  ·   
Open · rules game.js:5983, game.js:6937; feeder biofit.js:7, biofit.js:8; instead game.js:2978, game.js:6123

**L340**  ·  5  ·  Terror Beast! This is treated as a Defence with 4 Hits, 6+ Armour, 2 Shields, and 2 Turrets. It has no weapons and must move exactly 10cm in any direction on each of its turns. If it contacts a ship (friend or foe), both it and the other ship vanish! The 'abducted' ship counts as being lost in the warp (see the rules for Warp Rifts). The Terror Beast reappears in D3 turns: place it at least 20cm away from any other ships at the start of the movement phase.  ·   
Open · terror game.js:98; vanish game.js:4835; rifts game.js:2667, game.js:4360

**L341**  ·  6  ·  One Chaos daemonship of the attacker's choice worth up to 250 points (including all upgrades).  ·   
Open · including game.js:2733; daemonship game.js:1234, game.js:1567; upgrades game.js:1234, game.js:6425

**L343** When activated, daemon mine clusters are replaced by D3+2 daemon mines, which function as orbital mines in all respects except that they move an extra D6cm each time they move, and they have a 4+ resilient save. Each is worth 10 victory points when destroyed for any reason.  
Open · except game.js:2739; replaced mineFits.js:11; which game.js:7156

**L345** Warp beasts must attack the closest defending ship in range, cannot use any special orders (including Brace For Impact), and automatically pass all leadership tests they must make against celestial phenomena. Each warp beast or terror beast rolled on the table above is worth a flat 100 victory points.  
Open · above game.js:6443; automatically game.js:6078; defending docks.js:16

**L347** **The Old Minefield.** This table represents a convoy being routed through a gap between old minefields, an obvious place for a clever enemy to lay a trap for passing merchantmen.  
Open · between game.js:2632, game.js:7089; minefield game.js:7089, game.js:7383; minefields game.js:2412, game.js:4488

**L349**  ·  D6  ·  Result  ·   
Open · no distinctive search term, inspect manually

**L351**  ·  1  ·  One orbital mine cluster.  ·   
Open · cluster game.js:2461; orbital game.js:261, game.js:263

**L352**  ·  2  ·  Two orbital mine clusters.  ·   
Open · orbital game.js:261, game.js:263

**L353**  ·  3  ·  One orbital mine cluster and one attack craft or deadfall torpedo cluster.  ·   
Open · cluster game.js:2461; deadfall game.js:2436, game.js:2462; orbital game.js:261, game.js:263

**L354**  ·  4  ·  One squadron of escort ships worth up to 150 points.  ·   
Open · worth game.js:2003, game.js:2030

**L355**  ·  5  ·  One squadron of escort ships worth up to 180 points.  ·   
Open · worth game.js:2003, game.js:2030

**L356**  ·  6  ·  One capital ship worth up to 210 points.  ·   
Open · worth game.js:2003, game.js:2030; capital game.js:537, game.js:571

**L358** When activated, orbital mine clusters are replaced by D3+2 orbital mines.  
Open · replaced mineFits.js:11; activated game.js:429, game.js:720; orbital game.js:261, game.js:263

**L360** **The Wolf Packs.** This table represents an attacking fleet that is relying heavily on raiders and other escort warships.  
Open · attacking game.js:560, game.js:2978; raiders game.js:498, game.js:543; other game.js:534, game.js:1332

**L362**  ·  D6  ·  Result  ·   
Open · no distinctive search term, inspect manually

**L364**  ·  1  ·  One deadfall torpedo or attack craft cluster.  ·   
Open · cluster game.js:2461; deadfall game.js:2436, game.js:2462; torpedo game.js:31, game.js:267

**L365**  ·  2  ·  Two deadfall torpedo or attack craft clusters.  ·   
Open · deadfall game.js:2436, game.js:2462; torpedo game.js:31, game.js:267; craft game.js:1416, game.js:4267

**L366**  ·  3  ·  One squadron of escort ships worth up to 100 points.  ·   
Open · worth game.js:2003, game.js:2030

**L367**  ·  4  ·  One squadron of escort ships worth up to 150 points.  ·   
Open · worth game.js:2003, game.js:2030

**L368**  ·  5  ·  One squadron of escort ships worth up to 200 points.  ·   
Open · worth game.js:2003, game.js:2030

**L369**  ·  6  ·  One capital ship worth up to 250 points.  ·   
Open · worth game.js:2003, game.js:2030; capital game.js:537, game.js:571

## 06_support-assets.md

### Support Assets (Rulebook p.61-75)

**L3** Fleet support units are high orbit defences, low orbit defences (ground facilities), system ships and convoy ships; the first three together are planetary defences. Scenarios say when they may or must be used. Units from this list are part of the fleet that buys them (not reserves or allies of convenience), but do not use that fleet's special rules unless stated. Faction-specific support units follow their own fleet list's rules instead.  
Open · specific game.js:7112; rules game.js:5983, game.js:6937; scenarios game.js:2241, game.js:7064

**L5** **Who may use them:** any fleet except Necrons and Tyranids may use the high orbit defences, ground facilities and system ships here; any fleet except Necrons, Tyranids, Eldar and Dark Eldar may use the convoy ships. Tau Empire fleets may not use any orbital stations except those presented in their own faction list. These units cannot be taken as reserves, and do not change a fleet's reserves.  
Open · empire game.js:614; except game.js:2739; these game.js:6494, tauEmpire.js:20

**L7** **Limits:** 0-4 Air Bases, 0-8 Defence Laser Silos, 0-8 Missile Silos, 0-2 Minefields, 0-6 Fire Ships, and 0-3 Blackstone Fortresses (all must be the same type, with at most one Activated Blackstone Fortress per full 750 points of other ships). System ships are taken in squadrons of 1-6. Escort-sized convoy ships are taken in squadrons of 1-6; heavy transports are taken alone, but may form squadrons like cruisers at the start of the game. No squadron may have more than four 2-hit escorts.  
Open · bases game.js:5022; fortresses game.js:7185; silos game.js:7138, game.js:7139

**L9** **Ordnance and upgrades:** these units cannot take upgrades or refits from the main fleet. Their launch bays carry generic fighters and bombers (ASF 30cm, BMR 20cm), never a faction's special attack craft, and their torpedoes are standard unless stated.  
Open · generic game.js:7111; these game.js:6494, tauEmpire.js:20; unless game.js:649, game.js:950

**L11** **Leadership:** all fleet support units have Ld 7 for all command checks and leadership tests (faction-specific support units use their fleet list's rules).  
Open · checks game.js:964; specific game.js:7112; rules game.js:5983, game.js:6937

**L13** **Special orders:** Both high and low orbit defences are unable to use All Ahead Full, Burn Retros, and/or Come to New Heading special orders for any reason. System ships and convoy ships may attempt to use special orders normally, just like any other ship, but they only add +3D6cm to their speed when on All Ahead Full special orders instead of +4D6cm.  
Open · normally game.js:6445; instead game.js:2978, game.js:6123; special game.js:908, game.js:1589

**L15** **Squadrons:** units with 1 hit form squadrons of up to six, and others up to four; defences with more than 10 hits cannot form squadrons. A squadron may not mix categories (convoy ships with system ships, say), and support units never form squadrons with warships.  
Open · never game.js:3533, game.js:6489; squadrons game.js:714, game.js:1632; cannot game.js:534, game.js:1111

**L17** **Deployment** (unless the scenario says otherwise): high orbit defences within the gravity well of a planet; low orbit defences with their stem on the planetary table edge and a 90° front arc facing straight 'up' the table, used for all their weapons; system ships within a planet's gravity well, following your fleet's deployment restrictions where possible; convoy ships as the scenario's transport rules say. Defences must be at least 30cm from any warp rift, defences in a squadron are placed in formation, and defences may touch but never overlap or stack.  
Open · rules game.js:5983, game.js:6937; unless game.js:649, game.js:950; formation game.js:711, game.js:2490

**L19** **Damage:** high orbit defences with 3 or more starting hits use the Space Station Critical Hits table (Appendix 3) instead of the normal one. Low orbit defences require the use of the low orbit table and will ignore the usual restrictions for firing weapons and/or launching ordnance that normally apply there.  
Open · ignore game.js:567; normally game.js:6445; require game.js:1589

**L21** **Including planetary defences:** choose them from this list and/or your faction list.  
Open · including game.js:2733; planetary game.js:23, game.js:722; defences game.js:723, game.js:3987

**L23** - *Scenario driven:* Certain scenarios (like Planetary Assault) provide an amount of extra points that the defender may spend on planetary defences.  
Open · driven game.js:3024; scenarios game.js:2241, game.js:7064; spend game.js:3846, game.js:3978

**L25** - *If a planet is present:* a small planet has D6-2 defences, a medium planet D6-1 and a large planet D6. Each is worth up to D6×5 points (roll separately), and several may be combined to buy one bigger defence (three 30-point defences for one 90-point defence). The scenario's defender controls the planet; with no defender, both players roll a D6 before choosing fleets. Avoid low orbit defences unless you already plan to use the low orbit table.  
Open · bigger game.js:503; controls game.js:6407; separately game.js:2980

**L27** - *From your points limit:* the defender in any scenario with a planet may spend up to a third of their points limit on planetary defences.  
Open · spend game.js:3846, game.js:3978; third game.js:531, game.js:717; planetary game.js:23, game.js:722

**L29** - *In a campaign:* roll 2D6 (or choose) on the table below for the planet type. Each defence is worth up to D6×5 points, or comes from your points limit as above. The table can also generate a planet type in a one-off game.  
Open · above game.js:6443; below game.js:2877, game.js:2911; comes game.js:2052, game.js:2785

**L31**  ·  2D6  ·  Planet type  ·  Defences  ·   
Open · defences game.js:723, game.js:3987

**L33**  ·  2  ·  Forge World  ·  D6+1  ·   
Open · world game.js:26, game.js:1234; forge game.js:1189, game.js:1362

**L34**  ·  3  ·  Hive World  ·  D6  ·   
Open · world game.js:26, game.js:1234

**L35**  ·  4-5  ·  Civilised World  ·  D6-1  ·   
Open · civilised game.js:1189, game.js:1281; world game.js:26, game.js:1234

**L36**  ·  6-7  ·  Uninhabited  ·  D3-1  ·   
Open · uninhabited game.js:1192, game.js:1240

**L37**  ·  8-9  ·  Agri-World  ·  D6-2  ·   
Open · world game.js:26, game.js:1234

**L38**  ·  10-11  ·  Mining World  ·  D6-2  ·   
Open · mining game.js:1189, game.js:1192; world game.js:26, game.js:1234

**L39**  ·  12  ·  Penal Colony  ·  D6  ·   
Open · colony game.js:6090; penal game.js:1189

**L41** **Convoy ships and transport capacity:** transport capacity measures mission cargo, and is used for convoy forces, scoring and victory conditions. Most convoy ships have a transport capacity of 1 or more, although some very small vessels may have as low as a ½ point of transport capacity. Convoy ships larger than an escort must halve their transport capacity while crippled. Some (escort carriers, Q-ships) count their capacity only when assembling the fleet: it counts towards the fleet's maximum number of convoy ships, but never scores.  
Open · scores game.js:717, game.js:4763; carriers game.js:516, game.js:536; mission game.js:6062, game.js:6092

**L43** When a scenario sets a transport capacity requirement, include convoy ships from this list and/or your faction list totalling exactly that capacity, paying their points as normal, with at least one ship whose capacity counts during the game. Fleets with convoy ships in their own list may take them freely, with no capacity limit, but only in scenarios with no transport capacity requirement. In all other scenarios, the normal rules for including convoy ships apply, even when the convoy vessels are part of the regular fleet list.  
Open · include game.js:3813; including game.js:2733; whose game.js:4493

**L47** **Arcs:** each bracket is one weapon mount at the listed FP or S. (L), (R) = two mounts, one per side, firing separately. (L/F/R) = one mount that can fire into any of those arcs, at one target.  
Open · listed game.js:6917; separately game.js:2980; firing game.js:1802, game.js:6123

### High Orbit Defences

**L51**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Low Orbit Defences (Ground Facilities)

**L63**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### System Ships

**L71**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Convoy Ships

**L79**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Special Ships

**L90**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Support Ship Special Rules

### Blackstone Fortress (Rulebook p.68)

**L99** Represents the stations while under Imperial control: a dormant fortress with Adeptus Mechanicus weapons, launch bays, and turrets grafted on. It cannot use any of the Activated Blackstone Fortress rules. Although historically Imperial or (once stolen) Abaddon's, it may be included as a defence for any race's fleet.  
Open · included game.js:673, biofit.js:66; rules game.js:5983, game.js:6937; activated game.js:429, game.js:720

### Activated Blackstone Fortress (Rulebook p.69)

**L103** The awakened alien form (a Talisman of Vaul), having shed its grafted-on Imperial equipment.  
Open · talisman game.js:875; awakened game.js:2030, game.js:6483; equipment game.js:1396, game.js:1421

**L105** **Orders & movement:** cannot use special orders but automatically passes any other Leadership test it must make. It can move up to 10cm in any direction in each of its movement phases; it does not need to turn.  
Open · automatically game.js:6078; phases game.js:3556; direction game.js:3175, game.js:3222

**L107** **No crew:** Its boarding action result is always zero plus any applicable bonuses (such as for having a higher troop rating, representing its onboard defences).  
Open · higher game.js:463, game.js:1133; troop game.js:650, game.js:1091; always game.js:560, game.js:567

**L109** **Warp Cannons:** treated as lance weapons that ignore the target's shields and strike the hull directly; they also ignore holofields, reactive hull saves, and any other special defences.  
Open · ignore game.js:567; holofields game.js:579, game.js:3997; saves game.js:648, game.js:4222

**L111** **Super Mega-Death Shot:** if not crippled, it may charge a single devastating shot by not moving or firing for two turns; on the following turn it must stay still and fire in the shooting phase. Trace a straight 90cm line from its stem in any direction with the nova cannon template: any ship (friend or foe) whose stem the template touches takes 8 lance shots ignoring shields and all other defences, and any ship whose stem touches the template's centre is destroyed outright. This same shot can also be used in an Exterminatus scenario if the Blackstone Fortress reaches the low orbit table, in which case the planet is destroyed on a roll of 2+ if the template touches the planetary table edge. Up to three Fortresses may combine the shot if one template overlaps all their bases without overlapping any participating stem (fire from the template centre); each extra Fortress adds +90cm range and +8 lance shots. While charging, any ordnance or escorts touching the template are immediately destroyed. A capital ship may disrupt the charge by touching the template, taking 8 unbraceable shield-ignoring lance shots per charging Fortress; if it does, each Fortress takes D6 hits, cannot move or shoot next turn, and must recharge.  
Open · bases game.js:5022; disrupt game.js:5734; fortresses game.js:7185

### Minefield (Rulebook p.67)

**L115** Covers a D3x5cm by D3x5cm area, placed with at least one edge within 15cm of a tabletop feature (not in a planet's gravity well); treated as an asteroid field except as follows. In the owner's ordnance phase, roll a D6 for each enemy ship within 30cm of an edge (but outside the field): on a 5+ it is detected, and the owner may place one mine marker touching the field's edge per detected ship. Roll separately for each enemy ship inside the field; on a 5+ it is immediately hit by a mine (in addition to normal asteroid-field damage). Add +1 to detection rolls against ships on All Ahead Full special orders, and subtract 1 from rolls against escorts and ships on Burn Retros orders (meaning that escorts on Burn Retros orders cannot be detected). A minefield may be fired on like an asteroid field: while it has at least one blast marker in contact, subtract 1 from detection rolls, and in each end phase remove D6 blast markers touching it (in addition to normal removal).  
Open · detected game.js:7089; except game.js:2739; separately game.js:2980

### Orbital Mine (Rulebook p.67)

**L119** Follows the normal mine rules (Rulebook p.27). Mines purchased as defences always start the game on the table within the gravity well of a planet, and will activate as soon as an enemy ship enters the battlefield. Mines purchased as defences will award an opponent victory points when the markers are removed, regardless of whether the mines were detonated or destroyed.  
Open · enters game.js:2756; rulebook game.js:707, game.js:2468; rules game.js:5983, game.js:6937

## 07_chaos.md

### Chaos (Imperium p.23-53)

### Faction Rules

**L7**  ·  D3  ·  Torpedo Type  ·   
Open · torpedo game.js:31, game.js:267

**L9**  ·  1  ·  Seeking Torpedoes\*  ·   
Open · seeking game.js:886, game.js:4073

**L10**  ·  2  ·  Melta Torpedoes\*  ·   
Open · melta game.js:886, game.js:3735

**L11**  ·  3  ·  Vortex Torpedoes\*  ·   
Open · vortex game.js:886, game.js:3735

**L13** \*Usable only once per game.  
Open · no distinctive search term, inspect manually

**L15** **Marks of Chaos.** One per capital ship; a squadron may only mix same-mark or unmarked ships. Costs (from the fleet lists): Chaos Undivided 25 pts, every other Mark 15 pts each.  
Open · undivided game.js:1090, game.js:3124; capital game.js:537, game.js:571; other game.js:534, game.js:1332

**L17** **Chaos Undivided** (Warmaster or Lord only): once per game, before a Leadership test or command check, the whole fleet may use the marked ship's Leadership until the end of the turn.  
Open · warmaster musterRules.js:4; whole game.js:3171, game.js:3196; undivided game.js:1090, game.js:3124

**L19** **Khorne:** the marked ship always doubles its troop rating.  
Open · doubles game.js:1091, game.js:2001; khorne game.js:1091, game.js:1245; troop game.js:650, game.js:1091

**L21** **Nurgle:** the marked ship gains +1 hit.  
Open · nurgle game.js:1092, game.js:1245; marked game.js:2290, game.js:2299

**L23** **Slaanesh:** all enemy ships and squadrons within 15cm suffer -1Ld (not cumulative across marked ships).  
Open · suffer game.js:6123; slaanesh game.js:1093, game.js:1245; squadrons game.js:714, game.js:1632

**L25** **Tzeentch:** the marked ship may re-roll any result it suffers or inflicts on the Critical Hits table, including from hit-and-run raids; the second result stands, even if worse.  
Open · including game.js:2733; worse game.js:3143; suffers game.js:1094, game.js:3117

**L27** **Chaos Space Marines** (taken by capital ships; uses the Space Marine faction rules):  
Open · rules game.js:5983, game.js:6937; taken game.js:1268, game.js:2945; marine game.js:73, game.js:78

**L29** **Veterans of the Long War:** use the Astartes column of the Leadership Tables (Appendix 4, p.230); a Warmaster or Lord instead adds +1 to a fixed Leadership (max 10).  
Open · warmaster musterRules.js:4; astartes game.js:503, game.js:6166; instead game.js:2978, game.js:6123

**L31** **Champions of the Dark Gods:** use the Space Marine boarding, hit-and-run, planetary-assault, and teleport-assault rules (battleships count as battle barges, other ships as strike cruisers; the honour guard uses Chaos Terminators). This replaces the normal Chaos crew bonus.  
Open · terminators game.js:1234; rules game.js:5983, game.js:6937; replaces tauEmpire.js:20, tauEmpire.js:21

**L33** **Chaos Terminators:** a teleport attack rolls 3D6 and chooses two results (both keep the +1 CSM hit-and-run bonus).  
Open · terminators game.js:1234; chooses game.js:675, game.js:2241; results game.js:5129, game.js:5160

**L35** **Stormbird Gunships:** multi-role attack craft (fighter / bomber / assault boat) with a 4+ resilient save (speed 20cm). Any Chaos Space Marine vessel may replace its existing attack craft with Stormbirds, reducing its launch capacity by half (rounding up); a ship that does so may not launch any other type of attack craft. Stormbirds benefit from the normal +1 bonus Chaos Space Marines add to their hit-and-run raids.  
Open · resilient game.js:4512, game.js:4775; vessel game.js:6090, game.js:6407; bomber game.js:1006, game.js:4512

**L37** **Daemonships.** Where its fleet list allows, a Chaos fleet may upgrade capital ships to daemonships, one per full 1000pts in the fleet. An upgraded ship keeps its normal profile and refits but must operate alone and may never be squadroned. Upgrade cost by size: Battleship +50, Grand Cruiser +30, Heavy Cruiser or Cruiser +25.  
Open · keeps game.js:3944; squadroned game.js:599; upgrade game.js:1389

**L39** **Daemonic Crew:** a daemonship cannot embark a Chaos Warmaster or Chaos Lord, even if it is the largest ship in the fleet. Likewise, a daemonship cannot be given a Chaos Space Marine crew.  
Open · largest game.js:577; warmaster musterRules.js:4; daemonship game.js:1234, game.js:1567

**L41** **Immaterial Predator:** Daemonships may never score assault points or be given an Exterminatus armament.  
Open · exterminatus game.js:730, game.js:1576; never game.js:3533, game.js:6489; armament game.js:2962, game.js:3731

**L43** **Chariot of the Gods:** may take one Mark of Chaos, bought as normal, but the Mark cannot affect enemies while the ship is spectral or haunting.  
Open · cannot game.js:534, game.js:1111; haunting game.js:1298, game.js:6113; normal game.js:2001, game.js:2590

**L45** **In campaigns:** does not put in for repairs between battles; it regains lost hits only when returning from haunting (below).  
Open · below game.js:2877, game.js:2911; between game.js:2632, game.js:7089; returning game.js:1503, game.js:1506

**L47** **Phantoms of the Warp:** all daemonships begin off the table and enter play only by warp translation.  
Open · begin game.js:2362, game.js:5760; translation game.js:6137, game.js:6138; enter game.js:5, game.js:729

**L49** **Warp Translation:** on any of your turns, at the end of the movement phase, pick any capital ship on the table (friend or foe) and roll a D6. On 2+ the daemonship arrives within 20cm of it facing any way; on a fail it stays in the Warp another turn. It arrives spectral, and ignores ordnance and celestial phenomena as it is placed.  
Open · ignores game.js:7088; arrives game.js:7155, docks.js:214; celestial game.js:2598, game.js:2685

**L51** **Spectral daemonships:** only partly real. Enemy vessels within 15cm suffer -1Ld at all times (not cumulative between daemonships). Otherwise it can neither affect the enemy (including with its Mark) nor be harmed or interacted with in any way, including by fire criticals: no ordnance, mines, special orders, celestial effects, or repairs, only movement and turning. A daemonship may remain in this spectral form for as long as desired.  
Open · including game.js:2733; remain game.js:7161; suffer game.js:6123

**L53** **Materialising:** at the end of any movement phase after it arrives, and never while in base contact with an enemy, it may become solid with no roll. It then takes a Leadership test; on a fail its armament works at half effectiveness until the end of the turn. A ship that does so may not use any special orders until the end of its next turn (including Brace for Impact). Once solid it is a normal vessel, affected by ordnance and phenomena it contacts. If it materialises in an asteroid field, it may attempt to avoid damage by taking a leadership test as normal.  
Open · including game.js:2733; materialises game.js:6133; arrives game.js:7155, docks.js:214

**L55** **Haunting:** on any of your turns, at the end of movement, a daemonship (spectral or solid) may return to the Warp; it is removed like a disengaged ship and may re-enter later by warp translation. While haunting it is again vulnerable to fire criticals, but repairs critical damage on 4+ rather than only 6. If it returns with fewer than its starting hits, roll a D6, adding +1 if it is a battleship and +1 per full turn spent haunting: 1-3 no effect; 4-5 regain 1 hit; 6 regain 2 hits (never above its starting maximum). A daemonship crippled at any point counts as crippled for victory points whatever its final hits. It may use Reload Ordnance and Brace for Impact in the Warp with no Leadership bonus to the enemy, and otherwise counts as disengaged, including for victory points if the game ends while it is haunting.  
Open · above game.js:6443; effect game.js:2980; fewer game.js:6162

**L57** **Arcs:** each bracket is one weapon mount at the listed FP or S. (L), (R) = two mounts, one per side, firing separately. (L/F/R) = one mount that can fire into any of those arcs, at one target.  
Open · listed game.js:6917; separately game.js:2980; firing game.js:1802, game.js:6123

### Battleships

**L61**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Grand Cruisers

**L70**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Heavy Cruisers

**L79**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Cruisers

**L88**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Light Cruisers

**L98**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Raiders & Escorts

**L106**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Special Ships

**L115**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

**L124** *\*Ships of the Imperium prints 430pts on the Terminus Est's profile page and 420pts in both fleet lists. This booklet uses 420.*  
Open · booklet game.js:31; imperium game.js:552, game.js:655; profile game.js:2, game.js:9

**L126** \*\*Slaverer: older sources name the World Eaters’ battleship the Conqueror. In the Horus Heresy novels, the Conqueror was changed to Angron’s personal Gloriana-class flagship, a class far larger than standard battleships like the Imperial Emperor class or Chaos Despoiler class.  
Open · despoiler game.js:866; personal game.js:2021; sources game.js:4286, game.js:4288

### Chaos Ship Special Rules

### The Planet Killer (Imperium p.24)

**L132** Ponderous (no Come to New Heading). A one-of-a-kind vessel, usually the objective of a special scenario rather than a general-engagement ship. Scenario variants (Imperium p.24):  
Open · variants game.js:1130, game.js:1131; vessel game.js:6090, game.js:6407; engagement game.js:710, game.js:732

**L134** *Raiders*: the Chaos fleet defends the Planet Killer. Instead of the normal victory conditions, the attacker must cripple or destroy it.  
Open · defends game.js:1575, game.js:2268; cripple game.js:735, game.js:2339; instead game.js:2978, game.js:6123

**L136** *Surprise Attack*: the defending Chaos fleet is stationed around the Planet Killer instead of orbiting a world. The defender pays no points for it, but it starts the battle on standby like the other defending vessels: it cannot move or shoot until active, though its turrets and shields work as normal. The attacker must cripple the Planet Killer to win.  
Open · around game.js:6297; defending docks.js:16; cripple game.js:735, game.js:2339

**L138** *Convoy*: the Planet Killer counts as eight transports. If it moves off the opposite table edge undamaged, the Chaos player wins. If it is crippled before it escapes it is a marginal attacker win and if it is destroyed the attacker gains a major win.  
Open · major game.js:6084; player game.js:7011; opposite game.js:737, game.js:2267

**L140** *Exterminatus*: If the Chaos fleet is the attacker, it may include the Planet Killer instead of using modified exterminators (deducting its cost from the fleet's allowed points limit as normal). The Planet Killer does not require any refits or lose any of its weapons to count as an exterminator, but if the Armageddon Gun is permanently disabled (including if the Planet Killer is crippled) then it can no longer act as an exterminator and the Chaos player loses the battle automatically!  
Open · automatically game.js:6078; include game.js:3813; including game.js:2733

**L142** *Armageddon Gun* (90cm, Front): fires only straight ahead along the ship's spine. It cannot fire while crippled or while on All Ahead Full, Burn Retros, or Brace for Impact.  
Open · spine game.js:1130, game.js:1162; cannot game.js:534, game.js:1111; retros game.js:1068, game.js:1085

**L144** **Firing:** place the nova cannon template so that it is touching the Planet Killer's stem, then move it 90cm directly ahead. A ship whose base the central hole passes over takes D6 automatic hits; any other ship the template crosses takes 1 hit. Shields and defences apply as normal; all ordnance the template touches is removed.  
Open · central game.js:2290; whose game.js:4493; apply game.js:2352, game.js:6246

**L146** **Blocked fire:** it cannot fire through obstacles or celestial phenomena that block line of sight (planets, moons, asteroid fields). If the template contacts one it stops there and D6 blast markers are placed at the contact point (the obstacle survives).  
Open · survives game.js:4785; celestial game.js:2598, game.js:2685; sight game.js:831, game.js:4175

**L148** **Exterminating a planet:** to exterminate a planet, the Planet Killer must enter low orbit to fire a planet-killing shot like other vessels, but it does not have to approach within 45cm of the table edge or roll a 4+ to destroy the planet: instead, it must simply hit the planetary table edge with the Armageddon Gun's template. On the low-orbit table, the Armageddon Gun only has a range of 60cm instead of its usual 90cm.  
Open · instead game.js:2978, game.js:6123; killer game.js:112, game.js:735; template game.js:4174, game.js:4222

**L150** **Recharge:** reload with Reload Ordnance orders. On a double 6 it malfunctions (a critical hit on the Planet Killer, and the gun is useless for the rest of the battle); on any other double it may fire only once more, then shuts down for the battle. Torpedoes and the gun can be reloaded on one command check (this does not remove the malfunction risk). If only the torpedoes need to be reloaded, you may do so without any danger to the Armageddon Gun.  
Open · malfunction game.js:2344; reloaded game.js:3170, game.js:5315; danger game.js:4269, game.js:4277

### Chaos Space Hulk (Imperium p.44-45)

**L154** A Chaos fleet of any size may include one, and it must be the flagship. It cannot be fielded alongside the Planet Killer, an activated Blackstone Fortress, or any other must-be-flagship ship (Terminus Est, Scion of Prospero, and so on), and it may not take Chaos Marks (other ships still can). It counts as one of the fleet's battleships, and a fleet with one may include at most two more battleships. No minimum-points or ship prerequisite; it may be taken alone or with only escorts (cruiser ratios for adding battleships alongside it are covered under fleet-building).  
Open · include game.js:3813; activated game.js:429, game.js:720; minimum game.js:579, game.js:1027

**L156** **Leadership & orders:** -1 to starting Leadership, applied after all other modifiers (including an embarked Lord/Warmaster or Chaos Space Marines). May not use Burn Retros or Come to New Heading. May use All Ahead Full only to start a ram (no extra speed); as a defence it rolls 3D6 for the Ld check to ram a non-defence unit.  
Open · including game.js:2733; starting biofit.js:56; warmaster musterRules.js:4

**L158** **Ordnance:** doubles its launch-bay strength for the fleet's launch limit.  
Open · doubles game.js:1091, game.js:2001; strength game.js:3702, game.js:3706

**L160** **Movement:** moves exactly 10cm straight each turn, never slowed by blast markers or damage. May turn up to 45° only at the end of the move and only every second movement phase.  
Open · never game.js:3533, game.js:6489; slowed game.js:3416, game.js:3420; movement game.js:1963, game.js:2451

**L162** **Gravity wells:** if it ends its move inside a planet's or moon's gravity well it may make one 45° turn toward that body, even if it already turned this phase. It also creates its own gravity well reaching 5cm from its base, affecting other ships like a planet's; ships may take a stationary orbit and move with the hulk until they break orbit.  
Open · wells game.js:943; turned game.js:2501, game.js:5776; stationary game.js:3380, game.js:3409

**L164** **Damage:** counts as a defence for gunnery and ramming, but is not a support or planetary-defence unit. Never crippled; it functions until completely destroyed.  
Open · ramming game.js:2922, game.js:2927; never game.js:3533, game.js:6489; gunnery game.js:999, game.js:1084

**L166** **Critical hits:** use the Chaos Space Hulk Critical Hits table (p.224), not the normal table; results cannot be repaired, and no characteristic is reduced below zero, but apply as much of each penalty as possible. A penalty to a random value (such as FP 2D6+6) is included in the roll, treating results of zero or less as zero; if no non-zero result is possible, the characteristic counts as reduced to zero and takes no further penalties. If a result cannot be applied, repeat the table's process until a valid result is found.  
Open · reduced game.js:6483; apply game.js:2352, game.js:6246; below game.js:2877, game.js:2911

**L168** **Catastrophic damage:** at 0 damage, roll on the Catastrophic Damage table: drifting and blazing hulk results are unchanged (including any required movement); a plasma drive overload tears it apart into an asteroid field D3x5cm by D3x5cm (no damage to nearby ships); a warp drive implosion replaces it with a warp rift (ships caught are affected immediately).  
Open · catastrophic game.js:3043; including game.js:2733; overload game.js:3566

### Scion of Prospero, Thousand Sons Battle Barge (Imperium p.47)

**L172** Ponderous (no Come to New Heading). Unique: at most one per fleet, and it must be the flagship with a Warmaster aboard (a Chaos Lord instead if the Planet Killer is also present). It cannot join a fleet containing Mark of Nurgle vessels unless Abaddon leads the fleet.  
Open · unique game.js:563; warmaster musterRules.js:4; unless game.js:649, game.js:950

**L174** **Chosen of Tzeentch:** carries the Mark of Tzeentch for free and may take no other Mark.  
Open · tzeentch game.js:1094, game.js:1245; chosen game.js:1234, game.js:1348; other game.js:534, game.js:1332

**L176** **Vortex of Chaos:** at the end of each movement phase, place a blast marker in contact with every other vessel, friend or foe, within 15cm.  
Open · vessel game.js:6090, game.js:6407; vortex game.js:886, game.js:3735; contact game.js:2203, game.js:2260

**L178** **Vagaries of Fate:** comes with one free re-roll, usable only for its own command checks. Whenever that re-roll, or any re-roll made by its embarked commander, is failed, the ship suffers 1 point of damage.  
Open · checks game.js:964; suffers game.js:1094, game.js:3117; comes game.js:2052, game.js:2785

### Wage of Sin, Emperor's Children Battle Barge (Imperium p.49)

**L182** Ponderous (no Come to New Heading). Unique: at most one per fleet; must be the flagship with a Warmaster aboard (a Chaos Lord if the Planet Killer is present). It cannot join a fleet containing Mark of Khorne vessels unless Abaddon leads it (World Eaters and Emperor's Children enmity).  
Open · unique game.js:563; warmaster musterRules.js:4; unless game.js:649, game.js:950

**L184** **Chosen of Slaanesh:** carries the Mark of Slaanesh for free and may take no other Mark.  
Open · slaanesh game.js:1093, game.js:1245; chosen game.js:1234, game.js:1348; other game.js:534, game.js:1332

**L186** **Emperor's Children Crew:** always counts as having a Chaos Space Marine crew.  
Open · emperor game.js:442, game.js:827; always game.js:560, game.js:567; children game.js:5997, game.js:6002

### Terminus Est, Death Guard Battle Barge (Imperium p.51)

**L190** Ponderous (no Come to New Heading). Unique: at most one per fleet; must be the flagship with a Warmaster aboard (a Chaos Lord if the Planet Killer is present). It cannot join a fleet containing Mark of Tzeentch vessels unless Abaddon leads it.  
Open · unique game.js:563; warmaster musterRules.js:4; unless game.js:649, game.js:950

**L192** **Chosen of Nurgle:** carries the Mark of Nurgle for free (already included in its profile) and may take no other Mark.  
Open · included game.js:673, biofit.js:66; nurgle game.js:1092, game.js:1245; chosen game.js:1234, game.js:1348

**L194** **Death Guard Crew:** counts as having Chaos Space Marines and Chaos Terminators at no extra cost.  
Open · terminators game.js:1234; counts game.js:603, game.js:1592; death game.js:3561, game.js:3562

**L196** **Hives of Nurgle:** the side batteries (30cm FP14) work as macrobatteries; after the ship moves, you may place one blast marker anywhere along its path per functioning hive (up to 2).  
Open · nurgle game.js:1092, game.js:1245; anywhere game.js:36, game.js:4105; after game.js:726, game.js:1020

**L198** **Miasma of Pestilence:** enemies firing at it from within 15cm gain no left column-shift, and all ordnance attacking it counts as passing through blast markers.  
Open · pestilence game.js:859; attacking game.js:560, game.js:2978; firing game.js:1802, game.js:6123

### Slaverer, World Eaters Battle Barge (Imperium p.53)

**L202** Ponderous (no Come to New Heading). Unique: at most one per fleet. Unlike the other barges it need not be the flagship unless it is the most expensive vessel present. It cannot join a fleet containing Mark of Slaanesh vessels unless Abaddon leads it.  
Open · expensive game.js:1627; unique game.js:563; unlike expedition.js:29

**L204** **Chosen of Khorne:** carries the Mark of Khorne for free and may take no other Mark.  
Open · khorne game.js:1091, game.js:1245; chosen game.js:1234, game.js:1348; other game.js:534, game.js:1332

**L206** **Berzerker Horde:** counts as having both a Chaos Space Marine crew and Chaos Terminators, and may re-roll its boarding action results (the second roll stands, even if worse).  
Open · terminators game.js:1234; worse game.js:3143; results game.js:5129, game.js:5160

**L208** **Improved Thrusters: +D6cm on All Ahead Full**.  
Open · improved game.js:1013, game.js:1072; thrusters game.js:1071, game.js:2006; ahead game.js:560, game.js:726

**L210** **Defiant Rage:** The Conqueror must take a Ld test on 3D6 if it becomes crippled by enemy shooting. On a pass it is crippled normally; on a fail it instead gains +5cm Speed, auto-passes all leadership tests to check course when ramming, and its armaments drop to 25% effectiveness (rather than being halved). This effect lasts until the ship or squadron that crippled the Conqueror is destroyed, at which point the Conqueror is treated like any other crippled vessel.  
Open · effect game.js:2980; lasts game.js:4472; normally game.js:6445

### Warmaster Abaddon the Despoiler (Imperium p.56)

**L214** A 13th Black Crusade fleet of 1000+pts may be led by Abaddon (Ld10) for 195pts, and he must ride the Planet Killer if it is present.  
Open · killer game.js:112, game.js:735; black game.js:212, game.js:449; crusade game.js:503, game.js:607

**L216** **Supreme Leadership:** Ld10; the fleet may re-roll one command check or Leadership test per turn as a fleet-commander re-roll. These re-rolls cannot be saved between turns, replace any normal fleet-commander re-rolls, and no extra re-rolls may be bought for him.  
Open · between game.js:2632, game.js:7089; these game.js:6494, tauEmpire.js:20; cannot game.js:534, game.js:1111

**L218** **Lord of the Black Legion:** his vessel automatically has a Chaos Space Marine crew at no cost, and his retinue, the Bringers of Despair (counting as Chaos Terminators), doubles his ship's troop rating.  
Open · automatically game.js:6078; despair game.js:838; terminators game.js:1234

**L220** **"You Have Failed Me for the Last Time...":** if his re-roll is used on a command check or Leadership test and the roll fails a second time: aboard his own ship, it takes 1 point of damage; otherwise, in his next shooting phase his ship must direct at least half its gunnery and lance firepower at the offending ship or squadron (resolved as if it were enemy). Survivors of his wrath gain +1Ld for the rest of the game, once per ship or squadron. If the object of his wrath is not in range or fire arc of any of his weapons, Abaddon will simply leave them to their fate: they do not gain any bonus leadership and may no longer benefit from Abaddon's re-rolls for the rest of the game.  
Open · resolved game.js:3094, game.js:4735; firepower game.js:560, game.js:4003; gunnery game.js:999, game.js:1084

### Fleet Composition (Incursion, Crusade, Renegades & God-Dedicated Fleet Lists)

**L224** The Chaos lists share the structure below; each then sets its ships and a few distinctive rules. See the Chaos Ship Special Rules for what the Marks of Chaos, daemonships, and Abaddon do.  
Open · below game.js:2877, game.js:2911; rules game.js:5983, game.js:6937; share game.js:1120, game.js:5116

### Shared structure:

**L228** **Fleet commander:** 0-1 Chaos Lord or Warmaster (on the most expensive capital ship, required at 750+ pts): Chaos Lord (Ld8) 50, Chaos Warmaster (Ld9) 75; one free re-roll, up to two more (25/50).  
Open · expensive game.js:1627; warmaster musterRules.js:4; required game.js:601, game.js:602

**L230** **Secondary:** any capital ship except the commander's may be led by an Aspiring Champion (Ld +1, max 9) 30, who may buy one re-roll +15, usable only for his own ship or squadron.  
Open · except game.js:2739; secondary game.js:1070, game.js:1130; commander game.js:549, game.js:1401

**L232** **Ordnance:** Chaos attack craft follow the normal rules for their type, and any vessel with torpedo tubes is armed with both ordinary and boarding torpedoes. Any capital ship armed with torpedoes may be equipped with either short burn torpedoes, guided torpedoes, or barrage bombs (choose only one) for +5 points per point of its torpedo strength. Alternatively, for +50 points it may be given anointed munitions (rolled at the start of the game: see Anointed Munitions in the Chaos faction rules). Up to two cruisers or heavy cruisers in the fleet may replace all of their launch bays with mine launchers for +5 points per bay replaced.  
Open · anointed game.js:6246; replaced mineFits.js:11; rules game.js:5983, game.js:6937

**L234** **Ratios:** battleships one per three cruisers, grand cruisers one per three cruisers, heavy cruisers one per two cruisers, cruisers any number.  
Open · battleships game.js:563, game.js:607; grand game.js:142, game.js:185

### Incursion Fleet List (Imperium p.54)

**L238** A lighter raiding force with the fewest options and no light cruisers. Marks of Chaos: any vessel led by a Chaos Lord, Chaos Warmaster, or aspiring champion may choose a single Mark of Chaos: Undivided 25 (Chaos Lord or Warmaster's vessel only), Slaanesh, Nurgle, Khorne, or Tzeentch 15 each. Reserves: a Chaos Incursion fleet may take reserves from the 13th Black Crusade or Chaos Renegades fleet lists, but not the Planet Killer or a space hulk.  
Open · warmaster musterRules.js:4; raiding game.js:626, game.js:5442; vessel game.js:6090, game.js:6407

**L240**  ·  Section  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L242**  ·  Battleships  ·  Despoiler 390, Desolator 300  ·   
Open · despoiler game.js:866; battleships game.js:563, game.js:607; desolator game.js:286, game.js:433

**L243**  ·  Grand Cruisers  ·  Repulsive 230  ·   
Open · repulsive game.js:142, game.js:433; grand game.js:142, game.js:185

**L244**  ·  Heavy Cruisers  ·  Styx 260, Hades 200, Acheron 190  ·   
Open · acheron game.js:65, game.js:433; hades game.js:62, game.js:433

**L245**  ·  Cruisers  ·  Devastation 190, Carnage 180, Murder 170, Slaughter 165  ·   
Open · devastation game.js:245, game.js:433; slaughter game.js:296, game.js:433; carnage game.js:291, game.js:433

**L246**  ·  Escorts (squadrons of 2-6)  ·  Idolator 45, Infidel 40, Iconoclast 25  ·   
Open · squadrons game.js:714, game.js:1632; iconoclast game.js:174, game.js:433; idolator game.js:302, game.js:433

### 13th Black Crusade Fleet List (Imperium p.55-56)

**L250** Chaos in all its forms; adds Abaddon, the dedicated battleships, the Planet Killer, and daemonships.  
Open · forms game.js:607, game.js:2484; killer game.js:112, game.js:735; battleships game.js:563, game.js:607

**L252**  ·  Section  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L254**  ·  Fleet commander  ·  also Abaddon the Despoiler (Ld10) 195 (fleet 1000+pts; must ride the Planet Killer if present)  ·   
Open · despoiler game.js:866; killer game.js:112, game.js:735; commander game.js:549, game.js:1401

**L255**  ·  Battleships  ·  Despoiler 390, Desecrator 365, Desolator 300, Relictor 300; dedicated: Scion of Prospero 450, Wage of Sin 420, Terminus Est 420\*, Slaverer 400  ·   
Open · despoiler game.js:866; battleships game.js:563, game.js:607; desolator game.js:286, game.js:433

**L256**  ·  Grand Cruisers  ·  Retaliator 275, Nephilim 250, Repulsive 230, Executor 210  ·   
Open · repulsive game.js:142, game.js:433; grand game.js:142, game.js:185

**L257**  ·  Heavy Cruisers  ·  Styx 260, Hecate 230, Hades 200, Acheron 190  ·   
Open · acheron game.js:65, game.js:433; hades game.js:62, game.js:433

**L258**  ·  Cruisers  ·  Devastation 190, Carnage 180, Inferno 180, Murder 170, Slaughter 165  ·   
Open · inferno game.js:145, game.js:280; devastation game.js:245, game.js:433; slaughter game.js:296, game.js:433

**L259**  ·  Light Cruisers (0-6)  ·  Fanatic 125, Schismatic 125, Heretic 120  ·   
Open · schismatic game.js:150, game.js:433; fanatic game.js:148, game.js:433; heretic game.js:152, game.js:433

**L260**  ·  Special  ·  (0-1) The Planet Killer 505 (fleet 1000+pts; counts as a battleship for fleet requirements and restrictions); (0-1) Chaos Space Hulk 650 (if taken, it must be the fleet flagship)  ·   
Open · killer game.js:112, game.js:735; taken game.js:1268, game.js:2945; counts game.js:603, game.js:1592

**L261**  ·  Escorts (squadrons of 2-6)  ·  Idolator 45, Infidel 40, Havoc 35, Iconoclast 25  ·   
Open · squadrons game.js:714, game.js:1632; havoc game.js:154, game.js:433; iconoclast game.js:174, game.js:433

**L263** **Marks of Chaos:** one of each may be bought, each on a different capital ship: Mark of Chaos Undivided 25 (on the Chaos Lord or Warmaster's ship only); Mark of Slaanesh / Nurgle / Khorne / Tzeentch 15 each. **Crusade extras:** any capital ship except a daemonship may take a Chaos Space Marine crew +35; one capital ship per full 1000 points (except light cruisers) may be upgraded to a daemonship. Vessels equipped with Stormbird gunships may not buy mine launchers. Reserves: a 13th Black Crusade fleet may take reserves from the Chaos Incursion and Chaos Renegades fleet lists (except space hulks). The Terminus Est is costed at 420pts in this booklet.  
Open · booklet game.js:31; except game.js:2739; warmaster musterRules.js:4

### Renegades Fleet List (Imperium p.57)

**L267**  ·  Section  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L269**  ·  Battleships  ·  Despoiler 390, Desecrator 365, Desolator 300, Relictor 300; (0-1) Chaos Space Marine Battle Barge 440  ·   
Open · despoiler game.js:866; battleships game.js:563, game.js:607; barge game.js:73, game.js:215

**L270**  ·  Grand Cruisers  ·  Retaliator 275, Nephilim 250, Repulsive 230, Executor 210  ·   
Open · repulsive game.js:142, game.js:433; grand game.js:142, game.js:185

**L271**  ·  Heavy Cruisers  ·  Styx 260, Hecate 230, Hades 200, Acheron 190  ·   
Open · acheron game.js:65, game.js:433; hades game.js:62, game.js:433

**L272**  ·  Cruisers  ·  Devastation 190, Carnage 180, Inferno 180, Murder 170, Slaughter 165; Chaos Space Marine Strike Cruiser 145 (one per 500pts or portion thereof)  ·   
Open · thereof game.js:650; portion game.js:3932, game.js:3935; inferno game.js:145, game.js:280

**L273**  ·  Light Cruisers (0-6)  ·  Fanatic 125, Schismatic 125, Heretic 120  ·   
Open · schismatic game.js:150, game.js:433; fanatic game.js:148, game.js:433; heretic game.js:152, game.js:433

**L274**  ·  Escorts (squadrons of 2-6)  ·  Idolator 45, Infidel 40, Havoc 35, Iconoclast 25  ·   
Open · squadrons game.js:714, game.js:1632; havoc game.js:154, game.js:433; iconoclast game.js:174, game.js:433

**L276** **Marks of Chaos:** any vessel with a Chaos Space Marine crew, or led by a Chaos Lord, Warmaster, or aspiring champion, may take one, Undivided 25 (Lord/Warmaster's ship only), Slaanesh/Nurgle/Khorne/Tzeentch 15 each. **Chaos Space Marine crews:** One capital ship for every full 750 points in your fleet may have a Chaos Space Marine crew for +35 points (except battle barges and strike cruisers). Chaos Space Marine battle barges and strike cruisers use the Space Marine faction rules, except that they are Chaos ships with Chaos Space Marine crews, not allies of convenience, and may take any upgrades shown in their profile or this fleet list. Chaos Space Marine battleships, battle barges, grand cruisers, and strike cruisers may also have Chaos Terminators for +25 points. **Imperial Renegades:** for every full 750 points the fleet may include up to six escorts and/or one cruiser (worth up to 185pts) from the Imperial Navy Bastion or Armageddon Sector lists. They count as Chaos ships in all respects and may be squadroned normally, but renegade cruisers subtract 1 from their rolled Leadership (recently turned traitor), and they do not count against the fleet's reserves allowance. Special: (0-1) Chaos Space Hulk 650; if included, it must be your commander's flagship. Reserves: a Chaos Renegades fleet may take reserves from the 13th Black Crusade and Chaos Incursion fleet lists, but not the Planet Killer or a space hulk.  
Open · except game.js:2739; include game.js:3813; normally game.js:6445

### God-Dedicated Fleets (Imperium p.58-61)

**L280** The Pleasure Fleet of Slaanesh, Plague Fleet of Nurgle, Berzerker Fleet of Khorne, and Infinite Fleet of Tzeentch each use the 13th Black Crusade list's commanders, ship allowances, and ordnance, with these changes: they cannot take Abaddon, the Planet Killer, or the Chaos Space Hulk; of the dedicated battleships they may take only their own god's (Slaanesh: Wage of Sin; Nurgle: Terminus Est; Khorne: Slaverer; Tzeentch: Scion of Prospero); any capital ship may be given a Chaos Space Marine crew for +35 points, and for an extra +25 points any battleship or grand cruiser with Chaos Space Marines may be given Chaos Terminators; the only Mark available is their own god's, which any vessel with a Chaos Space Marine crew or led by a Chaos Lord, Chaos Warmaster, or aspiring champion may take for +15 points; and one capital ship per full 1000 points (except light cruisers) may be upgraded to a daemonship. Each also gains extra boons of its god, and a Reserves & Allies rule: the fleet neither gives nor takes reserves or allies, and always treats ships bearing the rival god's Mark as enemy vessels (Slaanesh against Khorne, Nurgle against Tzeentch).  
Open · except game.js:2739; plague game.js:868; terminators game.js:1234

**L282** **Pleasure Fleet of Slaanesh.** *Veil of Lust* (+20) on a Mark-of-Slaanesh capital ship: enemies firing gunnery at it suffer an automatic right column shift. *Siren's Summon* (+25, up to two Mark-of-Slaanesh ships, which may be daemonships): enemy vessels within 15cm cannot use special orders or take any Leadership test (including Brace for Impact), and a forced test auto-fails.  
Open · including game.js:2733; suffer game.js:6123; which game.js:7156

**L284** **Plague Fleet of Nurgle.** *Miasma of Pestilence* (+10) on a Mark-of-Nurgle capital ship: enemies within 15cm gain no left column shift against it, and all ordnance attacking it counts as passing through blast markers. *Plague Arks* (+5, up to three Mark-of-Nurgle ships): a ship that boards or is boarded by a Plague Ark suffers an automatic Plague critical hit (resolved as a Fire critical, but a ship it destroys does not keep burning and rolls no Catastrophic Damage).  
Open · catastrophic game.js:3043; pestilence game.js:859; plague game.js:868

**L286** **Berzerker Fleet of Khorne.** *The Berzerker Tide*: any Mark-of-Khorne ship boarding may inflict D3 extra critical hits (then no special orders until end of its next turn); any Mark-of-Khorne ship with a launch bay within 20cm of an enemy ship or ordnance may launch up to D3 extra attack-craft markers (then cannot launch next turn).  
Open · khorne game.js:1091, game.js:1245; cannot game.js:534, game.js:1111; special game.js:908, game.js:1589

**L288** **Infinite Fleet of Tzeentch.** *Warp Beasts* (+25, up to two Mark-of-Tzeentch ships, which may be daemonships): once per game, inflict an automatic D6 damage on one enemy within 15cm, ignoring shields and defences (braceable). *Strands of Fortune* (+25) on a commander: spend once to turn one failed re-roll for its own ship or squadron into an automatic success.  
Open · ignoring game.js:1320; which game.js:7156; automatic game.js:3122, game.js:5328

## 08_dark-eldar.md

### Dark Eldar (Xenos p.2-13)

### Faction Rules

**L5** Source book: *BFG:XR - Ships of the Xenos*, "The Dark Eldar in Battlefleet Gothic", "Dark Eldar Weapons", "Dark Eldar Upgrades" and "Critical Hits". Printed pp.4-6 (PDF pp.8-10). Reminder: for this book, printed page + 4 = PDF page.  
Open · upgrades game.js:1234, game.js:6425; source game.js:1517, game.js:1518; xenos game.js:205, game.js:534

**L7** **A Note on Eldar Rules:** Although they are technically part of the Eldar race, and share many technological similarities with their corsair and craftworld cousins, the Dark Eldar are a wholly separate faction that will only rarely work with others outside their domain. As such, the Dark Eldar do not normally use any of the special rules for Eldar Corsairs or Craftworld Eldar presented elsewhere. Where they do use a similar rule or special effect, it has been re-printed here to avoid any confusion.  
Open · effect game.js:2980; normally game.js:6445; rules game.js:5983, game.js:6937

### Leadership & Movement

**L11** **Dark Eldar Leadership:** Dark Eldar are fiercely competitive and must continuously prove themselves, lest a subordinate find a weakness to exploit. Likewise, they must be wary of their superiors, so that their own scheming goes unnoticed. Dark Eldar vessels generate leadership in the normal way, but due to their fearsome nature, they add +1 to their leadership value, giving a range of 7-10.  
Open · leadership game.js:652, game.js:728; normal game.js:2001, game.js:2590; value game.js:3276, game.js:3752

**L13** **Movement:** Dark Eldar vessels are sleek and agile, bearing numerous arrays of delicate fins and sophisticated manoeuvring systems that make Imperial warships appear leaden by comparison. As such, Dark Eldar ships have no minimum speed and require no movement before they can turn. In addition, they automatically pass command checks to go on *Come to New Heading* special orders. Note that Dark Eldar ships will still be targeted as defences if they move less than 5cm during their turn.  
Open · automatically game.js:6078; checks game.js:964; manoeuvring game.js:1071

### Slave-Taking, Greed and Frenzy

**L17** **Slave-Taking:** All Dark Eldar are prone to take captives, even when doing so is tactically foolish. When any Dark Eldar ship (or a squadron of its attack craft) conducts a hit-and-run attack, you may forgo rolling the result in exchange for immediately scoring +5 victory points. When conducting the special attack from an Impaler Assault Module, you may score D6x5 victory points instead of resolving any hit-and-run raids or critical hits.  
Open · immediately game.js:2248, game.js:4245; captives game.js:2966, game.js:2978; module game.js:2967, game.js:2968

**L19** Note that braced vessels still make a saving throw against slave-taking attacks (an Impaler engaged in slave-taking is always treated as a single attack for this purpose). If the save is passed, the attack earns no victory points.  
Open · throw game.js:1178; passed game.js:3127, game.js:3149; single game.js:1130, game.js:1419

**L21** Additionally, during a boarding action involving a Dark Eldar vessel, the Dark Eldar player scores an extra +5 victory points for each hit inflicted against the opposition. If a 'Bridge Smashed' critical hit is inflicted on an enemy during the boarding action, the Dark Eldar player gains +100 victory points as some of the opponent's command staff is captured. Other critical hit results, including extra damage and so forth, do not award any additional victory points.  
Open · including game.js:2733; player game.js:7011; additional game.js:1076, game.js:7156

**L23** **Insatiable Greed:** The boundless avarice and sadistic aggression displayed by the Dark Eldar belies the desperation with which they must acquire new captives to feed their decaying souls. As such, non-crippled Dark Eldar ships that disengage (for any reason except scenario victory conditions) count as destroyed unless their fleet has scored at least 25% of its own value in victory points.  
Open · except game.js:2739; insatiable game.js:2877; which game.js:7156

**L25** **Pain Frenzy:** Dark Eldar are nigh-universally violent and sadistic. As such, Dark Eldar ships benefit from a +1 crew damage bonus in boarding actions and add +1 to the result of any hit-and-run raids they (or their ordnance) perform.  
Open · frenzy game.js:648, game.js:837; bonus game.js:1211, game.js:1219; their game.js:33, game.js:493

**L27** Additionally, Dark Eldar have a particular penchant for targeting the weak and vulnerable. Against enemy vessels that are crippled, Dark Eldar may re-roll the result of any hit-and-run raid, boarding critical hit, or Impaler critical hit they inflict (taking the second result).  
Open · vulnerable game.js:3724; targeting game.js:1082, game.js:1130; against game.js:498, game.js:1320

### Spectral Plating and the Mimic Engine

**L31** **Spectral Plating:** Dark Eldar vessels are sheathed in interlocking layers of resin-based armour plates studded with reactive forcefield projectors that turn away errant stellar debris. As a result, Dark Eldar ships never risk suffering damage from blast markers or gas clouds, despite being unshielded.  
Open · layers game.js:6855; plating game.js:1928; unshielded game.js:2725

**L33** **The Mimic Engine:** The mimic engine is an insidious invention that allows a Dark Eldar vessel to assume the appearance of another species' ship, thus allowing the Dark Eldar to sneak up on their prey unseen. All Dark Eldar ships are equipped with a mimic engine at no extra cost.  
Open · unseen game.js:871; vessel game.js:6090, game.js:6407; another game.js:34, game.js:720

**L35** After deployment, but before either player has taken their first turn, each ship with a mimic engine may make one basic move up to 15cm. This does not allow a ship to go on special orders before the first turn.  
Open · player game.js:7011; either game.js:2113, game.js:3117; taken game.js:1268, game.js:2945

**L37** In addition, until the end of the first game turn, a mimic engine-equipped ship that remains more than 30cm from any enemy vessel cannot be targeted by enemy shooting. This includes launching torpedoes at the ship, unless the path of the marker would first contact a different enemy target within 30cm. Otherwise, all contact with ordnance is still resolved normally.  
Open · normally game.js:6445; remains game.js:6138; resolved game.js:3094, game.js:4735

**L39** If a mimicking ship fires any weapons, defends itself with turrets, launches any ordnance, or otherwise attacks in any way, it is immediately revealed. Revealed ships lose all benefits of their mimic engines and may be attacked normally. Against Necron and Tyranid fleets, mimic engines do not have any effect (before deployment or otherwise). The advanced sensory systems of their vessels cannot be fooled by such tricks!  
Open · effect game.js:2980; normally game.js:6445; revealed game.js:2492

### Shadowfields

**L43** Dark Eldar vessels are protected by a sophisticated ECM system that produces an eerie and uncertain fog around their ships, through which very little information can be ascertained. Pinpointing the exact location or course of a Dark Eldar vessel behind shadowfields can prove very arduous indeed. Shadowfields do *not* count as shields, but instead provide the following effects:  
Open · around game.js:6297; behind game.js:726; eerie game.js:1785

**L45** **Vs. Gunnery:** Against attacks which make use of the gunnery table, shadowfields force one additional right column-shift in addition to any other column shifts that apply.  
Open · which game.js:7156; additional game.js:1076, game.js:7156; apply game.js:2352, game.js:6246

**L47** In addition, after a ship or squadron with shadowfields is hit by a gunnery weapon, place a 'tracking' mark on that unit (limit once per target per attacking ship or squadron). These marks last until the end of the turn, and are applied even if the hit was saved by bracing. (If you do not have specific tokens on hand, use dice or coins to indicate the number of tracking marks on each unit).  
Open · specific game.js:7112; attacking game.js:560, game.js:2978; shadowfields game.js:648, game.js:3995

**L49** **Vs. Lances & Ordnance:** Against hits (or hit-and-run raids) caused by lances and ordnance, shadowfields provide a 2+ save to represent the attacker failing to acquire its target behind the obscuring darkness. However, for each tracking mark on the unit (see above), the save difficulty increases by 1, to a maximum of 6+, as 'tracer' fire illuminates the ship's location.  
Open · above game.js:6443; behind game.js:726; shadowfields game.js:648, game.js:3995

**L51** **Vs. Ramming & Nova Cannon:** Leadership tests to ram ships protected by shadowfields are taken on an extra +2D6, due to the difficulty of setting an accurate trajectory. Likewise, nova cannon will scatter +1D6cm, even if a 'Hit' is shown on the scatter die (roll the scatter die again to determine the direction).  
Open · ramming game.js:2922, game.js:2927; scatter game.js:4195, game.js:4214; shadowfields game.js:648, game.js:3995

**L53** **Vs. Other Attacks:** Against boarding actions, teleport attacks, catastrophic damage effects, or any other attack type not listed above, shadowfields offer no protection of any kind.  
Open · above game.js:6443; catastrophic game.js:3043; listed game.js:6917

### Dark Eldar Weapons

**L57** **Gunnery Weapons:** Due to their enormous volume of fire, any Dark Eldar weapon that uses the gunnery table gains an automatic left column-shift at all times. This is in addition to any other column-shifts that would apply.  
Open · apply game.js:2352, game.js:6246; automatic game.js:3122, game.js:5328; shifts game.js:2590, game.js:3989

**L59** **Phantom Lances:** A phantom lance functions exactly like a regular lance weapon, but scores one hit on a roll of 4, and two hits on a roll of 5+. For the purpose of saves and other defences, count each hit separately.  
Open · phantom game.js:6123; separately game.js:2980; scores game.js:717, game.js:4763

**L61** **All Ordnance:** All Dark Eldar torpedoes and attack craft are protected by flickerfields, an advanced type of optical force-field which interferes with enemy targeting systems by making it appear that the shielded object "flickers" in and out of existence. As such, enemy turrets add +2 to their hit requirement when rolling to hit Dark Eldar ordnance (except mines), to a maximum of 6+.  
Open · except game.js:2739; which game.js:7156; shielded game.js:1048, game.js:3774

**L63** **Attack Craft:** Dark Eldar fighters are designed to operate far from their mothership, raiding planets even while their base remains at the edge of the system. As such, Raptor fighters have a 4+ resilient save. All other attack craft, such as Razorwing bombers, Slavebringer assault boats, and Voidraven torpedo bombers follow the normal rules for their type. Note that Voidravens launch plasma torpedoes (see below).  
Open · remains game.js:6138; voidravens game.js:357; below game.js:2877, game.js:2911

**L65** **Plasma Torpedoes:** Dark Eldar plasma torpedoes are designed to strip away hull and ignite the vulnerable corridors within their target. They are treated as standard torpedoes that must re-roll missed attacks.  
Open · ignite musterRules.js:14; vulnerable game.js:3724; missed game.js:2974, game.js:4872

**L67** **Leech Torpedoes:** Leech torpedoes are a unique Dark Eldar creation designed to slow down targets of a raiding party. Leech torpedoes roll to hit against an enemy vessel's Armour just like standard torpedoes, however instead of causing any damage, each hit results in an automatic 'Thrusters Damaged' critical result (even for ships that do not have a 'Thrusters Damaged' result on their critical hit table). Do not apply any extra damage from this result.  
Open · party game.js:5442; unique game.js:563; apply game.js:2352, game.js:6246

**L69** **Impaler Assault Modules:** The Impaler Assault Module is an extremely large assault boat used by the Dark Eldar. Mounted on the prow of their vessels, the Impaler carries literally hundreds of assault troops ready to board an enemy ship. As a special attack craft, a Dark Eldar player may not have more Impalers in play than the total Impaler launch capacity of his or her fleet, in the same way that other attack craft are limited by the fleet's launch bays. In addition, Impalers left on the table at the start of the owning player's turn are automatically removed due to lack of fuel.  
Open · automatically game.js:6078; player game.js:7011; module game.js:2967, game.js:2968

**L71** An Impaler has a resilient save of 4+ due to its size and substantial defence systems. When it contacts an enemy vessel, roll a D6. On a result of 1, the attack has no effect - the module fails to connect with its target. Otherwise, the module inflicts two hit-and-run attacks or a single critical hit on the enemy (attacker's choice). In addition, if the initial D6 roll equals or exceeds the target's Armour value, the attack also inflicts one point of damage (before resolving other effects), representing the Impaler's bladed prow carving through the target's hull. After resolving an Impaler module's attack, the marker is removed as normal. (Bracing applies separately to each effect).  
Open · applies game.js:2980; effect game.js:2980; separately game.js:2980

### Dark Eldar Upgrades

**L75** The ships of the Dark Eldar are filled from stem to stern with some of the most twisted and deranged killers the galaxy has ever seen. They may be given the following upgrades as indicated in their fleet list (costs are in the Dark Eldar Raiders Fleet List):  
Open · upgrades game.js:1234, game.js:6425; raiders game.js:498, game.js:543; their game.js:33, game.js:493

**L77** - *Incubi:* Some particularly paranoid Archons will hire contingents of Incubi warriors as bodyguards. When a ship carrying Incubi (or any ordnance it has launched) conducts a hit-and-run raid, roll 2D6 and choose one result to apply. If the target ship is crippled, instead apply *both* results (this replaces the re-roll normally provided by the Pain Frenzy special rule). In addition, enemy hit-and-run raids targeting a ship with Incubi suffer a -1 penalty.  
Open · normally game.js:6445; suffer game.js:6123; apply game.js:2352, game.js:6246

**L79** - *Wych Cults:* Sometimes a Wych Cult will be hired to supplement the Archon's ship-to-ship warriors. A Dark Eldar vessel with a Wych Cult doubles its troop rating. In addition, the ship and its ordnance count all enemy capital ships as crippled for the purpose of Pain Frenzy and boarding modifiers.  
Open · archon game.js:648, game.js:699; vessel game.js:6090, game.js:6407; warriors game.js:1141, game.js:1407

**L81** - *Haemonculi Coven:* Groups of Haemonculi are a particularly useful asset to an Archon. When a Dark Eldar vessel with Haemonculi inflicts a critical hit via a boarding action or an Impaler module, resolve the effect as a 'Fire' result instead of rolling randomly, to represent hordes of wild grotesques and other monstrosities loosed upon the target ship. In addition, a vessel with Haemonculi gains +1 hit point, as the new crew has become accustomed to pain.  
Open · effect game.js:2980; haemonculi game.js:1130; archon game.js:648, game.js:699

### Critical Hits

**L85** Due to the sophisticated systems employed by the Dark Eldar, they do not use the normal critical hits table, instead using the Dark Eldar Critical Hits Table (Appendix 3, p.224). Note that they still use the normal catastrophic damage table as appropriate.  
Open · catastrophic game.js:3043; instead game.js:2978, game.js:6123; normal game.js:2001, game.js:2590

**L89** Dark Eldar ships have no shields; the Sh column shows SF for shadowfields (see Shadowfields). Weapons batteries gain an automatic left column-shift; phantom lances are lances that score two hits on a 5+.  
Open · phantom game.js:6123; shadowfields game.js:648, game.js:3995; shows game.js:5693, game.js:7062

**L91** **Kabal Variants:** every Mortalis, Torture, Succubus, Corsair and Subjugation must take exactly one Kabal Variant, chosen when assembling the fleet; any mix of variants may be taken. The variants are listed under Dark Eldar Ship Special Rules.  
Open · listed game.js:6917; variant game.js:1620; rules game.js:5983, game.js:6937

### Cruisers

**L95**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Escorts

**L103**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Defences

**L111**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Dark Eldar Ship Special Rules

### Mortalis Class Grand Cruiser (Xenos p.7)

**L119** **Kabal Variants:** Each Mortalis class grand cruiser you include *must* select one (and only one) of the following options when assembling your fleet. Any mix of variants may be taken as desired:  
Open · include game.js:3813; desired game.js:2853, game.js:2854; variants game.js:1130, game.js:1131

**L121** - *Obsidian Rose Pattern:* The vessel gains a prow phantom lance (Range: 30cm, FP3, Front) for no change in cost.  
Open · phantom game.js:6123; vessel game.js:6090, game.js:6407; change game.js:1215, game.js:1218

**L123** - *Iron Thorn Pattern:* The vessel gains a keel launch bay (6 Squadrons) equipped with Raptor fighters (Speed: 30cm), Razorwing bombers (Speed: 20cm), and Slavebringer assault boats (Speed: 30cm) for +20 points. For an additional +60 points, the vessel may either take Voidraven torpedo bombers or replace its launch bay with a keel mine launcher (Strength 6).  
Open · additional game.js:1076, game.js:7156; thorn game.js:820, game.js:859; vessel game.js:6090, game.js:6407

**L125** - *Dying Sun Pattern:* The vessel gains a prow impaler bay (Speed: 30cm, 3 Modules) for no change in cost.  
Open · vessel game.js:6090, game.js:6407; impaler game.js:355, game.js:356; change game.js:1215, game.js:1218

**L127** - *Falling Moon Pattern:* The vessel gains a keel torpedo salvo (Speed: 30cm, Strength 6, Front) equipped with plasma, leech, and boarding torpedoes for no change in cost.  
Open · vessel game.js:6090, game.js:6407; leech game.js:3765, game.js:4076; salvo game.js:910, game.js:4127

### Torture Class Cruiser (Xenos p.8)

**L131** **Kabal Variants:** Each Torture class cruiser you include *must* select one (and only one) of the following options when assembling your fleet. Any mix of variants may be taken as desired:  
Open · include game.js:3813; desired game.js:2853, game.js:2854; variants game.js:1130, game.js:1131

**L133** - *Flayed Skull Pattern:* The vessel gains a prow phantom lance (Range: 30cm, FP2, Front) for no change in cost.  
Open · phantom game.js:6123; vessel game.js:6090, game.js:6407; skull game.js:898, game.js:1133

**L135** - *Fiend Ascendant Pattern (+20pts):* The vessel gains a keel launch bay (4 Squadrons) equipped with Raptor fighters (Speed: 30cm), Razorwing bombers (Speed: 20cm), and Slavebringer assault boats (Speed: 30cm) for +20 points. For an additional +40 points, the vessel may either take Voidraven torpedo bombers or replace its launch bay with a keel mine launcher (Strength 4).  
Open · additional game.js:1076, game.js:7156; vessel game.js:6090, game.js:6407; either game.js:2113, game.js:3117

**L137** - *Bleaksoul Pattern:* The vessel gains a prow impaler bay (Speed: 30cm, 2 Modules) for no change in cost.  
Open · bleaksoul game.js:356, game.js:883; vessel game.js:6090, game.js:6407; impaler game.js:355, game.js:356

**L139** - *Bloodied Claw Pattern:* The vessel gains a keel torpedo salvo (Speed: 30cm, Strength 4, Front) equipped with plasma, leech, and boarding torpedoes for no change in cost.  
Open · bloodied game.js:447, game.js:867; vessel game.js:6090, game.js:6407; leech game.js:3765, game.js:4076

### Succubus Class Light Cruiser (Xenos p.9)

**L143** **Kabal Variants:** Each Succubus class light cruiser you include *must* select one (and only one) of the following options when assembling your fleet. Any mix of variants may be taken as desired:  
Open · include game.js:3813; desired game.js:2853, game.js:2854; variants game.js:1130, game.js:1131

**L145** - *Dark Mirror Pattern:* The vessel gains a prow phantom lance (Range: 30cm, FP2, Front) for no change in cost.  
Open · mirror game.js:819; phantom game.js:6123; vessel game.js:6090, game.js:6407

**L147** - *Burning Scale Pattern (+10pts):* The vessel gains a keel launch bay (2 Squadrons) equipped with Raptor fighters (Speed: 30cm), Razorwing bombers (Speed: 20cm), and Slavebringer assault boats (Speed: 30cm) for +10 points. For an additional +20 points, the vessel may either take Voidraven torpedo bombers or replace its launch bay with a keel mine launcher (Strength 2).  
Open · additional game.js:1076, game.js:7156; vessel game.js:6090, game.js:6407; either game.js:2113, game.js:3117

**L149** - *Baleful Gaze Pattern (+10pts):* The vessel gains a prow impaler bay (Speed: 30cm, 2 Modules) for +10 points.  
Open · baleful game.js:358, game.js:883; vessel game.js:6090, game.js:6407; impaler game.js:355, game.js:356

**L151** - *Bladed Lotus Pattern (+10pts):* The vessel gains a keel torpedo salvo (Speed: 30cm, Strength 4, Front) equipped with plasma, leech, and boarding torpedoes for +10 points.  
Open · vessel game.js:6090, game.js:6407; leech game.js:3765, game.js:4076; salvo game.js:910, game.js:4127

### Corsair Class Frigate (Xenos p.10)

**L155** **Kabal Variants:** Each Corsair class frigate you include *must* select one (and only one) of the following options when assembling your fleet. Any mix of variants may be taken as desired. Corsair frigates equipped with a torpedo salvo are armed with plasma, leech, and boarding torpedoes.  
Open · include game.js:3813; desired game.js:2853, game.js:2854; variants game.js:1130, game.js:1131

**L157** - Phantom lance (Range: 30cm, FP1, Front): Free  
Open · phantom game.js:6123

**L159** - Impaler bay (Speed: 30cm, 1 Module): Free  
Open · module game.js:2967, game.js:2968; impaler game.js:355, game.js:356

**L161** - Torpedo salvo (Speed: 30cm, Strength 2, Front): Free  
Open · salvo game.js:910, game.js:4127; strength game.js:3702, game.js:3706; torpedo game.js:31, game.js:267

**L163** - Weapons battery (Range: 30cm, Firepower 3, Front): Free  
Open · firepower game.js:560, game.js:4003

### Subjugation Class Raider (Xenos p.10)

**L167** **Kabal Variants:** Each Subjugation class raider you include *must* select one (and only one) of the following options when assembling your fleet. Any mix of variants may be taken as desired. Subjugation frigates equipped with a torpedo salvo are armed with plasma, leech, and boarding torpedoes.  
Open · include game.js:3813; desired game.js:2853, game.js:2854; subjugation game.js:360, game.js:361

**L169** - Weapons battery (Range: 30cm, Firepower 3, Front): Free  
Open · firepower game.js:560, game.js:4003

**L171** - Torpedo salvo (Speed: 30cm, Strength 2, Front): Free  
Open · salvo game.js:910, game.js:4127; strength game.js:3702, game.js:3706; torpedo game.js:31, game.js:267

### Dark Eldar Transport (Xenos p.11)

**L175** A Dark Eldar transport is a convoy ship and will follow all the normal rules for fleet support units (and convoy ships) described in the main rulebook. It has a transport capacity of 1, and will benefit from all applicable Dark Eldar special rules. Dark Eldar transports may *only* be included when the chosen scenario imposes a transport capacity requirement on your fleet.  
Open · included game.js:673, biofit.js:66; rulebook game.js:707, game.js:2468; rules game.js:5983, game.js:6937

### Tormentor Class Spire (Xenos pp.11-12)

**L179** A Tormentor Spire is a high orbit defence choice for any Dark Eldar fleet. It follows the standard rules for fleet support units as described in the main rulebook, except where modified below. A Tormentor Spire's torpedo launcher is equipped with plasma, leech, and boarding torpedoes.  
Open · except game.js:2739; tormentor game.js:859; below game.js:2877, game.js:2911

**L181** **Leadership:** A Tormentor has a nominal leadership value of 8. However, a fleet's commander may lead the battle aboard the Tormentor (even if normally forced to embark somewhere else), allowing it to use his or her leadership instead.  
Open · normally game.js:6445; tormentor game.js:859; instead game.js:2978, game.js:6123

**L183** **Night Shields:** The Tormentor Spire is equipped with an advanced form of optical camouflage similar to that used on Dark Eldar skimmers. Any enemy ship targeting a Tormentor counts as being 10cm further away than it actually is for the purposes of determining range and effects of all shooting and teleport attacks.  
Open · tormentor game.js:859; targeting game.js:1082, game.js:1130; night game.js:812, game.js:819

**L185** **Polarization Field:** A low-level energy bubble surrounds the Tormentor Spire, channeling space debris away from and around the station. The station never risks suffering a hit for being in contact with blast markers and ignores all effects of solar flares. This replaces the 'Spectral Plating' special rule.  
Open · around game.js:6297; ignores game.js:7088; level game.js:2003

**L187** **Hidden Base:** A Tormentor, like many Dark Eldar outposts, relies more on its ability to remain hidden than any capacity to repulse a sustained assault. As a result, Tormentor Spires *cannot* be used in any battlezone from the Flare Region to the Inner Biosphere.  
Open · region game.js:2518; remain game.js:7161; tormentor game.js:859

**L189** When playing in a campaign, a Dark Eldar fleet may start with a free Tormentor Spire in their fleet list, and may earn up to two more via special appeal roll (note that any that are lost still count against this limit). To do so, they must have 11+ renown and score 5+ on the appeal roll to succeed. Each Tormentor Spire on a player's campaign fleet list counts as a hidden base (see the Build-Up section of the campaign rules). In individual battles, the cost of any Tormentor Spire that participates must still be counted normally as part of the chosen forces.  
Open · counted game.js:3790; normally game.js:6445; player game.js:7011

**L191** When operating as a hidden base, if a Tormentor is revealed and survives the initial attack, the owning player can attempt to retreat the station back into the Webway to prevent further assaults on it. To do so, the owner rolls a D6 after the battle. On a roll of 1 the Tormentor Spire is lost in the Webway and must be struck from the roster. On a 2+, it has successfully traversed the Webway to a new system and must once again be located by an opponent before it can be attacked.  
Open · player game.js:7011; prevent game.js:2978; revealed game.js:2492

**L193** **Docking:** Dark Eldar ships can dock (or undock) with a Tormentor Spire in base contact by passing a leadership test. Ships that are docked cannot attack or launch ordnance, though shadowfields continue to work normally, and they can attempt special orders if desired. Vessels that remain docked with the station for one full turn gain +2D6 to repair critical damage in the end phase, and are considered to have reloaded ordnance for free. The station may also apply its repair bonus to itself if there are no ships docked with it at any point during its turn.  
Open · docked game.js:7241; normally game.js:6445; remain game.js:7161

**L195** **Webway Portal:** Many Dark Eldar Tormentors are equipped with a Webway Portal connecting directly to Commorragh. The owning player may use this link to summon additional warships to its aid during a battle. If the fleet includes a Tormentor, it may take Dark Eldar vessels as reserves at 50% of their normal cost. However, any such ships *must* start the game off the table. Beginning on turn 2, after the Dark Eldar fleet moves, roll a D6. On a 5+, one reserve capital ship or escort squadron (owner's choice) appears along the table edge closest to the Tormentor Spire. These reserve ships cannot move in the same turn they arrive, and do not benefit from their mimic engines.  
Open · player game.js:7011; tormentor game.js:859; additional game.js:1076, game.js:7156

**L197** **Tormentor Spire Critical Hits Table** (Xenos p.12). The Tormentor uses this table instead of the Dark Eldar Critical Hits Table.  
Open · tormentor game.js:859; instead game.js:2978, game.js:6123; xenos game.js:205, game.js:534

**L199**  ·  2D6  ·  Extra Damage  ·  Result  ·   
Open · no distinctive search term, inspect manually

**L201**  ·  2  ·  +0  ·  **Control circuit damaged.** The ship's control circuit is damaged by the hit. The ship's leadership is reduced by 1 until the damage is repaired. This penalty is cumulative for each time this system is damaged.  ·   
Open · reduced game.js:6483; repaired game.js:4329, game.js:5482; circuit game.js:2014, game.js:3618

**L202**  ·  3  ·  +0  ·  **Weapon batteries damaged.** The station's weapon batteries are taken offline by the hit and may not fire until the damage has been repaired.  ·   
Open · repaired game.js:4329, game.js:5482; taken game.js:1268, game.js:2945; station game.js:2141, game.js:5260

**L203**  ·  4  ·  +0  ·  **Phantom lances damaged.** The station's phantom lances are taken offline by the hit and may not fire until the damage has been repaired.  ·   
Open · phantom game.js:6123; repaired game.js:4329, game.js:5482; taken game.js:1268, game.js:2945

**L204**  ·  5  ·  +0  ·  **Ordnance bays damaged.** The station's bays collapse; the station may not launch any type of ordnance until the damage has been repaired.  ·   
Open · repaired game.js:4329, game.js:5482; collapse game.js:2962, game.js:3661; station game.js:2141, game.js:5260

**L205**  ·  6  ·  +0  ·  **Solar collector scarred.** The ship's main solar sail is damaged, reducing the ship's energy reserves. All weapons systems are reduced to 50% effectiveness until the damage has been repaired.  ·   
Open · reduced game.js:6483; scarred game.js:3643; repaired game.js:4329, game.js:5482

**L206**  ·  7  ·  +1  ·  **Superstructure damaged.** A small breach occurs. Excess strain could threaten structural integrity. Until the damage is repaired, roll a D6 at the beginning of each of its turns. On a roll of 1, the station suffers 1 point of damage.  ·   
Open · could game.js:3268; suffers game.js:1094, game.js:3117; repaired game.js:4329, game.js:5482

**L207**  ·  8  ·  +0  ·  **Polarization Field Offline.** The station loses its ability to maintain position in space. Until repaired, the station drifts 5cm toward the nearest celestial phenomena and loses the effects of its polarization field.  ·   
Open · celestial game.js:2598, game.js:2685; repaired game.js:4329, game.js:5482; drifts game.js:2877, game.js:3527

**L208**  ·  9  ·  +1  ·  **Bridge smashed.** The station's command center is destroyed. The station's leadership value is reduced by 3 and any commanders aboard are lost for the rest of the battle. This damage may not be repaired.  ·   
Open · reduced game.js:6483; repaired game.js:4329, game.js:5482; commanders game.js:707, game.js:709

**L209**  ·  10  ·  +0  ·  **Shadowfield generators destroyed.** The station's shadowfield generators are smashed to pieces. The ship no longer benefits from its shadowfields. This damage may not be repaired.  ·   
Open · generators game.js:3636, game.js:3647; shadowfields game.js:648, game.js:3995; repaired game.js:4329, game.js:5482

**L210**  ·  11  ·  +D3  ·  **Hull breach.** A huge gash is torn in the station's hull, causing carnage amongst the crew.  ·   
Open · breach game.js:8, game.js:734; station game.js:2141, game.js:5260; carnage game.js:291, game.js:433

**L211**  ·  12  ·  +D6  ·  **Bulkhead collapse.** Internal pillars buckle and twist, whole compartments crumple with the screams of crushed and eviscerated slaves; just pray that some of the station holds together.  ·   
Open · whole game.js:3171, game.js:3196; bulkhead game.js:3661, game.js:3747; together game.js:652, game.js:2492

### Fleet Composition (Dark Eldar Raiders Fleet List)

**L215** One fleet list (*Xenos p.13*): the Dark Eldar Raiders, attack rating 4. A Dark Eldar raiders fleet will never provide ships to or take ships from another fleet list as reserves, except where allowed by a Tormentor class spire.  
Open · except game.js:2739; tormentor game.js:859; never game.js:3533, game.js:6489

**L217**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L219**  ·  Fleet commander  ·  You must include a Dread Archon to lead your fleet. The fleet's Dread Archon may purchase up to three fleet commander re-rolls.  ·  Dread Archon (+2Ld) 50. Re-rolls: one 25, two 50, three 100  ·   
Open · include game.js:3813; archon game.js:648, game.js:699; dread game.js:648, game.js:699

**L220**  ·  Secondary  ·  Your fleet may include up to three Dracons, who may be assigned to any ship or squadron.  ·  Dracon (+1Ld) 25  ·   
Open · include game.js:3813; secondary game.js:1070, game.js:1130; dracon game.js:1130, game.js:1144

**L221**  ·  Grand Cruisers  ·  You may include one Mortalis class grand cruiser for every three cruisers in your fleet.  ·  Mortalis Class Grand Cruiser 300  ·   
Open · include game.js:3813; grand game.js:142, game.js:185

**L222**  ·  Cruisers  ·  You may include any number of cruisers in your fleet.  ·  Torture Class Cruiser 230, Succubus Class Light Cruiser 140  ·   
Open · include game.js:3813; succubus game.js:357, game.js:358; torture game.js:355, game.js:356

**L223**  ·  Escorts  ·  You must include at least three escorts for every capital ship in the fleet. Escorts must be arranged into squadrons of two to six vessels, in any mix desired.  ·  Corsair Class Frigate 60, Subjugation Class Raider 40  ·   
Open · include game.js:3813; desired game.js:2853, game.js:2854; subjugation game.js:360, game.js:361

**L224**  ·  Upgrades  ·  Any capital ship may choose one of the following options:  ·  Wych Cult 15, Incubi 20, Haemonculi Coven 25  ·   
Open · haemonculi game.js:1130; upgrades game.js:1234, game.js:6425; coven game.js:1130, game.js:1143

**L226** **Only the Strong May Lead (optional rule):** At the start of the game, if a Dracon's vessel has a higher leadership value than the Dread Archon's vessel, that Dracon will attempt to seize control of the fleet. Roll a D6 for the Dread Archon and each qualifying Dracon, and add their respective leadership values to their results. If the Dread Archon's roll is higher, he maintains order and nothing happens. Otherwise, the Dracon with the best roll successfully wins the loyalty of the fleet. If this happens, that Dracon becomes the new Dread Archon (gaining +1Ld and inheriting any re-rolls purchased), and the previous Dread Archon is replaced by a Dracon (suffering -1Ld and losing any re-rolls purchased).  
Open · optional game.js:3359; replaced mineFits.js:11; archon game.js:648, game.js:699

## 09_eldar.md

### Eldar (MMS p.3-28)

### Faction Rules

**L5** This section uses the fan Eldar MMS v2.0 rules in place of XR's Eldar rules, which Ships of the Xenos allows as a complete replacement (Xenos p.19).  
Open · which game.js:7156; replacement game.js:1211, game.js:1219; rules game.js:5983, game.js:6937

**L7** *Where XR's own Eldar rules differ, MMS takes priority. XR's version is noted after each rule as 'XR differs', for players using XR's Eldar.*  
Open · rules game.js:5983, game.js:6937; priority game.js:1205, game.js:1272; after game.js:726, game.js:1020

**L9** Source: *Eldar MMS v2.0* (fan ruleset; concept and rules Sigoroth, v2.0 by Roy Amkreutz), "Corsair and Craftworld Eldar Special Rules", pp.3-5. Used in place of XR's Eldar rules (Xenos p.19).  
Open · rules game.js:5983, game.js:6937; special game.js:908, game.js:1589; source game.js:1517, game.js:1518

### Movement

**L13** The Eldar utilise solar sail technology specifically designed to make them ultra manoeuvrable and exceptionally fast. As such the Eldar movement is somewhat special:  
Open · technology game.js:1061; solar game.js:860, game.js:2527; special game.js:908, game.js:1589

**L15** - *Movement speed:* this is dependent on the Eldar's facing to the nearest point of the sunward table edge. Eldar have 3 speeds: the first is into the sun, the second is away from the sun and the third is abeam of the sunward edge. Eldar have no required minimum speed of movement and as such move any distance up to the determined movement speed.  
Open · abeam game.js:2490, game.js:3987; minimum game.js:579, game.js:1027; facing game.js:579, game.js:714

**L17** - *Turning:* Eldar do not have to move a minimum distance before turning and can turn on the spot, but must make their turn at the start of their movement and cannot move, turn, move like other races. Their new direction of movement after this turn determines their movement speed.  
Open · minimum game.js:579, game.js:1027; turning game.js:1071, game.js:3222; direction game.js:3175, game.js:3222

**L19** - The Eldar are exceptionally quick and manoeuvrable and may move twice per movement phase, i.e. first turn, first move (at appropriate speed) and second turn, second move (at appropriate speed).  
Open · twice game.js:652, game.js:653; movement game.js:1963, game.js:2451

**L21** *XR differs (Xenos pp.16, 18): Corsair ships make their second move at the end of the ordnance phase, after both players have finished moving ordnance (not during the opponent's ordnance phase). Craftworld ships always make their second move immediately after the first ('Craftworld Rigging').*  
Open · immediately game.js:2248, game.js:4245; opponent game.js:2271, game.js:2272; always game.js:560, game.js:567

**L23** *XR differs (Xenos p.16): before each normal move, an Eldar ship may make a free 45° turn away from the sunward table edge (unless already pointed directly away). It cannot solar jibe within a gravity well or while on Lock On.*  
Open · unless game.js:649, game.js:950; cannot game.js:534, game.js:1111; normal game.js:2001, game.js:2590

**L25** *XR differs (Xenos p.16): Eldar ships that do not move at least 5cm in total during their turn may be targeted as defences.*  
Open · least game.js:516, game.js:536; defences game.js:723, game.js:3987; xenos game.js:205, game.js:534

**L27** *XR differs (Xenos p.16): an Eldar ship may initiate a boarding action during either of its moves, but only during its second move if it has not fired any weapons or launched any ordnance that turn. A ship that boards during its first move forfeits its second move.*  
Open · either game.js:2113, game.js:3117; launched game.js:3901, game.js:4358; action game.js:1355, game.js:1356

### Special Orders

**L31** **Burn Retros:** The Eldar have no need for the *Burn Retros* special order and as such may not make use of it.  
Open · special game.js:908, game.js:1589; retros game.js:1068, game.js:1085

**L33** **All Ahead Full:** When on *All Ahead Full* special orders an Eldar ship redirects weapon energy to thrusters, gaining 5D6cm to one of its movements, and may not turn during both movement phases. Eldar may not ram.  
Open · phases game.js:3556; special game.js:908, game.js:1589; energy game.js:1022, game.js:1026

**L35** *XR differs (Xenos pp.16, 18): Corsair ships may not use All Ahead Full or Burn Retros. Craftworld ships may use All Ahead Full, making a single move at twice their current Speed plus an extra 5D6cm.*  
Open · single game.js:1130, game.js:1419; twice game.js:652, game.js:653; retros game.js:1068, game.js:1085

**L37** **Come to New Heading:** When on *Come to New Heading* special orders the Eldar player may make one extra turn at the end of their second movement. All other effects (halving firepower, etc) and special orders work as normal.  
Open · player game.js:7011; firepower game.js:560, game.js:4003; normal game.js:2001, game.js:2590

**L39** *XR differs (Xenos pp.16, 18): a Corsair ship on Come to New Heading makes its second move immediately after its first, instead of in the ordnance phase (all weapon penalties still apply). Craftworld ships cannot use Come to New Heading.*  
Open · apply game.js:2352, game.js:6246; immediately game.js:2248, game.js:4245; makes game.js:543, game.js:6443

**L41** **Lock On:** When on *Lock On* special orders the Eldar player may not turn in any movement phase.  
Open · player game.js:7011; special game.js:908, game.js:1589; movement game.js:1963, game.js:2451

### Leadership, Terrain & Damage

**L45** **Natural Spacefarers:** When generating leadership values, Eldar ships get +1 Ld, giving a range of 7-10. (This is the Eldar column of Appendix 4.)  
Open · leadership game.js:652, game.js:728; column game.js:3604, game.js:3851; values game.js:1194, game.js:1200

### Celestial Phenomena:

**L49** - Eldar do not suffer leadership or movement penalties for celestial phenomena.  
Open · suffer game.js:6123; celestial game.js:2598, game.js:2685; leadership game.js:652, game.js:728

**L51** - Eldar escorts automatically pass leadership tests for traversing asteroids, and Eldar capital ships re-roll any failed leadership tests when traversing asteroids.  
Open · automatically game.js:6078; tests game.js:652, game.js:971; leadership game.js:652, game.js:728

**L53** - When attempting to traverse Warp Rifts the Eldar are assaulted by the Great Enemy Slaanesh and must take their leadership tests at -2 Ld. Furthermore, if they are 'Lost in the Warp' they will only find their way home on a 3+, being permanently lost on a 1 or 2.  
Open · great game.js:810; rifts game.js:2667, game.js:4360; slaanesh game.js:1093, game.js:1245

**L55** *XR differs (Xenos p.16): Eldar get no general immunity to celestial phenomena and no asteroid bonus. Instead, when a solar flare occurs, each Eldar ship or squadron may take a leadership test; if passed, it turns directly away from the sunward edge and moves 2D6cm, ignoring the flare. Ships 'Lost in the Warp' suffer -1 to the roll to find their way home (MMS: home on 3+, lost permanently on 1-2).*  
Open · ignoring game.js:1320; suffer game.js:6123; celestial game.js:2598, game.js:2685

**L57** **Fragile:** Eldar vessels are built for speed and as such cannot take the kind of pounding that other races' vessels can. To reflect this, Eldar take critical hits on a 5+ rather than the regular 6+.  
Open · built game.js:548, game.js:621; fragile game.js:579, game.js:3758; regular game.js:1126, game.js:2346

**L59** **Victory Points:** The standard Victory Points rules apply to the Eldar.  
Open · apply game.js:2352, game.js:6246; rules game.js:5983, game.js:6937; standard game.js:737, game.js:1109

**L61** **Kinship:** In times of need Corsairs and Craftworlders alike can call upon their brethren for aid. To reflect this, the normal reserve rules are used. If a "Hero" is included in the fleet then the reserve ratio improves to 2:1. Furthermore, a Hero allows for the inclusion of the Void Dragon type vessel in the Corsair list at 0-1.  
Open · included game.js:673, biofit.js:66; ratio game.js:3013, game.js:3014; rules game.js:5983, game.js:6937

### Holofields

**L65** Against attacks which make use of the gunnery chart, the holofields force one extra right shift on the gunnery table, in addition to any other shift on the gunnery table. The holofield does not work under 15cm.  
Open · which game.js:7156; force game.js:626, game.js:834; holofields game.js:579, game.js:3997

**L67** Against attacks which make no use of the gunnery table and target the ship directly (like lances, but not nova cannons or Armageddon guns), the holofield offers a save to represent the difficulty of targeting the Eldar vessel. Whenever an Eldar vessel is hit by such an attack, roll a D6 per hit and compare it to the holofield save. If the roll equals or exceeds the holofield save then do not place the blast marker; the holofield has thwarted the enemy sensors. If not, place the blast marker as normal; a shield has overloaded. The holofield keeps on working even if all shields have been overloaded. The holofield save depends on range: above 30cm, save on 5+; between 15-30cm, save on 6+; under 15cm, no save.  
Open · above game.js:6443; keeps game.js:3944; overloaded game.js:956

**L69** Against attacks which normally ignore holofields, like the star pulse generator or an activated Blackstone Fortress, the holofield offers no protection. Furthermore, holofields do not save against ordnance.  
Open · ignore game.js:567; normally game.js:6445; which game.js:7156

**L71** *XR differs (Xenos pp.16, 20, 26, 37): Eldar ships have no shields, only holofields, except that the Void Stalker, Wyrmship and Wild Serpent have Shields 1 from their wave shield. Instead of shields, 'wave shields' mean Eldar ships do not risk damage from blast markers or gas clouds.*  
Open · except game.js:2739; serpent game.js:1786; holofields game.js:579, game.js:3997

**L73** *XR differs (Xenos p.17): against gunnery, holofields give one extra right shift at any range, and each gunnery hit places a 'tracking' mark on the ship or squadron until the end of the turn (limit once per target per attacking ship or squadron). Against lances and ordnance (including hit-and-run raids), holofields give a 2+ save, worsened by 1 per tracking mark (to a maximum of 6+). Leadership tests to ram a holofield-protected ship are taken on an extra +2D6, and nova cannon scatter an extra 1D6cm even on a 'Hit'. Holofields give no protection against boarding, teleport attacks or catastrophic damage.*  
Open · catastrophic game.js:3043; including game.js:2733; attacking game.js:560, game.js:2978

### Turrets & Ordnance

**L77** **Turrets:** Eldar ships have superior targeting sensors and as such get +1 to their to-hit rolls.  
Open · superior game.js:1012, game.js:1074; targeting game.js:1082, game.js:1130; their game.js:33, game.js:493

### Ordnance:

**L81** - *Stealth:* Enemy turrets suffer a -2 to hit when shooting at Eldar ordnance, usually only hitting on a 6+.  
Open · suffer game.js:6123; stealth game.js:3558, mineFits.js:12; shooting game.js:929, game.js:3052

**L83** *XR differs (Xenos p.17): enemy turrets add +2 to the score needed to hit Eldar ordnance (except mines), to a maximum of 6+.*  
Open · except game.js:2739; needed game.js:498, game.js:5519; maximum game.js:617, game.js:653

**L85** - *Torpedoes:* Eldar torpedoes are equipped with superior targeting sensors, which means they must re-roll misses.  
Open · which game.js:7156; superior game.js:1012, game.js:1074; targeting game.js:1082, game.js:1130

**L87** - *Bombers:* Eldar bomber pilots may re-roll the attack run dice.  
Open · bomber game.js:1006, game.js:4512; bombers game.js:1067, game.js:1130; pilots game.js:1001, game.js:1005

**L89** - *Fighters:* Eldar fighters have a 4+ save against each wave they encounter (as opposed to against each marker, representing them being outnumbered). Each Eldar fighter gets to intercept once before any extra interceptions take place by surviving fighters.  
Open · outnumbered game.js:5294; fighter game.js:1006, game.js:4512; fighters game.js:4687, game.js:4797

**L91** *XR differs (Xenos p.17): Darkstar and Nightwing fighters have a 4+ resilient save.*  
Open · resilient game.js:4512, game.js:4775; fighters game.js:4687, game.js:4797; xenos game.js:205, game.js:534

**L93** - *Boarding Torpedoes:* Eldar boarding torpedoes function in exactly the same way as normal boarding torpedoes, with the additional benefits of stealth (-2 to being hit by turrets) and a re-roll to hit.  
Open · additional game.js:1076, game.js:7156; stealth game.js:3558, mineFits.js:12; normal game.js:2001, game.js:2590

**L95** - *Vampire Assault Boats:* Eldar assault boats have a speed of 30cm; they follow the standard rules for assault boats.  
Open · rules game.js:5983, game.js:6937; follow game.js:2267, game.js:2668; boats game.js:1136, game.js:1415

### Eldar Weapons

**L99** **Gunnery weapons:** Eldar batteries gain a left column shift on the Gunnery table.  
Open · gunnery game.js:999, game.js:1084; column game.js:3604, game.js:3851; shift game.js:579, game.js:614

**L101** **Pulsars:** When rolling to hit with pulsar lances, if a hit is scored you immediately make another attack. If the second attack is also a hit you now make a third attack. When on *Lock On* special orders only the first miss may be re-rolled.  
Open · immediately game.js:2248, game.js:4245; pulsars game.js:579, game.js:705; third game.js:531, game.js:717

**L103** *XR differs (Xenos p.16): on Lock On, any missed pulsar shot may be re-rolled, but no more dice than the attack's initial strength (MMS: only the first miss).*  
Open · missed game.js:2974, game.js:4872; pulsar game.js:370, game.js:374; strength game.js:3702, game.js:3706

**L105** **Phantom Lances:** Phantom lances function just like regular lances but score 1 hit on a roll of 4 or 5, and 2 hits on a roll of 6.  
Open · phantom game.js:6123; regular game.js:1126, game.js:2346

### Critical Hits

**L109** Eldar vessels use the Eldar Critical Hits Table (Appendix 3, p.225). Fragile: they take critical hits on a 5+ (Ghostships excepted).  
Open · fragile game.js:579, game.js:3758; ghostships game.js:1409, game.js:1410; critical game.js:614, game.js:1234

### Optional: Dying Race

**L113** With your opponent's agreement:  
Open · opponent game.js:2271, game.js:2272

**L115** - All capital ships have +2 hits.  
Open · capital game.js:537, game.js:571

**L117** - When reduced to 2 hits, Eldar capital ships may do nothing except attempt to disengage, moving towards the nearest celestial phenomena or table edge to do so (player's choice).  
Open · except game.js:2739; player game.js:7011; reduced game.js:6483

**L119** - Disabled Eldar ships may not fire or use any special orders except *Brace for Impact*.  
Open · except game.js:2739; special game.js:908, game.js:1589; disabled game.js:2344, game.js:3706

**L121** - Disabled Eldar ships give 100% VPs to the opponent, and destroyed Eldar capital ships give +50% VPs.  
Open · opponent game.js:2271, game.js:2272; disabled game.js:2344, game.js:3706; capital game.js:537, game.js:571

**L123** - Disabled ships are ignored for target priority purposes and do not count their launch bays towards the fleet's attack craft limit.  
Open · priority game.js:1205, game.js:1272; disabled game.js:2344, game.js:3706; their game.js:33, game.js:493

**L125** - Disabled ships must try to avoid danger wherever possible: flying into an asteroid field to hide is fine, deliberately flying into an enemy torpedo salvo is not.  
Open · danger game.js:4269, game.js:4277; salvo game.js:910, game.js:4127; disabled game.js:2344, game.js:3706

**L127** *XR differs (Xenos p.19): Ghostships do not gain the +2 hits, and capital ships are disabled at 2 or fewer hits.*  
Open · fewer game.js:6162; ghostships game.js:1409, game.js:1410; disabled game.js:2344, game.js:3706

### Commanders & Upgrades

**L133** **Corsair commanders** (MMS p.13):  
Open · commanders game.js:707, game.js:709; corsair game.js:359, game.js:579

**L135** - *Dragon Prince:* +1 in boarding. May be upgraded to "Hero" status for +50 pts.  
Open · prince game.js:580, game.js:691; status game.js:8, game.js:5587; dragon game.js:641, game.js:645

**L137** - *Gryphon Knights:* ships led by Gryphon Knights may attempt a command check even if one has been failed this turn.  
Open · check game.js:9, game.js:1088; knights game.js:215, game.js:218; command game.js:652, game.js:1088

**L139** *XR differs (Xenos p.33): a Gryphon Knight gives +1 Ld to its assigned ship or squadron.*  
Open · knight game.js:672; assigned game.js:4081, game.js:4082; xenos game.js:205, game.js:534

**L141** **Craftworld commanders** (MMS p.22):  
Open · commanders game.js:707, game.js:709; craftworld game.js:651, game.js:689

**L143** - Fleet commanders may not be placed aboard Ghostships.  
Open · ghostships game.js:1409, game.js:1410; commanders game.js:707, game.js:709; aboard game.js:440, game.js:445

**L145** - *High Admirals:* they and their elite bodyguard give +1 in a boarding action. A High Admiral may be upgraded to "Hero" status for +50 pts.  
Open · admirals game.js:2241; status game.js:8, game.js:5587; elite game.js:1089, game.js:1213

**L147** - *Farseers:* an Admiral may add additional Farseers to his vessel in order to gain more re-rolls; these re-rolls can be used fleet wide. Furthermore, you may include three extra Farseers, purchased at 15 points, in your fleet, each of whom must be assigned to a ship and gives that vessel a re-roll which may be used on that ship only. A Farseer may be placed aboard a Ghostship.  
Open · include game.js:3813; which game.js:7156; additional game.js:1076, game.js:7156

**L149** **Seer Council:** A Seer Council provides the High Admiral extra protection with its Foresight Power. Foresight Power allows the fleet commander's ship to go onto *Brace for Impact* (automatically) after the dice have been rolled to hit, gaining a 4+ retroactive save against each hit scored (re-roll criticals). The use of this power does not have to be declared before rolls to hit, and it may only be used once per battle. It can only be taken if the fleet has a High Admiral to lead it. Heroes cannot take Seer Councils.  
Open · automatically game.js:6078; taken game.js:1268, game.js:2945; cannot game.js:534, game.js:1111

**L151** *XR differs (Xenos p.18): any critical damage caused by the saved hits is discarded, and a new critical hit roll is made for each unsaved hit.*  
Open · xenos game.js:205, game.js:534; critical game.js:614, game.js:1234

**L153** **Aspect Warriors:** Any Craftworld capital ship may be given Aspect Warriors at +20 pts. Aspect Warriors grant +1 to the ship's boarding actions and all its hit-and-run attacks. Aspect Warriors may not be placed aboard Ghostships.  
Open · grant game.js:1566; warriors game.js:1141, game.js:1407; ghostships game.js:1409, game.js:1410

**L155** *XR differs (Xenos p.18): a vessel embarking aspect warriors has a +2 crew damage bonus and adds +1 to its hit-and-run attacks, and hit-and-run attacks made against it reduce their result by 1.*  
Open · vessel game.js:6090, game.js:6407; warriors game.js:1141, game.js:1407; against game.js:498, game.js:1320

**L159** Spd lists three speeds: into the sun / away from the sun / abeam of the sunward edge (see Movement). Sh: H = holofield (see Holofields). Pulsar lances fire again after each hit (see Eldar Weapons). Corsairs launch Darkstar fighters (ASF, 30cm), Eagle bombers (BMR, 20cm) and Vampire Raiders (AB, 30cm); Craftworlds launch Nightwing fighters (ASF, 30cm), Phoenix bombers (BMR, 20cm) and Vampire assault boats (AB, 30cm).  
Open · abeam game.js:2490, game.js:3987; holofields game.js:579, game.js:3997; corsairs game.js:579, game.js:729

**L161** **Arcs:** (L/F) and (R/F) are one mount each. (F) = one mount firing forward. Port and starboard pulsar lances on Craftworld ships still fire Front, as printed.  
Open · forward game.js:936, game.js:6798; firing game.js:1802, game.js:6123; pulsar game.js:370, game.js:374

**L163** *XR differs (Xenos pp.20-37): every Eldar ship has a different XR profile and/or cost; most XR ships have no shields and fewer turrets, and most XR Corsair ships have lower Armour. Only the MMS profiles are given here.*  
Open · fewer game.js:6162; lower game.js:2241, game.js:2269; different game.js:4122, game.js:4127

### Corsair Battleships

**L167**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Corsair Cruisers

**L173**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Corsair Escorts

**L183**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Craftworld Battleships and Cruisers

**L192**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Craftworld Escorts

**L203**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Craftworld Specials

**L209**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

**L217** *XR differs (Xenos pp.35-37): the five named ships have different XR profiles and costs. The Wild Serpent replaces a Wyrmship, not a Dragonship.*  
Open · named game.js:563; serpent game.js:1786; dragonship game.js:641, game.js:651

### Eldar Miscellaneous

**L221**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Eldar Ship Special Rules

### Void Dragon (MMS p.17)

**L230** The Void Dragon is a special ship, so you must have either a High Admiral in a Craftworld fleet or a "Hero" in a Corsair fleet. Whilst technically a Craftworld ship, the Void Dragon counts as belonging to the parent fleet as far as reserves are concerned. It counts as a Dragonship but doesn't require Wraithships to be taken.  
Open · doesn game.js:6443; require game.js:1589; wraithships game.js:651

### Ghostships (MMS p.20)

**L234** The following special rules apply to Ghostships:  
Open · apply game.js:2352, game.js:6246; rules game.js:5983, game.js:6937; ghostships game.js:1409, game.js:1410

**L236** - Enemy vessels gain a +1 modifier when boarding or making hit-and-run attacks against a Ghostship.  
Open · modifier game.js:2962; ghostship game.js:1140, game.js:1407; against game.js:498, game.js:1320

**L238** - Ghostships may not initiate boarding actions or teleport attacks.  
Open · ghostships game.js:1409, game.js:1410; attacks game.js:614, game.js:4295; teleport game.js:503, game.js:614

**L240** - Ghostships ignore the rule 'Fragile', thus taking critical hits on a 6+ as normal.  
Open · ignore game.js:567; fragile game.js:579, game.js:3758; ghostships game.js:1409, game.js:1410

**L242** - A Ghostship which fails a special order may only move in the following turn.  
Open · which game.js:7156; ghostship game.js:1140, game.js:1407; fails game.js:2756, game.js:2883

**L244** *XR differs (Xenos pp.18, 34): up to three Dragonships or Wraithships may be converted into Ghostships at no extra cost, keeping their own profile. Ghostships gain +2 Hits, cannot equip launch bays or launch boarding torpedoes, and may always attempt a command check even if one has failed that turn; if a Ghostship fails a command check, it can do nothing except move and/or brace until the start of the opponent's next turn.*  
Open · converted mineFits.js:45; equip game.js:6283; except game.js:2739

### Iyanden Fleet (MMS p.25)

**L248** - If led by Prince Yriel (represented by a High Admiral), Corsair vessels may be taken, counting Void Stalkers as Wyrmships, Supernovas as Void Dragons, and all other Corsair cruisers as Wraithships for the purpose of fleet limits. Corsair escorts may be taken freely in this case.  
Open · wraithships game.js:651; prince game.js:580, game.js:691; taken game.js:1268, game.js:2945

**L250** - Up to half of the capital ships in the fleet may be Ghostships.  
Open · ghostships game.js:1409, game.js:1410; capital game.js:537, game.js:571

**L252** - An Iyanden fleet (or any Eldar Corsair fleet) may include the Flame of Asuryan in place of a Dragonship or Void Dragon.  
Open · asuryan game.js:818; include game.js:3813; dragonship game.js:641, game.js:651

### Craftworld Fleet Guidelines, not rules (MMS pp.24-26)

**L256** - *Biel-Tan:* Corsairs only as reserves, no Corsair capital ships. At least 75% of Dragonships should have the Aspect Warrior upgrade, and these Dragonships should have launch bays with assault boats. The fleet should be capital ship heavy: a maximum of about 25% of the fleet allowance should be spent on escorts. Ghostships should be rare: a maximum of one per three other capital ships.  
Open · should game.js:4821; upgrade game.js:1389; warrior game.js:1087

**L258** - *Saim-Hann:* Corsairs and Craftworld vessels should be taken without restriction. Escorts should be common; mixed squadrons will represent the need to be 'all-rounders' (e.g. 1 Hellebore, 1 Aconite, 4 Nightshades). The Admiral must go on the most expensive ship. Fleet re-rolls should be rare. Capital ships should be rare; light cruisers should be much more common than Dragonships or Void Stalkers. Ghostships should be rare: a maximum of one per three other capital ships.  
Open · expensive game.js:1627; nightshades game.js:2408; should game.js:4821

**L260** - *Ulthwé:* Corsairs only as reserves. A maximum of 25% of capital ships should have the Aspect Warrior upgrade. Re-rolls should be commonplace; buy as many Farseers as appropriate. Ghostships should be rare: a maximum of one per three other capital ships.  
Open · should game.js:4821; upgrade game.js:1389; warrior game.js:1087

**L262** - *Alaitoc:* Corsairs should be taken without restriction, as should the Craftworld vessels. Over 2/3 of Corsair escort squadrons should be 'small' (two or three escorts). Make good use of the Hemlock; avoid using Nightshades. Capital ships should be rare; light cruisers should be much more common than Dragonships or Void Stalkers. Ghostships should be rare: a maximum of one per three other capital ships.  
Open · nightshades game.js:2408; should game.js:4821; ghostships game.js:1409, game.js:1410

**L264** *XR differs (Xenos pp.35-37): the Biel-Tan, Saim-Hann, Ulthwé and Alaitoc fleet guidelines are binding rules in XR, with some different details:*  
Open · rules game.js:5983, game.js:6937; different game.js:4122, game.js:4127; xenos game.js:205, game.js:534

**L266** *Biel-Tan: Corsair capital ships not allowed even as reserves; Dragonships with aspect warriors must also carry Vampire assault boats or boarding torpedoes.*  
Open · warriors game.js:1141, game.js:1407; carry game.js:1111, game.js:1612; boats game.js:1136, game.js:1415

**L268** *Saim-Hann: at least as many escort squadrons as capital ships, and "These squadrons must include at least two different types of escort"; the commander may buy no more than one extra re-roll.*  
Open · include game.js:3813; these game.js:6494, tauEmpire.js:20; different game.js:4122, game.js:4127

**L270** *Ulthwé: as many re-rolls and Farseers as possible.*  
Open · no distinctive search term, inspect manually

**L272** *Alaitoc: no more Nightshades than Hemlocks; no more capital ships than escort squadrons.*  
Open · nightshades game.js:2408; squadrons game.js:714, game.js:1632; capital game.js:537, game.js:571

### Eldar Transport (XR, Xenos p.31)

**L276** An Eldar transport is a convoy ship and will follow all the normal rules for fleet support units (and convoy ships) described in the main rulebook. It has a transport capacity of 1, and will benefit from all applicable Eldar special rules. Eldar transports may *only* be included when the chosen scenario imposes a transport capacity requirement on your fleet.  
Open · included game.js:673, biofit.js:66; rulebook game.js:707, game.js:2468; rules game.js:5983, game.js:6937

### Haven Class Spire (XR, Xenos p.32)

**L280** A Haven Spire is a high orbit defence choice for any Eldar fleet. It follows the standard rules for fleet support units as described in the main rulebook, except where modified below:  
Open · except game.js:2739; below game.js:2877, game.js:2911; rulebook game.js:707, game.js:2468

**L282** **Leadership:** A Haven Spire has a nominal leadership value of 8. However, a fleet's commander may lead the battle aboard the Haven Spire (even if normally forced to embark somewhere else), allowing it to use his or her leadership instead.  
Open · normally game.js:6445; instead game.js:2978, game.js:6123; forced game.js:2868, game.js:2877

**L284** **Docking:** Eldar ships can dock (or undock) with a Haven Spire in base contact by passing a leadership test. Ships that are docked cannot attack or launch ordnance, though holofields continue to work normally, and they can attempt special orders if desired. Vessels that remain docked with the station for one full turn gain +2D6 to repair critical damage in the end phase, and are considered to have reloaded ordnance for free. The station may also apply its repair bonus to itself if there are no ships docked with it at any point during its turn.  
Open · docked game.js:7241; normally game.js:6445; remain game.js:7161

**L286** **Webway Portal:** Many Eldar Havens are situated in deep space or near one of the Exodite Worlds, usually near a Webway Portal large enough for starships to traverse. The owning player may use the Webway to summon additional warships to its aid. If the fleet includes an Eldar Haven, it may take both Craftworld and/or Corsair Eldar ships as reserves at 50% of their normal cost. However, any such ships *must* start the game off the table. Beginning on turn 2, after the Eldar fleet moves, roll a D6. On a 5+, one reserve capital ship or escort squadron (owner's choice) appears along the table edge closest to the Eldar Haven. These reserve ships cannot move in the same turn they arrive.  
Open · enough docks.js:90; player game.js:7011; additional game.js:1076, game.js:7156

**L288** Note that if a fleet is led by a Hero of the Eldar, the bonus to the fleet's reserves ratio also applies to ships purchased through the Webway Portal.  
Open · applies game.js:2980; ratio game.js:3013, game.js:3014; webway game.js:5532, game.js:5536

**L290** **Hidden Base:** An Eldar Haven, even more so than other clandestine redoubts, relies more on its ability to remain hidden than any capacity to repulse a sustained assault. As a result, Haven Spires *cannot* be used in any battlezone from the Flare Region to the Inner Biosphere.  
Open · region game.js:2518; remain game.js:7161; biosphere game.js:2518, game.js:7156

**L292** When playing in a campaign, an Eldar fleet may start with a free Haven Spire in their fleet list, and may earn up to two more via special appeal roll (note that any that are lost still count against this limit). To do so, they must have 11+ renown and score 5+ on the appeal roll to succeed. Each Haven Spire on a player's campaign fleet list counts as a hidden base (see the Build-Up section of the campaign rules). In individual battles, the cost of any Haven Spire that participates must still be counted normally as part of the chosen forces.  
Open · counted game.js:3790; normally game.js:6445; player game.js:7011

**L294** When operating as a hidden base, if an Eldar Haven is revealed and survives the initial attack, the owning player can attempt to retreat the station back into the Webway to prevent further assaults on it. To do so, the owner rolls a D6 after the battle. On a roll of 1 the Haven Spire is lost in the Webway and must be struck from the roster. On a 2+, it has successfully traversed the Webway to a new system and must once again be located by an opponent before it can be attacked.  
Open · player game.js:7011; prevent game.js:2978; revealed game.js:2492

**L296** *XR differs (Xenos pp.31-32): the Haven Spire cannot move, and has a Netherfield and a Polarization Field.*  
Open · netherfield game.js:3996; cannot game.js:534, game.js:1111; xenos game.js:205, game.js:534

**L298** **Haven Spire Critical Hits Table** (Xenos p.32). The Haven Spire uses this table instead of the Eldar Critical Hits Table.  
Open · instead game.js:2978, game.js:6123; xenos game.js:205, game.js:534; critical game.js:614, game.js:1234

**L300**  ·  2D6  ·  Extra Damage  ·  Result  ·   
Open · no distinctive search term, inspect manually

**L302**  ·  2  ·  +0  ·  **Infinity circuit damaged.** The ship's infinity circuit is damaged by the hit. The ship's leadership is reduced by 1 until the damage is repaired. This penalty is cumulative for each time this system is damaged.  ·   
Open · reduced game.js:6483; repaired game.js:4329, game.js:5482; circuit game.js:2014, game.js:3618

**L303**  ·  3  ·  +0  ·  **Weapon batteries damaged.** The station's weapon batteries are taken offline by the hit and may not fire until the damage has been repaired.  ·   
Open · repaired game.js:4329, game.js:5482; taken game.js:1268, game.js:2945; station game.js:2141, game.js:5260

**L304**  ·  4  ·  +0  ·  **Pulsar lances damaged.** The station's pulsar lances are taken offline by the hit and may not fire until the damage has been repaired.  ·   
Open · repaired game.js:4329, game.js:5482; taken game.js:1268, game.js:2945; pulsar game.js:370, game.js:374

**L305**  ·  5  ·  +0  ·  **Launch bays damaged.** The station's launch bays collapse; the station may not launch ordnance until the damage has been repaired.  ·   
Open · repaired game.js:4329, game.js:5482; collapse game.js:2962, game.js:3661; station game.js:2141, game.js:5260

**L306**  ·  6  ·  +0  ·  **Solar collector scarred.** The ship's main solar sail is damaged, reducing the ship's energy reserves. All weapons systems are reduced to 50% effectiveness until the damage has been repaired.  ·   
Open · reduced game.js:6483; scarred game.js:3643; repaired game.js:4329, game.js:5482

**L307**  ·  7  ·  +1  ·  **Superstructure damaged.** A small breach occurs. Excess strain could threaten structural integrity. Until the damage is repaired, roll a D6 at the beginning of each of its turns. On a roll of 1, the station suffers 1 point of damage.  ·   
Open · could game.js:3268; suffers game.js:1094, game.js:3117; repaired game.js:4329, game.js:5482

**L308**  ·  8  ·  +0  ·  **Polarization Field Offline.** The station loses its ability to maintain position in space. Until repaired, the station drifts 5cm toward the nearest celestial phenomena and loses the effects of its polarization field.  ·   
Open · celestial game.js:2598, game.js:2685; repaired game.js:4329, game.js:5482; drifts game.js:2877, game.js:3527

**L309**  ·  9  ·  +1  ·  **Infinity Circuit Smashed.** The fine crystal matrix of the infinity circuit is shattered by the hit. The ship's Leadership is reduced by -3. This damage may not be repaired.  ·   
Open · reduced game.js:6483; shattered game.js:818; repaired game.js:4329, game.js:5482

**L310**  ·  10  ·  +0  ·  **Holofield generators destroyed.** The station's holofield generators are smashed to pieces. The ship no longer benefits from its holofields. This damage may not be repaired.  ·   
Open · generators game.js:3636, game.js:3647; holofields game.js:579, game.js:3997; repaired game.js:4329, game.js:5482

**L311**  ·  11  ·  +D3  ·  **Hull breach.** A huge gash is torn in the station's hull, causing carnage amongst the crew.  ·   
Open · breach game.js:8, game.js:734; station game.js:2141, game.js:5260; carnage game.js:291, game.js:433

**L312**  ·  12  ·  +D6  ·  **Bulkhead collapse.** Internal pillars buckle and twist, whole compartments crumple with a psychic scream of tortured wraithbone; just pray that some of the station holds together.  ·   
Open · psychic game.js:811, biofit.js:51; whole game.js:3171, game.js:3196; bulkhead game.js:3661, game.js:3747

### Booklet Hybrid Options (from XR)

**L316** These options are taken from XR's Eldar rules for use with the MMS ships; they are not part of MMS v2.0.  
Open · rules game.js:5983, game.js:6937; these game.js:6494, tauEmpire.js:20; taken game.js:1268, game.js:2945

**L318** - *Vampire Hunters* (Xenos pp.17, 20, 27-28): a Void Stalker, Void Dragon, or Dragonship with launch bays may add Vampire Hunters (torpedo bombers, TB 20cm) to its launch bays for +40 pts. Their torpedoes must re-roll missed attacks, like all Eldar torpedoes.  
Open · dragonship game.js:641, game.js:651; missed game.js:2974, game.js:4872; stalker game.js:368, game.js:583

**L320** - *Fusion and distortion torpedoes* (Xenos pp.17, 20, 26; follow the rules for melta and vortex torpedoes): a Void Stalker may take fusion or distortion torpedoes for +25 pts, as an alternative to boarding torpedoes. A Wyrmship may arm both keel torpedo launchers with fusion or distortion torpedoes for +50 pts.  
Open · rules game.js:5983, game.js:6937; stalker game.js:368, game.js:583; launchers game.js:614, game.js:1589

**L322** - *Mine launchers* (Xenos pp.33-34): up to two cruisers in the fleet may replace all of their launch bays with mine launchers for +5 pts per bay replaced. Mines do not benefit from stealth.  
Open · replaced mineFits.js:11; stealth game.js:3558, mineFits.js:12; launchers game.js:614, game.js:1589

**L324** *XR differs (Xenos p.21): XR also offers the Supernova's Prismatic Array, which is not part of MMS.*  
Open · which game.js:7156; supernova game.js:373, game.js:433; xenos game.js:205, game.js:534

### Fleet Composition (Corsair and Craftworld Fleet Lists)

**L328** Two fleet lists (*MMS pp.13, 23*): Corsair Eldar (attack rating 4) and Craftworld Eldar (attack rating 3). Each may take the other's ships as reserves at 3:1 (ships of a single type to one of the same type), or 2:1 if a Hero is included. Corsair carriers may launch any mix of Darkstar fighters and Eagle bombers; Craftworld carriers any mix of Nightwing fighters and Phoenix bombers. Ships with torpedo tubes are armed with Eldar torpedoes.  
Open · included game.js:673, biofit.js:66; single game.js:1130, game.js:1419; tubes game.js:1130, game.js:1798

**L330** **Corsair Eldar Fleet List** (*MMS p.13*)  
Open · corsair game.js:359, game.js:579

**L332**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L334**  ·  Fleet commander  ·  0-1 Lord. Fleets greater than 750 pts must include a Lord; fleets greater than 2000 pts must include a Dragon Prince  ·  Shadow Prince (Ld9, 1 re-roll) 50, Dragon Prince (Ld10, 1 re-roll, +1 in boarding) 100. Dragon Prince to Hero +50. Extra re-rolls: one 25, two 50, three 100  ·   
Open · include game.js:3813; prince game.js:580, game.js:691; dragon game.js:641, game.js:645

**L335**  ·  Gryphon Knights  ·  0-3  ·  Gryphon Knight 25  ·   
Open · knight game.js:672; knights game.js:215, game.js:218

**L336**  ·  Capital ships  ·  0-1 Void Dragon if the fleet is led by a Hero; 0-1 Void Stalker per 1000 points; 0-1 Supernova per 2 attack cruisers or light cruisers  ·  Void Dragon 320, Void Stalker 470, Supernova 270  ·   
Open · stalker game.js:368, game.js:583; supernova game.js:373, game.js:433; dragon game.js:641, game.js:645

**L337**  ·  Cruisers  ·  0-12  ·  Eclipse 260, Shadow 230, Aurora 140, Solaris 125  ·   
Open · aurora game.js:381, game.js:433; solaris game.js:383, game.js:433; eclipse game.js:375, game.js:433

**L338**  ·  Escorts  ·  Any number, in squadrons of two to six vessels; a squadron cannot have more than four two-hit escorts (XR, Xenos p.33)  ·  Hellebore 75, Aconite 60, Nightshade 50, Hemlock 50  ·   
Open · squadrons game.js:714, game.js:1632; cannot game.js:534, game.js:1111; hemlock game.js:391, game.js:433

**L340** **Craftworld Eldar Fleet List** (*MMS p.23*)  
Open · craftworld game.js:651, game.js:689

**L342**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L344**  ·  Fleet commander  ·  0-1 Admiral. Fleets greater than 750 pts must include an Admiral; fleets greater than 2000 pts must include a High Admiral  ·  Admiral (Ld9, 1 re-roll (Farseer)) 50, High Admiral (Ld10, 1 re-roll (Farseer), +1 in boarding) 100. High Admiral to Hero +50. Additional Farseers: one extra fleet re-roll 25, two 50  ·   
Open · include game.js:3813; additional game.js:1076, game.js:7156; admiral game.js:36, game.js:440

**L345**  ·  Other upgrades  ·  Seer Council 0-1, only with a High Admiral; Farseers 0-3; Aspect Warriors any Craftworld capital ship  ·  Seer Council 50, Farseer 15, Aspect Warriors 20  ·   
Open · warriors game.js:1141, game.js:1407; upgrades game.js:1234, game.js:6425; admiral game.js:36, game.js:440

**L346**  ·  Capital ships  ·  0-1 Void Dragon if led by a High Admiral; 0-1 Wyrmship per Dragonship; 0-1 Dragonship per 2 Wraithships (a Dragonship carrying the Admiral does not count toward the Wraithship limitation); Wraithships any number; 0-3 Ghostships  ·  Void Dragon 320, Wyrmship 470, Dragonship 270, Wraithship 180, Ghostships +0 (Ghost Dragon 270, Ghost Wraith 180)  ·   
Open · wraithship game.js:642; wraithships game.js:651; dragonship game.js:641, game.js:651

**L347**  ·  Escorts  ·  Any number, in squadrons of two to six vessels (XR, Xenos p.34)  ·  Shadowhunter 45  ·   
Open · shadowhunter game.js:643; squadrons game.js:714, game.js:1632; xenos game.js:205, game.js:534

**L348**  ·  Craftworld specials  ·  see the named ships' Notes  ·  Bahzhakhain 575, Wild Serpent 485, Flame of Asuryan 450, Shadow Point 550, Sword of Eldanesh 80  ·   
Open · asuryan game.js:818; named game.js:563; serpent game.js:1786

**L350** *XR differs (Xenos pp.33-34): Supernovas are limited to one per two cruisers (any cruisers). Craftworld battleships are limited to one per battlecruiser or grand cruiser, and battlecruisers to one per two cruisers.*  
Open · battlecruisers game.js:479, game.js:485; limited game.js:4399, game.js:4424; battleships game.js:563, game.js:607

## 10_necrons.md

### Necrons (Xenos p.38-51)

### Faction Rules

**L5** Source book: *BFG:XR - Ships of the Xenos*, "The Necrons in Battlefleet Gothic", "Necron Space Combat", "Necron Dynasty Upgrades" and "Scenarios & Campaigns". Printed pp.39-41 (PDF pp.43-45). Reminder: for this book, printed page + 4 = PDF page.  
Open · combat game.js:4615, game.js:4797; scenarios game.js:2241, game.js:7064; upgrades game.js:1234, game.js:6425

### Leadership & Special Orders

**L9** **Necron Leadership:** Although they are essentially fully automated, Necron ships must still generate leadership normally.  
Open · normally game.js:6445; leadership game.js:652, game.js:728; still game.js:714, game.js:2003

**L11** **All Ahead Full:** Necron propulsion systems are capable of interstellar travel without the need to enter the Warp. This 'inertialess drive' is fired whenever *All Ahead Full* orders are issued; instead of obeying the normal rules for this order, the ship gains D6x10cm additional movement distance, and may make a turn for every 20cm it travels. Any other rules concerning *All Ahead Full* special orders still apply normally.  
Open · normally game.js:6445; additional game.js:1076, game.js:7156; apply game.js:2352, game.js:6246

**L13** **Brace for Impact:** If a Necron vessel uses *Brace for Impact* special orders, its reactive hull save is improved to 2+, but its stealth properties are instantly compromised; the vessel's Armour value is reduced to 4+. This effect replaces the 4+ save usually granted to ships using *Brace for Impact* special orders, however all other effects (such as halving weapon strength, etc) are still applied as normal.  
Open · effect game.js:2980; reduced game.js:6483; granted game.js:1375, game.js:6085

**L15** **Lock On:** Only a Necron vessel's lightning arc and particle whips are affected by *Lock On* special orders; any attacks made by nightmare fields, star pulse generators, and/or portals receive no benefit.  
Open · generators game.js:3636, game.js:3647; vessel game.js:6090, game.js:6407; fields game.js:2412, game.js:2413

**L17** **Reload Ordnance:** Necron attack craft are usually only deployed for surface engagements. Likewise, Necrons do not use torpedoes at all. Thus, Necron ships may not use *Reload Ordnance* special orders, as they have no need to do so. (The Necron tomb complex is the exception; see Necron Ship Special Rules.)  
Open · rules game.js:5983, game.js:6937; deployed game.js:711, game.js:1580; special game.js:908, game.js:1589

### Reactive Hulls

**L21** Necron ships do not employ conventional shields of any kind. Necron vessels are immune to leadership, damage, and movement penalties from solar flares, radiation, gas clouds, and blast markers. They also gain a special save against incoming damage to represent the hull's adaptive qualities. This save is 6+ for escorts, 5+ for cruisers, and 4+ for battleships, applying any time a *Brace for Impact* save could be used (including against hit and run attacks). Finally, all Necron ships may repair critical damage on a roll of 4+ rather than only on a roll of 6.  
Open · conventional game.js:256; could game.js:3268; including game.js:2733

### Deadly Awakening

**L25** **Power Conservation:** At the beginning of each game, all Necron capital ships in the fleet must conserve power. Ships conserving power function as if they were crippled for all game purposes except scoring and other victory conditions. In addition, such vessels will automatically phase out if turned into a drifting or burning hulk; simply remove them instead.  
Open · automatically game.js:6078; conservation game.js:3556; conserving game.js:6483

**L27** **Escalating Threat:** The Necron fleet starts each game at alert level 1, before any modifiers.\* During the game, whenever an enemy ship or ordnance marker inflicts an unsaved hit (or hit-and-run raid) on a Necron vessel, the Necron fleet gains 1 alert level, up to a maximum of 5. Additionally, if the opposing fleet begins the game with a greater points limit worth of ships and/or defences on the table, the Necron fleet starts with +2 alert levels. Lastly, the presence of a hostile Space Hulk, Proteus Hive Ship, Planet Killer, or Activated Blackstone Fortress will also increase the Necrons' starting alert level by +1.  
Open · begins game.js:5761; escalating game.js:732; level game.js:2003

**L29** \*Ships of the Xenos does not state a starting alert level; the author has confirmed that the Necron fleet starts at alert level 1.  
Open · level game.js:2003; starting biofit.js:56; starts game.js:732, musterRules.js:9

**L31** **Awakening:** At the start of each Necron turn, note the fleet's current alert level and look up the corresponding row in the table below. Each Necron capital ship whose Leadership value equals or exceeds the indicated threshold (including any modifiers that would apply to its command checks, such as for 'Enemy Contacts') may awaken.  
Open · checks game.js:964; including game.js:2733; level game.js:2003

**L33**  ·  Alert Level  ·  Ld Required  ·   
Open · level game.js:2003; required game.js:601, game.js:602; alert game.js:723, game.js:728

**L35**  ·  1  ·  10+  ·   
Open · no distinctive search term, inspect manually

**L36**  ·  2  ·  9+  ·   
Open · no distinctive search term, inspect manually

**L37**  ·  3  ·  8+  ·   
Open · no distinctive search term, inspect manually

**L38**  ·  4  ·  7+  ·   
Open · no distinctive search term, inspect manually

**L39**  ·  5  ·  No Restriction  ·   
Open · no distinctive search term, inspect manually

**L41** Awakened vessels cease conserving power and operate normally for the rest of the game (even if their Leadership is later reduced), but are worth double the normal number of victory points. Note that this applies to Necron hulks left on the table as well, meaning that a player who destroys an awakened Necron capital ship can potentially earn up to 300% of its total cost in victory points (200% for destroying it, plus an extra 100% for capturing the hulk if they hold the field at the end of the game).  
Open · applies game.js:2980; conserving game.js:6483; destroying game.js:730

**L43** **Scenario Reinforcements:** Necron capital ships which arrive as reinforcements after the first turn of the game are always treated as awakened, regardless of the fleet's alert level.  
Open · level game.js:2003; which game.js:7156; awakened game.js:2030, game.js:6483

### Without a Trace

**L47** The Necrons seldom leave anything behind after a battle, even when defeated. If in danger, they typically prefer to phase out and disengage rather than fight to the end, and will try to destroy any of their own ships unable to escape, rather than let them be captured. At the end of its movement phase, a Necron ship may choose to automatically disengage. This does not require a leadership check; the vessel simply vanishes. Should a Necron vessel actually be destroyed and remain as a hulk, other friendly Necron ships may fire upon it by passing a target priority check. Necron hulks have 4+ Armour, as the stealth properties of their hulls are compromised.  
Open · automatically game.js:6078; behind game.js:726; remain game.js:7161

**L49** **Scoring:** Necron escorts are scored normally for all disengagement conditions, and the VP flowchart for capital ships has been removed (Xenos change log, p.127).  
Open · normally game.js:6445; removed game.js:4531, game.js:4532; xenos game.js:205, game.js:534

### Necron Weapons

**L53** **Nightmare Field:** A nightmare field targets one enemy capital ship or escort squadron within 20cm, which must then take a leadership test. If it passes, the attack has no effect. If the test is failed, the target's Leadership is reduced by 1 for the rest of the game and it (or its squadron, if any) cannot use any special orders until after the end of its next turn, including *Brace for Impact*. Furthermore, when activating a nightmare field, any enemy attack craft and boarding torpedoes within 20cm are destroyed on a roll of 4+ (resolved individually for each marker, even if part of a wave), regardless of the outcome of the target's leadership test. Necron vessels may not use their nightmare field while crippled or on any special orders except *Lock On*.  
Open · effect game.js:2980; except game.js:2739; including game.js:2733

**L55** **Star Pulse Generator:** When used, a star pulse generator makes a single roll to-hit against the nearest Armour value of each non-Necron ship within 20cm. (It cannot damage Necron ships, even if they are enemies.) Furthermore, when activating a star pulse generator, any enemy ordnance markers within 20cm are destroyed on a roll of 4+ (resolved individually for each marker, even if part of a wave). Necron vessels may not fire their star pulse generators while crippled or on any special orders except *Lock On*.  
Open · except game.js:2739; individually docks.js:140; generators game.js:3636, game.js:3647

**L57** **Particle Whip:** A particle whip functions in the same way as a regular lance weapon, except that any roll to-hit that scores a '6' bypasses the target's shields (as well as any holofields, shadowfields, or other defence besides *Brace for Impact*), affecting the targeted ship directly. If multiple dice score hits, the attacker chooses the order to apply the results.  
Open · except game.js:2739; apply game.js:2352, game.js:6246; bypasses musterRules.js:11, musterRules.js:13

**L59** **Lightning Arc:** Lightning arcs function as weapons batteries that treat all non-defence targets as closing on the gunnery table (though they must still roll against the Armour value of the nearest facing). In addition, lightning arcs ignore all gunnery-related effects of holofields and shadowfields (they do not suffer a right column-shift, but also cannot place tracking marks, etc). Lastly, a lightning arc with multiple firing arcs may split its firepower between them (in any proportions) without requiring a target priority test. In this case, it must shoot the closest valid target in each arc. Note that all firepower directed at each chosen target must be resolved in a single attack.  
Open · ignore game.js:567; suffer game.js:6123; between game.js:2632, game.js:7089

**L61** **Portals:** Necron ships equipped with portals replace their normal teleport attack with a number of portal attacks as shown in their profile. These are resolved exactly like standard teleport attacks, with the following exceptions:  
Open · resolved game.js:3094, game.js:4735; these game.js:6494, tauEmpire.js:20; normal game.js:2001, game.js:2590

**L63** - Portals may be used against targets with more hits than the attacker.  
Open · against game.js:498, game.js:1320; portals game.js:318, game.js:321; attacker game.js:711, game.js:723

**L65** - Portals may be used while crippled or on special orders.  
Open · portals game.js:318, game.js:321; special game.js:908, game.js:1589

**L67** - Penalties that reduce the effectiveness of a ship's direct fire weapons (crippling, special orders, etc) will apply to its portal strength as well. However, portals always round their strength down instead of up.  
Open · apply game.js:2352, game.js:6246; instead game.js:2978, game.js:6123; always game.js:560, game.js:567

**L69** **Remastered:** Battlefleet Gothic Remastered treats the nightmare field and star pulse generator as area-effect weapons that do not aim and are not directed at a particular target; they are not blocked by line of sight obstructions such as hulks, minefields or celestial phenomena, and cannot be saved against by holofields (Remastered p.64). It also states that Necron portals are not teleport attacks in the normal manner (Remastered p.92).  
Open · effect game.js:2980; celestial game.js:2598, game.js:2685; sight game.js:831, game.js:4175

### Dynasty Upgrades

**L73** These upgrades are found only in Necron Dynasty fleets; costs are in the Necron Dynasty Fleet List.  
Open · these game.js:6494, tauEmpire.js:20; upgrades game.js:1234, game.js:6425; found game.js:2602, game.js:2610

**L75** - *Bloodswarm Nanoscarabs:* A ship carrying bloodswarm nanoscarabs adds +1 to the results of its portal attacks.  
Open · bloodswarm game.js:1130; nanoscarabs game.js:1130; results game.js:5129, game.js:5160

**L77** - *Reciprocating Tesla Pylons:* A ship with reciprocating tesla pylons increases its total lightning arc firepower by 50%, but must divide its firepower equally between each firing arc (rounding down), even if a given arc has no possible targets. Apply this effect before any other modifications.  
Open · effect game.js:2980; equally game.js:6283; apply game.js:2352, game.js:6246

### Critical Hits & Campaigns

**L81** **Critical Hits:** Necron vessels use the Necron Critical Hits Table (Appendix 3, p.226). Note that some results will inflict a leadership penalty on the ship, as shown in the 'Extra Damage' column. These penalties are applied each time the system is hit, just like any other extra damage, and cannot be removed during the game, even if the system is repaired. If playing in a campaign, these leadership penalties are automatically repaired at the end of each game, in the same way as critical damage results.  
Open · automatically game.js:6078; playing game.js:6468, game.js:6805; these game.js:6494, tauEmpire.js:20

**L83** **Campaign Refits & Crew Skills:** In a campaign, a Necron fleet does not earn refits or crew skills. Whenever a ship would earn a crew skill or an appeal for a refit is granted, the fleet gains one repair point instead.  
Open · appeal game.js:1258, game.js:1579; granted game.js:1375, game.js:6085; skill game.js:1224, game.js:1589

**L87** Necron ships have no shields; the Sh column shows the reactive hull save (RH), which applies wherever a *Brace for Impact* save could be used. Lightning arcs are weapons batteries, particle whips are lances, star pulse generators are area effect within 20cm, and portals replace the ship's teleport attack.  
Open · applies game.js:2980; could game.js:3268; effect game.js:2980

**L89** **Arcs:** (F) = one mount firing forward. (L/R), (L/F/R) = one lightning arc or particle whip mount that can fire into any of those arcs; a lightning arc may split its firepower between its arcs, shooting the closest target in each (see Necron Weapons).  
Open · between game.js:2632, game.js:7089; closest game.js:3953, game.js:5954; forward game.js:936, game.js:6798

### Battleships

**L93**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Cruisers

**L99**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Escorts

**L107**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Planetary Defences

**L114**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

**L116**  ·  Necron Tomb Complex *Ground*  ·  175  ·  Special  ·  Special  ·  \-  ·  \-  ·  RH 4+  ·  6+  ·  3  ·  Lightning Arc 30cm FP10 (All Round); Launch Bays S6 (Night Scythes AB 30cm, Doom Scythes BMR 20cm, Night Shrouds TB 20cm)  ·  0-1. Ld 7. Cannot be destroyed. Rules: see Necron Ship Special Rules  ·   
Open · scythes game.js:649; shrouds game.js:649; rules game.js:5983, game.js:6937

### Necron Ship Special Rules

### Reaper Class Grand Harvest Ship (Xenos p.43)

**L125** **Nebuloscope Pylons:** Every vessel in the fleet gains an extra +1Ld bonus to its command checks from the 'Enemy Contacts' modifier in addition to the standard effect (this bonus is not cumulative, regardless of the number of nebuloscope pylons in the fleet). Nebuloscope pylons will function while conserving power, but not if the ship is actually crippled due to damage suffered.  
Open · checks game.js:964; conserving game.js:6483; effect game.js:2980

### Shroud Class Light Cruiser (Xenos p.45)

**L129** **Negative Energy Veil:** A ship with a negative energy veil is ignored for the purpose of the 'Enemy Contacts' modifier on opposing vessels' command checks and cannot be detected by mines or minefields (though it will still be attacked by enemy mines in base contact). Additionally, while conserving power, the ship cannot be fired upon unless the attacker first passes a target priority check (even if it is the closest, or only, target).  
Open · checks game.js:964; conserving game.js:6483; detected game.js:7089

**L131** **Nebuloscope Pylons:** Every vessel in the fleet gains an extra +1Ld bonus to its command checks from the 'Enemy Contacts' modifier in addition to the standard effect (this bonus is not cumulative, regardless of the number of nebuloscope pylons in the fleet). Nebuloscope pylons will function while conserving power, but not if the ship is actually crippled due to damage suffered.  
Open · checks game.js:964; conserving game.js:6483; effect game.js:2980

**L133** **Special Refits:** When included in a Necron Dynasty fleet, a Shroud class light cruiser may remove its nebuloscope pylons to choose any combination of the following options at no extra cost. (If both Khopesh and Cartouche configuration are chosen, the resulting particle whips are combined into a single FP2 weapon.)  
Open · configuration game.js:6483, biofit.js:3; included game.js:673, biofit.js:66; single game.js:1130, game.js:1419

**L135** - *War Configuration:* the ship exchanges its negative energy veil for +2 Hits and +1 Turrets.  
Open · configuration game.js:6483, biofit.js:3; negative game.js:3870, game.js:3875; energy game.js:1022, game.js:1026

**L137** - *Khopesh Configuration:* the ship's lightning arc is restricted to firing Left / Right only in exchange for a particle whip (45cm, FP1, L/F/R).  
Open · configuration game.js:6483, biofit.js:3; khopesh game.js:1130, game.js:1424; firing game.js:1802, game.js:6123

**L139** - *Cartouche Configuration:* the ship's lightning arc is reduced to FP8 in exchange for a particle whip (45cm, FP1, L/F/R).  
Open · reduced game.js:6483; configuration game.js:6483, biofit.js:3; cartouche game.js:1130, game.js:1424

### Dirge Class Raider (Xenos p.46)

**L143** A Dirge class raider may be used as a convoy or system ship in any scenario where such units are allowed. Dirges used this way must follow the rules for support units, reduce their base speed to 25cm, and will gain a transport capacity of 1. In all other respects they remain Necron ships.  
Open · dirges game.js:574; remain game.js:7161; rules game.js:5983, game.js:6937

### Deathseed Minefield and Deathseed Mine (Xenos p.47)

**L147** A deathseed minefield follows all the normal rules for minefields as described in the main rulebook, except that in all cases it will generate deathseed mines rather than normal mines, including when it attacks a detected ship inside the field. Deathseed mines follow all the normal rules for orbital mines as described in the main rulebook and the standard Fleet Support list, with the exception that damage from deathseed mines will ignore a target's shields in the same manner as other ordnance such as torpedoes, bombers, etc.  
Open · detected game.js:7089; except game.js:2739; ignore game.js:567

**L149** *XR (Xenos p.47) prices the deathseed minefield at 50 points. All mines ignore shields in this booklet (s.17), so the deathseed rule gives no extra effect, and the minefield costs 40 points, the same as a standard minefield.*  
Open · booklet game.js:31; effect game.js:2980; ignore game.js:567

### Necron Pylon (Xenos p.48)

**L153** A Necron pylon is a planetary defence choice for a Necron fleet. It follows all the rules for ground facilities found in the main rulebook, and may be placed overlapping with a Necron tomb complex.  
Open · rulebook game.js:707, game.js:2468; rules game.js:5983, game.js:6937; found game.js:2602, game.js:2610

### Necron Tomb Complex (Xenos p.49)

**L157** **Using a Tomb Complex:** A Necron tomb complex is a planetary defence choice available to the Necrons. It counts as a ground facility in all respects and follows all the rules for such units found in the main rulebook. A Necron player cannot have more than one tomb complex.  
Open · player game.js:7011; rulebook game.js:707, game.js:2468; rules game.js:5983, game.js:6937

**L159** **Leadership & Special Orders:** Like other planetary defences, a tomb complex has a nominal leadership of 7. It may only use *Reload Ordnance* (ignoring the usual Necron restrictions) and *Brace for Impact* special orders. Bracing affects a tomb complex just like it would a Necron ship.  
Open · ignoring game.js:1320; leadership game.js:652, game.js:728; special game.js:908, game.js:1589

**L161** **Deployment:** When a tomb complex is deployed, mark a line 2D3x5cm along the table edge representing the planet's surface on the low orbit table. (If necessary, use asteroids or other terrain markers to denote this area.) This region counts as the 'base' of the tomb complex. All measurements for the complex are made to or from the nearest point along this portion of the table edge, in the same way that a ship normally measures distance to a table edge.  
Open · normally game.js:6445; region game.js:2518; deployed game.js:711, game.js:1580

**L163** **Weapons Systems:** A tomb complex may fire its lightning arc and/or launch attack craft from any point along its length. Note that the lightning arc may be fired from a different point than from where any ordnance was launched, and vice versa.  
Open · different game.js:4122, game.js:4127; launched game.js:3901, game.js:4358; point game.js:714, game.js:717

**L165** **Necron Ordnance:** The Necrons use the following attack craft: Night Scythes, which follow the rules for assault boats; Doom Scythes, which follow the rules for bombers; Night Shrouds, which follow the rules for torpedo bombers.  
Open · scythes game.js:649; shrouds game.js:649; which game.js:7156

**L167** **Damage Control:** A tomb complex may re-roll the dice to repair critical damage, in addition to succeeding on a 4+ like other Necron units.  
Open · repair game.js:567, game.js:984; necron game.js:318, game.js:322; control game.js:1074, game.js:1079

**L169** **Buried Citadel:** A tomb complex cannot be destroyed. Instead, for each point of damage inflicted upon a tomb complex, place a blast marker in contact along its length, as close to the firer as possible. For each blast marker in contact, reduce the firepower/strength of the tomb's armaments by 1 (to a minimum of zero). Apply any critical hits normally. Note that a tomb complex removes D6 blast markers in contact at the end of each turn, just like other stationary defences.  
Open · normally game.js:6445; apply game.js:2352, game.js:6246; minimum game.js:579, game.js:1027

**L171** **Tomb Raiding:** A tomb complex does not have any effect on the scoring of assault points or the successful extermination of a planet; any invaders will treat an attack on a tomb world just like any other planetary assault or Exterminatus scenario. However, a commander may attack a tomb complex directly. When an opponent lands a ship on a tomb complex, he or she may roll a D6. On a result of 5+, that player places D3 blast markers in contact with the tomb complex and (if the scenario uses assault points) scores +1 assault point. On a result of 4 or less, the landing ship counts as being destroyed! If a capital ship (which cannot land) crashes into the complex, it is treated as ramming the tomb (counting the tomb as having 10 hits and being rammed from the front). Note that damage to the crashing ship is resolved before removing it, meaning that catastrophic damage effects (such as a plasma drive overload) will affect the tomb complex normally.  
Open · catastrophic game.js:3043; effect game.js:2980; normally game.js:6445

### Fleet Composition (Harvest and Dynasty Fleet Lists)

**L175** Two fleet lists (*Xenos p.50-51*): the Harvest fleet (attack rating 4) and the Dynasty fleet (attack rating 3). Neither will ever provide ships to or take ships from any other fleet list as reserves or allies. Both must include at least one capital ship, and may include up to twenty-four escorts in squadrons of two to six ships; a squadron cannot have more than four two-hit escorts. Necrons cannot use the generic fleet support units (see Support Assets); their planetary defences are listed above.  
Open · above game.js:6443; generic game.js:7111; include game.js:3813

**L177** **Necron Harvest Fleet List** (*Xenos p.50*)  
Open · harvest game.js:321, game.js:322; xenos game.js:205, game.js:534; necron game.js:318, game.js:322

**L179**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L181**  ·  Fleet commander  ·  1 Monument (required), automatically assigned to the largest capital ship in the fleet. A Sepulchre requires a tombship; a Monolith requires a tombship or harvest ship. A Monument comes with one re-roll for free  ·  Obelisk free, Monolith (Ld9) 50, Sepulchre (Ld10, free nightmare field) 75. Re-rolls: one 25, two 75  ·   
Open · automatically game.js:6078; largest game.js:577; monolith game.js:568, game.js:577

**L182**  ·  Tombships  ·  up to one per harvest ship  ·  Cairn Class Tombship 500  ·   
Open · tombship game.js:318, game.js:572; cairn game.js:318, game.js:433; harvest game.js:321, game.js:322

**L183**  ·  Harvest Ships  ·  0-6  ·  Scythe Class Harvest Ship 275  ·   
Open · scythe game.js:322, game.js:433; harvest game.js:321, game.js:322

**L184**  ·  Light Cruisers  ·  0-3  ·  Shroud Class Light Cruiser 155  ·   
Open · shroud game.js:327, game.js:433

**L185**  ·  Escorts  ·  up to 24, squadrons of 2-6 (max four two-hit escorts per squadron)  ·  (0-12) Jackal 60, (0-12) Dirge 40  ·   
Open · squadrons game.js:714, game.js:1632; jackal game.js:329, game.js:433; dirge game.js:331, game.js:433

**L187** **Necron Dynasty Fleet List** (*Xenos p.51*)  
Open · dynasty game.js:649, game.js:1137; xenos game.js:205, game.js:534; necron game.js:318, game.js:322

**L189**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L191**  ·  Fleet commander  ·  0-1 Necron Lord, assigned to any capital ship; one must be included if the fleet is worth at least 750 points. A Necron Lord comes with one re-roll for free  ·  Overlord (Ld9) 50, Nemesor (Ld10) 75. Re-rolls: one 25, two 75  ·   
Open · nemesor game.js:649; included game.js:673, biofit.js:66; comes game.js:2052, game.js:2785

**L192**  ·  Lord's vessel upgrades  ·  for the Necron Lord's vessel  ·  Bloodswarm Nanoscarabs 10, Reciprocating Tesla Pylons 15, Nightmare Field\* 25  ·   
Open · bloodswarm game.js:1130; nanoscarabs game.js:1130; vessel game.js:6090, game.js:6407

**L193**  ·  Secondary  ·  0-2 Crypteks, each assigned to any ship or squadron; each may buy one re-roll for +15, usable only for their assigned ship or squadron  ·  Cryptek (+1Ld) 30  ·   
Open · crypteks game.js:1420; secondary game.js:1070, game.js:1130; assigned game.js:4081, game.js:4082

**L194**  ·  Tombships  ·  up to one per two harvest ships and/or light cruisers  ·  Cairn Class Tombship 500  ·   
Open · tombship game.js:318, game.js:572; cairn game.js:318, game.js:433; harvest game.js:321, game.js:322

**L195**  ·  Grand Harvest Ships  ·  up to one per two harvest ships and/or light cruisers  ·  Reaper Class Grand Harvest Ship 355  ·   
Open · reaper game.js:321, game.js:433; harvest game.js:321, game.js:322; grand game.js:142, game.js:185

**L196**  ·  Harvest Ships  ·  0-3  ·  Scythe Class Harvest Ship 275  ·   
Open · scythe game.js:322, game.js:433; harvest game.js:321, game.js:322

**L197**  ·  Light Cruisers  ·  0-6  ·  Shroud Class Light Cruiser 155  ·   
Open · shroud game.js:327, game.js:433

**L198**  ·  Escorts  ·  up to 24, squadrons of 2-6 (max four two-hit escorts per squadron)  ·  (0-12) Jackal 60, (0-12) Dirge 40  ·   
Open · squadrons game.js:714, game.js:1632; jackal game.js:329, game.js:433; dirge game.js:331, game.js:433

**L200** \*Requires a tombship or grand harvest ship.  
Open · tombship game.js:318, game.js:572; requires game.js:577, game.js:1395; harvest game.js:321, game.js:322

**L202** **Commander re-rolls:** All fleet commander re-rolls are attached to the fleet's monument, so they are lost if the monument's carrier ship is removed from the table (Xenos change log, p.127). The Monument damaged critical (Appendix 3) also stops the re-rolls and any nightmare field until repaired.  
Open · stops game.js:5230, game.js:5573; repaired game.js:4329, game.js:5482; monument game.js:577, game.js:2042

## 11_orks.md

### Orks (Xenos p.58-73)

### Faction Rules

**L5** Source book: *BFG:XR - Ships of the Xenos*, "Orks in Battlefleet Gothic" and "Clanz and Commanders". Printed pp.54-57 (PDF pp.58-61). Reminder: for this book, printed page + 4 = PDF page.  
Open · commanders game.js:707, game.js:709; source game.js:1517, game.js:1518; xenos game.js:205, game.js:534

### Leadership & Special Orders

**L9** Ork ships and squadrons roll for random leadership:  
Open · squadrons game.js:714, game.js:1632; leadership game.js:652, game.js:728

**L11**  ·  D6 Roll  ·  Leadership  ·   
Open · leadership game.js:652, game.js:728

**L13**  ·  1  ·  5  ·   
Open · no distinctive search term, inspect manually

**L14**  ·  2-3  ·  6  ·   
Open · no distinctive search term, inspect manually

**L15**  ·  4-5  ·  7  ·   
Open · no distinctive search term, inspect manually

**L16**  ·  6  ·  8  ·   
Open · no distinctive search term, inspect manually

**L18** **Da Boss' Orderz:** When a ship or squadron led by a commander fails a leadership test, you may re-roll the result without using a fleet commander re-roll. Each time you use this ability (regardless of outcome), resolve one hit-and-run attack against the commander's ship or a member of the same squadron within 15cm. This attack uses the bonuses of the commander's vessel, cannot be saved by bracing, and you cannot re-roll the result of a single test more than once. If a squadron with multiple commanders fails a leadership test, this ability is resolved only once for the entire squadron, and the attack is made by the commander's vessel with the highest Ld in the squadron.  
Open · orderz game.js:3105, game.js:3117; resolved game.js:3094, game.js:4735; vessel game.js:6090, game.js:6407

**L20** **Mob Rule:** While an Ork escort squadron has at least two remaining ships, it may attempt a command check using its current number of members as its Ld value (max Ld8) instead of rolling normally. This 'mob rule' check may be attempted even if another ship or squadron in the fleet has failed a command check on the same turn. If an escort squadron fails a command check it cannot make a second attempt using this rule, and vice versa. A command check attempted with this rule is subject to Ld modifiers, applied after adjusting for the limit above (so a 10-ship squadron with -2Ld tests at Ld6, while one with +2Ld tests at Ld10).  
Open · above game.js:6443; normally game.js:6445; members game.js:5170, game.js:5171

**L22** **'Ere We Go!:** All Ork ships and squadrons automatically pass command checks to go on *All Ahead Full*. However, Ork drive systems are less efficient, so Ork vessels on *All Ahead Full* only add +3D6cm to their speed instead of +4D6cm.  
Open · automatically game.js:6078; checks game.js:964; instead game.js:2978, game.js:6123

**L24** **Boarding Actions:** Ork ships have a crew damage bonus of +1.  
Open · bonus game.js:1211, game.js:1219

### Ork Ship Upgrades.

**L28** - *Soopa Boostas:* adds an extra +1D6cm to speed when on *All Ahead Full*, and +5cm to regular speed. Ships always equipped with them have this extra speed in their profile.  
Open · boostas game.js:1129; soopa game.js:1129, game.js:1164; regular game.js:1126, game.js:2346

**L30** - *Magno-Tracktor Beams:* when the ship moves into base contact with an enemy vessel, it may immediately stop all movement (ignoring minimum speed or other requirements); if it does, it must declare a boarding action against the contacted ship. Crippled vessels cannot use them.  
Open · declare game.js:6085; ignoring game.js:1320; immediately game.js:2248, game.js:4245

**L32** - *Kustom Force Fields:* replaces one of the ship's shields (losing a point of shield strength) with +D3 shields, rolled randomly each game turn when the ship first comes under attack or would otherwise need its shields.  
Open · force game.js:626, game.js:834; replaces tauEmpire.js:20, tauEmpire.js:21; comes game.js:2052, game.js:2785

### Hull Krusha & Ork Weapons

**L38** **Hull Krusha:** inflicts one automatic hit when it successfully rams an enemy target, resolved before rolling for any other damage.  
Open · krusha game.js:1129, game.js:2945; resolved game.js:3094, game.js:4735; automatic game.js:3122, game.js:5328

**L40** Some Ork weapons have random firepower or strength (e.g. D6+1). Roll each time the weapon is fired; when combining several such weapons in one attack, roll for each separately before adding firepower/strength together.  
Open · separately game.js:2980; firepower game.js:560, game.js:4003; together game.js:652, game.js:2492

**L42** **Gunz:** The so-called 'gunz' are the most basic of Ork munitions, and follow all the usual rules for macrobatteries.  
Open · rules game.js:5983, game.js:6937; follow game.js:2267, game.js:2668

**L44** **Heavy Gunz:** massed short-range arrays. Two firepower values: the first used at 15cm+ range, the second (in brackets) within 15cm. Combine with gunz as for regular macrobatteries.  
Open · firepower game.js:560, game.js:4003; regular game.js:1126, game.js:2346; massed game.js:4275, game.js:4281

**L46** **Zzapp Gunz:** These function as lances that can only score hits on a roll of 5+ instead of 4+. If a score of 1 is rolled when determining the firepower of a ship's zzapp gunz (on the actual dice, not the D3 result), place a blast marker in contact with the rear arc of that ship's base. This may only occur once per turn, and does not apply to zzapp gunz with fixed firepower values.  
Open · apply game.js:2352, game.js:6246; these game.js:6494, tauEmpire.js:20; firepower game.js:560, game.js:4003

**L48** **Killkannons:** a killkannon is a salvaged bombardment cannon, a salvaged nova cannon, or just a very large gun that is well made by Ork standards. They fire in the same way as macrobatteries with two exceptions: they always score hits on a roll of 4+, regardless of the target's Armour value (even versus ordnance); and any critical hit roll for a hit inflicted by a killkannon will succeed on a roll of 4+ instead of only on a roll of 6.  
Open · killkannon game.js:122, game.js:1127; instead game.js:2978, game.js:6123; always game.js:560, game.js:567

**L50** **Torpedo Launchas & Launch Bays:** Ork ships may never combine torpedoes into larger salvos. When calculating attack craft launch limits, always use the highest possible value for the fleet.  
Open · never game.js:3533, game.js:6489; highest game.js:732, game.js:1084; always game.js:560, game.js:567

**L52** **Looted Torpedoes:** roll on this table at the start of the game, gaining the type shown in addition to other torpedoes carried:  
Open · carried game.js:1877, game.js:2845; shown game.js:6338, game.js:6340; looted game.js:1126, game.js:1127

**L54**  ·  D6  ·  Torpedo Type  ·   
Open · torpedo game.js:31, game.js:267

**L56**  ·  1  ·  Short Burn Torpedoes  ·   
Open · no distinctive search term, inspect manually

**L57**  ·  2  ·  Barrage Bombs  ·   
Open · bombs game.js:730, game.js:4036; barrage game.js:886, game.js:895

**L58**  ·  3  ·  Guided Torpedoes  ·   
Open · guided game.js:886, game.js:895

**L59**  ·  4  ·  Seeking Torpedoes\*  ·   
Open · seeking game.js:886, game.js:4073

**L60**  ·  5  ·  Melta Torpedoes\*  ·   
Open · melta game.js:886, game.js:3735

**L61**  ·  6  ·  Vortex Torpedoes\*  ·   
Open · vortex game.js:886, game.js:3735

**L63** \*Usable only once per game.  
Open · no distinctive search term, inspect manually

**L65** **Turret Defences:** Ork turrets only score hits on 5+ rather than 4+, and do not differentiate between attack craft, torpedoes, and mines: Ork vessels always use their turrets against all attacking ordnance, regardless of type.  
Open · attacking game.js:560, game.js:2978; between game.js:2632, game.js:7089; always game.js:560, game.js:567

**L67** **Ork Fighta-Bommerz:** multi-role attack craft (section 24) with limited armaments. Each squadron makes only D3+1 attacks, and they cannot suppress turrets (section 27). The target's turrets value cannot reduce a squadron's attacks below 1 (section 20), as Ork pilots always try to ram the target. Squadrons shot down by the turrets are still removed as normal and make no attacks.  
Open · suppress game.js:4715; below game.js:2877, game.js:2911; makes game.js:543, game.js:6443

**L69** **Grabbin' Klaws:** after a ship with grabbin' klaws resolves a boarding roll as the attacker, if it failed to destroy the defender (and was not destroyed itself), roll 2D6. If both dice score 4+, the Ork vessel and the defending ship become temporarily locked together (as a drawn combat). This does not change the actual outcome of the boarding action, and the ships only stay locked together until the end of the next turn (rather than until one side has been destroyed). Ships may continue to use their grabbin' klaws while locked in combat this way, making it possible to keep holding on to a target (provided they continue to roll two 4+ results). If several ships with grabbin' klaws combine their efforts in one boarding action, roll 1D6 per set of klaws at once instead of separate 2D6 rolls; if at least two of those dice score 4+, all attackers with klaws lock onto the defender and keep combining boarding efforts each turn they stay locked. Crippled ships cannot use grabbin' klaws.  
Open · defending docks.js:16; combat game.js:4615, game.js:4797; grabbin game.js:1129, game.js:3045

### Clanz and Commanders

**L75** No capital ship or escort squadron may be led by more than one character for any reason.  
Open · capital game.js:537, game.js:571

**L77** **Warboss:** a vessel embarking a warboss doubles its troop rating.  
Open · vessel game.js:6090, game.js:6407; doubles game.js:1091, game.js:2001; warboss game.js:561, game.js:693

**L79** **Freebooter Kaptin:** a capital ship or escort squadron led by a Freebooter kaptin adds +1 to its randomly generated leadership.  
Open · freebooter game.js:693; kaptin game.js:693; leadership game.js:652, game.js:728

**L81** **Big Mek:** any capital ship embarking a big mek rolls an extra D6 when repairing critical damage. If a vessel led by a big mek has no critical damage, it may instead roll to restore one lost hit point, exactly as if it were rolling to repair critical damage. A big mek cannot restore more than one hit point per turn, and cannot increase a ship's hit points above its starting capacity.  
Open · above game.js:6443; repairing game.js:498; starting biofit.js:56

**L83** **Nob:** a ship or squadron led by a Nob gains no extra bonuses, but as a special character a Nob may purchase commander upgrades.  
Open · upgrades game.js:1234, game.js:6425; special game.js:908, game.js:1589; commander game.js:549, game.js:1401

**L85** **Kustom Upgrades** (each purchasable once per character, affecting only the commander's vessel):  
Open · vessel game.js:6090, game.js:6407; upgrades game.js:1234, game.js:6425; kustom game.js:117, game.js:1130

**L87**  ·  Upgrade  ·  Effect  ·   
Open · effect game.js:2980; upgrade game.js:1389

**L89**  ·  Extra Turrets  ·  +2 Turrets, to a max of 6.  ·   
Open · no distinctive search term, inspect manually

**L90**  ·  Soopa Tellyporta  ·  Hit-and-run teleport attack range becomes 30cm (other restrictions still apply).  ·   
Open · tellyporta game.js:1164; apply game.js:2352, game.js:6246; soopa game.js:1129, game.js:1164

**L91**  ·  Extra Power Field  ·  +1 Shields. Combinable with kustom force fields.  ·   
Open · force game.js:626, game.js:834; fields game.js:2412, game.js:2413; kustom game.js:117, game.js:1130

**L92**  ·  Mega Armoured Boarding Parties  ·  The commander's vessel increases its crew damage bonus to +2, and adds +1 to its score when making hit-and-run raids (including those made by ordnance it launches). In addition, all enemy hit-and-run attacks against the commander's vessel subtract 1 from their result.  ·   
Open · including game.js:2733; armoured game.js:1164, game.js:1234; vessel game.js:6090, game.js:6407

**L93**  ·  Mad Meks  ·  When rolling to repair critical damage, the commander's vessel will succeed on a roll of 4+ instead of 6. Combinable with the big mek bonus.  ·   
Open · vessel game.js:6090, game.js:6407; instead game.js:2978, game.js:6123; repair game.js:567, game.js:984

**L94**  ·  More Dakka!  ·  Once per turn, the commander's vessel may re-roll the random firepower/strength of one of its weapons, taking the second result, even if it is worse.  ·   
Open · worse game.js:3143; vessel game.js:6090, game.js:6407; dakka game.js:463, game.js:839

**L95**  ·  Grot Riggers  ·  +1Ld when attempting *Reload Ordnance*. A capital ship squadron may not benefit from more than one copy of this upgrade.  ·   
Open · riggers game.js:1164; upgrade game.js:1389; capital game.js:537, game.js:571

### Da Ork Clanz & Looted Vessels

**L101** An Ork commander that purchases the appropriate clan upgrade from the Ork fleet list belongs to that clan and will apply that clan's corresponding bonus to all of the ships under his direct authority. A commander has direct authority over his own capital ship or escort squadron, plus up to one additional capital ship or escort squadron if he is a Big Boss, or up to two additional capital ships or escort squadrons if he is a Mega Boss. A ship or squadron may only be under the authority of one commander (if any). Ships cannot have multiple clan bonuses, and no squadron can contain ships with different clan affiliations. A commander's re-rolls may not be used for any ships or squadrons with a different clan affiliation (commanders and ships without a clan are exempt from this restriction). All affiliations must be determined when forces are chosen, and persist regardless of a commander's status.  
Open · authority game.js:1405; belongs game.js:605; exempt game.js:651

**L103**  ·  Clan  ·  Bonus  ·   
Open · bonus game.js:1211, game.js:1219

**L105**  ·  Goffs  ·  Goff vessels always pass leadership tests to ram and add their turrets to their troop rating in any boarding action they initiate (limit +1 for escorts due to their size).  ·   
Open · goffs game.js:1133; tests game.js:652, game.js:971; leadership game.js:652, game.js:728

**L106**  ·  Evil Sunz  ·  Extra +2D6cm to speed while on *All Ahead Full*.  ·   
Open · ahead game.js:560, game.js:726

**L107**  ·  Bad Moons  ·  Bad Moons vessels may reroll one equipped weapon's random firepower/strength each turn, taking the higher result. This bonus may be combined with More Dakka, but the same weapon may not be re-rolled more than once.  ·   
Open · dakka game.js:463, game.js:839; firepower game.js:560, game.js:4003; moons game.js:463, game.js:1133

**L108**  ·  Deathskulls  ·  Deathskulls ships may add +1 or -1 to any critical hit or hit-and-run raid result they suffer, and only pay half the usual cost for looted torpedoes.  ·   
Open · suffer game.js:6123; deathskulls game.js:1133, game.js:2962; looted game.js:1126, game.js:1127

**L109**  ·  Blood Axes  ·  Blood Axe ships have +2 Ld while re-rolling command checks and while using Mob Rule.  ·   
Open · checks game.js:964; blood game.js:1133, game.js:6062; rolling game.js:1787, game.js:1790

**L110**  ·  Snakebites  ·  All Snakebite ships earn +1 Assault point when scoring during a Planetary Assault scenario (or any other scenario that uses Assault points).  ·   
Open · snakebites game.js:1133; point game.js:714, game.js:717; planetary game.js:23, game.js:722

**L112** **Looted Vessels:** Ork fleets take looted vessels instead of regular reserves. Looted ships may be chosen from any cruisers in the Imperial Navy, Chaos, or Tau lists (usual 3:1 reserve ratio). They use all normal rules for their type, except:  
Open · except game.js:2739; ratio game.js:3013, game.js:3014; rules game.js:5983, game.js:6937

**L114** - They are Ork vessels, and will use all of the Ork rules for their leadership, special orders, boarding actions, and turrets. They are never allies of convenience.  
Open · rules game.js:5983, game.js:6937; never game.js:3533, game.js:6489; leadership game.js:652, game.js:728

**L116** - When a looted vessel fails a leadership test, roll a D6; on a 1-3 the Orks damage their own ship (loses 1 hit point, no saves of any kind).  
Open · vessel game.js:6090, game.js:6407; saves game.js:648, game.js:4222; leadership game.js:652, game.js:728

**L118** - A looted vessel replaces all its lances with zzapp gunz (same profile), all its attack craft with fighta-bommerz/assault boats, and its nova cannon (if any) with a killkannon (Range 30cm, firepower 6, Front).  
Open · vessel game.js:6090, game.js:6407; killkannon game.js:122, game.js:1127; replaces tauEmpire.js:20, tauEmpire.js:21

**L120** - Looted vessels may take a clan bonus and any normal upgrades shown in their profile (except nova cannons).  
Open · except game.js:2739; upgrades game.js:1234, game.js:6425; normal game.js:2001, game.js:2590

**L124** Ork carriers launch Fighta-Bommerz (MR, 25cm) and Assault Boats (AB, 30cm). Ork weapon types (Gunz, Heavy Gunz, Zzapp Gunz, Kannons) follow the Ork faction rules; Heavy Gunz list long-range firepower with the within-15cm value in brackets, e.g. 6 (10). Some Ork weapons have random firepower or strength (such as D6+1). Where this is the case, roll to determine firepower/strength each time the weapon is fired. When combining multiple such weapons in one shooting attack, roll for each weapon separately before adding their firepower/strength together. Ork ships that show three Armour values use front / abeam / rear. Common Kustom upgrades are listed per ship with cost.  
Open · listed game.js:6917; separately game.js:2980; rules game.js:5983, game.js:6937

**L126** **Arcs:** each bracket is one weapon mount at the listed FP or S. (L), (R) = two mounts, one per side, firing separately. (L/F/R) = one mount that can fire into any of those arcs, at one target.  
Open · listed game.js:6917; separately game.js:2980; firing game.js:1802, game.js:6123

### Battleships

**L130**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Kroozers

**L139**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Escorts

**L148**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Special Ships

**L158**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Ork Ship Special Rules

### Ork Space Hulk (Xenos p.69-70)

**L167** Default Leadership 6. Never crippled; destroyed only. Follows normal ship rules except as below.  
Open · except game.js:2739; below game.js:2877, game.js:2911; default game.js:2113, game.js:6172

**L169** **Orders:** An Ork space hulk may not use Burn Retros or Come to New Heading special orders, and will only add +2D6cm to its speed while on All Ahead Full special orders.  
Open · special game.js:908, game.js:1589; heading game.js:1086, game.js:1486; retros game.js:1068, game.js:1085

**L171** **Commanders (reduced effect):** a Warboss adds +10 troop rating instead of doubling it; a Big Mek cannot repair critical damage but may restore lost hit points even while critically damaged (max one per turn); a Freebooter Kaptin adds +1 Ld (to 7).  
Open · effect game.js:2980; freebooter game.js:693; kaptin game.js:693

**L173** **Commander upgrades (modified):** More Dakka and Extra Power Fields cost double; Mad Meks let it ignore a critical hit on a D6 roll of 6; Extra Turrets make its turrets hit on 4+ and cost +10 more.  
Open · ignore game.js:567; upgrades game.js:1234, game.js:6425; dakka game.js:463, game.js:839

**L175** **Clan upgrades:** may take any one clan upgrade for free, but gains no clan bonus; it only marks clan membership for other rules.  
Open · upgrade game.js:1389; rules game.js:5983, game.js:6937; upgrades game.js:1234, game.js:6425

**L177** **Movement:** moves exactly 10cm straight each turn, never slowed by blast markers or damage. May turn up to 45° only at the end of the move and only every second movement phase. In a planet's or moon's gravity well it may make one 45° turn toward that body even if it already turned; it also creates its own gravity well 5cm out from its base, which ships and Roks can orbit (orbiting objects move with it until they break orbit).  
Open · which game.js:7156; objects game.js:6775, game.js:6795; turned game.js:2501, game.js:5776

**L179** **Damage:** counts as a defence for gunnery and ramming, but is not a support or planetary-defence unit. Critical hits use the Ork Space Hulk Critical Hits table (p.224), not the normal table; results cannot be repaired, and no characteristic is reduced below zero, but apply as much of each penalty as possible. A penalty to a random value (such as FP 2D6+6) is included in the roll, treating results of zero or less as zero; if no non-zero result is possible, the characteristic counts as reduced to zero and takes no further penalties. If a result cannot be applied, repeat the table's process until a valid result is found. At 0 damage, roll Catastrophic Damage: drifting and blazing results are unchanged; a plasma drive overload breaks it into an asteroid field D3x5cm by D3x5cm (no damage to nearby ships); a warp drive implosion replaces it with a warp rift (ships caught are affected immediately).  
Open · catastrophic game.js:3043; overload game.js:3566; reduced game.js:6483

**L181** **Pirate base:** an Ork pirate fleet may use a single Ork space hulk as its pirate base in a campaign. If the base is attacked, the hulk replaces the target planet in a Planetary Assault or Exterminatus mission; it is bought from the scenario's fleet and/or planetary defence points but is not part of the fleet registry. The low orbit table represents very close range passes on the hulk, so assault points and the Exterminator work as normal, and the attacker wins automatically if the hulk is destroyed. The Ork player may still buy low orbit defences, representing the hulk's point-defence systems.  
Open · automatically game.js:6078; player game.js:7011; exterminator game.js:730, game.js:5653

### Ork Rok (Xenos p.72)

**L185** A small mobile defence; may also be taken as a planetary-defence choice. Crippled at half damage like a normal ship.  
Open · mobile game.js:5835, musterRules.js:13; taken game.js:1268, game.js:2945; normal game.js:2001, game.js:2590

**L187** **Movement:** moves exactly 10cm straight each turn; may not turn or use Burn Retros or Come to New Heading. On All Ahead Full it moves an extra 2D6cm in any direction at the end of its move; if that shifts it 10cm or more in a new direction, that becomes its heading (a normal ship's All Ahead Full only extends along its current heading). Crippled Roks and Roks in blast markers do not slow. In a planet's or moon's gravity well it may make free 45° turns like a normal ship and/or take a stationary or low orbit.  
Open · shifts game.js:2590, game.js:3989; direction game.js:3175, game.js:3222; normal game.js:2001, game.js:2590

**L189** **Damage:** Each critical hit instead inflicts +1 point of damage, in the same way as an escort ship or small defence. At 0 damage it breaks up with no Catastrophic Damage roll: replace it with four blast markers.  
Open · catastrophic game.js:3043; instead game.js:2978, game.js:6123; breaks game.js:2490, game.js:3268

### Fleet Composition (Green Tide Fleet List)

**L193** Single fleet list (*Xenos p.73*); attack rating 3. Upgrade costs are added to the ship carrying the commander, not to the commander.  
Open · upgrade game.js:1389; single game.js:1130, game.js:1419; added game.js:1498, game.js:1499

**L195**  ·  Section  ·  Allowance  ·  Options (pts)  ·   
Open · no distinctive search term, inspect manually

**L197**  ·  Fleet commander  ·  0-1 Ork Boss per 500pts (or portion thereof), assigned to any ship desired (one required at 500+pts); each grants its ship one kustom upgrade  ·  Warboss 40, Big Mek 40, Freebooter Kaptin 30. Titles: Big Boss (1 re-roll, +1 upgrade) 20, Mega Boss (2 re-rolls, +2 upgrades) 40  ·   
Open · freebooter game.js:693; kaptin game.js:693; thereof game.js:650

**L198**  ·  Secondary  ·  up to 2 Nobz per 500pts (or portion thereof), each assigned to any ship; each grants its ship one kustom upgrade  ·  Nob 20  ·   
Open · thereof game.js:650; upgrade game.js:1389; secondary game.js:1070, game.js:1130

**L199**  ·  Battleships (0-4)  ·  one named per two kroozers; each is unique  ·  Gorbag's Revenge 315, Slamblasta 295, Dethdeala 285, Kroolboy 265  ·   
Open · named game.js:563; unique game.js:563; kroozers game.js:563, game.js:1126

**L200**  ·  Battlekroozers  ·  one per two kroozers  ·  Hammer Battlekroozer 225  ·   
Open · battlekroozer game.js:115, game.js:563; kroozers game.js:563, game.js:1126; hammer game.js:115, game.js:433

**L201**  ·  Kroozers  ·  any number  ·  Terror Ship 175, Kill Kroozer 155, Basha Lite Kroozer 110  ·   
Open · terror game.js:98; kroozer game.js:94, game.js:125; kroozers game.js:563, game.js:1126

**L202**  ·  Escorts  ·  any number, squadrons of 3-10  ·  Grunt 35, Ravager 35, Onslaught 30, Savage 25, Brute 20  ·   
Open · squadrons game.js:714, game.js:1632; grunt game.js:138, game.js:433; brute game.js:139, game.js:433

**L203**  ·  Special  ·  any Ork Roks; one Space Hulk per full 1500pts  ·  Ork Space Hulk 610, Ork Rok 80  ·   
Open · special game.js:908, game.js:1589

**L204**  ·  Kustom upgrades  ·  commander's ship, up to the title's limit  ·  Extra Turrets 20, Extra Power Field 20, Mad Meks 20, Mega Armoured Boarding Parties 15, Grot Riggers 15, More Dakka! 10, Soopa Tellyporta (capital only) 10  ·   
Open · riggers game.js:1164; tellyporta game.js:1164; armoured game.js:1164, game.js:1234

**L206** **Da Ork Clanz:** a commander may be backed by one of five clans for +50% of his cost (Goffs, Evil Sunz, Bad Moons, Deathskulls, Blood Axes), giving that clan's bonus to his ships; or any un-clanned ship/squadron may take Snakebite affiliation free. **Assault karriers:** any capital ship with launch bays may become one free (one extra assault-boat marker, but launches only assault boats). **Ordnance:** torpedo-armed ships carry ordinary and boarding torpedoes free. **Reserves:** looted cruisers from any Imperial Navy, Chaos, or Tau fleet list; no other reserves.  
Open · goffs game.js:1133; blood game.js:1133, game.js:6062; deathskulls game.js:1133, game.js:2962

## 12_tau-allies.md

### Tau & Allies (Xenos p.77-101)

### Faction Rules

### Ship Systems.

**L9** - *Ion Cannons:* function as lance type weapons.  
Open · cannons game.js:340, game.js:346

**L11** - *Railguns: function as gunnery* type weapons like macrobatteries.  
Open · gunnery game.js:999, game.js:1084; railguns game.js:339, game.js:344

**L13** - *Gravitic Launchers:* like torpedo launchers but always fire Tau missiles.  
Open · launchers game.js:614, game.js:1589; missiles game.js:266, game.js:614; always game.js:560, game.js:567

**L15** - *Gravitic Hooks:* each hook tows one escort of a set class (a fleet may not field more towed escorts than matching hooks); reconfiguration must be done equally for all hooks; otherwise no in-game effect (ships do not start docked with them and cannot re-dock during the game) and not counted as weapons for criticals.  
Open · counted game.js:3790; docked game.js:7241; effect game.js:2980

**L17** - *Deflectors:* a prow shield system giving the front facing a 6+ Armour value against all attacks to that facing; disabled by a prow critical (restored when repaired); does not count as shields.  
Open · deflectors game.js:614; restored game.js:6084; repaired game.js:4329, game.js:5482

**L19** - *Tracking Systems:* any Tau vessel within 10cm of a ship/station with tracking systems may re-roll missed turret attacks and ignores the right column-shift for gunnery beyond 30cm (works even while the source is on Brace).  
Open · beyond docks.js:86; ignores game.js:7088; missed game.js:2974, game.js:4872

**L21** **Ordnance.** Barracuda fighters (speed 25cm) are normal fighters. Manta missile destroyers are bombers with a 4+ resilient save (speed 20cm). Tiger Shark drone carriers are torpedo bombers producing missile salvos, 4+ resilient (speed 20cm). *Tau Missiles:* use torpedo markers but may move 20-40cm each ordnance phase (player's choice) and make one 45° turn at the start of their move; unreliable drives mean at the start of each ordnance phase you roll 1D6 per point of strength for each previously-launched salvo, and each 1 reduces its strength by 1.  
Open · barracuda game.js:6493; manta game.js:6493; player game.js:7011

**L23** **Boarding & Hit-and-Run:** Tau Kor'vattra vessels always halve their troop rating (rounding up) and cannot conduct teleport attacks. Kor'or'vesh vessels suffer no penalty to their troop rating, but still cannot conduct teleport attacks. (These penalties apply only to Tau vessels.)  
Open · suffer game.js:6123; apply game.js:2352, game.js:6246; these game.js:6494, tauEmpire.js:20

### Tau Allies

### Nicassar.

**L29** - *Natural Spacefarers:* all Nicassar stations and squadrons +1 starting Ld (max 10).  
Open · starting biofit.js:56; squadrons game.js:714, game.js:1632; stations game.js:2256, game.js:6450

**L31** - *Frail Crews:* never initiate boarding or teleport; halve troop rating (round up) when boarded. Dhows, rigs, and caravans are separate units that cannot link or break up mid-battle (swappable in a campaign).  
Open · boarded game.js:3032, game.js:3043; separate game.js:3081, game.js:4586; crews game.js:728, game.js:1141

**L33** **Demiurg (War Host).** Field no fleet commanders; may instead buy up to two command-check re-rolls usable by any Demiurg vessel (one 25 points, two 75 points); see the Demiurg War Host Fleet List below. Use only generic attack craft and ordinary torpedoes. The fleet must contain more Demiurg commerce vessels than all other non-Demiurg cruisers combined. In campaigns they progress like an Imperial Navy fleet.  
Open · generic game.js:7111; below game.js:2877, game.js:2911; vessel game.js:6090, game.js:6407

**L35** Tau weapon and system terms follow the Tau faction rules: Railguns = macrobatteries, Ion Cannon = lance, Gravitic Launcher = missile launcher. Armr "6+D / 5+" means a prow Deflector (6+ front, disabled by a prow critical) over 5+ armour. Tracking Systems help nearby Tau ships; Gravitic Hooks each tow one escort of a set class. Attack craft: Barracuda Fighters (ASF, 25cm) and Manta Bombers (BMR, 20cm); some ships may swap Mantas for Tiger Shark drone carriers. Tau weapon arcs are often the narrow L/F and R/F.  
Open · barracuda game.js:6493; manta game.js:6493; shark game.js:6493

**L37** **Arcs:** each bracket is one weapon mount at the listed FP or S. (L), (R) = two mounts, one per side, firing separately. (L/F/R) = one mount that can fire into any of those arcs, at one target. (L/F), (R/F) = two mounts whose arcs overlap at the front.  
Open · listed game.js:6917; separately game.js:2980; whose game.js:4493

### Kor'vattra (Merchant Fleet)

**L41**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Kor'or'vesh (Protector Fleet)

**L52**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Orbital Defences

**L63**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

**L68** **Tau Civilian Orbitals** (planetary-defence choices). Each has exactly one Core Module plus up to four optional modules (defence, habitat, or manufacturing & research); any optional module may be taken more than once. The whole assembly is one model, and its cost is the core plus all attached modules.  
Open · assembly game.js:3720; optional game.js:3359; whole game.js:3171, game.js:3196

**L70** **Core Module** 20pts: Defence/4, 1 Shield, 5+, 2 Turrets (command, comms, energy, sensors).  
Open · module game.js:2967, game.js:2968; energy game.js:1022, game.js:1026; shield game.js:814, game.js:831

**L72** **Defence Module** (adds +1 Turret and one armament): Railguns +15pts; Ion Cannon +15pts; Launch Bay +10pts (1 squadron of Barracudas or Mantas; +5pts to swap Mantas for Tiger Sharks); Gravitic Hook +5pts (+1 Orca/Warden/Dhow fleet capacity).  
Open · mantas game.js:1065, game.js:1066; module game.js:2967, game.js:2968; armament game.js:2962, game.js:3731

**L74** **Manufacturing & Research Module** 10pts: +1 Shield to the core (max 3), and grants tracking systems (+5cm range per module after the first, max 20cm).  
Open · module game.js:2967, game.js:2968; tracking game.js:614, game.js:998; after game.js:726, game.js:1020

**L76** **Habitat Module** 5pts: +1 to the core module's starting hits per module (crew and living space, plus ablative armour or decoy sections).  
Open · decoy game.js:6062; starting biofit.js:56; module game.js:2967, game.js:2968

**L78** **Tau Waystations** are a civilian orbital of exactly one Core Module plus one Defence Module of choice. Waystations may be included in any scenario where the Tau are defenders, even if planetary defences would not normally be allowed (although they will count against your fleet's points limit in such cases). Tau waystations always count as having tracking systems for no extra cost. Otherwise they follow the civilian orbital rules above.  
Open · above game.js:6443; normally game.js:6445; included game.js:673, biofit.js:66

### Allies: Demiurg

**L82** Demiurg commerce vessels share several traits: Ponderous (no Come to New Heading); heavily automated, starting each battle at a fixed Ld rather than rolling; an armoured 6+ prow; Absorber/Repulsor Fields (they never suffer a speed penalty for being in contact with blast markers, are immune to the effects of solar flares, radiation bursts, and gas/dust clouds, and never gain blast markers due to any type of celestial phenomena; when a Demiurg vessel moves, it must collect every blast marker touched by its base during its movement, removing them from the table and setting them aside in a separate pile for that vessel; markers in contact when it begins its move are collected immediately and so do not affect its leadership if it attempts a command check, but command checks made at other times are still affected normally); and, in two specific circumstances only, a higher victory-point value when destroyed (see Demiurg VP below). Each commerce vessel begins each battle with a nominal Ld value (shown in its notes) rather than rolling randomly. For each point of damage it suffers thereafter, it reduces its Ld value by 1 for the remainder of the battle, to a minimum of Ld5. If it suffers a 'Bridge Smashed!' critical result, it suffers one extra point of damage rather than the usual -3 Ld penalty. The **Cutting Beam** is a lance (15cm, Front): base firepower 1, +1 per blast marker the ship collected in its preceding movement phase, to a maximum of firepower 8 (shown as FP1+). Alternatively, two markers may be expended to increase the cutting beam's range to 30cm (with the rest contributing to its firepower). Unused markers are lost at the end of each turn. Demiurg attack craft are Fighters (ASF, 30cm), Bombers (BMR, 20cm), and Assault Boats (AB, 30cm). Mercenaries: unless a fleet is composed entirely of Demiurg vessels, they are considered to be hired mercenaries. In this case, Demiurg ships will not continue to fight after becoming crippled, instead attempting to disengage each and every turn thereafter, or moving as fast as possible towards the nearest table edge if they fail, until they have successfully left the board. However, such is the Demiurg's hatred for the Orks that if the opposing fleet includes any Ork vessels, Demiurg ships will not begin attempting to disengage until they have 2 or fewer hit points remaining, rather than when they are crippled. Hired Reserves: any fleet except Orks, Tyranids, and Necrons may substitute Bastion or Citadel commerce vessels in place of any reserve cruisers it is normally allowed. They follow the normal rules for reserves and allies of convenience, and are still subject to the Mercenaries rule.  
Open · begins game.js:5761; checks game.js:964; circumstances game.js:6078

**L84**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

**L90** **Demiurg VP.** A commerce vessel is normally worth its points cost, like any other ship. It is worth the higher value **only** when either: the fleet is composed **entirely** of Demiurg ships, **or** the opposing fleet includes **any** Ork vessels. Stronghold 350 → 400, Bastion 255 → 300, Citadel 185 → 200. *(Xenos p.92-94.)*  
Open · normally game.js:6445; opposing game.js:4239; vessel game.js:6090, game.js:6407

### Allies: Nicassar

**L94** Nicassar vessels may never initiate boarding actions or teleport attacks, and always halve their troop rating (rounding up) if they are boarded themselves. Of the three, only the Dhow is a towed escort (towed by Tau gravitic hooks). Nicassar Caravans must move exactly 10cm in any direction during each of their movement phases.  
Open · phases game.js:3556; towed tauEmpire.js:14; boarded game.js:3032, game.js:3043

**L96**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Allies: Kroot

**L104**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Tau Ship Special Rules

### Kor'O Vash'ya Y'eldi Mesme (Xenos p.99-100)

**L112** Any Tau Kor'or'vesh / Kor'vattra fleet may be led by O'Mesme (Ld9) for 110pts instead of a regular Kor'el or Kor'O.  
Open · vattra game.js:650, game.js:831; instead game.js:2978, game.js:6123; regular game.js:1126, game.js:2346

**L114** **Aun'Shear:** accompanied by the Ethereal Aun'Shear, he comes with two free fleet-commander re-rolls instead of one.  
Open · comes game.js:2052, game.js:2785; instead game.js:2978, game.js:6123; commander game.js:549, game.js:1401

**L116** **Inspired Pilots:** his ship gains the Superior Pilots crew skill (*Xenos p.122*).  
Open · skill game.js:1224, game.js:1589; superior game.js:1012, game.js:1074; xenos game.js:205, game.js:534

**L118** **Superior Command Systems:** his ship always counts as having Improved Logic Engines (*Xenos p.123*).  
Open · improved game.js:1013, game.js:1072; superior game.js:1012, game.js:1074; engines game.js:949, game.js:1040

**L120** **Personal Flagship:** a fleet led by O'Mesme may include (0-1) The Se'arle O'Mesme 400, a unique Custodian class battleship equipped with Tiger Shark drone carriers in addition to its usual attack craft. It counts as one of the fleet's allowed Custodians, and O'Mesme must be embarked aboard it if it is taken.  
Open · include game.js:3813; personal game.js:2021; shark game.js:6493

### Kroot Ship Special Rules

### Kroot Warsphere (Xenos p.98)

**L126** Classed as a defence (for gunnery, ramming, and planetary-defence purposes). Its movement and damage rules are identical to the Ork Rok; both auto-pass All Ahead Full (the Rok via the Ork 'Ere We Go! rule, the Warsphere via its omni-directional thrusters):  
Open · ramming game.js:2922, game.js:2927; rules game.js:5983, game.js:6937; gunnery game.js:999, game.js:1084

**L128** **Landed:** a Warsphere in low orbit that contacts the planetary edge counts as landed (disengaged, not destroyed). In a Planetary Assault scenario, each attacking Warsphere that successfully lands on the planet automatically scores +3 assault points; Warspheres may never score assault points by any other means.  
Open · automatically game.js:6078; attacking game.js:560, game.js:2978; landed game.js:5606, game.js:7244

**L130** **Troops:** double troop rating (max 20) before other modifiers.  
Open · troops game.js:560, game.js:3038; troop game.js:650, game.js:1091; rating game.js:521, game.js:538

**L132** **Movement:** moves exactly 10cm straight each turn; may not turn or use Burn Retros or Come to New Heading, but automatically passes command checks for All Ahead Full (omni-directional thrusters). On All Ahead Full it moves an extra 2D6cm in any direction at the end of its move; if that shifts it 10cm or more in a new direction, that becomes its heading (a normal ship's All Ahead Full only extends along its current heading). Crippled Warspheres and Warspheres in blast markers do not slow. Warspheres in the gravity well of a planet or moon may make free turns like an ordinary ship (45°) and/or place themselves in a stationary or low orbit.  
Open · automatically game.js:6078; checks game.js:964; shifts game.js:2590, game.js:3989

**L134** **Damage:** Each critical hit instead inflicts +1 point of damage, in the same way as an escort ship or small defence. At 0 damage it breaks up with no Catastrophic Damage roll: replace it with four blast markers.  
Open · catastrophic game.js:3043; instead game.js:2978, game.js:6123; breaks game.js:2490, game.js:3268

### Fleet Composition (Tau Empire Fleet List)

**L138** One Empire list with two divisions, the Kor'or'vesh (Protector Fleet) and Kor'vattra (Merchant Fleet), plus allied contingents (*Xenos p.99-101*). **Fleet commander (0-1 Kor Caste Flag Officer):** Kor'el (Ld8) 50, Kor'O (Ld9) 70; if the fleet is worth more than 750 points, one must be included to lead it, and if a Custodian is present the fleet must be led by a Kor'O (which may be Kor'O'Mesme). One free fleet commander re-roll (Kor'O'Mesme comes with two), and up to two more (one 25 points, two 50 points). **Named officer:** the unique Kor'O Vash'ya Y'eldi Mesme (Ld9) 110 comes with two free re-rolls and brings his flagship, (0-1) The Se'arle O'Mesme 400 (a unique Custodian).  
Open · empire game.js:614; named game.js:563; unique game.js:563

**L140**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L142**  ·  Kor'or'vesh, Battleships  ·  one Custodian per full 750pts of Tau vessels  ·  Custodian 330  ·   
Open · battleships game.js:563, game.js:607; custodian game.js:337, game.js:433

**L143**  ·  Kor'or'vesh, Cruisers  ·  any number  ·  Protector 180, Emissary 110  ·   
Open · protector game.js:342, game.js:433; emissary game.js:350, game.js:433

**L144**  ·  Kor'or'vesh, Escorts  ·  any number  ·  Castellan 45  ·   
Open · castellan game.js:362, game.js:433; escorts game.js:534, game.js:535

**L145**  ·  Kor'or'vesh, Towed escorts  ·  one Warden per Warden-configured gravitic hook  ·  Warden 30  ·   
Open · towed tauEmpire.js:14; gravitic game.js:341, game.js:347; warden game.js:353, game.js:433

**L146**  ·  Kor'vattra, Battleships  ·  any number  ·  Explorer 230  ·   
Open · vattra game.js:650, game.js:831; battleships game.js:563, game.js:607; explorer game.js:637, game.js:645

**L147**  ·  Kor'vattra, Cruisers  ·  any number  ·  Hero 180, Merchant 105  ·   
Open · vattra game.js:650, game.js:831; merchant game.js:6, game.js:650

**L148**  ·  Kor'vattra, Escorts  ·  Messenger one per 500pts (or portion thereof); Defenders any number  ·  Messenger 50, Defender 50  ·   
Open · thereof game.js:650; vattra game.js:650, game.js:831; defenders game.js:714, game.js:2298

**L149**  ·  Kor'vattra, Towed escorts  ·  one Orca per Orca-configured gravitic hook  ·  Orca 25  ·   
Open · towed tauEmpire.js:14; vattra game.js:650, game.js:831; gravitic game.js:341, game.js:347

**L150**  ·  Allies: Demiurg  ·  any number, as allies of convenience; never more Stronghold than Bastion  ·  Stronghold 350, Bastion 255, Citadel 185  ·   
Open · never game.js:3533, game.js:6489; bastion game.js:487, game.js:831; allies game.js:1111, game.js:1112

**L151**  ·  Allies: Nicassar  ·  any number, as allies of convenience; one Dhow per Dhow-configured hook; Dhows in squadrons of 2-6; four Dhows per Rig  ·  Caravan 200, Dhow 45, Rig 20  ·   
Open · squadrons game.js:714, game.js:1632; allies game.js:1111, game.js:1112

**L152**  ·  Allies: Kroot  ·  (0-2), as allies of convenience  ·  Kroot Warsphere 145  ·   
Open · allies game.js:1111, game.js:1112

**L154** **Mine launchers:** Up to two cruisers in the fleet may replace all of their launch bays with mine launchers for +5 points per bay replaced. **Squadrons:** same-type capital ships may squadron and mix freely (a Hero may squadron with an Emissary); escorts form squadrons of 2-6, but towed escorts squadron only within their own division, and a Messenger may deploy independently. **Reserves:** the fleet may be joined by a Rogue Trader fleet detachment, and no other reserves (it relies on the allies above).  
Open · above game.js:6443; detachment game.js:675; independently game.js:1595

**L156** **Demiurg War Host Fleet List** (*Xenos p.101*). A Demiurg war host never requires or fields fleet commanders of any kind, but may purchase up to two command check re-rolls, usable by any Demiurg vessel in the fleet: one re-roll 25 points, two re-rolls 75 points.  
Open · vessel game.js:6090, game.js:6407; commanders game.js:707, game.js:709; never game.js:3533, game.js:6489

**L158**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L160**  ·  Battleships  ·  one Stronghold per two cruisers  ·  Stronghold 350  ·   
Open · battleships game.js:563, game.js:607

**L161**  ·  Cruisers (0-12)  ·  the fleet must include more Demiurg commerce vessels than all other non-Demiurg cruisers combined; all ships are still bound by the rules for allies of convenience, so different factions' ships cannot be placed in squadrons together  ·  Bastion 255, Citadel 185, Protector 180, Hero 180, Emissary 110, Merchant 105  ·   
Open · bound game.js:1227; include game.js:3813; rules game.js:5983, game.js:6937

**L162**  ·  Kroot Vessels (0-3)  ·  one per 750pts (or portion thereof); do not count against the allowed number of cruisers  ·  Kroot Warsphere 145  ·   
Open · thereof game.js:650; portion game.js:3932, game.js:3935; against game.js:498, game.js:1320

**L163**  ·  Escorts  ·  for every three Demiurg capital ships in your fleet, you may include one squadron of 2 to 6 allied escorts  ·  Defender 50, Castellan 45, Nicassar Dhow 45, Warden\* 30, Orca\* 25  ·   
Open · include game.js:3813; allied game.js:1105, game.js:1110; castellan game.js:362, game.js:433

**L165** \*Wardens, Orcas, and Dhows are still limited by the number of gravitic hooks in the fleet configured for their type. Wardens may only be mixed with Castellans, Orcas may only be mixed with Defenders, and Dhows may not be mixed with any other escort. Castellans and Defenders may be mixed in squadrons as normal.  
Open · orcas game.js:650; mixed game.js:2014, game.js:2075; defenders game.js:714, game.js:2298

**L167** **Ordnance & upgrades:** Demiurg ships use only generic attack craft and ordinary torpedoes, while Tau ships use the ordnance described in the Tau faction rules. Up to two cruisers in the fleet (regardless of faction) may replace all of their launch bays with mine launchers for +5 points per bay replaced. **Campaigns:** vessels in a Demiurg War Host gain leadership, crew skills, and refits in the same manner as an Imperial Navy fleet rather than a Tau Empire fleet. **Reserves & allies:** a Demiurg War Host may take Tau Kor'or'vesh vessels as reserves and/or may be joined by a Rogue Trader Fleet Detachment. However, the War Host must still have more Demiurg commerce vessels than all other non-Demiurg cruisers combined, regardless of their faction or reserve status.  
Open · detachment game.js:675; empire game.js:614; generic game.js:7111

## 13_tyranids.md

### Tyranids (Xenos p.104-120)

### Faction Rules

**L5** Source book: *BFG:XR - Ships of the Xenos*, "The Tyranids in Battlefleet Gothic", "Tyranid Special Rules" and "Evolution of the Hive Mind". Printed pp.104-109 (PDF pp.108-113). Reminder: for this book, printed page + 4 = PDF page.  
Open · rules game.js:5983, game.js:6937; tyranid game.js:591, game.js:652; special game.js:908, game.js:1589

### Instinctive Behaviour

**L9** All Tyranid vessels - except synapse creatures - must act as directed by the Instinctive Behaviour chart shown below unless the Hive Mind (i.e. you, the player!) tells them to do otherwise (see the Synaptic Control section below). For ships or squadrons acting on Instinctive Behaviour, read down the flow chart shown below and resolve the first possible action or special order that would apply. No command check is needed for special orders issued by Instinctive Behaviour, but there may be specific activities that must be undertaken in the vessel's movement.  
Open · acting game.js:5207; creatures game.js:591; except game.js:2739

**L11**  ·  Does the ship meet this condition?  ·  If yes, take action...  ·   
Open · action game.js:1355, game.js:1356

**L13**  ·  Normal movement will take the ship into a hazardous celestial phenomena (e.g. a gas cloud, asteroid field, warp rift, etc)?  ·  *Burn Retros.* The ship must turn away from the hazard as much as possible.  ·   
Open · celestial game.js:2598, game.js:2685; hazard game.js:1937, game.js:1938; normal game.js:2001, game.js:2590

**L14**  ·  Nearest enemy ship is in front fire arc and less than 15cm away? (You may skip this condition if the acting ship is armed with bio-plasma).  ·  No special order. The ship must move into base contact with the enemy and declare a boarding action, if possible.  ·   
Open · acting game.js:5207; declare game.js:6085; nearest game.js:1939, game.js:1940

**L15**  ·  Nearest enemy ship is in front fire arc and more than 60cm away?  ·  *All Ahead Full.*  ·   
Open · nearest game.js:1939, game.js:1940; ahead game.js:560, game.js:726

**L16**  ·  Nearest enemy ship is in rear fire arc? This condition only applies if the acting vessel is an escort ship.  ·  *Come to New Heading.*  ·   
Open · acting game.js:5207; applies game.js:2980; vessel game.js:6090, game.js:6407

**L17**  ·  An enemy ship is in front fire arc and within range/fire arc of operational bio-weapons?  ·  *Lock On.*  ·   
Open · within game.js:34, game.js:466

**L18**  ·  Ordnance requires reloading?  ·  *Reload Ordnance.*  ·   
Open · requires game.js:577, game.js:1395

**L19**  ·  None of the previous conditions apply?  ·  No special order. The ship must try to move closer to a planet or synapse creature. If it cannot, move half-speed straight ahead.  ·   
Open · apply game.js:2352, game.js:6246; cannot game.js:534, game.js:1111; synapse game.js:407, game.js:591

**L21** Note that the effects of Instinctive Behaviour mean that Tyranid ships do not roll for leadership values - they will either have a fixed value themselves or use the value of a synapse creature in range. If a ship or squadron is forced to take a leadership test and no leadership value is specified, it uses a nominal leadership value of 7.  
Open · either game.js:2113, game.js:3117; tyranid game.js:591, game.js:652; forced game.js:2868, game.js:2877

**L23** **Synaptic Control:** Some ships in your fleet are called *synapse creatures*; these ships project the psychic will of the Hive Mind throughout the fleet. Each turn before moving, a synapse creature can attempt to exert the Hive Mind's control over one or more units (including itself, if necessary). To do so, choose a ship or squadron within the creature's *synapse range* and make a command check. If successful, the target ignores Instinctive Behaviour for that turn and may be placed on any special order without requiring a second command check. The synapse creature may then choose a new target and repeat this process as many times as desired until it runs out of valid targets or fails a command check.  
Open · creatures game.js:591; ignores game.js:7088; including game.js:2733

**L25** This ability *replaces* the usual method of issuing special orders (meaning a synapse creature must receive successful synaptic control from itself or another synapse creature if it wants to go on special orders, even though it does not have any Instinctive Behaviour to override).  
Open · synaptic game.js:3123, game.js:6481; replaces tauEmpire.js:20, tauEmpire.js:21; another game.js:34, game.js:720

**L27** Note that failing a command check does not prevent any other synapse creatures from using synaptic control, nor does it prevent the target from receiving successful synaptic control later in the turn (a single unit may only benefit once per turn, however). Lastly, Tyranid ordnance is not subject to synaptic control or Instinctive Behaviour - just move them like normal ordnance.  
Open · creatures game.js:591; prevent game.js:2978; later game.js:3022, game.js:7155

**L29** **Brace for Impact:** During either player's turn, Tyranid ships/squadrons may go onto *Brace for Impact* orders by testing against the leadership value of the nearest synapse creature within range. If no synapse creatures are within range, then the ship uses a nominal leadership value of 7. As normal, this order is only removed at the end of the Tyranids' next turn.  
Open · creatures game.js:591; player game.js:7011; either game.js:2113, game.js:3117

**L31** Ships on *Brace For Impact* orders at the start of their turn may still be directed by synaptic control but may not be placed on any special orders. If left to follow Instinctive Behaviour, they must obey any movement restrictions or required actions, but do not change their special orders.  
Open · synaptic game.js:3123, game.js:6481; follow game.js:2267, game.js:2668; required game.js:601, game.js:602

### Navigation, Shooting and Spores

**L35** **Navigation:** All Tyranid ships are naturally adapted void swimming organisms and will thus attempt all leadership checks to navigate celestial phenomena counting as Leadership 10.  
Open · checks game.js:964; navigation game.js:6062; celestial game.js:2598, game.js:2685

**L37** **Shooting:** All Tyranid direct fire weapons must shoot at either the closest enemy ship within range and firing arc, or a target that has been 'highlighted' by a vessel with Pheromone Sprayers (with no target priority test needed or allowed). Note that this means ordnance which is not highlighted cannot be fired upon at all.  
Open · which game.js:7156; closest game.js:3953, game.js:5954; needed game.js:498, game.js:5519

**L39** **Spores:** As living organisms, Tyranid vessels do not have turrets or void shields in the traditional sense, and must instead rely on emitting a constantly replenished physical barrier of spore creatures to block hostile attacks. Each Tyranid ship profile lists a number of *spore cysts* for its Turrets value. When attacked by ordnance, spore cysts act just like normal turrets with the following exceptions:  
Open · creatures game.js:591; instead game.js:2978, game.js:6123; living game.js:814, game.js:1141

**L41** - They can always be used against any type of ordnance without restriction.  
Open · always game.js:560, game.js:567; against game.js:498, game.js:1320; without game.js:549, game.js:557

**L43** - For each blast marker the ship is touching, one turret attack will only hit on a roll of 6+ (affected spore cysts must roll to hit in a separate group).  
Open · separate game.js:3081, game.js:4586; cysts game.js:591, game.js:3618; marker game.js:30, game.js:31

**L45** In addition, a ship's spore cysts produce a *spore cloud* (as shown in its Shields value). Such vessels count as having a number of shields equal to their number of spore cysts. Furthermore, the spore cloud causes enemy ships to treat the entire base of the Tyranid vessel as a blast marker as long as they remain in contact. Note that massing spore cysts as turrets does *not* affect a ship's shield strength.  
Open · remain game.js:7161; equal game.js:1130, game.js:4005; vessel game.js:6090, game.js:6407

### Boarding and Hit & Run Attacks

**L49** **Boarding:** Tyranids are a horror in boarding actions. The fearless, animalistic rush of clawed, fanged monsters has been the death knell of many a fine ship. Tyranid vessels double their troop rating and roll 2D6 and choose the highest score for boarding action results. Furthermore, Tyranid ships never count as being in contact with blast markers for the purposes of enemy boarding action bonuses.  
Open · knell game.js:874; never game.js:3533, game.js:6489; tyranid game.js:591, game.js:652

**L51** **Hit & Run Attacks:** The nightmarish innards of a bio-ship are an environment hostile enough to rival the worst death-worlds. Because of this, all enemy hit-and-run attacks against Tyranid ships subtract 1 from the result. Likewise, Tyranids are experts at breaching enemy defences and infesting the strongest redoubts - their ships and ordnance add +1 to their roll when conducting hit-and-run raids.  
Open · enough docks.js:90; tyranid game.js:591, game.js:652; death game.js:3561, game.js:3562

**L53** Note that although they do not have teleporters in the typical sense, Tyranid ships may still attempt hit-and-run teleport attacks in the end phase just like the ships of other races, representing small groups of space-borne Tyranids striking out against nearby enemies of opportunity.  
Open · nearby game.js:3781, game.js:3783; tyranid game.js:591, game.js:652; against game.js:498, game.js:1320

### Tyranid Ordnance

**L57** Tyranid attack craft are not subject to the normal limit on launching squadrons, due to their ability to continuously spawn new bio-fighters and other terrifying creatures. A Tyranid fleet may have up to *twice* the number of attack craft in play as they have available launch glands.  
Open · creatures game.js:591; squadrons game.js:714, game.js:1632; twice game.js:652, game.js:653

**L59** **Antibodies:** Tyranid antibodies are slow but numerous multi-role attack craft. They have a speed of 15cm and combine the abilities of fighters and assault boats. The rules for multi-role attack craft can be found in the main rulebook.  
Open · antibodies game.js:6493; rulebook game.js:707, game.js:2468; rules game.js:5983, game.js:6937

**L61** **Hull-borers:** Hull-borers follow the rules for boarding torpedoes, and have a speed of 20cm.  
Open · rules game.js:5983, game.js:6937; borers game.js:416, game.js:591; follow game.js:2267, game.js:2668

**L63** **Phage Mines:** Phage mines function just like regular mines, except that each hit against a ship's hull (not its shields) causes one Fire critical hit rather than inflicting a point of damage (regardless of the target's critical hit table). When armed with phage mines, a ship's launch bays also count as mine launchers. Phage mines do not replace a ship's ordnance when purchased.  
Open · except game.js:2739; launchers game.js:614, game.js:1589; regular game.js:1126, game.js:2346

### Tyranid Weapons

**L67** **Bio-Plasma:** Bio-plasma follows the normal rules for lance weapons, but due to its slow speed it will pass through a target's shields - such defences have no effect on hits from a bio-plasma attack (holofields and other defences will work as normal, however). Unfortunately, the slow speed of a bio-plasma shot also means that enemy ships have more time to evade - targets more than 15cm away can only be hit by bio-plasma on a D6 roll of 6.  
Open · effect game.js:2980; evade game.js:4042, game.js:4043; rules game.js:5983, game.js:6937

**L69** **Feeder Tendrils:** When a Tyranid ship with feeder tendrils moves into base contact with an enemy vessel, it *must* make 1 roll to-hit per feeder tendril against that ship's lowest Armour value. For each hit, the target suffers 1 damage and D3 hit-and-run raids. These attacks always ignore a target's shields but cannot cause normal critical hits.  
Open · cause game.js:1143; ignore game.js:567; suffers game.js:1094, game.js:3117

**L71** Once used, feeder tendrils cannot be used again in the same turn. Furthermore, feeder tendrils are not affected by special orders (though damage and hit-and-run results may be saved by bracing normally) and cannot be used at all if the equipped ship is crippled.  
Open · normally game.js:6445; feeder biofit.js:7, biofit.js:8; results game.js:5129, game.js:5160

**L73** **Massive Claws:** When a Tyranid ship with massive claws moves into base contact with an enemy, it *must* make one roll to-hit for each point of massive claw strength. Claw attacks always hit on a roll of 4+, and if ramming the target when contact is made, you may re-roll any results that miss. Each hit inflicts one point of damage (ignoring shields).  
Open · ignoring game.js:1320; ramming game.js:2922, game.js:2927; tyranid game.js:591, game.js:652

**L75** Once used, massive claws cannot be used again in the same turn. Furthermore, massive claws are not affected by special orders (though damage may be saved by bracing normally) and cannot be used at all if the equipped ship is crippled.  
Open · normally game.js:6445; massive game.js:1130, game.js:3661; cannot game.js:534, game.js:1111

**L77** If at least two hits are scored (and the target survives), the Tyranid vessel will *grapple* the enemy. When a Tyranid vessel begins grappling, it immediately comes to a halt. Note that if it has not yet moved its minimum speed when this occurs, it cannot board the enemy on that turn.  
Open · begins game.js:5761; grapple game.js:3022; survives game.js:4785

**L79** Each Tyranid vessel with massive claws can only grapple one enemy at a time, though this does not prevent several ships from grappling the same target. Grappling vessels (both Tyranids and their targets) cannot roll to disengage and must move according to the following rules:  
Open · grapple game.js:3022; prevent game.js:2978; rules game.js:5983, game.js:6937

**L81** - If it is grappling with at least one larger ship, it cannot move at all (and has no minimum speed).  
Open · minimum game.js:579, game.js:1027; cannot game.js:534, game.js:1111; least game.js:516, game.js:536

**L83** - If it is grappling with at least one ship of equal size, it may only move up to half its speed.  
Open · equal game.js:1130, game.js:4005; least game.js:516, game.js:536

**L85** - If it is only grappling with smaller ships, it reduces its speed by 5cm but otherwise moves normally.  
Open · normally game.js:6445; moves game.js:579, game.js:726

**L87** In addition, grappling ships will 'carry' smaller vessels along with them, according to the following rules:  
Open · rules game.js:5983, game.js:6937; carry game.js:1111, game.js:1612; along game.js:726, game.js:775

**L89** - After a Tyranid ship moves, pick up its grappled target (if any) and place it in base contact such that its abeam arc is touching the Tyranid vessel's front arc (rotating it as little as possible from its original heading).  
Open · little game.js:829; grappled game.js:2911, game.js:3022; vessel game.js:6090, game.js:6407

**L91** - After a grappled ship moves, pick up each Tyranid ship grappling it and place them so that their front arcs are touching the grappled ship's abeam arc(s).  
Open · grappled game.js:2911, game.js:3022; abeam game.js:2490, game.js:3987; tyranid game.js:591, game.js:652

**L93** A ship can only be 'carried' this way once per turn, and carried ships do not themselves drag along other vessels. Any ships that cannot be placed back into base contact (for any reason) cease to be grappling.  
Open · carried game.js:1877, game.js:2845; cannot game.js:534, game.js:1111; contact game.js:2203, game.js:2260

**L95** If a Tyranid vessel begins its move already grappling an enemy, it must attack the grappled target with its claws (even if other targets are in base contact). If at least two hits are scored, it continues grappling (but does not halt its movement). Otherwise, it releases the target and must move away normally.  
Open · begins game.js:5761; normally game.js:6445; grappled game.js:2911, game.js:3022

**L97** Grappling ships are treated as part of the same squadron for the purposes of either player's shooting. This means that attacks must be resolved against the closest ship(s) first, regardless of which vessels are friend or foe.  
Open · player game.js:7011; which game.js:7156; closest game.js:3953, game.js:5954

**L99** **Pyro-Acid Batteries:** Pyro-acid batteries follow the normal rules for gunnery weapons. In addition, ships that suffer a critical hit from a pyro-acid battery automatically suffer an additional Fire critical result as well, representing the flood of corrosive chemicals eating through entire decks and liquefying the unfortunate inhabitants.  
Open · automatically game.js:6078; corrosive game.js:1786; suffer game.js:6123

**L101** **Arming Tyranid Ships:** Tyranid ships are much more flexible than the ships of other races, as new designs are constantly being evolved and encountered by the Imperium. To represent this, a Tyranid player can choose certain elements of their ships themselves. Each ship is limited as to how many weapon choices it may have for a given location, but where more than one selection is permitted you may select multiples of the same weapon system unless otherwise specified.  
Open · player game.js:7011; unless game.js:649, game.js:950; tyranid game.js:591, game.js:652

### Damage Tables

**L105** Tyranids are so wholly alien that conventional concepts of damage and critical systems do not apply. Rather than overloading reactors and decompressing compartments, a Tyranid bioship will quite literally bleed into the void just like a man bleeds from an open wound. As such, Tyranids use the Tyranid Critical Hits Table and Tyranid Catastrophic Damage Table (Appendix 3, p.227) instead of the normal tables in the main rulebook. As always, if a result is rolled which cannot be applied, apply the next highest critical result instead.  
Open · catastrophic game.js:3043; conventional game.js:256; which game.js:7156

### Scenario Special Rules

**L109** The Tyranids are unlike any other race in the galaxy, and are not driven by greed, vengeance, or madness. Instead, they are propelled forth by the unfathomable will of the Hive Mind, their gestalt consciousness, which compels them to feed and grow to the exclusion of almost all else. As such, the Tyranids are subject to the following rules:  
Open · driven game.js:3024; unlike expedition.js:29; vengeance game.js:843

**L111** **Planetary Defences:** Whenever a Tyranid fleet defends in a scenario allowing planetary defence units, it may grant up to one in every ten escort drones the special rules for a Fire Ship (found in the main rulebook). In all other regards, the Tyranids are limited to using the planetary defences found in their faction list (they cannot field generic support units).  
Open · generic game.js:7111; grant game.js:1566; defends game.js:1575, game.js:2268

**L113** **Cruiser Clash:** It is uncommon for the Tyranids to travel with only a few cruisers (and bringing such a force would make for very boring games). As such, they ignore the usual rules and restrictions for fleet composition in a Cruiser Clash (as well as those in the fleet list itself), instead spending up to 750 points on capital ships. No Proteus hive ships or escorts may be taken, and the fleet may have no more than one Charybdis hive ship. Lastly, no upgrades or re-rolls may be purchased either.  
Open · games game.js:5131; ignore game.js:567; spending game.js:3117

**L115** **Convoy:** Tyranids, being a race of space-borne organisms, have no need for trade or convoys. Indeed, they have little reason to move goods or cargo anywhere except their bellies! As such, Tyranids must always be the attacker in a Convoy (or equivalent) scenario.  
Open · except game.js:2739; little game.js:829; always game.js:560, game.js:567

**L117** **Planetary Assault:** This is the classic Tyranid scenario - an attempt to invade and subdue a populated world (although they may also attempt to defend a recently conquered world as well). In this or any similar scenario, the Tyranid fleet ignores the transport capacity requirement when attacking. Instead, each hive ship, bio-cruiser, and escort drone is treated as having a transport capacity equal to its number of spore cysts.  
Open · ignores game.js:7088; invade game.js:6088; attacking game.js:560, game.js:2978

**L119** **Escalating Engagement:** One of the few effective strategies against the Tyranids relies on exploiting the relatively slow speed of Tyranid vessels to break apart their core formation, then isolating the fragments and destroying them as quickly as possible. To counteract this, the Tyranids generally travel in huge, dense shoals. Tyranids therefore add +1 to the arrival roll of their divisions in an Escalating Engagement scenario, representing the close proximity of neighbouring forces.  
Open · destroying game.js:730; escalating game.js:732; arrival game.js:5532, game.js:5536

**L121** **Exterminatus:** The Tyranids would never waste the valuable resources of a world by destroying it outright! As such, they have no reason to be the attacker in an Exterminatus scenario - they must always be the defender.  
Open · destroying game.js:730; exterminatus game.js:730, game.js:1576; never game.js:3533, game.js:6489

### Tyranid Biomorphs

**L125** These refits can be incorporated by any capital ships and/or escort squadrons in your fleet, except when specifically noted otherwise (see the fleet lists for details). Where two costs are shown, the first is the cost for capital ships, and the second is the cost *per escort* for an escort squadron. If the cost is a percentage, it is calculated against the *base cost* of the capital ship or escort squadron, rounded up to the nearest 5 points.  
Open · except game.js:2739; these game.js:6494, tauEmpire.js:20; squadrons game.js:714, game.js:1632

**L127** No ship or squadron may have more than one copy of any single biomorph. Furthermore, the number of biomorphs that a ship or squadron may purchase is limited by the size of the ship(s) in question:  
Open · biomorph biofit.js:69; biomorphs game.js:6274; question game.js:6917

**L129** - Hive ships may have up to three biomorphs.  
Open · biomorphs game.js:6274

**L131** - Other capital ships may have up to two biomorphs.  
Open · biomorphs game.js:6274; capital game.js:537, game.js:571; other game.js:534, game.js:1332

**L133** - Escort squadrons may only have one biomorph.  
Open · biomorph biofit.js:69; squadrons game.js:714, game.js:1632

**L135** **Campaigns:** These bio-enhancements represent the adaptive qualities of the Tyranid Hive Fleets. As such, the Tyranids cannot have any other type of refits. During a campaign, no capital ship or escort squadron may gain more than one new biomorph before each battle. Moreover, Tyranids cannot gain crew skills of any kind. In addition, if a refit would be earned during a campaign, roll 2D6 and apply the bio-enhancement from the table below which corresponds with the score rolled, rather than using the regular refit tables. You may also use this method to generate biomorphs during a normal game if desired. Re-roll any result that cannot be applied.  
Open · biomorph biofit.js:69; biomorphs game.js:6274; which game.js:7156

**L137** **Tyranid Biomorphs** (Xenos p.109)  
Open · biomorphs game.js:6274; tyranid game.js:591, game.js:652; xenos game.js:205, game.js:534

**L139**  ·  2D6  ·  Cost (pts)  ·  Biomorph  ·   
Open · biomorph biofit.js:69

**L141**  ·  2  ·  +10 / 5  ·  **Solar Vanes.** A ship with this biomorph has developed bio-engineered wings that spread out from its body to absorb ambient radiated energy from surrounding space. It adds +5cm to its speed.  ·   
Open · biomorph biofit.js:69; vanes biofit.js:49, biofit.js:77; solar game.js:860, game.js:2527

**L142**  ·  3  ·  +10 / 5  ·  **Adrenaline Sacs.** A ship with this biomorph has grown and strengthened the primary propulsion valves and constrictor muscles used to propel itself through space. It adds an extra +2D6cm to its speed while on *All Ahead Full* special orders.  ·   
Open · adrenaline biofit.js:50; biomorph biofit.js:69; primary game.js:595, game.js:2518

**L143**  ·  4  ·  +15  ·  **Psychic Scream.** Only hive ships may have this biomorph. The upgraded vessel's connection to the Hive Mind is so pervasive that an incredible psychic reverberation surrounds the ship, rendering it even more ghastly and fearsome than normal. Every enemy vessel within 30cm suffers a -1Ld penalty. A ship may be affected by up to three psychic screams at one time, for a total of -3Ld.  ·   
Open · biomorph biofit.js:69; psychic game.js:811, biofit.js:51; suffers game.js:1094, game.js:3117

**L144**  ·  5  ·  +10  ·  **Extra Discharge Vents.** Only capital ships may have this biomorph. The upgraded vessel has increased the number of discharge vents along its length, dramatically improving manoeuvrability. The ship reduces the distance it needs move before turning by 5cm.  ·   
Open · biomorph biofit.js:69; vessel game.js:6090, game.js:6407; turning game.js:1071, game.js:3222

**L145**  ·  6  ·  +15  ·  **Extra Spore Cysts.** Only capital ships (except Proteus hive ships) may have this biomorph. The upgraded ship has adapted to generate more spores with which to defend itself. It adds +1 spore cysts to its Turrets value.  ·   
Open · biomorph biofit.js:69; except game.js:2739; which game.js:7156

**L146**  ·  7  ·  +20  ·  **Reinforced Carapace.** Only capital ships may have this biomorph. The upgraded ship has grown to an incredible size, and has reinforced its internal endostructures. The ship adds +2 to its starting number of hits.  ·   
Open · biomorph biofit.js:69; starting biofit.js:56; carapace game.js:813, game.js:814

**L147**  ·  8  ·  +10% base cost  ·  **Mucous Membrane.** A ship with this biomorph is covered in a slimy, meters-thick coating of mucous, which diffuses the damage and impact of most ordnance-based attacks. When attacking the ship, assault boats suffer a further -1 penalty to their hit-and-run results, while bombers suffer a -1 penalty to the number of attacks they make. Furthermore, all torpedoes count this ship's Armour value as being 1 higher than normal (to a maximum of 6+).  ·   
Open · biomorph biofit.js:69; membrane biofit.js:57; suffer game.js:6123

**L148**  ·  9  ·  +10  ·  **Accelerated Healing.** Only capital ships may have this biomorph. The upgraded vessel has enhanced its ability to recover from severe wounds. It rolls an additional two dice in the End phase when attempting to repair critical damage.  ·   
Open · biomorph biofit.js:69; healing biofit.js:58; severe game.js:3661

**L149**  ·  10  ·  +20 / 10  ·  **Vanguard Link.** A ship with this biomorph has redundant sensory organs attuned to the signals produced by the swarm's forward scouts, allowing it to more effectively respond to enemy threats. The ship gains an automatic left column-shift for its pyro-acid batteries while it is within 15cm of a vessel with Pheromone Sprayers.  ·   
Open · biomorph biofit.js:69; vessel game.js:6090, game.js:6407; automatic game.js:3122, game.js:5328

**L150**  ·  11  ·  +10% base cost  ·  **Tenacity.** A ship with this biomorph has evolved the capability to bring its weapons to bear independently of instinctive behaviours that would otherwise interfere. While it is on *All Ahead Full*, *Burn Retros*, or *Come to New Heading* special orders, its pyro-acid and bio-plasma weapons may fire at full effectiveness instead of half.  ·   
Open · biomorph biofit.js:69; bring game.js:5549; independently game.js:1595

**L151**  ·  12  ·  +10  ·  **Spore Overdrive.** Only capital ships may have this biomorph. A ship with this biomorph responds to severe wounds by driving its spore cysts into a production frenzy. The vessel does not halve the strength of its spore cysts due to being crippled.  ·   
Open · biomorph biofit.js:69; overdrive biofit.js:59; severe game.js:3661

**L155** Tyranid ships have no shields or turrets. The Tur column shows spore cysts; the Sh column shows SC (spore cloud), meaning the ship counts as having shields equal to its spore cysts (see Spores). Bio-plasma follows the rules for lances (FP); pyro-acid batteries are weapons batteries; excretion ducts launch hull-borers.  
Open · equal game.js:1130, game.js:4005; rules game.js:5983, game.js:6937; shows game.js:5693, game.js:7062

**L157** **Weapon configuration:** most Tyranid ships must choose their weapons when the fleet list is prepared; the profile shows only the weapons every ship of that type has. The options are under Tyranid Ship Special Rules.  
Open · configuration game.js:6483, biofit.js:3; rules game.js:5983, game.js:6937; shows game.js:5693, game.js:7062

### Hive Ships

**L161**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Cruisers

**L168**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Escorts

**L174**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

### Planetary Defences

**L182**  ·  Class  ·  Pts  ·  Hits  ·  Base  ·  Spd  ·  Turn  ·  Sh  ·  Armr  ·  Tur  ·  Armament  ·  Notes  ·   
Open · notes expedition.js:5, expedition.js:59; armament game.js:2962, game.js:3731

**L185**  ·  Spore Field  ·  50  ·    ·    ·  \-  ·  \-  ·  \-  ·  \-  ·  \-  ·    ·  Minefield generating phage mines  ·   
Open · minefield game.js:7089, game.js:7383; phage game.js:1130, game.js:3684; spore game.js:591, game.js:812

**L186**  ·  Orbital Defence Spores  ·  5  ·    ·    ·  \-  ·  \-  ·  \-  ·  \-  ·  \-  ·    ·  Ordnance markers; phage mines (Antibodies +5)  ·   
Open · antibodies game.js:6493; spores game.js:2009, game.js:2011; markers game.js:1072, game.js:1081

### Tyranid Ship Special Rules

### Proteus Class Hive Ship (Xenos p.110)

**L192** **Synapse Creature:** A Proteus class hive ship is a massive organism capable of instructing tens of thousands of Tyranids at once. It has a leadership value of 10 and a synapse range of 60cm.  
Open · massive game.js:1130, game.js:3661; leadership game.js:652, game.js:728; synapse game.js:407, game.js:591

**L194** **Special Rules:** A Proteus hive ship is extremely ponderous; it moves according to the rules for battleships, cannot use *Come to New Heading* special orders (regardless of any biomorphs) and only adds +2D6cm to its speed (rather than +4D6cm) when on *All Ahead Full* special orders. In addition, when suffering a critical hit to the thorax, roll a D6. On a 1-3, the damage applies to its keel weapons; on a 4-6, the damage applies to its dorsal weapons (keep track of dorsal and keel damage separately). Lastly, each 'spore cysts injured' critical hit only reduces its spore cysts by 1 instead of nullifying them completely.  
Open · applies game.js:2980; biomorphs game.js:6274; injured game.js:3651

**L196** **Phage Mines:** A Proteus hive ship's launch glands may be armed with phage mines for +60 points.  
Open · glands game.js:403, game.js:1130; phage game.js:1130, game.js:3684

### Charybdis Class Hive Ship (Xenos p.111)

**L200** **Synapse Creature:** A Charybdis class hive ship is standard Tyranid command-ship equivalent. It has a leadership value of 8 and a synapse range of 45cm.  
Open · tyranid game.js:591, game.js:652; leadership game.js:652, game.js:728; synapse game.js:407, game.js:591

**L202** **Special Rules:** A Charybdis hive ship is ponderous; it cannot use *Come to New Heading* special orders unless it has *both* solar vanes and extra discharge vents.  
Open · rules game.js:5983, game.js:6937; unless game.js:649, game.js:950; vanes biofit.js:49, biofit.js:77

**L204** **Weapon Configuration:** A Charybdis class hive ship must be configured as follows, at the time you prepare your fleet list. The cost of each weapon is added to the cost of the hive ship, just like any other refit. It *must* choose one prow and one thorax weapon, and may have up to three total choices from the port and starboard weapon options. (You may select the same choice more than once). Where the ship has multiple copies of the same weapon in the same location, combine the weapons' firepower or strength together and treat it as a single weapon system.  
Open · configuration game.js:6483, biofit.js:3; single game.js:1130, game.js:1419; firepower game.js:560, game.js:4003

**L206** - *Prow (choose one):* Pyro-acid Battery (Range 45cm, Firepower 8, Front) +30; Excretion Ducts (Hull-borers: 20cm, Strength 8, Front) +25; Bio-plasma Spines (Range 30cm, FP4, Front) +20; Massive Claws (Base Contact, Strength 3) +15.  
Open · spines game.js:408, game.js:416; borers game.js:416, game.js:591; firepower game.js:560, game.js:4003

**L208** - *Thorax (choose one):* Pyro-acid Battery (Range 45cm, Firepower 8, Front) +30; Bio-plasma Spines (Range 30cm, FP4, Front) +20; Launch Glands (Antibodies: 15cm, 2 Squadrons) +20.  
Open · antibodies game.js:6493; spines game.js:408, game.js:416; firepower game.js:560, game.js:4003

**L210** - *Port / Starboard (up to three selections), +20 each:* Launch Glands: Port (Antibodies: 15cm, 1 Squadron), Starboard (Antibodies: 15cm, 1 Squadron). Pyro-acid Batteries: Port (Range 30cm, Firepower 4, Left), Starboard (Range 30cm, Firepower 4, Right). Bio-plasma Discharges: Port (Range 15cm, FP2, Left), Starboard (Range 15cm, FP2, Right).  
Open · antibodies game.js:6493; firepower game.js:560, game.js:4003; glands game.js:403, game.js:1130

**L212** *Xenos p.111 prints the starboard pyro-acid battery's range as 45cm. This is a typo for 30cm, matching the port battery.*  
Open · matching game.js:1395, game.js:1413; xenos game.js:205, game.js:534

**L214** **Phage Mines:** A Charybdis' launch glands may be armed with phage mines for +5 points per point of their strength. For example, a hive ship with thorax launch glands and two sets of port/starboard launch glands would pay +30 points for phage mines.  
Open · point game.js:714, game.js:717; strength game.js:3702, game.js:3706; their game.js:33, game.js:493

### Tyranid Bio-Cruiser (Xenos pp.112-113)

**L218** **Gene Template:** Each bio-cruiser starts with the profile and characteristics shown in the table above. It must then select one of the following *gene templates* which will determine its specific adaptations and role within the fleet.  
Open · above game.js:6443; specific game.js:7112; which game.js:7156

**L220** - *Guardian (Free):* -1 Spore Cyst. Gains the Living Barrier special rule (see Escort Drone). Must pick thorax excretion ducts, bio-plasma spines, or pyro-acid battery. Must pick any one port / starboard weapon set.  
Open · spines game.js:408, game.js:416; drone game.js:425, game.js:427; living game.js:814, game.js:1141

**L222** - *Scylla (+15 points):* Must pick any one prow weapon. Must pick thorax excretion ducts, bio-plasma spines, or pyro-acid battery. May choose up to two port / starboard weapon sets. May have a minor synapse node.  
Open · spines game.js:408, game.js:416; minor game.js:6752, game.js:6757; excretion game.js:354, game.js:416

**L224** - *Prowler (+20 points):* -1 Spore Cyst. Gains the Pheromone Sprayers special rule (see Vanguard Drone). Must pick prow pyro-acid battery or feeder tendrils. Must pick thorax pyro-acid battery or feeder tendrils.  
Open · drone game.js:425, game.js:427; feeder biofit.js:7, biofit.js:8; pheromone game.js:652, game.js:812

**L226** - *Carnivore (+25 points):* Replace starting prow feeder tendrils with massive claws (Base Contact, Strength 2). Gains the Bonded Exo-plating special rule (see Kraken). Must pick prow excretion ducts, massive claws, or feeder tendrils. Must pick two *different* thorax weapon options.  
Open · bonded game.js:1928; plating game.js:1928; starting biofit.js:56

**L228** **Weapon Configuration:** Each bio-cruiser must be configured as described in its chosen gene template, at the time you prepare your fleet list. The cost of each weapon is added to the cost of the bio-cruiser, just like any other refit. Where the vessel has multiple copies of the same weapon in the same location, combine the weapons' firepower or strength together and treat it as a single weapon system. Note that for the Port and Starboard Weapons section, each selection provides the chosen weapon on both the port and starboard side, firing Left and Right, respectively.  
Open · configuration game.js:6483, biofit.js:3; vessel game.js:6090, game.js:6407; single game.js:1130, game.js:1419

**L230** - *Prow:* Excretion Ducts (Hull-borers: 20cm, Strength 4, Front) 15; Massive Claws (Base Contact, Strength 2) 10; Pyro-acid Battery (Range: 30cm, Firepower 4, Left / Front / Right) 10; Feeder Tendrils (Base Contact, Strength 1) 5.  
Open · feeder biofit.js:7, biofit.js:8; borers game.js:416, game.js:591; firepower game.js:560, game.js:4003

**L232** - *Thorax:* Excretion Ducts (Hull-borers: 20cm, Strength 4, Front) 15; Bio-plasma Spines (Range: 30cm, FP2, Front) 10; Pyro-acid Battery (Range: 30cm, Firepower 4, Left / Front / Right) 10; Feeder Tendrils (Base Contact, Strength 1) 5.  
Open · spines game.js:408, game.js:416; feeder biofit.js:7, biofit.js:8; borers game.js:416, game.js:591

**L234** - *Port and Starboard:* Pyro-acid Batteries (Range: 30cm, Firepower 4) 20; Bio-plasma Discharges (Range: 15cm, FP2) 20; Launch Glands (1 squadron each side; Antibodies: 15cm) 20.  
Open · antibodies game.js:6493; firepower game.js:560, game.js:4003; glands game.js:403, game.js:1130

**L236** **Phage Mines:** A bio-cruiser with launch glands may upgrade them to be armed with phage mines for +5 points per gland strength. For example, a Scylla with two sets of port and starboard launch glands would pay +20 points for phage mines.  
Open · upgrade game.js:1389; gland game.js:812, game.js:3898; strength game.js:3702, game.js:3706

**L238** **Minor Synapse Node:** A Scylla strain bio-cruiser may be given a minor synapse node for +5 points, making it a synapse creature with Leadership 7 and 30cm synapse range. Note that this causes the vessel to be considered a hive ship for the purpose of biomorph limits, but for all other purposes it uses the type indicated in the fleet list for which it is taken (e.g. it remains a bio-cruiser in a Hive Fleet list, but acts as a primary hive ship in the Gestating Fleet list).  
Open · biomorph biofit.js:69; remains game.js:6138; which game.js:7156

### Kraken (Xenos p.114)

**L242** **Bonded Exo-plating:** The vessel has a shell of fused, chitinous plates, making it capable of sustaining unthinkable amounts of damage. It is treated as having 6+ Armour and gains a 4+ save against incoming attacks (usable any time a *Brace for Impact* save could be used). However, it also loses all of its spore cysts and is unaffected by *Brace for Impact* special orders - it must rely entirely on its sealed carapace to survive.  
Open · bonded game.js:1928; could game.js:3268; incoming game.js:5227

**L244** **Weapon Configuration:** A kraken must be configured as follows, at the time you prepare your fleet list. The cost of each weapon is added to the cost of the vessel. Each kraken in the same squadron *must* have the same weapon. Choose one: Pyro-acid Battery (Range 30cm, Firepower 6, Front) +15; Bio-plasma Discharge (Range 15cm, FP2, Front) +10; Excretion Ducts (Hull-borers: 20cm, Strength 2, Front) +10; Massive Claws (Base Contact, Strength 2) +10; Feeder Tendrils (Base Contact, Strength 1) +5.  
Open · configuration game.js:6483, biofit.js:3; vessel game.js:6090, game.js:6407; feeder biofit.js:7, biofit.js:8

### Vanguard Drone (Xenos p.114)

**L248** **Pheromone Sprayers:** The vessel is adapted to emit a mist of biosensor-reactive pheromones in the area around itself, "highlighting" nearby vessels as threats to other Tyranids in the vicinity. Enemy ships and ordnance within 15cm of a ship with this special rule may be targeted freely by other Tyranids in the fleet (no target priority test needed).  
Open · around game.js:6297; pheromones game.js:4856; needed game.js:498, game.js:5519

**L250** **Weapon Configuration:** A vanguard must be configured as follows, at the time you prepare your fleet list. Each vanguard in the same squadron *must* have the same weapon. Choose one: Pyro-acid Battery (Range 30cm, Firepower 4, Front), Free; Feeder Tendrils (Base Contact, Strength 1), Free.  
Open · configuration game.js:6483, biofit.js:3; feeder biofit.js:7, biofit.js:8; firepower game.js:560, game.js:4003

### Escort Drone (Xenos p.115)

**L254** **Living Barrier:** The vessel is especially good at using its own body as a shield, protecting more valuable elements of the fleet at its own expense. If an enemy wishes to fire upon a Tyranid capital ship that is behind the base of at least one ship within 15cm with this special rule, it must pass its target priority test with a -1Ld penalty. This effect does not stack, and an enemy may choose not to shoot at the protected vessel(s) in order to avoid suffering this penalty.  
Open · behind game.js:726; effect game.js:2980; vessel game.js:6090, game.js:6407

**L256** **Slow Gestation:** Due to their size, escort drones are slow to grow new hull-borers. As a result, while escort drones armed with excretion ducts are on *Reload Ordnance* special orders, the strength of their excretion ducts is halved.  
Open · halved game.js:4004, game.js:6490; borers game.js:416, game.js:591; drones game.js:601, game.js:602

**L258** **Weapon Configuration:** An escort drone must be configured as follows, at the time you prepare your fleet list. Each escort drone in the same squadron *must* have the same weapon. Choose one, all Free: Pyro-acid Battery (Range 30cm, Firepower 4, Front); Bio-plasma Discharge (Range 15cm, FP2, Front); Excretion Ducts (Hull-borers: 20cm, Strength 2, Front); Feeder Tendrils (Base Contact, Strength 1).  
Open · configuration game.js:6483, biofit.js:3; drone game.js:425, game.js:427; feeder biofit.js:7, biofit.js:8

### Infested Space Station (Xenos p.116)

**L262** An infested space station is a planetary defence choice for any Tyranid fleet, and will follow the rules for orbital stations as described in the main rulebook. Due to the presence of genestealers and genestealer hybrids, an infested space station doubles its troop rating during a boarding action, and rolls 2D6 and picks the highest score for its boarding action result. Furthermore, it adds +1 to the result of its hit-and-run attacks, and enemy hit-and-run attacks against it must subtract 1 from their score. However, since it is not actually a Tyranid station, it will *not* follow any other Tyranid special rules regarding boarding, hit-and-run attacks, instinctive behaviour, shields, shooting, and so forth. Finally, it may not be given any biomorphs or other refits.  
Open · biomorphs game.js:6274; finally game.js:3403, game.js:5071; rulebook game.js:707, game.js:2468

### Spore Field and Orbital Defence Spores (Xenos p.117)

**L266** **Spore Field:** A spore field follows all the normal rules for minefields as described in the main rulebook, except that in all cases it will generate phage mines rather than normal mines, including when it attacks a detected ship inside the field.  
Open · detected game.js:7089; except game.js:2739; including game.js:2733

**L268** **Orbital Defence Spores:** Orbital defence spores are ordnance markers which follow the rules for phage mines in all respects, in addition to being planetary defences. They are deployed just like orbital mines (found in the standard Fleet Support list) at the start of the game. *Antibodies:* Any orbital defence spores in your fleet may be upgraded to function as Tyranid Antibodies (instead of phage mines) for +5 points each. They are still deployed like regular orbital mines, however.  
Open · antibodies game.js:6493; which game.js:7156; rules game.js:5983, game.js:6937

### Fleet Composition (Hive, Vanguard and Gestating Fleet Lists)

**L272** Three fleet lists (*Xenos pp.118-120*). None will ever provide ships to or take ships from any other fleet list as reserves or allies. In every list, ships may purchase biomorphs, and the cost of all biomorphs and weapon selections is always added to the corresponding ship's cost for the purpose of determining its victory point value. Tyranids do not have fleet commanders in the traditional sense; hive ships lead the fleet.  
Open · biomorphs game.js:6274; commanders game.js:707, game.js:709; added game.js:1498, game.js:1499

**L274** **Tyranid Hive Fleet List** (*Xenos p.118*). Attack rating 2; Pheromone Rage (attack rating 3) +10 points, bought before determining attackers and defenders.  
Open · pheromone game.js:652, game.js:812; attackers game.js:2506, docks.js:207; defenders game.js:714, game.js:2298

**L276**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L278**  ·  Primary hive ships  ·  1+ (required); cannot be placed in squadrons. A Proteus may only be included in a fleet worth at least 2000 points  ·  (0-1) Proteus Hive Ship (Ld10, 60cm Syn.) 600, Charybdis Hive Ship (Ld8, 45cm Synapse) 165. Any primary hive ship: Hive Mind re-roll +25 (works exactly like a fleet commander re-roll). Charybdis: alpha synapse node +40 (Ld9)  ·   
Open · alpha game.js:815; included game.js:673, biofit.js:66; squadrons game.js:714, game.js:1632

**L279**  ·  Bio-cruisers  ·  0-3 per Charybdis / 0-6 per Proteus. Scylla strain bio-cruisers with minor synapse nodes cannot be placed in squadrons  ·  Tyranid Bio-Cruiser 70. A Scylla with a minor synapse node may buy up to two Hive Mind re-rolls, usable only for its own command checks: one 15, two 30  ·   
Open · checks game.js:964; nodes game.js:1960, game.js:1965; minor game.js:6752, game.js:6757

**L280**  ·  Escorts (required)  ·  4 per Scylla\* / 6 per Charybdis / 12 per Proteus  ·  Escort Drone 20  ·   
Open · drone game.js:425, game.js:427; required game.js:601, game.js:602; escorts game.js:534, game.js:535

**L281**  ·  Escorts (additional)  ·  0-8 per Scylla\* / 0-12 per Charybdis / 0-24 per Proteus  ·  Kraken 30, Vanguard Drone 30, Escort Drone 20  ·   
Open · additional game.js:1076, game.js:7156; drone game.js:425, game.js:427; kraken game.js:354, game.js:423

**L282**  ·  Ordnance swarms  ·  up to 10% of the fleet's points limit; placed on the board during deployment; antibodies may be deployed in waves and do not count against the launch limit  ·  Hull-borer Salvo (Strength 4) 15, Antibody Squadron 10  ·   
Open · antibodies game.js:6493; deployed game.js:711, game.js:1580; against game.js:498, game.js:1320

**L284** \*Scylla strain bio-cruisers only count for these limits if equipped with a minor synapse node. Escorts must be formed in squadrons of 1-12 vessels, in any mix desired; Kraken count as two escorts each for this restriction, and no more than 4 may be assigned to a given squadron. In a campaign, ordnance swarms bought for a battle are used up and do not join the roster.  
Open · desired game.js:2853, game.js:2854; these game.js:6494, tauEmpire.js:20; formed game.js:3288, game.js:3292

**L286** **Tyranid Vanguard Fleet List** (*Xenos p.119*). Attack rating 2; Pheromone Rage (attack rating 3) +10 points. Any number of ships up to the agreed points limit.  
Open · pheromone game.js:652, game.js:812; tyranid game.js:591, game.js:652; rating game.js:521, game.js:538

**L288**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L290**  ·  Bio-cruisers  ·  any number  ·  Prowler Strain Bio-Cruiser (Ld7) 90  ·   
Open · strain game.js:812, game.js:3429; prowler game.js:411, game.js:433

**L291**  ·  Escorts  ·  squadrons of 6 to 12 vessels, in any mix; Kraken count as two escorts each, and no more than 4 per squadron  ·  Kraken 30, Vanguard Drone 30  ·   
Open · drone game.js:425, game.js:427; squadrons game.js:714, game.js:1632; kraken game.js:354, game.js:423

**L293** **Leadership & Instinctive Behaviour (Vanguard Fleet):** The vessels in a vanguard fleet must function on their own for extended periods. As such, they are subject to the following special rules:  
Open · extended game.js:6062, game.js:6090; rules game.js:5983, game.js:6937; leadership game.js:652, game.js:728

**L295** - Prowler strain bio-cruisers have Ld7 and add +1Ld for each other Prowler in their squadron (max Ld10).  
Open · strain game.js:812, game.js:3429; their game.js:33, game.js:493; prowler game.js:411, game.js:433

**L297** - Escort squadrons have a leadership value equal to the number of surviving ships in the squadron (min Ld6, max Ld10). Kraken count as two escorts each for this purpose.  
Open · equal game.js:1130, game.js:4005; squadrons game.js:714, game.js:1632; leadership game.js:652, game.js:728

**L299** - Before moving, each ship or squadron in the fleet may attempt a command check. If the check is passed, the ship or squadron ignores Instinctive Behaviour, exactly as if a hive ship used its synaptic control.  
Open · ignores game.js:7088; synaptic game.js:3123, game.js:6481; passed game.js:3127, game.js:3149

**L301** - All ships and squadrons use their own leadership when attempting *Brace for Impact* orders, counting as Ld7 if their normal leadership value is lower.  
Open · lower game.js:2241, game.js:2269; squadrons game.js:714, game.js:1632; leadership game.js:652, game.js:728

**L303** **Tyranid Gestating Fleet List** (*Xenos p.120*). Attack rating 2.  
Open · tyranid game.js:591, game.js:652; rating game.js:521, game.js:538; gestating game.js:653, game.js:1130

**L305**  ·  Section  ·  Allowance  ·  Ships (pts)  ·   
Open · no distinctive search term, inspect manually

**L307**  ·  Primary hive ships  ·  You must include at least one Scylla strain bio-cruiser in your fleet. These will automatically benefit from a synapse node (with the additional +30 points included in their cost), making them synapse creatures with Ld8. They cannot be squadroned.  ·  Scylla Strain Bio-Cruiser w/ Synapse Node (Ld8, 30cm Synapse) 100. Any Scylla strain bio-cruiser in the fleet may purchase up to two Hive Mind re-rolls as follows, usable only for its own command checks: one re-roll 15, two re-rolls 30  ·   
Open · automatically game.js:6078; checks game.js:964; creatures game.js:591

**L308**  ·  Bio-cruisers  ·  0-2 per Scylla; must have the Guardian, Prowler, or Carnivore gene template  ·  Tyranid Bio-Cruiser 70  ·   
Open · tyranid game.js:591, game.js:652; template game.js:4174, game.js:4222; carnivore game.js:415, game.js:433

**L309**  ·  Escorts (required)  ·  4 per Scylla  ·  Escort Drone 20  ·   
Open · drone game.js:425, game.js:427; required game.js:601, game.js:602; escorts game.js:534, game.js:535

**L310**  ·  Escorts (additional)  ·  0-8 per Scylla  ·  Kraken 30, Vanguard Drone 30, Escort Drone 20  ·   
Open · additional game.js:1076, game.js:7156; drone game.js:425, game.js:427; kraken game.js:354, game.js:423

**L311**  ·  Ordnance swarms  ·  up to 10% of the fleet's points limit, as in the Hive Fleet list  ·  Hull-borer Salvo (Strength 4) 15, Antibody Squadron 10  ·   
Open · salvo game.js:910, game.js:4127; strength game.js:3702, game.js:3706

**L313** *This synapse node gives Ld8, one more than the +5 point minor synapse node (Ld7), which is why it costs more.*  
Open · which game.js:7156; minor game.js:6752, game.js:6757; synapse game.js:407, game.js:591

**L315** Escorts must be formed in squadrons of 1-12 vessels, in any mix desired; Kraken count as two escorts each for this restriction, and no more than 4 may be assigned to a given squadron. In a campaign, ordnance swarms bought for a battle are used up and do not join the roster.  
Open · desired game.js:2853, game.js:2854; formed game.js:3288, game.js:3292; squadrons game.js:714, game.js:1632
