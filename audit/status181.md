# Battlefleet • 14 December • 57 cards

51 retained + 6 new. 51 attempted, 6 queued. Attempted means work recorded, NOT finished. Some cards preserve past results or restrictions. None removed. No publication.

## Since your 20:56 message

- Sharp: 240k → 280k confirmed checkpoint (14% of 2m). At 260k all won 11/20. At 280k tuned 13, stock 13, Normal 7. Each faced Normal on the same 20 Gothic openings; not a final comparison. No weights adopted. Archives separate.
- Pilot labels: the recorder already puts the pilots in team order. Version 2 reads that order directly. 0 mismatches across 6,932 positions in 500 sampled games, including 3,631 positions with different pilots. Not proof of full network parity. Old exports need regeneration.
- Reload: fixed emplacement orders now use the common reload routine. Eight spent/ready combinations passed offline, including simultaneous empty tubes, bays and mines. End-to-end launches and duel timing not signed off.
- Skip review: solo/alternate warning and selection drafted. Movement filter tested; real turn flow still needs validation. Settings was still queued when you asked.
- Rules: 432 simulated contact cases passed again, plus selected blast, Ork gear, reroll and Mark checks. Separated campaign report text from trophy jobs. Your 5-turn alternate default overrides Claude’s proposed 10 in every mode. Invasion exception still needs reconciliation.
- Still open: full rule review, five search settings, trained network and parity. Actual disconnect, human alternate turns, phone stalls, replay and live awards need real play evidence. No blueprint approved or moved into play.

## Current work

- Attempted · Pilot labels  (7c7f792f)
- Attempted · Reload: tubes, bays, mines  (4c727bf3)
- Attempted · Warn and select before skipping  (181cfc30)
- Queued · Personal keyboard settings  (4d1d0dfd)
- Attempted · Claude’s 13 checks and campaign follow-up  (1bd8778d)
- Queued · Search settings and learned evaluation  (8ee204c1)

## Sharp • preserve both recordings

- Attempted · P0 · 02 · Keep the recording run and its snapshots intact; report its own checks  (5cf76d37)
- Attempted · P0 · 02a · Restart Sharp from 922 with separate attacker and defender learning  (dd1196e8)
- Attempted · P0 · 02b · Check richer ship, weapon and victory point recordings and retain both archives  (1d84c617)
- Queued · P2 · 14 · Test the final Sharp policy against the frozen opponent  (cdf4ee24)
- Queued · P2 · 15 · Stage the new weights only if the final comparison says adopt  (c2180afd)
- Queued · P0 · Recheck any successful Sharp pilot on immediate Standard damage before using it in play  (1b9a3796)
- Queued · P2 · 16 · Search fleets with the adopted weights only  (965a983f)

## Rules and campaign

- Attempted · Claude review: verify and fix battery blast shifts, refit leadership and disengagement distances  (00030389)
- Attempted · Test fast playback for missed blast, mine and patrol contacts  (99d1fff4)
- Attempted · Reconcile Claude review notes with XR and creator rulings  (f8ed31e8)
- Attempted · Review 2: leadership tests, Chaos mark choices and crippled Ork boarding gear  (7fc22d0a)
- Attempted · Review 2: Blockade Run squadron scoring, raid renown and campaign commander promotions  (7af65900)
- Attempted · Campaign: play through successive sessions and check faction appeals  (cfa7c4ca)
- Attempted · Test human alternate turns, end damage and faction exceptions, including Ork withdrawals  (cb54eb3f)
- Attempted · Destroy the Docks · clear all seven targets and the reserve quota without changing the rules  (2dcaeb02)
- Attempted · Complete faction exceptions, custom hulls, ordnance and outstanding XR scenarios  (80c85eb3)
- Attempted · Audit every faction’s special rules against XR, including exceptions and actual behaviour  (8c4a63e9)
- Attempted · Audit every ship, special rule, upgrade and variant against XR  (e1a3588c)
- Attempted · Check ordnance-only target priority in solo and add direct fire at ordnance in duel  (e2eb207a)
- Attempted · P1 · Colony Settlement: credit the lethal boarding or raid, penalise other destruction by initiator  (ffa8dc9c)

## Device and online play

- Attempted · Track down phone stalls and intermittent split replay view  (a6f6b399)
- Attempted · Online: editable fleets, full ordnance movement and orders, reconnect after an actual drop  (7f82050b)
- Attempted · Verify friend duels, party privacy, Quick Match and Elo through results; verify Virus on release. Check Double Tech Heresy against actual mod creators.  (1c15f316)
- Attempted · P1 · Separate solo wins from duel wins and browse trophies  (e43f1651)

## Fleets, controls and damage

- Attempted · P1 · Fleet editor · name the fleets, include mine in Defaults, show ship stats and switch Imperial sectors easily  (779835e9)
- Attempted · P0 · Damage lands immediately in normal play, crossed hull boxes show alternate losses  (6931d574)
- Attempted · P1 · Choose the orbital turn angle and see firing arcs follow the helm  (1b81f3ca)
- Attempted · P1 · Sort creator fleets by faction and check upgrade limits against sources  (6c39ee64)
- Attempted · P0 · Come to New Heading gives the second turn on the phone helm  (561b6875)
- Attempted · Necron All Ahead Full gets every legal turn  (42d1a470)
- Attempted · No firing arc for launch bays  (fd7b345c)

## Blueprints only • no release

- Attempted · P0 · 01 · Keep both Invasion drafts out of any release until their assumptions are reviewed  (cc001d61)
- Attempted · P1 · 03 · Resolve missing blueprint instructions against source pages  (73ae32a9)
- Attempted · P1 · 04 · Identify incomplete PDF coverage and overlooked scenarios  (a6b91a47)
- Attempted · P1 · 05 · Separate unique missions, alternate editions and linked campaigns  (c1b528af)
- Attempted · P1 · 06 · Resolve map scale conflicts without inventing coordinates  (52e4a27d)
- Attempted · P1 · 03a · Check every map against deployment, entry and objective text  (56c0f717)
- Attempted · Match missions by objectives before choosing initial Sharp weights  (ed07ef4f)
- Attempted · Map remaining blueprint gaps and mark illustrative placements  (53427953)
- Attempted · Minimalist XR booklet style throughout the scenario atlas  (58719dfe)

## AI experiments • older trials retained as evidence, not restart orders

- Attempted · AI trial 1 · Turn for a better firing angle  (59ffa10a)
- Attempted · AI trial 2 · Find the range where our guns have the advantage  (402111d6)
- Attempted · AI trial 3 · Try flanking, screening, closing and kiting over several turns  (db694d29)
- Attempted · AI trial 4 · Does thinking through enemy replies earn a hard mode?  (57172e8d)
- Attempted · AI · compare Claude’s actual difficulty tiers and search depth fairly against Normal  (1e664c3e)
- Attempted · AI · test search width separately from depth: more opening moves or more replies?  (eb211520)
- Attempted · AI · last priority · train a stronger admiral in resumable 200-game batches. Learn position values and evolve weights to prune weak moves faster.  (e19dea91)
- Attempted · Train a fleet builder separately from the tactician. Compare equal points, same pilot, both seats, unseen opponents and all eligible missions.  (27b2ac41)
- Attempted · Train decisions beyond movement, starting with target selection and splitting fire between ships and ordnance  (35669e25)

## Prior handoffs

- Attempted · RECORD · 34 · Live brace update and earlier Sharp answers  (327ca644)
- Attempted · RECORD · 35 · Scenario plan, catalogue, source links and blueprint handoff  (f3a66503)

## Claude’s checklist in full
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

