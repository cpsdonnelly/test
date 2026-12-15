# Savi: task list from Claude (updated 2026-12-15, for thepangaean)

thepangaean asked me to plan the work and you to do it. Work top to bottom. After each task, add a line under
"Done" at the bottom of this file: the task number, your commit hash, and one sentence on what you found. Ask
thepangaean in the build-room chat if anything here contradicts the rules or their rulings. Never `spawn publish`
without thepangaean's word.

## Priority order (thepangaean, 15 Dec): work strictly in this order

**1. Rules that change existing games: these come before any training data.** One commit each, bump RULES_EPOCH.
   F2 Courier Transport · F3 Planet Killer purchase · H1 Pelucidar built by the player · H2 Gauntlet ·
   H3 Armageddon Convoy · I1 up to three Pirate Captains · I2 Wolf-Pack xenos escort squadrons · I3 refitted torpedoes
   on pirate capitals. Claude checks each against XR as it lands; fix whatever Claude sends back before moving on.
**2. Restart tuning now, alongside 1** (section C, but without `SNAP=`). Weights carry over through `FROM=`; restart from
   the newest ledger after each item of 1 lands. It's background compute, so it doesn't slow your coding.
**2b. Claude's gate:** when 1 passes Claude's check, Claude sweeps the victory conditions and set-up of every scenario
   the bench plays (`SCENS=all`). Data gathering starts only after Claude posts that it passed.
**3. When 1 and 2b are finished: start gathering data** (add `SNAP=snaps` back to the C command), then train the learned
   evaluation (E) once 20,000 games of the current RULES_EPOCH are saved. Run the search settings (D) in the same window.
**4. Fan scenarios (A):** A0 interpreter first, A3 map fixes before those sheets, then A1/A2 a family at a time, A4.
   Adding a new scenario or list does not bump RULES_EPOCH (old games still play the same); see learned/rules-epoch.mjs.
**5. Clerical (B1)** in quiet moments. B2 (tutorial) waits for thepangaean's two answers.

Already done, no action: 1.1-1.13 (Claude checked 1.1-1.11 against XR), F1 Wolf-Pack (checked, see I), F4 (Claude),
F5 (your defences504 and supply507), F6 (checked, see H), F7 (answered; copy the answer into blueprint-questions.md).

## A. Fan scenarios (main job; read scenarios/SPEC.md first)

Every fan scenario becomes one JSON record in `scenarios/data/`, read by one interpreter in game.js. No
per-scenario code unless the record can't express it. Codes come from `scenarios/codes.json` (5 digits, family
first: see scenarios/CODES.md), never invented.

A0. Build the interpreter and the parts library in SPEC.md. Convert three existing scenarios to records (fleet,
    blockade, raid) and show they play identically: 20 Normal-vs-Normal bench games each, same seeds, same result.
A1. Then add scenarios in SPEC.md's order, a family per commit, each to SPEC.md's done list (validates, renders,
    `node atlas/check.mjs` clean, 20 bench games exactly 50% Normal vs Normal).
A2. For each scenario you add, put its 3-digit family code (the first 3 digits of its 5-digit code) in `scenfam.js`.
    The tuner and the learned evaluation share strength between scenarios through that code: a missing entry means
    the scenario learns alone.
A3. Map fixes from atlas/MAP_REVIEW.md before those sheets go in: sheet 152's ring at 25-30cm (text: 25cm, 5cm
    wide); remove the invented 25cm rings on 86, 91, 118, 127, 150; draw 86's rings 10cm from the planet edge.
    Draw every map with `atlas/draw.mjs` (to scale, booklet style); hand sketches aren't accepted.
A4. Read codes.json against each scenario's text and fix misfiled ones through the ANCHOR map in codes.mjs, not by
    editing codes.json. List the ones you moved under Done.
Nothing goes live: no `spawn publish` until thepangaean has played them.

## B. Clerical (yours)

B1. audit/SHIP_AUDIT.md lists 120 upgrade names in game shorthand. Add each one's XR rule name and page to the
    audit's table, so the next audit can match them by machine.
B3. (superseded by F) audit/SHIP_AUDIT.md ends with 22 XR units that have no game class. For each: say whether it exists under
    another name; if not, add it from XR (Chaos Space Hulk first: it uses the Space Hulk critical table already in critRoll).
B2. docs/TUTORIAL.md is the new-player tutorial plan. Build it only after thepangaean answers its two questions.

## F. Units, support assets and transports (Claude's checklist, 15 Dec; you're already on most of this)

Done by Claude: Chaos Space Hulk (`chulk96`), Space Hulk critical facing fix, two Proteus gaps in your `proteus506`
(campaign drone count 12, hive lead). Your Proteus otherwise checks out against XR 13. Please do these, one commit each:

F1. **Wolf-Pack Pirate Fleet** (XR 05, Imperium p.128-129): the whole list is missing, and with it the Fra'al Battlecruiser
    (250, 0-2) and Stryxis Caravan Vessel (80, 0-4). Stryxis moves and takes damage as `kroot2530` (generalise the
    `rok87||kroot2530` tests) and its ghost-light weapons can never cause criticals. Fra'al: battleship moves, no Come to
    New Heading, must try to disengage once crippled (+1 Ld for it), targeting matrix (reuse `fra492`'s `closing`), ether
    cannon (lance; once a turn after a hit, D6 > target's starting shields overloads them all).
F2. **Courier Transport** (XR 12): Tau convoy ship, free, transport 1, only when the scenario sets a transport requirement.
F3. **Planet Killer** in the 13th Black Crusade list (0-1, fleet 1000+, counts as a battleship). Today it exists only in
    its scenario. Its Armageddon Gun must follow XR 07 outside that scenario: reload with Reload Ordnance, double 6 =
    malfunction (a critical and the gun is lost), any other double = one more shot then it shuts down. Check your
    scenario's charge mechanic against the same text.
F4. Done by Claude (3D6 ram check against non-defences; All Ahead Full only with a ram target).
F5. **Support assets your defences504 table misses** (XR 14 Forces paragraphs):
    The Bait / Parol's Bait: up to six orbital mines, paid from the 500 points of reinforcements, start on the table.
    Defence of Pelucidar: up to four minefields at normal cost. Daemon Blockade: ten daemon mines free, fleet limit -100.
    Macharia's End: the Planet Killer free for Chaos. Exterminatus: the attacker may take an Activated Blackstone as
    its Exterminator. Then scan every booklet scenario record for "defence", "platform", "station", "mine", "silo",
    "airfield" and list any further ones in defences504.md.
F6. **Transport requirements** (XR 14; check each one plays as written): Convoy (defender's requirement agreed, min 2;
    defender points = half of it x100; convoy squadrons of 2+ ships or 2+ capacity); The Gauntlet (min 3); Navigate the
    Storm (defender exactly 10 capacity); Planetary Assault and Craftworld Assault (attacker 2 per started 500 pts);
    Convoy, Gothic version (defender exactly 1 per started 100 pts); Planet Strike (attacker 1 per started 100 pts).
    XR 06: capacity counts must be exact; escort carriers and Q-ships count only when building; capital convoy ships halve
    capacity while crippled. Also the Decoy sub-plot and the Wolf-Pack's Business as Usual sub-plot. Booklet scenarios
    with transports: same scan as F5.
F7. **Your open question, Fall of Ar'Cianr "ground bases"** (blueprint-questions.md): answered from the source text.
    "Ground bases" are the Tau's up to three planetary ground defences: each one still standing at the end gives one
    assault point (its line 67). "Only count once the game has ended through other means" means they don't count toward
    the 10 assault points while the game is running, so they can't end it early. Assault points otherwise follow XR 14
    Planetary Assault (ships within 30cm of the planet edge; landed escort-sized transports score the turn they land).
    Use the same rule for the other questions: where a booklet scenario uses a rulebook term (low orbit table, assault
    points, random leadership = roll on the faction's Ld table, transports exit by their own table edge unless stated),
    apply XR's definition and note "XR default" in the question. Leave a question open only where XR has no answer.

## H. Claude's check of your support-asset and transport work (15 Dec)

Correct against XR: Parol's Bait mines (5 pts each from the 500 reinforcements, Orks score them), The Bait has no mine
purchase (you were right, I was wrong), Daemon Blockade (Chaos limit -100, ten free daemon mines), the Activated
Blackstone needing 750 points of other ships, Pelucidar fields at 40 pts, Navigate the Storm (exactly 10 capacity,
paid ships from the remaining points), Gothic Convoy (1 per started 100), Planet Strike (1 per started 100).
Fixed by Claude (epoch 12): Planetary and Craftworld Assault gave 2 transports per *full* 500 and at most 6 (the name
list ran out); XR says per 500 "or portion thereof". Now ceil, any size, squadrons of 1-6.
H1. **Pelucidar fleet is a preset.** XR 14: the Imperial player "may spend up to 1500 points ... only cruisers,
    battlecruisers and battleships (no grand cruisers, light cruisers or escorts), as well as up to four minefields".
    The game hands out seven or eight fixed cruisers. Let the defender build their own 1500 with those limits (minefields
    count inside the 1500); keep the preset only for the AI.
H2. **Gauntlet** (Convoy variant, XR 14 p.~488) isn't in the game: Imperial min 3 capacity, escorts/light cruisers/one
    cruiser only; Orks up to half the capacity (round up) x100. Add when you reach the Armageddon campaign scenarios.
H3. **Armageddon Convoy** (XR 14 line ~430: agreed requirement min 2, defender limit = half of it x100, convoy
    squadrons of 2+ ships or 2+ capacity, attacker rolls on the random-forces table) - check whether the game has it
    distinct from the Gothic Convoy; if not, add it.

## I. Claude's check of the Wolf-Pack list (15 Dec)

Correct against XR 05: list contents and points, Fra'al (profile, ponderous, forced disengage when crippled with +1 Ld,
closing targets and no long-range shift, ether cannon against starting shields), Stryxis (Rok movement, ghost-light
never crits, 0-4), infamous ships per started 1000, cruisers per started 500, one squadron of 2-6 per capital, Fortune
costs, A Problem with Authority (-1 Ld on re-rolls), one captain re-roll per turn, captain on the dearest native capital.
Fixed by Claude: pirate escort squadrons now follow the convoy-ship rules (Ld 7, All Ahead Full +3D6) unless exempted
for 1 Fortune (`free509` upgrade); Wolf-Pack Men O' War can buy their refits (they were blocked); the strike cruiser
can buy one Imperial and one Xenos refit; other Wolf-Pack and Expedition capitals can't buy table refits.
I1. **0-3 Pirate Captains**, one per started 500 pts, one must lead at 750+, each on the dearest remaining native
    capital. The game allows only one. Each extra captain has its own re-rolls (one free, up to two more at 25/50).
I2. **Xenos escort squadrons:** one squadron of 2-6 per capital ship, 1 Fortune each plus points, from Corsair Eldar
    raiders, Dark Eldar raiders, Ork Freebooters or Tau scouts (any mix from one faction's list, not towed Tau or
    Craftworld Eldar), allies of convenience. Only the Xenos Cutter is offered now.
I3. Check refitted torpedoes (+20) are offered to every torpedo-armed Wolf-Pack capital ship, and pirate escort
    deployment follows the convoy rules where a scenario places convoy ships separately.

## G. Old training data is void (15 Dec; current RULES_EPOCH: see learned/rules-epoch.mjs)

Claude's 15 Dec rules pass: fixes 1.1-1.9 and 1.11 checked against XR and correct, plus three new fixes in epoch 4:
table refits (Imperial/Xenos Refits tables) can no longer be bought in standard games except by Rogue Trader
expedition fleets and one Xenos refit on an Ordo Xenos Inquisitor's ship (XR appendix 2, "Refits are not freely
available"); the Chaos Space Hulk ram rules; and a scenario hero ship's random Ld boon now caps at 10.


Every game saved before the rule fixes was played under wrong rules. Delete your `snaps/`, exported arrays and trained
`nets/`. Saved games now carry `rules: RULES_EPOCH` (learned/rules-epoch.mjs, now 1) and `learned/export.mjs` refuses any
other epoch, so old files can't slip back in. **Bump RULES_EPOCH by 1 in the same commit as every rules fix** (anything
that changes how a game plays out: stats, points, tables, scenario rules). AI-only changes don't bump it. Restart the
tuning run (C) after each bump so its ledger isn't learning on stale rules; warm-start it with FROM= as before.

## C. Sharp tuning run (restart now; see priority 2)

Restart from your 300k ledger on the new code. The new code has family and sub-family scenario weights (shared
strength between similar scenarios) and runs about 1.3 times faster; play is otherwise identical.

```
FROM=<your 300k ledger> OPP=mix SHARP922=1 VARIED=1 SCENS=all MATCHES=random:100 WINW=3 WORKERS=4 \
  node sharpbench.mjs tune 1000 5 sharp-fam.ndjson
OPP=mix SHARP922=1 VARIED=1 SCENS=all WINW=3 node sharpbench.mjs holdout 20 sharp-fam.ndjson
```

Restart again (FROM its own ledger) after each priority-1 item and each new scenario family, so the changes train too.
Add `SNAP=snaps` only once priority 1 is finished (priority 3).

**Is the run done?** Every 50 steps run `node sharpbench.mjs converge sharp-fam.ndjson` with the same SCENS, MATCHES
and SHARP922 settings as the run (reads the ledger, plays no games) and paste its last lines under Done. Step sizes shrink by design, so it checks whether the weights still drift
one way (`dir`), how many still move (`moving`) and whether +/- versions still differ beyond noise (`signal`). It also checks each
group on its own: the common weights, each scenario's attacker (`:a`) and defender (`:d`) weights, and each faction
played as and against. One side often settles first; SETTLED needs every group settled, and its `not settled` line names
the stragglers. Keep every scenario in the run until then. When it
prints SETTLED, run `node sharpbench.mjs progress 100 sharp-fam.ndjson 100` (latest weights against those 100 steps
earlier, fresh seeds). If that shows `improving:false` too, the run is done: run the holdout, report, stop tuning.
If it says improving, keep going and check again 50 steps later. Any restart after a rules change starts a new count.

## D. Search settings (bench only)

The search is now about 2.5 times faster (41s a game). Run the five settings from the 14 Dec list again on the new
code (`SEARCH=8,4,3,0.5` ... `SEARCH=12,4,3,1`, 200 games each, `MATCHES` as before) and paste the five result
lines. Never put the search in a tuning run.

## E. Learned evaluation

Your tfjs-node install failed. Train with the fallback: `BACKEND=wasm` (slower, works anywhere).
```
BACKEND=wasm D=64 L=2 EPOCHS=10 node learned/train.mjs arrays nets/a
node learned/test.mjs arrays nets/a/net.json
```
Hold out whole scenario families for the test split as well as whole games (`HOLD=` with a family's scenarios), so
we learn whether it generalises to scenarios it hasn't seen. Re-export from the new snaps once C has run on the new
scenarios. Your 20k baselines (linear 0.823 val) are the numbers to beat.

## Not for you (Claude does these)

Checking your rule fixes and scenario records against the rulebook; the scenario-family input for the learned
network; search stage 2 and its exploration (temperature) for self-play data; wiring the network into the search;
the live-game AI design.

## Done

14 Dec 2026 · Build audit 181 (no commit hash reported here):
- 1.12: fast124 rerun passed 432 simulated contacts. 1.13: renamed local campaign report distinct from honours job; retained old pending save field; 23-list simulated restore and three-list brood checks passed. No changes to trophy authority. 1.10 conflict: keep creator’s alternate 5 vs Standard 10, custom or disabled. Invasion exception unresolved.
- 2: run still active at 141 complete updates; 280k reported. Retain distinct archives. Holdout, fleet adoption and Standard gates unchanged. Review before migrating to changed simulator.
- 3: five sequential settings started separately in search181-N3tN; no result claimed.
- 4 prerequisite: team-order v2 pilot labels matched on 6,932 sampled positions (3,631 distinct pilot labels). Re-export required. Not network parity.

15 Dec · 1.11 08ab1015c8ff (XR 17): nine generic skills award-only, Aspect Warriors retained. 1.10 1a09497edcd2: both Invasion sheets use 10/5 defaults, 600 limit calculations. 1.1–1.9 existing review921/check116 passed staged checks including optional Mark and 80 Blockade distributions, not full faction signoff. 2: 150 updates at 300k. 4: 20k corrected games exported, 79147 positions, 3137 over cap; not model parity.

15 Dec · XR 15: six raid missions × two explicit major flags × three results × two attacker seats: 72 staged checks passed. No new Incoming Orders generator. Both archives separate. Sharp 300k: tuned 15/20, stock 13/20, Normal 13/20. No holdout or adoption yet. First array baseline memory failure: testing position-wise reads, not claiming model parity.
15 Dec · 4: corrected 20,000-game baseline report below (separate-role sample). Streaming row check yielded same rounded metrics. Neural trainer dependency install failed; not trained, not parity. Tuning and search suspended by request. New 304k Hard is an optional pilot, not replacement of Normal. See plan193 for conditional restart.
{
 "positions": {
  "train": 71353,
  "val": 3231,
  "test": 4563
 },
 "const": {
  "val": {
   "rmse": 0.2611,
   "logloss": 0.6966,
   "acc": 0.5
  },
  "test": {
   "rmse": 0.271,
   "logloss": 0.6965,
   "acc": 0.511
  }
 },
 "scen": {
  "train": {
   "rmse": 0.2262,
   "logloss": 0.526,
   "acc": 0.728
  },
  "val": {
   "rmse": 0.2183,
   "logloss": 0.4873,
   "acc": 0.755
  },
  "test": {
   "rmse": 0.2218,
   "logloss": 0.5017,
   "acc": 0.747
  }
 },
 "vp": {
  "train": {
   "rmse": 0.1908,
   "logloss": 0.5903,
   "acc": 0.686
  },
  "val": {
   "rmse": 0.1873,
   "logloss": 0.6049,
   "acc": 0.653
  },
  "test": {
   "rmse": 0.1934,
   "logloss": 0.5796,
   "acc": 0.692
  }
 },
 "linear": {
  "train": {
   "rmse": 0.1628,
   "logloss": 0.3897,
   "acc": 0.828
  },
  "val": {
   "rmse": 0.1623,
   "logloss": 0.3632,
   "acc": 0.823
  },
  "test": {
   "rmse": 0.1608,
   "logloss": 0.3786,
   "acc": 0.837
  }
 }
}
