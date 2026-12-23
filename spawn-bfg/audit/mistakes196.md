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
757 · Column E was only the starting column: close-range shifts could change it. Test final dice column after modifiers. Jinx used shield handling as proxy for shooting. A Tau ship remaining does not prove the Tyranids withdrew; check all surviving opponents' exit flags.
758 · I applied Sheva’s bonus automatically despite “can”; distinguish optional modifiers from fixed thresholds.
759 · Gauntlet treated diagram orientation as compulsory and gave Orks a base radius of free movement.
760 · Damage control consumed normal movement even after Battles On. Separate the once-per-turn guard from movement eligibility.
763 · A3 stopped processing reserves on the first blocked unit. Check the remaining queue even when a whole squadron cannot fit.
765 · A3 duplicated ship price instead of destroyed value. Share the actual special capital payout with the final report.
766 · A3 pending damage settlement re-awarded redemption on aggregate damage. Wreck hits and overkill could also award kills.
767 · A3 salvage used a different field-control check from elimination. Share reserve eligibility.
768 · Live secondary used final failure language even before a player had a chance. Separate provisional status from final verdict.
780 · Saved positions split async from forkPlay; restored it after room startup error. Keep the declaration together.

781 · Batch runner falsely paired adjacent worker outputs: Iyanden and Clash interleaved. Next runner groups by fixture key and side. For current run use paired bench output and multiplicities, not adjacent lines.
793 · NEXT SHIP used to assign the hit automatically when the last candidate came up, bypassing the preview. Now wraps for explicit selection when two or more are eligible.
801 · Phone hid the full result panel and omitted tournament resultSub from the restart banner. The salvage breakdown therefore needed an explicit phone scorecard. Keep action buttons outside scrolling text.
811 · Practice guard protected medals but not campaign aftermath. Test the records themselves against pre-battle values. Session109 also exposed a 990-point Wolf default against its exact-1000 assertion; keep visible separately from save round trips.
815 · Full B6 phone and A5 desktop Watch finishes showed competing bottom buttons. Reserve separate space for main menu and test after replay exit, not just in report helper cases.
818 · Supply Run balance worker failed on startsWith('gk') applied to non-string. Handle deployed pairs, objects and class IDs. Exclude earlier incomplete samples. Regression covers 10025 and 10029.
821 · Armada warm draw: standard seat-based aiBuild chose Navy on attacking seat, omitting list key. Set by role and scale the cruiser count. Shooting fixture attempted the port broadside it had just damaged; restore before preview test. Invoke boarding export explicitly.
824–826 · Runner initially lacked mktemp X suffix and then used comma instead of space-separated SCENS. Replaced with separate explicit fixtures in one script. Only successful consolidated retries count.
846 · Pilot recorded standard only; an initiative holdout over the same files had zero positions. Never treat parent exit 0 as all splits scored. Require independent initiative games and unchanged evaluation splits. Full capture must set SNAPRATE=1. C5 robot launch went through carrier capacity and readiness despite coming from the moon.
857 · For population checks wait on named scenario deployment, not a fixed 1.5s delay: before sunward rolls finish all ships are off table, not reserves.
862 · Direct editor harness called click.go rather than the dispatcher, so after removal the click stayed open and hid PHASE. Clear it as the dispatcher does. Nav had only five action slots; some editor pages need seven.
877 · Tears had a muster but missed start875 dispatch. Explicitly route before Prophecy and exercise actual translation twice in batch.
878 · Initial fixture used builder rather than named muster entries. Repaired. Prophecy review comment consumed closing brace; restored. Exclude 5109-turn Tears result.
888 incomplete Cold Passage, Normal mirror, key bal/1/vanguard4,hivefleet/0, timeout 90000ms. Do not treat partial 2 pairs as a balance score. Retry 891 separate AI snapshot.
901 · Spire transfer was gated on fixed defence placement even for mobile spires; restored separately from placement.
902 · prices212 asserted obsolete scenario count instead of zero price mismatches. Decouple and check bad===0. chaos220 hit time limit, excluded; modes582 exports helpers only, no independent pass.
901 · One-pair sweep reported ±NaN. Suppress intervals on one pair; do not infer zero uncertainty. First frozen run had 11 timeouts and two invalid Thebes warmups. Independent replacement matches do not amend those results.
906 · The family crosswalk in 838 labelled Obsidian Rose as Torture; game title is Mortalis. Corrected the diagnostic, not ship stats.
909 · Diversions template lacked damage origin for shield blast placement. Pass template coordinates as neutral source. Both earlier timed out worker errors excluded.
913 · Actions crossed the shared picker on portrait phone. Hide it during pickers, text entry and map placement; move tall phone picker below camera controls.
914 · Checking the new base only after muster still rolled leadership and created an invisible tag. Check footprint first; clean up any failed fitted hull.
915 · Hull pending tester used x instead of the game's boxed ☒. Correct assertion, no display change.
916 · Offline load test had no HUD; invalidate the sheet only if present. No live-device fault inferred.
919 · Reload128 found a real 990 Wolf-Pack shortfall before saving. Retain exact 1000 assertion and independently compare costs after loading. One substitution adds 10, not two.
927 · dock399 was a misspelling of docks399. First aggregate invalid despite other passes.
930 · Rising Shadow had folded the Tau loss condition into the battle end. Frozen 808 used earlier generic fleets (14 vs 6 in first fixture); cannot attribute those one-turn endings to the later 856 code.
931 · Practice size parser previously extracted unsigned numbers even from signed or malformed input. Validate the whole string.
930 · Included obsolete career249 in aggregate; expects a synchronous chart click and no briefing. Use career565 with async start, pending appeal resume and saved roster checks instead. Do not backfill career249.
931 · Clarification on 249: 565 explicitly enlists and validates and waits for a particular gift, not a universal briefing. 249 failed asserting completion; no single cause isolated.
941 · Editor validation previously checked table edges for main only. Low orbit uses its own x limits and the common z limits.
943 · Anchor elite at line start to avoid a local crew variable. Invoke exported boarding test rather than counting file import. Give causal580 the original epoch 28 sample; keep labels815 separate. Do not pool accelerated Search runs: skipping warmup changed rear fixture 2 ship counts. Never count incomplete retries as defeats.

948 · Do not reuse a sample based on filename: sample580 records say 27, not 28. Use epoch-explicit causal check; 815 is 33. For roll fixtures pass optional reason set before die function.
955 · DONE lower orbit branch checked edges then skipped overlapping bases. Use the same validator as placement, including after restoring positions.
958 · rejoin123 private fixture lacked a shared party, used the superseded order length and skipped cleanup mock. Updated simulated party, not live proof.
959: roles718 must be two separate faction titles, not a string. split565 and 574 require data folders; not split screen tests.
960 · Historical split checker assumed randomised modes and ten turns; use frozen 33 with campaign-specific Pelucidar unlimited and the actual std/init launch flags. No data changes.
964 reserve test predates Bastion and Citadel; fixed leadership follows hull damage. Retain old defector and ratio assertions separately.
967 · Isolated Crossfire fixture must pass named tuples to musterUnit, not builder strings. Actual game correctly mustered 25.
967 · Mustered ships remain off until deployed. Explicitly place the lookout on the board for the controlled detection check.
968 · Formation check regenerated 10001 without ruling 727. Restored ruling, removed record writer from test. Rectangular bounds only, not complete source verification.
968 · Gauntlet dedicated Ork/Navy setup bypasses generic patrol builder. Use squad521 validation over the eight actual budgets instead of unrestricted fleet-list coverage.
972 · Opening banner initially used previous actor during first-turn announcement on Kill the Hive. Assign actor alongside first before sleeping in fixed openings. Retest both roles. No change to initiative.
979 · 976 filtered random planet results but the setup path skipped randomTerrain. Routed both through it. Avoid unused event dice on ineligible turns.
987 · First draft invasion roster 1990 not 2000. Replace one 30-point Vanguard with two 20-point drones. Assault test 564 used former 120x80 coordinates; corrected for 180x120.
990 · Initial test used 49 books despite maximum 20 and expected all unused rows. Retest with 1/10/19 and the saved prefix only.
1045 · Save graph discarded queued wrecks on the pending Map and could not serialize a running END UNIT continuation. Disallow mid-activation saves and legacy interrupted draws; revalidate custom placements before replacing current board. Opening alert only counted activated fortresses; include XR10's other names.
1047 · Battery barrage mistakenly read launch bay count, giving no markers. Use ordinary output and check all eight plus separation. Strict flag intended for XR10 went to every test, recovery treated it as a save path. Scope to 1042. Replace missing-class storage fixture with Lunar.
1051 · Torch Bearers 4 overlapped Dawntreader in the amended grid. Check all base pairs and limits with each layout change.
1056 · Loading could admit transient aiming or inconsistent unit ownership and lose reactor-derived shield/turret changes; validate before slot changes too. Old 916/941/989 probes had only partial ship graphs, supply full structures so overlap and nonfinite checks still test the intended conditions.
1057 · Laurentix attacker divisions all travelled right to the same corner, where a full squadron couldn't fit. Move toward the opposing fleet and account for occupied arrival points before steering.
1058 · Position centre test used inside941 with radius zero, but that helper requires positive radius. Use explicit runtime centre bounds; untouched editor placement still validates full bases. The older shooting and ordinary resume tests caught this even though 1056 allowed refusal without a write.
1059 · The overflow placement for the last platforms ignored Interdictor. Partition orbital defences from the fleet at deployment; test planet well as well as full base clearance. The text allows those defences outside the fleet box.
1060 · Duplicate AP in phone orbit switch covered ACTIONS; AP was already visible in the turn banner. Remove duplicate, put the switch below the row at narrow widths.
1063 · Annual 3 passed a defence shop token for station504 into regular fleet construction. Use individual defence hulls instead. Annual 1 relief needed the real edge coordinates and a contact-specific layout before generic fan zones; verify entries for each class. 1061 had five extra points for Chaos; corrected in 1062.
1064–68 · Preset restrictions alone left AI mix conversions and Duel orders unrestricted. Enforce on both input and resolution. Removing a carrier in practice left caches attached to its dead hull. Drop at stem without fabricating combat. Pirate sector's last column initially sat beneath the right rail; use the safe inset across the full sector width, including text and confirm.
1067 · The defence test reused a world after the ordinary Confrontation branch reset the optional investment to zero. Set the investment explicitly before testing the ×3 roll +90. No scoring change.
1070 · First simulated-phone choice check ended during Deep Space placement, not at the flagship question. Wait on the actual choice after all six sector rolls. Keep the star visible to the defending human only.
1071 · The first undetected tag branch returned before arrival and position updates. Move compact labelling below motion. Allow more headroom in portrait on the two fixed short-edge missions and refer to EXIT rather than an orientation-specific side.
1074 · Carrier Clash: the first three placements consumed the rest of the short-edge strip, blocking arrivals when markers stayed still. Stagger the two rows, keep the full 30 cm minimum. Include a five-turn stationary test.

1083 · Reserve enough usable slots after hulk exclusion. Third wave found outside 120cm under full relief.

1092 · Do not credit a combined flight to its leading ship. Retain carrier18 until individual casualties assigned.

1094 · Initial escort validation rejected disabled hulls at zero. Preserve privateer control movement, check drift round-trip. Phone probe was early at terrain.

1095 · First phone probe reached chart before background edit landed. Rerun against saved roster opened Green Tide.

1098 · Recapture early return skipped grapple cleanup. Keep unlock and reroll coverage.

1099 · Start-of-turn damage could repeat on moving through the same belt. Guard per ship, not just the cached squadron test.

1102 · Overlapping background saves split patrol forecast and practice gates. Reunited before consolidated rerun; future overlapping suites use separate read-only snapshots.

1111 · First phone belt probe waited on the admiral choice, not evidence of terrain failure.

1116 · Title matching dropped campaign chapters without series names. Use registered chapter sets.

1120 · C9 removed the silent boarding ban but two firing-phase gates still required shooting eligibility. Review callers alongside predicates. Parallel draft did not apply and notes reconciled to C9.

1120 · Regression fixture used boolean instead of alternate Map. Test alternate declaration and post-settlement boarding separately.

1121 · Asteroids missed C9 because separate setup path bypassed common assignment.

1123 · Initial Navy appeal check considered relief only, missing Unyielding and Victorious.

1124 · Menu grid covered two lane choices under phone rail. Reserve margin on shared picker.

1132 · Belis frame showed generic 1000 even though historical chapters use individual totals and roster is 2000. Corrected briefing only.

1147 · Slot portrait framing follows Cadia to reveal renegade entry below controls.

1150 · Defender controls the Deadline world, not a planet roll. First muster screen exposed the symmetric points shortcut.

1151 · Old always-yes deployment test selected the optional cap and expected uncapped points. Select uncapped then deploy in that regression; keep independent ceiling cases.

1153 · Correction: baseLd337 reads the fleet command record whose leadership is already cleared in lose79. No live bug established. Test range boundary before and after bridge damage. AI valuation is a heuristic, not a second VP award.

1158 · Phone terrain placement obscured the bottom reminder. Keep top hint and hide the redundant log during placement.

1165 · Centre-only ordnance range was inconsistent with ship range and the printed frontage. Added endpoint boundary cases and aligned visibility and suppression.

1168 · Prize ownership changed the carrier object still referenced by flights, leaving old patrols tied to a new enemy. Check object links across every change of side.

1169 · Looking for enemy ships before checking flights credited later encounters. Test reversed roster order.

1174 · Staged flight lacked drawn parts; reject broken flight lists on load.

1174 · Older flight fixture omitted the marker entirely. Give its one bomber a position-bearing part, keep separate missing-part rejection.
1180 · Frozen rules split contains zero holdout positions. Explicitly mark not evaluated; allow only in archive reporting. Never substitute the test set for unseen rules.

1182 · Direct flight removal had left split orders behind and prize transfers shrank the runner total. Verify both identity and position.

1183 · Removed patrol target must become a point before clearing the former escort, not disappear. Keep direct and split regression.
1187 · First trace applied instrumentation after writing the game copy. Missing path aborted the harness and subsequent group output was invalid. Move patch before writing; join all children on parse failure.
1188 · Phone fixture correction: REMOVE is on MORE (page 1), not the opening ship controls. Prior fixture checked for a nonexistent button on page 0. A missing button is not a removal.
1191 · delivery167 still expected local ai_* medals to be platform achievements. Current trophy568 correctly uses the 46 configured trophies. Keep medal records, not old delivery expectations.
1194 · Cadia force audit must exclude fixed platforms from escort subtotal even if engine escort flag is true. Initial combined 640 invalid as an escort figure. No scoring change.
1196 · First simulated Done call supplied an incomplete synthetic wave without parts; rejection ran, later drawing threw. Use the proper collection and clear the temporary fixture before resuming the frame.
1201 · Legacy fleet comparison references a temporary checkout; missing folder is not evidence of an invalid fleet. Record archive identity separately from results.
1208 · Deployment applied relief metadata by name and class alone; include side like the bill. Synthetic duplicate identity case, not evidence a historical roster had this conflict.
1228 · Practice removal leaves dead records behind. Cadia's unit length and roster membership counted them as still available. Check successive removals, not just the first. Other Solblade chapters also need the Hive reserve validation.
1230 · Build-only mission selector had no parallel restriction on position restore. Added explicit check as a precaution, not evidence that public players ever had draft slots.
1230 fixture correction: five valid draft restores failed after release isolation because the offline marker suite had no room context. Declare its build room; keep separate public rejection/build acceptance test and avoid counting absent-room rejection as malformed-marker coverage.
1233 · A draft campaign may be playing a standard table. Check parent campaign flags as well as active mission on practice restore.
1234 fixture · first synthetic patrol lacked sq and parts. Use a spawned flight with markers for the recorded jump. No game change to hide missing fixture fields.
1239 · Baseline distinction. Bench sets bfgBench so hard193 returns false. Calling plain `sharp` does not inject the 2490 checkpoint193 entries used by the human-facing Hard captain. Correct references to Hard for bare Sharp runs, including Hive, Cadia, both convoy samples and 1220; diagnostics valid for that policy only. No balance flags lifted. Use explicit weights for both seats and label results as a weight comparison, not live parity.
1256 · Both captains were not stalled in movement. Test skipped Auto Remove during end phase; the old status told both to wait. Now identifies whose pick. Repeat with blast removal finished on a saved chart.
1269 · Duel removed ships but left the drawn base rings. Clear board marks as well as terrain on exit.
1273 · Changing exit(h,lost) left four tests searching for exit(lost); position -1 included unrelated imports. Updated maps1253, backup242, fresh1218, resume277. In phone play, matching 'default' tapped 'Saved + defaults'; use actual fleet name. Full width list under rail corrected.
1275 · Result exit activated replay viewer while lobby blocked non-menu input. Separate Exit (keep latest film) from Replay (release multiplayer screen before viewer).
1276 · Cruiser Clash allowed normal planetary support to spend leftover points and add random defences despite restricted muster. Guard both seats before allocating any planetary support. Regression: mirror the 540 vs 540 screenshot and retain Fleet Battle support.
1277 · 1276 guarded Clash but ordinary Fleet Battle could still grant support on a random world. Disable incidental support generally, separate from printed mission allowances. Optional variety switch stays last per shared task priority.
1300 · Refits and reset replaced the roster without its custom identity. Carry both title and copy key; include variant id in change tracking.
1301 · Prior autosave could forget changes behind an unfinished write if the editor closed. Keep latest snapshot per copy until dispatched, including after menu navigation.
1302 · Title comparisons could attach the working key to another saved fleet with the same name during rename. Use copy identity only.
1304 · Paired phone test displayed the preset name on the scoreboard even after picking a personal copy. Keep personal name local.
1309 · Lesson 5 previously bypassed Fast Fire, teaching a different interaction. Require actual setting and teach its persistence.
1324 · Awaiting a device write after deleting a practice slot interrupted immediate navigation in two tests. Start idle writes immediately, queue overlapping ones, keep navigation synchronous.
1325 · The 211-map review is a drawing review, not source certification. Keep both side execution separate from a victory-rule verdict; same-seed mirrored scores do not measure faction balance. Private menu check reached both simulated invitation options only. Two 51–56ms frame warnings at the battle log routine in one simulated phone; cause unconfirmed.
1325 audit: Hard summaries flush together, so one timeout flagged every sheet for missing evidence even though 210 Hard pairs logged individual games. Normal mirror disagreement is separate, not excused by missing summaries. Keep per-leg evidence.
1326 · Fan mirror trace The Trap: leg one consumes random stream in aiBuild menu draft, leg two goes directly to muster via bfgLists cache. Clear before every fan leg. Cold Passage Sharp traced toward corner instead of gate. Preserve partial batch records per pair.
1327 · Duel win credit still used old numeric list IDs after expansion. Use actual seat's fleet list. Old aggregate wins cannot reveal historical fleets.
1327 · recovery814's mock pending appeal omitted options required by resume33. Supply an empty list in the mock, retain damaged-data rejection in reopen1327.
1328 · Extended duel rosters discarded fits when joining order groups. Bind via unique fleetOf names before grouping. Check replay skin and profile.
1330 · Initial test used Crusade13 as Navy. Corrected coverage to IDs 1,3,4. Legacy rejoin fixture needed roll guard before turn.
1335 · Earlier dedup only remembered one duel; an older result after another settlement could count again. Added bounded history and delayed replay regression.
1337 · Missed full-health freight tags in pending hull display. Covered undamaged, damaged, lethal and overkill.
1338 · First balance run missing roster signatures; excluded, do not treat swapped pilots as reversed fleets.
1340 · Reconnect and timeout could both happen on one frame. Also 1336 menu tracking could retain removed controls after exit; clear both sets.
1341 · Rejoin Private used host setup; unrelated party members could hide the original rival invitation. Separate recovery route.
1342 · First test wrapper reopened recovery during the wait stage, causing a false failure. Only open it on initial entry.
1343 · Duel test imported the solo runtime after installing mocked seats. Ensure rows resolve to the paired test books, never press Back in a restore.
1345 · 1344 repeated outdated transcribed percentages without checking the newer schematic. Original plate and existing corrected JSON agree. Use plate before inferring placement defects.
1347 · Nested batches 1344–46 unnecessarily reran duel tests while working on Cold Passage. Retire passed checks by scope; consolidate affected tests only.
1348 · #9 generic draft equal points and roll-offs contradicted PDF 21. Corrected caps and sequencing, not the remaining scenario rules.
1349 · draft objective predicate initially returned undefined for mobile defences. Explicit boolean for ineligible targets.
1350 · simulated hull lacked bridge state, invalidating leadership. Set bridge to 0 for undamaged bridge in test.
1353 · Readiness fixture omitted opposing unit ships array, breaking standby iteration. Added empty array in test only.
1360 · standby test first fixture: second group remained on standby unexpectedly. Do not mark passed until resolved.
1360 · fixture omitted bridge:0, so Leadership subtraction produced NaN. Fixed test fixture only, no change to game dice.
1364 · do not equate setting a scenario key on a fresh game with completing scenario setup. #10 clock fixture had a 10 turn limit, full runs each played 8 rounds.
2026-12-17 · 1369 #24 test harness: both full runs completed but combined briefing/cap assertion failed. I required one common limit; 90056 uses separate attacker/defender limits in fan678 even when both 1250. Accept either representation if equal. Check other 9-prefixed scenarios before inferring a mismatch. Corrected assertion not rerun; briefing remains unverified.
2026-12-17 · #30 source discrepancy, not a demonstrated play fault. Evacuation transcript says Q-ships fire; original Magazine 4 p9 says fired upon. Recorded corrected trigger in briefing and comparison. Standard trial has no Q-ships; don't extend to other convoy variants without checking their sources.
2026-12-17 21:26 UTC · Priority summary omitted C Sharp tuning and E learned evaluation training despite both remaining in the detailed backlog. Restored as 9a/9b. No run status inferred. Future summaries: list labels, tuning, evaluation and search separately.

17 Dec 22:34 UTC · Sharp 1378 stopped in warm-up with bad result SEAT1 WINS. The original guard assumed every draw retained its original scenario id; campaign frames can select an episode. First exception lacked the id and score, so cause not proven. Quarantined partial snapshots, zero completed steps. Allow only explicit linked campaign redirects in the run copy, require eligible destination and finite score, print both ids and VP on failure. Watch for preset fleet identities and caps differing from draw in later export.
17 Dec · 1380 host picker: two simulated phone players, undefined captain name before profile available. Use Captain until the name arrives. Keep matching by player, not text.
17 Dec 1383 · My 1380 tracking flag also forced fighter-only presets on Protector and Custodian. Restricted that condition to Emissaries. Check unrelated consumers of reused scenario flags on future fits.
17 Dec 1387 · Chapter II: nightmare825 applied organs after placeUnit chose miniature genes, and used eight starting craft as eight glands. Moved fitting to muster; XR trial gives four, deployment still launches eight. Watch for late weapon replacements after placement and separate starting ordnance from capacity.
18 Dec 1389 · Ever Dream: 1388 gave the Eldar both a legend and a wing with independent retries. Now reference one three-use pool. Check other local/fleet overlaps when fitting guest commanders.
18 Dec 1392 · First phone play landed on Fleet Duel instead of recovery: the illustrated title uses its own multiplayer button. Wired that path too. Same-party fixture needed to pass its matched book, not null.
18 Dec 1397 · Multiplayer. Treated format buttons and alternating locks as enough; creator reports missing solo-style picker and Standard. v4370 used rule 4 and no Standard. Separate mission from size/length, give Standard its own schedule, preserve older books. Check Quick Play and guest inheritance alongside host.
18 Dec 1398 · Creator reports duel fleet picker unlike solo. Separate branch naming and optional list filter bypassed solo list selection. Use faction1249, solo list labels and independent custom/default toggles. Duel compatibility still restricts selections.
1399 · creator rejected 4 Duel choices. Avoid parallel hardcoded menus; compare visible keys for both room types.
1405 · Rename follow-up: front and spine still showed the subtitle after Battlefleet rename. Include both in future title checks alongside back, share, inside, menus and metadata; do not rename save keys.
1406 · Creator flagged cycling duel filters instead of solo popups. Check interaction as well as catalogue coverage.
1407 · Matched the scenario filters but left duel duration fixed. Review interactive parity as well as labels and account for order storage beyond ten rounds.
1408 · Creator identified inaccurate generated cruiser on phone page. It’s the right half of the inside spread, not the front. Use actual title render without redrawing. Old description also printed on back.
1410 · Standard phased captains but reused the forced group cursor. Prior resolver checks never exercised picking the last group first. Creator wants free selection like solo, not multiplayer-only alternating locks.
1411 · Cursor alone was insufficient: movement, leadership and fire still read the roster schedule. Empty public lists also offered useless paging.
1412 · Duel order cycling could silently replace a plotted turn while passing through other orders. CAP also intercepted friendly hull selection. Prefer direct picks.
1413 · Previously an explicit target could leave a hidden split in force. Show Split and replace on explicit hull pick.
1414 · Requiring party acceptance even for a named seat blocked same-room duels. Allow direct reservation; guard missing captain record on menu entry.
18 Dec · Removed straightRun import while a second caller remained. Check all consumers when extracting rules; restored.
18 Dec · Creator flagged repeated single-sheet checks during architecture work. Keep verification closed. Batch related edits, then one combined regression, not a separate test cycle per scenario.
18 Dec · First grouped XR script failed before moving hooks; first output is baseline only. Reuse baseline, require comparison against actual changes.
18 Dec · Renamed tally function left a bare reference outside call sites. Engine caught it; include bare references when renaming.
18 Dec · Moving Sharp's convoy escort weighting to sheet metadata left an absent hostage option undefined rather than false for 40111. Strict comparison with a boolean let the wrong ships influence the screen. Normalized the flag before comparison; keep the old false/absent distinction in mind when moving optional fields.
18 Dec · Setup refactor: four renamed convoy functions left as shorthand references in the practice interface; engine rejected those names. Keep the exported keys, bind each explicitly, include the practice interface when checking future renames.
18 Dec · Sharp bench required exact formatting of the winner label function. First comparison timed out with no new-build results. Replaced the text rewrite with explicit seat labels supplied by the bench and a ratchet guard; resume previous logs rather than replay completed baselines.
18 Dec · Optional armada flag evaluated to undefined instead of false. Numeric coercion made standby leadership NaN outside the Armada mission. Put a numeric default on the shared modifier, guard unsafe conversions, recheck only affected mismatches.
18 Dec · Comparison trap: golden.txt was not established as a green reference here. The differences on 4485 also occur on 4478 before this batch: Iyanden 5, Fleet 1, Assault 2, Navigate 1, Domination 1, Clash Line 1, Spaceport 1, Alien 2, Strike 1, Pelu 4, fan10266 2, fan40006 1, fan60005 1, fan60502 1, fan90056 2. 344 exact local before/after matches. Never re-record to hide drift; establish original revision, runtime and settings first. The older boundary regex also counted hook parameters named G as globals; count reductions alone are not proof.
18 Dec · Runtime identity: the command named node here reports v26.3.0 but identifies itself as Bun 1.4.4 via process.versions.bun. Do not identify a runtime by the executable's name or compatibility version. The old harness also inherited training variables and allowed a subset record to overwrite the full reference. Isolate settings, fail closed on incomplete seats and print the real runtime. This does not establish who recorded the old games or which implementation detail might cause differences.
18 Dec · The original global check covered G and globalThis but missed direct platform calls in dock setup. The mission now hands valid sites to a renderer and releases its markers through a returned cleanup callback. Keep a human placement contract; computer seats bypass those stars.
18 Dec, task 0. The contact contract omitted Tau Space (#41), which uses the hidden grid but returns before the convoy delay roll. I also included an old Slot test expecting the full 5/7 capacity on reveal, instead of one flight per real origin. Keep 3 for a legacy single decoy and 2 for the creator’s two-real-contact starts. Test old upper bounds explicitly, not by incrementing a smaller deployed count. No runtime or reference changes for either failure.
18 Dec · Sharp two-million restart: when rebuilding the isolated trainer I carried over on-demand warmup but missed the campaign-to-episode check, rejecting a valid seat result before checkpoint one. Kept that partial snapshot directory separate. Re-enabled declared episode/raid/corsair transitions with current eligible-pool check; second launch logged 10216 → 80111. Don't equate process start with a completed step. Fix the bench at its shared result validator, not an edit to the played rules.
18 Dec · #102: a correct early stop and Imperial verdict could still produce the ordinary “finds its way out” message in settlement. Check the ship record, notice and return die as well as the verdict on special losses. #160 Escalation source omits victory text; separate local scoring fallback from parent Cruiser Clash, do not present a guessed quote.
18 Dec · INFO preview: the first phone layout put a few words under the right rail and occupied an existing shortcut’s slot; move the card inside the safe width and put the button beside FILTERS. A click check read the child's own style after hiding its parent: use the parent or the picture to confirm dismissal, not the child's text.
18 Dec · Marker change: the old dev inspection list still referred to the two retired helpers. Update inspection exports with every rename; the offline adapter alone does not catch engine binding errors. The initial radius was also lost during fitting. Resolve the footprint at the shared base rule, not deployment.
18 Dec · INFO close test mistake: looking only for the child’s own display style cannot determine whether the parent card is hidden. Inspect the card or the resulting frame instead.
18 Dec · Mantis drive extraction: deleting a mission predicate still needed by movement scoring broke the dev build. Restored the binding. Reusing legacy save fields at new sites also increased numbered ship-field checks; moved their decoding into a one-way save migration. No relaxation of either baseline. Recheck affected integrations only.
18 Dec · Deployment froze on a missing effect step while placing the first Diasporex cruiser (both direct placement and tap). The shared loop called step unconditionally even though a fixed glow has no animation. Tick only animated entries; keep end cleanup for both. The observed stack identifies the consumer, not which producer. Retire turn947’s brittle first-line source splice in favour of actual turn starts.
18 Dec · Restored real turn start test: the unset result in a new game is undefined, not the null the old synthetic test supplied. Match the actual initial state without changing the game.
18 Dec · Colony setup boundary checker classified .fill() and pushing into a filter result as mutations across a module boundary. Use Array.from and a clearly owned array; no rule change, no checker exception. The consolidated run matched 344 reference outcomes; only the boundary check failed.
18 Dec · Antioc gate: default node invoked Bun again; reference check correctly refused. Use the installed fleet-runtime Node binary explicitly for reference checks, do not replace baseline.
18 Dec · #97 the forward bay helper left arc:front beside the all-round arcs. Avoid conflicting fields; check both, deck independence and unchanged core fit.
18 Dec · expedition check assumed a bomber option even for the Tiger Shark flagship of For the Greater Good. Require T in that case; keep B for Another Day.

18 Dec · Falling Down: independent bay entries counted only one launch. Use combined capacity and preserve side damage via deck map.

18 Dec · Paired launch entries also affected Ly’tan and Phase III Custodian. Test intact, both sides independently, total loss and restoration, not weapon entry count.

18 Dec · #56 split test previously injected plans rather than answering the prompt. Two-way collision immunity also cleared too early for three siblings. Exercise prompt answers and independent clearance.

18 Dec · #56 barrage payload displaced missile guidance. Test movement and later attrition as well as impact.

18 Dec · #93 Pilot preset had Custodian below minimum. Starking charge missed unit-based roster display. Check final fitted hull totals against displayed groups.

18 Dec · #93 Unequal printed caps need not mean unequal defaults. Keep equal matchup and separate printed-cap option.

18 Dec · #93 Opening comparison used unfitted builder costs; now reads the post-command totals.

18 Dec · #93 Script kept picker state; phone simulation got 920 without Sheva’s. Carry selection on the actual fleet instead.

18 Dec · Chapter rally draft duplicated marker contact arithmetic. Reuse waveContact.

18 Dec · Nua’ta: automatic human retry hid a printed choice. Preserve original dice in battle log.

18 Dec · #56 Marauder refit dropped captain from group price and did not apply Ambush Specialist. Preserve fitted price with captain.

18 Dec · #56 builder edits were replaced by mission forces. Fixed muster skips that picker.

18 Dec · #56 roster crash: local captain without fleet admiral. Deduct only the separately listed admiral from the matching group.

18 Dec · #56 I called 130 a mistake before checking Revival p11 against p17. The existing profile-first choice stands provisionally: 130 hull plus 90 captain. Deployment reached 220 without the roster exception.

18 Dec · Into Darkness and Comet assigned hull names after muster without captain abilities. Check edition as well as miniature and captain cost.

18 Dec · Hunter-Prey was asking for generic deployment and omitted the captain from the refitted unit total. Check named ships after refit.

18 Dec · Rendering terrain stopped at 24, below #77 maximum 36. Reserve separate overflow rows beyond chart overlays.

18 Dec · #77 boundary check caught raid state written inside sheet goals. Battle now owns the mutation, goals only decide eligibility.

18 Dec · #77 course evaluation used requested destination even when nebula stopped movement before the edge. Compare evaluated and executed paths.

18 Dec · #77 overshooting along a diagonal could credit an exit beyond the marked segment. Use actual intersection for game and AI.

18 Dec · Alternate activation entry omitted speed in a second initiative formula. Shared the opening calculator.

18 Dec · Activation audit originally omitted the live and local callbacks from the fixture; supplied both. Draw prompt previously counted the die already drawn and showed the preceding phase.

18 Dec · First duel choice batch left the decision engine disconnected; replay assertion detected absent cost ledger. Connected before continuing.

18 Dec · Duel recovery · duplicated restore literals risked missing future clock fields. Single constructor, paired identity check on result notice; no cross-room guarantee.

18 Dec · Timed notice showed the result without updating the returning captain’s rating. Shared deduplicated update; avoid overwriting later matches with a stale starting rating.

18 Dec · Timeout simulation: sampling initial Elo after either captain can trigger expiry is a race. Capture both initial values before hosting. 36 scripted receipt and 16 restoration cases passed; no real-device interruption tested.

18 Dec · Absence grace ran during mutual pause and could override earlier expiry after suspension. Compare deadlines together and hold both on pause.

18 Dec · Decision handoff at zero used to check only the incoming captain. Check both masks within the same activation.

18 Dec · A newer clock window suppressed the timer but let stale order controls through. Gate controls while catching up.

18 Dec · Alternate duel movement hits bypassed shared End; separate held losses from unprocessed firing damage to avoid double saves.

18 Dec · Misplaced held hull label inside dust constructor blocked parsing. Moved it inside ship label loop.

18 Dec · Duel snapshots omitted the damage track solo replays already used. Record it directly and avoid two writes per frame to held tags.

18 Dec · Duel finish thresholds and brace cleanup omitted held movement losses. Use one remaining hull calculation for both.

18 Dec · Subtracting only the number saved could leave a blocked weapon credited on mixed overkill. Track the source by roll position.

18 Dec · X labels covered movement but fire resolved in one step. Capture pre-deduction state for replay and brief live feedback.

18 Dec · Solo bag test borrowed the prior force-first test’s reordered fleet. Isolated it with fresh teams.

18 Dec · Phone watch view: INFO obscured the rerolls and Pause clipped the active die. Separate the bag row below controls and move rolls away from the report.

18 Dec · Adjusted duel bonus draws previously consumed both a bonus and a group without a choice. Separate pass slots from completion counts.

18 Dec · Adjusted duel previously skipped solo opening choice and compared unrounded averages. Share gap calculation.

18 Dec · Opening-choice audit expected null rather than absent prompt after selection. Correct test only.
18 Dec · Duel phone: long Clash names wrapped across timer, Actions covered DRAW and local pick said Awaiting rival. Compact team names, bounded header and pick ownership; shift dice clear of Actions. Inspect both sides at decision and after tap.
19 Dec · Duel rank ties had skipped solo group and commander leadership and did not reverse the final tie for firing. Check equal rank with unequal leadership both ways and retain old order books.
19 Dec · Reversing the comparator was insufficient: firing rolled fresh ties and recalculated fleet averages after departures. Test fully equal ranks and removal of the highest-ranked group between phases, including reconstruction.
19 Dec · Duel dice-off skipped admiral decisions after a tie; test two successive ties with the same trailing captain, separate votes and payment in both force and redraw.
19 Dec · Duel Champion applied min(9,Ld+1) even above 9. Match solo by incrementing only below 9. Test after Force with and without fleet retry funds.
19 Dec · Duel header reported only flagship funds; ship rerolls visible only on eligible orders. Keep separate C subtotal including committed Force deductions, never subtract twice after payment.
19 Dec · Duel Actions overlapped lower edge of Pause in simulated 390×699 Standard, short layout also put it up beside Leave. Offset below timer instead.
19 Dec · 844×326 Dice Bag opening: third status row touched Pause, and a five-choice picker had only ~30px per row. Compact the header and use two columns for group picks on short wide screens.
19 Dec · INFO covered first landscape course; reserve the rightmost 79px of that row for the reference button.
19 Dec · Landscape HUD edits saved: compacted status/header and two-columned group choices, moved Actions clear of the left choices, and reserved the first course's INFO space. Simulated two-seat 844×326 play reached group 5; no layout assertion or handset validation, so check both columns, clock, INFO and Pause on a physical landscape phone.
19 Dec · Wide duel firing inherited portrait bottom offsets for Split Fire (in the right target column), Nearest and Reset, while Waves used a separate offset. Reserve one non-overlapping central strip above the hint. No change to which orders are legal.
19 Dec · Split allocation shade at layer 98 covered the ticking duel timer at layer 20. Raise timer during allocation/review, reserve its own safe-area row, apply compact button type after shared defaults. No change to mutual pause or elapsed-time rules.
19 Dec · Split review was skipped on the frame of the first captain’s pause request. Keep it drawn while awaiting agreement. Freeze remains mutual; no time or activation reset.
19 Dec · Split verdict was buried after long End totals in clipped status; show group, test vs Ld, pass or nearest fallback and hits before saves first. Test harness now includes extended book reader.
19 Dec · First paging change built pages but status still consumed full log. Connect at status fallback, leaving scenario readouts alone.
19 Dec · Split hits previously reported only after shields but before brace. Track split sources by original pending index alongside kill credit so interleaved ordinary fire cannot steal a split save. Through counts are not net HP after overkill or criticals.
19 Dec · Multi-group split details were retained in the saved End log but exceeded the short phone replay panel. Expand recognized complete records into two-line dispatches on playback only, leaving unmatched older logs intact.
19 Dec · Simulated landscape archived film left the report centered across the battle table. Pass actual archived banner and log handles instead of relying on text/style matching before first replay frame.
19 Dec · Mission objective text masked live split reports. Alternate up to two pages with the current objective in the same row. Keep ordinary duels unchanged and ignore stale pages after log replacement.
19 Dec · Blast numbers were pointer-transparent: direct label press unavailable even though nearby board taps were handled. Give labels their own press and keep board fallback.
19 Dec · Overlapping world labels: aiming at 6 recorded index 6 (7). Add a compact exact-number row during the active choice only; keep map taps for isolated markers.
19 Dec · Marker label cleanup ran inside the picker, after the mutual freeze early return. Move cleanup ahead of table exits so paused buttons do not remain on the board.
19 Dec · Clock result left a stale partial clearance draft in the backup. Clear on terminal result and guard marker input independently during reconnect grace.
19 Dec · The mirrored duel verdict treated every code above four as a rival concession, including disconnects. Preserve reason and perspective on both receipts. No scoring rule change.
19 Dec · Shared confirmation flag survived pause/resume. Clear on clock votes and changes of mutual pause state, including when the other player resumes.
19 Dec · Wall time alone did not expire confirmation within eight simulated seconds in active or paused play. Bound it by room time as well. Match timer remains wall-only.
19 Dec · Pause transition guard skipped reconnect grace. A quick drop could transfer an armed confirmation to another screen. Check the signal transition before early returns, including direct seat replacement.
19 Dec · Signal loss header counted down 60 seconds even when a running clock would expire first. Use the deadline already chosen by lostSignal and identify the clock. Remove the unconditional 60s promise on resume.
19 Dec · An original or replacement seat arriving on the first frame after expiry could skip the disconnect check. Resolve observed deadline before rebind. This is local observation, not authoritative network adjudication.
19 Dec · Unexpected live seat removal sent captains straight to selecting=true, bypassing the Resume prompt on the multiplayer entry screen. Return to the prompt rather than auto-enter selection.
19 Dec · Artificially advancing both live balances left both captain backups at 300:300. Clock sync only updated the backup if the live field differed. Compare each destination independently. Synthetic divergence, not proof of live network frequency.
19 Dec · Matching-clock recovery assumed equal order counts. Standard locks the waiting seat automatically; unequal counts are normal. Recognize only the expected active/passive pair for the saved phase, not differing shared End or alternate counts.
19 Dec · A six-word archive length never established delivery. Recovered wins bypassed duel/faction counters; a captain already waiting also missed a later rival receipt. Share basic win posting with live results, retain unread state by match, check archive fields and displayed outcomes separately. Clock checks now included in the architecture batch.
19 Dec · Receipt fixture called the live rated-only helper directly for unrated scenarios even though snapshot excludes them. Mirror that exclusion; keep the two recovered attempts and the zero credit assertions on both paths. First paired check ran against the preceding save, not the new unread fields.
19 Dec · Sharp matched-trial preparation: I checked the new tuner on current battles, but the locked reference runs epoch 208. That older campaign setup lacks the playedScenario field. Reusing the current-only handoff would reject valid episodes under four scenario wrappers. Guard a reference adapter by both game digest and epoch, and require real frozen campaign fixtures before a long comparison. No change to the active run or live campaign rules.
19 Dec · At the epoch 210 10k checkpoint my first receipt reader rejected step 3 index 151 because it required every skip to have a keyed battle limit. The worker can instead abort during scenario warm-up. Keep counted games grounded in the ledger, and distinguish unkeyed warm-up inference from keyed cap evidence. Do not silently attach an unknown cap to a battle.
19 Dec · The 10k receipt could infer a warm-up only if the draw itself was among the one in ten logged anchors. At 12k the skip at index 26 is in draw 5, not logged. Reconstruct from the pinned pool and seeded order, compare every available draw anchor, and keep warm-up evidence distinct from keyed battle errors. Never count a campaign selector as an unplayed independent battle.
19 Dec · The small pilot sample did not expose campaign budget mismatches. Applying the normal exporter to every first-nine-step recording stopped on a 1,975/1,970 muster with 800/800 caps at Crown Belt. Raw archive scan found six records across three keys. Separate label integrity from training eligibility, hold both versions aside and never use final deployed points to patch a starting budget.
19 Dec · Sharp recording: the campaign can replace both lists between initial draft and battle. The writer fetched the scenario and limits after the handoff but priced the draft. Budget provenance has to follow the chosen chapter even where a stale number happens to fit the limit. Check team, list, hull identity and chapter separately; never substitute a sum of surviving hull points.
19 Dec · Reading the chosen lists on the first recorded turn failed the Crown Belt identity guard. Observe them directly before launch, after the campaign and sheet choices, and compare their list IDs again with the recorded fleets.
19 Dec · Prior duel clock arbitration sorted only on revision and start. With equal stamps and different balances each captain could keep their own result. Exercise both argument orders with unequal remaining times and a wake past two distinct deadlines. Test authoritative time separately from matching screens.
19 Dec · Clock test setup: sampling the room separately at startup yielded different starts two seconds apart. Both screens chose the earlier start (65:21), not the expected same-second tie (40:95). For an exact tie share one sampled second and check both inputs first.
19 Dec · First timeout simulation advanced only 3 room seconds while 13.5 simulated play seconds passed. Check for the actual room second before asserting a wall deadline.
19 Dec · Solo command loss cleared other officer pools but skipped the Champion; its squadron lookup only tested whether the ship was alive. Check both depletion and lookup, including stale records, another leader in the same formation and shared End timing. An order must not borrow a dead officer’s remaining retry.
19 Dec · Historical pilot audit exceeded Node's heap when processing the full 13-step archive. Bound its temporary gzip input to 12 recordings per file and use the larger audit heap; never pipe the process through tail without pipefail (lost the error status).
19 Dec · Commander coverage: initial fixture generator allowed only homogeneous escort groups and missed Crusade rank 2. Include mixed escort wings and fifth capitals before judging fleet feasibility. Rerun the affected contract only.
19 Dec · Fleet Duel raid modifier read the first enemy ship, valid only for homogeneous fleets. Mixed secondment requires per-wave source, even when several raid one target. Keep fleet command eligibility distinct from crew rolls on non-command ships.
19 Dec · Strategic Commander: preview priced the same officer for every escort in the squadron. Charge at formation level, check the 1,000-point reference with a capital and an escort officer independently. Initial Gothic escort fleet falsely cost 1,090; the 344 reference battles passed but do not cover duel setup.
19 Dec · Gave the Navy secondary commander to only one editor, then described networking as the reason for the difference. Network play needs synchronized orders, not different prices or officers. Compare the same saved fleet in both modes, including points, remaining rerolls and command loss. Do not infer full parity from this one officer.
19 Dec · Shared muster: first reference replay invocation hit the Bun alias; use the installed real Node for golden. The first refit comparison tried a non-list upgrade; the single player validator correctly rejected it. Keep illegal refits negative. Single player mine conversion removes launch bays from the fitted profile, so multi player must take mine strength from the converted deck rather than looking for a bay afterwards.
19 Dec · Moving strategicList from the two-player script to shared rules left the isolated legacy Chaos unpack fixture without the imported Navy predicate. Bind the real exported helpers in the test. Keep replay titles as storage keys, not display names.
19 Dec · Mobile ARCS: the projected hull accepted an active finger but the gunnery overlay explicitly excluded touch until release. Check during a drag, not just the locked endpoint. A pinch must cancel course picking. Multi Player's chart only drew the destination circle during movement.
19 Dec · Used the zone normal as a mandatory heading even when setup allows any direction. Separate zone placement, compulsory heading and a player's deployment bearing. Test actual committed yaw, not just preview graphics.
19 Dec · Shared-command audit contained both the stale positive illegal-refit attempt and its replacement, duplicating declarations. Retained the corrected negative check and valid mine conversion; supplied the empty restored order book for the new heading assertion. Both captain views passed. In the touch replay, the heading bar moved before the chart sectors refreshed. Attach live sectors to a moving layer.
19 Dec · The shared muster calculated every row but made only 20 add buttons. Both long Chaos lists lost all four native escort entries. Size to every roster including three possible Inquisition attachments. XR07 lines 261,274 (GitHub BFG) 2–6, Idolator 45, Infidel 40, Havoc 35, Iconoclast 25. No roster changes.
19 Dec · Chaos: smaller fleets kept the mandatory officer after downsizing, with no obvious dismissal except cycling ranks. Expose REMOVE separately. Threshold itself already checked 750, not 500.
19 Dec · Editable understrength enemies could count toward trophies. Gate at muster, never on surviving points or the player's fleet.
19 Dec · Multiplayer filtered saved fleets through the old five-formation editor before opening the shared builder. This also hid incomplete custom copies. Separate the right to edit from the check to enter a battle.
19 Dec · Mobile Lock On lost the normal helm confirmation because zero-turn paths used the secondary MOVE planner with arcs on and moved immediately with arcs off. Use an exact heading at the helm instead.
19 Dec · Gold reach ignored edge clearance and formation. Dashed pivot lead-in looked like selectable stops. Off-axis Lock On was already projected straight, not a forbidden turn.
19 Dec · Come to New Heading shaded the sum of two turn angles at one pivot and previewed an automatic path rather than the actual dial. Intermediate pivot check also used fixed 6×4 half-extents rather than current bounds.
19 Dec · The starter roster omitted War Shell where the owner default included it. Compare the saved default itself, not just the multiplayer starter.
19 Dec · Changing a gun target cleared the independent Nightmare target. Check both selection orders and wave aim, not just direct resolution.
19 Dec · Matching only fleet building left two different battle layouts. Share control styling at source; check actual play, not just muster.
19 Dec · Maximum drive preview could label a conditional exit as certain. Say EXIT RISK, keep Set Course, and draw each planned segment.
19 Dec · Sharing only the final editor hid four redundant steps. Check from Host Public, not from the editor.
19 Dec · Pre-map rotation asked captains to choose headings blind. Check timing as well as available actions.
19 Dec · Scenario input cache missed point button, and hidden state called a helper before declaration. Check resulting book cap, not just a successful pairing.
19 Dec · Both Tau tabs concatenated the Empire list, exposing Custodian to Merchant. Check reverse leakage, small fleet and refit pools as well as starters.
19 Dec · Removing cross-division Tau rows also shifted shared ally positions in serialized multiplayer rosters. Compare the last published catalog before shrinking any list; keep removed indices retired.
19 Dec · Diversions AI selected Metis, then Standard subjected the choice to generic combat valuation. Check action acceptance after scenario target selection, not just the approach.

19 Dec 2026 · Sharp 210 sample · 80102 Gunnery Practice. Source specifies solo, one cruiser vs asteroids. All ten recorded last positions held 22–38 ship entries. Do not interpret the 1/10 attacker score as duel balance. Source phrase recurrence check across the other remaining fan documents (solo/single-player/solitaire scenario) including this one: ['fan80102'] . Not exhaustive. Root cause and dev status unverified. Next: inspect selection and setup before using results. No training change.

19 Dec · 80102 follow-up: fan678 n31 explicitly states “Generic fleet trial only”; substitution exclusions didn't cover it. Source Book of Nemesis p57 solo. New Sharp pool and explicit fixtures exclude it; exclude from new learned exports with separate count. Keep feature indices frozen for old pairedBudget receipts. Check for other print-only goals in future eligibility review. No retroactive corrections to existing samples.

19 Dec · Sharp training scope recurrence: another 19 sheets with print-only or generic trial labels entered the eligible pool. See printTrials.md. Hold those IDs for new draws and exports, preserve index order, audit/soloDrill.mjs checks catalogue recurrence. No claim all remaining sheets correct.

19 Dec · Draft settlement recurrence (audit/draftVerdicts.mjs): 160 scripted finishes across 20 held sheets, without objective interactions, all followed ordinary VP. Retrieval (no holder) and Points of Interest (no completed contacts) should draw even when a cruiser dies. Perimeter explicitly replaces VP: 2 per destroyed capital, 1 per cripple, plus hulk and tech scores. Recorded A/D 177/316, 107/1047, 299/1130, 173/560; don't infer attacker skill or reconstruct proper winners without objective state. Keep future exclusions. Not evidence of failure for sheets whose main verdict uses VP. No runtime fixes claimed. Regression probes must change when bespoke scoring lands.

19 Dec · Hard search flicker report. Live frame had no search guard, and trial effect pruning could touch live effects. Isolate temporary effect lists, block trial frames and recording, detach nested display coordinates. Exact device trigger not established. Check repeat with busy battles and replay capture.

19 Dec · Replay exit report. Verified label gap: phone showed only ✕, desktop named destination, neither said Quit. Original failure to see it not reproduced on creator hardware. Label shared replay transport QUIT / QUIT REPLAY, fit actual speed count and raise playback layer. Recurrence: check phone override, archived films and result playback.

19 Dec · Replay audio: confirmed snapshot format omitted combat sound events. Save optional bounded clip names/gain/rate for new recordings; only local sound catalogue on playback. Preserve old hit/alarm/destruction and infer movement in old films. Check split log duplicate, ending copy, search exclusion and paused replay. No way to recover exact missing old audio.
19 Dec 2026 · Hard frame audit: intermittent zero simulated frames. Original ships 63.25 cm apart allowed successful All Ahead Full to bypass course search; failed run did not record order. Set fixed seed and 44.72 cm separation, assert actual trial motion, live frame identity and no scene query or clock advance on frame calls. Repeat passed (64 rollouts). Check other forced-search fixtures for sprint eligibility; no gameplay fault established by zero samples.
20 Dec · Perimeter 90006 draft verdict: prior 8/8 ordinary fallback superseded by explicit capital/squadron losses and hulk-state scoring. 144 synthetic results and 20-draft regression. No live salvage test: missing printed zones, full hulk interactions pending. Check similar no-VP sheets separately.
20 Dec · Online test adapters lacked spawn/enrollment and turn/map controls after deployment changes. Stub only in fixture; not evidence of a live reconnect or invite. Draft setup must account for pre-placement off flags; corrected egg-carrier candidate selection. No live proof.
20 Dec · Gunnery draft startup: scoped leadership table unavailable after muster; retain minimum while building ship. Headless one-cruiser start reached movement. Still needs true play through weapon selection and six turns.
20 Dec · objective total moved to pure module; stale import caught on dev reload, switched importer to new module. Recheck route from clean load. Full reference gate needs real Node, not the available alias.
20 Dec · Gallery traversal froze at Victory: profile name resolved to scoring module rather than renderer. Use the same default victoryHull247 as placement. Scanned all catalogue properties for schema and mesh/model exports; no second missing schema.
20 Dec · Imperial BC family drift: Mars, Overlord and Armageddon still used navy244; Dominion and Cardinal models were shorter with earlier stern assemblies. Regenerate from the same Mercury source, checking both Armageddon prows and carrier vs gun fittings. Gallery faction lookup picked the first fleet allowed to take a hull, placing Chaos, Eldar, Ork and Tau vessels with Rogue Traders; use home factions for browsing, no roster change.
2026-12-20 · Gallery: index appended raw variant keys and viewer printed model IDs (verified in code); stale page reported undefined label, not reproduced. Share captions between views and refresh stale gallery data. Check new variants for unique readable names.
20 Dec · Gallery comparison confirmed old Lunar bridge and low silhouette vs Armageddon. Replace five Imperial cruiser classes and both Nova fits. Avenger also reported too flat; rebuild both fits. Check shared sizes and gallery before extending to other grand cruisers.
20 Dec · Avenger engine seam reported; shoulder ended before drive casing (8.38 vs 8.51). Extend backing and collar on both variants, check side profile and underside when reusing.
20 Dec · Vengeance art: wider hull transform enlarged the lance barrels too. Reuse Lunar cone dimensions and undo the hull scaling locally, both fits. Check fitting scale separately from hull scale on future grand cruiser passes.
20 Dec · Inherited empty lance step on all Imperial grand cruisers. Remove the three raised panels with the mounts, verify deck under bridge separately from clear foredeck. Escort shells had shallow depth relative to beam, measured at deck excluding towers; adjust shared Navy escort proportions.
20 Dec · Imperial cruisers and battlecruisers: creator screenshot shows retro wings obscuring angled side panels. Lowered wings on all 15 matching hull variants; check full panel visibility from side and above after later drive revisions.
20 Dec · Retro mount clearance: previous check excluded grand cruisers. Avenger screenshot shows overlap. Lowered both wings across all six, check panel bottom against wing top on each family.
20 Dec · Avenger screenshot, underside cones embedded in backing. Revised all six; check underside after hull depth changes.
20 Dec · Retro-wing height: dropped below side detailing at cost of drive alignment. Creator rejects low position. Remove slanted plates instead; check main drive bank midpoint against both retro axes across all families.
20 Dec · Escort engine colour inherited blue window glow. Split out exhaust material using Lunar lantern values for all seven patrol fits; check rear view against capital ships.
20 Dec · Firestorm used ice-coloured lance cap on prow. Check weapon and window materials separately; underbow metal mount now replaces old face fitting.
20 Dec · Escort dorsal cannons read as laser lances after applying barrel collars. Refer to mini185 twin macro drum; separate dorsal macro and lance styling. Check paired Sword mounts and Firestorm underbow contrast.
20 Dec · Sword and Firestorm shared all hull features. Separate by shoulder armour and tower silhouette. Compare in gallery at equal scale.
20 Dec · Sword bridge: double mount top .404 vs front sill .303; the single mount bridge height hid the glass. Raised Sword alone by .159 on an extended plinth; check the sightline over the highest gun from the bow.
20 Dec · Sword: raising the entire assembly preserved the unwanted chapel. Restore height and omit lower middle nave, windows and roof. Check front silhouette.
20 Dec · Sword: full-span roof read as pyramid. Separate the spire foot from the bridge perimeter; check side and front proportions.
20 Dec · Sword spire too tall over isolated small bridge. Shorten without widening spike and build out sides and rear instead.
20 Dec · Sword side window sills .431 sat below gallery tops .4635; shortened to start at .475, same apex. Check side sightlines when adding galleries.
20 Dec · Sword: octagonal base read as circular on square tower. Match shaft and roof footprint to tower; check new peaks against side glass.
20 Dec · Sword and Firestorm: before views showed vertical brass bars projecting past the sloped prow and side strips poking through lower armour. Remove protrusions and orange bow trim on these two only. Inspect oblique as well as axial views.
20 Dec · Torpedo pods read as missile turrets; check flushness obliquely as well as from front. Removed pods on torpedo cruiser sculpts and used armour-following ports on procedural hulls. Do not apply to cannon fittings.

20 Dec · Battleship wing stations accumulated a four-bay offset on successive exports. Isolate selected vertex arrays and assert retro position relative to stern for every fit.
20 Dec · Rear platform ended short of the bridge footing. Check the aft edge of the trim against the foundation as well as turret clearance.
20 Dec · Imperial battleship stern. Screenshot and mesh confirm brass roof; roof ends at 2.53 below windows at 3.3. Side arches overlapped belfries instead. Replaced crown with continuous navy casing and constrained both rows to open spans across shared fits. Check tower bounds whenever relocating glass.
20 Dec · Confirmed additional defect: retained Avenger brass strips at y 3.597–3.703 projected over lower tower glass. Removed from shared battleship build; check outside old bridge footprint too.
20 Dec · Orange crossing upper towers: blend continuous brass and luminous bands into navy structure on 15 Navy cruisers/battlecruisers; retain individual arched lights.
20 Dec · Preview caught reversion to earlier prow on eight torpedo hulls. Source recessed-port versions before processing bridge trim.
20 Dec · Armageddon screenshot, cruiser/battlecruiser family: recolouring left tiers crossing side towers. Inset tiers, join roofs to walls, check gun height against lowest frame rather than centre of glass.
2026-12-20 · Light cruiser dorsal mounts. Verified: old twin base starts at 1.02 over a .94 prow, barely reaching back to deck edge (z2.90 vs 2.915); optional lance axis z1.35 right on step lip 1.364. Seat twins on full deck, lance on step centre. Check mounts against deck bounds on future hull resizes. Exact creator objection unspecified.
2026-12-20 · Endurance image: chapel resize pulled cone tips toward centre without moving bases. All 12 light cruiser variants: replace cones with bevelled buttresses centred on pillars. Check partial transforms around neighbouring geometry in future.
2026-12-20 · Defiant screenshot after resize: sloping deck. Vertex cutoff at z -2.49 moved only aft ends of the bridge platform and outer edge of last pillar. Resize reverted. Future stern changes must isolate complete components across all nine fits.
2026-12-20 · Inboard drives: first build caught the outlets but not the disconnected front rim vertices. Explicitly include both rings and check the root diameter as well as the nozzles on all nine fits.
2026-12-20 · Prow ornament on sensor battleships: lower gold relief reached y=-.110 where receiver casing rises to +.053, crowding the join (overlapping height ranges, not proof of every face intersection). Moved five emblem parts and twelve side trims up the rake. Check both source hulls and all three linked variants for regrowth.
2026-12-20 · Emperor/Oberon sensor prows: creator reported a second clash, the upper cannons. Old turret roof y=1.8605 across the first dorsal battery's forward path (axis 1.717, lower rim 1.602). Lower turret, shorten corner pinnacles and check highest point ahead of the dorsal muzzles across both meshes plus aliases. Not a rules change.

2026-12-20 · Hero first in-game closeup: depth warning at the drive/flight deck area on the standard hull. Check coplanar panels on all four fits.

2026-12-20 · Hero: depth check showed the inner engine core and casing shared their entire end cap, plus flush faces on the adjacent launch pod. Inset cores and stagger collars and pod edges in all four fits.

2026-12-20 · Tau ship models: gallery Tau Escort still referenced the old Castellan mesh after replacing it, so the first comparison could not run. Switch the secondary entry to the same imported hull and check the escort family for additional old references.
2026-12-20 · Visual feedback: etched joints, repeated vents and small trim made Tau too busy (dev, Emissary ion on screen). Reduce to broad forms and functional equipment across the new Tau ship series. During rebuild, Protector panel variable went with the seam list and stopped the export before any hull replacement. Use the outline directly. Check full batch against prior silhouettes; degree of simplification is a visual judgement, not yet accepted.
2026-12-20 · Tau batch: slimmer ion muzzle briefly reduced Dal’yth's tip-to-tip beam by .00284 m. Restored outer radius across the shared ion fit. Station repeat export matched a four-value rules row as well as size; assertion stopped it before write. Match three dimensions only. Verify both widths and preserved four-value rows on regeneration.
2026-12-20 · Simulated portrait gallery: Security Orbital top gun partly behind title because GLB pivots at foot. Center both station spindles under rotation. Check through Tau → Stations → Next. Tau 32-file silhouette recurrence completed (length & width within .001 m, model references verified); no combat tests.
2026-12-20 · Phone gallery reported coplanar pixels on Dhow and Stronghold; Citadel stern view showed a clipped drive bank, Bastion flank armour came too far forward. Shifted Dhow side panels out, narrowed inner ore scaffolding on Stronghold, moved Citadel bells aft and trimmed Bastion sails back. Check cross-sections of layered hulls against supports and broadside ports when applying similar designs.
2026-12-20 · Eldar art batch: Void Stalker spots referenced a trailing tip local to another function during export (NameError before any model was switched). Read adjacent rib directly in pattern loop. Check all 11 fitted files together, including the one patterned sail class. No gameplay change.
2026-12-20 · Side render of exported Corsairs: single-sided proof renderer culled upper membranes; no claim about in-game culling. Gave both faces thickness, narrowed oversized root webs, moved ordnance cowls behind launch apertures and separated Aconite centre barrel. Verify from side and above.
2026-12-20 · Cardinal rework: the bottom of the existing underslung fore turret defined the previous extent. Removing both turrets for the stepped upper pair shortens the model vertically unless the new lower cutwater is carried down to that datum. Keep checking dimensions rather than letting model-height scaling rescale the entire ship.
2026-12-20 · Cardinal first blade proof: red and brass top sheets at identical height; flicker flagged over the beak in the overhead angle. Separate the upper rim from the underlying red course, including the flat tip. Model-only batch: loaded hashes and dimensions checked on 12 light cruiser skins, fort and Cardinal; sampled images including seven escort fits; not battle testing.
2026-12-20 · Heavy escort art: Hunter first export cut holes in the most recent steel piece (cog ring) instead of the nose. Side view hid the error. Use nose extent to identify armour and require interior faces; lift the battery for forward clearance. Inspect along the firing line too.
2026-12-20 · Mars profile: level lateral retrothruster wings and downward bells were present; missing the separate raked ventral fins below the bridge. Compare the entire negative silhouette in side elevation, not just the end being changed.
2026-12-20 · New Mechanicus light escort marks: initial position beneath the retro cylinder meant a clear face from the bow quarter but blocked eye and jaw in profile. Moved forward on the shoulder on all five. Review the physical relief in profile as well as the overhead view. Chaos 14 fitted hashes, dimensions and side profiles checked. Mechanicus 22 fitted files checked for matching dimensions, cog material and hashes, cruiser nose selection and both faction and upgrade selectors checked. Not a battle, replay or publication test.
2026-12-20 · Despoiler: prow upper flight deck and top tube row were partly concealed by the first chin. Raised the beak underside over both fits, set the launch faces below the armoured lip and stepped the three dorsal lance mounts to clear one another.
2026-12-20 · Rogue Trader art, initial Galleon / Line. Gap beneath raised dorsal guns in side views, before final generator revision. Extended foundations and moved tubes out of prow armour, rebuilt the shared turret family. Check the underside of elevated mounts against actual deck height and look head-on as well as side-on. Not a combat finding.
2026-12-20 · Vanguard art. A merged line retained the legacy mesh entrypoint alongside the model; engine reported both competing geometry and undefined chapter. Removed the stale function only. Check for model + mesh exports on all batch keys, not syntax alone.
2026-12-20 · Xenos Cutter repeat of Vanguard merge after bulk asset write; engine reported stale warrant mesh. Remove only the duplicate line and scan all models in the batch for dual definitions.
07:45 · Same merged legacy line on five convoy wrappers after the local batch passed before merge. Strip the superseded warrant call on those too; inspect the merged save, not only staging.
07:46 · Marine studies/line ships · three-quarter view showed two gold spars crossing lower torpedo mouths. Move both outboard of all six exits, stop by nose, carry forward spires on their own shelf, and advance the Venerable collar clear of the end casemate. Art only; inspect all variants sharing those parts.
2026-12-20 07:50 UTC · Dark Eldar model install: six merged wrappers still had obsolete weave functions. Removed those lines. Isolated renders showed gun and torpedo mouths obscured by outer casing; shortened it across the batch. Shroud uses different parts. No battle test.
2026-12-20 · Cairn inspection: first isolated view showed the green pyramid strips hidden within each step. Moved the strips past the dark edge. Other model in pair (Scythe) uses exposed copper insets instead.
2026-12-20 · Cairn: creator reported pan shape. Prior isolated view shows round inner arc and extended aft stem; replaced with tapered lunar horns and inset tomb. Shroud elevations show separate spars so do not transfer this correction. Creator verdict pending.
2026-12-20 · Ork stock models: eight stale merged mesh exports prevented replacement. Removed only the leftover forge calls and checked the full eleven for competing definitions.
2026-12-20 · Imperial Navy art: creator corrected the mirrored Mars underside pass. Single centerplane for the 15 paired GLBs and Relentless, plus grand and battleship additions. Checked tip centering and horizontal bounds on 29 GLBs. No battle assertion.
2026-12-20 · Iconoclast: treated dorsal silhouette as paired tall stacks; compare overhead and profile to catch mirrored fins.
Ark: changing lance pitch without changing housing pitch left each barrel off-centre. Share origins between ports and barrels and inspect the close broadside.
Ark correction: wrongly changed the approved boxes to preserve equal pitch. Preserve original boxes and centre each barrel in its own box.
2026-12-20 · Caught Marine paint leaking onto Chaos Relictor during combined export. Isolated materials and regenerated the battleship.
2026-12-20 · Creator relayed Claude’s room line 86. Ship data additions exceeded 2,000 characters (f86829e6; Claude split three at b038d44b). Later SIZES grew again; split and verified count back to seven. Keep new data tables on short lines, including generated additions; break at entry boundaries. Do not raise the baseline. The earlier training bookkeeping quote was unrelated.
2026-12-20 · Gallery: decoy502 passed rtmonitor but the stock yard defines monitor. Corrected the key; monitor remains placeholder. Also misread the light cruiser wing exclusion as a request to add wings; restored all six pre-wing fits, not other hulls.

2026-12-21 · Campaign return. The new appeal handler replaced the working list even outside direct career entry. In career565, the captain's draft chose Bastion but briefing read the replacement (Morrow). Restrict automatic post-appeal planning to direct campaigns and preserve the working draft identity. Campaign records remain copies. Also guard scenario filter tags on first use (observed only on picture replay). No inference of prior live loss. Recheck returning-target and appeal paths, not the completed reference games.

## 21 Dec 2026 · Campaign map provenance · open
The 12 Dec sandbox was recorded as my own map; the later title register exposed its targets with no provenance. A successful Geth/Bastion trip does not establish that Gothic sub-sectors exist. Evidence: game.js systems/routes, both charts and the single opening pair vs Remastered pp.161/177/190. No claim of an observed player loss. Keep operational checks separate from printed-map checks. Check the title, skirmish enlistment, briefing, control, assets and restoration together before any replacement. Never reinterpret an existing save’s indices as a different map.

## 21 Dec 2026 · Campaign territory after a battle · open
Read-only checks reproduced wrong-system control. `settle91` awards a defender another location on an ordinary defending win; its fallback can also substitute the first adjacent site instead of the recorded site. See campaignMaps.md for two ordinary and two injected outcomes. No natural human loss observed. Future correction: test attacker, actual battle site, valid ownership, adjacency and verdict together, preserving special exceptions; cover both directions, neutral territory, raid, draw, appeals and resume. Do not edit old holdings on inference.
21 Dec · Task 9. Campaign map audit reproduced winner-based substitution and transfers to defenders. Raider location was overwritten with hidden base at plot start; base loss removed optional faction. Correct attacker and site at settlement, separate search from ordinary raids and base loss from faction selection. Keep printed chart availability and neutral-site repairs separate; no inferred source approval.

21 Dec · Printed campaign. Gauntlet in both directions returned no Ork detachment in simulation and the player-facing briefing refused launch. Registered Ork squadrons were independently legal. Filter ineligible types before the capped search; score all single groups first, for other missions too. A blocked chapter is not a completed campaign. No save conversion.

21 Dec · Rival ledger: class-only matching after muster could give identical ships each other’s scars and training. Code finding, no live incident established. Pass IDs through fleet creation; test reversed identical hulls and loan exclusions.

22 Dec · Reporting: summary omitted Tuned roles for Macharia’s End and Starblade VI. Restored roles there and highlighted all 62 in headings. All matched simulated outcomes; causes unproven. Keep roles in summaries too.

22 Dec · Diagnostic text. Previous 400k speculation could assume absent mechanics, e.g. detours by a Chaos Space Hulk in 60501. Selected rerun shows no such class and the sheet lists its win as missing. No implication about all fixtures. Report now separates the source, simulation and replay, and prioritizes validating actors and goals before policy changes.
22 Dec · Deployment report · special openings bypassed human placement. Manual zones based on XR14 Set-up; check other scripted openings separately.
