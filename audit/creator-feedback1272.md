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
