# Battlefleet campaigns · 21 December 2026

## New printed path · 21 Dec, after the review

- Campaigns → Gothic War, Third Armageddon War or 13th Black Crusade → sub-sector → command. Legacy Sectors retains previous saved registers. 23 playable charts, both commands; Eidolon held because two grades are unknown. Six blank marks indexed by page, plate and mark; uncertain spellings flagged. No chart inferred from a legacy index.
- Roll to pick homes. A permanent register on each side, with separate 1,500 point raiders where eligible. Full register is not a compulsory deployment. Inspect, change your detachment or auto pick. Commissioned forces are presets rather than an unrestricted initial design editor. AI orders, territorial cuts, special system modifiers, raid and major raid dispatch, discovery before rolling, secret base battles, promotion, withdrawal, spoils, appeals and saving feed into the new route.
- Three Armageddon and seven Crusade missions in order, with ordinary games between. Elimination remains decisive, including before the final chapter. The Gauntlet uses a transport allowance and escort screen; Pelucidar keeps random Ork arrival; Cadia uses historical forces. Not a second independent Remastered rules engine.
- Evidence after fixing Ork selection: 46 command starts and simulated reopens, 176 staged force checks, 22 staged settlements (including all 10 chapters from each side); not 176 played battles. A device-sized play reached Gothic deployment setup and a separate Armageddon play got through Gauntlet force selection. Legacy checks and architecture batch passed before the targeted fix. No production release.
- Still open: natural completion and real device restart, pretrial risk if unfinished ships are enabled, independent player raider careers, full AI progression and special-appeal parity, edge cases in mixed squadrons/daemonship translation and faction abilities, Cadia loaned ships vs ledger, all per-scenario restrictions in real play, unreadable marks and sources. See audit/savi-guesses.md. Not full rules sign-off.

## Earlier review, before the printed path

**No.** The game has a playable sector campaign, not complete rulebook campaigns. This is a code review against the XR Companion ch.15 / Remastered campaign reading, not a new playtest. “Present” means the register or battle path contains the mechanic, not that every interaction passed. No new rulings.

|Rule|What the campaign actually does|
|---|---|
|War and map|Missing. The 24 printed sub-sector maps are reference material only. All starts use the same seven invented systems. The list picker is not a war selector.|
|Starting holdings|Missing roll-off and free starting choice. New wars give the player Anchor and the rival Crown. Other systems start neutral.|
|Permanent fleets|Partial. Player hull IDs, saved roster, damage and detachments exist. The opening uses a battle-sized starter; the campaign does not enforce the full 2,000-point register and separate 1,500-point registers for optional raiders. Rivals and raiders can muster fresh presets.|
|Commander and trials|Rank tables, flagship loss/replacement and leadership records exist. All faction choices, commander restrictions and pre-trial special-order risks not certified.|
|Initiative and orders|Attack ratings, territory advantage, points cuts, XR six-entry tables, 21-renown choice and major raids exist. The orders screen is optional. Not full enforcement or a separate Remastered ruleset.|
|Location and battle|Adjacent targets, uninhabited supply penalty, detachments and subplots exist. Adjacency is for the invented network only. Printed defences, special systems and all deployment allowances not verified.|
|Raiders|Optional opponents rotate; renown, secret bases, discovery, base assaults, spire escape and base loss without elimination have code. Not independent raider careers. Search is offered on assault/purge; no general search-first flow.|
|Territory|Victorious attacker can claim the fought system; player may decline. No normal defender capture. Ork double invasion exception handled separately. Raids don't annex, including major raids.|
|Renown and promotion|Victory, VP, loss, casualties, relative strength/renown, hulks, subplots and rank progression have code. War-specific exceptions not complete.|
|Experience and replacements|Leadership, crew skills, crippling, losses, escort thresholds and replacement tracking exist. Full faction coverage unverified.|
|Repairs and withdrawal|Holdings, renown, repair priority, carry-over damage, returning ships and fresh damage for VP exist. A successful attacking raid can count a non-owned site for repairs, even neutral. XR spoils vs repair wording on neutral sites remains unresolved.|
|Appeals|Plans, thresholds, refits, reinforcements, stations, special aid and pending saves have code. Full appendix effects not certified. Raider spire appeals conflict with the general restriction on special aid.|
|Named wars|No full Gothic War, Armageddon or 13th Black Crusade progression on their charts. No enforced Armageddon or 13th Black Crusade mission order in the sector loop. Individual playable missions are not that sequence.|
|Ending|Last primary system decides the war, by creator ruling instead of a renown deadline. How to combine it with unfinished required missions remains open.|
|Persistence|Simulated reopens tested previously. Real device restart and a natural full campaign playthrough remain unverified.|

Evidence: campaignBook, recallCampaign, prepareForces, muster91, briefing375, drawWarMap, chart, plotStart/plotEnd, offerSpoils, settle91, tour89, aftermath, repairs23, appeals25; orders465, promotion111, sectorAssets267 and sectorOutcome. The old forced-base/raider elimination notes at the end of the campaign reading predate the 21 Dec fixes. Source reading: https://github.com/cpsdonnelly/BFG/blob/d623e59d67491d11c4f258762e6896c100f82fd3/bfgxr/rules/15_campaigns.md

Final ledger pass: starting crews recorded at commissioning, individual/squadron leadership, service count and replacement generation on the printed path. Digital ships treated as trial-complete. Crusade primary Alien Intervention draws Corsair allies only. Automatic roster and AI choices are game defaults, not quoted fleet lists. Prior verification counts above refer to the initial implementation and Gauntlet recheck.

21 Dec · Rival crews train using XR skill tables and retain squadron IDs. Automated same-class regression in audit/rivalCrews.mjs. AI appeals, full progression and other open items above remain.
