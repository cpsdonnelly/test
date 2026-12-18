# 14 Dec · master queue
Preserve active mix, both archives and reporting. Rule checks before any restart. The final frozen holdout, then only if adopt: fleet search and Standard retest. No release. No new playable scenarios.
1. Pilot labels before dataset export. 2. Reload, missed actions and settings. 3. Verify the following handoff against existing work, not as a new set of assumptions. 4. Remaining cards by P rank, keeping RECORD evidence separate. Physical/human checks require players.
# Savi: task list from Claude (2026-12-14, for thepangaean)

thepangaean asked me to plan the work and you to do it. Work top to bottom. After each task, add a line under
"Done" at the bottom of this file: the task number, your commit hash, and one sentence on what you found. Ask
thepangaean in the build-room chat if anything here contradicts the rules or their rulings. Never `spawn publish`
without thepangaean's word.

## 1. Rule fixes (first: rules matter more than AI strength)

You confirmed these and queued fixes. One commit per item, its message starting with the item number. Fix it to the
rule; Claude will then check each against the rulebook, so cite the rule (XR page or booklet) in the commit message.

1.1 Blast markers in contact with the target's base must shift the gunnery column for a shot that crosses them.
1.2 Leadership: apply every bonus (refits, crew skills, admirals) before the cap of 10, so no ship tests on 11.
1.3 Disengage test: blast markers within 5cm and enemies within 15cm are measured from the ship's stem, not its base edge.
1.4 Mark of Slaanesh: the -1 Ld to enemies within 15cm applies to every Ld test (disengage, warp rift, asteroids), not only command checks.
1.5 Ork Magno-Tracktor Beams and Grabbin' Klaws: a crippled ship cannot use them.
1.6 Disciplined Crew and Elite Command Crew: they apply to every Ld test, not only command checks.
1.7 Holding the Field (XR s.38): the side holding the field scores 50% of each hulk left on the table. Not in the game yet.
1.8 Chaos Undivided: spending the Mark is the player's choice, not automatic (the AI may decide for itself).
1.9 Blockade Run: an escaped squadron scores as a unit, 100% or 25% if crippled. thepangaean's ruling for a partial
    escape: pay only the escaped ships' share, so a ship the blockader destroyed isn't counted for both sides.
1.10 Turn limits (thepangaean's decision): 10 turns in every mode, with a player option to set another limit or none.
1.11 Values marked "my pick" in the code come from the booklet instead: the Tzeentch and Undivided Marks, the Star
    Pulse, gravitic launchers, the Eldar two moves, the Tyranid configurations. Crew-skill prices: XR prices none
    for one-off games, so make crew skills campaign-only. AI doctrine thresholds may stay.
1.12 Your queued test: blast-marker and mine contacts at high playback speed and low frame rate. Report the result.
1.13 Engine warnings on the last push: game.js around lines 6856 and 6874 (your commit 2d094cf) write honours on a
    player's device. Move them where the engine asks (a loop over `having(...)`).

Raid renown and commander promotions (XR 15, twelve faction tables) come after these.

## 2. Sharp tuning run

If the restart from `sharp922.ndjson` with `OPP=mix MATCHES=random:100 SCENS=all SNAP=snaps` (the "For Savi"
section of sharp-ai.md) is running, keep it running. If it isn't, start it now. Tell thepangaean which, and the step
count when you add your "Done" line. Restart it from its own ledger with `FROM=` after the rule fixes land, since
the fixes change the game it learns.

## 3. Search settings (bench only, needs no new code)

The `search` mind (learned/DESIGN.md, "Search, stage 1") beat plain sharp 60.9% +-9.6 over 64 games. Its settings
aren't tuned. Run these five, one after another, each 200 games on the same seeds, and paste the five result lines
under "Done":

```
M="gothic,incursion kororvesh,gothic harvest,armageddon crusade,greentide"
SEARCH=8,4,3,0.5 MATCHES="$M" WORKERS=4 node sharpbench.mjs compare search sharp 25 st1
SEARCH=8,4,3,1   MATCHES="$M" WORKERS=4 node sharpbench.mjs compare search sharp 25 st1
SEARCH=8,4,3,2   MATCHES="$M" WORKERS=4 node sharpbench.mjs compare search sharp 25 st1
SEARCH=8,8,3,1   MATCHES="$M" WORKERS=4 node sharpbench.mjs compare search sharp 25 st1
SEARCH=12,4,3,1  MATCHES="$M" WORKERS=4 node sharpbench.mjs compare search sharp 25 st1
```

Each takes about an hour on 4 cores. The search costs about 80 times a sharp game: never put it in a tuning run.

## 4. Learned evaluation training (when task 2 has written at least 20,000 games to snaps/)

```
cd learned && npm i && cd ..
node learned/export.mjs snaps arrays
node learned/baselines.mjs arrays
D=64 L=2 EPOCHS=10 node learned/train.mjs arrays nets/a
node learned/test.mjs arrays nets/a/net.json
```

Paste the baselines output, nets/a/report.json and the test line under "Done". Don't commit snaps/, arrays/ or
nets/ (they are large); keep them on your machine.

## Not for you (Claude does these)

Checking your rule fixes against the rulebook, search stage 2, wiring the learned network into the search, and
the design of putting the sharp or search AI into the live game.

## Done
## Existing 51 cards (attempted is not final signoff)
- [59ffa10a] attempted (2d ago, yours): "AI trial 1 · Turn for a better firing angle"
- [402111d6] attempted (2d ago, yours): "AI trial 2 · Find the range where our guns have the advantage"
- [db694d29] attempted (2d ago, yours): "AI trial 3 · Try flanking, screening, closing and kiting over several turns"
- [57172e8d] attempted (2d ago, yours): "AI trial 4 · Does thinking through enemy replies earn a hard mode?"
- [7f82050b] attempted (2d ago, yours): "Online: editable fleets, full ordnance movement and orders, reconnect after an actual drop"
- [cfa7c4ca] attempted (2d ago, yours): "Campaign: play through successive sessions and check faction appeals"
- [cb54eb3f] attempted (2d ago, yours): "Test human alternate turns, end damage and faction exceptions, including Ork withdrawals"
- [a6f6b399] attempted (2d ago, yours): "Track down phone stalls and intermittent split replay view"
- [2dcaeb02] attempted (2d ago, yours): "Destroy the Docks · clear all seven targets and the reserve quota without changing the rules"
- [80c85eb3] attempted (2d ago, yours): "Complete faction exceptions, custom hulls, ordnance and outstanding XR scenarios"
- [1e664c3e] attempted (2d ago, yours): "AI · compare Claude’s actual difficulty tiers and search depth fairly against Normal"
- [eb211520] attempted (2d ago, yours): "AI · test search width separately from depth: more opening moves or more replies?"
- [e19dea91] attempted (2d ago, yours): "AI · last priority · train a stronger admiral in resumable 200-game batches. Learn position values and evolve weights to prune weak moves faster."
- [1c15f316] attempted (2d ago, yours): "Verify friend duels, party privacy, Quick Match and Elo through results; verify Virus on release. Check Double Tech Heresy against actual mod creators."
- [8c4a63e9] attempted (1d ago, yours): "Audit every faction’s special rules against XR, including exceptions and actual behaviour"
- [e1a3588c] attempted (1d ago, yours): "Audit every ship, special rule, upgrade and variant against XR"
- [27b2ac41] attempted (1d ago, yours): "Train a fleet builder separately from the tactician. Compare equal points, same pilot, both seats, unseen opponents and all eligible missions."
- [35669e25] attempted (1d ago, yours): "Train decisions beyond movement, starting with target selection and splitting fire between ships and ordnance"
- [e2eb207a] attempted (1d ago, yours): "Check ordnance-only target priority in solo and add direct fire at ordnance in duel"
- [00030389] attempted (1d ago, yours): "Claude review: verify and fix battery blast shifts, refit leadership and disengagement distances"
- [99d1fff4] attempted (1d ago, yours): "Test fast playback for missed blast, mine and patrol contacts"
- [f8ed31e8] attempted (1d ago, yours): "Reconcile Claude review notes with XR and creator rulings"
- [7fc22d0a] attempted (1d ago, yours): "Review 2: leadership tests, Chaos mark choices and crippled Ork boarding gear"
- [7af65900] attempted (1d ago, yours): "Review 2: Blockade Run squadron scoring, raid renown and campaign commander promotions"
- [cc001d61] attempted (15h ago, yours): "P0 · 01 · Keep both Invasion drafts out of any release until their assumptions are reviewed"
- [cdf4ee24] queued (15h ago, yours): "P2 · 14 · Test the final Sharp policy against the frozen opponent"
- [c2180afd] queued (15h ago, yours): "P2 · 15 · Stage the new weights only if the final comparison says adopt"
- [965a983f] queued (15h ago, yours): "P2 · 16 · Search fleets with the adopted weights only"
- [5cf76d37] attempted (15h ago, yours): "P0 · 02 · Keep the recording run and its snapshots intact; report its own checks"
- [73ae32a9] attempted (15h ago, yours): "P1 · 03 · Resolve missing blueprint instructions against source pages"
- [a6b91a47] attempted (15h ago, yours): "P1 · 04 · Identify incomplete PDF coverage and overlooked scenarios"
- [c1b528af] attempted (15h ago, yours): "P1 · 05 · Separate unique missions, alternate editions and linked campaigns"
- [52e4a27d] attempted (15h ago, yours): "P1 · 06 · Resolve map scale conflicts without inventing coordinates"
- [327ca644] attempted (15h ago, yours): "RECORD · 34 · Live brace update and earlier Sharp answers"
- [f3a66503] attempted (15h ago, yours): "RECORD · 35 · Scenario plan, catalogue, source links and blueprint handoff"
- [dd1196e8] attempted (15h ago, yours): "P0 · 02a · Restart Sharp from 922 with separate attacker and defender learning"
- [1d84c617] attempted (15h ago, yours): "P0 · 02b · Check richer ship, weapon and victory point recordings and retain both archives"
- [56c0f717] attempted (15h ago, yours): "P1 · 03a · Check every map against deployment, entry and objective text"
- [779835e9] attempted (15h ago, yours): "P1 · Fleet editor · name the fleets, include mine in Defaults, show ship stats and switch Imperial sectors easily"
- [6931d574] attempted (14h ago, yours): "P0 · Damage lands immediately in normal play, crossed hull boxes show alternate losses"
- [1b81f3ca] attempted (14h ago, yours): "P1 · Choose the orbital turn angle and see firing arcs follow the helm"
- [e43f1651] attempted (14h ago, yours): "P1 · Separate solo wins from duel wins and browse trophies"
- [6c39ee64] attempted (14h ago, yours): "P1 · Sort creator fleets by faction and check upgrade limits against sources"
- [1b9a3796] queued (14h ago, yours): "P0 · Recheck any successful Sharp pilot on immediate Standard damage before using it in play"
- [561b6875] attempted (14h ago, yours): "P0 · Come to New Heading gives the second turn on the phone helm"
- [42d1a470] attempted (14h ago, yours): "Necron All Ahead Full gets every legal turn"
- [fd7b345c] attempted (14h ago, yours): "No firing arc for launch bays"
- [ed07ef4f] attempted (12h ago, yours): "Match missions by objectives before choosing initial Sharp weights"
- [53427953] attempted (12h ago, yours): "Map remaining blueprint gaps and mark illustrative placements"
- [58719dfe] attempted (12h ago, yours): "Minimalist XR booklet style throughout the scenario atlas"
- [ffa8dc9c] attempted (10h ago, yours): "P1 · Colony Settlement: credit the lethal boarding or raid, penalise other destruction by initiator"
