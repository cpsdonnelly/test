# Tactica • which rules I guessed

14 December 2026, UTC. **Open for review, not approved.** This is the recent scenario work, not an audit of every earlier rule. No play or release changes from this note. Both missions are in the build only (save 974, 04:39), not the published 30 or the recording study. [Plan and counts, 04:40](/cdn/value.e959da7d0ceb3f1b5ea8129cb8d4763245e20efec22d326244d10b3c3684d3e0.md).

**Check first:** C1 can change the winner, S1 changes a whole fleet’s Leadership and D3 can undo the player’s deployment choice. Testing showed what I implemented, not what the author intended.

[Invasion PDF, pages 5–6](https://github.com/cpsdonnelly/BFG-Scenarios/blob/d6fe2e9/sources/Annual_2002_Invasion/Battlefleet%20Gothic%20Invasion.pdf) · [earlier proposals](/cdn/value.602b0ca52439a78d0d72c9e4ade5050d504829efc0c07670b722105430f2305c.md). Each item below records the decision as of 04:39. The questions are not recommendations.

## Conquest • PDF 5

Printed: central planet; at battle end total the ship points within 20 cm, excluding crippled and destroyed ships. Higher total wins. [Extract and uncertainties](https://github.com/cpsdonnelly/BFG/blob/8fe350f/scenarios/fanzine/invasion_storm_tv/inv-conquest.md).

- **C1 — gold scoring ring.** I measured ship stem to planet **rim**. At 25 cm from centre the ship counts for me but not for a centre reading. No express origin in this mission.
- **C2 — planet setup.** I chose a medium planet exactly 20 cm across with normal planet handling including a 15 cm gravity well. Neither size nor those physics was specified here. That’s why C1 reaches 30 cm from centre.
- **C3 — score breakdown.** I counted each eligible model separately, including surviving escorts, using current ship value with attached command points and the existing awakened Necron multiplier. The text doesn’t expressly settle these extras or partial squadrons. This is about objective value, not changing the admiral’s cost rule.
- **C4 — early ending and ties.** I still use the circle after a fleet withdraws or is destroyed, exclude absent ships, and draw on equal totals. A surviving fleet entirely outside can draw 0–0. Surrender is separate.
- **C5 — eligibility.** I used the game’s crippled test including sleep and its special hull exception. The picker’s “healthy” means not crippled, not necessarily undamaged. Check faction interactions.

## Head of the Snake • PDF 6

Printed: +1 flagship Leadership, max 10; cripple or destruction causes permanent −2 for “all remaining ships and squadrons”; standard VP plus 200 for an opposing flagship crippled, destroyed or disengaged at the end. [Extract and uncertainties](https://github.com/cpsdonnelly/BFG/blob/8fe350f/scenarios/fanzine/invasion_storm_tv/inv-head-snake.md).

- **S1 — crippled flagship.** I kept its +1 and exempted it from the −2. The text does not explicitly exempt it. A base 8 stays 9 in my version; applying both modifiers would give 7.
- **S2 — who flies the flag.** I used the assigned fleet commander’s ship. Without one I let the player nominate a non-fixed vessel, including escorts, with the last candidate automatic. The bot takes highest Leadership then hull. No special multiple-leader selection. Check faction-specific eligibility before treating this as legal.
- **S3 — morale.** I reduced each other non-dead ship’s stored Leadership once, minimum zero, without a separate squadron penalty. I used the damage-based cripple check, not Conquest’s broader test. Check sleep, inherited scars, replacement leadership and other faction overrides. Healthy withdrawal gives the bonus only, not morale loss, as the two printed triggers differ.
- **S4 — victory.** I used the game’s existing VP accounting rather than independently establishing equivalence with the cited rulebook p.66. One final-state bonus per side, not repeated awards. Check repaired ships and both flags lost together.
- **S5 — terrain.** Higher D6 placing first and alternating are printed. I reused the existing three pieces per admiral allowance, placement restrictions and early finish option. Three isn’t given on this page.

## Both • deployment and duration

Printed: equal points, D6 high chooses any edge and places first; opposite edge, alternate units within 30 cm and at least 50 cm from enemies. Separate high D6 chooses initiative. Eight turns or earlier withdrawal/destruction.

- **D1 — fleet builder.** I chose a 1,000-point budget each. Equal caps do not ensure equal actual spending. The page gives no 1,000 requirement.
- **D2 — mat and positioning.** I used the existing 120×80 cm mat, bases inside the strip, facing inward, line abreast and 50 cm stem-to-stem. The page gives distances, not all these conventions. No claim the 180×120 research example is mandatory.
- **D3 — failure fallback.** If the bot finds no legal placement after a finer search, I reset placements and rotate the edge by one side. This can override the high roller’s choice. Not a printed exception. Not shown to have occurred in a match.
- **D4 — options.** I reused rerolls on tied setup dice, the custom/off limit and alternate activations, with an eight-turn default even in alternate play. Eight is printed; the overrides and alternate conversion are not. Review against the general 10/5 defaults.

**Not source rules:** the bot’s preferred 21 cm orbital distance, late-game priority and extra flagship target weight are my tactical choices. At 04:39 I also added local medals, raised the all-scenario requirement to 32 in the build, and included both missions for future all-scenario tests. No change to the frozen run. Review the achievement threshold separately.

## Earlier research, not additional playable rules • same day UTC

- 04:03–05, saves 962–963: catalogue matches were by title/family, not proof of identical play. The two Invasion briefs proposed interpretations including rim measurement and flagship exemption. I later used them without a ruling.
- 04:10, save 964: the [atlas](/cdn/value.44f90dfd43e505c4db5cddb6dcd1e2617b5e8484d66060f147b33f5cff81ea31.pdf) shows both on illustrative 180×120 boards with one long-edge orientation, not the build’s dimensions. Other planning diagrams listed below. Unprinted scales, example placements and symbol sizes are not authoritative.
- 04:12–16, saves 966–973: [research desk](/cdn/value.3180c3a5d4aaae29cbae89b1dc16d597dc81ffdb290a75b8a3e4395d443a990d.md). Examples: Patrol War 180×120 inferred by symmetry; Commerce Raiders 30×15 boxes estimated; Light and Darkness right exit follows picture over conflicting prose. Neither the 211 unmatched records nor OCR counts establish how many distinct battles remain or how many PDFs were fully read.

### Map register · 04:10 planning studies

Each line gives the map ID, planning basis and original caption. A referral or printed distance isn’t itself a guess. Verify the illustration against its source before use.

- m01-corribra-1 · illustrative frame · Blockade Run • Imperial ships run the line; use XR thirds.
- m01-corribra-2 · illustrative frame · Cruiser Clash • Orks set up their whole fleet first.
- m01-corribra-3 · illustrative frame · Thebes faces away from Orks. 60 cm minimum is a reading; Navy turn 1.
- m01-corribra-4 · illustrative frame · Imperial edge shown south. Minimum field 30 × 15; hidden ship appears on approach.
- m01-pirates · parent rules only · Campaign frame • 10–14 systems suggested, secret pirate base. No standalone table.
- m01-raiders · illustrative frame · Sun north. Place D3 fields per quarter. Hidden base is one of two planets.
- m07-rath-last-stand · illustrative frame · Circe 40 cm in. Merge both rings 10 cm off rim. Three moon positions illustrative.
- m07-wolf-packs-raid · parent rules only · Pirate campaign selection. Use the rolled scenario’s deployment, not a new zone.
- m08-antioc-1 · illustrative frame · Surprise Attack backdrop. At least one planet in the Mercurial Zone.
- m08-antioc-3 · illustrative frame · Defender places first. One possible orientation; attacker touches the far short edge.
- m08-antioc-4 · illustrative frame · Roll the first division. Contact marker within 30 cm of each short edge.
- fo26-reunion-at-daemon-run · illustrative frame · Sun left. Knights add an asteroid field in their half after Chaos sets up.
- fo27-surprise-at-lachlon-ii · source frame · 180 × 120 minimum. Sun south. Moons SW by dice, station halfway between.
- fo34-fate-of-the-abhorrence · illustrative frame · Low orbit. Relief may enter any of the other three edges on turn 5.
- fo53-battle-over-kotol · illustrative frame · Five encounters. Example B1: leave 30 cm at flanks; defenders disperse 15 cm.
- fo69-planet-fall · source frame · 4 ft square. Dust ≥30 cm from planet. Scatter for first-turn entry.
- m13-cerberus-1-into-the-nebula · illustrative frame · Blockade Run with nebula off Ork edge. Venturer restricts slow neighbours.
- m13-murder · illustrative frame · Example only. ≥90 cm from world; no legal spot on 120 × 80. Use a larger map.
- m16-belis-corona-campaign · parent rules only · Campaign frame • use the geometry of each constituent battle.
- m16-laurentix · illustrative frame · Planetary Assault. Contact divisions at long edges within 15 cm of planet side.
- m18-elaysion-campaign · parent rules only · Elaysion campaign • see the three sector charts. No separate tactical table.
- m19-cruiser-crash-hydrass · illustrative frame · Cruiser Clash. Outer reaches, D3 maximum phenomena. No planets.
- m19-evacuation-sylkell · illustrative frame · Planetary Assault. Dock inside defender zone. Merchant transports over world.
- privateer-s2-tau-space-tau-trade · illustrative frame · Sun left. Defenders ≥45 from long edges; opposing contacts ≥90 from sun edge.
- dd-ch1-m1 · source frame · Illustrative parallel course. Lar’shi chain separated by 25 cm then 30 cm.
- dd-ch1-m10 · source frame · Tau ships 20–40 cm from Ly’tan. Heroes from astern after Ly’tan moves.
- dd-ch1-m2 · source frame · Example quarter. Ring 5 cm thick at 25 cm; fleet outside it. Necrons enter mid-edge.
- dd-ch1-m3 · source frame · Two orbitals must see the dockyard in the well. Mantis chooses any edge.
- dd-ch1-m4 · source frame · Necrons cluster within 10 cm on an edge. Ry’zon enters turn 2.
- dd-ch1-m5 · source frame · Sample dust tail. Comet well 5 cm. Contact in well and tail.
- dd-ch1-m6 · source frame · Planet 20 cm in. Dock 10 cm farther. Protectors face the far edge.
- dd-ch1-m7 · source frame · Tau wing faces right. Choose sunward long edge. Necrons stay ≥80 cm away.
- dd-ch1-m8 · source frame · Roll the Fleet Engagement matrix after choosing formations. A shown only.
- dd-ch1-m9 · source frame · Cruiser Clash plus corner asteroid zone for Distant Darkness.
- dd-ch1-sub7 · source frame · Merchant touches opposite edge; shuttle starts 30 cm away.
- dd-ch1-sub9 · source frame · Square table. Designate opposite edge explicitly; “short” is ambiguous.
- dd-ch2-abandon · source frame · Fleet Engagement A. Tau take white. Kraken arrive left on Tyranid turn 2.
- dd-ch2-claw · source frame · Station 10 cm in. Tau at centre and corners. Tyranids opposite.
- dd-ch2-ever · source frame · Random Tyranids 15–45 cm from Tau vessels, not box centre. ≥15 cm apart.
- dd-ch2-nightmares · source frame · Hive box bounded 60/80 from short edges. Triangle at right; chase line schematic.
- dd-ch2-rising · source frame · Bait arrangement. Random rift within a 45 cm strip. Four distributed clouds.
- dd-ch2-spirit · source frame · D3 + 2 fields per quarter. Two Onslaught squadrons within 30 cm of station.
- dd-ch2-supply · source frame · 90 × 30 field. Hunters in free strip. Convoy 10–30 cm deep, 20–30 from field.
- ann-convoy-variants · illustrative frame · XR Convoy reference, not tournament Convoy. Roll which short edge.
- ann-sm-scenarios · parent rules only · Collection of variants, not one deployment. Select the parent scenario first.
- inv-boarding-party · illustrative frame · Alternate units. One example orientation. Keep the printed 50 cm exclusion.
- inv-breakthrough · illustrative frame · Role chooser first. Rotate to chosen edge. No printed 50 cm exclusion.
- inv-conquest · illustrative frame · Any edge and opposite. Keep ≥50 cm from enemy. Dashed ring: proposed rim +20.
- inv-deadline · illustrative frame · Scenario Seven reference. Planet in defender’s zone carries the objective.
- inv-defensive-ring · illustrative frame · Attackers choose one edge. Station defence within 30 cm.
- inv-head-snake · illustrative frame · Alternate terrain then alternate units. Keep ≥50 cm from enemy.
- inv-port-maw · illustrative frame · Port approx. 2 ft square, with docked defenders. Attackers choose one edge.
- inv-retrieval · illustrative frame · Blind derelict placement. Leave 20 cm to edges and each other. Ships anywhere.
- pk-corribra-baiting-violator · illustrative frame · Parent scenario The Bait. Reinforcements ahead.
- pk-corribra-blockade · illustrative frame · Parent scenario Blockade Run.
- pk-corribra-eldar-enter · illustrative frame · Parent scenario Cruiser Clash.
- pk-corribra-escalation · illustrative frame · Parent scenario Cruiser Clash.
- pk-corribra-liberation · illustrative frame · Parent Fleet Engagement; choose formation first. Example A only.
- ws-cleanse-race-is-on · illustrative frame · Equal starting distances to the contested world. Example only.
- ws-hunter-prey · illustrative frame · Sun north. D3 fields per quarter, secret base, contacts 30 cm apart.
- star-1-dark-crescent · source frame · D3 fields per cell. Ork contacts ≥60 cm in and ≥50 cm apart.
- star-2-veil-sorrow · source frame · Sun left. Fleeing vessels face it; Chaos in final 10 cm.
- star-3-path-shadows · source frame · Sun left. One small planet within 30 cm of station. Navy edge south.
- star-4-grace · source frame · Sun left, rocks up to 30 deep. Corsairs enter there on turn 4.
- star-5-tragedy · source frame · Fleet Engagement D. Eldar white, Tau dark grey. Read division arrows.
- star-6-unravelling · source frame · Sun left. City fixed, patrol on long edge. Eldar 30/15 wording unresolved.
- star-7-prophecy · source frame · D3 fields per cell. Hunters at long-edge midpoints. Escape right.
- star-8-tears · source frame · Sun north. Rogue planet ≥30 cm from edges. Chaos by Daemonship rules.
- star-9-starblade · source frame · No sun. Fleet centres on opposite long edges up to 10 cm in; width not given.
- wr-assassination · source frame · Place defender, attackers, then targets; Leadership permits redeployment.
- wr-cat-and-mouse · illustrative frame · Diasporex central group within 10 cm of one another, >60 cm from patrol zone.
- wr-darkening-technology-raid · source frame · Moon 40 from centre. Attacker’s 60 cm from rim and midway instructions conflict.
- wr-death-and-glory · illustrative frame · Renegades choose either or both corners. Imperial 40 × 20 central box.
- wr-eliarenaths-gift · source frame · Contacts ≥40 cm from Gift and ≥50 cm apart. Rock density rises to right.
- wr-falling-down · illustrative frame · Ambush after convoy passes the 30 cm field. Illustrative course only.
- wr-fannons-patrol · source frame · Sunward short edge left. Field gaps taken as 25 cm. Asteroid edge lethal.
- wr-looting-hulk-perimeter · illustrative frame · Hulk = area 4. Missing numbered area positions; only distance guides drawn.
- wr-looting-hulk-race · illustrative frame · Hulk central. Fleets 40 cm away on opposite sides, bearing illustrative.
- wr-pirate-hulks-scenario-2 · illustrative frame · Each hulk is a base. Shown for two players, 60 cm apart.
- wr-siege-fularis · illustrative frame · Attacker within 15 cm of farthest edge. Patrol and planet forces share one cap.
- wr-solar-collectors · illustrative frame · Sun north. Collector strip nested in the first 10 cm.
- wr-special-surprise-attack-limante · source frame · Six sectors, orientation illustrative. Rocks 6 × 3 in; gas 5 × 4 in.
- wr-spreading-war-raid-1-convoy · illustrative frame · Imperial line 20 cm in. Orks at opposite corners after Imperial turn 1.
- wr-spreading-war-raid-2-orbital · illustrative frame · Terminal 20 cm off rim for example planet. Ork placement not specified.
- wr-spreading-war-raid-3-counter-strike · source frame · Imperial entry at near short edge. Orbital cargo 20 cm off large planet.
- wr-thousand-voices · illustrative frame · Black Ship on short edge. Four hidden contacts on long edges ≥45 cm away.
- wr-contact · source frame · Six sectors of Imego V. Solar flare present. Imperial defence.
- wr-death-and-glory-2-rear-guard · illustrative frame · No deployment printed. Proposed opposite long edges per standing table policy.
- wr-diversions · illustrative frame · Place six explosion templates ≥5 cm apart, ≥10 cm from ships. Crowe enters here.
- wr-down-the-slot-2-wrecking-yard · illustrative frame · Gauntlet terrain; jump point 20 cm inside far edge.
- wr-down-the-slot · illustrative frame · Four hidden ordnance contacts near entry. Jump point 20 cm inside far edge.
- wr-hammer-needs-anvil · source frame · Head-on interception is a reading. Lart’s whereabouts stay secret.
- wr-haven-asteroids · illustrative frame · Approximately one field per sixth. Each fleet starts on a short edge.
- wr-haven · illustrative frame · Inner clearing to 30 cm. Asteroids extend another 15. Searchers start outside.
- wr-nest-raid · illustrative frame · Nest diameter 15 cm. Alternating ship placements.
- wr-ork-twin-raids-1 · illustrative frame · Planet only. Orks begin 30 cm in from far short edge.
- wr-ork-twin-raids-2 · illustrative frame · Surprise Attack variant. Imperial fleet enters from one short edge on turn 1.
- wr-planetary-assault-spreading-war · illustrative frame · Planet table. Start within 20 cm of rim; choose either short entry for Navy.
- wr-planetary-disease · illustrative frame · Alternate from short edges. Large world 10 cm off defender zone; rim assumed.
- wr-take-the-stations · source frame · Planet 60 from two edges. Stations 15 off rim and by second belt. Curves indicative.
- wr-the-corpse · illustrative frame · Central corpse on 60 mm base. Unexplained planet reference not applied.
- m18-elaysion-battle-1-reconnaissance · sector · Reconnaissance • sector lanes only, not a tactical map. Use Antioc 1.
- m18-elaysion-battle-2-evacuation · sector · Evacuation • control overlay, not movement orders. Refer to Magazine 4.
- m18-elaysion-battle-3-centris · sector · Centris • control overlay. Raid or suggested Cruiser Clash, not a fixed board.
- inv-chart · illustrative frame · Text-first: 15 cm belt along centre. Picture offsets row. 50 cm exclusion.
- tv-bbgm-blockade-run · illustrative frame · Text puts blockade ≥60 from edge. Drawing shows a 60 gap PLUS strip. Text shown.
- tv-bbgm-chance-encounter · illustrative frame · A–D choices, not simultaneous. See separate formation key. Colours schematic.
- tv-bbgm-convoy · illustrative frame · 45 cm above and below convoy entry corridor. Entry side by die.
- tv-bbgm-escalating-engagement · illustrative frame · Starting contacts ≥30 from edges, ≥60 from enemy. Ships within 10.
- tv-bbgm-exterminatus · illustrative frame · Surface left. Patrol in reserve. Defender faces the attacker; no low-orbit start.
- tv-bbgm-fleet-engagement · illustrative frame · Same A–D plates as Chance Encounter. Follow this mission’s formation matrix.
- tv-bbgm-planetary-assault · illustrative frame · Planet north. Six 30 × 60 high-orbit cells. Transport strip 15. Contacts in key.
- tv-bbgm-raiders · illustrative frame · Every defender ≥30 from edges, ≥20 between units. Common facing.
- tv-bbgm-the-bait · illustrative frame · Fleeing flagship central. Pursuit ≥60 cm behind. Relief ahead.
- ws-callavell · illustrative frame · Perspective source. Positions approximate. Fastest divisions first.
