# Campaign evidence 249 · build only · 15 Dec 2026

Status supplement to nontraining233 #29–31 and status237, not replacements. No publication, tuning, search, account writes or change to play.

- **29 DONE diagnostic rerun and source comparison below**, including 1.11 citations. **OPEN** exceptions, decisions and actual device checks. Restart tested here means a new sector war, not restarting an AI run. No AI restart decision inferred.
- **30 DONE staged persistence, controls smoke, all 33 Other grants to next muster, basic plan enumeration**. **OPEN** live player persistence, complete consequence tests, special assets and exceptions below.
- **31 DONE staged paths for all twelve award IDs** through award request and simulated acknowledgement, restart on 23 lists. **OPEN** human campaigns and server delivery; this is not an assertion every roster or campaign state can finish.

## Tests and limits

Run `node audit/career249.mjs` from game folder. Standalone, not a game tool. Seeded, fresh game module per session, temporary file adapter for storage, no account. Session 1–4 each start through war chart handler, bind and muster; skip deployment and combat, force 100:0 victory on successive legal frontiers Anchor → Geth → Bastion → Cinder → Crown, check battle count and pending appeals. Reload entire saved JSON into fresh module, compare to previous snapshot, confirm appeals block muster and pass via chart. Fourth win removes final enemy holding. No early award flag, then verify flag, matching citation and config key, checked honours request via ribbons and flag 3 after mocked acknowledgement. Clean local ribbon state per test; no server or cross-device medal claim. Fifth load, pass final appeals, start new war via chart; games zero, Anchor alone, campaign turn retained. Not a full register wipe. Opponent selection, officer benefits, interactive deployment, actual victory and publication not simulated by this test. Initial invalid destination fixture corrected; legal route asserted. No defect inferred from fixture.

All 23 reached restart. IDs after `campaign_`: navy (gothic, armageddon, bastion, bakka), mech (explorator), marine (crusade), trader (expedition), inq (banisher, banishergk), ork (greentide), necron (harvest, dynasty), eldar (corsair, craftworld), hive (hivefleet, vanguard4, gestating), chaos (incursion, renegades, crusade13), dark (kabal5), tau (merchantfleet, kororvesh). Two required preset edits below. Controlled progression tests, **not** balanced AI games or gameplay win-rate data.

Desktop player copy: Fleet Battle → To the Fleets → Campaign on → Sector showed Enlisted, 1 renown; select Morrow, return, Muster Both → New War vs Chaos showed You → Morrow. Muster reached Formations at Morrow. UI showed 925 vs 1000 rather than pre-campaign 1000 both. No physical save/return observed.

### Build issues reproduced separately (not fixed)

- Full `defaultBuild` Fleet Battle, team 0, campaign on and commander fixed: `banishergk` 925, **a battle barge needs a fleet of 1000+ points** (04:72); `kororvesh` 930, **Custodian requires a Kor’O** (12:138; 15:284–289 starts Kor'el). Confirmed `buildWhy` rejections, not crashes. Removing GK barge or Custodian plus Wardens passes (495/600 respectively, test bypasses only, not proposed presets). Keep the list rules, offer legal campaign starts. The other Inquisition and Tau lists worked unmodified. Consider deliberate point matching on enlistment; deployment smoke also showed 75-point deficit for Gothic. Not evidence of a universal campaign lock.

## Source matrix

cpsdonnelly/BFG `8fe350fb2496b675f8ec43d532c532bf5a071b8f`, `bfgxr/rules/` numbered Markdown originals; line references are to those documents, not a fresh verification of printed books. 15_campaigns:345–376 and 396–436, 16_appendix-1-campaign-tables:7–end (printed 136–137); 17 refit tables. Campaign variants list different sides; game solo conquest is an adaptation, not proof of a canonical campaign pairing.

- 4,347 plan membership assertions = 23 lists × renown 1,10,11,30,31,50,51 × 27 triples with recipient available. 1/2/3/4 max at 1/11/31/51, ≤2 per type, declare before rolls. Checks **current routing**: four Navy lists, three Chaos and Green Tide Other, rest refit/reinforcement only. Source allows only refits/reinforcements to raiders; in particular Orks may be raiders (15:396). Do not assume every faction role can take Other. Need ruling on campaign variant and role gates, not a fourth random table.
- Reinforce 2+ grants registry credit, refit 4+, Other 5+. 02:17 Mechanicus +1 refit/−1 otherwise gives 3+/3+ and Imperial table. 15:225–228 Inquisition one appeal retry from renown 11, automatic first failure in build. 10:83 Necron refit/skill becomes repair. 13:135–151 Tyranids substitute 2D6 biomorph once per recipient, no crew. Normal rolls 1–2 ship / 3–4 engine / 5–6 weapon, Imperial incl Chaos and human lists vs Xenos; `refits49` key order agrees with 17:27–58,79–110; checks eligibility, avoids duplicates. Not proof of every individual upgrade effect, +10% cost or redemption/escort cap. 17:66–71,114–123 crew tables separate. No bespoke random Other table found for the remaining factions.
- **Missing dedicated acquisition routes in appeals25**: 01:104 Ramilies and 03:142 fortress-monastery (11+ renown, 5+ dedicated appeal or exchange Forge/Hive); 08:189 Tormentor and 09:292 Haven Spire (free start option, up to two additional lifetime, 11+ and 5+, hidden base, pay when deployed). Decide scope, raider exception vs 15:366, and asset support before promising full XR campaign. Do not add as ordinary random Other results.

### 16 → staged effects

Forced successful 5 then each 2D6 result once with valid capital recipients, one captured hulk, Civilised and Uninhabited systems. Default first eligible selection; 33/33 `resolve33` grants and next-fleet/record assertions passed. Below **flags/credit are not executed combat**. Test remusters directly without normal legality gate. Source details following a semicolon describe limits or additional code review, not independent play results.

|Roll|Navy Support|Chaos|Orks|
|---|---|---|---|
|2|barge|flagship curse; crit at start not run|Mek rebuild and earned refit; random replacement & one-game Ld not asserted|
|3|two strikes|initiative retry credit|trade, Civilised → Agri and credit|
|4|one strike|warp attacker; end phase D6 armour ignoring shields within 15cm in code|extra field; alternative looted torps not staged|
|5|two companies|Lord; optional Mark not staged|Kustom bonus record|
|6|one company|Marine flagship|Warboss|
|7|Thunderhawks, bay halved rounded up; flights routes hawk rules|veteran; Lord combination not tested|one veteran|
|8|boarding torps|Terminators|Mega Armour|
|9|Honour Guard|boarding torps; bay-only Dreadclaw path unproven|two veterans|
|10|training; repeat queue in aftermath|daemonship|tie credit; not all roll-offs verified|
|11|90 levy and enemy rejected|shroud|Uninhabited → Agri|
|12|90 defence credit; applied on Assault in code|wake contact at 14.9 not 15.1 cm|double invasion available for legal pair; outcome not run|

Review gaps: ordinary escort units excluded from aftermath options even for “one ship” awards, current battle survivors not entire register. Chaos #9 `fit55` only adds boarding torps when equipped; verify normal assault boat access for bay-only ships before labelling a bug. Ork #12 build offers 1500 Fleet Battle and double capture; `settle91` generic loss prefers an owned system over neutral, unlike source neutral award. Verify actual loss before closing. Check compulsory/optional support, stacked grants, duplicate rerolls, expiry on absence, defence levy outside Assault and special roles separately.

## Claude diagnostic 1.1–1.13

`master181` §1 vs `reconcile215`: standalone rerun **passed** review921, score159, field160, check116, limits184, crew184, perks152, fast124, session109, career151, renown185, appeal131, camp206, resume172, tables237. 1.1–6 blast crossings, Ld cap, stem range, Slaanesh and crew Ld, crippled Ork gear: selected cases, not every exception. 1.7 salvage/field thresholds, 1.8 Mark choice, 1.9 partial blockade, 1.10 creator 10/5 overrides older text. 1.12 432 simulated contacts ≠ low-FPS hardware test. 1.13 ribbons job handoff exercised above, engine read audit cleanly as offline test, not proof of live achievement receipt. Ranks and raid renown staged, no training implications.

1.11 source follow-up:

- 07:15–25,263 Undivided 25 once before Ld test for turn; `mark111`/`undivLd`. Tzeentch 15 may reroll suffered **or inflicted** critical incl raids. `critRoll` uses automatic thresholds; raid handling separate. Human discretionary choice not proven, tooltip understates inflicted results. Check ownership before calling parity.
- 10:15,55 `starPulse`: 20 cm non-Necron ships incl friendly, nearest facing, per enemy marker 4+, no cripple or orders except Lock On, no Lock On bonus. Code review, not all interactions played.
- 12:13,21 Tau gravitic missiles 20–40, 45° at start, each previous strength point fails on 1. `runs61`, `ageMissiles`, `steerSalvo`; fresh/limited have zero steering after aim, confirm intended first-run interpretation.
- 09:19–27 explicitly separates MMS consecutive sails from XR Corsair second move after ordnance vs Craftworld immediate. Build uses MMS; preserve deliberate edition choice, don't mark both rulesets identical.
- 13:198–215 Charybdis one prow, one thorax and up to three flank pairs at +20; `biofit` uses delta pricing and optional removal, mix and extra pairs. Bio-cruiser templates follow at 217ff. Not exhaustive legality/pricing coverage. 17 crew skills campaign only, distinguish paid named faction equipment.
