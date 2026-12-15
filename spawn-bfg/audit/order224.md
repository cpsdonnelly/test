# 39 open · 50 finished · 15 December 04:44 UTC
Work ledger, not raw pin count. Finished in the build does not certify live award delivery. Sharp has one complete new batch (2,000 games on top of 304,000). The current mix is uniform; my proposed 3:2:1 objective/mixed/destruction mix is not active. Search paused. Small trained evaluator checks passed; not a strength test. Chaos Docks trials stalled; no completed comparison yet. No unpublished change approved for release.

## Exit and Watch · first

1. e11b91e7 · Muster Fleet: label the button Exit. Click and touch should do what Escape does, without surrender or restart.
2. c02b488c · In battle: Exit → Are you sure? Surrender and return to menu, restart battle, or cancel and keep playing.
3. 37a488a5 · Watch: plain Exit only. No surrender, no loss.
4. 885faeb2 · Watch: choose Normal or Hard independently for each side. Test all four combinations.

## Phone, battle and multiplayer reliability

5. Track down phone stalls and intermittent split replay view · a6f6b399
6. Arc viewer · Custodian reproduced and fixed, 16 comparisons plus 26 earlier checks passed. Original Infidel clip not independently confirmed · 4b5d69f2
7. Test human alternate turns, end damage and faction exceptions, including Ork withdrawals · cb54eb3f
8. Online: editable fleets, full ordnance movement and orders, reconnect after an actual drop · 7f82050b
9. Verify friend duels, party privacy, Quick Match and Elo through results; verify Virus on release. Check Double Tech Heresy against actual mod creators. · 1c15f316
   - Requires actual players, friends and published award receipts. Physical disconnect and intermittent device issues also need real-world evidence.

## Rules before art · verify profiles, exceptions and fleet limits

10. Audit every ship, special rule, upgrade and variant against XR · e1a3588c
11. Audit every faction’s special rules against XR, including exceptions and actual behaviour · 8c4a63e9
12. Sort creator fleets by faction and check upgrade limits against sources · 6c39ee64
13. Reconcile Claude review notes with XR and creator rulings · f8ed31e8
14. Complete faction exceptions, custom hulls, ordnance and outstanding XR scenarios · 80c85eb3

## Battle miniatures

15. 6d9094b5 · All ships as cute 3D miniatures in the title ship style, with accurate hull and fitted armament. See miniatures221. Total 35 open, 50 finished.
   - Replace actual solo, duel and replay placeholders. Start with Dauntless (lance or torpedo prow, no dorsal guns). Check title blocks and all silhouettes for visually obstructed arcs.

## Docks and Sharp · running alongside the above

16. Destroy the Docks · clear all seven targets and the reserve quota without changing the rules · 2dcaeb02
17. Keep the recording run and its snapshots intact; report its own checks · 5cf76d37
18. Check richer ship, weapon and victory point recordings and retain both archives · 1d84c617
19. Train more on complex objectives such as Destroy the Docks; train less on scenarios winnable by sinking ships alone. Check each role's win conditions, keep all scenarios represented and leave evaluation sampling unchanged. Separate the next weighted run from the uniform release218 data. No exact ratio chosen. Report actual victories separately from partial objectives. Check both pilots against matched Normal and retain Normal vs Normal controls.
20. Recheck any successful Sharp pilot on immediate Standard damage before using it in play · 1b9a3796

## Scenario blueprints only

21. Identify incomplete PDF coverage and overlooked scenarios · a6b91a47
22. Resolve missing blueprint instructions against source pages · 73ae32a9
23. Separate unique missions, alternate editions and linked campaigns · c1b528af
24. Resolve map scale conflicts without inventing coordinates · 52e4a27d
25. Check every map against deployment, entry and objective text · 56c0f717

## Campaign · low priority

26. Reconcile Claude 1.1–1.13 against the current build, then campaign tables and restart decision · 1bd8778d
27. Campaign: play through successive sessions and check faction appeals · cfa7c4ca
28. Low priority · Complete playable campaign mode and make all faction campaign trophies obtainable · 8ddc0c9e

## AI follow-up · comparisons before adoption

29. Test the final Sharp policy against the frozen opponent · cdf4ee24
30. Stage the new weights only if the final comparison says adopt · c2180afd
31. Train decisions beyond movement, starting with target selection and splitting fire between ships and ordnance · 35669e25
32. AI trial 3 · Try flanking, screening, closing and kiting over several turns · db694d29
33. Train a fleet builder separately from the tactician. Compare equal points, same pilot, both seats, unseen opponents and all eligible missions. · 27b2ac41
34. Search fleets with the adopted weights only · 965a983f

## Paused search and later research · no restart without approval

35. Five matched search settings, then learned evaluation, baselines and parity · 8ee204c1
36. AI · compare Claude’s actual difficulty tiers and search depth fairly against Normal · 1e664c3e
37. AI · test search width separately from depth: more opening moves or more replies? · eb211520
38. AI trial 4 · Does thinking through enemy replies earn a hard mode? · 57172e8d
39. AI · last priority · train a stronger admiral in resumable 200-game batches. Learn position values and evolve weights to prune weak moves faster. · e19dea91

## Finished in the work ledger

- [x] 29338f90 · direct publish request superseded release timing. v1348 confirmed, resumed from 304k separately, search still paused.
- [x] Project Ship · predictive aiming tool and touch controls
- [x] Use one library in both modes, copy enemy fleets, save and browse replays, offer Spawn friendship after duels · 6c65132e
- [x] Check ordnance-only target priority in solo and add direct fire at ordnance in duel · e2eb207a
- [x] "P1 · Separate solo wins from duel wins and browse trophies" · e43f1651
- [x] P0 · 01 · Keep both Invasion drafts out of any release until their assumptions are reviewed · cc001d61
- [x] Emissary price, S2 fighter bay, independent deflector and mine options; prevent duplicate mines · 25ef93b9
- [x] 8960d062 · D6 blast selection and auto removal, simulated duel and solo checks
- [x] AI spectator pause, stats and arcs · 24c402bb
- [x] Ion pair compatible with mines · 16fe2693
- [x] Emissary gravitic hooks · 52635f3a
- [x] Move Ashes of Industry to medals and update Silence the Machine wording · 59a565b4
- [x] Battle Brothers · play five multiplayer battles with Spawn friends · 51b8b5b8
- [x] Void Champion · 5 multiplayer wins · c6e0ec28
- [x] Rename Underdog of the Void to A Dark Horse and clarify the Elo requirement · c4446345
- [x] A Dark Horse · full rearing horse replaces dog and knight bust · 980f9d8d
- [x] Rebalance kill trophies: Gunnery Master 15, all other kill types 5 · 976eaf93
- [x] Faction trophies: reduce 100 wins to 20 for every faction · d63fce48
- [x] Retire four turn trophies; move turn selector to Settings → Homebrew · c4e659c5
- [x] Rename Tyranid First Feeding to A Bountiful Feast · 7cfba3c6
- [x] The Magician · 60 staged checks, cabinet seen; live receipt not verified · 0bb08e46
- [x] Fitted ship copy · Tyrant pair checked · a7e8cb9e
- [x] Ship purchase titles and prices · Gothic and Explorator checked · e69952b4
- [x] P1 · Fleet editor · name the fleets, include mine in Defaults, show ship stats and switch Imperial sectors easily · 779835e9 — Names, default fleets and ship stats checked in build
- [x] Warn and select an unused ship before ending movement, shooting or activation · 181cfc30 — Staged phone movement, shooting and alternate warnings passed
- [x] Reload · tubes, bays and mines; one order restores all · 4c727bf3 — Solo and duel reload checks passed
- [x] Claude review: verify and fix battery blast shifts, refit leadership and disengagement distances · 00030389 — Blast, cap and stem tests passed
- [x] Test fast playback for missed blast, mine and patrol contacts · 99d1fff4 — 432 simulated contacts passed
- [x] Review 2: leadership tests, Chaos mark choices and crippled Ork boarding gear · 7fc22d0a — Leadership, Mark choice and Ork gear tests passed
- [x] Review 2: Blockade Run squadron scoring, raid renown and campaign commander promotions · 7af65900 — 80 Blockade, 72 raid and 72 promotion checks passed
- [x] P0 · Come to New Heading gives the second turn on the phone helm · 561b6875 — Two turns checked on simulated phone
- [x] Map remaining blueprint gaps and mark illustrative placements · 53427953 — Gap illustrations labelled, not rulings
- [x] Minimalist XR booklet style throughout the scenario atlas · 58719dfe — Minimalist atlas and supplements delivered
- [x] Match missions by objectives before choosing initial Sharp weights · ed07ef4f — Similarity notes delivered, no weights transferred
- [x] Pilot labels · match the next captain to the recorded seat · 7c7f792f — Exporter fixed, 6932 sampled positions matched
- [x] P0 · 02a · Restart Sharp from 922 with separate attacker and defender learning · dd1196e8 — Separate role restart verified, training still tracked separately
- [x] AI trial 1 · Turn for a better firing angle · 59ffa10a — 120 swapped games, no clear lead
- [x] AI trial 2 · Find the range where our guns have the advantage · 402111d6 — 160 games, no clear lead
- [x] RECORD · 34 · Live brace update and earlier Sharp answers · 327ca644 — Historical report delivered
- [x] RECORD · 35 · Scenario plan, catalogue, source links and blueprint handoff · f3a66503 — Blueprint handoff delivered, not approved for play
- [x] P0 · Damage lands immediately in normal play, crossed hull boxes show alternate losses · 6931d574
- [x] No firing arc for launch bays · fd7b345c
- [x] Necron All Ahead Full gets every legal turn · 42d1a470
- [x] P1 · Choose the orbital turn angle and see firing arcs follow the helm · 1b81f3ca
- [x] Main screen: quieter, more deliberate ship illustrations without the excess surface detail · 6c055b5f
- [x] Optional Hard · checkpoint and desktop/phone selection tested · 314ee1a8
- [x] Editor: group fleets by faction, explain duel fitting, place terrain on the normal map · 55a1ca3d
- [x] Unified fleet library: points, eligibility by mission and side, individual and bulk deletion · e1e74c0a
- [x] P1 · Colony Settlement: credit the lethal boarding or raid, penalise other destruction by initiator · ffa8dc9c
- [x] Settings · personal keyboard bindings from the start menu · 4d1d0dfd · phone menu and simulated storage across three fresh loads