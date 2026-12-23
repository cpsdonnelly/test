# Playtest feedback and repair plan — 17 Dec 2026

For Claude and subsequent builders. Source: creator reports and screenshots 11:08–12:21 UTC. Add findings beside IDs; keep unresolved rows even after a new request. Start here, then SAVI-TASKS.md, audit/mistakes196.md, audit/savi-guesses.md, audit/decisions1260.md and design.md. This register covers the current playtest; older rules and tasks remain in those records. Public checkpoint v3889. Build changes after that are **not shipped**. Do not infer release approval, live validation or source approval from a simulation.

## P0 — multiplayer path (fix as one journey)

- M1 Fleet before scenario meant the selected fleet might not fit. An order-settings screen labelled Fleet Battle was not a scenario picker. Require actual scenario and visible cap before any fleet; joiners inherit host rules; quick matches must agree. Build 1270 added 10/4-round Fleet Battle at 1,000. 1271 adds separate 8-round Cruiser Clash at 740. Maps and other scenarios still need coverage.
- M2 Old Standard/Minelayers list and opaque 'no legal saves'. Build combines saved/default, direct faction and list filters, saved-only, hull picker. Not a free-text search. Still only Navy and Chaos across five lists. Review compatibility and explain rejected fleets individually; don't silently drop upgrades or change someone's saved fleet. Compare solo legality vs duel encoding before adding factions.
- M3 Host Public said Join Duel and waiting could send players to solo/bots. v3889 separates host, join and waiting. Regression: host alone must stay in players-only lobby until a human accepts; leave queue returns to multiplayer.
- M4 Private link failed. Room link and party are distinct. v3889 offers room and party invite. OPEN: which hop failed? Verify with real invitations, join, interrupted locked phase, both return, play through result. Never mark live pass from simulated phones.
- M5 Simultaneous should not be default. Build 1268 alternates one group lock per captain and changes first captain each round. Still resolves at phase end; retain simultaneous as option. Ask whether full sequential turns rather than alternate group locks are intended. Solo settings must not change a shared game.
- M6 Fleet rings linger behind lobby and selector after leaving. Build 1269 clears base marks and terrain. Simulated Leave → Confirm passed. Check result exit, map vote cancel, disconnect and re-entry. Distinguish large background ring from the fleet bases.
- M7 Phone parity: tap through setup, fittings, move, special orders, group selection, targeting, aircraft, blast clearance, exit and return. Inspect safe-area clipping in portrait/landscape and camera gestures. Physical device verification remains open.

## P1 — editor and navigation

- E1 Selected Chaos but Fleet opened an unsorted list of every faction. v3889 filters to chosen faction and sorts. Retest saved, defaults, copies and both sides.
- E2 Restart/Surrender in fleet editor was really exit and click/Esc didn't reach main. v3889 Exit and Escape go directly to title. Keep restart for actual battle only.
- E3 Obsolete Duel Maps entry, redundant Solo + Duel labels. v3889 single Create Map and Fleet Library. Custom multiplayer map vote exists for Fleet Battle; avoid implying every solo scenario is supported.
- E4 Empty space instead of visible board; missing scenario, asteroid field and cloud sizing/rotation. v3889 board, scenario and geometry controls. Compare preview, saved reload, both seats, random vote.
- E5 No planet/moon sizing. Build 1263 diameter ±1 cm for new and existing worlds. Retest shared layout and overlap limits.
- E6 Scenario filters cycled blindly. Build 1264 direct type/source/objective/conditions popups. Verify clear/cancel, combined filters and small screen.
- E7 Come to New Heading opened turn one. Build 1266 focus second pivot if legal, first otherwise; both editable. Dial test passed.
- E8 Title showed old Mercury again. Compared public vs build; revised title shipped v3889. Preserve approved title art and avoid reverting when updating menu.

## P1 — Academy

- A6 Incorrect phase order. Build 1264 resolve torpedoes before scripted enemy movement, no target teleport. Played through.
- A7 Appeared to allow two orders on one ship. Build 1265 single Lock On check, then end lesson. Played through.
- A9 Even Lunar/Murder duel too long and hard. Build 1267 lone Iconoclast, two turns, 10 cm straight sets up port shot. Opening move played; forced destruction scored 25. Check first-timer success, retry and score explanation.

## Review and verification plan

Batch checks together after substantive edits. Record game version, route, device, expected/actual, and whether hand play, simulation or live. Priority: M1–M7 → editor/Academy → broader parity. Claude: challenge four-cruiser online subset, damage scoring, short format, mismatched resume and fleet restrictions. Cross-check against scenario text, not only game code. Keep all historical review flags, live device/damage/replay/trophy checks and 2,953 frozen pilot labels. No training/adoption. No automatic republish.
## Naming · 12:22 UTC — use Battlefleet alone on title and game name.

12:24 follow-up before edits · M1/M2/M7: saved charts can carry the wrong scenario; automatic filtering conceals reasons for skipped saves. Eight rows at full padding can collide in landscape; locking and formation buttons have different safe margins. M4/M6: check host departure during map vote and stale peer state. Keep pilot labels and existing queue.
1273 · Build only. Two simulated portrait phones reached paired Cruiser Clash after map menu → random, Chaos → 13th Crusade. M1: maps scoped to chosen format incl Clash. M2: Excluded shows reasons; still five lists, no text search. M4: require matching round format and scenario on resume. M7: list labels wrap and clear phone rail. Real link/reconnect and full landscape hand play still outstanding. Keep remaining rows.
12:38 · M2/4/7 continuation: need name and ship search alongside filters, private path clarity, landscape play and exit. Keep other rows and prior queue.
1274 simulated wide phone pair: party candidate visible (no link sent), public Clash MU search two results, lock then Leave Confirm cleared bases. Landscape orders obscured near ships, moving to edges. Second device reported 50ms frame at game.js:12015. Combined1273 passed incl 2953 labels.
Landscape adjustment: formations left and courses right, centered air controls separate from lock and reroll. No real invite acceptance verified. Still track broader faction and campaign work.
12:40 · M7 follow-up. Landscape Fleet Battle also gave slow frame (62ms, game.js:4075), in addition to the earlier 50ms. Inspect repeated setup work and test through final score. Keep M1–M7 and earlier queue.
1275 Two simulated landscape players reached result 166–148 (4-round Fleet Battle, Armageddon). 75ms startup frame still seen on second; defer remaining solo sheet widgets too. Real-device performance remains open.
M6 result exit repro: both simulated phones finished but no lobby 0.22s after Save replay / exit. 71ms frame reported at game.js:5053. Investigate separately from mid-duel leave.
1275 · Post-fix wide phone pair finished 114–98. Exit → lobby clear, Replay → Battle Archive 29 moments. Defeat showed host-first scores so changed to labelled viewer-first at capture. No general physical performance conclusion.
12:43 · Cruiser Clash screenshot live 3889: AI 540 Carnage + 140 planetary defences vs 540 Lunar. No defence stations wanted.
13:00 · Extend 1276: normal planets must not generate free AI defences in other battles either. Preserve explicit scenario support. Optional board mix-up ranked last per shared note. Check phone deployment actions.
13:02 · Continue multiplayer scenario and roster coverage. Keep private invite, reconnect and phone frame checks separate from simulation.
1278 · Simulated Domination 6:6, single cruiser 2:0, 210 offline paired restores. Added homogeneous Clash fleets at actual price and cached saved-roster eligibility; clone on edit. Only two factions. No active players for a real interruption/invite check. Do not count simulated passes as physical.
1279 · Next gap: duel roster coverage. Add Marine and Mechanicus five-group 1000 pt choices with own commands, validation and touch filters. Keep Clash restrictions.
1280 · Follow-up to 1279: check Marine Thunderhawk interceptions and raids and both new lists in battle.
1281 · Startup pause still seen in simulated second phone (79ms, game:5051). Separate from physical checks.
1282 · Fleet selector still partial. Make faction and fleet list explicit before roster, no implicit first faction; show scenario compatibility.
1283 · Owner: show all factions like solo, menu > Imperial Navy > fleet1. Skip compulsory intervening list filter. Distinguish unsupported lists.
1284 · Fix remaining unavailable multiplayer factions; keep direct faction → fleet flow.
1284 · Starter selection built. Both simulated phones reached Orks vs Tyranids turn one, 1,000 each. Fixed list filter layout to clear Back.
1285 · Remaining restriction: new starters fixed. Add legal, synced fleet changes before joining.
1286 · Five remaining fixed starters: Banisher, Harvest, Dynasty, Craftworld, Vanguard.
1287 · New variants need readable differences and reusable saves, not just a number.
1289 · Owner: Gothic starter is Task Force Agripinaa (not battlefleet scale), replace Wrath of Mars with Navy name, integrate all 19 as defaults, same fleet names across multiplayer.
1295 · Simulated phone after rename returned underlying editor controls among visible library labels. Isolate library controls from editor.
1295 · Explicitly hide editor tray children and save button when entering library; previous test listed child labels, not proof of visible overlap.
1306 · Owner wants Copy enemy fleet at game end. Existing duel action saved unnamed records without an autosave identity; solo needs the starting roster.
1308 · Owner: explain how to fire the Lunar’s lances and batteries separately in the tutorial.
1309 · Creator: tutorial fired separately without teaching how to enable that in game. Lesson 5 still forced picker even after adding text.
1310 · Owner: split battery/lance strength only between distinct targets, allocate all before shooting, failed leadership means no split.

2026-12-17 21:19 UTC · “you have been stuck on task 3 for over 2 days” — pacing report. Consecutive source passes through #40; not a claim all earlier scenarios are certified.
2026-12-17 21:21 UTC · creator report: “you have been making tests over and over and making no progress and then testing the same thing over again and making even less progress you are starting to annoy me”
2026-12-17 21:26 UTC · creator: “where are ai tuning task and training learned evaluation task I dont see them on task list” · Both missing in the priority summary, retained in C and E.
2026-12-17 21:28 UTC · “AI tasks are not the same as scenario task they are not 3a and 3b”

19 Dec · 80102: incorrect two-fleet simulation in Sharp sample (observed offline; not a public match or creator complaint). Solo sheet played as generic battle; exclude before retuning, preserve historic labels, task order and running job.

19 Dec · Creator report, Hard search: rapid board-state flicker, possibly hypothetical positions displayed. Cause unverified. Preserve pilot labels and task order.

19 Dec 2026 · Creator report: “no quit button in middle of watching replay”. Public/device visibility unverified. Check playback exits, preserve recordings. Task order and pilot labels retained.

19 Dec · Creator report: “when watching replay not all sound effects play”. Specific sounds and recording age unknown. Dev investigation, no live verdict. Pilot labels and task order retained.
20 Dec · Creator reports Imperial battlecruisers except Mercury have the old midsection, bridge and thrusters. Review dev, no live signoff; retain pilot labels and queue.
2026-12-20 · Gallery (creator report): repeated hull IDs and numbers clutter names. Show Armageddon (Nova), not internal keys.
2026-12-20 Imperial cruiser appearance report: match battlecruisers without dorsal armament; Lunar vs Armageddon.
2026-12-20 Grand cruisers look flat and squashed. Replace Avenger first (creator).
20 Dec · Avenger bridge too tall (creator). Shorten only the tower on both variants.
20 Dec · Avenger gun boxes overhang above and below hull (creator). Deepen battery hull on both variants, retain low bridge.
20 Dec · Creator sees gap between Avenger drive and midsection, wants bridge slightly lower again.
20 Dec · Creator: grand cruiser lances too big; match Lunar.
20 Dec · Imperial escorts look squashed; creator wants hull proportions excluding bridge.
20 Dec · Creator identified redundant dorsal step on Imperial grand cruisers.
20 Dec · Creator wants the retro wings attached near the rear thrusters, not immediately behind the guns.
20 Dec · Creator found the black and white retro wing stripes overdone. Match the surrounding hull.
20 Dec · Armageddon screenshot image-u7y4oll7u: side wing crosses slanted rectangles. Check all related mounts.
20 Dec · Avenger screenshot shows the grand cruiser mount still covering lower panel ends.
20 Dec · Avenger screenshot: four underside cones per side clip through hull.
20 Dec · Creator dislikes low retro mounts, wants slanted rectangles removed and mounts on drive centreline across 21 variants.
20 Dec · Imperial escorts have blue drive lights instead of capital ship orange, creator in gallery on Cobra.
20 Dec · Escort weapons unlike capitals. Firestorm lance glows blue, should hang beneath prow like Nova.
20 Dec · Escort dorsal guns too lance-like; use earlier battlecruiser cannon treatment, add church bridges. Firestorm reference.
20 Dec · Sword reads as Firestorm with only the gun fit changed. Distinguish silhouette, no weapon changes.
20 Dec · Sword: creator reports low bridge obstructed by dorsal cannons.
20 Dec · Sword bridge lift looks silly; remove only the lower central chapel, not raise the assembly.
20 Dec · Sword: replace the separated side sections with one central bridge.
20 Dec · Sword: joined bridge too long, broad roof reads as pyramid rather than church spire.
20 Dec · Sword: spike too tall, bridge too small. Keep central bridge, add details around the sides and back.
20 Dec · Sword: steps obstruct side windows. Shorten windows only.
20 Dec · Sword: round spire on square bridge looks wrong. Add pointed side and aft roofs while preserving window clearance.
20 Dec · Sword and Firestorm: creator sees odd orange lines on prows. Inspect forward trim.
20 Dec · All torpedo ships: creator flags launcher-like turrets, references dark holes inset in prow armour.

20 Dec · Missing retrothruster wings on escorts; use capital style, clear side ribs.

20 Dec · Orange retro rings implied simultaneous thrust. Black out forward nozzles, preserve main drive glow.

20 Dec · Imperial battleships: creator wants church bridges with unobstructed vision over lances.
20 Dec · Creator disliked gap behind rear dorsal mount. Extend the deck and trim into the bridge rather than moving the weapon.
20 Dec · Uneven seven-engine layout left empty space. Creator wants a hexagonal cluster.

20 Dec · The X left empty space above and below. Spread rows without stretching bells.
20 Dec · Observed in creator Apocalypse screenshot: orange aft deck, apparent intrusion at bridge windows. Unresolved at report; all battleship fits share this assembly. Pilot labels and existing priority order retained.
20 Dec · Creator reports orange poking through cruiser and battlecruiser bridges, Armageddon selected. Unresolved; prior tasks retained.
20 Dec · Creator screenshot Armageddon: still clashing, guns obstruct windows; raise on cruisers too. Unresolved.
20 Dec · Observed Siluria selected. Light cruisers need cruiser look, six stations, 75% length. Open.
20 Dec · Observed Dauntless torpedoes gallery view. Twin boxes too large; request single half-size boxes and smaller hull.
20 Dec · Creator requests Imperial escorts about 25% thinner than cruisers. Check width.
20 Dec · Observed correction: light cruisers, NOT escorts, 25% narrower than cruisers. Supersedes preceding request; no escort change.
20 Dec · Observed creator report: oversized light cruiser bridges after narrowing. All 12 variants; proportions open.
20 Dec · Observed creator report: light cruiser dorsal cannons look weird. Exact issue unspecified.
20 Dec · Observed Endurance screenshot: empty raised dorsal step not wanted on light cruisers.
20 Dec · Observed creator screenshot Endurance: splayed pointed supports below bridge, exact objection unspecified.
20 Dec · Observed: creator requested undo of 20cm light cruiser engine reduction. Reason unspecified.
20 Dec · Observed creator crop of rejected resize: slanted bridge platform and displaced rear support on Defiant. Undo requested, not a new resize. Pilot/search order unchanged.
2026-12-20 · Observed creator undo of recessed 20cm light cruiser engines. No specific reason given; no alternative requested. Pilot labels and search order unchanged.
20 Dec · Observed creator screenshot and clarification: sideways engine overhang on 20cm fits, not aft extension. No recess.
2026-12-20 06:02 · Observed: creator’s angled Defiant stern screenshot after inboard engine change. “good job, but this doesnt look quite right.” Asked for interpretation only. Round plates at the engine roots appear to overhang; intended concern unconfirmed, no model change. Pilot labels and search priorities retained.
2026-12-20 06:02 · Creator follow-up on Defiant stern: “ok you fixed it”. Resolved as displayed, no further model edits. Specific cause not confirmed.
20 Dec 06:12 · Observed report on the five sensor battleships: “the sensor equipment classes with the eagle” read as a clash with the eagle. Check the actual join. No other requests changed; retain pilot labels and search order.

- 2026-12-20 06:12 UTC · Observed by creator after sensor/eagle changes: “The cannons mounted on the top of the prow also clash”. Exact contact and final clearance verdict open. Art only; prior tasks and pilot labels retained.

- 2026-12-20 06:17 UTC · Observed creator art direction: replace Emperor upper-only launch row with double middle/aft launch decks and double forward cannons. Visual verdict open. Pilot labels and prior task order retained.

- 2026-12-20 06:18 UTC · Observed creator art direction: Oberon both rows aft bays, middle lances, forward cannons. Visual verdict open. Pilot labels and prior order retained.

2026-12-20 06:36 UTC · Creator observed (dev, Emissary ion in gallery): “You've over detailed the tau ships. simplify them”. Whole Tau art batch; desired degree open. No live verdict. Prior tasks incl. pilot labels retained.

2026-12-20 07:06 UTC · Creator compared Imperial Grand Cruiser Avenger (1000026973-u7lp7fv0q) against Mars (1000026975-u5l9a5sko). Observed from source and current geometry: the grand cruisers used a tall plough too. Replace just the six grand cruiser bows; retain the Mars pattern on Mars. Dev art only; no live verdict. Pilot labels/search and prior tasks retained.

2026-12-20 07:16 UTC · Creator spotted missing downward wings on Imperial cruisers and battlecruisers, pointing back to their Mars drawing 1000026975-u5l9a5sko. Existing side retrothrusters sit level, with no swept blade under the bridge. Add separate ventral geometry; preserve that drive alignment. Dev art only; pilot labels/search retained.
2026-12-20 08:01 UTC · Creator observed: “The cairn class is wrong you made it look like a pan when really it is a crescent shape”. Prior tombFinal render vs photo. Silhouette correction ahead of verdict. Pilot labels/search retained.
2026-12-20 · Creator gallery report: paired ventral wings on Cardinal/Mars instead of one; most Imperial ships missing wing. Armageddon screenshot. Fleet pass pending, pilot labels retained.
Creator correction: missing wings concern grand cruisers and battleships; escort addition reversed.

2026-12-20 · Creator observed Iconoclast dorsal wing oversized and doubled port/starboard; prefers centred. Art only, verdict open, no simulation or release. Pilot labels and search retained.

2026-12-20 · Hellfire — creator observed a placeholder model in Ship Models. Open art item, record only; no replacement, simulation or publication.

2026-12-20 · Creator confirmed Nicassar Caravan placeholder while viewing caravan497 in Ship Models. Open art item alongside Hellfire, record only. No model changes or publication.

2026-12-20 · Creator confirmed Orbital Port (orbitalPort) is a placeholder. Open art item alongside Hellfire and Nicassar Caravan. Record only.

2026-12-20 · Creator confirmed Rogue Trader Escort (rtescort) is a placeholder. Open art item alongside Hellfire, Nicassar Caravan and Orbital Port. Record only.

2026-12-20 · Creator confirmed Flame of Asuryan (flame4) is a placeholder. Open art item alongside Hellfire, Nicassar Caravan, Orbital Port and Rogue Trader Escort. Record only.

2026-12-20 · Creator confirmed Shadow Point (ulthwe4) is a placeholder. Open art item alongside Flame of Asuryan. Record only.

2026-12-20 · Creator confirmed Wild Serpent (wild4) is a placeholder. Open art item alongside Shadow Point and Flame of Asuryan. Record only.

2026-12-20 · Creator confirmed Eldar Transport (sunCargo253) is a placeholder. Open art item alongside Wild Serpent, Shadow Point and Flame of Asuryan. Record only.

2026-12-20 · Creator confirmed Sword of Eldanesh (eldanesh4) is a placeholder. Open art item, record only.

2026-12-20 · Creator confirmed Corsair Trap (veil5) is a placeholder. Open art item, record only.

2026-12-20 · Creator confirmed Hammer Battlekroozer (hammer74) is a placeholder. Open art item, record only.

2026-12-20 · Creator confirmed Gorbag’s Revenge (gorbag) is a placeholder. Open art item, record only.

2026-12-20 · Creator confirmed Kroolboy (kroolboy) is a placeholder alongside Gorbag’s Revenge. Open art item, record only.

2026-12-20 · Creator confirmed Ork Kroozer (orkkroozer) is a placeholder. Open art item, record only.

2026-12-20 · Creator confirmed Ork Escort (orkescort) is a placeholder. Open art item, record only.

2026-12-20 · Creator confirmed Zzapp Onslaught (zzons) is a placeholder. Refitting variant only, record only.

2026-12-20 · Creator confirmed Pylon (pylon) is a placeholder. Open art item, record only.

2026-12-20 · Creator confirmed Necron Raider (necraider) is a placeholder. Open art item alongside Pylon, record only.

2026-12-20 · Creator confirmed Reaper Grand (reaper) is a placeholder. Open art item, record only.

2026-12-20 · Creator confirmed Scythe Alternate (necscythe) is a placeholder. Alternate only, record only.

2026-12-20 · Creator observed standard Shroud is over-detailed in Ship Models. Art simplification feedback, not a placeholder report. Refits not assessed. No change or release.
2026-12-20 · Creator confirms ALL Shroud variants over-detailed. Supersedes standard-only scope.

2026-12-20 · Creator confirmed Mortalis Dying Sun (dying5) is a placeholder. Record only.
2026-12-20 · Creator confirmed Tomb Complex (tomb1160) is a placeholder. Record only.

2026-12-20 · Creator confirmed Mortalis Falling Moon (moon5) is a placeholder. Record only.

2026-12-20 · Creator confirmed Mortalis Iron Thorne (iron5) is a placeholder. Record only.

2026-12-20 · Creator confirmed Mortalis Obsidian Rose (rose5) is a placeholder. Record only.

2026-12-20 · Creator confirmed Apocalypse Battle Barge (vb480) is a placeholder. Record only, separate from the Imperial Apocalypse battleship.

2026-12-20 · Creator confirmed Desecrator Battle Barge (vd480) is a placeholder. Record only, separate from the Desecrator battleship.

2026-12-20 · Creator confirmed Emperor Battle Barge (va480) is a placeholder. Record only, separate from the Emperor battleship.

2026-12-20 · Creator confirmed Oberon Battle Barge (vc480) is a placeholder. Record only, separate from the Oberon battleship.

2026-12-20 · Creator confirmed Relictor Battle Barge (vf480) is a placeholder. Record only, separate from the Relictor battleship.

2026-12-20 · Creator confirmed Retribution Battle Barge (ve480) is a placeholder. Record only, separate from the Retribution battleship.

2026-12-20 · Creator confirmed Space Marine Escort (smescort) is a placeholder. Record only.

2026-12-20 · Creator confirmed Black Ship (blackship) is a placeholder. Record only.
2026-12-20 · Creator prefers Omnissiah’s Victory lances aligned in one column.
2026-12-20 · Omnissiah’s Victory: creator flagged lances off-centre within individual boxes.
2026-12-20 · Creator correction: the boxes set the spacing. Move the lances, never the boxes.
2026-12-20 · Creator requests same centred ventral wing correction for AdMech ships.
2026-12-20 · Creator reports Fra’al is a placeholder. Record only. Gallery showed etherPrize at message time.
2026-12-20 · Creator confirmed Archis Noca Trade Galleon (archisNoca) is a placeholder. Record only.
2026-12-20 · Creator confirmed Callisto (colonyHull) is a placeholder. Record only.
2026-12-20 · Creator confirmed Fortress Monastery (cloister304) is a placeholder. Record only.
2026-12-20 · Creator confirmed Ganymede (colonyHull) is a placeholder. Record separately from Callisto. No model change.
2026-12-20 · Creator confirmed Goliath Forge Tender (forgeTender) is a placeholder. Record only.
2026-12-20 · Creator confirmed Imperial Supply Depot (supplyDepot) is a placeholder. Record only.
2026-12-20 · Creator confirmed Infested Space Station (nest494) is a placeholder. Record only.
2026-12-20 · Creator confirmed Relentless (relentless) is a placeholder. Record only.
2026-12-20 · Creator confirmed Surface Battery (surfaceGun) is a placeholder. Record only.
2026-12-20 · Creator confirmed Armed Cargo Vessel (tradeCargo) is a placeholder. Record only.
2026-12-20 · Creator confirmed Tau Barracuda (tauToken) is a placeholder. Record only.
2026-12-20 · Creator confirmed Brigantine (tradeBrigantine) is a placeholder. Record only.
2026-12-20 · Creator confirmed Courier Transport (courier487) is a placeholder. Record only.
2026-12-20 · Creator confirmed Defence Monitor (dmon) is a placeholder. Record only.
2026-12-20 · Creator confirmed Garit Shuttle (tauToken) is a placeholder. Record separately from Barracuda.
2026-12-20 · Creator confirmed Ly’tan Shuttle (tauToken) is a placeholder. Record separately from Garit Shuttle.
2026-12-20 · Creator confirmed Mercury Scout Battery (colonyHull) is a placeholder. Record only.
2026-12-20 · Creator confirmed Mercury Scout Lance (colonyHull) is a placeholder. Record separately from Mercury Scout Battery.
2026-12-20 · Creator confirmed Mercury Scout Torps (colonyHull) is a placeholder. Record separately from Mercury Scout Battery and Lance.
2026-12-20 · Creator confirmed Missile Silo (msilo) is a placeholder. Record only.
2026-12-20 · Creator confirmed Pinnace (tradePinnace) is a placeholder. Record only.
2026-12-20 · Creator confirmed Q-ship is a placeholder. Record only. Gallery error observed at the same time: warrant2535.js:9 TypeError not iterable; cause and connection to Q-ship unverified.
2026-12-20 · Creator confirmed Relic Vault (relicVault) is a placeholder. Record only.
2026-12-20 · Creator confirmed all three Terran Escort variants are placeholders (not a fourth generic entry):
- Terran Escort — Lance
- Terran Escort — Batteries
- Terran Escort — Torps
2026-12-20 · Creator confirmed Infested Dock (yards) is a placeholder. Separate from Infested Space Station.
2026-12-20 · Creator confirmed ALL Tyranid ships are placeholders, covering every class and variant. Record only.
2026-12-20 · Creator: Imperial light cruisers do not have the small ventral wing.
2026-12-20 · Creator: venerable strike cruisers are Imperial grand cruisers and should closely resemble them.
2026-12-20 · Venerable Strike Cruiser [Grand]: prior flat-sided replacement prow diverged from the Imperial grand cruiser silhouette. Restored the original taper and central wing in the new fits.
2026-12-20 · Creator: Space Marines may take Chaos grand cruisers as venerable strike cruisers too.

2026-12-20 · Creator: Space Marines may use Imperial or Chaos battleships as battle barges. Named barges should reflect their parent models. Screenshot: Desecrator on generic Marine hull. Art only; retain pilot labels and search.
2026-12-20 09:05 · Creator reports old missile turret look instead of torp tubes on Desecrator battleship and battle barge. Art only. Pilot labels/search retained.
09:05 · Same creator correction on both Relictors.
09:06 · Creator flags Desecrator, Desolator and Despoiler Torps missile turret look; apply consistent recessed prows.
09:07 · Creator flags Scion of Prospero missile turret appearance too.
09:07 · Same old launcher issue on Wage of Sin.
09:07 · Slaverer also flagged for recessed torpedo tubes.
09:10 · Creator flags missile turret look: Executor Torps, Nephilim Torps, Repulsive, Retaliator, Schismatic, Infidel.
2026-12-20 09:18 · Creator confirms converted Marine barges fixed. Supersedes placeholder status of Emperor, Apocalypse, Oberon, Retribution (Imperial), Desecrator and Relictor (Chaos) Battle Barges only. Use as precedents for queued all-model review, not as remaining placeholders.
09:30 · Creator asks to address AI turn stutters, desktop recorded up to 224ms.

21 Dec 2026 · Campaign continuity (task 9, current focus). Creator: “you need to work on making the campaigns work”. No specific faction or failure point reported. Source inspection: no direct saved-war entry at title, results offer Fight Again rather than the sector, and an earlier failing write can fill the same report field used to guard against repeated settlement. Existing offline probes manually trimmed forces for territory deductions. Plan: direct register, recover appeals and forces, cap-aware return to muster, isolate write errors, check handoff and reload. Staged tests are not hardware session evidence. Keep pilot labels, search and remaining queue.

21 Dec 2026 · Task 9 · “check all campaign maps work check campaign maps from the rulebooks do not make stuff up”. Source inspection, not a player incident: one authored seven-system sandbox under every register, also the non-title chart. Old restart results covered it, not printed campaigns. Compare all three Remastered plates with XR campaign text. No invented fills, no approval by simulation. Existing tasks including pilot labels and paused search retained.
21 Dec · Task 9 continuation. Existing sandbox sector only. Observed Ork major raid through deployment at Anchor. Simulated attacker-site decisions, saved claim/decline, base loss and rotations logged in PROGRESS. No approval of the legacy map, no change to historical map source uncertainty.

21 Dec · Task 9 “fix it” (after the rules status). Missing named wars, opening roll, full registers and ordered chapters. Printed route now separate from legacy. First consolidated batch caught both Gauntlet assignments failing at detachment; filtered ineligible groups before search and played through to convoy setup. See audit/warBooks.mjs, audit/campaignStatus.md and audit/savi-guesses.md. A ledger test is not a played campaign. No publication. Pilot labels, policy tests/search, multiplayer and other tasks remain in place.

22 Dec · Owner flagged missing settling and other variable behaviours in Sharp reports. 480k read-only diagnostic logged. Carry all categories, movement interpretation and measurement date alongside wins. Pilot labels and search retained.

22 Dec · Creator flagged ambiguous Macharia’s End side. Report summary omitted attacker although #28 included it. Labelled every heading and summary; checked against simulated results. No policy change.

22 Dec · Creator: existing checks did not explain why Tuned fails per scenario. Separate loss hypotheses from follow-up checks, compare matched controls. No replay evidence.

22 Dec · Task 8. Owner wanted deeper architectural analysis and three competing mechanisms, experiments, code audits and recording design per losing Tuned side. Replaced checklist-level interpretation with paired diagnostic replays and per-role falsifiable alternatives. Offline only. No gameplay verdict or approval.
22 Dec · Report: no visible custom map load or campaigns inside solo or multiplayer; fewer scenarios public. Confirmed editor routes obscure map selection, title-only campaign desk, no linked PvP war, public fan draft gate. Add direct routes; retain verification and release holds.
22 Dec · Dev campaign setup: creator disliked scrolling combinations. Replaced flat list with own faction, enemy and optional raiders; separate resume.
22 Dec · Creator reports missed campaign deployment. XR14 special openings use scripted coordinates even for player fleets. Restore eligible human placement; keep off-table arrivals.
22 Dec · Creator concern (reported): Imperial support on Eldar breaks immersion. Review open scenarios, forced assignments, AI and no-fit fallbacks as part of high priority scenario verification. See audit/openAssets90.md.

22 Dec · Creator feedback: name missions in full in plain language, not codes. Implement printed rules without asking for reconfirmation. Pilot labels remain queued.
22 Dec · Repeated explicitly for future conversations: “stop using code and expecting me to understand it why do you think I would understand c2? Make note of my last two messages I don't want to repeat myself later.” Say Brace for Impact, for example, and explain what happens in play. Implement printed rules without asking the creator to restate them.

22 Dec · Creator: “the home screen is not the main problem, lots of text pop ups during battle.” Reported, not observed on device. Prioritize battle text, not title navigation.

22 Dec · Scenario picker: creator screenshot shows redundant description beneath Watch controls. Keep in Info, not on picker.

22 Dec · Observed: Pirate Hulks “1 → 4” omitted the denominator in chat; 5 fresh pairs in that snapshot, not the target 20. Report wins as fractions for both arms, identify fresh vs combined and interim vs final. No game change.

22 Dec · “the comparisons should have both datasets show out of 20” — show both no-search and search wins against 20 scheduled per side, with pending each separate, never infer losses from unfinished games. See audit/searchOutOf20.md.

22 Dec correction · Pirate Hulks was 1/11 vs 7/11 at the previous snapshot, not 1/20 vs 7/20. Supersedes earlier interim format: only use completed verified denominators; 20 vs 20 only when complete.

22 Dec · Creator clarified: collect 20 real matched pairs per side, not a display change. Do not present unfinished comparisons as out of 20. Keep search running and replace invalid pairs.

23 Dec 08:30–33 UTC · Creator observed: Exterminatus patrols arrive at the middle without a placement choice. The code delegated human arrivals to the AI (not literally a fixed coordinate in every case). XR14 specifies the edge, not the middle. Creator screenshot: “Patrol 1 · Lord Daros · arrives later” with only Select/Next; no class or armament. Expose fitted details before commitment and restore human edge placement on comparable paths. Also asked about campaign roster generation and building their own. Build-room work only; not published. Keep pilot labels separate.

23 Dec 09:22 UTC · Creator screenshot: Grimskull’s Revenge LOCK ON result still covering the table. Log only. Creator also reports disappearing subplots, movement taps on opponents ordering own ship, missing Nova sector and missing short brackets under longer systems (Mars 45/60). Plan: retain actual orders and dice in log, add live assigned plots to INFO, inspect without changing planned moves, render fitted ranges including Nova minimum. Preserve pilot labels and prior queue.

23 Dec · Title and jacket still show superseded ship art. Render the current Mercury and companion hulls directly. Fleet Library screenshot (13th Black Crusade, Gothic Save New) has no blank start. Offer an empty fleet of the selected list before choosing any default, retaining copy and save paths.

23 Dec 09:37 UTC · Screenshot, The Despoiler’s Host: two competing editor actions despite prior parity request. Creator calls the first-edit note superfluous. Retire the separate editor entry, keep old saves usable and leave actual match checks in place.

23 Dec 09:38 UTC · Creator screenshot: Legal limits lists caps but no point control. Add an adjustable target for the editor, including blank starts.

23 Dec 09:41 UTC · Screenshot: redundant Single Player choice duplicates Campaigns on title. Creator requests Skirmish directly to scenarios. Preserve access to saved custom maps.

23 Dec 09:43 UTC · Creator screenshot: Load Custom Map belongs on The Battlefield after scenario selection, not in a pre-scenario menu. Move the shortcut; preserve selected scenario and mustered fleets.

23 Dec 09:45 UTC · Creator still sees an outdated ship on title and suspects back-to-back reports were left half done. Compare old and dev title, check game versus jacket art and audit the sequence including fleet creation, one editor, point limits, Skirmish and maps. Keep pilot labels queued.

23 Dec 10:00 UTC · Creator reports Change Fleet and Name & Save → Cancel strand the player without a blank fleet option, plus Exit to title but no Back. Restore blank creation in the change flow, cancel to the current roster and Back to Editor without dropping saves.

23 Dec 10:09 UTC · Creator screenshot: Hammer of Terra at 10.0 cm ahead with no turn controls. Reproduced in dev before edits: tapping 8 cm clamped a Mars to 10 but locked heading; exact 10 cm offered ±45°. Test projected stops on touch and desktop, Dauntless's separate minimum and pivot, Retros in place and Come to New Heading at 10+10. Cause for their exact tap unknown.

23 Dec 10:15 UTC · Creator reports torpedo heading and camera move together under a finger. Add optional camera lock; verify aiming and unlocking separately.

23 Dec 10:17 UTC · Touch taps during torpedo adjustment may be mistaken for launch orders. Add an independent button-only launch option with unlocked chart pan, keep deliberate direct taps available. Check retarget, cancel and launch.

23 Dec 10:22 UTC · Creator screenshot shows the single-row ship on the Spawn game page, in the wide preview and the small Single Player thumbnail. Title itself shows the two-row Victory with Skirmish; online.js unchanged since v6217. Check page media independently of the game.

23 Dec 10:25 UTC · Phone screenshot shows clipped random board setup rolls in The Battlefield, with no solo fast-forward. Route setup rolls to Battle Log only and expose speed without requiring Watch.

23 Dec 10:49 UTC · Desktop Tyrant refit: creator could upgrade on phone but not computer. Live v6228 at muster, Chaos attacker 500 / defender 1000. Repeated faction lookup errors in the refit heading. Check the same fleet with and without an explicit list, both input layouts and keyboard access.

23 Dec 10:52 UTC · Creator screenshots show duplicate “Muster the fleets” and attacker/defender limits across the desktop editor. Remove that message, retain the points in the roster.

23 Dec 10:52 UTC · Not limited to Tyrant: creator reports Mars and any other ship too. Check fleet-wide gear and the list fallback. Creator is on v6228; changes only in dev.

23 Dec 10:55 UTC · v6228 screenshot: lesson 6 Torpedoes offers List / Reset but no direct return to title. Check all tutorial screens and keep List and Step Back distinct.

23 Dec 11:01 UTC · v6228 creator report: enemy ships can be inspected but friendly ones cannot. Full vs compact differences unclear. Verify on both sides; preserve selection and plots.

23 Dec 11:02 UTC · No tutorial completion marks. Keep stats work and track successful lesson completion, not opening a lesson.

23 Dec 11:14 UTC · v6228 screenshot: last move awaiting confirmation; wants friendly inspection independent of acting. Check dev in that window. Creator rejected Summary stripping data; discuss shorthand first, no Compact change pending agreement.

23 Dec 11:51 UTC · Compact proposal feedback: use Arm 6+/5+, omit redundant Orders 2D6 test, range beside every weapon battery even when lances share its range. Keep actual active order separate from test. Broadside grouping still in discussion.

23 Dec 11:53 UTC · Approved compact shorthand: Arm 6+/5+, Ld and actual orders like Lock On instead of test text, range per weapon. Group only matching sides.

23 Dec 11:55 UTC · Live v6228: Bloodied Hand and Hellfire show ALL AHEAD FULL below the shields. Remove special order text from board labels for visual clarity; preserve it in stats.

23 Dec 12:07 UTC · Replace the opaque T in fleet rows with Torps or a torpedo icon. Prefer Torps for readability; retain the existing ammunition cycle.

23 Dec 12:10 UTC · Observed on v6281: Emperor editor card lists weapons but not the antenna rule. Show ship special rules, preferring verified source wording.

23 Dec · D3 question answered using XR Navy, Chaos, and Core §16; no ordnance balance change.
23 Dec · Dev: editor Stats → Special rules / Armament, after core stats. Sensor cue on the Emperor; special ordnance reference inside. Class notes on identified battle cards only. Source is the XR Companion (MMS for Eldar), not a claim of printed-book transcription or complete rules parity.

23 Dec · Requested direct battle-menu fleet saving; added a named copy shortcut for the displayed side, leaving campaign registers separate.

23 Dec · Creator screenshot: enemy zone missing while placing ships. Check both battle and duel overlays; preserve hidden positions.

23 Dec · Multi-part trophies need clickable progress, starting with Graduate of the Academy.

23 Dec · Patrol War screenshot: two reserve names crowd out the points. Plan: stack choices and wrap names.

23 Dec · Patrol War: replace unclear Contact distance list with continuous board placement along the rolled edge.

23 Dec · Apply Patrol War’s edge picker to remaining eligible arrivals; preserve scenario restrictions.

23 Dec · Live screenshot: Bloodied Hand intercepts a legal move click. Discuss input priority first; no control change pending agreement.

23 Dec · Scroll must zoom, not steer. Preserve independent bearing keys and check for drift after zoom.

23 Dec · First Battle tick after failure reported; require victory and choose side.

23 Dec · Live brace prompt gives dice without identifying incoming weapon. Show both.

23 Dec · Live Saint Drusus preview overstates range across blasts.

23 Dec · Live screenshot: static warp ring and ships jumping to deployment.

23 Dec · Per-hull rifts: stagger the openings, one thunderclap on breakthrough instead of an explosion on close. Duel reveal also uses per-ship rings after both captains deploy. No change to turn clocks. Dev.

23 Dec · Eldar (including Dark Eldar), Necrons and Tyranids: thunder only, no deployment rift. Solo and duel. Unique FTL visuals deferred by request. Dev.

23 Dec · Requested catalogue stats before purchase, screenshot of battle setup.

23 Dec · Catalogue test passed: full desktop roster unchanged after Emperor → Retribution → Catalogue. Phone empty fleet preview then explicit Add ship passed. Unpublished.

23 Dec · Catalogue View lacked vertical camera movement. Added ▲/▼ tap or hold, W/S and arrow keys, Reset and wider initial framing. Dev.

23 Dec · Ship model viewer: renamed Catalogue to Back, including already-open views. Dev.

23 Dec · Imperial twin broadside battery caps: 1,360 black centres across 36 distinct models, 37 hull references. Dev.

23 Dec · Three brass rings per broadside lance on 26 Imperial hull variants. Victory View now picks the actual fitted model in Bakka and Banisher. 373 list entries checked for model references, not individual clicks. Dev.

23 Dec · Dorsal twin cannon middle bands removed on Siluria family. Extended broadside lance tips; verified Mechanicus Gothic rings and Victory View via Bakka. Dev.

23 Dec · Weapon sweep: checked 275 model references for shared muzzle patterns, inspected patrol escort and Relentless geometry. Added 128 bore centres to three Venerable studies (gallery only), 32 to Relentless. Checked Victory, Gothic and Siluria viewer in staged Bakka. No claim of individual manual inspection for every model. Five parallel scenario reviews kept behind existing release gate pending rulings; no training approval.

23 Dec 2026 · Broadside proportions (creator screenshot): long lances, short twin guns. Dev art pass: seat ringed lances deeper, extend twin barrels and dark centres together. No changes to stats or dorsal weapons.

23 Dec · Lunar top view: previous partial reduction still leaves protruding jackets. Creator wants bare shafts with all three rings and tips level with cannon mouths.

23 Dec · Lunar raised lance plates hid the shaft even with aligned tips. Recess Lunar-pattern mount faces to cannon level; retain three rings and aligned muzzles. Dev.

2026-12-23 · Creator approved recessed housings; equal muzzle reach superseded. Broadside lances +50% from mount face to tip. Keep cannons, housings and dorsal guns unchanged. Dev only.

2026-12-23 · Creator changed broadside lance art from one to two per housing. Keep mount count, longer barrels and three rings per shaft. Visual only; no additional attack dice. Dev.
2026-12-23 · Lunar close-up: keel wing over detailed. Strip the relief, studs, probes and end caps, preserve sweep and height.

2026-12-23 · Creator correction to plain keel: retain one forward-facing black retrothruster at the tip, no probes or shield relief. Dev art only.

2026-12-23 · Creator chose four openings per hangar instead of extra detailing. Dev: 2×2 dividers on 168 bays across 18 Imperial-pattern variants, including refits. Cosmetic only; launch capacity unchanged.

2026-12-23 · Creator spotted inconsistent hangar tops after subdivision. Matched the gold header on each of four openings, 18 variants in dev.

23 Dec · FOR CLAUDE — creator reports blocked weapons on Planet Killer. Please independently review non-Imperial models and refits for barrels firing into other mounts or hull, and blocked torpedo tubes. Check at model scale, including rim clearance, not just game arcs. See audit/sightlines23.md for Savi's checks. No publishing without fresh creator approval.

23 Dec · Planet Killer: rear four dorsal turrets obstructed and top centre torpedo exit crosses a brace. Savi checked models; no geometry edits requested in this check. Review proposals in audit/sightlines23.md.
23 Dec · Use actual renders of the updated models in existing artwork, not new generated images. No publication without approval.
