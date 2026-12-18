# 15 December · Battlefleet work order
Ordered within each section. A task-list entry may cover multiple requests. These are not 61 unfinished fixes. No player saves touched. No publication.


## Quick checks first · build only
- Editor: group fleets by faction, explain duel fitting, place terrain on the normal map · 55a1ca3d
- Unified fleet library: points, eligibility by mission and side, individual and bulk deletion · e1e74c0a
- Use one library in both modes, copy enemy fleets, save and browse replays, offer Spawn friendship after duels · 6c65132e
- P1 · Fleet editor · name the fleets, include mine in Defaults, show ship stats and switch Imperial sectors easily · 779835e9
- Settings · personal keyboard bindings from the start menu · 4d1d0dfd
- Warn and select an unused ship before ending movement, shooting or activation · 181cfc30
- Reload · tubes, bays and mines; one order restores all · 4c727bf3

## Battle and campaign rules · staged checks, not human signoff
- Reconcile Claude 1.1–1.13 against the current build, then campaign tables and restart decision · 1bd8778d
- P0 · Damage lands immediately in normal play, crossed hull boxes show alternate losses · 6931d574
- Claude review: verify and fix battery blast shifts, refit leadership and disengagement distances · 00030389
- Test fast playback for missed blast, mine and patrol contacts · 99d1fff4
- Review 2: leadership tests, Chaos mark choices and crippled Ork boarding gear · 7fc22d0a
- Review 2: Blockade Run squadron scoring, raid renown and campaign commander promotions · 7af65900
- Campaign: play through successive sessions and check faction appeals · cfa7c4ca
- Check ordnance-only target priority in solo and add direct fire at ordnance in duel · e2eb207a
- P0 · Come to New Heading gives the second turn on the phone helm · 561b6875
- No firing arc for launch bays · fd7b345c
- Necron All Ahead Full gets every legal turn · 42d1a470
- P1 · Choose the orbital turn angle and see firing arcs follow the helm · 1b81f3ca
- P1 · Colony Settlement: credit the lethal boarding or raid, penalise other destruction by initiator · ffa8dc9c

## Title, wider reviews and device checks
- Main screen: quieter, more deliberate ship illustrations without the excess surface detail · 6c055b5f
- Online: editable fleets, full ordnance movement and orders, reconnect after an actual drop · 7f82050b
- Test human alternate turns, end damage and faction exceptions, including Ork withdrawals · cb54eb3f
- Track down phone stalls and intermittent split replay view · a6f6b399
- Verify friend duels, party privacy, Quick Match and Elo through results; verify Virus on release. Check Double Tech Heresy against actual mod creators. · 1c15f316
- Destroy the Docks · clear all seven targets and the reserve quota without changing the rules · 2dcaeb02
- Complete faction exceptions, custom hulls, ordnance and outstanding XR scenarios · 80c85eb3
- Audit every faction’s special rules against XR, including exceptions and actual behaviour · 8c4a63e9
- Audit every ship, special rule, upgrade and variant against XR · e1a3588c
- Reconcile Claude review notes with XR and creator rulings · f8ed31e8

## Research only · not new playable scenarios
- P0 · 01 · Keep both Invasion drafts out of any release until their assumptions are reviewed · cc001d61
- P1 · 03 · Resolve missing blueprint instructions against source pages · 73ae32a9
- P1 · 04 · Identify incomplete PDF coverage and overlooked scenarios · a6b91a47
- P1 · 05 · Separate unique missions, alternate editions and linked campaigns · c1b528af
- P1 · 06 · Resolve map scale conflicts without inventing coordinates · 52e4a27d
- P1 · 03a · Check every map against deployment, entry and objective text · 56c0f717
- Map remaining blueprint gaps and mark illustrative placements · 53427953
- Minimalist XR booklet style throughout the scenario atlas · 58719dfe
- Match missions by objectives before choosing initial Sharp weights · ed07ef4f

## Training and records · checkpoints run in parallel
- P0 · 02 · Keep the recording run and its snapshots intact; report its own checks · 5cf76d37
- Five matched search settings, then learned evaluation, baselines and parity · 8ee204c1
- Pilot labels · match the next captain to the recorded seat · 7c7f792f
- P0 · 02a · Restart Sharp from 922 with separate attacker and defender learning · dd1196e8
- P0 · 02b · Check richer ship, weapon and victory point recordings and retain both archives · 1d84c617
- Train decisions beyond movement, starting with target selection and splitting fire between ships and ordnance · 35669e25
- Train a fleet builder separately from the tactician. Compare equal points, same pilot, both seats, unseen opponents and all eligible missions. · 27b2ac41

## Locked behind two million and adoption checks
- P2 · 14 · Test the final Sharp policy against the frozen opponent · cdf4ee24
- P2 · 15 · Stage the new weights only if the final comparison says adopt · c2180afd
- P2 · 16 · Search fleets with the adopted weights only · 965a983f

## Other reviews and historical trials · no cancelled trials restarted
- AI trial 1 · Turn for a better firing angle · 59ffa10a
- AI trial 2 · Find the range where our guns have the advantage · 402111d6
- AI trial 3 · Try flanking, screening, closing and kiting over several turns · db694d29
- AI trial 4 · Does thinking through enemy replies earn a hard mode? · 57172e8d
- AI · compare Claude’s actual difficulty tiers and search depth fairly against Normal · 1e664c3e
- AI · test search width separately from depth: more opening moves or more replies? · eb211520
- AI · last priority · train a stronger admiral in resumable 200-game batches. Learn position values and evolve weights to prune weak moves faster. · e19dea91
- RECORD · 34 · Live brace update and earlier Sharp answers · 327ca644
- RECORD · 35 · Scenario plan, catalogue, source links and blueprint handoff · f3a66503
- "P1 · Separate solo wins from duel wins and browse trophies" · e43f1651
- "P1 · Sort creator fleets by faction and check upgrade limits against sources" · 6c39ee64
- "P0 · Recheck any successful Sharp pilot on immediate Standard damage before using it in play" · 1b9a3796
