# Tactica · mistake register
Dates UTC, when logged or reviewed, not necessarily when introduced. Reports are not proof. Keep entries after correction; distinguish build checks from live release. This is a starting register, not an exhaustive history.

## 15 Dec 2026 · 02:51 · Emissary · P0 25ef93b9 · open
- Reported on live v1040. Current build inspected: base cost 110 points; creator reports wrong price. Replacement price not verified. Compare hull-only, list-specific and fitted totals against the XR entry before changing any number.
- The bundled conversion sets deflector, removes the bay, adds ion cannons and grants two mines. Separate options also exist. A duplicate mine combination is explicitly rejected by validation. Do not confuse a rejection with successfully fielding twice the mines. Confirm independent deflector and mine choices; prevent the second selection at source. Check both pick orders, deselection, saved fleets, default builds, hooks and final cost.
- Recurrence check: for every ship with more than one fitting path, compare each option’s actual effects against its label. Check every pair touching the same mount, including packages, and verify preview, validation and deployed ship agree.

## 15 Dec 2026 · 02:39 · Arc display · 4b5d69f2
Movement and shooting disagreed about critical damage. Build now checks each direction against current damage. 26 staged checks including stacked repairs and squadron rings. Exact Infidel incident unresolved; only cover available. Check display vs legal action before, during and after each effect. Not released.

## 14 Dec 2026 · Pilot labels
Export swapped seats already swapped in the recording. Fixed in exporter, 6,932 sampled positions matched; not a full archive audit. Compare both seats with distinguishable pilots; rebuild stale exports. No change to battle scores.

## 14 Dec 2026 · Invasion drafts
14 assumptions logged separately, not established rules. Tests of guessed behavior cannot validate source interpretation. Keep drafts out of release pending review. [Dated assumptions](/cdn/value.bf335ee8e49e9c7a41b6270a8efac0165c8303e8cee2a70f62b77f9cddd0d9e3.md).

## 15 Dec 2026 · 02:56 UTC · Emissary ion pair conflicts with mines · P0 open
Creator reported on live v1040 that choosing the ion pair prevents taking mines. Ruling: the ion pair replaces the hooks and must be compatible with mines. Separate from the duplicate mine purchase above. Exact rejection path not yet verified. Check both selection orders and independent removal; verify hooks, total cost, legality, saved fleets and deployed fittings. No doubled ion pair or second mine purchase. Recurrence check: validate exclusions against what each option actually replaces, not everything an old bundle contained.

## 15 Dec 2026 · 02:57 UTC · Ship purchasing labels · e69952b4
Phone labels explicitly shortened names; short names also cut at a hyphen, and desktop constrained name, quantity and price to one non-wrapping line. Check long and hyphenated names, pair pricing, narrow displays and all lists when changing purchase UI.

## 15 Dec 2026 · 03:00 UTC · Emissary missing hooks · P0 open
Creator report from live v1040: “the emissary does not have hooks that is a problem”. Check the stock hull before any upgrades. Distinguish missing display from missing escort capacity; verify count against XR, not a guess. Check mines alone preserve hooks, ion pair replaces them, removing ions restores them, including after save/reload. Related to but separate from the mine conflict. Prevention: test the unmodified ship as well as each replacement. Not yet reproduced or fixed.

## 15 Dec 03:17 UTC · Custodian port wedge · 4b5d69f2
Screenshot v1040, turn 2, 10/10, both port guns available. Live shooting preview included bays with undefined range; the Custodian's left bay poisoned Math.max with NaN and hid the sector even though actual bearing tests are independent. Not repair state. Build already excludes bays and nonpositive/nonfinite missing ranges. Staged desktop check shows all three wedges. Regression audit/custodian197.mjs checks loaded and spent bays, movement and shooting, both forward pairs. Include mixed carrier profiles in future arc tests, not only damaged mounts. Not published.

15 Dec 03:41 UTC · The Magician: floating blue steam cubes read as splashing tea at icon size. Removed floating decorations; judge trophy silhouettes in the cabinet, not only enlarged.

15 Dec 03:48 UTC · Renamed Underdog without changing its dog icon. Check the miniature and cabinet thumbnail together with title and description on thematic renames.
15 Dec 03:50 · Dark Horse bust resembled a chess knight. Check full pose and silhouette, not only species and color.
15 Dec · Blast removal automatically took the first free markers, denying tactical choice. Verify player selection, protected contacts, auto remainder and one clearance per side under alternate activation.

04:06 · Strength report withdrawn. S2 fighters / S3 missiles confirmed, mines S2 at +10. Independent upgrade and missing hook display issues corrected in build.

15 Dec 04:08 · Keep two separate Emissary mistakes: missing gravitic hooks and creator-observed 80 instead of 110 points on live v1040. The price report concerns the player view; not reproduced in current build. Check purchase display, actual roster delta and deployed value independently. Stock S2 fighter bay was correct. Two hooks (port and starboard) support two Wardens unless exchanged for ions; no loss from mines or missiles. Check analogous fittings across the fleet.
04:10 · Purchase UI now shows 110 pts · 2 hooks. Bought a second copy for +110 in the build. Added hook displays for Custodian, Merchant and Explorer too. No current 80-point reproduction. Prior reports remain for review.

15 Dec · Actions initially covered orders, then zoom; phone shooting check now shows a separate button beside help and a sheet above End Turn. Docks: the original 90-game report used a default roster and **stock Sharp**, not frozen Hard. Identify roster and pilot independently.

15 Dec 04:33 · Title ship: creator flagged inward dorsal blocks obstructing the illustrated guns. Visual issue, not an arc simulation finding. Check all replacement silhouettes against their actual game arcs, including the title reference. Open under 6d9094b5.
15 Dec 05:31 · Confirmed: the display gate mistook a friendly hulk waiting for end movement for active drift. Every living ship lost order controls. Removed stale gate, not the drift or command rules.

05:40 · Chance Encounter: senior equivalent when no BC/HC/GC offered treated as regular cruiser provisionally. Confirm list-specific equivalents. Not verified for every fleet.

15 Dec 05:44 · Missing turret strength in battle (present at purchase); full panel could obscure play. Phone test restored from minimized at 1/2 after crippling, 2/2 before. Title prow was a slab; rounded in 236. Restricted Parol pursued group to one light cruiser type and Navy sector; corrected from XR 14:289. Surprise Attack had hardcoded default fleets.
05:45 UTC · XR Appendix 1 capital-only nomination filter absent on Chaos rolls 4,11,12 and Ork 4,5. Added nomination filter. Do not infer complete support for duration and all effects from eligibility tests. Title plough initially oversized; reduced length 25% and width 9% before removing rear turret.
05:46 · Torpedo Dauntless skin name is not a separate class. Replay reader now validates it against the underlying hull and retains the skin. Both variants round-trip; unknown names rejected. This validation issue is not a demonstrated cause of a split view.
05:48 · Sub-1,000 faction picker could draw up to 3,000 unrelated default fleet candidates, discard off-list ships then open empty. Now uses the picked faction and checks roster constraints. No attribution of intermittent phone stalls without a trace. Standard Hive Fleet cannot meet both mandatory Charybdis and no defending battleship at Docks; other Tyranid lists remain.
Cruiser Clash had applied normal cruiser caps to Tyranids despite XR13:113; exception added. Alien Intervention forced three fixed lists. Escort allies now selectable; full allied custom roster still outstanding.
05:52 · First Dominator render showed a gap between the two shell halves. Extended the hull to the centre of the collar before sign-off.
Hidden Convoy XR14:443 requires 45cm from either long edge at entry, impossible on the 80cm deep table. No guessed replacement. Verify fleet-specific maximum counts on repeated rolls and choice of contact contents.
05:52 · First title Nova read as a blunderbuss. Creator reference /cdn/image-u6wgms12p.webp: keep the long slim silhouette and layered keel instead. Check future Nova-equipped miniatures against this picture.
05:59 · Title step originally measured from wrong end. Creator corrected: measure quarter from bridge. Revised step meets superstructure. Front turret moved aft separately by request.
Victory was assigned the name of a VP utility, no mesh. Routed to separate hull in deployment and projection. Check legacy and new recordings.
06:00 · XR 02:88,89 both Mechanicus Dictator and Gothic allow a +20 nova. Previously absent from buyable choices; added both and checked eligibility prior to staged fit. Mechanicus Retribution +10 and Victory −10 remain separate.
06:01 · Archive open with no prior recording: staged failure restoring a null prior, scene cleanup skipped. Use film presence instead. No assertion that this caused a split viewport, which remains unconfirmed.

15 Dec · Chart review 249 confirmed the wrong Convoy edition shown on preview 259, and ambiguous dual exits on 260. Corrected sheets supersede both in chart249. 45+45 on depth 80 remains inconsistent; no inferred dimensions approved. Text review 249: missed three linked Queen Slayer applications, WR43 pp47–48, not three standalone missions. See text249 for source and outstanding links. Illustration corrections only.
15 Dec 06:10 · XR 07:101 Schismatic S4 first run was restricted to front instead of L/F/R. Audit launcher, initial contact filter and duel arc reader together, not just card text.
15 Dec · Confirmed 16:39 Ork Double Invasion used ordinary loss path and could lose an owned system. Six sector resolution fixtures added including no neutral, distant neutral and ordinary defeat.
15 Dec · XR 11:144. Confirmed Basha prow Zzapp option omitted; added +10 to its actual and displayed costs, retained the other two +5 prices. Tested alongside both other hulls. Title corrected against the creator's lascannon image, including angled hoods rather than ring glow.
15 Dec · Alien Intervention: the preset-only chooser omitted legal cruiser wings, and muster only retained unit zero. Added editing and group entry; check command isolation and every unit rather than just the first one. Chance Encounter: nine bad presets per seat corrected (see chance255); remaining four are not assumed to be illegal factions.
15 Dec 06:23 · Build-only alternate battle check hit undefined escortSkill30 during concurrent crew changes. Compatibility function restored; through the same muster to Mars deployment and fleet zoom passed. New hazards, fit and allied pool findings: species257, variant257, pools257. Corrected map/text readings in proof257; no inferred deployment or approval.
06:35 · Secondary commander check: champion price and legality passed while new officer category lacked an upgrade tab. Added Officers. Test category visibility as well as point calculation.
15 Dec · XR08:191,09:294. Standalone campaign rules had omitted the two Spires from voluntary relocation after surviving discovery; both now have the Webway loss on 1, hidden on 2+. Not yet available in campaign play. Also Graduate previously referenced a fixed 30 even after Conquest and Snake joined: switched to 30 distinct of 32.
15 Dec 13:17 request · alternate fortress damage went straight to live sectors, bypassing queued hull loss. Split off pending HP, criticals and destruction; preserve later orders. Standard remains immediate.
15 Dec · Station settlement after repair allocation could grant income from a destroyed station. Process losses first, including spires. Verify every tier for survival and destruction.
15 Dec · Fortresses admitted all boarders and boarding did not send the damage origin to quadrant selection. Restricted to Space Hulk and pass contact side; defensive rating adds local turret value.
15 Dec · Port targets checked front shields even against a different sector. Pass source into shield and brace checks; direct raid criticals use XR18 instead of ship damage.
15 Dec 13:40 · fortress volleys: one locked lance group enabled retries for all lances, and raw locked FP could apply across groups. Now bounded to the group after reductions. XR01:90, XR03:132; no separate tie-break found. Also corrected Banisher cruiser cap logic to require actual officers rather than list names; Hidden Convoy still held.
Banisher officer menu: choosing the second choice hid the first and moved the selected row; second tap on same spot failed to remove it. Keep both choices in place and show total price for grouped ships.
Dracon escort paid 25 in muster, initially missing from deployed squadron VP because escort upgrade pricing is separate. Added once to the assigned escort. Rechecked loss and squadron leadership.
Alien Intervention defender spacing previously checked collisions per ship, not the 10cm formation rule. Rechecked each legal default patrol using outer base distances. Crowded customs require more coverage.

15 Dec · XR08:147. Burning Scale previously offered only at the +20 premium. Standard 150 added separately to preserve saved fleets. Both exchanges cost 170 and cannot stack; 174 stock deployment/replay projections passed. Automated campaign comparison must let crews enlist before switching to automatic control; Watch suppresses campaign service intentionally.
15 Dec · Bakka was missing Veteran Captain options (XR01:168). Dark Eldar shadowfield saves differ from the booklet deliberately: owner rulings in docs/RULINGS.md take priority, including tracking off and per-hit nova saves. Do not report as a discrepancy.
15 Dec · Lord Admiral Rath needs separate commander grouping, not a shared Ld10 row; independent paid re-roll cycling. Public trophy and real player checks not inferred from builds.
15 Dec · Fleet Defence Turrets restricted to Mechanicus, omitting Bakka; crippled vessels still provided massed support via gift. Correct both and check both seats.
15 Dec · O’Mesme initially received Imperial Excellent Pilots instead of Xenos Superior Pilots. XR17:121 and creator rulings 1527–30: mixed launch improves only if every contributing carrier has the skill. Corrected.
15 Dec · Brace inspection on deployed Farseer Wraithship exposed undefinedcm because the card assumed every launcher has speed. Display normal run from salvo movement: Tyranids 20, sb 40, default 30, Tau variable. First move modifiers separate.
15 Dec · Hidden Convoy safeEntry nudges could violate 30cm clearance. Use bounded marker positions instead. Sideways phone turn buttons covered Multi. Separate these in the scenario menu. No physical handset evidence inferred.
O’Mesme lacked the paid re-roll options of the shared Tau officer rule (XR12:138). Check optional purchases alongside the named officer's included benefits.
15 Dec · Magician score marker was attached to assault results but absent at ordinary VP finish. Test the actual finish path as well as direct award calls.
Craftworld Farseer: generic fitting price skipped escort hulls. Charge each fitted vessel, not only the capital ships. Separate vessel-only rerolls from fleet Farseers.
Ghostships could select keel launch bays in either order despite the batteries-only text. Block the pairing in both directions, keep local Farseers eligible.
15 Dec · Tzeentch raid reroll bypassed defensive retinue cancellation. Corrected normal and Blessing paths; ret432 covers the Blessing branch.
15 Dec · Farseer card read elite333.fleet411 when a Farseer need not have any Elite Captain object. Fleet label was on the wrong officer. Keep Farseer local and label attached Inquisitor pool on its own line.
15 Dec · Brace inspection on deployed Farseer Wraithship exposed undefinedcm because the card assumed every launcher has speed. Display normal run from salvo movement: Tyranids 20, sb 40, default 30, Tau variable. First move modifiers separate.
15 Dec · Tzeentch raid reroll bypassed defensive retinue cancellation. Corrected normal and Blessing paths; ret432 covers the Blessing branch.
15 Dec · Farseer card read elite333.fleet411 when a Farseer need not have any Elite Captain object. Fleet label was on the wrong officer. Keep Farseer local and label attached Inquisitor pool on its own line.

15 Dec · #19 Mark suppression had been limited to opposing Khorne boarding. Nurgle's bonus persisted at base contact. Added position checks including leadership and critical rolls; last point regression marks428. Follow-up caught one fallback critical roll still reading the raw upgrade and corrected it.
15 Dec · First Shadowhunter fit test showed the escort filter stripped the new choice. Updated filter. Test both profile and actual deployed squadron for new escort options.
15 Dec · Treasure Fleet #7. Initially called 4–5 legible. Top edge appears +5. Other three edges account for 1,2,3,6; 4–5 by elimination only. Held and marked on schematic.
15 Dec · The Bait forces were initially misread to include special mine purchase. Correct source XR14:261 has no mine purchase for The Bait; Parol's Bait (XR14:289) separately permits up to six Navy mines from 500-point reinforcements. Logged correction in audit/defences504.md; keep named missions distinct.
15 Dec · Initial Wolf-Pack default put the captain aboard allied Fra'al (not eligible). Corrected preset to lead from Murder. Phone-sim explicitly checked the captainship build without invoking fixAdm, which had previously masked bad assignment. Wolf-Pack build's hidden `fixAdm` must not be used to prove captain legality. See `audit/mistakes196.md` and `audit/wolf509.mjs`.

## 15 Dec · Gauntlet audit · open
Adding Gauntlet updated scenario enumeration to 33 but `audit/bane269.mjs` still asserted 32 and aborted before trophy assertions. This is a stale test count, not evidence of a trophy failure or award success. Fix the count and rerun award checks in both seats; separately finish a full battle. Saved build reached Orks' first turn only. See session-1130631.md.
15 Dec 22:34 · Gauntlet shared Hidden's stale two-of-six exit notice. Display actual capacity and objective, not ship count. Updated the stale 32-scenario achievement test.
15 Dec · Gauntlet: at capacity five an overlapping entry pushed Onslaught to z −3.29. Edge spacing now slides along the long edge. Planet Killer had been treated as a generic 4+ Exterminator. XR07 edge test now used instead.
15 Dec · A0 trials: calculating map geometry in metres before subtracting the origin and replacing wrapped 2π with zero changed seeded battles. Subtract in cm first and retain wrap. Retested same seeds 60/60 identical.
Chance invasion: old warning failed to distinguish the Proteus fleet minimum from the Charybdis flagship threshold. Updated at muster without changing eligibility.
Chance: scaled 6.7cm plus base offset replaced by written 10cm. Battlezones corrected to XR14:311/1103.
16 Dec · Cadia full-battle test exposed a UI mismatch. Movement log, scenario description (six turns) and dial read printed lengths rather than the configured turn limit. Corrected those displays, not the game lengths.
16 Dec · First Mercury back used the earlier bridge, not the final title version. Compared the actual back to the title and submitted a new composition using the title asset. Same front.
16 Dec · 32-scenario assumption in score273 and missing Gauntlet in evaluator index. Fixed enumeration and added exact training-list comparison. Do not compare the 33 trophy IDs to the separate 31-scenario bench by ordinal.
16 Dec · Bench only. BUILD=1 caused startup failure: compared builder-only keys with gameplay defaults. Fixed startup parity check to compare all play defaults only. Trial sharp548 also let sampled limits overwrite Cruiser Clash; archived separately. Fixed in sharp551, twenty Normal mirror battles 50%. No learned data or adoption.
16 Dec XR14:221: first epoch 22 attempt aborted before any weight update. Independently valid Crusade / Grey Knight Banisher rosters can mismatch in Cruiser Clash. Check paired fleets after drawing, not just each alone. No samples saved.
16 Dec · Player-only scenario muster (Claude review J1/2): Pelucidar let players buy four Emperors without three supporting cruisers per battleship. Gauntlet offered only one Navy list and fixed escort counts. Testing legal AI starts alone missed both. Require player-side illegal and nondefault roster tests (pel515) as well as AI setup.
16 Dec · learned input, epoch 25 · assuming 64 rows only dropped markers missed 46 live fleet overflows in 6295 snapshots. Keep all live ships even if rows exceed 64. Remaining non-ship truncation is measured separately.
16 Dec · #86 Rath. The extra drawing layer already contained the correct 10cm offset but used a medium example diameter 20 for a large gas giant. XR00:1029–31 large 26–50. Example diameter now 30, edge gap 10, gravity 30 clipped at table. Width unspecified, no playable geometry inferred.
16 Dec · Spire eligibility missed ordinary battlezones because previous tests supplied an explicit assault-zone name even for fleet battles. Exercise the retained zone number instead (zone563).

## 16 Dec 06:49 UTC · Review maps, not live scenarios
A/B area codes in the old atlas are artwork labels, not guaranteed attacker/defender. The trial importer would have reversed the sides of #185 and #193 and treated #187's convoy corridor as attacker deployment. Mapped these explicitly; 185 and 187 tested on the whole example grid. Do not infer a legal deployment just because a sketch parses. #207 has no printed map; its illustrative parent geometry is not evidence. Measurement extraction also read closing quotes (die bands and a year) as inches; excluded those and retained Contact!/Limante's genuine inch notation.

16 Dec 06:51 UTC · Trophy budget. I moved Ashes of Industry to local medals but left the 30 scenario Victors in v1348 and added Gauntlet in development. The Magician on v1348 still lacks the starting-material restriction introduced after that release. Now check config, submission retries and cabinet together, and compare the published version before describing what players see.

16 Dec 06:56 UTC · variable roster bench only: Iyanden above 1000 fell through to a non-Craftworld default, which could not pass validation. The caller treated fallback lists as exempt and played a victory with 0 defending points. Reproduced at 1500 and 2000; 18/53 recorded Iyanden games in a 1195-record sample affected. Quarantine sharp563, including both completed rows, and exclude prior variable-budget games from learned evaluation. Force and validate Craftworld at every size, and reject any similar export. Earlier pilot encoding tests measured labels, not scenario validity. No adopted model.
16 Dec 07:02 UTC · Bench muster probe. Earlier forced-scenario fallback bypassed final validation for lists generated by the bench itself. The deterministic 7,440 seat checks found illegal candidates even after Iyanden defender repair. The affected protocol is unsuitable for training; do not combine sharp563 or sharp572 rows with corrected runs. A missing list key by itself isn't evidence of empty ships: listOf falls back to Navy / Incursion and fixed scenarios can replace fleets on entry. XR14:430–443 permits ordnance-only contacts in Hidden Convoy. Recheck both sides after selecting any fallback. Export isolation should follow a fixture even if two seats are sampled, not key plus side. Added 200 paired synthetic probes.
16 Dec 07:05 UTC · Campaign register after dropping Grey Knights barge. Reproduced a commander aboard Rites of Sanctity with a usable fleet reroll even though the registered flagship was missing. XR15:45–49 bars that transfer. Check absence as well as destruction before granting abilities.
16 Dec 07:05 UTC · #189 draft attacker and defender letters reversed in the interpreter input, despite correct label. Check both placement predicates as well as rendered text. New test planet576 checks all integer cm centres.
07:08 UTC · Simulated portrait build showed INQUISITION overflowing the muster side tab. Test long faction names, not only Navy. Interim 07:08 pilot tests on an empty directory are not passes. Pilot work remains separate from the earlier invalid protocols.

16 Dec 07:19 UTC · Learned evaluator, not in-game Sharp. `rec.pts` was summed at battle end. It included later random contacts and reinforcement totals in earlier inputs. In the 267-game cut, 15 games had an earlier fleet smaller than its eventual total. Version 3 uses opening non-fixed ships and zero initial attacker hull points for Hidden and Pelucidar (including arrivals before the first recording). 17 games changed normalisation: eight Pelucidar, nine Hidden. Check causal580 on every export. The check on 267 games correctly failed the FULL565 20,000-game guard, passed the sample checks. No fit attempted; keep old exports separate.

16 Dec · 07:26–07:38 UTC. The extra rule slots invalidated checks reading the final pilot bits. Fixed readers to anchor at global index 7 and verify both axes; context v5 also checks fleet IDs by seat. In flight school the first torpedo diagnostic also landed in the bomber routine (undefined salvo); removed before play. ACTIONS covered the drill, rail covered the result and the lesson text covered brace details. Hid conflicting controls and spaced starter lines. The first roster test expected both commanders still Ld8 after combat: lose79 explicitly sets the dead commander's leadership to zero, so check deployment and defeat separately.
07:39 · Battle Settings: the log Back button used a sparse slot; hiding undefined controls froze the panel. Guard every cleanup path and test both back presses by touch.

16 Dec 07:42 UTC · XR14:394,414,418. Blockade Run (charter526) and Daemon Blockade (zonesOf) still use a 40 cm exclusion rather than the printed 60 from the runners’ edge. Keeping old seeded outcomes identical during the record conversion did not prove the setup was correct. All eight staged Daemon deployments included blockers too close by print (secondary584.md); ordinary deployment inspected in code. No inferred approval of scaling. Check crowding, headings, mines and battlezone before adopting a change; split XR training epochs if changed.
16 Dec 07:56 · Learned features v8. 64-row soft cutoff dropped 8 mine appearances in 80 controls; v9 prioritises active pieces, 404 retained. Blast/terrain budget still limited. A stale initial control version check read v7 instead of v8; rerun on aligned snapshots, then verified v9.
16 Dec 08:38 · Full table handoff: Raiders still said 20/13, actual defender anchor and spacing 30/20. Low Orbit beneath rail at 420×280. Corrected copy and right inset. A split with 0 validation positions is NOT a parity pass; rerun with more controls.
16 Dec · Counted the review atlas index as a plate. 118 SVG files; a second layout is not a second scenario.
- 16 Dec 09:10 · Rath's Last Stand draft: automatic scoring counted the Hive as Imperials despite the Navy zone on side A. Corrected the survival check and recorded Hive first, eight turns. Irregular deployment now checks every ship stem instead of terrain placement alone.

- 695 · Tau Space escape checked after movement; previously compared destination with itself during mirrored setup development.
- 16 Dec · Sharp608 stopped during control922/10/3. Fixed Gothic preset inherited random 500 cap, rejected at 980. Pin Gothic checkpoint only to 1000; retain sampled sizes for varied training. No completed checkpoint score.
- 718 · Equal placeholder budgets hid side selection for fixed battles coded 1xxxx. Use explicit roles, not budget equality.
- 719 · Ork player could only face the Onslaughts, not position them. Check human deployment separately from presets.
- 721 · Drone pursuit needs mkPath for travel, not just destination coordinates.

- 722 · Repeated small drone volleys defeated the generic single-volley brace threshold. In Mission Six only, attempt brace at the first opportunity.

- 724 · Both Hunters originally drove into the crowded centre, forced failed disengagement before boarding. Move freight to outer column facing Sheva’s and seek contact at minimum first move.

- 724 · Supply and Demand initially dispatched seat zero regardless of Hunter side. Dispatch G.first after turnStart.
726 · Fixed forces used any as a builder bypass. Do not equate that to open fleet choice or count a zero placeholder as small.
729 · Fixed fleet muster printed zero limits and generic sides before fleet assignment. Use role tags instead.
730 · WR32 #728: assigned attacker only on double picket, after choices, despite printed sequence. Claude asked to fix in shared task list. Keep separate from initiative.
732 · Never use a partial deployment unit for a strike craft overlay: layout reads ships. Separate zone-only flag.
734 · temporary shield/turret suppression initially missed boarding bonus, supporting turret and holofield paths.
738 · WR32 sensor rerolls could spend main fleet pool instead of allied wing. Match source of eligibility to spend.
739 · WR32 “may” had been treated as mandatory for decoys.

16 Dec · Journal reconciliation · Manna/Supply Run tournament fleet gate · open. Implemented the page-2 Cruiser-or-Battleship profile requirement with `bc` included, and the desktop test explicitly expected Mars to qualify. The creator's standing statement says Mars is not counted as a cruiser because it is a battlecruiser (#1062277); the tournament source calls for Cruiser or Battleship in the ship type profile (#1145095). The 13 checks held mechanically but one expected legal classification is suspect and does not validate the requirement. Exclude battlecruisers unless the source or creator clarifies otherwise; retest both sides/missions, legal non-escort cruiser and battleship types, and alien equivalents. See `memory/game/work-orbit-scoring-10025-10029.md`.
743 · WR32 exhausted placement previously stacked remaining escorts at marker centre. Require a complete non-overlapping formation.
756 · Garit rolled an edge per interceptor, not per group. Roll once before spawning the group.
