# Battlefleet · what each open task means
15 December, 07:19 UTC · 32 open rows, not 32 bugs. #24 (screening all 265 sparse pages) is finished; #32 (all scenarios) added at 07:26. Remaining source questions are tracked below. Numbering keeps the older checklist IDs. No new release or training restart.

**Order:** finish rules and campaign work while collecting player evidence and reviewing sources. No guessed scenarios in play. Update the live game after non-training work, then train. Public award receipts for new achievements can only be checked after they go live.

## Rules and fleet building

**#18 · Are the ships correct?** Compare XR point costs, hull stats, upgrades, restrictions and what actually fires or launches. All 18 supplied fleets passed muster checks. That doesn’t check every possible custom fit. Six new Chaos hulls passed deployment; testing also found three refitted grand cruisers lacked special ammunition. Corrected in build, 24 launch cases passed. Check remaining variants and fitted miniatures.

**#19 · Do faction rules work during battle?** Test what happens after deployment: Marks, crews, special orders, leadership, navigation and earned abilities, including when ships are damaged or grouped. Terminator teleport and Stormbird saves passed staged checks. A working purchase button alone isn’t proof of a combat bonus.

**#22 · Who may command and what can be customised?** Check each fleet’s commander placement, swaps, price and loss of unused rerolls when the commander dies. Check allied exceptions, custom hulls, ordnance and remaining XR mission-specific loadouts. Example needing a ruling: who leads an Expedition without a Man O’ War?

**#17 · Which fleets can actually start each scenario?** Chance Encounter has 42 of 46 starts supported. Two Hive starts lack the required senior ship; Bakka costs at least 1,010 at a 1,000 cap; Kabal has an escort ratio conflict. Hidden Convoy has four unresolved roster pools (two Banisher lists, Harvest, Vanguard) when rolls exhaust choices or leave undersized groups. Its entry requires 45 cm from both long edges. 80 cm is too shallow. I recommend 180 × 120 for this mission only. Otherwise a shorter setback needs approval. No silent exceptions.

## Player reports and multiplayer

**#11 · Freezing, split replays and FPS overlap.** Two simulated touchscreen players finished ten rounds; both opened replays without a split in earlier tests. A simulated screen isn’t an actual handset. Need a real session or recording showing the stall, duplicate view or obscured stats, including when it happens.

**#12 · Infidel arc report.** 25,920 targeting checks passed, but that doesn’t explain the missing arc on the original turn. Need the failing turn or screenshot to compare the display, damage, facing and possible squadron targets. Custodian was a separate fix.

**#13 · Alternate activation and Ork withdrawal.** Follow real turns to confirm pending damage appears as crossed boxes, resolves at the correct time, and Standard still applies hits immediately. Check Ork withdrawal choices, redirection and losses with a player controlling them, not just preset cases.

**#14 · Fleet Duel orders and recovery.** Individual wing orders, patrol, release and recall are built. Check touch controls, legal roster edits and whether a real disconnect restores the correct captain’s orders without losing or duplicating any. Staged saves passed; physical dropout remains unverified.

**#15 · Friends, parties and multiplayer awards.** Check private access after rejoining, friend battle credit, rating changes, Virus transfer, and two verified mod authors for Double Tech Heresy. Verify actual public award receipts separately. A simulated win is not a live unlock.

## Blueprints only, not new playable scenarios

**#25 · Missing instructions.** The initial screen flagged 53 mission records, not 53 confirmed errors. Read the relevant source pages and 34 parent references. Identify what fixes deployment, first turn, duration and victory; separate conditional rules from genuinely missing instructions. Don’t invent the remainder.

**#26 · Mission identity.** 211 entries and ten corrections matched the register. Determine which are standalone battles, linked campaign variants or different printings. Don’t count the same mission twice or borrow an incompatible edition’s rules.

**#27 · Conflicting maps.** Resolve scale and inset conflicts. For example, #48 The Chart describes a roughly 15 cm central belt, but the inset is offset. Keep both readings visible until confirmed.

**#28 · Drawing check.** Compare each minimalist drawing to the actual text. Check edges, distances, terrain, entry routes and reachable objectives. Mark missing dimensions and redraw discrepancies without turning guesses into game rules.

## Campaign

**#29 · Finish campaign rules.** Check remaining differences from the earlier rules review and every faction’s campaign tables. Make sure rewards, skills and repairs reach the intended ship and persist into the next battle. Reviewing a difference isn’t the same as fixing it.

**#30 · Bases, appeals and faction roles.** Ordinary raider base hunts work in staged saves. Ramilies, Fortress-monastery, Tormentor and Haven have separate damage tests but aren’t deployable campaign assets. They need placement, combat, discovery, survival, relocation and repairs. Resolve the conflict between special spire appeals and the general ban on raiders asking for anything except refits or reinforcements. No free repair income from an untouchable base.

**#31 · Complete player campaigns.** Play consecutive battles, resume saved campaigns, confirm role choices including Orks, and reach all twelve faction trophies through actual results. All 23 presets restarted in tests; simulated wins and trophy files don’t prove a player can complete the whole path.

## AI after release · 10 tasks

**AI 1 · Resume Sharp.** Continue separate attacker and defender learning from 312,000 of 2 million. Next matched report at 320,000, then every 20,000. Keep versions and results separate.

**AI 2 · Pilot labels and recordings.** Verify which AI controlled each side in both archives, along with ship, weapon and victory-point data. The double swap was corrected. One of 200 sampled records had an empty position list. Find out why; an empty list alone doesn’t prove a wrong label.

**AI 3 · Train objectives more.** Give missions like destroying docks more practice than simple ship destruction. Proposed per-mission weighting is 3:2:1 for objectives, mixed and destruction. Not active. Keep comparison conditions unchanged and report full wins separately from partial successes.

**AI 4 · Retest old winners.** Earlier pilots may have benefited from delayed damage. Retest under immediate Standard damage before relying on those scores.

**AI 5 · Fair final comparison.** Use unseen battles and a fixed opponent. Compare tuned and Normal under matched conditions, include Normal vs Normal, and report uncertainty so a small lead isn’t mistaken for proof.

**AI 6 · Decide whether to change Hard.** Only prepare a replacement if the independent test supports it. Training progress alone never updates live Hard.

**AI 7 · Target selection.** Teach the AI when to concentrate fire and when to split it across ships and incoming ordnance.

**AI 8 · Multi-turn movement.** Test flanking, screening vulnerable ships, closing range and keeping distance over several turns rather than only the next move.

**AI 9 · Fleet building.** Compare fleets at equal points with identical pilots, swapped seats and unseen opponents across eligible missions. Separate good roster design from good piloting.

**AI 10 · Optimise fleets.** Use only the accepted pilot settings to look for better fleets, so results aren’t tied to an experimental AI that might be discarded.

## Separate research · five tasks remain paused even after release

**AI 11 · Compare search settings.** Test five configurations and a learned position scorer against baselines in matched battles. Agreement on 24 test positions only shows the implementations agree, not that they win.

**AI 12 · Compare Claude’s levels.** Measure each actual difficulty and how far ahead it looks against Normal rather than judging by the difficulty names.

**AI 13 · Breadth versus depth.** Is it better to consider more first moves or look further into replies? Change one factor at a time.

**AI 14 · Anticipate the enemy.** Check whether considering the opponent’s response actually beats Hard often enough to justify the extra thinking time.

**AI 15 · Longer research runs.** Last priority: make 200-game Admiral batches resumable, learn which positions are promising and skip weak branches without overlooking winning lines.

### Follow-up in the build, not public
- #18–22: Hecate bay conversion, Imperial defectors under Renegades → Reserves, and 13th Crusade daemonship upgrades. Touch simulation added Gothic and equipped Devastation (+25). Eight staged translations with spectral immunity. Crew, campaign and scenario exceptions still require follow-up.
- #25–28: [34 parent references by source](/cdn/value.f780158d31e495d1bef05b43226515413d57a3132482fa1a0d0f046be6de4c77.md). Initial text context screen for 32 blocked records. The two AdeptiCon 2009 missions specify deployment priority, not automatically initiative. No new approvals.
- #30: 144 additional station end-phase and catastrophic damage checks outside gameplay. Ramilies requires 2,000+ and cannot be bought with free planetary defence points. Haven’s MMS profile and XR note disagree on movement. Stations remain unavailable, not free repair income.

### #32 · Low priority — all scenarios (added 07:26 UTC)
Turn the reviewed scenario library into playable battles in batches. Include linked missions and distinct variants; don't mistake 211 catalogue records for 211 distinct, approved battles. Check both fleets, setup, map, objectives, AI, victory and replay for each. No guessed scenarios. The previous 31 rows remain: 32 total including this new row.

### 07:29 progress · release held
[Implementation tracker for #32](/cdn/value.27e37a002fc002be19cd685e7224808ce663e84cda48260d6b77f377fc101e13.md). No missions approved by this count. New checks: simulated touch Chaos reserve prices, 336 supplied muster records, 21 command cases, both Exterminator seats, 72 haunting repairs, 126 raid income cases. Confirmed temporary raid repair income was missing; now borrowed, never captured. Ordinary outpost search staged. Campaign stations remain outside play. Public receipts, human sessions and phone reports remain open; no verified mod authors supplied. Sharp paused at 312,000, no search restart.

### Additional work · not a release
Chaos reserves are separate from defectors. Exterminator eligibility excludes daemonships. Twenty campaign grant checks, including reload, passed. Tormentor station: high-orbit purchase path, two wave launches, docking and damage tested in isolation. Haven uses MMS (chapter 09 explicitly gives it precedence). Both spires still need Webway reserve integration, full campaign acquisition, docking and battle playthrough. Neither 875-point fortress is available: both require 2,000+ including fort cost, not a bonus purchase. No new scenario was approved. Human evidence and rule decisions remain outstanding; pilot labels and data-quality work are retained for after release.

12:47 update · #30: staged Webway purchases and nearest-edge tests passed for all three lists; no complete battle or campaign certification. Live still v1348. No training resumed. Spawn clarified that missing controls in some test pictures are a test capture issue, not evidence of a game fault. Real devices remain unverified.

Follow-up · build only. Campaign station appeals: tested failure, grants, saved requests and lifetime caps in five fleets. Both 875-point stations are roster-only. Planetary Assault defence funds now include spare fleet points up to one third. Source review: Cadian Line deployment found on PDF 18, Shattered Gate map checked on PDF 28; neither resolves first turn. Both remain held. Additional staged passes: 24 Chaos deployments, 21 command cases, 64 Mark decisions, 12 patrol orders, 18 duel end phases, 80 incremental saves. Not real-device, human or release verification.

Additional checks: simulated touch bought Haven then two Webway Hellebores at 75 total. Three staged service purchases and losses passed. Base income and early return added to Major Dock; no full human campaign or public receipt claimed. See also the separate status of real devices above. Pilot labels retained; no training run.

**Follow-up tests completed:** Six Chaos hulls × both lists × both broadsides fired in 24 staged combats. Checks included three torpedo-converted hulls per list. This confirms firing, not every refit effect. All 32 held source entries screened for first-turn language; Cadian Line and Shattered Gate visually checked. Another Day, Another Plan names Tau first, but its end condition is still unresolved. No guessed battles added.

**Still open:** 17 non-training work groups before release, including the remaining full station battles, human campaigns, faction and source exceptions, human reconnects, real-device reports and all-scenarios project. Public receipts follow release. Ten training work groups remain behind publication, with pilot labels retained. Five separate research tasks stay paused. Last verified public version v1348.
