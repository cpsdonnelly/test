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
