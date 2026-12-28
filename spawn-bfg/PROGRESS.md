# Battlefleet · progress log

22 Dec · C2/C3: visible entry lanes, fragment timing, numbered salvage ledger, reserve exclusion. See audit/public22.md for specific blockers; held for ruling and approval.

22 Dec · Retired C2–6 auxiliary picker and bonuses; C6 command leadership BP added separately. Review-only.

Newest first. Record the date, change, evidence, limits and next step. [Full task queue](SAVI-TASKS.md) retains priority. A build change isn't a release or approval.
2026-12-22 · C2–6 auxiliary declaration and bonus trial. Five isolated scoring checks passed; C5 simulated both seats to eight turns, architecture ratchet still failed. Original roster definition, indirect kill attribution and interactive checks open. Not released.

2026-12-22 · Queued Tournament Pack C2–C6 auxiliary fleet definition and bonus scoring under high-priority scenario fixes. No scoring changes or waiver.

2026-12-22 · C2 contact, fragment position and Rift BP correction; C3 dynamic radius. Geometry and scoring assertions passed. Two Gothic/Incursion simulated seats per mission reached turn 8. Architecture ratchet reported four elevated counts. Auxiliary scoring still undefined; no release clearance.

2026-12-22 · Individual public eligibility checks replace blanket solo selection/resume and Duel catalogue exclusion. audit/public22.mjs --write passed catalogue and synthetic eligibility tests (31 base, 211 dev fan, zero public fan). All source sheets still marked review-only; no publication. See audit/public22.md.

2026-12-22 · Necron capital veil exchange (dev). audit/veil22.mjs passed for both fleet lists, preview and muster, unchanged cost and Shroud/War exclusion. Duel shared fit and mine targeting updated; no live multiplayer test. Duel lacks solo power conservation.


2026-12-22 · Dev solo marker batch, alternate strips, platform grid. audit/beacon22.mjs exercises both roles with sample cruisers, simulated turns, not complete matches. Check logs for trial limits.
2026-12-22 · Marker screen: audit/markerReview22.md separates reinforcement and concealment gaps. Eight additional staged setup probes both roles; no full battles.
2026-12-22 · BBGM #10202 and #60106: checked both seats via staged Lunar setup against printed entries. Rectangular zones instead of division/turn-two marker arrivals; Assault zones overlap. Not full play.
2026-12-22 · Four dev solo defence trials. audit/rings.mjs staged both sides, max hidden allowance and reveal, minimum centre formation, forced low BBGM dice and centre result. Not complete battles or all table outcomes. Missing BBGM cruisers and placement limits tracked.
2026-12-22 · Dev campaign step 3.5: extra on 1 for raids including major, 4+ for battles. Offline houseRoll passed 2,592 dice combinations (720 extra) plus chosen types and master switch. Variants separate. No release.

## 20 December 2026 · Task Zero reference check — unblocked

Defensive Ring (50036) was in the fixed replay catalogue and the print-only exclusion list. The shared bench rejected the archived comparison as training. Limited the exception to the exact isolated replay and its workers. No changed rules, baseline, training eligibility or AI policy in this fix. Node 22.16.0: full architecture batch passed, 344/344 exact matches including eight Defensive Ring games; six rejection cases passed. This resolves the blocker below, not all of Task Zero or desktop performance.

## 20 December 2026 · AI turn stutter — partial

**Problem.** Desktop diagnostics showed slow frames during AI turns, one at 224 ms. That's a frame, not total thinking time. ×8 shortens animation and waits, not the computation.

**Changed in the build.** Split live deployment and course evaluation across frames, yielding between candidates after roughly 7 ms of work. Reuse calculations and restore the real board before drawing. One candidate can run longer than the target. Kept the move options and scoring rules by design; identical decisions have not been verified across the game. Also guarded against picking through a camera that had ended during testing.

**Measured.** In one seeded turn-one Lunar versus Lunar trial (12 rollouts, empty table), the longest uninterrupted stretch before the first choice fell from about **128 ms to 24 ms**. [Test setup](audit/turnSlices.mjs). This was an isolated simulation, not a repeat of the desktop measurement. It doesn't show that a whole turn got faster.

**Checked.** Parse, architecture ratchet and boundaries passed. Simulated Watch at ×8 reached turn one. That wasn't a dedicated camera regression test.

**Still open.** The reference-test blocker is cleared: a narrowly gated exception lets only the exact archived Defensive Ring replay and its workers run, with the training exclusion intact. The Node 22.16.0 architecture batch matched all 344 saved reference games (including eight Defensive Ring games); six held-trial rejection tests passed. This passes the reference batch, not Task Zero as a whole: its plan expressly disallows AI changes, and the separate planning change remains outside that scope. Compare choices under matched conditions and measure representative desktop fleet turns before calling the stutter fixed.

## 20 December 2026 · ship work and retained tasks

- **Built, not signed off:** six named Marine barges adapted from their parent battleships, no longer listed as placeholders. Imperial and Chaos Venerable studies remain gallery-only pending conversion rules and permission. Recessed Chaos torpedo prows compared in renders; not all live gallery updates confirmed.
- **Correction complete:** restored six Imperial light-cruiser fits without added wings. Other cruiser and battlecruiser wings unchanged.
- **Queued:** review all models for cheaper detail and better placeholder bases. [Creator feedback](audit/creator-feedback1272.md) tracks individual hulls.
- **Retained:** pilot labels remain on the task list. Search stays paused. Sharp's 160k comparison reported 13/20 Tuned wins versus 6/20 Normal control wins, not conclusive. Keep the 20k checkpoint history and compare Tuned/Normal and Normal/Normal only.

## 20 December 2026 · Sharp recovery · epoch 210
Recovered 92 committed updates (184,000 scheduled, 183,480 counted). At 170k: 169,540 counted. At 180k: 179,480 counted. Gothic wins out of 20 against Normal, from the saved check rows:

| scheduled (k) |20|40|60|80|100|120|140|160|180|
|---|---|---|---|---|---|---|---|---|---|
|Tuned|9|14|13|14|15|14|13|13|13|
|Normal|11|12|8|11|10|10|7|6|12|

One win apart at 180k; not conclusive. No stock control since 160k. No adoption or current-rules export. Resume requested from 184k, 190k next report. Pilot labels remain separate.

20 December · Sharp epoch 210 resumed successfully. 190,000 scheduled; 189,460 counted, 540 excluded. Five capped pairs in this 10k. Next Gothic comparison at 200k.

20 December · Sharp epoch 210 · 200,000 scheduled; 199,424 counted, 576 excluded. Gothic W-D-L vs Normal: tuned 13-0-7, Normal 9-1-10. No caps in controls. 348/15,348 weights settled; no fully settled seat. Small sample, no adoption. Next training report 210k.

20 December · Restored the six original wingless fits (four views each); Q-ship yard lookup repaired, isolated render confirmed, still a placeholder. [Model review](audit/model-review.md): 357 catalogue entries, 282 extra studies, 271 model files measured. No FPS claim. Real devices and live duel checks outstanding. Pilot labels remain open pending complete run and separate eligibility checks; search paused.

20 Dec · Consolidated Task Zero check passed with Node 24.14.0: parse, ratchet, boundaries and full architecture batch, no new reference. Still open: broader architecture migration, source and substitute-ship checks, live multiplayer, real-device performance, later AI work and other retained priorities. Not a release.

20 Dec · Task 14 · [200k identity scan](audit/pilotIdentityScan.mjs), frozen epoch 210. All 100 step numbers present. Removed 14 skipped records from scan counts only. 190 repeated fixture/side/weight keys agreed on compared fields (scenario, minds, lists, available result fields and position turn/after/scenario sequence); not a byte-level comparison. Counted 8,388 unique observed games, 135,139 positions (69,099 candidate seat 0 / 66,040 seat 1). Pilot schedule and snapshot scenario/after fields checked. Not proof of sample completeness, full outcome labels or eligibility. No export, archive mutation or effect on 2,953 frozen labels.

20 Dec · Pilot follow-up supersedes field-only repeat comparison. Streaming historical audit executed: both encoded pilots and the next actor’s outcome agreed for 138,124 positions including repeats, 135,139 unique across 8,388 recording keys through 200k. All 190 repeats matched full record digests. 14 skipped records excluded. Draw log missing step indices 59–91: cannot claim complete independently log-anchored coverage. No training export or adoption.

20 Dec · Sharp epoch 210 · 210,000 scheduled of 2,000,000; 209,408 counted, 592 excluded. Masked stage, 209 scenarios. Four capped pairs in the latest checkpoint report; no Gothic controls at this midpoint. No adoption. Next comparison due at 220k.

20 Dec · Sharp epoch 210 · 220k scheduled. Gothic wins out of 20 against Normal. Tuned 13-0-7, Normal 9-0-11, zero capped controls. Same four-win gap as 200k, small samples, comparison only. No adoption.
219,376 counted, 624 excluded.

|scheduled (k)|20|40|60|80|100|120|140|160|180|200|220|
|---|---|---|---|---|---|---|---|---|---|---|---|
|Tuned|9|14|13|14|15|14|13|13|13|13|13|
|Normal|11|12|8|11|10|10|7|6|12|9|9|

20 Dec · Sharp epoch 210 · 230,000 scheduled; 229,328 counted, 672 excluded. 12 capped pairs reported. No Gothic controls at this midpoint. Next comparison due at 240k. No adoption.

20 Dec · Sharp epoch 210 · 240k scheduled. Gothic W-D-L vs Normal: Tuned 11-0-9, Normal 7-0-13. No capped controls; 8 capped training pairs reported. Both down two wins since 220k. Gap still four; small samples, comparison only. No adoption.
239,296 counted, 704 excluded.

|scheduled (k)|20|40|60|80|100|120|140|160|180|200|220|240|
|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Tuned|9|14|13|14|15|14|13|13|13|13|13|11|
|Normal|11|12|8|11|10|10|7|6|12|9|9|7|

Separate asset notice: 42 model requests unanswered. Original references retained for automatic retry; availability unverified.

20 Dec · Sharp epoch 210 · 250,000 scheduled of 2,000,000; 249,264 counted, 736 excluded. Eight capped pairs reported. No Gothic controls at this midpoint; next comparison due at 260k. No adoption.

20 Dec · Sharp epoch 210 · 260k scheduled. Gothic W-D-L vs Normal: Tuned 12-0-8, Normal 14-0-6. No capped controls; 4 capped training pairs reported. Tuned gained one win since 240k while Normal gained seven. Small samples, comparison only. No adoption.
259,248 counted, 752 excluded.

|scheduled (k)|20|40|60|80|100|120|140|160|180|200|220|240|260|
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Tuned|9|14|13|14|15|14|13|13|13|13|13|11|12|
|Normal|11|12|8|11|10|10|7|6|12|9|9|7|14|

20 Dec · Workshop restart interrupted step 132. Epoch 210 retained 131 complete steps, 262,000 scheduled, 261,244 counted. Separate snapAt262k backup taken before resume including partial step 132. Audit repeated records before label use; do not count an incomplete step twice. No export or adoption.

21 Dec · Sharp epoch 210 · 270,000 scheduled; 269,224 counted, 776 excluded. Six capped pairs reported. Gothic comparison due at 280k. Post-restart pilot duplicate review remains open. No adoption.

21 Dec · Sharp epoch 210 · 280k scheduled. Gothic W-D-L vs Normal: Tuned 11-0-9, Normal 7-0-13. No capped controls; 3 capped training pairs reported. Tuned lost one win since 260k while Normal lost seven. Small samples, comparison only. No adoption.
279,212 counted, 788 excluded.

|scheduled (k)|20|40|60|80|100|120|140|160|180|200|220|240|260|280|
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Tuned|9|14|13|14|15|14|13|13|13|13|13|11|12|11|
|Normal|11|12|8|11|10|10|7|6|12|9|9|7|14|7|

21 Dec · Sharp epoch 210 · 290,000 scheduled; 289,200 counted, 800 excluded. Three capped pairs reported. No Gothic controls at this midpoint. Next comparison at 300k. No adoption.

21 Dec · Sharp epoch 210 · 300k scheduled. Gothic W-D-L vs Normal: Tuned 16-0-4, Normal 12-0-8. No capped controls; 9 capped training pairs reported. Both gained five since 280k. Gap unchanged; small samples, comparison only. Settlement: 348 of 15,348 weights settled, 14,260 wandering, 740 drifting; 0 of 5,016 seats fully settled. No adoption.
299,164 counted, 836 excluded.

|scheduled (k)|20|40|60|80|100|120|140|160|180|200|220|240|260|280|300|
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Tuned|9|14|13|14|15|14|13|13|13|13|13|11|12|11|16|
|Normal|11|12|8|11|10|10|7|6|12|9|9|7|14|7|12|

21 Dec · Sharp epoch 210 · 310,000 scheduled; 309,152 counted, 848 excluded. Three capped pairs reported. No Gothic controls at this midpoint. Next comparison at 320k. No adoption.

21 Dec · Sharp epoch 210 · 320k scheduled. Gothic W-D-L vs Normal: Tuned 10-0-10, Normal 10-0-10. No capped controls; 7 capped training pairs reported. Tuned down six wins, Normal down two since 300k. No advantage this sample; no adoption.
319,124 counted, 876 excluded.

|scheduled (k)|20|40|60|80|100|120|140|160|180|200|220|240|260|280|300|320|
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Tuned|9|14|13|14|15|14|13|13|13|13|13|11|12|11|16|10|
|Normal|11|12|8|11|10|10|7|6|12|9|9|7|14|7|12|10|

21 Dec · Sharp epoch 210 · 330,000 scheduled; 329,092 counted, 908 excluded. Eight capped pairs reported. No Gothic controls at this midpoint. Next comparison at 340k. No adoption.

21 Dec · Task 9 · Campaigns at title, saved-war ordering, sector map, eligible detachment proposal within campaign deductions, direct post-battle return, device save state/retry, practice separated. The report text no longer blocks scoring if an earlier write failed. Existing registry retained. One combined check: 24 list starts legal; simulated Gothic four captures with injected save failure, pending appeals, repair carry-over and module reload passed. Reopen, refits, spire loss and all 344 reference battles passed. Older career565 returned Morrow instead of Bastion on the next battle. Adjusted post-appeal replanning to avoid replacing another draft. In isolated phone-sized play, title → Gothic → Geth → fleet review → briefing → terrain → staged victory → pass → continue showed Geth held, 3 renown. No natural full campaign or physical session restart verified. No release. Sharp, pilot labels and search unchanged.

21 Dec · Task 9 follow-up · The failed career565 restart suite passed after the draft fix: 24 restarts across five staged sessions and 12 simulated faction award paths. In isolated desktop play I launched Gothic, staged the first victory, passed appeals, continued and chose Bastion. Briefing showed 990 / 1000 caps and launch kept Bastion (system 3). No complete natural battle, full device quit/reopen, or live awards proven. Earlier reference suite not repeated after the target fix.

21 Dec · Sharp epoch 210 · 340k scheduled. Gothic W-D-L vs Normal: Tuned 14-0-6, Normal 9-0-11. Zero capped controls. Seven capped training pairs reported. Tuned up four wins and Normal down one since 320k. Small samples, no adoption.

|scheduled (k)|20|40|60|80|100|120|140|160|180|200|220|240|260|280|300|320|340|
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Tuned|9|14|13|14|15|14|13|13|13|13|13|11|12|11|16|10|14|
|Normal|11|12|8|11|10|10|7|6|12|9|9|7|14|7|12|10|9|

339,064 counted, 936 excluded.

21 Dec · Task 9 · [Strategic campaign map audit](audit/campaignMaps.md). Check complete, implementation NOT complete. All 24 Remastered plates read against figures, XR Companion text reviewed; XR plates not available. Both Remastered versions have identical 24 embedded chart rasters/positions. 209 marks, 235 routes, 1,972 ordered paths reachable within plates. 0/24 selectable. All 24 fleet lists share an invented seven-node sandbox. 127 holding sets, 348 player briefings; four discrepancies across 14 staged settlement calls (two opening defender transfers, two injected target cases). These are simulations, not live battles. No gameplay, saves or training changes. Pilot-label reconciliation, paused search and live restart remain separate.

21 Dec · Task 9 · [Campaign rules reading](audit/campaignRules.md) complete for XR Companion ch.15 and Remastered pp.146–161. Separated encounter tables, roles, campaign sequences, optional claims, raid income wording and creator last-system ending. XR plates and separate appendix effects not verified here. Reading only; existing campaign fixes, pilot labels and paused search retained.

21 Dec · Sharp epoch 210 · 350,000 scheduled, 349,040 counted (87,260 matched × 4), 960 excluded. Six capped pairs this segment. No Gothic controls due until 360k. Training continues.

21 Dec · Task 9 · [Raider follow-up](audit/campaignRules.md). XR and Remastered checked; forced home encounters and removal from picks after base loss flagged, spire appeals unresolved. Reading only.
21 Dec · Task 9 · Current seven-system sector: claims limited to victorious attacker at fought site with player's claim/decline before repairs. Base loss no longer deselects faction or lets it be hunted again. Ordinary raids use the actual target; my AI cycles player holdings. Count raiders as zero holdings for initiative and point deductions. Orders prepare a detachment for review. Played Gothic → Morrow → optional Orks → major raid Blockade Run as defender → Anchor at deployment; observed 965 points within 990, opposing cap 500. No natural full battle or hardware persistence claim. Printed chart migration not included.
Staged: 14 settlement calls (all four prior issues clear), 348 front previews, 216 raid site/result combinations, saved base loss, search, three double invasions, six base hunt results, 24 staged campaign wins. Gothic 4 accepted claims and separate decline of last enemy system survived simulated reopen. Legacy front470 exposed an obsolete unrelated binding; switched to shared loader. No publication. Pilot labels, training and search priorities unchanged.

21 Dec · Task 9 · Repaired front470 harness: 288 staged outcomes passed; final quick parse, ratchet and boundaries passed.

21 Dec · Full tools/check.sh passed during the sector batch; outer script exited 1 only for obsolete front470 export, corrected and rerun separately as above. Final review/detachment edits got quick checks and play through deployment, not a second reference run.

21 Dec · Sharp epoch 210 · 360,000 scheduled, 359,028 counted (89,757 matched × 4), 972 excluded. Three capped pairs this segment. Gothic: 20 games per comparison, 11-0-9 tuned and 12-0-8 Normal, none capped. Tuned ahead at 14 of 18 checkpoints, one tie. One win behind this time; small repeated comparisons, not proof of regression or general gain. No policy change. Next report 370k; next comparison 380k.

|Scheduled (k)|20|40|60|80|100|120|140|160|180|200|220|240|260|280|300|320|340|360|
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
|Tuned|9|14|13|14|15|14|13|13|13|13|13|11|12|11|16|10|14|11|
|Normal|11|12|8|11|10|10|7|6|12|9|9|7|14|7|12|10|9|12|

21 Dec · Task 7 · 400k extra unseen-seed test requested, not a result. My sample: 2,090 matched fixtures, 8,360 scheduled games before exclusions. Epoch 210 checkpoint final-fifth weights; discard whole quartet on cap or differing played contexts. Distinct from per-seat stability, seat retirement and final approval. See task list and tools/blind400.sh.

21 Dec · Task 9 · [Campaign status](audit/campaignStatus.md) checked against the campaign chapter reading after the raid fixes. Missing printed starts, full independent registers and named-war progression. Code review only; no new gameplay tests or changes.

### 21 Dec · Printed campaigns / task 9
Three named wars, separate legacy path, register and detachment screens, starting roll and choice, map-linked supply/defences and war-specific hooks. Ordered 3 + 7 mission paths, enemy ledger and optional raiders. Combined batch: old suites and full architecture passed; new Gauntlet failure both sides fixed by filtering to the legal fleet before bounded selection. Focused recheck passed 23 charts / 46 command starts and simulated restores / 176 force preparations / 22 staged settlements; Gauntlet played into setup after fix. Not natural campaign victories or a device restart. [Remaining items](audit/campaignStatus.md) and decisions in audit/savi-guesses.md. Pilot labels and 400k comparison preserved, no release.

21 Dec · Task 9 ledger follow-up: track starting crew trials, mission counts and replacement generation. Filter the Crusade's primary Alien Intervention support to Corsair Eldar. Remain open as listed; the 400k queue and Pilot work are separate.

21 Dec · Campaign rival crews: printed-path detachment IDs now carry veteran skills, XP and scars through muster, including raiders. Staged same-class reversal, damage, replacement, loan exclusion passed. 46 starts/reopens, 176 force checks, 22 staged settlements. Not a full playthrough. First architecture pass hit wrong runtime for archive/golden checks.
Targeted Node retry passed both archive isolation and reference battles.

21 Dec · Queued better campaign strategic planning under task 9 for later at creator request. Current AI accepted for now; no gameplay change or tests.

21 Dec 12:43 UTC · Sharp 210 reached 370,000 games, masked, 209 scenarios. No Gothic comparison due until 380k. 400k blind test remains queued.

21 Dec 13:59 UTC · Sharp epoch 210 · 380,000 scheduled, four capped training pairs this segment. Gothic: tuned vs Normal 18-0-2; Normal vs Normal 11-0-9. No capped controls. Tuned ahead at 15 of 19 checkpoints, one tie. Seven extra wins on this small repeated set; not a measure of unseen performance. Next report 390k; 400k comparison and blind test queued.

21 Dec 15:08 UTC · Sharp epoch 210 reached 390,000 scheduled games. Two capped training pairs this segment. No Gothic controls at this midpoint. Next: 400k stability and Gothic comparison; blind test armed separately, no result yet.

21 Dec 17:00 UTC · Sharp epoch 210 reached 400,000 scheduled games. Seven capped training pairs this segment. Gothic tuned 11-0-9 vs Normal control 9-0-11, zero capped controls. Tuned led 16/20 checkpoints with one tie (258 vs 196 wins across 400 per arm, repeated small comparisons of changing policies, not holdout results). Stability: 398/15,348 settled, 14,203 wandering, 747 drifting; no fully settled seats. Independent 8,360-battle test started 17:00:52 UTC against frozen 400k; results pending. Training continuing independently, next report 410k. No adoption.

21 Dec · Sharp 210 frozen 400k blind comparison complete. 8,320/8,360 counted, 205 distinct scenarios vs 209 requested. Excluded 3 capped and 7 mismatched quartets. Tuned 2,440 wins, 89 draws, 1,631 losses vs Normal control 2,038/84/2,038. Draws half: 59.72% vs 50%, +9.72 percentage points (paired SE 0.61 points). Strong evidence on these fresh matchups, not every scenario or future checkpoint. No adoption. Separate quick-check script missing in test copy; not a code verification run.

21 Dec 18:29 UTC · Sharp epoch 210 reached 410,000 scheduled games. Four capped training pairs this segment. No Gothic controls at this midpoint; next comparison 420k.

21 Dec 19:46 UTC · Sharp epoch 210 reached 420,000 scheduled games. Two capped training pairs this segment. Gothic tuned 13-0-7, Normal control 11-0-9, no capped controls. Tuned ahead 17/21 checkpoints, one tie. Two wins could be noise; no adoption. Next report 430k.

21 Dec 21:04 UTC · Sharp epoch 210 reached 430,000 scheduled games. Four capped training pairs this segment. No Gothic controls at this midpoint; next comparison 440k.

21 Dec 22:16 UTC · Sharp epoch 210 reached 440,000 scheduled games. Five capped training pairs this segment. Gothic tuned 10-0-10, Normal control 7-0-13, no capped controls. Tuned led 18/22 checkpoints, one tie. Three wins could be noise. No adoption. Next report 450k.

2026-12-21T23:31:47.520Z · Sharp epoch 210 reached 450,000 scheduled games. 7 capped training pairs this segment. No Gothic controls at this midpoint; next comparison 460k.

22 Dec 00:41 UTC · Sharp epoch 210 reached 460,000 scheduled games. Five capped training pairs. Gothic tuned 18-0-2, Normal control 13-0-7, no capped controls. Tuned led 19/23 checkpoints with one tie. Matches 380k high; small samples, no adoption. Next report 470k.

22 Dec 01:59 UTC · Sharp epoch 210 reached 470,000 scheduled games. Ten capped training pairs this segment. No Gothic controls at this midpoint; next comparison 480k.

22 Dec 03:29 UTC · Sharp epoch 210 reached 480,000 scheduled games. Five capped training pairs. Gothic tuned 16-0-4, Normal control 13-0-7, no capped controls. Tuned led 20/24 checkpoints with one tie. Three wins could be noise; no adoption. Next report 490k.

22 Dec · 480k supplemental frozen stability diagnostic (first 240 updates, latter half as in 400k). Settled 398→428, wandering 14,203→14,228, drifting 747→692. 0/5,016 fully settled combinations. Drift flags near expected noise rate, not proof of purposeful change. Include all categories in future checkpoint reporting; distinguish latest measurement from current training.

22 Dec 04:52 UTC · Sharp 490k scheduled, three capped training pairs, no Gothic controls until 500k. Supplemental frozen diagnostic, latter half. raw weights 15348: settled 508, wandering 14179, drifting 661. seats 5016: every weight settled 0; no drifting weight 908; some drifting 4108.

22 Dec · Reporting clarification: performance means Tuned performance. Name the opponent and checkpoint; Normal control is comparison only. No change to training.

22 Dec · [Tuned side review](audit/Tuned400-side-review.txt) covers 62 sides below 40% in the 400k blind test. Rules, architecture, W/D/L, positive-margin losses, hypotheses and checks. No turn traces, no proven causal diagnosis or gameplay edits. XR Bait and 20201 distinguished.

22 Dec · Macharia’s End summary omitted the role. Verified all 62 Tuned roles and W/D/L against 400k blind records (29 attacker, 33 defender). Roles now in headings and findings.

22 Dec · [Tuned loss explanations](audit/Tuned400-why.txt) and expanded side review: mission-specific hypotheses and same-seat control outcomes for 62 sides. Not traced causes; no training changes.

22 Dec · Sharp 500k/2M masked epoch 210. Gothic Tuned vs Normal 9–0–11; Normal vs Normal 9–0–11; zero control caps, eight capped training pairs. No observed win gain here. 475 settled (−33 vs 490k), 14,214 wandering (+35), 659 drifting (−2); 0/5,016 seats fully settled, 4,111 with some drift. Settlement compatible with noise. Keep training; no adoption.

22 Dec · Task 8 — [Tuned 400k investigation](audit/Tuned400-investigation.txt), [short replay index](audit/Tuned400-replay-index.txt). Replayed 62 selected Tuned losses and same-seat controls in an isolated instrumented copy: 124 matched prior identities, margins and results. No original actions to check against. Added per-role architecture limits, three hypotheses with tests and audits each. Scripts: audit/recordRole400.py and audit/assembleRole400.py; summaries and fixtures saved. No change to rules, live play, training, search, publication or pilot-label reconciliation. Causal tests proposed, not run.

22 Dec · Task 8 — [Hard search reach](audit/Tuned400-search-reach.txt). Source triage of 186 hypotheses: 30 direct movement candidates across 26 sides, 34 conditional, 122 outside direct scope. No proven fixes; no intervention, pilot-label change or restart of paused task 15.

22 Dec · [Search and training decision](audit/Tuned400-search-and-training.txt) supersedes the reach-only table. Set aside all 64 direct/conditional search candidates; 19 possible AI capability gaps among 122 others. Zero demonstrated reasons to abort. No training or live AI changes; pilot labels remain separate.

22 Dec · Task 8 — [186 hypotheses ranked by test effort](audit/Tuned400-easiest.txt). Separate matched diagnostic launched: 400k weak seats vs Normal, off/on using Hard settings, including victories and draws. 635 pairs planned (12 Docks gate controls). No training or game changes. Majority is a screening flag, not causal proof; no improvement alone cannot diagnose architecture.

22 Dec · Creator increased search comparison from typically 10 to 20 matched pairs per side. Extension plan adds 605 independent seeds to 635 original fixtures, replacing excluded attempts as needed. Same frozen Tuned 400k on the weak side vs Normal; Hard movement search off/on, except Docks controls. Report fresh W/D/L separately because original seeds selected weak sides. Training unchanged.
22 Dec · Solo shortcuts for battles, campaigns and saved maps; multiplayer host library and map preselection. Public v5527 predates printed campaigns. Fan drafts gated separately. Multiplayer campaign progression not present. No publication.
22 Dec · Multi Player → Campaigns: two-player sector command prototype versus and co-op. Separate from solo; abstract exchanges, not full fleet combat. Two players joined versus and saw home selection. No release. Search archive restarted with completed arms retained after timeout.
22 Dec · Custom Campaign groups fleet lists by faction, with separate saved commands and raider picks passed into muster. No public update.
22 Dec 08:00 UTC · Sharp 510k/2M epoch 210. Three capped pairs. Last 128 steps: 414 settled (−61), 14,232 wandering (+18), 702 drifting (+43). 0/5,016 seats fully settled, 3,726 with drift. No evidence to freeze weights. Next Gothic 520k. Search and pilot labels remain separate.
22 Dec · First-run friendly fire preview on the manual torpedo guide: red beam and ship name. No launch rules changed.
22 Dec · Guide also warns about friendly salvos in movement order (straight course estimate) and intercepting fighter waves. 17 isolated checks passed, no live launch verified. Actual steering, attrition or interception can change the outcome.
22 Dec · Special deployment restored to ordinary placement controls in five openings. Verify full campaign battles separately.

- 2026-12-22 · Solo custom orders double-check: simulated eligible player states produced 11 choice prompts (90041, 10061, 90056, 70016, 90145, 30201, 60003 pods, 90102, 90501, 70141 boarding, 90021 transfer). Isolated handlers, not full playthroughs or multiplayer.

- 2026-12-22 · Scenario labels: audit/labelScreen233.md screens all 233 catalogue records against faction requirements. Separate from game enforcement, campaign approval and full source review. No gameplay changes.

- 2026-12-22 · Faction labels: audit/labelRules233.md supersedes first pass. Source force sections and substitution language; not certification of roster enforcement or campaign eligibility.

- 2026-12-22 · Replaced faction keyword classification for mapped scenarios in dev. Local source overlay audit/localScenarioLabels.json (The Trap: raid); source review audit/labelRules233.md. No external catalogue edits.

- Label check: 231/233 mapped in dev selector; Conquest and Head of the Snake absent, retained in local catalogue only. Search fresh batch hit 20-minute guard on #58; resume from observed arms, quarantine timeouts for pair replacement.

- 2026-12-22 · audit/extraOrders35.md: screened open extra raids and battles against XR orders, force requirements and dev/public scenario lists. No new campaign rules, approvals or gameplay changes.

- 2026-12-22 · Optional Gunnery Practice before solo incoming orders in dev; training and pilot labels tracked separately.

22 Dec · Added solo dev nonstandard pool D6 before scenario selection. See audit/houseRoll.mjs. No release.

22 Dec · Prioritised scoped fan orders and registered damage carryover; six dev trial battles. No release or training change.

22 Dec · 864/2592 dispatch cases extra. Staged Gothic wins: six trial keys retained severe damage across reload, not full play. Two HP damage did not persist in first case; postbattle repairs not isolated.

22 Dec · Added 24 battle entries, Perimeter raid and two Fleet Engagement variants in dev. No search scope change.

22 Dec · Scenario preferences for new solo chart and custom campaigns. Retain manual exclusions when muting extras.

22 Dec · Extra raid review: added #90411 and variant #30006 in dev. Other force restrictions and objective setups unresolved.

22 Dec · Screened 233 source entries for unequal ship budgets separately from mixed rosters, conditional forces and additional assets. audit/asymmetric233.md. No game changes.

22 Dec · Hunter, Prey trial in campaign rolls, with contact and dock groups. Remaining gaps in audit/savi-guesses.md.
22 Dec 10:33 UTC · Epoch 210 520k Gothic W-D-L Tuned 15-1-4 vs Normal control 7-0-13. No control caps; 4 capped training pairs. +8 wins, small sample; no adoption. 130 steps: 424 settled (+10), 14,230 wandering (−2), 694 drifting (−8); 0/5,016 fully settled, 1,244 without drift, 3,772 some drift. Next Gothic 540k. [Growing table](/cdn/value.ed16885be3860c8733e2b0fa765bd8294582f435cb39c7264aff92a50f37f371.md).
22 Dec · ASC 1.4 and 2.0 draft checked, two BBGM defence results added in dev, see #202 audit. No campaign or fleet-list change.
22 Dec 10:55 · Logged creator's five Commander ability leads. No gameplay change; the arrival reroll is distinct from rerolling a defence-table result.
22 Dec · Commander model study from creator photo: Dauntless hull, Lunar prow, EWAR aerials. Support Assets gallery only; combat profile unresolved.
22 Dec · Commander house hull joins dev BBGM Ring and retains its gallery model. EWAR unresolved.
22 Dec · Defender both fits have dorsal point defence. Enforcer has ventral prow bombardment mount. Gallery and battle use dedicated hulls, stats unchanged.
22 Dec · [Open faction asset screen](audit/openAssets90.md) · separate printed class grants, support ships, transports, defences and boundary cases. Source screen only. Labels, gameplay, training and pilot task unchanged.
22 Dec · [Native support proposal](audit/nativeSupport24.md) covers 24 missions and fleet list price candidates. Not adopted.
22 Dec · Solo BBGM Defensive Ring and Destroy the Docks support pick trial, including reserves. See audit/support22.md. Pilot labels retained.
22 Dec · audit/nearestSupport22.md compares native and reserve overages across 24 lists at 125/60/100. Base prices, no cap changes.
22 Dec · audit/supportValue22.md compares Imperial support to regular escorts on base profiles, no balancing changes or combat trial.
22 Dec · Reserve source audit of 24 lists: audit/reserveSources22.md. No roster changes.
22 Dec · Haven Spire shields 0 → 2 by creator ruling, holofields unchanged.
22 Dec · Dark Eldar tracking removed; no change to turret or Tau systems.
22 Dec · Raised scenario fidelity and individual release review to high priority; linked faction immersion concern. No release changes.
22 Dec · Deployment plan recorded; no gameplay changes or new checks run.
22 Dec · Deployment first pass, archive maps inspected. audit/beacon22.mjs both roles synthetic setup/event checks passed, not manual deployment or full roster validation. See audit/savi-guesses.md.
22 Dec · Crowded Ring: 22 ships at each of six shared markers, simulated both fleets, no overlaps. Fleet builder architecture check flagged an exception.
22 Dec · 24 automated battle outputs (12 mirrored pairs) in audit/deploymentTrials22.jsonl using generic fixtures, not proof of legal historic rosters, or manual/campaign/duel verification. Architecture baseline still flags scenario-check counts; no baseline changes.

22 Dec · C2/C3 dev rules. Separated moving and fresh asteroid queues. C3 removed blanket drift immunity after catastrophe until claimed; initial wrecks have zero active hull and shields. No public or training change.

22 Dec · Saved both creator instructions on scenario names and printed rules. Brace for Impact and Wrecks O’ Plenty both simulated eight turns each seat; architecture check still failed. No release.

22 Dec · Five tournament mission cards use full scenario names, objectives and scoring first, review notes after. No eligibility changes.

22 Dec · Changing fleet points no longer replaces the entire mission briefing with budgets.

22 Dec · Neutron Star: removed leftover call to retired auxiliary bonus on successful salvage.

22 Dec · Wrecks O’ Plenty and Neutron Star: scenario wrecks begin in place, outside the displayed fleet roster. No engine sound or arrival announcement.

22 Dec · Brace for Impact: visible asteroid sweep and round report, clipped contacts and ordnance footprints. Wrecks O’ Plenty no longer shows asteroid entry numbers. Restored both clock choices. No public or training change. Pilot labels retained.

22 Dec · Brace for Impact: geometry, gas, planet and both simulated seats passed (8 turns each). Architecture check still fails in six categories. First in-game observation ended during deployment.

22 Dec · In-game opening confirmed at 29s: lane 9, 30 cm into gas cloud, no impact.

22 Dec · Keep storm summary in the round announcement only, clear of the reroll counter.

22 Dec · Wrecks O’ Plenty: restored printed deployment markers and both sides’ targeting. Search snapshot: 469 valid pairs including 9 controls, 10 excluded. Fresh noncontrol 58→71 wins of 207. Pilot labels retained.

22 Dec · [Tuned interim](audit/searchInterim22.md): 530k training, 478 search pairs. Campaign rival lookup accepts exact fleet IDs and declines unknown lists before accessing starter fleets. Defensive change only; device error not reproduced. Pilot labels remain queued.

22 Dec · [Movement search breakdown](audit/searchBreakdown22.md) · paired wins and losses by role, prediction and mission. Interim only. No training change.

22 Dec · Fresh learned-evaluation collection trial: paired stock Sharp and stock Sharp with movement search against Normal. New seeds, no diagnostic games or fan missions. Hold Fleet Battle separate. Separate pilot metadata and explicit opt-in, third pilot slot reserved for search in this export only. No weight training or live pilot changes.

22 Dec · Mandatory full recording for new main simulator runs, including separate test archives. Review eligibility before using candidates. Frozen studies untouched.

22 Dec 13:01 · Restored optional recording and sampling. Added eligibility checks before capture and after battle; independent tests stay separate.

22 Dec · Future proofing only: optional samples with pilot labels, no new training. Compatibility trial exported 158 positions from eight fresh games (80 candidate, 78 held out). Architecture guard still flags six pre-existing game.js categories; thresholds unchanged.

22 Dec · Fresh sample pilot metadata indexed. audit/freshLabels22.py read back the binary pilot and result fields against original games: 158 matched, 78 kept separate. No training. First archive check timed out; retry separate.

22 Dec · Pilot labels through 530k scheduled (265 steps): audit/reconcile22.mjs passed on retry. 22,390 distinct game recordings, 358,079 positions checked for moving pilot and outcome. 250 exact repeats counted once in audit, 36 skipped records excluded. All 11,068 distinct non-skipped backup records matched including 60 partial-step records. No conflicts or losses found. No adoption, archive or training changes.

22 Dec · Pilot recording safeguards: shared duplicate check in export and frozen schedule audit. audit/repeat22.py kept eight fresh games (158 positions), ignored eight repeats across files and rejected a conflicting score. Schedule audit syntax checked only. No new games, historical export, training or publication.

22 Dec · Stop watcher attached to tuner only at 532k committed. Target 540k checkpoint report; not yet confirmed stopped. Search and hypothesis tests prioritised.

22 Dec · First stop watcher failed identity check; replacement confirmed armed for 540k, not yet stopped. Interim 506/1240 verified. Fresh 215 outside controls: direct predictions +7 wins, conditional −2, neither +8. See audit/hyp22.md.

22 Dec · Recorded creator’s standing minimalism rule in design.md. Home screen simplification proposed only; no interface changes.

22 Dec · Screenshot example: solo gun volley summary and calculation now log only. Retain dice, status and damage feedback. No title change.

22 Dec · Replace inline shield diamonds with a blue square row below solo ship hulls. Hide empty rows and remove SHIELDS HOLD callouts from four damage paths.

22 Dec · Removed automatic solo scenario descriptions from picker. Keep Info, custom budgets and matchup constraints.

22 Dec · 25 source-sheet candidates: compare endings, victory and runtime notes. Voidis Retrieval had no artefact goal attached; now uses possession rather than VP. No release or training.

22 Dec · First 25 partial audit: all entries linked to source records; no full page-by-page verification. Twelve possession sequences passed on Voidis Retrieval. No release: initial source exceptions and battle checks still outstanding.

22 Dec · Voidis Retrieval deployment and edge pickup pass implemented. Still check voluntary edge orders, forced exits and full match. No clearance.

22 Dec · Retrieval: both deployment checks and eight edge recoveries passed. Voluntary off-table courses barred to artefact carriers and their escort squadron. Forced movement still drops the marker.

22 Dec · Retrieval QA: audit/relicFleet22.py checks unique Gothic/Incursion games, searches and actual carrier against victory. Ignore warm-up and count mirrored duplicates only once. Excluded from training.

22 Dec · Retrieval: all 8 unique simulations searched wrecks; four seat 0 and two seat 1 carrier wins, two draws. Every result matched possession. No public clearance.

22 Dec · Retrieval crowded formation + forced exit batch passed on both seats (audit/relicCrowding.mjs). Tested blocked placement detection, 12 ships in constrained space, escort exit restriction, bent path, orbital carry, drifting hulk and pickup. Restart itself not played. Provisional deployment restart, no release/training.

22 Dec · Retrieval: audit/relicRestart.mjs forced both roll winners through a blocked table and complete AI redeployment up to initiative. Six prior placements cleared; all eight placed with correct alternation, enemy separation, identical wrecks and hidden roll. Provisional safeguard only.

22 Dec · First 25 follow-up: retrieved other 24 source transcriptions. First turn and duration comparison in audit/openings24.md. The Bait initiative corrected. No release or training.

22 Dec · The Bait pursuit and individual reinforcement scoring implemented in dev. No release.

22 Dec · First reserve placement test caught the generic fan zone taking precedence over the entry edge. Routed The Bait reserves to edge placement.

22 Dec · The Bait placement test passed both roles, short entry on turn one, long edge on four, individual waits and cumulative 25%.

22 Dec · The Bait, Blockade Run, Commerce Raiders: added outer battlezone rolls and generated phenomena in dev.

22 Dec · Blockade Run in dev: applied printed station rolls to the fan version. Outer terrain validation uses explicit scenario fixtures as well as the original mixed seeds.

22 Dec · Outer terrain validation passed six distinct seeds (12 runs including identical repeat seats), two seeds per mission, 1–5 terrain pieces. All ten distinct defending placements in Blockade Run respected their rolled thirds. No release.

22 Dec 15:02 UTC · Epoch 210 stopped at 540,000, watcher and process exit confirmed. Gothic Tuned 12-0-8 vs Normal control 7-0-13, +5 wins; no capped controls, three capped training pairs. Small samples, no adoption.

22 Dec 15:03 UTC · 668/1240 movement comparisons verified; 284 fresh excluding Destroy the Docks, Tuned wins 83 → 101. Direct +6, conditional +1, neither +11. Interim only.

22 Dec · Movement search spread: Wins: 84 → 102 (+6.3 percentage points). Counting draws as half: +6.5 points. At least one move changed in 252 pairs. Missions: 58 total: 20 up, 24 flat, 14 down. Scenario sides: 58 total: 20 up, 24 flat, 14 down. Flat means equal win totals, not necessarily the same wins. The three largest mission gains account for +9 net wins. The rest combined: +9. This is a sensitivity check, not a new test set. See audit/searchSpread22.md.

22 Dec · Fresh movement search resumed from 294 verified pairs, 9 exclusions rescheduled. No completed results lost. Archive 391 verified at transition. Tuning stays stopped.

22 Dec · Search allocation raised from 3 archived + 2 fresh to 3 archived + 5 fresh. Same checkpoint and search settings.

22 Dec · Matched search reports: both columns out of 20 per side, pending shown separately. Earlier and fresh provenance retained.

22 Dec · Added final comparison guard: same fixture and role, unique pairs, 20 per side. Schedule replacement and merge after both current batches.

22 Dec correction · Pirate Hulks was 1/11 vs 7/11 at the previous snapshot, not 1/20 vs 7/20. Supersedes earlier interim format: only use completed verified denominators; 20 vs 20 only when complete.

22 Dec · Coverage audit across 62 sides: 708 verified, 526 pending, 6 replacements still to schedule after current batches. Distinct unused matchups available for all current gaps. No projection counted as played.

22 Dec · Blockade Run: existing half and quarter bonuses retained. Corrected wrong-edge credit near corners, enabled defender headings. Dev only; pilot labels and search tasks retained.

22 Dec · Commerce Raiders standard convoy and scoring in dev. Held: upgrade selection, rearguard, leader limits and staggered raiders.

22 Dec · Commerce Raiders rearguard and raider waves implemented for dev. Leader points, upgrades, edge fidelity and faction checks still open. Search and labels retained.

22 Dec · Commerce Raiders: restricted forward deployment for player and AI by remaining military allowance. Transport upgrades, faction defaults and blocked placement review remain open. Dev only.

22 Dec · Commerce Raiders human-list transport swaps in dev. Pending faction eligibility, Q-ship military selection, physical deployment and mobile play. Pilot labels and running search retained.

22 Dec · Commerce Raiders separate Q-ship purchase in dev. Fleet eligibility, blocked deployment and mobile play still pending. Running search and pilot labels retained.

22 Dec · Commerce Raiders dev crowding pass: packed placement is my implementation, not a printed formation. Very large fleets and manual congestion still require review.

22 Dec · Commerce Raiders: simulated phone tap placed three transports in the convoy box using a staged deployment. Not an end-to-end manual game.

22 Dec · Commerce Raiders manual crowding passed in staged phone play: ten taps at the same spot placed 30 transports inside bounds without overlap. Not a full manual battle. Faction eligibility and overflow still open.

22 Dec · Commerce Raiders simulated both roles: 36 cargo ships retained without overlap and two blocked military squadrons called for entry on turn 2. Manual recovery prompt, larger cargo loads and faction review still open. Search and pilot labels retained.

22 Dec · Staged phone stress: same location stopped at 30. Test recovery separately from the tap handler.

22 Dec · Staged Commerce Raiders phone recovery prompt: tapped REPACK, 36 real transports placed without overlaps. Automatic prompt trigger and redeploy choice not tested end to end.

22 Dec · Coverage audit across 62 sides: 1012 verified, 211 pending, 17 replacements still to schedule after current batches. Distinct unused matchups available for all current gaps. No projection counted as played.

22 Dec · Commerce Raiders staged phone deployment loop: crowding triggered prompt twice. Redeploy cleared every ship; Repack placed all 36 transports without overlap. Four checks passed; fleet eligibility and oversized cargo remain open. Search ETA based on 282 additional verified pairs from 15:45 to 17:46, not a guarantee for timeout replacements.

22 Dec · Commerce Raiders: checked 24 lists for generic XR support. 16 eligible, 8 excluded, 10 additional lists compared with the provisional six. Simulated purchase routing, not end-to-end play. Faction-specific cargo, oversized cargo and release review remain open.

22 Dec · Commerce Raiders: Tyranid attacker restriction added to fleet choices and validation. Oversized convoys and faction-specific upgrade options remain on list.

22 Dec · Verified Commerce Raiders choices for all 24 lists from both seats. 42 simulated transport placements matched expected model selection and one hold each. No full-battle certification.

22 Dec · Commerce Raiders mixed manifest: full scoring function checked in both seats. Heavy lost 140, clipper escaped 120, surviving armed and standard freighters added 210 after raiders withdrew. Existing scoring passed; no rules changed.

22 Dec · Commerce Raiders, Warp Rift 38: only turn one requires a raider to enter. Removed later forced entry when no attackers remain on board. Other squadrons may wait and count as disengaged if still off table at settlement.

22 Dec · Commerce Raiders both-seat reserve test: compulsory first arrival, optional waits through turn seven, no later forced entry, checked disengagement flags at settlement. Not a full battle.

22 Dec · Archive finished: 623 valid matched pairs and 12 exclusions. With 594 fresh, 1217 verified at this snapshot. 56 of 62 sides complete, including the control. Final report still gated.

22 Dec · Commerce Raiders · Warp Rift 38, pp. 29–31. Report wrong-edge departures separately from destroyed transports. No VP change. 20 simulated movement exits across both seats passed including angled approaches and corridor bounds. Not public.

22 Dec · Private records request: 130 distinct references counted. No private documents copied or committed. Left a status note for Claude in the build tree; receipt unconfirmed.

22 Dec · @@claude_bfg_reviewer: review requested. audit/Claude-records-handoff.md maps all 130 original references; 52 have identical local copies in audit, 78 need the original. No receipt or access assumed.

22 Dec · Battlefleet review: 130/130 referenced text documents recovered, original digests verified. Stored as text-wrapped gzip in Spawn history; local audit snapshot for Claude with checksum list. No external Git push.

22 Dec · Restored exact Gothic checkpoint table linked at line 270 as audit/records/Gothic520k.md for Claude. Search separate: 1,223 of 1,240 matched pairs verified, still running.

22 Dec · Claude handoff: audit/run22 search snapshot 1,223 verified pairs (623 archive + 600 fresh), raw results include failed attempts. Separate epoch 210 training ledger and reports. No full replays or engine libraries.

23 Dec 2026 · Owner ruling: Defender, Commander and Enforcer system light cruisers follow the same general fleet support rules as Defence Monitors when the scenario provides them. XR main rulebook p.75, System Ships: all fleets except Necrons and Tyranids, including Eldar, Dark Eldar and Tau. They retain their own cruiser profiles and costs. This settles support eligibility, not scenario bans or replacements. Recorded; gameplay unchanged.

23 Dec · XR Dirge special rule supplied by creator. Both support roles: 25 cm, capacity one, support orders, otherwise Necron. Previously some scenario picks were regular raiders or human ships. Interpretation for Docks and BBGM 50116: spend existing mobile support allowances in 40-point Dirges, not a printed exchange ratio. No change to regular raiders or station eligibility.

23 Dec 2026 · Owner confirmed Infested Space Station for Tyranids. Replace normal station slots in Defensive Ring and Destroy the Docks with the existing 150-point infested profile. Orbital docks unchanged during testing.

23 Dec 2026 03:09 UTC · Published v6113 on owner request. Public catalogue checked against all 96 reviewed solo entries by ID, zero fan entries in Fleet Duel. Release confirmed live. Catalogue check, not 96 playthroughs.

23 Dec · Movement search 400k: 1,235/1,240 verified. 61 sides complete including control. Rath defender 2/15 vs 2/15; 85/97 fresh search attempts timed out. Strong selection risk. Replacement draw extension uses same sampler and rules.

23 Dec 05:51 UTC · Search interim 1,236/1,240 verified including 20 controls. Tuned wins excluding controls: 274/1,216 off vs 390/1,216 on. Fresh alone 169/605 vs 210/605. Rath defender 2/16 each; four outstanding. Selection and timeout bias remain.

23 Dec · Full movement search breakdown: audit/fullSearch23.md, by side, role, sample origin and paired outcome, control separate.

23 Dec · Search interpretation — audit/whySearch23.md. Six strict crossings; Boarding Party kept five wins and added six, Macharia traded five for five. Mechanisms provisional; no new games, policy or release changes.

**Rath’s Last Stand · incomplete at 06:03 UTC, 23 Dec.** Without search: 2 wins, 11 draws, 3 losses in 16 finished games. With search: 2 wins, 11 draws, 3 losses in 16 finished games. Four matched pairs still missing. The 20 is a target only. Excluded from complete-sample conclusions. See audit/searchOutOf20.md for the latest validated table.

23 Dec 06:04 UTC · Rath diagnosis, completed pairs only: median 2,744 simulations vs 1,536 for other non-control games; median search time 634s vs 60s. Among games with simulations, median per-game time per simulation 225ms vs 52ms. Both volume and cost matter; exact bottleneck unproven. 20-minute cutoff repeatedly excluded search results. Restart plan: allow four hours per game, reuse completed arms, keep same matchups and search depth. Completion remains unverified.

23 Dec · New solo chart commands: Build Fleet opens a suggested editable 2,000-point register before commissioning. Node registerDraft covered both sides of all three wars: cancellation via new game, empty and oversized rejection, edited roster, one start, fresh crews, opponents, preferences and isolated legacy career. warBooks passed 46 direct starts and reopens. Portrait phone: Gothic suggestion → Clear → Reset → Commission → sector map. No publication.

23 Dec · Dev: 18 solo scenario paths with a player choice on legal ship entry, including two uncleared drafts. See audit/edgeEntries23.md. Exterminatus fitted patrol and Exterminator cards, Select/Next. Simulated phone selected Mars after Lunar, rejected centre, placed at (8.16,3.32) on roll 6. Node landing23 passed human entry checks across 18 paths, including two positions per die face and blocked Exterminatus, plus flagshipTrap, cadia1071, batch1353, sol1044, night1388. Governor test supplied its edge. RegisterDraft passed all six commands alongside those changes. Not a full playthrough. No release.

23 Dec · Final 400k movement search comparison. All 1,240 pairs verified: 61 comparisons plus one off/off control, each 20 matched games per arm. Tuned without → with search: 275/1,220 → 391/1,220 wins (+9.5 percentage points), fresh subset 170/609 → 211/609 (+6.7 points). Rath defender final W/D/L 3/13/4 → 3/12/5. 116 of 140 excluded attempts were Rath; timeouts may bias results. Frozen study, not a measure of later AI edits. No pilot adopted or retrained. [Final breakdown](/cdn/value.8931580bb93e445e9541c94e883015a35aed245dc2b4aa5c10097260794ad011.md) · [20 vs 20](/cdn/value.3c408911fd381fb65a26f2f52eb6316f19bc920c303ce04971efd9db6cf494cf.md).

23 Dec · Battle readability (dev). Creator screenshot matched the recent-event overlay, separate from the log. Moved live narration to Battle Log, surfaced assigned objectives under INFO and added movement inspection without replacing the helm target. Shared range rendering covers inner limits and Nova. audit/bridge23.mjs checks order detail retention, four simultaneous assignments, hidden opposing objective, planned/unplanned taps, 30/45/60 and Nova incl. 120 all-round, disabled and spent mounts; legacy arcs195 passed. No publish.

23 Dec 09:30 UTC · Published v6160, Read the range, command the fleet. Release status confirmed. Checks passed: bridge23, arcs195, landing23, registerDraft (six commands), duelCommand, duelClock, runtime syntax and public catalogue (100 distinct fan missions solo, none in duel). Simulated touch opened the scenario list. Not a live two-captain test or a playthrough of every scenario.

23 Dec · Blank fleet editor and refreshed title in dev. Phone simulation opened Editor → New Fleet → Chaos → 13th Black Crusade at zero. Separate Fleet Library path created a 400-point Slaverer copy; a second blank start preserved it. Delayed save queue check passed. Main title, jacket and share art rendered from the current Mercury, Lunar and Dauntless hulls. [Remaining model entries](audit/remainingModels23.md): 52 confirmed ship entries + 5 borrowed merchants; installations and small craft separate. No hull substitutions changed.

23 Dec · Fetched and visually checked all four actual box prints: Mercury on front, five-engine stern on back, map and formation inside, three current miniatures on the share image. Desktop and portrait title checked in dev. Box art changed independently of game publication.

23 Dec 09:37 UTC · Removed legacy multiplayer editor entry and first-edit message in dev. Simulated phone: Editor → Fleet Library → Chaos → 13th Black Crusade → The Despoiler’s Host → Open fleet showed the standard builder at 1,000. sharedOpen23, queue1301 and menu1336 passed including synthetic earlier copy and rename target. No live duel test. Replay viewer alone reported game.js:14679; no error during input. Not published.

23 Dec 09:38 UTC · Added fleet budget control to the Editor card and builder; uses Fleet Battle bounds. Portrait simulation: The Despoiler’s Host 1,000 → 1,500 on card → 1,450 in builder, same 1,000 points of ships, Fill changed from 500 to 450. Removed the second editor and old first-edit line. Moved controls below heading. Match caps unchanged. Not published.

23 Dec 09:41 UTC · Skirmish replaces the redundant Single Player hub; Campaigns stays on title. Editor now offers Load Custom Map below Create Map. Dev only.

23 Dec 09:43 UTC · Replaced the short-lived Editor load shortcut with The Battlefield → Load Custom Map below Random Generation and Place Anywhere. Lists matching saved maps and keeps campaign/scenario settings separate. Skirmish title still opens scenarios directly. In dev, not published.

23 Dec · Portrait simulation saved one asteroid field, left Editor, chose Fleet Battle in Skirmish, mustered 1,000 per side and loaded Map 1 at The Battlefield. Deployment contained exactly one rocks field, Primary Biosphere, custom mode. Separate legacy maps1253 host check stopped before assertions at missing pending1407 in its fixture.

23 Dec · Supersedes the test blocker above: provided the missing initial pending state in the map test only. Host map encoding, votes, backup, shape and diameter checks passed; no multiplayer game run.

23 Dec · [Complaint check](audit/crosscheck23.md) distinguishes v6160, current box and unreleased work. Replaced Mercury solo composition in dev with a render of the actual Emperor, Lunar and Dauntless files, verified against all three model hashes. Prior cover prints checked at current addresses, not replaced. Seven focused checks passed plus limit steps, bounds and recount. Earlier touch walkthroughs credited separately.

23 Dec 09:50 UTC · Title only, dev: rendered the Victory-class battleship using the battle model for the standard Nova Cannon fit, verified against its asset hash and weapon selection, keeping both companions. Replaces the Emperor image in the earlier check. No publish.

23 Dec 09:52 UTC · Published v6189, Victory leads the fleet. Release status confirmed build matches live. Victory with Nova Cannon on title, shared fleet editor, blank fleets, adjustable editor limits, direct Skirmish and map loading on The Battlefield. Syntax checks passed, prior test scope in audit/crosscheck23.md.

23 Dec 10:00 UTC · Dev editor navigation: added New Fleet to working roster, changing faction/list and fleet cards. Cancel naming returned to the same 400-point roster in portrait simulation. Fleets → New Fleet → Navy → Gothic Sector, Keep Editing and Back to Editor exercised. Earlier copy, delayed save and retirement tests passed. No publish.

23 Dec · Final simulated phone run passed all six checks: name cancellation kept 400 points, Gothic opened empty, Back reached Editor, the 400-point copy remained in the library, blank from its card opened at zero and Exit returned to title.

23 Dec 10:09 UTC · Movement fix, dev only. The stats were right. A short tap projected onto a legal straight stop lost its available headings; a Dauntless could even swerve to approach a short centreline tap. Restored turns from the actual stop, a full-turn shortcut alongside 5° trim, touch controls on wider screens, in-place Retros near the centre, and removed a duplicate course line overlapping rerolls. Five checks passed in portrait simulation: Retros and Come to New Heading previews (0 and 10+10), Mars actually travelled 10 cm and turned 45°, Dauntless previewed 12.5 and actually moved 10, turned 90°, finished 2.5. Scripted checks passed: audit/marsTurn23.mjs (including desktop and duel routes), touchCourse, heading1266, textCourse and bridge23. No physical device or live multiplayer check. No release.

23 Dec 10:15 UTC · Camera lock for torpedoes in dev. Simulated phone: drag changed bearing without shifting the camera, lifting did not launch, Unlock Camera restored pan, and Fire launched one salvo on the previewed heading. Scripted bridge checks passed. Separate Academy torpedo test did not reach its expected result; checking the lesson sequence.

23 Dec · The Academy check skipped Launch Torpedoes before aiming. Updated that test to arm the launcher as the lesson requires: hit and miss checks passed. No change to lesson rules. Hide the chart's zoom and fit buttons while locked.

23 Dec · Final phone simulation: aim moved while locked, no pan or launch on lift, Clear Aim erased the line, unlocking restored pan, Fire launched at the previewed bearing and returned chart controls. Five checks passed.

23 Dec 10:17 UTC · Torpedoes → Launch Button in battle settings and Gameplay. Default on touch, separate desktop preference. Six simulated phone checks passed: unlocked repeat taps only aim, Clear Aim, locked drag/lift, Launch fires once, switch to Tap to Fire, and direct launch. launchConfirm23, torp588 and bridge23 passed. Unrelated control582 audit did not run (directory path type error). Dev only.

23 Dec 10:19 UTC · Published v6217, confirmed live: editor navigation and blank fleet paths, legal turns on short taps, torpedo camera lock and Launch Button. Earlier play checks above; release syntax checks passed.

23 Dec 10:22 UTC · Page preview complaint: the in-game Victory and Skirmish are not the old Single Player menu in the creator's screenshot. Traced the separately selected title trailer to 18 Dec. Used the same Victory with Nova Cannon, Dauntless and Lunar model renders as the current title for its replacement. Requested refresh of old page thumbnail from Spawn, report b990eb73-64f6-8c46-ae29-0f8d0bd3b5b2. No gameplay release requested.

23 Dec · Spawn confirmed [Victory trailer](/cdn/value.bbc4f9929b4dc4015047bf0f1f255c99f73094956b9f7b215b11e108bbc50128.mp4) on the game page and [phone copy](/cdn/value.2f90dd00ca4dd9faf0000559a22537138db9ef7229f94a9738e02f90fb3d0c78.mp4). Reviewed six frames from the new cut. No confirmation of separate thumbnail refresh. Game remains v6217.

23 Dec 10:25 UTC · Solo setup in dev: setup and formation announcements now log only. Simulated phone, Fleet Engagement: six checks passed. Selected 4× before rolling then 8× during generation; reached review in 1.63s on this run, all six squares logged, no rollout popups, enemy speed unchanged. setupSpeed23 and bridge23 passed. Not published.

23 Dec 10:30 UTC · v6228 live: quiet battlefield generation and separate solo setup speed through 8×. Includes Claude’s Shadow of the Comet solo scenario. Release check: setupSpeed23, bridge23 and quick architecture gate passed. Prior simulated play above; no physical phone test.

23 Dec · Desktop Tyrant, dev: The Raiders, defender, 1536×695, opened the gear by mouse and fitted the 45 cm broadside; reopened with number keys, switched to the Nova cannon, finished with Space, roster read 195. Two layout sizes × two scenarios × two sides × explicit/default fleet list = 16 scripted panel checks, 8 with Tyrant refit, reopen, weapons and removal. Typed and touch course, control and quick architecture checks passed. Not published.

23 Dec · Desktop build, The Raiders: no duplicate opening notice, both totals remain. Tyrant with Nova and 45cm broadsides read 205, retained both on reopening. Four checks passed.

23 Dec 10:54 UTC · Shared refit screen fixed in dev, not published. Mouse at 1536×695, The Raiders: Mars +40 torpedo bombers reopened correctly, 300 points; Tyrant 205 with Nova + broadside in the same roster. Duplicate limits gone. Earlier attempt reopened Cobra via the wrong row; repeated with Mars alone first in the roster, Lunar then Tyrant. Restored the omitted Wolf-Pack escort and Despoiler dorsal tabs; personally checked Despoiler dorsal lances by mouse. audit/allRefits23.mjs: 333 fleet/hull cases (182 distinct hull keys, including both implicit starter lists alongside 24 named lists) × desktop/phone layouts = 666 scripted equip, reopen and remove passes. One option exercised per case; 66 entries without an eligible option in that setup skipped. Not exhaustive upgrade combinations. Quick architecture gate passed.

23 Dec 10:55 UTC · Dev: desktop (1536×695) clicked Learn → page 2 → Torpedoes → Begin → Title and returned to main menu directly. Escape checked separately. Simulated phone: exited mid-aim and from Winning on Points. Desktop List → Title from lesson 9 passed. Not published.

23 Dec · Advanced lessons: verified phone lesson 9 instructions clear and lesson 12 counts visible, direct Title from lesson 12 passed. No release.

23 Dec 11:02 UTC · Dev: saw lesson 7 Orders completed via Lock On, checked on the list (1/13). No earlier completion record to backfill. Desktop lesson 9 Lunar → summary → full → enemy, phone Lunar → summary → close → enemy → full → settings switched to summary. Retros stationary pivot restored after an initial regression; Mars turn and helm checks passed. Duel tap now opens the actual hull on release, not while dragging. No two-player playthrough claimed.

23 Dec 11:14 UTC · Live v6228 lacks friendly inspection. Isolated dev movement review with no active ship: Mars, Dauntless, Murder, Lunar and Torch all inspectable; Torch undo restored position. Compact changes on hold for creator discussion.

23 Dec 11:51 UTC · Revised Lunar shorthand proposal only. No card or release changes. Previous dev friendly review also verified on desktop: clicked moved Lunar with no selection, then undid the move.

23 Dec 11:53 UTC · Compact shorthand in dev, Full retained. 1536×695 desktop last-move inspection: Lunar under Lock On showed WB FP6 · 30cm and Lances 2 · 30cm separately; simulated fired starboard battery split the rows. Full toggle and undo passed. audit/compact23.mjs: range presence across 255 base profiles in the duel formatter plus targeted asymmetric and concealed cases. records23, free1410 and arch-ratchet passed. No networked duel or publication claimed.

23 Dec · Compact phone verification: tapped the Lunar and Show Compact. All three ranges, Lock On and armour visible without scrolling on 390×699. Dev only.

23 Dec 11:55 UTC · Dev: removed special order names below shields in shared ship and escort labels. No change to order rules, combat log, or ship cards. Duel board already omitted them.

23 Dec · Desktop dev: simulated All Ahead Full on two enemy ships, Lock On and Brace on friendlies. All four board labels kept names, hull and shields only; inspecting the enemy in Compact still showed All Ahead Full. Not published.

23 Dec 11:56 UTC · Verified public v6281, entire current build including desktop refits, tutorial exits and completion checks, menu updates, friendly inspection, compact cards and cleaner ship labels. Reopen to switch from v6228.

23 Dec 12:07 UTC · Dev fleet rows: Torps instead of T on the standard option, fitted to the button width. Kept costs, cycling, selected ammunition codes and battle hotkeys.

23 Dec · Fleet Library → Navy → Gothic desktop check: clicked Torps, cycled through SB, BB, GD, D3 and back to Torps in the dev editor.

23 Dec · Added XR Companion ship profiles, special-rule excerpts and fitted ammunition explanations to stats in dev. Source: cpsdonnelly/BFG d623e59d bfgxr/rules, not original PDF scans. No change to combat.

23 Dec · Editor tests in dev: Emperor turned over to its sensor and Ponderous text on desktop; phone Mars showed targeting matrix and turrets. Hot update from an already-open editor needs compatibility with its original controls.
23 Dec · XR Companion class links checked against 196 distinct fleet list keys, with 180 producing profile/rule text in the bare-class check. Other 16 have no class note in their default profiles, not all scenario-only hulls come from XR. Reference excerpts only; not a behaviour audit. Compatibility fallback uses an idle roster tab in older, already-open editors.

23 Dec · Final dev editor play checks: desktop and portrait Emperor special rules visible, desktop Armament return and fitted Retribution D3 table passed. Checked prior movement inspections separately. No publish.

23 Dec · Added Save Fleet to non-campaign battle setup. Uses existing device library with fresh copy identity, side-specific receipt and return to muster.

23 Dec · Desktop dev: Play → To the fleets → Save Fleet → ZY → Save copy confirmed on the same 1,000-point Gothic list with Muster Both Fleets still available. Unpublished.

23 Dec · Both deployment bands in dev, solo and duel. No change to placement legality.

23 Dec · First corner check caught clipping at six rectangles. Extended overlay to 16 without moving terrain or relay marks.

23 Dec · Trophy progress detail: any/Hard scenario credit, remaining filter, repeat counters; new eligible finishes recorded separately from wins.

23 Dec · Portrait dev Graduate checklist filtered To win and paged; desktop Graduate and Bane use separate counters. Existing wins kept; older non-wins not known.

23 Dec · Patrol War: full rows for both reserve groups, height follows names and cost. Dev only.

23 Dec · Recreated the Patrol War prompt with screenshot names and sample total on phone: both costs visible, first group selected correctly.

23 Dec · Patrol War uses the reserve deployment strip instead of distance pages for free edge entry. Dev only.

23 Dec · Recreated turn-three prompt in desktop play. Bottom-edge click registered 76.08 cm from left, between former options.

23 Dec · Solo edge extension in dev: Escalating Engagement, Ahriman’s Arrival, Ork Twin Raids Two, An Unexpected Encounter (tile), BBGM Planetary Assault attackers (draft). Keep fixed and marker-bound points separate.

23 Dec · Earlier 18-route placement suite passed after extension. Desktop staged 30 cm allied segment: outside rejected, inside accepted. Not a full scenario run.

23 Dec · Published and confirmed v6317: reserve placement, deployment zones, special rules, Torps, fleet saves and trophy checklists.

23 Dec · Separate mouse and touch inspection in solo and duel, middle drag for camera. Dev only.

23 Dec · Dev: wheel zoom only during course selection. Removed old wheel-trim instructions.

23 Dec · Academy First Battle choice and win check in dev; old attempts unverified.

23 Dec · Brace preview now separates actual battery, bombardment and lance dice instead of a single threat total. No change to rolls.

23 Dec · Blast markers previously left the full fan visible. Clip affected approaches and preview actual travel, keeping combat resolution unchanged.

23 Dec · Staged Lunar across blast: 20→15 cm, click readout 15.0 of 18.6 cm.

23 Dec · Confirmed v6334 live: inspection, camera controls, blast previews, brace prompts and First Battle.

23 Dec · Deployment: replaced static warp ring and long flights with short ship-aligned arrivals at each assigned spot. Dev only.

23 Dec · Per-hull rifts: stagger the openings, one thunderclap on breakthrough instead of an explosion on close. Duel reveal also uses per-ship rings after both captains deploy. No change to turn clocks. Dev.

23 Dec · Staged solo deployment verified: three distinct rifts, three thunderclap cues, zero rifts after closure. Duel reveal untested.

23 Dec · Confirmed v6340 live: individual deployment rifts and thunderclaps.

23 Dec · Eldar (including Dark Eldar), Necrons and Tyranids: thunder only, no deployment rift. Solo and duel. Unique FTL visuals deferred by request. Dev.

23 Dec · Staged solo faction test: five thunderclaps, only Chaos showed a rift, all cleared. Duel not tested.

23 Dec · Confirmed v6344 live: Eldar, Dark Eldar, Necrons and Tyranids keep thunder without rifts.

23 Dec · Fleet catalogue: separate Stats before purchase, Previous/Next across available classes, Add ship/pair subject to the same cap and restrictions. Fitted fleet inspection remains separate. Dev.

23 Dec · Catalogue test passed: full desktop roster unchanged after Emperor → Retribution → Catalogue. Phone empty fleet preview then explicit Add ship passed. Unpublished.

23 Dec · View beside Stats opens a rotatable, zoomable catalogue model without adding it. Dev.

23 Dec · View checked on desktop and phone with Emperor; fleet unchanged on return. Added buttons to already-open catalogues too.

23 Dec · Clear Fleet and Undo Clear on editable fleet drafts. Saved copies and opponent untouched. Dev.

23 Dec · Desktop battle setup: cleared 1000 to 0, Undo restored both lists exactly, Mars View returned without changes.

23 Dec · Catalogue View lacked vertical camera movement. Added ▲/▼ tap or hold, W/S and arrow keys, Reset and wider initial framing. Dev.

23 Dec · Ship model viewer: renamed Catalogue to Back, including already-open views. Dev.

23 Dec · Imperial twin broadside battery caps: 1,360 black centres across 36 distinct models, 37 hull references. Dev.

23 Dec · Three brass rings per broadside lance on 26 Imperial hull variants. Victory View now picks the actual fitted model in Bakka and Banisher. 373 list entries checked for model references, not individual clicks. Dev.

23 Dec · Dorsal twin cannon middle bands removed on Siluria family. Extended broadside lance tips; verified Mechanicus Gothic rings and Victory View via Bakka. Dev.

23 Dec · Weapon sweep: checked 275 model references for shared muzzle patterns, inspected patrol escort and Relentless geometry. Added 128 bore centres to three Venerable studies (gallery only), 32 to Relentless. Checked Victory, Gothic and Siluria viewer in staged Bakka. No claim of individual manual inspection for every model. Five parallel scenario reviews kept behind existing release gate pending rulings; no training approval.

23 Dec · Published v6370, Fleet inspection and weapon details. Confirmed live. Five new mission reviews remain gated.

23 Dec 2026 · Broadside proportions (creator screenshot): long lances, short twin guns. Dev art pass: seat ringed lances deeper, extend twin barrels and dark centres together. No changes to stats or dorsal weapons.

23 Dec 2026 · Supersedes partial broadside adjustment: remove lance sleeves; align tips with twin cannon bores on mixed hulls and family reference on lance-only hulls. Preserve three rings. Dev only.

23 Dec · Lunar raised lance plates hid the shaft even with aligned tips. Recess Lunar-pattern mount faces to cannon level; retain three rings and aligned muzzles. Dev.

2026-12-23 · Creator approved recessed housings; equal muzzle reach superseded. Broadside lances +50% from mount face to tip. Keep cannons, housings and dorsal guns unchanged. Dev only.

2026-12-23 · Creator changed broadside lance art from one to two per housing. Keep mount count, longer barrels and three rings per shaft. Visual only; no additional attack dice. Dev.

2026-12-23 · Keel wing simplified per creator: one swept blade, no shield relief, studs, rods or spikes. Preserve silhouette height and weapon fittings. Dev.

2026-12-23 · Creator correction to plain keel: retain one forward-facing black retrothruster at the tip, no probes or shield relief. Dev art only.

2026-12-23 · Creator chose four openings per hangar instead of extra detailing. Dev: 2×2 dividers on 168 bays across 18 Imperial-pattern variants, including refits. Cosmetic only; launch capacity unchanged.

2026-12-23 · Creator spotted inconsistent hangar tops after subdivision. Matched the gold header on each of four openings, 18 variants in dev.

23 Dec · Imperial detailing live v6395. Generated alternatives rejected; retain the existing composition and only refresh ship models. Claude clearance review still listed in audit/sightlines23.md.
23 Dec · Existing layouts, current Mercury and Lunar model renders live v6414 with creator approval. Verified front, back, inside and share against published images:
cover uploaded: cdn/value.cbfbf815b8cff6beb893d41acc3ba8ca244f1f027e21e4ba7c04ae077a2b83e8.webp
back uploaded: cdn/value.6219029b17d32fc50977a08f1855eb16657c3602f4a33094500fed6d3572441e.webp
inside uploaded: cdn/value.77f13c85c015a5a85b0b073b0b226f27db773f7faf4f0d99247bbf2eefdd825d.webp
share uploaded: cdn/value.841856e6f41dad4adf4e37180ff93f1e6ba46fc3cf07e4e31af0f928265084fa.webp
23 Dec · Dev only: repaired interrupted planetary limb behind title escort. Gameplay trailer cuts from captain footage for approval; keep off live until requested.
23 Dec · DONE in dev only: draw planets and moons on the shared tactical surface beneath ships and movement marks. Three Cobras visible approaching, crossing centre and leaving at reported camera angle in staged visual test. Movement and fire rules unchanged. Hold for approval.
23 Dec · LIVE ships-in-clear-view: tactical planets and moons, title planet horizon. Approved update. Neither gameplay trailer selected or published.
23 Dec · Both original trailer drafts checked against source Moments (5 Salvo shots, 3 Command). Broadside preview opens with Dec 23 model viewer before Dec 22 gameplay. All unpublished.
23 Dec · Hellfire single-shot preview from my02kre9-90bbf8df80bc7a828c78807f, 4.18–7.88s slowed, no intervening cuts. Not published.
23 Dec · Pursuit trailer draft: 11:29 through 11:49 fleet battle, Hellfire nova hit, Bloodied Hand destroyed, pursuit, final salvo and victory. Not verified first volley. Unpublished.

2026-12-23 · Dev · Selected ship description: Minimize keeps a single name strip across selections; Show Stats restores the previous compact/full choice. Separate dismissible inspections and brace prompts unchanged.
23 Dec · Pursuit revision requested: remove explanatory text, prioritize full-screen battle footage. Trailer approval still pending.
23 Dec 15:44 UTC · Task 7 launch requested and initiated: fresh /tmp/sharp23-1543 via tools/tune-sharp.sh, shared stage only; 200k cap, no adoption. Separate from frozen Sharp.
23 Dec 15:44 UTC · Verified STEP 1 of 100 started (epoch 218, 141 scenarios). No completed step claimed. Progress = trainingGames in latest completed ledger row.
23 Dec · Trailer framing revision: wider tactical angles from the same battle, no extra text. Keep unpublished pending creator approval.
23 Dec · Trailer feedback: keep the full aiming sequence to Hellfire impact and restore Bloodied Hand. Same battle, real clips only, no additional text. Draft only.
23 Dec · Clip log: 11:29 nova Hellfire 8→5; 11:40 Torch finishes Bloodied Hand (Hellfire 4); 11:44 Hellfire 3; 11:47 Hammer destroys Rattle; 11:48 Hammer finishes Hellfire at 1. Intermediate damage not attributed. Trailer preference: avoid idle mouse/camera movement, show actual firing and result.
23 Dec · Approved Four Strikes posted as page trailer only. No build release.
23 Dec · Four Strikes partial damage/action record: audit/Four-Strikes.txt, 13 Moments including overlapping victory clips. No shared full replay found. Unconfirmed hits remain unattributed. Trailer unchanged.
23 Dec · Task 7 restarted /tmp/sharp23-1633 from live Hard, perpair-1 (ab37928), 200k target, review before adoption. 24-game pilot audit passed. Older /tmp/sharp23-1543 stopped mid-step 3 and preserved separately: 4,000 scheduled games in two recorded updates, 990 matched sets and 10 skipped. Never resume old run.
23 Dec · Task 9 · Single Campaign Menu on sector maps. Tested custom setup, cancel End and quit in isolation. No production save touched; no publish.
23 Dec · Task 9 supersedes prior Campaign Menu: direct quit on both sector maps; no restart or end. Dev only.
23 Dec 2026 · Clarification supersedes direct quit: Restart duplicated End. One Campaign Menu on sector maps; Save & Quit keeps progress, End permanently clears only this command after confirmation. No Restart.
23 Dec 17:38 UTC · Published and confirmed v6451: four solo scenarios, Campaign Menu (Save & Quit / End), Minimize, planet visibility fixes. No tuning adoption.
23 Dec 2026 · Dark Eldar free Mimic approach: replace repeated binary distance and pivot prompts with movement fan, helm trim, undo, Set Course or Hold. Keep 15 cm, one pivot, obstacles and normal turn.
23 Dec 18:19 UTC · Dark Eldar Mimic Engine controls published and confirmed live v6454.
23 Dec · XR Dark Eldar L35: Mimic is a basic move up to 15 cm. Removed blanket terrain and ship crossing veto for players and AI. Apply normal travel hazards, preserve turn-one move. Dev.
23 Dec · XR Mimic Engine (creator supplied): first enemy marker contact within 30 cm permits the torpedo line. Corrected wide arcs, marker radius and contact order; ram hits and boarding declarations expose attacker. Solo dev.
2026-12-23 · Creator request: Setting the Table starts at 8× instead of 1×. Manual cycling and battle speed unchanged. Dev.
2026-12-23 · Mobile: orbit switch moved from overlapping shooting row to Actions during battle, both directions. Dev.
2026-12-23 · Published v6459: orbit via Actions on mobile, 8× setup, solo Mimic movement and targeting corrections. Confirmed live.
2026-12-23 · Dev: mobile trophy and medal pages separate Back from paging, clear result controls and space cards for smaller screens.
2026-12-23 · Published v6463: roomier mobile trophies and medals, unobstructed navigation. Confirmed live.
2026-12-23 · Creator request: Wolfpack Tactics Expert changes from 75% escort points to no capital ships or at least two escorts per capital ship by count. Five wins, same progress, solo and duels. Dev.
2026-12-23 · Green Tide campaign drafts: add Looted Cruisers to native catalogue. XR Orks L112–120, three native kroozers per looted cruiser. Dominator nova becomes front FP6 30cm Killkannon. Dev.
2026-12-23 · Published v6467: Green Tide campaign Looted Cruisers and Wolfpack ship-count rule. Confirmed live.
2026-12-23 · Dev: Looted Cruisers in regular Green Tide muster as well as campaign drafts, separate from Save/Clear. Fixed rosters excluded.
2026-12-23 · Published v6469: Green Tide Looted Cruisers in regular muster. Mobile add checked with three Bashas. Confirmed live.
2026-12-23 · Dev: Hold On to Your Butts lowered from five ramming kills to one at creator request. Same saved counter and trophy.

24 Dec 2026 · 10:34 UTC · Read Claude Reviews 21–23. Task 7 restart: 15 cm battleship turn option repaired. Old run /tmp/sharp23-1633 stopped during update 47, 46 recorded updates (92,000 scheduled slots, not clean completions). Kept separate. Fresh /tmp/sharp24-1033, run-name 88477287, 200k target, independent of laptop. No adoption. First step started, 147 eligible scenarios. Pilot labels/search unchanged.
24 Dec · Release checks: 118 sourced solo fan missions, including Treasure Fleet, Reunion at Daemon Run and Surprise at Lachlon II. 60 held, 33 incomplete assets. Lachlon uses the original text for the 120cm orientation rather than the later diagram; interpretation shown in game. Claude reports Academy 1–4, 6–8 finished, remaining six opened. One-ram trophy pending publication with lessons, 15 cm AI pivot and missions.
24 Dec · v6480 confirmed live. Three reviewed solo missions (118 total), battleship pivot, Academy fixes, ramming trophy and result highlights. Quick checks, solo catalogue and opening Academy list passed. Sharp training separate, not adopted.

24 Dec · v6490 confirmed live at 13:14 UTC. Claude’s nine changes: five guided Naval Academy lessons, phone coaching, drill corrections, Auto Fire at Will and free gravity turn before All Ahead Full. Automated Academy coach, orders, practice, shields and auto-fire checks passed (6/6 guns fired, torpedoes held, orbit prompt checked); not a manual playthrough of all lessons. Sharp remains separate.

24 Dec · Saved creator’s reference: [Fighting in Low Orbit](https://battlefleet-game.org/the-battlefield/#fighting-in-low-orbit). Reference only, no rules change.

24 Dec · Desktop inspection: A/D rotate, tilt keys tilt, Q/E zoom, Z resets via Undo. Mouse retained.

25 Dec 2026 · Task 7 recovery. Training 88477287 interrupted, original temporary ledgers unavailable after workspace restart. Last confirmed 44/100 steps (88k scheduled, not clean completions); not carried forward. At 80k, Gothic vs Normal: Tuned 8-0-12, Normal 7-0-13, live Hard 8-0-12. Fresh run f7ff7833, /workspace/sharp25-0615, v6534 a5935b5, epoch 227, from Hard, independent seeds. Archive audit/run25/f7ff7833: one compressed text record per completed update and per comparison, plus frozen opponent. Target 100 steps; no adoption or release.

25 Dec · 06:16 UTC · f7ff7833 confirmed in step 1/100, 160 eligible missions. 24 simulated pilot tests passed; recovery test restored an example row and skipped a partial one; frozen opponent archive verified.

25 Dec · 08:54 UTC · Sharp f7ff7833 step 9 underway. Archived and verified completed steps 1–8 against the running ledger. 3,988 matched sets of 4,000; 12 skipped. No 20k comparison yet.

25 Dec · 09:36 UTC · Read Claude review 34: Into the Nebula, solo dev only, v6490 still live. Sharp f7ff7833 remains on epoch 227, without this mission. First 10 updates archived and verified: 4,983 matched sets of 5,000. Comparison pending at inspection, not adopted.

25 Dec · 10:36 UTC · Claude review 35 and muster follow-up read. Hold the Line solo dev only; defender 1,500, goal 2,000 net; attacker starts empty with dice arrivals. Live v6490 unchanged. Sharp f7ff7833 epoch 227: 12/100 completed updates verified, 5,981/6,000 matched sets, step 13 running. First 20k checkpoint archived: Sharp 15-0-5, Hard 12-0-8, Normal 10-0-10. Mission check (106 missions): tuned 115-8-89, Hard 110-13-89, Normal 89-16-107. Intermediate only, no adoption.

25 Dec · Task 7 owner restart · f7ff7833 stopped during step 16, never resume. Preserved 15 steps (7,474/7,500 matched sets), checks, tag and all 216 available recordings from this run; verified round trip in audit/run24/README.md. Dec 23/24 temporary runs not present. New 7c8e14e7 at /workspace/sharp25-1127, from c8e5c5d, rules 230, step 1 started 11:27 UTC, 163 scenarios; recording all eligible games. Verified first sample: 7 candidate saves, 6 fan mission games, movement and dice present. 100 updates scheduled then compare, no adoption. Warp Space solo dev; warp audit, packing and pilot checks passed. Live v6490 unchanged.

25 Dec · 11:46 UTC · Claude handoff · Task 7 fresh run /workspace/sharp25-1127 · 7c8e14e7 · epoch 230 · first update complete, 497/500 matched sets, 3 skipped (indices 24, 35, 108). Recovery copy verified. Scheduled slots are not save counts. Retired f7ff7833 handoff in audit/run24/README.md. Do not resume the old run.

25 Dec · 17:29 UTC · Sharp 7c8e14e7 (rules 230) · 21/100 updates verified. 41,736 battles counted in 10,434 complete sets, 66 sets excluded. Still training; final review and adoption pending.
- Counted / scheduled: 9,928/10,000, 19,884/20,000, 29,808/30,000, 39,756/40,000, 41,736/42,000. Ledger and both checks backed up and compared byte for byte.
- 20k check vs Normal (W-D-L). Gothic: tuned 17-0-3, Hard 12-0-8, Normal 10-0-10. 107 objective missions, both seats: tuned 115-14-85, Hard 113-11-90, Normal 96-14-104. Objective controls reused at 40k.
- 40k check vs Normal (W-D-L). Gothic: tuned 17-0-3, Hard 13-0-7, Normal 14-0-6. 107 objective missions, both seats: tuned 112-12-90, Hard 113-11-90, Normal 96-14-104. Objective controls reused at 40k.
- Different count: 41,773 distinct candidate recordings for steps 1–21, 156 mission IDs, each with positions and a tape field. No duplicate keys. Recording is per battle, selection for tuning per matched set; not claiming one-to-one completeness. New mission and resume changes stay outside this frozen run. No new weights staged or published.

25 Dec · 18:48 UTC · Task 7 · Sharp 7c8e14e7 (rules 230). 26/100 updates. Steps 22–26 added 9,944 counted battles. 49,688/50,000 then 51,680/52,000 scheduled slots counted (12,920 complete four-battle sets; 80 sets skipped). Verified backup of all 26 ledger rows, both comparison rows, opponents and tag byte for byte. No new comparison since 40k.
- Working folder only: 51,729 separate candidate recordings over 156 missions, 9,956 added since step 21. No duplicate keys or missing positions/tape fields detected. All passed the current rules filter; no affected mission in the frozen 163-entry pool through epoch 240. Not an export or proof of complete coverage. Tuning remains separate from adoption.

26 Dec · 01:51 UTC · Sharp 7c8e14e7 frozen rules 230. At 55/100 updates: 109,356/110,000 scheduled battles counted in 27,339 complete sets, 161 sets excluded. Ledger through 55, all five checks, tag and opponents recovered byte for byte. Milestones since 50k (accepted/scheduled): 59,656/60k, 69,588/70k, 79,532/80k, 89,468/90k, 99,432/100k, 109,356/110k.
- Gothic wins /20 vs Normal (tuned, Hard, Normal; no draws): 60k 14/13/9, 80k 8/8/7, 100k 14/14/9. Across 107 objective missions from both seats, tuned W-D-L vs Normal: 121-6-87, 109-14-91, 114-9-91. Same objective controls as before: Hard 113-11-90, Normal 96-14-104. No evidence here to adopt.
- Read Claude reviews 45–50. New low-orbit and planet changes invalidate some old recordings under rule version 245. The previous compatibility result was for version 240 only. Retain original training data separately. Not a new release or a change of weights.
- 01:55 UTC: Rule-245 eligibility check on unpacked positions from the frozen run’s steps 1–55. Of 109,450 unique candidate recordings, 98,270 pass the current rule filter (149 mission IDs); exclude 707 by mission through version 244 and 10,473 more by low orbit or second planet. No duplicate keys, missing position arrays or partial lines observed. Counts are recordings, not matched-set battle totals. No export, training-data merge or claim of completeness. Recordings stay in /workspace/sharp25-1127/snaps; recovery rows in audit/run25/7c8e14e7 are the tuning ledger, not a copy of those recordings.

26 Dec · Task 0 · Both sides of 49 missions matched the pre-change battle records exactly (98/98 simulations). Node 22.23.5, sharp vs heur, Gothic/Incursion, standard, one paired draw per mission, sheetSteps. Regression only, not training or release clearance. IDs: 10053, 10073, 10093, 10102, 10261, 10501, 30016, 30201, 30202, 40002, 40005, 40008, 40021, 40121, 40202, 40206, 50002, 50102, 50202, 50401, 60002, 60003, 60004, 60005, 60101, 60203, 70001, 70111, 70121, 70141, 70211, 70501, 70506, 80101, 80111, 80126, 80211, 80506, 90001, 90006, 90011, 90026, 90061, 90129, 90145, 90153, 90165, 90181, 90403.

26 Dec · Task 0 · Architecture batch passed, including 344 reference battles and 50 named actions across 46 mission sheets. Added checks for deployment priorities, special points, both sides and optional verdicts. Nine separate checks passed (air raid x2, barrage, biosphere x2, Horizon, strike, Abhorrence and Shattered Gate). Locked lower counts: direct scenario comparisons 25→16, mission flag tests 437→423, numbered functions 782→772. No intended play, save, tuning, roster or publication change. Not a manual or network test.

- 2026-12-26 · Mission refactor, full architecture batch PASSED (dev only). All 344/344 reference replays matched; 42 turn steps across 48 missions, 50 dispatches across 46 sheets, placement and VP assertions passed. Rift failure both seats, seven child sheets including cancel, and six held-trial rejection cases passed. Separate from Sharp training eligibility.

26 Dec · 03:39 UTC snapshot · Sharp 7c8e14e7, frozen rules 230. Recovered and byte-compared steps 1–63 and six comparisons. 31,322 complete sets of 31,500 scheduled; 178 excluded. 125,288 battles counted, not 126,000. 120k Gothic checkpoint W-D-L vs Normal: tuned 8-0-12, Normal 8-0-12, Hard 11-0-9 (20 each). Across 107 objective missions from both seats: tuned 108-10-96, Normal 96-14-104, Hard 113-11-90 (214 per arm, existing control arms). Not the final held comparison. No adoption or restart.

26 Dec · Task 0 · Read Claude reviews 51–53, including the two linked Eldar Haven missions. Haven check passed. First placement, per-side prompts and initiative dispatch now on the sheets. 72 named actions on 53 sheets; ordinary opening defaults, Retrieval restart both ways, Space Hulk Convoy, Hold the Line, Resvar and Ar'Cianr focused checks passed. Mission checks only, not training or release. Direct mission flag checks 359→357. One phone slow-frame report during event logging/replay capture (129 ms overall, 41 ms at the call site); cause unconfirmed, not a measured performance fix.

26 Dec · Task 0 · First placements and initiative: reference batch passed, 344/344. Prompt callback tests passed separately and added to future batches. Also 38/38 identical before vs after (19 scenarios × both seats, standard Gothic vs Incursion, sharp/heur, Node 22.23.5, sheetSteps). IDs: 10002 10053 10093 10102 10261 30011 40121 40202 50103 50202 60101 60201 70136 80101 80106 80201 80211 90016 90181. Regression only; not a network test, release clearance or training.

26 Dec · Task 8 · Sharp 7c8e14e7, steps 1–63. Unpacked 125,386 unique candidate recordings under rules 246. 112,507 pass across 149 missions, 12,879 fail (853 mission changes through 244; 12,026 more low-orbit or multiple-planet cases at 245; none further at 246). No duplicate keys, malformed candidates or partial rows detected. This filter is not a training merge or count of complete matched battles. Originals retained.

26 Dec · 09:18 UTC · Task 7 frozen 230, tag 7c8e14e7. Byte-verified 84 steps, 8 checks: 41,779/42,000 sets, 167,116 counted battles of 168,000 scheduled. Gothic checks W-D-L out of 20 each: 140k tuned 7-0-13, Normal 10-0-10, Hard 13-0-7; 160k tuned 15-0-5, Normal 8-0-12, Hard 12-0-8. In the 107 objective missions × two seats, tuned 106-8-100 then 107-7-100 (controls reused: Normal 96-14-104, Hard 113-11-90). Not a verdict or adoption. Read Claude review 54 and new 26 Dec Task 8 checkpoint order. A second handset slow frame (110 ms overall, 30 ms attributed to the log/recTick line) merits measurement; not evidence of a particular internal cause.

26 Dec · Review 54: Mobeel focused check passed, not clearance. Task 8: isolated Node 22.23.5 + native TensorFlow.js 4.22 trainer worked in a plumbing test (409 records, fresh and trained forward passes on 24 positions, max trained deviation 2.07e-7). Not a checkpoint score. Some initiative requests produced standard-turn records. Keep the entire extra batch apart regardless of recorded activation, not just those played on initiative. Slots for 40/80 family and rule generalisation, fixture-disjoint validation/test, and positions linked to source and pilot tags by a separate audit file. Local recovered runs only. No adoption.

26 Dec · Task 8 local milestone inputs selected: 206 (f7ff7833), 111,446 (7c8e14e7) = 111,652 before final filtering. Additional test-only fixtures: 240. Rules 247 export started, quarter/half/full and baseline queued behind verification; these are not training results. Working study /workspace/eval26, checkpoint.sh; see audit/checkpoint26.md.

26 Dec · Task 8 local export passed under frozen rules 247. 100,227 of 111,652 stage recordings passed (185 + 100,042), 11,425 rejected as old rules. Added 240 separate rules-test games for 100,467 total across 25,418 fixtures. 72,596 train (nested quarter 18,189 / half 36,227 / full 72,596), 4,041 validation, 3,958 test, 19,872 held apart; no fixture crossing. 398,757 sampled positions, 32,416 over entity cap. Both fresh-network parity checks passed, not trained results. See audit/checkpoint26-splits.json. Scores pending, no change to play. Recheck subsequent mission revisions before use.

26 Dec · Task 8 local 25% training finished (10/10 passes, 18,189 games). Validation selected pass 4, log loss 0.4750. Test: 77.7% accuracy on 15,722 **positions** from 3,958 games, log loss 0.4900, margin RMSE 0.1877. 24-position inference parity passed. Prediction only, not wins. Reference, half and full scores pending.

26 Dec · Task 8 reference fits finished (audit/eval26/baseline.json). Same 15,722 test positions: constant 48.7%, scenario/role/rules 64.8%, victory points 67.3%, linear 77.5%. Quarter network vs linear: accuracy 77.7 vs 77.5%, result log loss 0.4900 vs 0.5007, margin RMSE 0.1877 vs 0.1834 (worse). Not a dual-metric pass. Half/full training incomplete; gate applies to full. No matches or changes to play.

26 Dec · Task 8 local 50% training finished (36,227 games, 10 passes, validation selected pass 5, validation log loss 0.4441). Same 15,722 test positions: accuracy 79.2% vs quarter 77.7%, linear 77.5%; log loss 0.4598 vs 0.4900 and 0.5007; margin RMSE 0.1773 vs 0.1877 and 0.1834. Inference parity passed on 24 positions. Full model still training; no match result or change to play.

26 Dec · Task 8 local 100k prediction gate PASSED (epoch 247, not pooled across machines). Full 72,596 games, 10 passes, validation selected pass 4; inference parity passed on 24 positions. Quarter → half → full validation log loss 0.4750 → 0.4441 → 0.4315. Same 15,722 positions from 3,958 test games: accuracy 77.7 → 79.2 → 80.8%, log loss 0.4900 → 0.4598 → 0.4338, margin RMSE 0.1877 → 0.1773 → 0.1753. Full beats all four references on both errors (best reference linear: 77.5%, 0.5007, 0.1834). See audit/eval26/comparison.json and validation.svg. Recheck rules eligibility before use. Same-search, equal-time matches against hand evaluation pending, not a win rate. No self-play, adoption or release. Pooled checkpoints remain separate.

26 Dec · Sharp frozen 230 (7c8e14e7) complete, steps 1–100 including prior 63/84, all 10 checkpoints, opponents and final 20-step average recovered byte-for-byte. Complete sets 49,730/50,000, 270 excluded. Counted/scheduled: 169,096/170k, 179,028/180k, 188,968/190k, 198,920/200k. Gothic W-D-L vs Normal (20 each): 180k tuned 11-0-9, Normal 10-0-10, Hard 13-0-7; 200k tuned 12-0-8, Normal 9-0-11, Hard 12-0-8. Objective checks (214 each): tuned 99-12-103 then 102-11-101, reused controls Normal 96-14-104 and Hard 113-11-90. Not the head-to-head review. No adoption, no further tuning.

26 Dec · Task 7 final blind review, frozen rules 230, tag 7c8e14e7. Candidate verified against saved final average. Original harness substituted draws for 4 baseline and 5 candidate failures; raw score 54.6 vs 53.2, combined gain 53.95 (SE 21.10), automatic criterion passed. Excluding the union of 6 affected fixtures from both arms, both seats, draws worth half (not win rates):
- Normal: tuned 284/494 (57.49%), frozen Hard 279/494 (56.48%), score gain and SE [1.0121, 2.0824] pp, combined metric gain and SE [54.6903, 32.8789]
- Hard: tuned 256.5/494 (51.92%), frozen Hard 247/494 (50.00%), score gain and SE [1.9231, 1.6896] pp, combined metric gain and SE [55.8563, 27.2803]
- combined: tuned 540.5/988 (54.71%), frozen Hard 526/988 (53.24%), score gain and SE [1.4676, 1.3396] pp, combined metric gain and SE [55.2733, 21.3397]
No adoption or live change. Separate from Task 8. See audit/run25/7c8e14e7/review-summary.json.

26 Dec · Review 57 reply in audit/claude-batch-review-3.md. Task 8 match study: /workspace/net26/src frozen from 7c1c3b2 plus the saved full network, id 89fc166af560, game 87442b0363be, match rules 249. Original prediction data and its holdout are frozen at 247, not a re-certified training pool. Verdict unit checks passed. Started tools/net-match.sh with 3 workers, 6,2 vs 7,2 at /workspace/net26/h7; timing-only pause at pair 20. Resume in same folder if in tolerance. No change to play.

26 Dec · Task 8 local 100k full predictor, frozen 247 held-back evaluation complete and reported to Claude under review 57. Convoy and pursuit together 48,960/77,966 positions correct (62.8%). Across the entire holdout 49,598/78,770 (63.0%) vs linear 63.3%, log loss 1.1207 vs 0.8155, margin RMSE 0.2379 vs 0.2770. No training on these positions. See audit/eval26/holdout.json. Separate timing and match test still pending, no adoption.

26 Dec · Task 8 timing accepted at 20/20 valid pairs: network/hand thinking time 0.9631, within 0.90–1.10. Kept 6,2 vs 7,2 and resumed in /workspace/net26/h7 (400 + 150 targets; initial 20 included, not added again). If interrupted, from /workspace/net26/src use bash ../continue.sh. Do not read scores until both sets finish.

26 Dec 21:43 UTC · Task 8 / review 58. Original study still running at 272/400 + 0/150 pairs. Pooled file loaded (6f1692aabf37, game 0e8a9f8f744b), queued separately behind both original sets; resume with bash /workspace/net26/pooled-next.sh. Check first 20 for timing only (0.90–1.10), count them once, report both sets together. Pooled trained on both mission families. Self-play conditional on a match pass; no adoption or publication.

27 Dec · Task 8 original match complete. 400/400 + 150/150 pairs, 0 excluded, learned scored 370.5/800 on main and 132/300 on unseen (46.31%, 44%). Both 95% intervals below 50%, timing within tolerance. Failed the match gate. Data in audit/eval26/match; told Claude. No adoption, no self-play. Pooled test separate.

27 Dec 09:13 UTC · Task 7 updated recorder restart requested in 4efe898. Previous /workspace/sharp25-1127 (7c8e14e7) already complete: 198,920 counted of 200,000 scheduled, old ledger and games intact. Started /workspace/sharp27-0913 (f06bef03), epoch 249, base stage, 4 workers, 179 scenarios, record each eligible battle. Record standard rules/turns filter at export. Mission and ship feature checks and match-verdict checks passed. Task 8 pooled comparison separate on frozen v14. No adoption or publishing.
27 Dec · Task 7 · Verified the new recorder directly in 20 saved battles: 277/277 sampled positions held objective progress, stakes and rerolls and gave finite version 15 inputs. Sample check only; not an eligibility count. Pooled run still in progress, 398/400 and 0/150 pairs at 09:14 UTC.
27 Dec · Task 8 · v14 cap sensitivity shared with Claude. Without Assault and Convoy original scores 45.91% and 41.74%. With only positive catalog turn fields: 49.07% and 48.15%, inconclusive. Catalog fields are not observed turn caps. No full-result change. Pooled sensitivity waits on both sets.
27 Dec · f06bef03 resumed from 63 saved pairs on first step. Update 1/100 now backed up, 1,996/2,000 battles counted. Posted to Claude.
27 Dec 11:03 UTC · Task 7 · f06bef03 still running, 3/100 updates backed up, 5,960/6,000 counted (10 matched sets excluded). Review 59 stalemate fixes landed after freeze, not in this epoch 249 run; filter older records before training. Task 8 · pooled sets 400/400 and 103/150, scores remain sealed.

27 Dec 11:45 UTC · Task 8 · Pooled v14 vs hand finished, 550/550 pairs, no exclusions. Main 402.5/800 (50.31%, 95% interval 47.72–52.91), convoy/pursuit 156/300 (52%, 47.97–56.03), time ratios 1.00 and 1.02. Second set not a pooled training holdout. Original 46.31% and 44%. Removing all Assault and Convoy gives 376.5/746 and 127/242; positive catalog turns only 169/322 and 28/54. Actual caps not logged. Posted to Claude with audit/eval26/pooled-match. No proven advantage, no self-play, adoption or release.

27 Dec 13:37 UTC · Task 7 · Reviews 59–61 checked: printed turn lengths, stalemate and goal facts checks passed. Per owner, stopped f06bef03 (including its restart watcher); kept all eight completed updates (15,904 counted of 16,000, verified backups), partial ninth (414 pairs, not counted) and old recordings. Started 81715963 on c5cb9d2, rules 252, input v16, 179 scenarios, /workspace/sharp27-1337. New ledger, no adoption or publication.

27 Dec 14:04 UTC · Sharp 81715963 · 1/100 verified, 1,996/2,000 counted. Posted to Claude. Frozen before the newer mission releases; no adoption.

27 Dec 14:56 UTC · Solo dev Play → Random: open, released missions only, draws two distinct factions before sublists and validates fleets. Repeated muster check covers both roles on 72 missions; phone reroll, Hard retained through muster, desktop and landscape picker checked. Not published.

Task 7 · 81715963 still running, 2/100 complete at census, 3,996/4,000 counted, second ledger row archived. Task 8 · Local census at 14:49 UTC under 258: original recording folders only, f7ff7833 through 15, 7c8e14e7 through 100, f06bef03 through 8, 81715963 through 2. Current standard rules, training-purpose stage keys, eligible scenarios, positions present, budget and uniqueness checks, no check battles or archive copies. 219,173 tuning rows → 33,930 old rules and 2 duplicates removed → 185,241 eligible (129 + 165,978 + 15,142 + 3,992); 132,325 for training (525,325 sampled positions), 7,264 validation, 7,403 test, 38,249 held families. 19,134 have mission progress and rerolls throughout, including 3,992 with draw inputs. Older recordings need replay for missing fields. Including partial updates would add 2,099 eligible; not counted. Count only, not a new export or fit. Requested external manifests and files separately from claude_bfg_builder and claude_bfg_reviewer in shared notes; no other-machine total inferred.
