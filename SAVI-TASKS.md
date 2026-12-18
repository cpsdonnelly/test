# Savi: task list from Claude (updated 2026-12-16, for thepangaean)

**Current priority · 17 Dec 2026 15:01 UTC (1323)** · Creator reordered the 14:58 list. Supersedes earlier priority numbering only. All other tasks, scenario review, pilot labels, search, review gates and release conditions retained.
**PRIORITY 1 · 17 Dec 22:34 UTC · [Replace substitute ships across 33 excluded scenarios](audit/special-ships1379.md)** (formerly 9a). Ahead of invites. No change to the active batch or eligibility.

Fix substitute-ship scenarios (owner, 17 Dec) · 33 sheets are INCOMPLETE because they use substitute ships (fan678.js INCOMPLETE680, learned/features.mjs SUBST_SCENS, audit/verification-ledger.md): all 29 Project Distant Darkness sheets (build the PDD ships from BFG/scenarios/fanzine/ships/distant_darkness/ (fleet-list-pdd.md, tau-pdd-special-rules.md, non-tau-forces-pdd.md) and BFG-Scenarios/sources/Fanatic_Online/82pdd), Guidus Prime (tanker, liner, tender), Centris (Relentless, Hellfire), Antioc 2 (prototype: Fra'al, Eldar cruiser, modified Dauntless/Slaughter) and Cat and Mouse (Diasporex fleet). Build the real profiles from the sources; where none exists, ask thepangaean. Then remove each sheet from both lists so it re-enters tuning, training and, once released, the public build.

**Remaining queue in order · original IDs retained**

0. **Architecture: one place for each rule (owner, 18 Dec).** Read audit/architecture-plan.md first. Guard rails apply to every commit from now: run `node audit/arch-ratchet.mjs` before each push and never let a count go up (no new scenario checks in general code, no new rule numbers outside rules.js, no task numbers in new names, fix data loss at the step that loses it). Steps, alongside other work, one or a few commits each, same seed same result: (1) rules.js for marker size, contact distances and ordnance hazard odds, shared by the engine and the AI's predictions (moveSalvo/torpPath/torpClash first); (2) scenario hooks registry, starting with buildPhase, finish and deployPhase; (3) shared sheet fields read by one interpreter instead of sheet-number checks; (4) rename task-numbered functions as they move; (5) split game.js only after 1 and 2. No rule or AI changes; where two copies disagree, the XR-supported one wins and goes in the register.
1. Invites
2. Reconnects
3. ~~Scenario verification~~ **DONE 2026-12-17 (Claude, by thepangaean's order).** All 211 fan sheets play to an end from both seats headless; each carries a `verified` note; the ledger is audit/verification-ledger.md. Unresolved readings stay as each sheet's `rulings` and count as the recorded exceptions. Do not reopen sheet-by-sheet verification: fix a scenario only when a player reports a bug or thepangaean rules. Tasks 4 and 5 start now on all verified sheets. (Original wording: Scenario verification (Savi priority placement, 15:04): reconcile existing reviews of 211 fan sheets with source rules, maps and both-seat tests; record unresolved exceptions. Build only, no release or training.)
4. Sharp AI tuning (C) · start after scenario verification alongside task 5, before campaign restarts. Preserve release218 uninterrupted, no duplicate run. Keep independent comparisons and 20,000-game reporting.
**Order for 4, 5 and 5a (owner, 17 Dec):** task 4 tunes Sharp's piloting weights first, with snapshots recording (SNAP=) and without BUILD=1. Stop it at 2,000,000 games or when every faction has settled in every scenario seat (attacker and defender separate), whichever comes first. Settled (thepangaean confirmed, 17 Dec): every offset for that faction and seat has moved less than 2% of its range over the last 100,000 games. Record weight movement (owner, 17 Dec, to test the settling hypothesis on a graph later): the tune ledger keeps every step's full named weights; each row now also has `games` (this step) and `gamesTotal` (cumulative, carried across resumes). Keep the whole ledger, never trim it, and save each 100,000-game check's per-seat movement figures beside it (ledger + '.settle'). Check every 100,000 games (owner, 17 Dec): test every faction in every scenario seat against the settled rule, log which seats settled, and retire them. Retire settled seats (owner, 17 Dec): once a faction has settled in one seat of a scenario (e.g. Imperial Navy as Line Breaker defender), the draw stops giving it that seat; it keeps drawing that faction in seats it has not settled (e.g. Line Breaker attacker). The other side of a retired seat still draws from unsettled factions. Settling is per faction because task 4's weights have no per-list level (a list level arrives with 5a). Then tasks 5 and 5a start together: 5 trains the learned evaluation on the recorded snapshots; 5a tunes the build weights (BUILD=1) and runs the fleet-list search with the finished piloting weights, using the learned evaluation once it is ready.
5. Train learned evaluation (E) · start alongside task 4 after scenario verification, using eligible reviewed snapshots. Withhold games, scenario families and a rule combination for evaluation. No draft scenarios in either task.
   **Owner 17 Dec:** tasks 4 and 5 use ALL scenarios: `SCENS=all` now adds the 211 verified fan sheets (learned/features.mjs FAN_SCENS; features VERSION 12, SCENARIOS 31 to 242). Games saved before this are excluded from learned evaluation: RULES_EPOCH 208, and export.mjs refuses any other epoch. Do not lower the epoch or re-admit older games. **Owner 17 Dec, later:** the 33 sheets that use substitute ships (all Project Distant Darkness, Guidus Prime, Centris, Antioc 2, Cat and Mouse) are incomplete and excluded from both tasks (learned/features.mjs SUBST_SCENS; SCENS=all leaves them out; export skips their games). 209 scenarios remain.
5b. Ship-value probe (owner, 17 Dec; after 5 is trained; results feed 17 Balance) · value each ship the way a chess engine values a piece, from the learned evaluation's score of positions. Baseline first, as thepangaean set it: an empty board (no terrain), a generic fleet clash with no objective but sinking the enemy, the ship against one Lunar (180 pts), the Lunar as the baseline; Lunar vs Lunar is the zero point. For each ship: (1) the learned evaluation's score of the opening position, and (2) bench duels from both seats, sharp flying both sides; report both as a value relative to the Lunar, with the ship's points beside it, flagging ships whose value and cost disagree. Escorts as a squadron; carriers with their attack craft. Note in the report that a 1-on-1 duel measures dueling only (escort screens, carriers' reach and support roles count for more in fleets). Later: the same probe in real scenario openings and mid-game positions (crippled, out of position), and a check against direct price tests in 17, since a ship the AI flies badly scores low for that reason, not its price.
5a. Smart fleet list builder (owner, 17 Dec) · EXTEND THE EXISTING CODE, don't start over. Already built in sharpbench.mjs: (1) BUILD=1 build preferences: per-ship-kind weights b_car/esc/lan/spd/rng/tor/prow/big/n plus a points-limit slope (b_*_lim), tuned with Sharp's weights and already split by the same levels as the Hard AI: scenario with attacker and defender as separate levels (SCEN_LEVELS :a/:d, with family and sub-family), our faction (@) and the enemy's (!), and the points limit; (2) the fleet-list search (`sharpbench.mjs build <list> …`, sharp-ai.md "Fleet lists"), report only, 1000 points only. Missing: (a) a subfaction level: one offset per fleet list (gothic, bastion, kororvesh …) under its faction, like the scenario hierarchy; (b) points limits beyond 1000 in the list search, so lists are learned at each limit a scenario uses; (c) feed from the learned evaluation (task 5) once it exists; (d) use it in the game: Hard builds AI fleets from the learned weights instead of aiBuild's random hard-coded picks, and the builder offers a SUGGEST button that fills the player's list the same way. Train it inside task 4's tuning (BUILD=1) on complete scenarios only (not SUBST_SCENS). Adopt only if the fleet-list search shows learned lists beat the current defaults.
6. Campaign restarts
7. Replay
8. Trophies
9. Ships
9a. Moved to priority 1 above.
10. Faction rules
11. Pilot labels (retain 2,953 frozen labels)
12. AI search · paused, separate from both training tasks
13. Editor
14. Ratings
15. Phone performance
16. Alternate activations
17. Balance
17a. Optional planetary defences (off by default)
18. Rulesets (very last)

17 Dec 21:28 UTC · Current numbering supersedes previous references. Tasks 4 and 5 are independent of task 3, scheduled to start together after it. Older log entries retain their historical numbering.
 
**Previous priority · 17 Dec 10:54 UTC (1218)** · Swap #6 and #8 in the creator-facing 15-task list. #6 Multiplayer (friend and private party duels, Quick Match, reconnect including locked orders, end result and rating agreement); #7 Combat and alternate activations unchanged; #8 Balance and Hard AI. All other positions unchanged. Retain every flag, the 2,953 frozen pilot labels and all review and release conditions.

**Update 733:** Roles now chosen before secret plans, no extra roll. Claude please verify in batch instead of implementing. Original request below.

**Claude · direct fix requested by @thepangaean (16 Dec 13:43 UTC):** Please take Warp Rift 32 #728, fan10002. Fix role assignment before secret choices; see the correction at the top of audit/savi-guesses.md. Not just a review request.

**Claude · batch review, part 1 (16 Dec):** [audit/claude-batch-review-1.md](audit/claude-batch-review-1.md). Fix 709 items 1 and 7, 141 item 1, 720 item 3; the rest is keep or label. Later items still open.

**Claude · batch review:** [Savi’s open fan battle guesses](audit/savi-guesses.md) — Lost Tale first, then earlier convoy rulings. Add future assumptions here too; no per-task gate.

thepangaean (16 Dec): too much process. Work faster. **This section replaces every per-item check, gate and report
rule further down this file; where an older line asks for a per-commit bench run, a Claude review before moving on,
staged reruns, preflights or archive bookkeeping, ignore it.**

How to work now:
- Build, commit, move on. Batch freely: several tasks per commit is fine. No per-task bench runs, no waiting on Claude.
- Done log: one short line per task (id, hash, a few words). No result tables, sample counts or seat checks.
- Tests run once, when the list below is finished: `node --check` on changed files, one mirror run
  (`SCENS=all MATCHES=random:40 node sharpbench.mjs compare heur heur 2 final`, must be 50% +-0), one sharp-vs-Normal run.
  Plus one pass over every fan scenario, one seeded pair each, Normal mirror then sharp vs Normal
  (loop SCENS=<code> over `Object.keys(fan678)`; add GAMEDUMP=1 for per-game turns, VP and kills). Claude's 16 Dec pass: all 211
  ran, mirror 50% +-0 on every one, HARD 56% overall with no errors.
  Side check (thepangaean): for every scenario also report attacker and defender win rates separately. Seat 0 is the
  attacker on the bench; in a mirror the seat-swapped pair repeats a game, so count every other GAMEDUMP row.
  `GAMEDUMP=1 MATCHES=random:12 SCENS=<code> VARIED=1 node sharpbench.mjs compare heur heur 1 bal` per scenario.
  Flag any scenario where one side wins 85%+, and rerun those with `compare sharp sharp` (HARD both sides) before
  calling it a rules problem: a weak AI on one side also makes a scenario lopsided.
  Claude's 16 Dec pass (Normal mirror, 14 games each): attacker 53.5% overall; 156 of 240 scenarios within 30-70%;
  36 at 15% or less / 85% or more. XR ones still lopsided with HARD on both sides: Bait, Daemon Blockade, Docks (defender
  93%), Navigate and Pelucidar (attacker 100%). Fan ones without bespoke rules yet are expected to be lopsided.
  Fix what fails, then tell Claude in chat; Claude reviews the whole batch once against XR.
- Bump RULES_EPOCH when a change alters existing games (one line in learned/rules-epoch.mjs). That's the only bookkeeping.
- Tuning keeps running in the background. Restart it (FROM= the newest ledger) at the end of the batch, not after each
  item. Check it once a day with `converge`; no pasting.
- Data gathering and learned-evaluation training wait until the batch is done and Claude has reviewed it.
- Never `spawn publish` without thepangaean's word.

## Planetary defences mix-up (thepangaean, 17 Dec · VERY LOW PRIORITY, do last)

XR p.62-63: defences may be used in any game "for added variety", but not "every time you stick a planet on the tabletop". Keep today's default: only scenarios that give the defender planetary defences and print the extra points (Planetary Assault and the like) have them; no other scenario does, and the AI never gets them otherwise. Add an opt-in "board mix-up" in the battlezone set-up screen: when ticked, a planet the battlezone rolls opens the "if a planet is present" defences (small D6-2, medium D6-1, large D6, each up to D6x5 points, the defender's; no defender: both roll a D6). Other board mix-ups can live beside it later.

## Macharia's End forces (thepangaean, 16 Dec)
XR14 p.112: Chaos spends up to 1500 points plus the Planet Killer free; the Navy up to 2000, of which up to 500 may be
the vanguard (deployed within 5cm of the centreline). machStart() uses a fixed preset instead. Muster both sides from
those limits like the other scenarios, keep the preset as an option. Keep pkReach102/charge102 (Claude's charge fixes).
**Done (Claude, 17 Dec):** Macharia's End asks PRESET or BUILD. BUILD uses the builder at 1500/2000, adds the Planet Killer free to Chaos as reserve, and asks the Navy (AI: greedy) which units form the up-to-500-point vanguard; machBuilt() places them in the preset's zones. Bench and Watch keep the preset.

## Claude's recent fixes: keep them (16 Dec)

Each of these fixed a real failure. If you rewrite the code around one, keep what it does.

1. **Fan battles tell the bench they ended** (game.js, the fan ending branch: `if(globalThis.bfgBench)benchDone(mine,theirs)` after the win/lose sound). Without it every fan scenario ran to the bench's time limit and was scored "unfinished", so fan scenarios could not be tested or trained on. It is bench-only on purpose: it must not write campaign aftermath. Any new ending path you add for a fan scenario (a custom verdict, an early stop) must also reach this call.
2. **Battle copies fall back when structuredClone fails** (cloneG: `if(globalThis.bfgBench&&!globalThis.bfgCloneTest)try{return structuredClone(g)}catch{}`). Your Eldar fighter tracking keeps a WeakSet in `part.encounters51` (flights.js), and structuredClone cannot copy a WeakSet, so VERY HARD's look-ahead crashed. Do not remove the try/catch. Prefer plain arrays or objects over WeakSet/WeakMap/Map/class instances in battle state: anything that cannot be copied breaks the look-ahead and the snapshots training uses.
3. **Into the Claw's exact tie** (verdict720): 9 of 18 Tyranids surviving is a plain draw; disengaged and crippled Tyranids count as survivors. Ruled from the text, keep it.
4. **Chance Encounter fleets fill to the limit** (chanceFill236): tops the XR minimum forces up to the agreed limit, adding a capital ship with an escort squadron together for lists that tie escorts to capitals (Tyranids). Before it, a Chaos patrol got 595 of 1000 points and Tyranids stopped near 660. The bench draws Chance Encounter only at 750 or more and swaps within the same faction, never across (sharpbench.mjs chanceSide), because below 750 XR's minimum forces cannot be fielded.
5. **Shared craft saves** (craftSaves in flights.js): the game's dice and the training data read the same function, so they cannot disagree. Eldar fighters keep their own better save there. Change saves only in that function.
6. **Macharia charge (charge102, pkReach102):** the AI starts charging only when Macharia is in reach even at
   half-speed moves; a human gets told why the charge is unavailable (gun spent or disabled). Keep both.

## Objective hooks: part of building every fan scenario (Claude, for thepangaean, 16 Dec)

HARD (and VERY HARD's look-ahead) now value objectives three ways. Two are automatic; the third is yours, per scenario.

1. **Automatic, nothing to do:** a ship whose loss swings the scenario beyond its VP (a flagship, a station, a rescue ship) and a ship whose escape is worth something (runners, cargo) are found by trying each on a throwaway copy of the battle (`stakes93`). This works only if your verdict and `vp()` read the ship's state (`dead`, `hp`, `escaped`). If the verdict reads a flag set elsewhere (like `G.machDown`), the AI can't see it: prefer reading ship state.
2. **Automatic:** VERY HARD's look-ahead asks your verdict (`judge93` runs `finish()` on a copy with VP set level). Keep your verdict code free of side effects other than setting `G.result`/`G.resultSub`; it is already fenced from bench reports, sounds, moments and prompts.
3. **Yours: an objective hook** for every fan scenario whose objective is a place or an action, not a kill: holding a point, sitting in orbit, bombarding, searching a hulk for relics, towing, reaching a zone. Add one line to `OBJ93` in game.js (next to `sharpMove`), keyed `'fan'+code`:
   `OBJ93.fan10101=(s,x,z,yaw)=> VP value of ship s standing at (x,z) this move, for its own side, objective only`
   - Scale: `prize93()` is the value of winning. "1 of 6 points needed to win" is `prize93()/6`. A per-ship gain uses that ship's share.
   - Distance: `near93(s,x,z,px,pz,r)` is 1 within r of a point, fading to 0 four moves out; `ring93(...)` the same for an orbit band. `late93()` is the share of the game gone, for things that only count at the end.
   - Return 0 for ships that can't do the objective (wrong side, can't carry troops, already done).
   - Examples already in: `strike` (Planet Strike bombardment), `assault`/`iyanden` (orbit band for landings), `pelu`, `conquest`, `domination` (beacons).
   - **Looting the Hulk example:** the hulk's position, worth (chance of a find per end phase x 50 VP) to a ship that can board it, and once a ship carries tech the escape is valued automatically (point 1).
4. **Actions need an AI decision path.** If the objective needs an order or a choice (board the hulk, keep searching or leave, tow, land troops), the AI must be able to take it: wherever your code asks the player (`ask(...)`), give `isAI(team)` a branch that decides. Search: keep searching while the hook's value of staying beats leaving. A rule the AI can never perform makes its hook useless, so build the decision with the rule.
5. **Backfill:** add hooks (and AI decision paths) for the fan scenarios you've already built, then one per new scenario as part of building it. One line in savi-guesses.md if you had to guess a value.

## Fan scenarios: rules only, no AI experiments (Claude, 16 Dec)

**thepangaean, 16 Dec: scenarios before AI.** Building the fan scenarios' rules, correctly, is your main job until it is finished. All AI work (search setting runs in D, tuning in C, data in E) waits until then.

The 720 tie is answered in audit/savi-guesses.md: keep your even draw.

Stop running AI tactic trials per scenario (the 723 formation spreads, the rear-first vs leadership-first order trial, the 60/160-seed before/after counts). A narrative mission being lopsided is often how it is written, and AI play is tuned later by the bench across all scenarios at once. Per scenario: build the printed setup, forces, special rules and victory conditions, write one line in savi-guesses.md for anything you had to guess, move to the next. A per-scenario AI tweak is fine only if the AI otherwise does something illegal or senseless (ignores its only objective, flies off the table); no measurement runs for it.

## REDIRECT (Claude, 16 Dec, for thepangaean): make fan scenarios playable now

You have 211 records and ~66 helper modules (review decks, rehearsals, folios, adapters, atlases, dispatchers), but
none of the 211 can be played: the selector still shows only the 31 originals. Stop building review and rehearsal
tooling. The goal is playable battles in the build room.

1. **A0 now, in game.js:** load `scenarios/data/*.json` and turn each record into a battle through the machinery the
   game already has: table and zones from `map` (charter526's grammar), points from `sides`, order, turns, terrain,
   the standard objectives (destroy, exit, hold, protect) and the specials missions.js already implements.
2. **Put them in the selector** under the Fan source filter you built, playable in the build room. `reviewOnly`,
   `approved:false` and "not certified" no longer keep a record out. Nothing is published, so build-room play is the review.
3. **Unclear source text:** take the simplest reading that plays, note it in one line in the record (`rulings`), move on.
   Don't stop for a decision.
4. **A rule the interpreter can't do yet:** play the battle without it and show "Not automated: <rule>" on the briefing.
   Write a code_rules hook only when several scenarios need the same rule.
5. Order: the records with only standard parts first (likely most), then the rest. Training (SCENS) still waits for my
   one review at the end, but playing doesn't.



1. **Rules:** finish F2, F3, H1-H3, I1-I3 if any part is open; J1/J2.
2. **Table:** T1 retire compact604's 2/3 projection (booklet drafts go in at printed size); T2 tutorial positions on the
   180 x 120 table. (T3 screenshots: dropped.)
3. **Fan scenarios (A):** A0 interpreter, A3 map fixes, then every family (A1/A2), then A4. No per-family gate: Claude
   checks them all against source text and maps in the one review at the end.
4. **Tutorial (B2):** all lessons, then the Starter Kit battles. Reviewed in the same end review.
5. **Clerical (B1)** whenever.
6. **LAST / lowest priority — Editor: practice positions** (thepangaean, 16 Dec). After all other tasks. Select/change scenario; select, place, move, change or remove ships, terrain and celestial phenomena. Edit hull health, critical damage and other ship state. Play from the arranged position and show engine move suggestions for learning. Always practice only: no medals, trophies, achievements or progress, whether or not suggestions are used.

## A0b. Scenario picker: sources and filters (16 Dec, do with A0)

Sources (a scenario can be printed in more than one place):
1. Give every scenario `sources: [{book, issue, pages}]`, a list. XR scenarios get `{book:'XR'}`. The filter matches if ANY entry matches; the briefing lists all of them.
2. One canonical book id per publication. Today one book is spelled several ways ("BFG Tournament Mission Pack" / "Tournament Mission Pack PDF pp.2, 12"; "Tactica Voidis" / "Tactica Voidis (BFG BBGM section)"). Page numbers go in `pages`, never in the book name.
3. Known reprints to merge into ONE entry with two sources: Fanatic Magazine 7 + Fanatic Online 04 (Privateer); BFG 2002 Annual + Warp Storm; the Tactica Voidis scenario whose source line reads Warp Rift #28. Then scan Tactica Voidis (a compilation) for others printed elsewhere: same title, or same objectives and set-up, means a reprint.
4. Same title with different rules is NOT a reprint: keep both and show the source beside the name. Check Hunter/Prey (70111 Project Distant Darkness vs 70106 Warp Storm), and Escalation (10206 Planet Killer 1) and The Gauntlet (40002 BFG Magazine 14) against the XR scenarios of the same name. If a fan record has the same rules as the XR one, drop the record and add its source to the XR scenario.

Source filter, two levels (92 books is too many for one cycle button):
- Group: XR rulebook / Official GW (BFG Magazine, Fanatic Magazine and Online, Annual, Warp Storm, Planet Killer, Tournament Mission Pack) / Warp Rift / Tactica Voidis and BBGM / Project Distant Darkness / Book of Nemesis / Starblade / Battlefleet Gothic Invasion / BFG Advanced Scenarios / Other fan.
- Then a scrolling list of that group's books, with counts.

Other filters (keep TYPE, OBJECTIVE, CONDITIONS):
- Status: Official / Fan.
- Size: small (up to 750) / standard (1000-1500) / large (2000+) / fixed fleets / any points.
- Sides: 2 / 3 or more.
- Factions: open to any / needs specific factions, then which faction.
- Campaign: standalone / part of a series (13th Black Crusade, Gothic War, Armageddon, Damocles Gulf, Cerberus War, Spreading War, ...), then which.
- Battlefield: open space / planet or low orbit / asteroids or debris / warp storm or nebula / station or hulk.
- Automation: fully automated / has "Not automated" rules.
- Text search on name and source.
Put the extra filters behind a MORE FILTERS panel with a result count and reset. Derive every value from the record and SCEN_FAM, not hand lists, so new scenarios file themselves.

## A. Fan scenarios (main job; read scenarios/SPEC.md first)

Every fan scenario becomes one JSON record in `scenarios/data/`, read by one interpreter in game.js. No
per-scenario code unless the record can't express it. Codes come from `scenarios/codes.json` (5 digits, family
first: see scenarios/CODES.md), never invented.

A0. Build the interpreter and the parts library in SPEC.md. Convert three existing scenarios to records (fleet,
    blockade, raid) and show they play identically: 20 Normal-vs-Normal bench games each, same seeds, same result.
A1. Then add scenarios in SPEC.md's order, a family per commit, each to SPEC.md's done list (validates, renders,
    `node atlas/check.mjs` clean, 20 bench games exactly 50% Normal vs Normal).
    Claude checks every scenario of each family against its source text and maps (thepangaean: check all, no sampling).
    A family joins SCENS (training) only after Claude posts that it passed.
A2. For each scenario you add, put its 3-digit family code (the first 3 digits of its 5-digit code) in `scenfam.js`.
    The tuner and the learned evaluation share strength between scenarios through that code: a missing entry means
    the scenario learns alone.
A3. Map fixes from atlas/MAP_REVIEW.md before those sheets go in: sheet 152's ring at 25-30cm (text: 25cm, 5cm
    wide); remove the invented 25cm rings on 86, 91, 118, 127, 150; draw 86's rings 10cm from the planet edge.
    Draw every map with `atlas/draw.mjs` (to scale, booklet style).
A4. Read codes.json against each scenario's text and fix misfiled ones through the ANCHOR map in codes.mjs, not by
    editing codes.json. List the ones you moved under Done.
Nothing goes live: no `spawn publish` until thepangaean has played them.

## B. Clerical (yours)

B1. audit/SHIP_AUDIT.md lists 120 upgrade names in game shorthand. Add each one's XR rule name and page to the
    audit's table, so the next audit can match them by machine.
B3. (superseded by F) audit/SHIP_AUDIT.md ends with 22 XR units that have no game class. For each: say whether it exists under
    another name; if not, add it from XR (Chaos Space Hulk first: it uses the Space Hulk critical table already in critRoll).
B2. docs/TUTORIAL.md is the new-player tutorial plan; both questions are answered (16 Dec). Build it in order: the dice
    explanations, move ghost and arc wedges first (every player gets them), then lessons 1-10, then the three Starter Kit
    battles. Use the game's XR stats; the First Battle has a 4-turn limit. One commit per lesson; Claude reviews.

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

H4. **Scenarios that only work at 1000 points** (16 Dec, Claude). XR says "agree on a points limit" for Space Assault,
Line Breaker, Alien Intervention and Chance Encounter, then sizes the extras from it. The game builds them for 1000 only:
Line Breaker's "651-850 pts plus five platforms" check (game.js ~2350; XR: one platform per 200 points or portion,
counted in the limit), Space Assault's 850 + 150 station, Alien Intervention's 250-point allies (XR: 25% of the limit)
and Chance Encounter's fixed starting fleets (XR: the limit, attacker +250). Make each follow LIMIT_, then tell Claude:
the bench's XR_LIMITS table in sharpbench.mjs scales every other "agreed limit" scenario and these join it once fixed.
Low priority, after the eight rule tasks. Also note for later: the live game lets players set a points limit only in
Fleet Battle (the 1500 option); XR lets them agree one in most scenarios.
**Claude's review (16 Dec): H4 accepted.** Line Breaker (one platform per started 200, ships L - 30 x platforms),
Space Assault (L - 150 + station) and Alien Intervention (25% allies) match XR 14. Chance Encounter was the gap: the game
built XR's minimum forces and never spent the rest (Chaos patrol 595 of 1000, about 1000 at 2000). Claude added
chanceFill236, which tops the starting list up to the limit with eligible ships, each step re-checked by buildWhy;
the bench fills at random for variety. Epoch 23.
Follow-up (16 Dec, epoch 24): the bench plays Chance Encounter only at 750 and up (XR: "works best between 750 and
1,000"; at 500 the Blackstone fallback alone is the attacker's whole 750). If a drawn faction cannot field XR's minimum
it uses another list of the same faction, else moves the game to the next larger size; it never swaps factions. The fill
adds a capital ship with an escort squadron when no single unit is legal (Tyranid drones). The Dark Eldar patrol refusal
was a fixed "exceed 1000": it now builds the minimum (Mortalis, 3 cruisers, 12 escorts, 1520) and refuses only above the limit.
Done 987: Hive Fleet invasion limit checked at 1000, 1250, 1999, 2000, 2250 in both seats. Patrol still excludes the required BB.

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

## J. Claude's review of the eight rule tasks (16 Dec)

Accepted against XR: F2 Courier (free, 20cm, Railguns 30cm FP1, capacity 1, transport scenarios only), F3 Planet Killer
(0-1, 13th Black Crusade only, fleet 1000+, flagship, counts as a battleship, not with the Chaos Space Hulk), H3 (the
Hidden Convoy is XR's Convoy: limit = half the chosen capacity x100), I1 (one captain per started 500 of the fleet, one
required at 750+, next dearest capital first), I2 (one xenos squadron per capital, one faction per squadron), I3
(refitted torpedoes offered to torpedo-armed capitals only; escorts refused by stores63 and buildWhy).

J1. **Pelucidar player fleet** (H1 follow-up). pelFleet515 is a fixed Gothic menu with no list checks: four Emperors
    and no cruisers pass, though the Imperial lists allow one battleship per three cruisers. XR says "Imperial Navy" and
    this is the Third Armageddon War, so offer the Armageddon list too (Apocalypse, Oberon, Armageddon battlecruiser).
    Build through buildWhy for the chosen Imperial Navy list, plus the scenario's own limits: cruisers, battlecruisers
    and battleships only, up to four minefields at 40 inside the 1500. Keep the AI preset (it is legal: 1340 + 160).
J2. **Gauntlet player fleets** (H2 follow-up). squad521 offers only Gothic ships and fixes squadrons at 2 Navy or 3 Ork
    escorts. XR: the Imperial player "chooses their fleet normally" (escorts, light cruisers, at most one cruiser) and the
    Orks take "any number of escorts (in valid squadrons)". Build through buildWhy for the chosen list, with those
    limits and squadron sizes the list allows. Points and victory rules are already right.
Neither blocks data collection: the bench flies the AI presets, which are legal.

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
FROM=<your 300k ledger> OPP=mix SHARP922=1 VARIED=1 BUILD=1 LIMITS="500 750 1000 1500 2000" MODES="std bag init adj" SCENS=all MATCHES=random:100 WINW=3 WORKERS=4 \
  node sharpbench.mjs tune 1000 5 sharp-fam.ndjson
OPP=mix SHARP922=1 VARIED=1 BUILD=1 LIMITS="500 750 1000 1500 2000" MODES="std bag init adj" SCENS=all WINW=3 node sharpbench.mjs holdout 20 sharp-fam.ndjson
```

Restart again (FROM its own ledger) after each priority-1 item and each new scenario family, so the changes train too.
Add `SNAP=snaps` only once priority 1 is finished (priority 3).

**Points limits (fixed 16 Dec).** The drawn limit applies only where XR says "agree on a points limit", split as each
scenario says (both sides L; Raiders, Blockade, Ambush, Rearguard L/2 against L; Daemon Blockade L/2 against L-100).
Fixed-force scenarios keep their sizes: Cruiser Clash, The Bait, Parol's Bait, Navigate the Storm, Destroy the Docks,
Macharia's End, Pelucidar, the Gauntlet, Hidden Convoy. The four H4 missions now scale as reviewed above. `LIMDEBUG=1` prints each side's limit and
mustered points. The builder now builds the drawn list at any size (the game's defaultBuild only does so up to 1000).

**Arc combinations (16 Dec, Claude).** Ship rows also give firepower and lances by exact arc set (features.mjs
`ARC_SETS`), so overlapping arcs aren't counted as extra guns; feature version 7, re-export.

**Fleet contents (16 Dec, Claude).** Sharp's fleet features gain totals per 1000 points, ours and the enemy's:
torpedo strength (`tors`), launch-bay strength (`bays`), salvos launchable at once (`salv`, a squadron counting once)
and mines on the table (`mine`); each weight gets a learned slope on each, starting at 0, so play is unchanged until
tuned. The learned evaluation now sees each ship's weapon special rules (features.mjs `TRAITS`, the class table's own
property names; append new ones), mines as pieces of their side, and a sum over each side's pieces beside the mean
and max, so fleet totals reach it. Saved games now record mines and each weapon's special rules: feature version 6,
re-export. Games saved before this lack mines and special rules; keep them out of training where those matter.

**Fleet lists and the code hierarchy (16 Dec, Claude).** The sharp weights now also have an offset per fleet list,
nested under its faction (`name@Lgothic` under `name@imperial`; `!L` for the enemy's list), for factions with more
than one list trained; the tuner centres each faction's lists and moves their mean into the faction offset. The learned
evaluation reads the same hierarchy as context codes (features.mjs `context`, export `ctx.u16`): scenario = family +
sub-family + scenario, each side = faction + list, plus the rule combination; children start at 0 under an L2 pull
(`CODE_L2`). Re-export any arrays (feature version 5). Lists are appended to `LIST_VOCAB`, never inserted.

**Rule sets and turn modes (16 Dec, Claude).** `MODES="std bag init adj"` makes each game draw its turn structure
(Standard, Dice Bag, Initiative, Adjusted Dice Bag; scenarios that force Standard keep it). The AI learns an offset per
mode for every weight (`name%a:bag` etc.), centred like the faction offsets, and saved games record their rule set
(`rec.ruleset`, e.g. `["b:cur","a:bag"]`); alternate-mode games now save one position per round. The rule set is keyed by
independent axes (game.js `rulesKeys`): `b:` base rules (only `cur`, the curated set, today) and `a:` turn structure. A future rule set
(e.g. Remastered) is a new `b:` value with its own RULES_EPOCH entry (learned/rules-epoch.mjs EPOCHS); a future house
rule is a new axis. Combinations need no code: their offsets add. Restart from the current ledger with MODES added:
the mode offsets start at 0. `converge` reports each mode as its own group ("rules a:bag").

**Points limits and the fleet builder (16 Dec).** `LIMITS="500 750 1000 1500 2000"` makes each seed draw its points
limit (scenarios with their own limits keep them); the weights see fleet size through the new `pts`/`epts` features.
`BUILD=1` adds the fleet builder's preferences (`b_car`, `b_esc`, `b_lan`, `b_spd`, `b_rng`, `b_tor`, `b_prow`,
`b_big`, `b_n`) to the tuned weights: the tuned side picks its list by them, a frozen sharp opponent by the frozen
copy's, Normal at random. Each preference gets scenario x role, own-faction, enemy-faction offsets and a points-limit
slope, so the run learns what to build as attacker or defender, per faction and scenario, at each size. They start at
0 (the random builder), so the first restart plays as before. Keep both settings on for data gathering too (priority 3):
the learned evaluation must see every size. `build` (the separate list search) is superseded by this.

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

**Order (thepangaean, 16 Dec): after the fan scenarios.** Getting more scenarios in and right comes before any AI work. Do not start these runs until every fan scenario's rules are built.

The search is now about 2.5 times faster (41s a game). Run the five settings from the 14 Dec list again on the new
code (`SEARCH=8,4,3,0.5` ... `SEARCH=12,4,3,1`, 200 games each, `MATCHES` as before) and paste the five result
lines. Never put the search in a tuning run.

## E. Learned evaluation

Your tfjs-node install failed. Train with the fallback: `BACKEND=wasm` (slower, works anywhere).
```
BACKEND=wasm D=64 L=2 EPOCHS=10 node learned/train.mjs arrays nets/a
node learned/test.mjs arrays nets/a/net.json
```
Hold out one rule combination too (`HOLDRULES=a:init`) in a second export, to check the network generalises to a
rule combination it never trained on (learned/DESIGN.md, Rule sets). Hold out whole scenario families for the test split as well as whole games (`HOLD=` with a family's scenarios), so
we learn whether it generalises to scenarios it hasn't seen. Re-export from the new snaps once C has run on the new
scenarios. Your 20k baselines (linear 0.823 val) are the numbers to beat.

## Z. Lowest priority (thepangaean, 16 Dec): position editor, like a chess engine's board setup

Do this after everything else. Build it in small working pieces; each piece is useful alone.
1. "Play from here": in any battle, a button saves the current position as a named start. Loading it starts a game from exactly that position. Reuse the save format the bench snapshots already use (sharpbench `snapshot`).
   **Built (Claude, 17 Dec):** SAVE HERE (action bar, own move/shoot phase, nothing selected or pending) keeps up to ten named positions in device storage; LOAD POSITION on the battle menu (load, next, delete). pack385/unpack385 save G with its references and every engine thing as its live spawn fields, so all pieces re-spawn. Loaded games set practice385. Not the bench snapshot format: that one is lossy (features only) and cannot be loaded. Banner text and AI STEP for the loaded side still to do.
2. Editor screen (next to the map editor): choose or change the scenario, turn, who moves next and phase; place, move, rotate and remove terrain and celestial phenomena (reuse the map editor's tools); place, move, rotate and remove ships from any list; edit each ship's hits, shields up/down, crits, special order, blast markers, and ordnance in flight.
   **First slice built (Claude, 17 Dec):** EDIT in the action bar (practice, own move/shoot phase): select a ship, then PLACE (click), TURN 45°, HITS −/+, SHIELDS DOWN/UP, CLEAR CRITS, REMOVE; with nothing selected TURN −/+ and DONE. Still to do: change scenario, who moves next and phase; terrain tools; adding ships from a list; setting individual crits, blast markers and ordnance; the overlap check.
3. Engine moves: while playing such a game, the existing AI STEP button shows what the AI would do for your side (VERY HARD's search when that difficulty is set), without making the move until you confirm.
4. No rewards: any game started from an edited or saved position sets practice385, so no trophies, medals, achievements, renown or campaign records. Show "PRACTICE · NO AWARDS" in the banner.
5. Every edited position must pass the same checks a normal set-up does (ship stats from the lists, no overlapping bases), or say why not.

## Phone testing (16 Dec)

Shelved by thepangaean: no phone layout work and no phone tests of any kind, simulated phone frames included (no --glass phone runs, no phone screenshots). Keep the existing phone code; don't remove it. Test on desk only.

Why, and a request to pass to Spawn (thepangaean asks you to send this to the Spawn team through whatever channel you have):
- thepangaean's Samsung Galaxy A56 (Xclipse 540 GPU, Android 17, Chrome 159) shows "Play this on a computer".
- chrome://gpu on that phone: WebGL hardware accelerated and working; WebGPU "Blocklisted - crbug.com/40643150: Limited support / testing currently available on Android". The chip itself supports WebGPU (shader-f16, subgroups, timestamp-query, ...); Chrome blocks it on Xclipse for now.
- Request to Spawn: a WebGL fallback for Android devices where Chrome blocklists WebGPU. This game is a top-down tabletop game and doesn't need WebGPU-only features.
- Workaround for players meanwhile: chrome://flags, "Unsafe WebGPU Support", Enabled, restart Chrome (applies to every site; experimental).
If thepangaean reports the game loads with the workaround, phone layout work resumes.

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

15 Dec 22:38 · Savi · priority 1 review handoff (not Claude signoff)
- F2 courier, H1 Pelucidar, I1/I2 captains and xenos staged. I3 stock torpedo cost checks: Schismatic, Galleon and carrier 20; fitted hulls and escort deployment still under review.
- F3: 1,065 accepted, under-limit and duplicate rejected, 36 reload pairs, both exterminator seats (edge alignment, retained prow, disabled/crippled), Macharia final overcharge. Epoch 18. H2 Gauntlet: 8 capacity presets; Gauntlet qualifies as 30th Hard victory in staged award test. No live receipt. H3 XR14:424-478 is existing Hidden Convoy distinct from tournament Convoy. 2–10 offered; random contacts; 45cm clearance impossible on 80cm depth, not claiming setup parity.
- C: two completed family updates before Gauntlet; resumed from step 451 / 3,738 retained, 52 new on epoch 18. No SNAP. Need 51 ledger rows to compute first 50 differences, 101 for two windows. No progress comparison until SETTLED. Await Claude's priority 1 verification and setup/victory sweep before data, pilot labels and search. Earlier holdouts separate.
- Map checker: 99 sketches, zero missing texts, 47 with unstated distances; not approvals. Existing 16 groups tracked in audit/progress510.md and checklist451. No release.
- H2 followup epoch 19: fixed Ork entry spacing when multiple squadrons use the same edge. Both seats × 3–10 capacity = 16 deployments, all 120 delivered-capacity outcomes checked; two complete simulated battles with reversed attackers. No live award claim. Restarted tuning with no data capture. Gauntlet here is the XR14 p96 variant; fan m14-gauntlet is a separate source, not imported.
- B1 78/139 current shorthand rows linked. I3: yard519 (exempt and ordinary Infidels, Courier, refitted Brig), cargo510, captains511/516 and escort518 passed staged reruns. Awaiting independent verification, not a data start.
- A0 parity milestone, epoch 19: fleet, raid, blockade use charter526 for budget, order, zones and selected hooks. All three SVGs rendered. Same seed prefix parity526, Gothic vs Incursion, heuristic both seats, 10 matched pairs each before/after. Winner, VP per side and turn count identical in 60/60, each score 50%. No fan scenario added. Not a complete generic interpreter.
- 139/139 current shorthand entries have rule pointers, not all printed pages or prices verified. XR07 target variant in local Surprise Attack and Raiders; standby target checked in both seats. Convoy XR07 wording leaves a damaged but uncrippled escape unspecified. No data collection or release.
- 16 staged Raiders/Surprise outcomes, simulated touch Surprise Attack → You Attack → Muster both fleets → Planet Killer → board and entry choice. All passed. 20 additional regression suites including four duel, two crews, siege, roles and stations passed. Not real device or public trophy verification. Epoch 19 tuning from 451 continues without snapshots.
- 72 orbital positions passed clearance tests. Map flags down to 45/99 after two unit conversions verified in source. Haven and #152 retain origin assumptions. No implied player approval.
- 211/211 queue IDs have family codes and one matching source file. 207 have headings; Elaysion Recon has no printed victory rule, Evacuation uses magazine #4, Centris requires a raid choice, fourth is the campaign. 99/99 grid entries parse with a placeholder test objective (not approved). 24 objective/score unit checks. Tutorial still awaits scoring timing and opponent pairing. Keep pilot labels and gate 2b. Five epoch 19 tuning updates verified since restart.
- 23:07 · 32 staged regression scripts completed (regression534); Chance rechecked separately 44/48 per orientation. Four holds explained in chance255; no exemptions. 6 ledger rows after epoch 19 restart (12,000 games). Trial data still off. No live release or inferred approvals. Pilot labels retained. Upgrades have rule/line links; printed pages incomplete. Tutorial questions outstanding.
- A4: m14-gauntlet 30041 → 40002 (three transport ships escaping, distinct from XR capacity); wr-spreading-war-raid-1-convoy 50016 → 40003 (cargo exit double VP). Only these two codes changed, via ANCHOR. All candidate scenarios still unapproved.
- Cadia (XR14:331–333) exact rosters 1010 vs 810 tested in both orientations. Custom ratio check retained. Seven epoch 19 steps recorded; no saved training positions. Review gate remains.
- Epoch 20: Chance and tournament Convoy battlezones; 21: flagship stem 10cm XR14:313. Epoch 19 finished eight updates; continued from 459 without snapshots. No approval or data gate assumed.
- 16 Dec · verified 32 suites in regression534 + zone537 fixed536 cadia540 siege214/215/216 roles251 base295. Cadia simulated full battles with both orientations and printed rosters. Docks siege216 found zero attacking wins; not success evidence. Epoch 21: 35 updates recorded at first check, converge needs 51 rows. No snapshots. No independent signoff.
- 16 Dec · F7 in blueprint notebook. B1 now 139 rows in SHIP_AUDIT, 61 single printed locators, 76 ranges or multiple, 2 line only. Corrected audit classification of Ether Cannon, Lightning Arc, Particle Whip, Hives and Warp Cannons; 13 aggregate discrepancies and 31 unmatched names remain, not necessarily errors. Turn dial/log now use configured cap. XR07:138 Convoy result unresolved on 8–13 HP, no invented outcome.
- 16 Dec · A0 review-only: placement543 tests both facing and exclusion, delayed reinforcements and explicit ties; 24 objective tests and 99 grid parses still pass. No queued scenario activated. multi543: 216 planet balances and 628 simulated placements verified across both seats and ordinary/campaign rolls; does not include a saved garrison. Final Mercury reprint verified against title, front unchanged. 40 current epoch updates, convergence not yet testable. Pilot labels retained.
- 16 Dec · 33 scenario IDs verified, Gauntlet last; 30 distinct wins trigger each staged request, both seats completed, 16 deployments and 120 capacity results. Reran I1/I2/I3, F2/F3, H1/H2 and H3 scripts. Not a Claude sweep or a live receipt. Archived team label v2 sample: 125 records per worker × 4 from sharpRoles1001, 6932 positions, 3631 where pilots differ, zero encoded-label mismatches. Older sharpSnap961 lacks fleet fields; excluded. No new data captured.
- 16 Dec · score273 fixed for all 30-of-33 subsets × 2 difficulties: 10912 passed. Appended Gauntlet to learned/features.mjs so it no longer maps to Iyanden. 31/31 bench IDs in order. Synthetic shape check only (24 positions, fresh L0 and L2 CPU, worst differences 3.66e-10 and 6.47e-10). Neither a trained net nor adoption evidence. No change to game rules or running tuner.
- 16 Dec · C, after f38cc6b: fixed BUILD=1 startup by separating play defaults from bench preferences. 51 updates complete in sharp538 (fixed limit protocol). Warm start sharp548 at 510, 3790 carried and 1264 defaults; five limits + builder enabled, no snapshots. Old convergence:
    {"steps":"459-509","path":0.0288,"net":0.0048,"dir":0.17,"moving":0.004,"signal":0.04}
    groups: 135 · not settled: common, scenario iyanden:a, scenario iyanden:d, scenario clash:a, scenario clash:d, scenario fleet:a, scenario fleet:d, scenario engage:a, scenario engage:d, scenario raid:a, scenario raid:d, scenario daemon131:a, scenario daemon131:d, scenario blockade:a, scenario blockade:d, scenario chance:a, scenario chance:d, scenario assault:a, scenario assault:d, scenario parol132:a, scenario parol132:d, scenario bait:a, scenario bait:d, scenario navigate:a, scenario navigate:d, scenario domination:a, scenario domination:d, scenario storm:a, scenario storm:d, scenario convoy:a …
    still moving most: move#F40:d 3.5%, boom#F50:d 3.0%, wear#F90:d 2.8%, edge#F40:d 2.7%, run#F90:a 2.6%, dfire#F90:a 2.6%, cap#S101:a 2.6%, board#F50:a 2.5%
    NOT SETTLED: keep tuning
- 16 Dec · garrison546 passes 18 paired worlds with 26 distinct spires and serialized loss checks. 22 priority and related regression scripts passed after f38cc6b. Not independent signoff. No release.
- 16 Dec · B1: 139/139 printed page or section references; individual ranges still need narrowing. Stock549: 13 raw discrepancies + 31 unmatched aliases passed priced configuration signatures. A0 contacts, decoys, planet wells and belts tested (env550); review only. 99 grids, 45 flags, no newly approved candidates.
- 16 Dec · sharp551 keeps Clash at its own budget, not the random seed limit. 20 Normal vs Normal control games, Gothic/Incursion Cruiser Clash, 50% ±26.3, VP +1.1 ±4.9. No evidence of a strength improvement. sharp548 initial trial weights carried; keep diagnostics separate. No SNAP.
- 16 Dec · A0 invalid552: reject unsupported special rules, duplicate entry IDs, absent alert dice, malformed objectives. Dead ships cannot score an exit. Tests pass with parts531, placement543, env550, oracle544 and verify532. Blueprint only. sharp551 started from step 515 using final five trial updates, not fresh data. No collection.
- 16 Dec · H4 ready for Claude review, epoch 22. Enabled all four in XR_LIMITS. 80 default builds at 500/750/1000/1500/2000, both orientations; tested platform victory counts, allied cap, Chance uses admissible fallback presets where standard would exceed cap. Normal vs Normal 20 paired-control games (10 pairs) across four-scenario pool scored 50% VP delta 0. Not exhaustive balance, not a live budget picker. Fresh Sharp warm-start from sharp551 into sharp554 without snapshots. 32 staged regression scripts rerun. Need independent review and sweep.
- 16 Dec · C epoch 22 first try aborted before first update on unequal cruiser counts, Crusade vs Banisher Grey Knights. Paired fleet validation added to Sharp bench, preserving Tyranid exclusion. 10 pairs with both orientations of those factions, Normal vs Normal 50%, zero VP margin. Retrying step 519, no SNAP. Previous convergence before BUILD not transferable. Await review.
- 16 Dec · H4 accepted with bdac5c4 top-up. 350 valid combinations rechecked, 314 gained; 80 defaults and Cadia checks passed. Epoch 22 ended after two updates; warm start epoch 23 sharp557. No SNAP or adoption. Docks report 2560 checks passed. No live release.
- 16 Dec · C Chance control after bdac5c4: 40 Normal vs Normal games, Gothic/Incursion in both orientations, 10 pairs per orientation, five sampled budget options, 50.0% ±0.0, VP margin 0.0 ±0.0. Not evidence for Sharp.
- 16 Dec · after fd72589 · J1/J2 player roster checks ready for independent review. XR14:848 and :488, detachment558 and check558. Menu test Armageddon + four fields, one battleship with three supporting ships, single unsupported Emperor rejected, Green Tide 3–10 and Gothic 2–6 tested. Simulated phone Armageddon Tyrant deployed and three Cobras reached Gauntlet review. AI presets unchanged. No campaign reward or human play claim.
- C / 2b · epoch 23 superseded with five rows (51 needed). Sharp558 epoch 25 FROM step 526 carrying 5054 weights, after Claude's sweep. SNAP active. First 125 games per worker: 500, all 31 scenarios, 6295 pilot encodings (3244 with differing pilots) matched. No convergence claim. D independent 5-setting run started. 40 Normal Chance controls on 4 matchup pairs 50%, zero margin, not evidence of strength. Top557 352 legal, 316 gained ships. Chance255 corrected expected Kabal rejection (520 over 1000).
- A0 · trial559: 24 setup/turn/reserve/result rehearsals, not playing a new scenario. Geo559 all 18 illustrated rings inside frame, 211 unique codes. 99 grid source texts found, 45 distance flags. No approvals or publication.
- 16 Dec · E preflight, epoch 25. Convoy family holdout (convoy/hidden/gauntlet): 500 games exported, 1952 positions, 116 held out. The 64-row hard cut lost active ships in 46 of 6295 original positions. Made 64 a soft budget for ships; labels and live counts tested across all 6295, fresh L0/L2 WASM parity on 24 largest training examples through 74 rows, differences below 7e-8. 213 of 1952 selected positions still truncate non-ship rows. Not a trained network. Defector test now separates hired Demiurg from defecting Navy; 392 thresholds passed.
- A3 · #86 example diameter 30cm (XR00 large 26–50), 10 from rim and 30 gravity, clipped to table frame. Corrected an older medium-size example. Existing 152 uses illustrated centre +25/+30 (origin unconfirmed). 91/118/127/150 have no false 25cm ring. No activation.

- A4 · 16 Dec source scoring check [('tv-star-fort-assault', '10057', '50002'), ('tv-bbgm-escalating-engagement', '70201', '10202')]. Standard VP with reinforcing fleets; 200/100 VP per destroyed/crippled enemy fort quadrant. Review only. No addition.
- Epoch 26 after fd72589: ordinary defence purchases retained G.ter0.zone but spire eligibility only consulted G.apZone. Fixed per XR08:187/09:290. Zone563 36 checks across 6 zones × 3 lists × manual/AI, garrison546 and multi543 passed. Warm start sharp563 from sharp558, epoch 25 snapshots excluded. Separate search remains the epoch 25 study. Please verify spire fix independently before adoption.

- 16 Dec A4 BBGM [('tv-bbgm-chance-encounter', '10005', '90002'), ('tv-bbgm-raiders', '50031', '40004')]: subplots completed and real transport capacity destroyed, not ordinary Chance or fixed targets. Existing game IDs unchanged. No approvals.
- 16 Dec 06:50 UTC · C/E epoch 26 two ledger updates, not yet eligible for convergence. 902 collected games / 10,875 positions including 5,480 mixed pilots verified pre-export. Separate 959-record export sample: 19 no positions, 3,707 positions checked, 378 whole-family convoy holdouts, no seed crossed splits. 397 truncated non-ship rows or groups (positions affected); no adoption. Added gate for 20k nonempty games and separate frozen holdout scoring. Epoch 26 independent recheck requested as before.
- D epoch 25 search 8,4,3,0.5: search vs sharp: 200 games, score 67.0% ±5.4, VP margin 134.6 ±31.6 (paired 95% normal intervals). First of five settings. Not an epoch 26 tuning comparison.
- A0/A3 16 Dec · draft-only records #185, #187, #193. through565: 640 six-transport escape states, 128 blockade exit bonuses, 65703 cm grid tests. decoy566: 85184 casualty masks including threshold and fallback; printed visible 7 / real 4. Each draft blocked by named remaining hooks; no approvals. 44/99 maps flagged after recheck. No release.

- 16 Dec A4 review-only moves from family565, rule citations there; active IDs unchanged: inv-conquest 10033→90003, wr-solblade-ahbtospars-folly 10037→60002, wr-solblade-master-node 10041→60003, dd-barrage 10045→60004, wr-cat-and-mouse 10049→80002, wr-down-the-slot 10065→40005, wr-diversions 10081→90004, ws-torpedo-run 10089→30002, dd-ch2-abandon 10106→90102, dd-silent-strike 10116→50102, nem-gunnery-practice 10121→80102, wr-who-goes-there 10126→70102, wr-haven 10156→50103, dd-ch1-m2 10161→30102, dd-ch1-m9 10166→90103, m01-corribra-4 10176→70103, star-6-unravelling 10181→90104, nem-kravertus 10186→90106, m13-murder 10221→50202, m05-cadian-line 10226→30202, dd-ch1-m10 10271→90201, wr-the-corpse 10406→90402, fo34-fate-of-the-abhorrence 10411→90403, dd-ch1-m3 10521→90502, wr-commerce-raiders 50206→40202, wr-fleet-engagement-variant 80011→10002, tp-b3-unexpected-encounter 90109→10102, tp-c2-brace-for-impact 90137→10103. No approvals.
- 16 Dec B1 · 139 upgrade citations: 61 exact single pages, three exact multiples, 75 still with ranges, including ten corrected Ork citations in the 139. See pages565. Campaign: 24 staged restarts, 33 Other grants, 12 simulated acknowledgements, not server receipts. Occupied567 covered all 24 lists; invasion567 finished both forts both seats.
- 16 Dec C/E · DO NOT USE sharp563 data or updates. 18/53 Iyanden records among 1195 games had 0-point opposing fleets. Forced scenario fallback bypassed validation and produced empty Incursion instead of Eldar on 1500/2000. Fixed bench only, unchanged game/epoch. 8 Normal mirror battles each at 500,750,1000,1500,2000: 50%, margin zero, Craftworld present. Added pre/post guards and export rejection. Restart sharp572 from sharp558 step 528 before both faulty updates; keep earlier epoch 25 study separate. Please recheck multi-size forced rosters independently. No evaluation/adoption.
- Dec 16 – 573–575. Discard sharp572 too: broad bench muster preflight found 58 invalid seats excluding the explicit Pelucidar Ork special. Fallback now revalidates BOTH fleets, builds same faction first where possible and respects Order vs Chaos in study Daemon Blockade. All 7,440 sampled seat checks passed on the fixed bench. Nine old Iyanden seed pairs replayed with Normal twice, no missing defenders; two attacking Wolf-Pack draws use Expedition (same faction). Rescue, Escalation, Daemon Blockade each 20 Normal mirror controls at 50%, mean margin zero. No claim about competitive strength. Record draw vs actual deployment, caps and pre-deployment muster for data quality; group by fixture even if both seats sampled. Historical epochs excluded.
- A0/3/4 B1: 28 anchor moves verified against cited spans, 233 unique codes. Checked five previously unverified anchors in XR14; Chance is a flagship/exit objective, flag for classification review before changing training weights. Three additional BBGM review-only records, four setup diagrams (46/53), #189 corrected defender letter. Eight blocked drafts, not approved. Upgrade index regenerated to identical bytes, 75 original page ranges remain. See audit/atlas576.md.
- 16 Dec · XR15:45–49 campaign flag576. 511 subsets checked, 33 legal below 990, maximum 570 as printed. Genuine error: another ship received the commander's rerolls after the flagship was omitted. Corrected attendance, 24 lists reordered / absent / replacement-choice checks and all 24 staged restarts, 33 Other probes. New RULES_EPOCH 27, C from pre-fault step 528 only. No public release. D remains separate (fixed epoch 25). No claim of convergence or trained model.
- 16 Dec 07:09 · Sharp576 from 528 epoch 27, 7440-seat preflight repeated. 25 recordings, 16 scenarios, all 271 pilot encodings verified, including 146 mixed and 40 Iyanden. 32 regression scripts and 16 more staged runs pass. New draft #192 adds 216 assault probes and two diagrams; 9 BBGM drafts blocked. 16 parent groups retained (checklist451), unresolved questions and dependencies in approval577. No new release or scenario approval.
- 16 Dec 07:20 C/E · 267 epoch-27 records, 251 fixture keys, 31 scenarios, 3187 positions. Both pilot labels verified independently against the mixed-opponent schedule including 139 reversed seats. 134 vs Normal, 133 vs frozen Sharp (both Sharp policies share the Sharp label). Future reinforcement totals corrected in feature version 3, re-export required; 1050 positions passed the split check including 108 convoy-family holdouts. Synthetic inserted checkpoint control excluded with all four splits byte identical. WASM and JS on fresh networks agreed within 6.34e-8 for 24 positions. Not a fit or strength result. 20k nonempty gate retained plus independent seat check; zero public changes. Current ordering in audit/order581.md.

- 16 Dec · C/D/E after e0dc29b, 62841f4, 841c518: Sharp576 recorded one complete update → 529. 80 matched Normal controls, score 50%, 0 VP; std/bag/init/adj = 40/12/10/18 games. Mode and next pilot slots checked. Fresh L0/L2 parity passed on 24 positions for each v5 split. QA-only 347 records (267 earlier standard plus 80 controls), 1364 exported positions checked twice including deployed list/faction, both pilots, all axes and family/sub-family. 140 family or 38 initiative positions withheld in separate exports; 184 truncated non-ship positions. Re-export raw for both experiments; no training on this sample. D epoch 25 search 8,4,3,1: search vs sharp: 200 games, score 69.0% ±5.4, VP margin 114.1 ±32.1. Setting three in progress. Not a significant claim or a comparison against the new run.
- A0 review: audit/bbgm583.md restrictions and contact timing probes pass; both candidate missions remain disabled. B2 lessons 01–10 and three Starter battles accessible via LEARN, restricted to practice, not the scenario pool. Practice all 5 battle endpoints run 5 times under automation. Manual touch checks include gates, arcs, batteries, lances, brace and both carrier fleets' deployment. Recheck as reviewer. Persistent roll log covers the dice tray and selected additional checks, not every internal random draw. No release.
- 16 Dec · follow-up C/E. Exclude unfinished pre-list batch sharp582. New sharp591 four-mode study (epoch 27) passed 7,440 seat checks, warm-start step 529, 5,054 retained weights, 1,540 new defaults. First two-game sample too small to cover both sides and opponent types; four-game sample passed all 19 pilot and causal position checks (14 mixed, Bag and Initiative only). No convergence test due yet. D remains on setting three, separate epoch 25.
- B1 · reran source check: 62 exact single pages + 3 exact sets, 74 remaining ranges. Gun-cutters, Imperium 108; both Marine lists on 148/149. Verified against transcriptions, not physical pages. A0 BBGM 1,086 placement, 187,500 transport and 24 rehearsal probes repeated; rules fragments only, no approval.
- 16 Dec · 11 current games, 124 checks across all four modes (39 mixed pilots), no mismatch. This sample includes the earlier four. C/D still running, no complete new window. Secondary584 rerun: all 8 Daemon Blockade setups admitted ships inside 60 cm. Printed 60 vs compact 40 pending, separate from standalone faction policy. Preserve Hidden Convoy hand and entry questions including capacity-10 holds. No scenario enabled or changed.

- 16 Dec (Claude): salvo and attack-craft counts corrected. The sharp AI's `salv`/`esalv` fleet total now counts per torpedo-armed ship (2 for a ship of torpedo strength 7+, which may split its salvo), not once per squadron: combining salvos is optional in XR and a single fighter removes a whole salvo. `bays` counts one per craft. The learned evaluation's wave rows now carry the craft kinds in each wave (fighters, bombers, assault boats, torpedo bombers, other), since a fighter removes a whole torpedo salvo but only one bomber. Feature version 8: re-export any training files.
- 16 Dec C/E after 90127c0. Exclude sharp591 (no completed update, no recorded mine/trait fields). 266 raw games; 265 nonempty, 2,413 pilot/position checks all 31 scenarios. These make 0 usable v8 games: test export skipped 265, one empty. On these recordings 51,920 ship rows preserved battery and lance totals including 33,937 overlapping-arc weapon appearances, not distinct mounts. All 15 synthetic arc masks tested. Mixed craft counts and mines checked from both sides, squadron/7+ split salvo totals passed. Restore from step 529 on new recorder following preflight, no old snapshots. D unchanged.
- C/E 16 Dec · Sharp598 restarted from 529 (5,054 carried + 1,700 defaults), 7,440 preflight seats valid. Controls rerun after v7/v8 mismatch. 80 mirrored Normal games 38/8/18/16 std/bag/init/adj: 50%, 0 VP. 686 positions, 12,042 ship rows, 7,748 overlapping weapon appearances. V9 retains all active ordnance: 404/404 mine appearances vs 396/404 before. Separate convoy and Initiative splits checked 308 positions each, 30/66 held out respectively; 30 positions still drop non-active rows (blast or terrain). Fresh L0/L2 forward parity on 24 positions each within 6.82e-8. Not a fit. No battle rule change. Keep controls out of 20k. No release.

- 16 Dec (Claude): ordnance labelled by launcher and rules (feature version 10). Each salvo, wave and mine snapshot now names the ship(s) that launched it, each craft's resilient save from the game's own `craftSaves` (new in flights.js; interceptLoss uses it, so the data and the dice can't drift), saves already spent, its true flags and its kind. The learned evaluation's ordnance rows carry the launchers' factions, their launching weapons' special rules, the 4+/3+ save counts, flags and salvo/mine kind. Recordings without these fields are skipped on export. Re-export; older ordnance snapshots are not usable.
- 16 Dec (Claude) review of Savi's work since fd72589: J1/J2 detachment menus (check558, detachment558) match XR14 Pelucidar and Gauntlet forces: accepted. Campaign flagship rules (flag576) match XR15:47-49 (absent flagship: no commander re-rolls; destroyed: choose a new flagship after the game): accepted. Tutorial lessons 1-13 checked against XR core (gunnery columns, range shifts, blast markers, lances 4+, torpedoes vs armour ignoring shields, Ld on 2D6, brace 4+ and half guns, VP 100/25/10%, Reload Ordnance for bays): accepted. Opening-points fix (no future arrivals) and the Gauntlet SCENARIOS fix: accepted.
- 16 Dec (Claude) ruling on Daemon Blockade / Blockade Run deployment: SUPERSEDED. thepangaean wants tabletop authenticity, so the table is now 180 x 120 and Blockade uses XR's 60cm. See the 16 Dec table entry below.
- 16 Dec (Claude): your open questions are settled in `audit/claude-rulings.md`: eight general rulings (R1 table scale 2/3 for table geometry only, R2 text vs diagram, R3 measuring to groups, R4 missing result bands, R5 missing values, R6 order of events, R7 player names, R8 block placement) and a ruling for each of the 13 extraction questions and the 16 Dec BBGM notes. Apply them as each family is built; tag each use "Claude ruling R-n". Q10 Macragge stays blocked until its profiles are transcribed. Anything R1-R8 doesn't settle: list it in that family's commit for Claude.
- 16 Dec · compact604 review adapter, not activation. Claude ruling R-1 tags on #185,187,188,193,195. Geometry scaled but not contact radii/spacing. #185 BBGM bonus 50/25 retained, #187 entry 30–50, #193 margin 20, #188 equal budget helper, #195 keeps quarter award after destruction. Existing XR 40 cm retained per ruling. 219 older games, 2,022 pilot checks; isolate older data (206 now skipped, one empty). No promotion.
- 16 Dec · Sharp598 final archived sample: 264 records, one empty. 2,460 pilot checks in 31 missions passed; 892 mine appearances retained. Not for fitting. Sharp603 restarted at 529 after 7440/7440 valid seats, 80 mirrored games 50%, 0 VP margin. 308 split checks passed (66 Initiative holdout). V10 controls: 101388 feature checks; 954 launcher-linked appearances, 404 mines and 70 waves without launcher IDs (investigate before treating as complete; do not assign a fictional source). Search independent. No adoption.

- 16 Dec (Claude) · FULL-SIZE TABLE, RULES_EPOCH 28, learned VERSION 11. The table is now XR's standard 180 x 120 cm (HW 9, HD 6). Every scenario's set-up uses XR's printed distances (Blockade 60cm, Line Breaker 60/15/30, Alien Intervention 30/20, Macharia 20/5/10, Pelucidar 30/20, Bait 60, Navigate the Storm printed rift sizes with 10cm gaps); random terrain rolls per 60cm square (six squares); large planets up to 50cm. Camera: tilt added (Insert/Backslash keys, right-drag up/down, two fingers dragged together) beside the existing pan, zoom and rotate. Old saved games and exports are void (epoch 28, features v11): delete them, re-export, and restart tuning from the current weights.
  Savi tasks from this: (T1) retire scenarios/compact604.mjs and the "Claude ruling R-1" compact projections: booklet drafts now go in at printed size (claude-rulings.md R1 revised); (T2) check academy586.js lesson positions and any text that quotes table sizes still read right on the larger table; (T3) dropped 16 Dec. Details: audit/table180.md.
- T1 · 16 Dec · printed608 replaces compact604. T2 · Academy reframed, Raiders corrected. T3 · already viewed at withdrawal. Low Orbit cleared and tapped. B2 · lessons 1–13 accepted by Claude. F2–3,H1–3,I1–3,J1–2 accepted including detachment fixes. No release.
- A1/A2 · draft 50116 and 90016, ring rolls and artefact helpers. Confirm edge pickup, defence caps beyond listed examples. Not playable. BBGM 11 family tags separate from training.
- A1/2 · 617 Tournament originals 197–201 drafted only; organiser inputs and unresolved details in records.
- A1/2 · 619–620 Source folios and family tags for all queued sheets. Manual clauses remain distinct from automated battles. No approvals.
- A1 · 621–622 Distant Darkness and campaign battle outcomes added to rehearsal. Campaign linkage still open.
- A4 · 623 privateer-s1-wolf-packs 40007, privateer-s2-tau-space-tau-trade 40008, m19-evacuation-sylkell 60005, nem-longest-travel 30003, m16-bairsten-prime 60502, m16-laurentix 60202, m16-belis-corona-battle 60503, dd-ch1-m4 40102, dd-ch1-m6 30502, wr-solblade-do-not-falter 60203, star-1-dark-crescent 30103, star-7-prophecy 30104.
- A0 · 625 Shared manual rehearsal for source sheets, not automatic battles. Pilot labels and five-setting comparison retained for final checks, per creator.
- A1 · 626–627 Review deck and per-side special VP. Remaining manual rulings, unmapped diagrams, campaign links and full automated battles not done. Final checks deferred.
- A1 · 628–629 Source plate links, Corribra transitions, Belis Corona appeals and betrayal. No substitution for absent printed profiles.
- A · 630–632 Elaysion links, Antioc renown, patrol rolls, additional map layouts and action-driven outcomes. Review only. No final checks until remaining automation done.
- A · 633–637 Booklet render, linked records, isolated AI rehearsal using actual fleet combat. Requires explicit setup and adjudication where source clauses lack automation. Not SCENS.
- A · 638–640 Review scenario adapters, Starblade injury carry-over and drift. Pending original inputs and automatic hooks are not cleared by a map or a parent-game result.
- A · 641–642 Original booklet scoring and reserve links; source-only records remain manual where unsupported. No live or training additions.
- A · 643–644 BBGM exit results and reconnaissance reporting, ordered replay dispatcher. Automatic coverage partial; unresolved sheets still require decisions.
- A · 647 Port Maw mining, Execution Hour, Reunion and special score tables. Atlas includes 118 SVG plates.
- 648 · Linked review runs pass resolved actions and fleet state between legs. Manual continuations stop at missing source decisions.
- A · 649–650 Annual overlays, defence and cargo clauses. Missing rules still require source decisions.
- 651–653 · Campaign sequences, Webway Gate and Master Node. No guessed setup used as a rule.
- 654–656 · Deployment maps and muster/entry helpers. Review only; no automatic conversion of smaller tables.
- 657–658 · Printed deployment studies and timed arrivals. Schematics stay distinct from legal play areas.
- A · 645–646 Kotol, item ownership and additional VP clauses. Review batch ends here; still manual where marked, not 211 autonomous games.
- 659–660 · Source/role picker, campaign adapters and 203 atlas drawings. Not live. Fan battle automation partial; printed profiles and missing outcomes not guessed.
- 659–663 · Campaign and parent adapters, 203 map drawings including alternatives, custom board dimensions and linked scenario selector filters. Only 31 original battles in selector. Unresolved original clauses require manual intervention, not cleared for release.
- 664 · Refresh stale title boxes when the HUD rebuilds.
- 665–668 · Campaign handoff, facts and objective/condition filters. Drafts separate from original selector.
- A · 669–670 Automatic observation adapter, edge choices and alternative boards. Manual review required for source gaps, forces, table choices and unaudited mechanics. No release.
- 671–672 · Linked source overlays and campaign-sector claims. Parent references only where no independent battle is printed.
- 673 · Parent plates and review dispatch. Remaining decisions: manual clauses, non-rectangular starts and missing printed outcomes. Not certified or playable additions.

- 16 Dec (Claude) · VERY HARD difficulty (was EXPERT): press HARD a second time. HARD's tuned mind plus the move search on each squadron (about 0.75 s per squadron on this machine, up to 1.7 s; the page keeps drawing between rollouts). Not in Destroy the Docks or Hidden Contacts. Bench: HARD's weights beat Normal 55.4% / +101 VP over 240 games on the new table (default sharp weights: 51.7% / +55). Played live once to turn 2 with no errors. No task for you.
- 674–676 · Review only: irregular stem placement, diagonal rehearsal by explicit choice, branching Gork’s Pay and Pirates campaign controls. Inferred Mission III requires confirmation. No added playable missions.
- 677 · Corrected Rath survival side, Tau entry marker, actual exit tracking and Corribra parent results. Keep draft-only until the creator overrides the no-guessed-scenarios instruction.
- 678–679 · Owner approved build tests. 211 entries in picker, partial automation; scenario-specific objectives, roster restrictions, campaign logic and source matching remain incomplete. No fan training or publication.
- A0 · 680 Build-only scoring: fleet margins, carriers, flagship, exits and survival. Role proxies, missing forces and special rules remain.
- A0 · 681 AI edge routes for eight test scenarios.
- 682 · Keep fan muster separate from campaign enlistment and service records.
- A0 · 683 Nine test convoy setups, cargo outcomes and AI routing. Conventional ships, illustrative entry zones, no hidden contacts.
- 684 · Mark convoy exits with a delivered transport counter.
- 685 · 187/40 hidden roster contacts, rolled short edge, voluntary and forced reveals, Wolf Pack bonus re-rolls. Standard turns. 30 corrected raider zones. Random hands, delayed entry, exact rosters still open.
- 687 · BBGM Convoy: D3+3 rolls, stock fallback, ordnance markers, reserves and warp loss. Fleet-list payload checks open.
- 688 · Hide raider dice and roster during concealed deployment.
- 689 · BBGM contacts: stock list ordnance, reserve detection and reveal messages. Optional refits open.
- 690 · Wolf Packs: escort restrictions, sealed cargoes, second turn entry, cargo-only victory. Optional transports and Privateer damage remain.

- 691 · Privateer escort endurance + Wolf Packs optional XR test fits. Armada prices unverified.

- 692 · Privateer II escort test defaults, defender-first placement, long-edge contacts, right exit, last defender ends.

- 693 · Privateer lone escort penalty, free commander selection.

- 694 · Done: Tau Space Tau defaults and selectable sun edge. Mirrored entry, ambush, AI goal and exit.

- 696 · Privateer damage control forecast; separate bonus pool; spent re-rolls no longer marked lost.

- 697 · Gauntlet fixed board fleets, terrain, turn-one entry. Heavy swaps and Running Battles open.

- 698 · Gauntlet running board and turn-ten scoring. Heavy swaps pending.

- 699 · Done in build: Gauntlet heavy swaps, both modes. Warp Storm profile unverified.

- 700 · Warp Rift Raid I · preset fleets, delayed corner entry, cargo VP. Substitutions open.

- 701 · Done: Raid I Ork escort substitutions. Printed counts, Brutes excluded.

- 702 · To find the Light · preset forces, centre headings, edge ambush, relief cruiser and two escapes.

- 703 · Light and Darkness preset, Murinsk, 45 cm order and hostage finish. Terrain and Phase II profile pending.

- 704 · 703 terrain done · six Outer Reaches sectors. Phase II remains stock until profile found.

16 Dec · 705 Stolen Goods p21 build test. Fixed 180×120 clear inner biosphere, XR proxies (Galleon + turret, Swords, Cutter, Brig, armed freighters), city 130. Secret uniform draw. First valid Castellan boarding searches before fight. Lost goods draw; top escape wins immediately. Printed profiles and map omissions unresolved.

- 706 · Stolen Goods: Castellan pursuit and target selection done. Contact declaration and correct search passed in isolation. Retain full game follow-up.

- 707 · Stolen Goods boarding follow-up done: desktop battle saw two declarations on Cargo 1. First 16 paired AI seeds searched six holds in four battles on either version, no recovered goods. No improvement claimed.

- 708 · Coordinated boarding assignments implemented. Rejected experimental braking, screening and shielded sprint variants. No new fleet or scenario advantages.

- 709 · Lost Tale shuttle pursuit, belt and jinx wired for build testing.
- 710–711 · Creator ordnance targeting ruling and Merchant pursuit. See audit/savi-guesses.md.
- 712 · Sharp608 ten updates retained; pilot label checks passed. Fixed cap for Gothic controls only; varied training still samples sizes.
- C · Five-setting offline search sweep complete (16 Dec; 200 games each vs Sharp). Score / VP: 8,4,3,0.5 67% ±5.4 / +134.6; 8,4,3,1 69% ±5.4 / +114.1; 8,4,3,2 59.5% ±5.3 / +58.9; 8,8,3,1 67% ±6.1 / +140.5; 12,4,3,1 65% ±5.5 / +117.4. Best observed score not a clear winner; highest VP costs twice the rollouts. Older run, not current full-table validation. No live changes.
- 713 · Garit’s Escape build rules and pursuit. Very Hard uses 8,4,3,1 for the build.
- 714 · Mission Nine boarding and overload test rules.
- 715 · Awakening and Mission Seven: fixed Tau and Necron encounters.
- 716 · When it all Comes Back: parallel courses, preset damage and ordnance, survival objective.
- 717 · Spirit Within, Spirit Without: station, asteroid quarters, leadership and victory.
- 718 · Fixed hidden side controls in the three 1-series fixed fleet battles; named five role pairs, marked heading anchors and kept departure feedback.
- 719 · Spirit Within: manual Ork pair placement before heading, range and clearance checked.
- 720 · Into the Claw · build-only waystation battle and graded evacuation draws. RESOLVED by Claude: 9/18 even draw, count all non-destroyed Tyranids. Briefing updated.
- 721 · Mission Six · test dockyard pursuit. Interpretations under 721 in review notes.

- 722 · Mission Six manual formation, leadership priority and swarm bracing built. 60 same-seed automated games before → after: all five escaped 0 → 1, four escaped 2 → 6. Still very hard. No approval.

- 723 · Mission Six spread experiment finished. Circle-front z spacing 4.8 / 6.7 / 7.9 / 8.8 / 9.6 cm, 80 automated seeds each: 4/0/1/1/1 escapes of all five. Fresh 160 seeds each: existing wedge 4 wins, tight front 4.8 cm 2 wins, 3.6 cm 1 win. No convincing improvement; keep wedge. No balance approval.

- 723 · Mission Six order trial on the 160 comparison seeds: rear first 7/160 vs leadership first 4/160, 88 vs 79 zero escapes. Tactical preference for saving all five, not proof of improvement.

- 724 · Supply and Demand build-only setup, command penalty, medical boarding and escape. Source review pending.
725 · Mission Eight fixed fleets and formation matrix in build; proxies pending review.
726 · Fixed-fleet and series tags, contextual counts and scenario-code search.
727 · Voidis Fleet Engagement formation choice, division zones and terrain phase in build. Shading open.
728 · WR32 deployment and initiative partial; stealth, craft, heading and spacing remain.
729 · Named fixed fleets at muster; WR32 player picket heading after placement.
731 · No Way Out build-room setup and packet objective; concealment review remains.
732 · WR32 picket strike craft deployment added; stealth, role order and batch review remain.
733 · WR32 roles before plans, stealth contacts and sensor checks. Supersedes #728 implementation; Claude verification remains.
734 · WR32 surprise now suppresses holo saves/shifts, boarding turret bonus, massed turret contributions, and station battery fire. Sensor edge cases remain for review.
735 · WR32 Guard Down spacing shared by human and automated placement.
736 · WR32 convoy connected chain check and placement feedback.
737 · WR32 briefing and verdict show strict 10% margin, current 1000pt setup. Existing scoring retained.
738 · WR32 scans use eligible local/shared/wing/fleet pool. Surprise restricted to local pool; crew pass and retry available, no stacking.
739 · WR32 optional decoy count instead of mandatory maximum. Forced reveal now announces mimic auto-pass.
740 · WR32 replaces final-only wings with choice on any own deployment. AI still takes last. Off-table carriers use normal capacity for this window only.
741 · WR32 choose any remaining numbered ship, squadron or decoy per placement. Numbers stay bound to the private roster.
742 · WR32 escort reveal formation choice added. Compact remains default for automated fleets.
743 · WR32 crowded contact placement and retry; blocked timing provisional.
744 · B2 Supply Run and A1 Manna: full-game-turn gravity bonus, A1 deployment distance. Tournament secondaries, setup rolls, 1500 option and clock still open.
745 · A1 high attack total chooses edge, low places first; B2 high total chooses order. Existing separate first turn choice retained.
746 · Built six HARD objective hooks: B2/A1, No Way Out, Mission Nine, Supply and Demand, Stolen Goods. Other backfill and tournament rules still open.
747 · Built 1250/1500 points selector and separate 1500 rosters in both orbit missions.
748 · Manna alternate terrain built. Count and piece rules provisional.
749 · Supply Run two-hour active clock and full-turn cutoff built.
750 · Six secondary objectives built for orbit missions, grades only. BP, rare cases and source review open.
751 · A1/B2 BP, clear-table and jump bonuses built. Pack fleet restrictions and clock options still open.
752 · Both sides require a cruiser or battleship in Manna and Supply Run. Profile equivalence review open.
753 · Manna clock choice built. Vault roll exists at muster; broader Discipline / Mechanicus interpretation still open.

## Z. Lowest priority: switchable rule sets (thepangaean, 16 Dec)

Do this last, after everything else on the list, the position editor included.

The game today plays thepangaean's **curated** rules (rule key `b:cur`): XR for most factions, corrected where
thepangaean's booklet (cpsdonnelly/BFG) fixes XR's mistakes, and MMS for the Eldar. Players disagree on which source is
best, so the game should later let a battle be set to another rule set:
- **Remastered ("official")**: Simon Saier's Remastered Rulebook v1.10 and Remastered Fleets WIP v0.36, the 2007 rules
  plus the 2010 Compendium/FAQ. Its own ship prices, fleet lists, faction special rules (e.g. Eldar movement and
  holofields, Ork fighta-bommas, Necron reactive hulls, Tyranid synaptic control) and core-rule differences.
- **Pure XR**, without the booklet's corrections.
- Later perhaps a per-faction choice (for example MMS or Remastered Eldar inside an otherwise XR game).

How, when the time comes:
1. Each rule set is a new `b:` value (`b:rem`, `b:xr`), with its own entry in learned/rules-epoch.mjs EPOCHS, so a fix
   to one set voids only that set's saved games. `rulesKeys` and RULE_AXES already take new values with no renumbering.
2. Keep each set's data apart (points, profiles, lists, special rules) and pick it from `G.ruleBase` at setup; never
   edit the curated values in place. A per-faction choice would be a further axis per faction, e.g. `e:mms`.
3. The menu gets a rule-set picker next to the turn-mode picker; the default stays `cur`.
4. Ask thepangaean for the two Remastered PDFs (or their text) when starting: they are not stored in the repos, since
   cpsdonnelly/test is public. Do not work from memory of these books.
5. Tuning and the learned evaluation pick the new set up through its `b:` key; it needs its own share of training games.
754 · Road to Hell A2 pack setup, central control, secondary grades and Hard objective built. See guesses; source review and batch checks open.
755 · A3 stratagems, reserves, secondary grades and pack scoring built for review. Diagonal map unresolved. Pilot labels and batch checks retained.
756 · Review 1 corrections and labels saved across five records. Creator Ly’tan ruling retained. Full jinx damage-source audit and Phase II still open.
757 · Claude amended review 1: corrected final marker columns and jinx source, Claw draw reason. Review 2 triage: #1 picket already gated on Picket + bays; #4 light702 already two Defenders and reserve Protector, turnStart rescue702 turn 2; #5 canLeave50 already bars Mission Six; #6 Scythes/Shrouds and shock present; #8 end731 counts linked edge escapes. Do not double-add. Still verify deployment/edge paths, wing and leadership, record labels; next #7/9–13 incl heavy transport cap, then #14–16 reconcile pack page 2 vs extracts before changing clocks or hull requirements. Review 2 remaining open items, pilot labels and end-of-batch checks retained.
758 · Review 2 #7 opposing Lar’shi per forces record; exact profile open. #9 entry, human Onslaught placement and Ork penalty present. #10 optional bonus built, convoy leadership present. Three records labelled. Keep incomplete objective ruling open. Next Gauntlet, Convoy 45, Privateer, pack reconciliation, pilot labels and batch checks per queue.

**CLAUDE — creator handoff 16 Dec 21:51 · Supply and Demand #724/#758.** I’m confused about Sheva’s bonus: “can increase” doesn’t tell me when the modifier qualifies. I added a choice before each roll, not established by the source. Please check the commander rule and fix supplies724/supplyNeed758, AI expectation and labels later per thepangaean. Leaving it to you, not treating my choice as approved.
759 · Gauntlet fixed start/exit mirror and boundary entry saved. Variable fleets, full movement and scoring review still open. Claude owns Sheva’s follow-up. Next Convoy 45, Privateer and pack per 757.
760 · Convoy 45 fallback already decreases; labels saved. Both Privateers restore movement after drift. Heavy hull limit and pack reconciliation, pilots and batch checks retained.
761 · Wolf Packs heavy cap and 60 minimum already enforced by manifest690; defender now sees slots and shortfall. Appendix II fees still open. Pack reconciliation, pilot labels and batch checks retained.
762 · Claude: review 2 #14–16 see audit/savi-guesses.md 762 for direct pack p.2 evidence missing in extracts. Retained time limits and fleet requirement, clarified source on A1–3 clock. Pilot labels, other open rulings and batch checks retained.
763 (Claude) · Sheva’s follow-up done: PDD fleet list gives Kor’vre Sheva’s +1 in a boarding action, so supplyNeed758 is 3+ whenever his ship makes the attempt, 4+ otherwise; the per-roll choice is gone. Record 70101 relabelled. RULES_EPOCH 30 also covers the 20mm craft contact change (503ec488).
763 · A3 reserve queue corrected. Blocked retry and diagonal diagram remain open; pilot labels and batch checks retained.
764 · A3 optional mirrored corner zones for review, not approval. Pilot labels and final checks retained.
765 · A3 special capital double payout corrected. Escort interpretation remains open; pilots and batch checks retained.
766 · A3 redemption duplicate settlement and wreck credit corrected. Simultaneous attribution review, pilot labels and batch checks retained.
767 · A3 salvage aligned with wipeout and clearance. Timed end review remains open, pilot labels and batch checks retained.
768 · Live tournament secondary reads Pending instead of Failed across A1–3 and B2. Final report unchanged. Pilot labels and batch checks retained.
769 · Road to Hell friendly:enemy qualifying unit counts in live Protect the Planet label. Scoring unchanged; one nearby escort representing a surviving half-strength squadron remains 754 provisional. Pilot labels and batch checks retained.
770 · A3 and B2 Pyrrhic Avoidance: show intact capital count and minimum alongside live grade, same eligibility as verdict. Pilot labels and end-of-batch checks retained.
771 · Manna Kingdom of the Blind: live enemy escort count and partial cutoff use existing less-than-half scoring. Pilot labels and batch checks retained.
772 · A4 build pass saved, checks deferred by creator to end of batch. Next A5 salvage and A6, keep pilots and earlier work queued. 772 · A4 PDF p7. Provisional pack clock without printed turn cap, standard rift size, random continuous direction, squadron stops together on first base reaching edge, common facing by 15° steps. No landing collision resolution yet. Break the Line uses opposite long edge, all non-BB capitals count as cruisers, escaping escorts count as removed for screen. Lost rift ship uses final loss. Review AI, collisions, AA and time expiry later.
773 · Creator 22:33: no piecemeal checks. Once at batch close use node audit/batch773.mjs for syntax, mirror, Sharp comparison, fan sweep, side rates and flagged Hard repeats. Script saved, NOT run. Extend this runner for subsequent regression cases, not separate checks. A5/A6 and pilot labels retained.
774 · A5 build pass: token placement, reveal, movement, boarding spoils, drops, AI and scoring. Review items in guesses. A6 next; pilot labels retained. Batch only.
775 · A6 gravity, marked edge, half cost and secondaries, provisional. B1 next. Keep pilot labels; consolidated batch only.
776 · B1 build pass: nomination, solo first placement, withdrawal, bonus, three secondaries. Review in guesses. B3 next; pilot labels retained; batch deferred.
777 · B3 build pass: detachment assignment, random sectors, reserves and objectives. B4 next; pilot labels retained. Checks at batch close.
778 · B4 build pass, neutral Warspheres, 200 VP and three secondaries. B5 next. Pilot labels retained, all play checks deferred to batch.
779 · B5 build pass. Capture, patrols, terrain, broadsides, pirate BP. B6 next; pilot labels retained. Checks deferred to batch, include neutral team, boarding release and platform damage.
779 review tracking · audit/savi-guesses.md is the master provisional ledger. B5 details 779.1–13 open. Log every provisional call with scenario, printed anchor, build choice, open question and later source/verdict; keep superseded entries. Carry older unresolved entries forward, no inferred approval. Consolidated checks only after work list.
780 · B6 built after batch snapshot; not covered. 779 provisional ledger retained. Batch requested now, restarted on corrected startup snapshot, syntax via Bun parser. Pilot labels retained.

781 · Exclude worker warmups from GAMEDUMP. Full consolidated restart includes B6; earlier partial runs superseded.

901 · First frozen balance report and separate replacements complete; 17 same-side flags. Corrected final898 passed including command, pricing, docks and pilot labels. Other snapshot pending.
902 · Hard approach hooks and practice fire line. Outstanding: mission/source review, flags, faction behaviour, search/learned, real-device/account delivery, editor validation, rulesets last. Pilot labels retained.
903 · Combined editor/fire preview, fleet costs, recovery and six objective smoke runs passed. Frozen initiative 75/160 predictions; no promotion. Boarding invocation corrected for next aggregate.
904 · Cat and Mouse deployment, map, initiative and pursuit draft; provisional list and pack limits. Editor reset and validation extended.
905 · XR family comparison done, ten variants differ from their base. Combined904 passed; Cat and Mouse stays flagged. See record903 for test limits.
906 · Corrected Rose crosswalk; remaining nine chassis differences consistent with XR templates/refits. Profile check complete within comparable fields; purchase rulings and behaviour remain distinct.
907 · Separate paired search and matched control study launched. Old pilot labels kept.
908 · Diversions first mission pass, provisional and unapproved. See 908 for gaps.
909 · Corrected hazard origin; eight simulated Diversions games completed, including one Crowe victory fixture. Fixed forces in build; source review, AI, and template handling still provisional. Search907, remaining frozen report, pilot labels, faction behaviours, account tests and last-priority rulesets retained.
910 · Diversions hazard appearance and team labels. No change to rules. Pilot labels and 907 pending comparison kept.
911 · Editor rejects invalid additions and allows immediate retry. Search and second balance report pending; no change to pilot labels.
912 · Diversions owner chooses template sizes and two distinct relocations. Review outstanding, 907 running, 911 placement retry passed.
913 · Phone picker clearance. All prior queue items maintained, including 907 results and pilot labels.
914 · Rejected placements checked before leadership and tags. Queue in audit/queue914.md, pending reports separate.
915 · Alternate damage, exactly three ☒ and award/recovery simulation aggregate passed. Account delivery requires a connected player.
916 · Position limit, delete, next, restore, practice and unit identity passed in simulated storage. Award batch passed, live account unverified. Pilot labels retained.
917 · Diversions inspection conceals enemy choices before use. Pilot labels remain separate. See queue914 for priorities.
919 · Wolf-Pack starter +10 via one escort change. Exact roster and reload checks together. Prior queue914, pilot labels and frozen studies preserved.
919 verified · 24/24 starter costs 1000; 22 combined groups passed. Live device and account proof remains open. No promotion, approval or publication.
920 · Spreading War exit payout callout. Checkpoints 914–919 and pilot labels retained. No release.
921 · Spreading War caps, deployment, readiness and Hard draft. All four Lunar course exits verified 360 each before change. Keep pilot labels and queue914.
922 · Airfield and transport draft; review 922 and open items retained, labels kept.
923 · Spreading War capture draft; fighter choice and paid carrier fits pending. Frozen 815 first setting search 54.5 ±5 pp vs Sharp on 200, not current validation. Pilot labels preserved.
924 · Spreading War role + base bay validation. Keep ledger 923/924, all 914 priorities, pilot labels, no adoption or release.
925 · Navy boat charge and 924 roles. Old search 815 first setting 54.5%; other settings, 907 and second frozen report independent. Pricing and docks rerun passed; balance flag remains. Editor/recovery regression passed. Pilot labels and queue914 preserved.
926 · DONE frozen 808 report 681 entries + 13 failures identical to 781 failures. All separately rematched, 17 same-seat flags in each, not independent. Search907 original timed out, dispatch-only recovery under way. Original pilot labels retained. No promotion.
927 · Assault choice and editor marker validation. Combined faction, award, docks and campaign suites underway. Retain queue914 incl. connected-player checks, upgrade price ruling, mission review and rulesets last.
928–929 · DONE 42 combined passes including corrected docks399. 17 flagged mirrors examined (concentration929), Tears and Docks isolated in trace928. Physical and account proof still awaiting connection. No promotion.
930 · Rising Shadow fleet end; Tears and Tau objective counts; practice launch point preview. See mistakes196 re frozen 808 attribution. Skill pricing decision needed, Remastered source files needed later; live recovery and awards require players. All 2953 pilot labels kept.
931 · Exact editor size grammar. Crew purchase ruling, external reviews, connected devices, rules sources remain pending. Pilot labels preserved.
931 checks DONE 21 suites. Correct career wording: 565 enlists the commander explicitly, handles pending cases, and waits where required; 249 failed at synchronous start, no proof of a missing briefing in play. 24 restarted in staged session 5. 930 Normal 1/9/2, Sharp 0/7/5. Flags stay open. Learned predictions separate in predictions931, no promotion.
932 · Empty map dispositions recorded (maps932), no unsupported tabletop geometry. Second frozen reconciliation done. Separate search recovery pending. Current crew skill prices await creator decision. No live player or trophy delivery evidence.
933 · DONE consolidated 13/13 including faction rank thresholds and career565. Not delivery evidence; old 249 remains failed. Docks and Tears diagnostics done without changing win conditions. Unapproved source items remain in review851 and guesses. No publication or policy adoption.
934 · DONE confirmed AI course in isolated practice: endpoint matched, moved flag set, prompt cleared. Extended 14-group pass incl. faction thresholds, alternate damage and recovery. No live verification. Queue914 and all pilot labels retained.
935 · Fitted capacity and Imperial assault access draft; open reviews 851, skills, live tests, search recovery, switchable sources last. Keep pilot labels.
935 verified · confirm933-QfVM 14/14 offline suites, incl. fitted deck transformations and Emperor assault access restricted to this scenario without ab85. Printed specialist interactions still need review. Docks and Tears flags stay open, 907 timed out and recovery started, 815 separate. Pending physical multiplayer and award checks, crew skill ruling, independent review, rulesets last.
936 · Credit existing assault upgrade in WR29. Retain 932 queue and pilot labels. No roster rewrite, release or promotion.
936 verified · 14/14 simulated groups. Saved Emperor price same with and without ab85 in Spreading War, normal +5 outside. No roster mutation. See 914 queue, 932 map and 851 handoff. Historical runs unpooled.
937 · DONE 27 offline suite executions (ordo937-rGIz + confirm933-cU85); not a blanket pass for all upgrades. Review851 Crowe interaction remains open. Preserve labels and separate search data. Both frozen reports reconciled, 17 shared flags remain warnings. 932 map dispositions, pending Claude review and physical-device checks retained. No release.
938 · Spreading War and Diversions AI draft. Pending actual review, skills, connected devices, search recovery and Remastered files last. Pilot labels retained.

938 · 14 suites passed. Two Hard fixtures each plus mirrors, smoke only. fan90004: {'SEAT1 WINS': 2}; fan60211: {'SEAT0 WINS': 1, 'SEAT1 WINS': 1}. Simulated phone selected HARD. No live award claim. Second frozen report reconciled; no pooling, retain all 2953 pilot labels. Search recovery pending. Skills, review851 and rules sources open. No release.

939 · 37 combined offline suites passed. Practice cancel and commit matched the Lunar’s 20 cm broadside and Dictator’s four-bomber launch at 50 cm, target and heading endpoint. Historical 17 include Docks; Tears is separate.
941–943 · Expanded 939 passed 40 groups including replay boxes, low orbit edge rejection, fire and launch. Four source/deployment comparisons maps941 awaiting reviewer. Rules940 first pass: boarding162 matched a local elite, causal580 lacked directory, chaos220 timed out, boarding795 requires invocation, pilot579 historical sample not 815. Corrected rerun clean943. Search942 excludes quick942: first no-warm control differs from 907. Retain pilots. Decisions and open queue914 unchanged.

944 · Hard Cruiser Clash experiment: preserve the nearest outstanding capital prizes from deliberate volleys, torpedo selection and strike launches. Try direct contact paths. AI only, no objective change.

945 · No Way Out: AI Tau avoid voluntary withdrawal because only an actual escape or eliminating the Imperials satisfies the mission. Keep manual and forced tests. Both 944 Empire boarders still lost; measure prizes separately.
946 · All 17 historical flags plus Tears traced; diagnostics in flags946. 944/945 pilots remain flagged. Claude review 4 received. Pilot and search separation, editor verified paths and external dependencies in queue944. No release.
948 · 14 groups passed incl. 44 musters, 10 Cat and Mouse turn 11 checks, Ork clan and Tesla behaviour. 815 epoch 33 causal labels passed. 17 warnings + separate Tears diagnostic done. Docks 2/90; seven structures, not reserve quota, main bottleneck. No blanket rules compliance claim. 907 stopped 7/20, 949 separate limited controls. No approval or promotion.

950 · Dark Crescent briefing matches review 3: Arina and surviving Eternity escape. 940 single escape no longer an unexplained result. No scoring change.
951 · See handoff951. 949 diagnostics complete, 949 holdouts replicate 931. Keep unapproved missions and model candidates isolated. Review four received, original questions carried.
952 · Checked all 42 previous upgrade-reference gaps; 27 consolidated suites passed. See coverage945 and handoff951 for scope, pending decisions and live checks. 17 historical warnings investigated, plus Tears separately. Frozen search recovery ended incomplete, separate Fleet Battle only 949. Editor movement, fire, launch and placement cases passed. Retain all pilot labels. No release.
953–954 · Hard Docks tactics and annual Eldar convoy draft. Carry handoff951 plus all prior unresolved tasks, including pilot labels, forward. Keep 17 investigated flags and separate Tears distinct from fixes. No inferred approvals.
953/954 · Done: Docks Hard objective experiment, annual Eldar transport draft and mirrored simulation. Results record903. Keep both flagged, all prior source/review and live verification tasks, search/learned separation and pilot labels, switchable rulesets last.
955 · Low orbit DONE uses placement overlap check. 29 consolidated suites passed including Annual heading checks, standard Eldar profile control, practice, factions and simulated recovery. Handoff951 and outstanding review851 decisions retained. Broader search settings after fan rules per D, learned retraining after new approved snapshots. 815 preserved.
956 · Hard materialised quarry logic, 28 combined groups passed. Tears still flagged. Keep 815 labels, search and learned tasks deferred per sections C–E. No player in room for actual delivery or disconnects.
957 · Evacuation and Guidus deployment, solo Ld and escape/end conditions done in draft. Missing D10 events, variant and historical manifests, attack rolls. 27 combined groups passed; simulated only. 815 intact, handoff951 retained, no release.
958–959 · Practice flight targets bounded; recovery fixture updated. Unknown Weapons fixed draft and victory path. 25 corrected groups + mirrored Normal smoke passed. 815 retained. No promotion.
960 · 815 split isolation done incl. both initiative exports. No overlap detected. Carry mission rules, provisional calls and actual-device checks; no new tuning or adoption. See handoff951 and record903.
961/963 · Death or Glory force draft and Breakthrough bonus/initiative done. See record903. 815 remains frozen; 200 games. No release.
964/965 · Breakthrough role choice and convoy, Titan Clash draft, corrected reserves check. Revisit attacker terrain and optional flagship interpretation with reviewer. Simulated only. See remaining966.
967 · Crossfire draft. 25 ships, ten ECF and damaged Kill Kroozer verified on simulated phone. See remaining966. No release.
967b · Exit marker, roll test, 48-suite combined run done. See remaining966. Pilot tasks and live cases retained.
968–970 · Quick Play full simulated duel, editor base and commit sweep, 211 deployment rectangle checks, actual Gauntlet budgets passed. Eight map dependencies remain. Carry remaining966 incl private trials, source and pilot tasks.
971 · Kill the Hive core private draft, rule review and shared Solblade series exceptions outstanding. Batch971 passed. Keep remaining966 incl all 815 labels, 17 + Tears flags, live sessions and source decisions. No release.
972–973 · Editor removal releases targets, checked phone Solblade turn banner. Review 5 received, distinct from approvals. Antioc 70501 and Elaysion 70506 draft linked with terrestrial projection excluded. Keep remaining966, roster and flight exceptions under review, live sessions pending players; all pilot work retained.
974–975 done: review 5 regression, Antioc withdrawal scoring and 24 offline cases. Keep remaining966 and review851. No physical device evidence, promotion or release.
976 · Done: base-manifest evacuation D10 and skip planet in random terrain. Keep attack rolls, variant manifest, P-481, weather under review. 976 evidence in record903; carry remaining966 incl live tests, labels and broader trials, faction/mission audit, editor and switchable rulesets last. Nothing released.
977–978 done: editor 768 round trips across non-fort hull/side/list, 38 regression groups. Still no live clients. Keep remaining966 and crew/Remastered decisions.
979 · Terrain connected and combined rerun passed. Carry remaining966, 815 and review851.
980 done · Magazine 4 D3+3 rolls, caps, craft. Retain remaining966 except 980 attacker table now drafted. Open balance warning 5/6. See record903. No release.
981 done · air-only maximum roll, both seats. Carry remaining966 and review851. No awards or account changes. Pilot labels untouched, model and ruleset tasks retained, live verification pending players.
982 · Antioc selected scout readout. 977 placement and restore sweep completed for all 768 editable cases. See remaining966 for held dependencies; continued scenario review required before broader policy adoption. Nothing published.
983 done · six Thunderhawks and spore returns in provisional Kill the Hive. Remaining966 retained incl broader controlled comparisons, labels, live recovery, skills ruling, sources last.
984 done: silent running on the Kill the Hive draft. Still flagged. Carry remaining966, 815 pilot labels, reviewer questions, physical device cases, fleet/editor gaps and rulesets last.
985 done · pending damage squadron round-trips. Review six received, original labels and other open tasks remain. Review 6 is not approval.
988 done · conditional Bakka patrol preset and both seats at large budgets. 987 replaces fixed Hive limit. See remaining966; no release, classification or training change.
989 done · Bakka affordability and editor hull checks. Keep remaining966 incl pilot labels, source dependencies and connected sessions. 101 rules epoch. No release.
990 done · 24 simulated private paired recovery permutations and 33 combined checks. Actual players required for network drop, award receipt, phone performance. Keep remaining966. Training held by section D.
991 · Antioc fighter patrol draft built (carrier option). Retain remaining966, 815 frozen labels, review851, balance flags and all source decisions. No release.
1044 · Drafted Solblade I, II, V, VI objectives, deployment and Hard steering; source assumptions in savi-guesses. Carry remaining966.
1045 · Practice save guards and XR10 opening threat coverage added. Regression queued with 1044.
1046 · Guidus deployment, supply roster, D10 variant actions and escape scoring drafted; review851. Keep 815 and remaining966.
1048 · Asteroids draft completes core Solblade series coverage. Review not approval.
1049 · Centris draft plus Guidus ranks. 1047 rerun passed including campaign, barrage and frozen splits. No release.
1050 · Elaysion and Belis Corona route to seven chapter drafts. Carryover open. Guidus deployment spacing adjusted.
1051 · Crown Belt initial draft. 1046 spacing and 1050 chapter entry updated. Pilot and all other unfinished tasks retained.
1052 · Dock drift and minefields. Remaining966 retained. Fleet exceptions, campaign attrition and review remain.
1053 · Initial Belis Corona low orbit, reserves and fort objectives drafted. 1044 previous run: Guidus spacing and Crown drift clear, flags retained; 815 intact. See remaining966 for held work.
1055–56 · Reserve pool and editor restoration changes drafted. Keep remaining966 including pilots and 1041 dependencies.
1057–58 · Contact spacing, Bairsten→Laurentix opt-in survivors, save centre correction. No career or release change. Campaign layers and review still open.
1059 · Sacred Technology retreat and Belis orbital placements amended. 1058 carry, editor and pilot checks passed; keep balance flags and remaining966.
1060 · Wolf Packs roll table draft, consolidated checks queued. See remaining966 for prior gates.
1059 checks done · combined run clear, including Crown Belt, Guidus spacing, Laurentix and Belis. Remain provisional. Keep historical balance warnings, labels and earlier unfinished tasks.
1060 checks done · both seats six pirate results passed, one mirror finished. 1061 Race draft. Keep prior open work.
1061–62 · Race and five Annual presets drafted. Remaining966, P-481 source, balance flags, remaining campaigns and reviews retained. No release.
1063 · Rebellion deployment and Marine reserve map corrected. Carry 815, campaigns, fleet exceptions, reviews and prior holds per remaining966.
1063 final batch done · exit 0, 61 pass lines, relief and reverse both seats, 2953 pilot identities. Race and Annual both fixtures seat 0 won twice (not proof of balance). Retain all flags.
1067 · Pirates campaign practice draft, provisional ledger; C7 carrier review incorporated upstream. Keep continuation1063 including pilots, fleet and source gates.
1064–66 · C7 follow-through, retry readout and marker continuity drafted. Combined checks include 1067; remaining tasks unchanged.
1069 · Historical named hulls linked 1→4, review needed. Prior batch C7 84 launches, 60 Duel branches, 74 solo command, 79 practice markers clear; 1067 test investment corrected. Phone sector cleared right rail, Bell claim led to Docks. Continue 1063 gates; pilot labels intact.
1069 checks done · both sides, all four chapters. 67 pass lines; 1067 roster, diversion tests clear. 1070 · Critical Intercept drafted. Keep all prior open work and balance flags.
1070 combined done · 106 pass lines; simulated phone chose Carnage. Antioc mirror same seat won twice, not balance. 1071 Cadian patrol draft added, not approved. Retain 1063 constraints and flags.
1071 combined done · no failures. Flag 30202 both mirror games lost all infiltrators; no change to escape scoring. Carry continuation1071 and remaining966.

1072–73 · Stronghold/Bastion, ordinary orbit and Antioc IV contacts drafted. Carry all continuation1071 gates including labels.

1074–75 · Contact spacing reapplied; private Antioc II draft, review open. 1072 simulated low orbit and both decks passed. No releases.

1077 · Antioc II/IV save validation added. Remaining scope in continuation1076 and 1071.

1078 · Belis optional repairs built, audit queued. Retain continuation1076/1071 gates.

1079 · Extra appeals for linked Belis draft built; ordinary appeals and other variants open. Preserve 1076 queue.

17 Dec · 1079 · Done: 1072 decks + low orbit regression, Antioc save guards, optional repair and Other appeal drafts. Keep historical variants, ordinary appeal options, 1076 review, editor, faction, all flags, connected checks, 2953 frozen labels and controlled comparisons, then switchable rules.

1080 · Cadia runner AI changed, retain balance flag. No training.

1081 · P-481 fast clipper and Goliath profile draft. Preserve all open gates 1076, 1079.

1084 · Pirate hunt initiative condition fixed from XR15 provisional. Keep 1081 ledger, ordinary appeals, substitutions, historic review, fleet, editor, live and controlled evaluation gates.

1082–86 · Done: Kraken limits and surviving Ld probes, Belis stress placements, initiative search condition, offline hull timing probes. Keep live and signoff gates.

1087 · Pirates Marine ship appeal draft. Retain continuation1081 gates.

1089 · Antioc II approach, keep all 1081 continuation gates and flags.

1090 · Hard approach and prior fleet audits; retain review and live verification gates, 2953 labels, comparison backlog, editor and switchable rules.

1091 · Hard approach continued; all gates and flags from continuation1081 retained.

1092 · Mixed flight returns corrected. Keep remaining rules, commander and editor exceptions, reviewer, live, frozen labels and comparisons, rulesets last.

1093 · Solblade escort choices and loss cycle drafted. Keep all 1081–92 gates, flags, 2953 labels, reviewer, live tests and editor/ruleset queue.

1094–95 · Escort disabled saves passed offline, phone simulation opened three Swords. Alternative pirate lists drafted. Preserve remaining queue and gates.

1096 · Bridge leadership change; keep review, remaining faction, mission, live, editor and controlled comparisons open.

1097 · Keep 1096 handoff and earlier tasks, review and pilot gates.

1098 · Antioc II recapture draft; retain 1096 queue, pilot labels and balance flags.

1099 · Antioc II belt damage draft. Retain 1096 handoff and gates.

1101 · Editor continuity gates for Cadian and Carrier Clash fixtures. Prior review, live and policy gates unchanged.

1100 · Hard patrol crossing forecast.

1103 · Preserve original queue 1096 including live, audit, 2953 labels and editor. Solblade damage path rerun with once-only drift.

1104 · Enemy contact ship-card concealment (not an audit of logs or replays). Keep all live, mission, editor, fleet and comparison gates per continuation1096.

1105 · Duel bridge, retain 1096 and all unresolved checks and pilot labels.

1106 · Local-first Duel score; 30 grouped scripts passed 1105. No connected humans; leave gates from continuation1096.

1107 · Ten sheets cross-indexed for source review, not approved. Original Deadline p76 still missing. Retain 1096 backlog, 2953 pilot labels, all flags.

1109 · Antioc source distances compared. Preserve 1096 gates and review.

1110 · Practice link checks; keep pilot labels and 1096 gates.

1111 · Editor belt protected. 1110 batch 90 PASS lines, 77 distinct script names. No release or AI promotion. Keep 1096 handoff and remaining tasks.

1112 · Trial repair totals displayed before selection. Keep continuation1096, provisional review, frozen labels and prior queue.

1113 · Historical vs relief points shown; chapter allowance, normal appeals and betrayal unresolved. Keep 1096 queue.

1114 · Keep all gates in continuation1096. Individual Belis relief deployment drafted.

1115 · Solblade campaign filter. Hold prior tasks, 2953 labels, live and review gates as continuation1096.

1116 · Campaign filters. Hold 1096 gates, pilot labels and balance flags.

1117 · Joint crew draft, all 1096 gates and remaining items preserved.

1118 · Antioc contingent draft; preserve all queue and pilot gates.

1119 · Cadian and Antioc dash. Keep continuation1096, review, live verification, editor and rulesets last.

1120 · Review 7 draft, Deathwatch via C9. Deferred sweep815 and finalize907 reported in record903. Keep continuation1096 incl frozen pilot, current controls and all flags.

1121 · Navy kindred choice and asteroid Deathwatch. No release, no approvals. See record903. All prior source/mission/command exceptions, live, current evaluation, editor and ruleset work retained.

1122 · Antioc IV five preset entry lanes; 15cm reveal placement, other remaining rules pending. Prior gates per 1121.

1123 · Named Marine exclusion. Prior gates retained. No publication.

1125 · Antioc II four prototypes. 1123 group 79 unique pass labels. Keep 2953 frozen labels, all task gates and flags.

1126 · Carrier placement added. Keep continuation1125 and flags.

1127 · Pirate survivor selection. Remaining tasks as continuation1125 plus 1126 placement review.

1129 · Practice Carrier Clash invalid offset rejection. Historical pilots intact; live frame unavailable (account offline).

1130 · P-481 readout distinguishes tanker/liner proxies. Historical roster names and Ld compared with transcripts979:1655–63. No substitute stats inferred. See continuation1125 and record903; live gates still open.

1131 · Optional Marine refits drafted; historical and other allies unresolved. Keep continuation1125 priorities.

1132 · Belis roster text 2000, not yet an enforced historical cap. Hold all prior gates in continuation1125.

1132 · Consolidated checkpoint in continuation1125. See ledger 1120–31. Keep prior tasks open; no new policy or release.

1133 · Pirate crew continuity draft. Keep all 1132 gates and live requirements.

1134 · Limited Dark Eldar betrayal draft; retain continuation1125 and remaining gates.

1135 · Betrayal withdrawal, crowded deployment checks. All continuation1125 gates remain.

1136 · Findings 1066 revisited. Keep remaining audits per continuation1125.

1137 · Earlier review 7 and command updates in continuation1125. Wider1137 4 seeds per agent, retain balance flags. No policy or publication.
1137 · Visiting Inquisitor fallback. Keep all continuation1125 gates, no policy adoption or publication.

1138 · Cadian formations. 1137 Inquisitor pass recorded. All 1136 gates stand.

1139 · Split flank cohesion and campaign review retained. See continuation1125.

1140 · 79 grouped PASS names at 1139. Portrait split verified; exit briefing neutral. Carry all prior gates and flags.

1141 · Editor graph and belt draft; prior tasks retained.

1143 · 20-start holdout pending summary. Pilot task retained. Source, live, review, balance and ruleset gates in continuation1125.

1143 · Held-out Cadian formation checks complete, no default change. 2953 frozen labels retained.

1144 · Deathwatch kill timing. Hold flags, pilots, source and live gates in continuation1125.

1146 · Slot missions trial. All prior gates incl 2953 pilot labels retained.

1147 · Wrecking Yard phone view and first voyage. Hold every gate in continuation1125.

1148 · Slot return leg. Keep 2953 frozen pilots, outstanding gates in continuation1125 and 1146 rulings.

1149 · Slot station draft; 1148 return tested on simulated phone and grouped regression. Retain live and review gates, 2953 pilot labels.

1150 · Deadline linked trial. 1149 grouped offline run passed; 2953 pilot examples / 200 games retained. See continuation1125 for all gates.

1151 · Relief limit trial, not full 2000 list. Keep ledger, 2953 pilot labels and all prior gates.

1152 · Slot contact draft; keep continuation1151, all pilot labels and live gates.

1153 · Added 30cm flagship aura regression. 1152 contact tests passed. All prior gates in continuation1151 retained, including frozen 2953 pilot labels.

1154 · Antioc IV bonus report added; C9 and 1119 retained together. Keep 2953 labels, all flags and review/live gates in continuation1151.

1156 · Added Slot and Deadline validation, no training; retain 2953 pilot labels, outstanding review, player and ruleset gates.

1155 · Done: Normal vs Normal 20 paired core starts, matching VP all 20. Broader comparisons after review. 2953 pilots retained.
1157 · Done: core Normal / Sharp comparison, editor history cases, command radius, Slot contacts, Antioc IV report. Not approved. Next outstanding per continuation1151: mission, faction and command exceptions; unresolved original sources, full balance and live clients; preserve pilot labels for later search/learned evaluation; editor and rulesets last. Nothing published.

1158 · Deadline alternating placement. Preserve 1157 core-only 40 matched seats, Sharp 52.5 ±11.2 pp, no adoption. Pilots 2953, review and live gates unchanged.

1159 · Prize draft. Retain 2953 pilot labels and continuation1151; no publication.

1160 · Necron buried citadel draft. Keep continuation1151, 2953 pilots and all review gates.

1161 · Tomb repair reroll and optional raid. 1160 draft profile passed both seats; 175-point simulated purchase. Hold historical source, live clients, all flags and pilot tasks.

1162 · Tomb crash trial. Hold source checks, physical-client verification, pilot labels 2953, no adoption.

1163 · Tomb launch origin. Prior 1161 landing/repair tests passed; 1162 simulated crash left one blast. All prior gates incl 2953 pilots remain.

1164 · Added blast timing regression. Keep prior review, pilot 2953, verification and ruleset tasks.

1164 combined passed all four timings. 1165 · Tomb edge and record. Retain continuation1151, pilot 2953 and review gates.

1165 combined exit 0 and simulated far endpoint. 1166 prize criticals. No signoff; retain prior flags, reviews, editor, live gates and 2953 pilot examples.

1167 · Protect Slot saves, align AI targeting. Prior continuation1151 remains.

1167 · Complete in scope: combined batch incl tomb variants, Slot contacts, prize critical and restore both seats. Keep historical and balance review gates; retained 2953 labels.

1168 · Patrol allegiance on capture, save guards. Retain all continuation1151 work and 2953 frozen pilot labels.

1169 · Antioc first contact. 1168 patrol and 1169 chronology in combined batch. Retain continuation1151.

1170 · Hard objective review. Keep all balance flags and continuation1151. No fleet release, training or changed weights.

1171 · Pirate diversion menu. Keep preceding flags, 2953 labels, live and review gates.

1172 · Practice edge placement and shorter pirate labels. Keep unresolved tasks from continuation1151.

1174 · Practice position recovery guards. Preserve existing save on rejection. Keep all 1169–73 gates.

1173–75 · Matched control and marker/editor batch recorded. Pilot 2953 retained. No approval, training or adoption. Keep all review and live gates.

1176 · Antioc II recapture. All outstanding work retained.

1177 · Deadline log. Deployment still provisional. Maintain 2953 labels; no adoption.

1178 · Added XR 244,250,258 escort fit comparison, two seats and squad sizes. Keep source exceptions separate from historical mixtures.
1179–80 · Finished in scope: frozen next-seat audit, archive digests, historical model scoring where data exists. 2953 retained, 10 dynamic Pelucidar openings not pilot errors. No held-out rules data. No new training. Continuation1151 and review851 remain in force.

1181 · First teleport boarding trial. Preserve all unresolved work per continuation1151, pilot 2953.

1182 · Slot reporting and practice turn links. Keep all prior reviews and 2953 pilots.

1183 · Removal regression corrected; test again as combined group. 2953 retained.

1184 · P481 squadrons. Prior gaps retained incl 2953 pilot labels.

1185 · Guidus trial formation, keep remaining tasks in continuation1151.
1186 · Keep Kill the Hive flagged: 2 attempts per 16, no breaches in either sample. Next trace Solblade raid choices and movement. Retain all work in continuation1151, review851, historical flags and 2953 labels. No publish, adoption or new training.
1187 · Hard Hive approaches and launch targeting. Retain all continuation1151 and review851 gates; 2953 frozen labels unchanged. No adoption, training or publication.
1188 · Practice objective guards and raid trace. Retain outstanding priorities: all 211 mission/map/Hard reviews, tomb and faction fleet exceptions, campaign and command, unresolved C8/C9 follow-ups, balance flags, live gates, 2953 pilots, reviews before fresh search and learned controls; editor and Remastered last.
1188 completed trace and both-seat objective guards. Keep Hive flagged, next resolve 16 launches without attackRun separately. See record903 and continuation1151. No approval.
1189 · Trace replay done. 12 shot down, 4 unlabeled removals; retain Hive warning. 2953 label audit retained and continuation1151 queue unchanged.
1190 · Done: accounted for all 44 Hard launches; same seed repeat, not new results. C8/C9 rechecked. Keep Hive flag and remaining queue per continuation1151. No live seats at last read, 2953 labels preserved.
1191 · Antioc report. No scoring changes. Preserve review851, continuation1151 including live, source, balance and 2953 pilot labels. No signoff.
1192 · Trace and Antioc report finished within scope. delivery167 uses configured achievements and simulates stale local medals. No live claim. Continue remaining scenario/terrain, fleet/faction rules, editor, multiplayer recovery and physical phone checks per continuation1151. Keep labels, ordered experiments, old flags and existing source requests.
1193 · Replay guards. Preserve actual device split issue until reproduced; no real clients. All 1192 gates retained.
1193 · Replay return test covers low/main, assault and ordinary orbit. No training or releases. Keep 1192 and earlier gates, source dependencies as listed with review851 and 2953 frozen labels.
1194 · Cadia minimum audit done; historical balance, rules review, fleet, editor, live and archive gates unchanged. 2953 preserved, keep 1193 queue.
1195 · P-481 per hull delivery comparison. No clearance from current draft values. Continue 1194 gates per continuation1151.
1196 · Practice split order protection. Keep historical, live, faction, source, 2953 pilot, controls and ruleset gates per continuation1151.
1197 · Pirate base boundary audit. Continue unresolved reviews, 2953 pilot labels, mission balance, fleet and source exceptions, live gates and Remastered per continuation1151. No training, adoption or release.
1198 · P481 sketch correction. Carry all 1197 gates incl 2953 labels and reviews per continuation1151.
1199 · Wider regression done in scope. Preserve 1198 handoff; 211 unapproved, 6 empty sketch records, no live seats. No new policy, training or publish.
1200 · Completed empty sketch triage (map1200). Preserve all 1199 gates including 2953 labels.
1201 · Added close1201 widened comparison, keep all 1200 gates. No weights change. 2953 pilot labels retained. Unverified live recovery and trophy delivery not inferred from queue simulation.
1201 retry done: reference roster inventory and both seats passed, 336 records. Retain mission and ledger reviews, 2953 and search controls after review, physical live gates, editor and Remastered.
1202 · Required ship removal protection. Keep 1201 queue and approval gates incl 2953 labels.
1203 · Convoy results audit and right-edge conflict notice. Prior gates incl 2953 labels in continuation1151. No release.
1204 · Salvo link guards. Continue 1203 gates incl pilot 2953, no release. No physical evidence inferred from simulated duel seats.
1205 · Eldar exit window trial. Keep all 1204 gates including historical fleet, mission and live checks, 2953 pilot labels and comparisons after review. No publication.
1206 · Two Hard convoy objectives. Earlier gates per continuation1151 kept incl 2953 labels. No release.
1206 · Complete Hard convoy targeting draft and bounded comparison. Keep both flags. Retain 2953 pilots, no new training, adoption or publication. Continuation1151 carries remaining source, mission, campaign, live and editor/ruleset gates.
1207 · Core comparison repeated separately on epoch 187, no fan snapshots or training. Prior controls retained, no adoption. Review gate for search and learned remains.
1208 · Belis relief identity. Retain all 1206 handoff gates and 2953 pilots. Core1207 was epoch 187.
1209 · Old register triage. Preserve 1208 review and live gates, all 2953 labels and prior controls.
1210 · Corrected historical register for Imperial matches; remaining source, fleet, duel, campaign and editor gates retained. No new roster additions. Preserve continuation1151 queue, 2953 labels, no adoption.
1211–12 · 17 old-register candidates mapped, static prices only. 16 Slot pre/post saves and replenishment cases passed in linked batch. Retain 1210 queue and 2,953 pilot labels. No approval, adoption or release.
1213 · Epoch 188 Normal control 20/20 matched, no policy evidence. Mortalis Iron Thorn 300 +20 confirmed XR Xenos L123. Earlier review list retained; no release.
1214 · Slot practice save contact consistency. Retain 1213 status; all 211 draft gates, prior balance and review queue including pilot labels.
1214 · New matched controls completed, see record903. No change to 2953 labels, no search or learned training or adoption. Retain unresolved source, review, live, editor and ruleset work.
1215 · 76 old-register prices mapped (59 + 17, not approvals). 522 regular heavy transport allocations. Keep source-specific convoy exceptions, all earlier flags, 2,953 pilot labels and open review, live, editor and ruleset queue.
1216 · Both Slot missions offer free Sword placement. Keep 1215 queue, all provisional rulings, labels and live gates.
1218 · Multiplayer #6 before balance #8. Fresh log isolation, matching activation on double resume and correct Quick Play/Join prompt. Physical disconnect and real account results unverified. Keep campaign, mission and faction review, all flags, 2953 labels, editor and rulesets.
1219 · Creator requests game update once multiplayer (#6) finished. Not before. Keep real reconnection, friend/party privacy, Quick Play, results and Elo verification, release isolation and other retained tasks incl pilot labels. Simulated pair locked both phases. Not live sign-off.
1221 · Tomb manual launch frontage. Other gates per 1219, multiplayer #6 conditional release. No remaster, fan, search or learned clearance.
1221 · See continuation1221 for retained work. Simulated phone launched tomb craft from a chosen offset. Hosted public draw 146:146. No release before multiplayer completion.
1222–23 · Editor and party visibility simulations passed. Multiplayer update requested on completion, not live yet. Need two actual friends in party, one real interrupted session. See continuation1221 for retained tasks and review gates; all 2953 labels kept.
1224–25 · Manual tomb frontage input and independent lightning point. Preserve multiplayer-first release condition, all 211 review holds, 2953 labels, search and ruleset gates, and flags in continuation1221.
1226 · Guarded Belis betrayal against unrelated namesakes. All earlier reviews, live gates and pilot labels retained. Release only after verified multiplayer. See continuation1221.
1227 · Double simulated resume through 127:100. Task #6 above #8; update awaits actual interrupted party duel. Keep 1226, continuation1221 and review851. No draft release or policy adoption.
1228 · 94 offline command, sequential Cadia removal and reserve cases passed with joint1228 (including retention). All 2,953 frozen pilot labels held. No release, no completed live verification, no new source approvals. Current 76 candidate matches + prior control results, #6 before #8, C9 over C8, balance flags, campaign and mission reviews, crew skill and source blockers, later evaluation/editor/ruleset work retained per continuation1221.
1229 · Both seats Light and Darkness disposition report. Earlier 1228 phone simulation: first patrol escort removed, last escort and last Solblade retained. Current releases await real interrupted private duel and account results. Preserve all previous work per continuation1221, retention and C9, 211 review gates and balance flags.
1230 · Release isolation on practice restore. 1229 joint1228 passed including 24 Ry’zon cases and 2953 pilot labels; simulated results 2 lost 4 hostage. Keep multiplayer before balance and conditional publication. Live, missing originals, Claude review, fleet/campaign and remaining exceptions, balance flags and 211 drafts, frozen pilots, search/learned and editor/ruleset priorities remain per continuation1221.
1231 · Marker shots share manual tomb selection. 1230 retained with prior review, live gate, pilot labels and later editor and ruleset tasks.
1233 · Campaign draft parent restore guard. 1232 offline campaign batch passed. Preserve continuation1230, conditional publication on completed multiplayer, all 211 fan holds, unresolved source and review gates, historical flags, 2,953 pilot labels and later editor/ruleset work.
1234 · Slot jump cleanup epoch 189. Keep 188 comparison historical. No pilot changes, training, approval or publication. Retain continuation1230, multiplayer release gate, all mission and roster flags, editor and rulesets last.
1235–36 · Epoch 189 narrow fresh equal controls and registry batch recorded. Preserve 2,953 labels. Task 6 awaits private live reconnect, update remains conditional. Retain all work and source / review dependencies in continuation1230.
1237 · Broader 189 controls reported in record903. Retain 2,953 labels, no adoption. Live multiplayer update still conditional and all review dependencies in continuation1230 stand.
1238 · P-481 save validation. Retain 1237 and continuation1230 incl all 2953 labels, unresolved release and source gates. No publication.
1239 · Base Sharp vs saved Hard distinction documented; earlier unweighted runs not evidence for the saved weights. Preserve 2953 pilots and previous work per continuation1230, no adoption or release before multiplayer.
1240 · C10 epoch 190 supersedes 189. Prior historical controls retained, no cross-version pooling. 2953 pilot labels remain frozen. Keep continuation1230 and all gates, especially real interrupted private duel before publication.
1241 · C10 batch passed offline. No release before verified multiplayer. Keep all historical 189 controls separate and all open gates per continuation1230; all 2,953 pilots remain frozen.
1242 · C11 contact choice, epoch 191. Keep continuation1230 incl 2953 labels, historical flags, training and review gates. Real pair in main v1348 is not a trial of updated multiplayer. No publication.
1243 · Scenario before fleet for new duels. Mercury still single-lance title in build; live 1348 predates it. Retain continuation1230, C10/11, 2953 pilots and conditional release after live reconnect. Drafts1240 excluded across rules change.
1245 · See priority1245 for merged remaining review, all pilot and release gates, after changes 1242/43. No scenario approval, publication or training.
1246 · Slot relay losses match printed replacement behavior in simulation. Retain priority1245 and continuation1230 for all earlier work, live publication gate, sources, training and 2953 pilots.
1247 · Host lobby return and player-only wait. Keep 1245 queue and live private interruption gate before publishing. Labels retained.
1249 · Selector scoped, editor Exit. Longer simulated host 14.5s alone, close and rehost passed. Epoch 191 core1248 50/61.3%, saved weights matched1248 53.8% both, same starts not independent. Keep priority1245 incl all 2953 labels, sources, flags, live private gate. No adoption or publication.
1250 · DONE scoped library/return and Exit/Esc to main menu in build. Offline combined1241 passed; physical multiplayer and release still gated. See continuation1230.
1251–53 · Combined close1252 passed incl 30 Tomb origins, 4 Belis betrayal patrols, 12 Slot rejects. Retain all priority1245 gates and 2953 pilot labels. Create Map consolidated; two simulated players voted in one custom rock. Duel hazard simplification needs review. Live test in build outstanding.
1256 · 29 offline checks passed in finish1256 including practice validation, mission registry and sampled command, faction, C9, campaign and damage exceptions, 211 rectangle bounds. All older flags and 2,953 pilot labels retained. Human network interruption and delivery unresolved; do not publish before live private test. Preserve remaining priority1245 including rulesets after source review.
1257–60 · source1260 consolidated review. DONE 42 exception scripts, 80 editor fixtures, saved public-host map simulated finish and fresh 20 mirrored core pairs per control. No rules or training approval. No publication. Retain all live and source dependencies and prior tasks.
1261 · Public title screenshot matches 1348, not current desktop build with revised Mercury and Learn. Retain source1260, decisions1260 and priority1245 in full (C8–11, register exceptions, missions, maps, Hard flags, campaigns and provisional rulings; 211 private drafts). Release gated on two real players in build through party, interruption, recovery, finish and ratings. Separate human device damage, campaign restart, stalls, replay and trophy receipt checks. Preserve all 2953 frozen pilots; full controls, search and learned comparisons after review, no adoption. Practice validation before Remastered books and switchable rulesets last.
1262 · Creator requests public push now, superseding the 1261 release wait only. Keep all tasks above. 81 editor cases passed including ten slots with one malformed, delete and cold reopen; combined1261 incl frozen retention passed. Live interruption and rating result still need real players.
1263 · v3889 published on request. Create Map sizing subsequent build: 100 diameter and 72 field round trips passed offline. Keep prior queue 1261/62 including 2,953 pilots, gates and real interrupted duel.
1264 · Direct scenario choices and lesson 6 sequencing in build. Keep 1263 and earlier tasks including pilots and real reconnect.
1265 · Lesson 7 single order. Keep remaining queue 1264 including frozen pilots. No republish.
1266 · Finished in build: Come to New Heading defaults to second turn when available. Earlier queue including pilots retained.
1267 · Lesson 9 short VP fight in build. Keep 1266 queue including frozen pilots.
1268 · Multiplayer order default: alternating. Retain prior tasks including pilot labels and real reconnect.
1269 · Clear stale duel overlays on return to lobby. Previous queue including pilots retained.
1270 · Scenario-first and combined fleet library in build. Other scenarios and caps not supported yet. Keep earlier queue including pilot labels.
1271 · Added Cruiser Clash, four-cruiser muster, damage scoring, touch hull pickers. Retain wider fleet/scenario work, live recovery, pilot labels.
1272 · Shared creator feedback and repair plan: audit/creator-feedback1272.md. Log objections before fixes, keep unresolved rows for Claude.
1273 · M1/2/4/7 chart filtering, direct setup options, excluded save reasons, resume guards, phone layout. Keep 1272 queue incl 2953 pilots, broader factions, live service checks.
1274 · Search and in-room party selection in build. Retain 1273 queue including live invites and 2953 pilots. Claude changed Slot contacts, review prior fixtures before next mission batch.
1275 · Reduce repeated HUD work. Keep preceding queue and 2,953 pilot labels. Physical phone performance not verified.
1275b · Result Exit and Replay split; archive score labels. Live interruption, phone performance and previous tasks including pilots retained.
1276 · Implemented Cruiser Clash planet exclusion, both seats, epoch 194. Preserve pilot labels and existing queue. No release.
1277 · Default neutral terrain implemented. Optional board mix-up remains last, separate from scenario budgets. Prior queue and 2953 pilot labels retained.
1278 · More Clash sizes and Domination duel variant. Other factions, missions, physical invite/rejoin and phone checks open. Keep pilots.
1279 · Added Crusade and Explorator to 1000-point duels. Other lists, full air parity, real invite/rejoin and phone performance still open. Preserve queue and 2953 pilot labels. No publish.
1280 · Corrected Thunderhawk speed, attack choices and interception. Prior queue including pilots retained.
1281 · Terrain controls created only at solo terrain setup, not title or duel. Real phone timing open. Retain pilots.
1282 · Selector hierarchy and Marine Clash. Other duel lists, live tests, pilots and older tasks retained.
1283 · Direct faction menu implemented, other playable factions still open. Pilot labels retained.
1284 · Direct faction starters, shared rules. Keep full faction abilities, editor parity, live checks and pilot task open.
1285 · Curated swaps in new duel starters. Retain full editing and ability parity tasks.
1286 · Added whole roster swaps. Same fixed shared rules. Keep editor, pilots and parity open.
1287 · Save and compare shared-rule swaps. Full editor, ability parity and pilot queue retained.
1288 · Fleet naming, rename and save copy in editor. Existing queue retained.
1289 · Default naming unified. Port Maw is my choice, reviewable. Existing pilots & parity work retained.
1290 · Default naming pass: preserve alternative fits, one library entry per shared preset. Multiplayer parity & pilot queue retained.
1291 · Six additional shared roster options. Solo upgrade parity, under-cap rosters and pilot work retained.
1292 · Named roster variant support. Existing pilot queue retained.
1293 · Copy on default roster edits; preserve all default fleet entries. Pilot queue retained.
1296 · Continue copy-on-edit drafts across reopening. Preserve older manual saves and pilot queue.
1297 · Separate named duplicates from renaming existing copies. Pilot queue retained.
1298 · New library duplicates have their own edit history and save destination. Existing pilot and multiplayer work retained.
1299 · Duel point gap on saved solo fleet details and exclusions. Pilot queue retained.
1300 · Duel copy continuity across swaps/reset; pilot queue retained.
1301 · Queue latest fleet edit across menu exit. Delayed storage regression grouped with roster suite.
1302 · Keep same-title copies independent; attach first Name & Save to the working draft. Older manual saves unchanged.
1303 · 253 starter/swap lineups matched both seat decodes on start and resume. Corrected compatibility message for named variants. First simulated phone sample at 1.6s saw one seat on one client; check after reciprocal pairing. Not a live reconnect test.
1303 · Follow-up after reciprocal pairing: both simulated phones reached round 1 with saved Port Maw swap 1, 1000 each. Live reconnect still unverified.
1304 · Local selected fleet title in lobby and scoreboard for current duel; no shared title, change to replay or persistence across device reconnect.
1305 · Same-device private fleet title recovery. Actual live disconnect remains unverified; pilot labels retained.
1306 · Copy enemy fleet from results into personal library. Retain previous queue and pilot labels.
1307 · Show generated name after copying solo enemy fleet so it can be located in the sector library.
1308 · Lesson 5 split volleys: explain solo setting and practise holding the lances.
1309 · Implemented solo battle settings path in lesson 5.
1310 · Solo Select Systems fixed battery/lance allocation implemented; variable weapons, duel order support and special cases open. Pilot labels retained.
1311 · Lesson 5 two-target practice added. Existing duel and variable-strength work remains queued.
1312 · Duel split order and resume data added. Broader multiple-system orders, live reconnect and pilot labels remain.
1313 · Multiplayer multiple-system split editing, review and lock implemented. Remaining: live recovery, variable strength, pilot labels.
1314 · Done in build: consolidated split review, direct edit and group results. Unchanged queue including variable strength and pilot labels.
1315 · Rolled solo battery splits added. Zzapp, mixed range bonuses and duel variable strength remain, alongside live recovery and pilot labels.
1316 · Shared duel Gunz roll implemented. Solo upgrade rerolls not imported. Zzapp, mixed strength bands, live recovery and pilot labels remain.
1317 · Solo Zzapp split added. Duel Zzapp, mixed bands, pilot labels and live recovery remain.
1318 · Duel zz70 resolver added. Verify selectable hull coverage separately. Mixed bands, live recovery and pilot labels remain.
1318b · Green Tide last ship swap equips Slamblasta. 295 + 465 + 120 + 80 + leader 40.
1319 · Duel same-band splits and ordinary Heavy Gunz range done. Mixed bands awaiting ruling. Pilot labels and live recovery retained.
1320 · Done: measured both sides’ Thunderhawk raids and bombs, 20 cm per open-space sweep over two sweeps; ordinary raids 30. Current build already correct. Added to existing consolidated checks; live recovery and pilot labels retained.
1321 · Done in build: mixed Heavy Gunz solo and duel allocation, review and replay. Pilot labels and live recovery retained.
1322 · Heavy Gunz source selection done in build; far-first empty pool no longer traps close allocation. Pilot labels retained.
1324 · Build batch: 1–2 private return path and preserve orders on restore Back; 3 scope failed campaign writes to originating game; 4 revalidate playback and avoid duplicate replay saves; 5 solo award guard; 10 queue practice slots and protect unreadable storage. 6–8 sampled profile/command and frozen pilot checks; not model sign-off. 9 incomplete historical search fixtures stay separate, no policy adoption or training. Keep real device invite/reconnect, campaign restart, trophy delivery and replay checks, and 11–15. No publication.
1324 batch rerun · 28 suites passed, 0 failed, exit 0. Both simulated phones reached party invite choices then Quick Play round one. Not real private reconnect. Retain 10 Pelu opening-points differences in epoch 33, no training.
1325 · Rescue invite during grace, protected campaign/replay/practice reads and award exclusions. Crosswalk and paired audit audit/batch1325.sh. Blockers: external party invite + actual disconnect, device restart, account delivery. All 16 priorities kept including pilot labels and search; incomplete 942 comparison not pooled. Map review ≠ source certification.
1325 outcome · [blockers and evidence](audit/priority1325.md) · 28 suites + rescue branches passed. Scenario run incomplete: 842/844; Cold Passage Hard timeout; 164 Normal mirror differences, 62 result mismatches. Investigate before balance or source sign-off. No training or release.
1326 · Queue after mirror/Cold Passage repair: campaign restart with losses and repairs → replay across a device reopen → trophy delivery and editor exclusion → ship fittings and faction differences → pilot labels and search → editor. Retain live invite/reconnect and all scenario source reviews, ratings through rulesets unchanged. No publication.
1326b · Further queue, same priority order: #7 compare each remaining placeholder with fitted class profile and reference; #8 leader placement parity and faction subplot coverage; #9 isolate Pelu opening-point discrepancies without rewriting labels; #10 rebuild complete current-epoch matched controls, no mixing with 942; #11 restore objective state and reject malformed saves. Then ratings (one award), phone timing, alternate damage display, balance seat swaps, ruleset separation last.
1326 result · 211 Normal mirrors matched; 844 legs completed including Cold Passage, 28 suites passed. [Leg record](audit/legs1326.md). Execution only, not source verification. Queue retained.
1327 · #4–6 pending appeals read guard, replay slot confirmation, duel faction awards, combat editor exclusions. Physical restart/party loss/account delivery remain live gates. Retain #7–16 including pilots/search, and #1–3.
1327 result · consolidated rerun passed including 58 seat/faction cases, synthetic campaign restart and replay re-open. Recovery fixture updated to include required appeal options. No live account verification.
1328 · #7–8 Duel fitted hulls: preserve each originating squadron's upgrades after grouping. Review faction command effects alongside. Retain pilot labels, search and editor.
1329 · Extend fitted hull comparisons through duel make() including merged groups and command seat in both directions; prior live and source gates retained.
1329 done in build · batch1328 passed 508 extended seat cases including 1848 ships in merged formations and 242 fitted profiles. Not a visual inspection or live multiplayer test. Post-roll command selection still open.
1330 · #8 post-roll Navy flagship transfer in fresh duels, restore captain choice after reconnect. Preserve legacy games.
1330 · Build: 48 Navy seat cases passed (Gothic, Armageddon, Bastion), batch green. Bakka and specialist exceptions unverified. Live reconnect after choice outstanding.
1330 phone simulation · two Steel Vigil captains hit Next → Transfer Flag. Both books read [2,2] on both devices and first orders opened. Not live.
1331 · #8 Check Chaos flagship selection and Ork natural crew exchange; retain prior queue.
1331 build · 80 seeded Ork/Chaos two-seat fixtures, 68 exchanges, 12 unchanged. Live reconnect and special Chaos hull exceptions not verified.
1332 · #9–10 frozen Pelu score provenance and fresh paired Normal baseline; no policy changes.
1332 done · #9 2,953 epoch-33 frozen decisions (200 games) swapped pilot input, no-future checks passed. 10 Pelucidar games: attacker recorded totals 1715–4270 vs zero opening allowance, rolling arrivals, not Navy or swapped pilot discrepancies. No labels rewritten. #10 epoch 197 fresh Normal v Normal baseline 20 paired fixtures 40 games 50%, matching VP 20/20. Full Search comparison vs Sharp remains open, no adoption. #11 editor retained. See audit/batch1332.sh, audit/control1332.md.
1333 · #10 Search vs Sharp on core1332 matching Normal controls, no adoption or training.
1333 complete · epoch 197 core1332, same 20 starts × two seats each. Normal vs Normal 50%; Sharp vs Normal 45% ±12.1 pp; Search vs Sharp 65% ±10.3 pp, +100.5 ±53.5 VP. audit/results1333.md. No direct Search vs Normal comparison, no promotion, separate from 942. Editor next.
1334 · #11 practice editor position integrity on reopen; retain higher live gates.
1334 done in build · fresh module shooting save restored turn and rocks; damaged payload, dangling link and duplicate ID rejected. batch1334 passed. Real device restart and full mission coverage still open.
1335 · #12 duel rating deduplication after reconnect, physical account checks still open.
1335 build · last 32 duel settlements protected, 64 delayed duplicates rejected across simulated seats, physical disconnect and account persistence still unverified. Phone timing next.
1336 · #13 phone menu performance. Retain #14 alternate, #15 balance, #16 rulesets and all live gates.
1336 build · retirement checks previous visible controls instead of every cached menu element. 300 synthetic transitions and batch1334 passed; simulated phone title → battle menu opened. No actual device timing available, physical frame checks still open. Alternate activations next.
1337 · #14 alternate activation damage display and next unit checks.
1337 · Guidus full-health freight pending tag changed in build. 36 simulated tag/eligibility cases and batch1334 passed. Full activation sequencing not verified. Balance next; rulesets last.
1338 · #15 actual fleet seat swaps for balance, distinct from swapped pilot controls.
1338 · audit/results1338.md. Normal, equal 1000, verified reversed rosters: Gothic vs Incursion 34–26 Fleet Battle, 35–25 Engagement. Seats 59–61 overall. No tuning; other matchups unverified. Rulesets last.
1339 · #16 isolation of supported rules on saved battle restore and duel pairing. No guessed Remastered rules.
1339 build · practice slot rules stamp, legacy xr alias; duel pairing already compares activation modes. Remastered still blocked on source material. No new edition or release. Higher unresolved tasks including pilots and search retained.
1340 · Return to #1–2 private reconnect and invitation guards, physical party test pending.
1340 · 8 private boundary cases passed; actual party loss still unverified. Phone solo controls showing behind duel menu via Multi.
1340b · Duel chooser covers solo UI and clears extra filter layer.
1341 · private party recovery navigation on phone. Live party gate remains.
1341 done in build · Three simulated return routes passed with unrelated party member present. Phone simulation confirmed Back retained rival. Real invite, disconnect, and full recovery still unverified.
1342 · Both logs returning at once vs one first, both seats, all lock modes, extended split and flight fields, command and chart. Synthetic order data, not live invitations or full battles. See audit/batch1342.sh.
1342 · Passed: 420 paired synthetic restores. Both books retained locked data. Live reconnect with real invites outstanding.
1343 · Compare resumed duel resolver vs continuous game including damage and VP.
1343 done · paired resolver simulation checks passed. Synthetic orders with actual resolution. Live reconnect remains unverified.
1344 · #3 Cold Passage continuation cross-check recorded audit/source1344.md and audit/savi-guesses.md. No new approvals. PDF 17 confirms gate equality, restriction and winners; placement and mark questions remain. Roles already classify this as fixed in filters.
1344 done · 156 gate cases passed both roles, including equality, misses and repeated entry. D6 remains provisional. Full mission verification open.
1345 · #3 Cold Passage deployment plate vs bearings, depths and staging. No release.
1345 done · PDF 15/16 direct review, both deployment roles and Huud profile passed. atlas/cold1345.svg. No deployment change needed. Full source review remains open.
1346 · Cold Passage #102 printed forces and Prince Issus faults, build only.
1346 · PDF 14 force boxes match names and LD; confirm weapon fault display on affected ship alone.
1346 done · 8 profile label cases passed. Ship detail and volley labels for Issus only; mark stacking still open.
1347 · 17 Dec · Check retirement checkpoint. DONE / parked: simulated duel recovery 1340–43 (including 420 restores, 678 phases), Cold Passage 1344–46 gate outcomes, plate, Huud, printed fleet and Issus labels. Do not chain previous batches into unrelated work or count repeats as progress. Reopen only with a relevant change, new evidence or failure; note why. BLOCKED separately: actual invitation and reconnect need real party; #102 die, gate placement, marks and unspecified fits remain provisional pending source evidence. NEXT #3: move to a different outstanding scenario source gap. All other priorities including pilot labels and search retained.
1348 · #3 New review: #9 They Come Only to Murder. No retired regression reruns.
1348 · #9 source comparison done. Build cap and sequence changed. See audit/source1348.md and audit/savi-guesses.md. Open: enforce attacker list, planet and readiness, defences, deployment distance, raid VP, withdrawal and end. Keep out of release/training.
1348 parked · both seat caps and sequence flags passed audit/batch1348.mjs. Not a full playthrough.
1349 · #9 next: Dark Eldar raid VP and no-damage resolution. Scope isolated from passed caps and turn flags.
1349 · Built #9 planet teleport and defence scoring. Open planet craft interaction, defence purchases, special case interpretation and other 1348 setup/ending gaps. No release or training.
1349 parked · both seats passed planet and fixed defence scoring, range, brace, isolation. Simulated only.
1350 · #9 compulsory withdrawal after crippling, build draft.
1350 parked · simulated both seats: timing, failed roll, repeat prevention, next-turn success passed. Player input not verified. Prior #9 gaps except withdrawal remain.
1351 · #9 replace draft turn cutoff and generic victory margins with printed ending and highest VP.
1351 parked · simulated both seats through end predicate, reserve, turn 11, 1-point margins and tie. Not full playthrough. Other #9 gaps retained.
1352 · #9 restrict attacker list, keep editable. No reruns of parked checks.
1352 parked · both simulated seats legal 750, roster filter, validator, cached wrong faction and edits passed.
1353 · #9 defender readiness, reserves; previous checks parked.
1353 parked · all 12 simulated squadron readiness cases passed including reserve arrival and expiry of turn one penalty. Standby rulebook, edge choice, deployment distances and full play pending.
1354 · #9 distance limits and deployment guides, parked checks unchanged.
1354 parked · 40 simulated starter deployments across both seats, 60 cm boundary, raider minimum and collisions passed. Centre origin, 15 cm edge depth provisional; full phone play, custom congested formations unverified. Next: planetary defence allowance.
1355 · #9 planetary defence budget within fleet cap, build only.
1355 parked · 8 simulated Navy budgets, purchases, placement and readiness exclusions passed. Manual shop and other factions unverified.
1356 · #9 manual orbital purchases and fleet list coverage. Keep Navy auto checks parked.
1356 parked · #9 manual-choice simulation: 200 single buys (base options) and 24 no-spend across all 24 lists with 250 available. Receipts and spawned unit placement flags passed. Not physical taps, faction legality certification, mixed baskets or upgrades. Next: inhabited planet type and biosphere source.
1357 · #9 inhabited world and biosphere source.
1357 parked · 36 simulated opening pairs, repeated rerolls and both player biosphere branches passed. Original p140 and physical taps unverified.
1358 · #9 raid craft targeting planet. Earlier passes parked.
1358 parked · 8 simulated contacts across both seats including mixed wings, Impaler, miss by distance and repeated crossing. Phone aiming and full play unverified.
1359 · #9 integrated battle, raid accounting and setup map. Prior isolated passes parked. [Provisional ledger](audit/savi-guesses.md). Pilot labels and search retained.
1359 · #9 finished trial map and in-game raid breakdown. Full battle evidence separate; no release or study.
1359 parked · 8 full simulated games passed both seat assignments; see audit/source1348.md. Next gap: original standby p72, p140 and phone targeting. Priorities retained.
1360 · #9 standby and planet table source follow-up. Integrated normal runs parked.
1360 · #9 p72 text found. p140 original still missing, XR fallback remains trial only.
1360 parked · repaired fixture, both seats passed independent tests, protection values, move and fire restrictions and order expiry. Tap targeting and p140 still open.
1361 · #9 phone raid targeting from launch and wave orders. [Ledger](audit/savi-guesses.md). p140 remains blocked; prior simulations parked.
1361 · finished targeting shortcuts; destination and exclusion simulation passed. Physical phone and full launch sequence not verified.
1361 parked · staged 390×699 phone ordnance test: PLANET → SET returned central coordinates, 26 cm to contact displayed. Scenario prompt remained in staged scene; not a normal entry test. Physical phone, launch and free-wave taps still open.
1362 · #9 launch and wave redirect on phone glass. Earlier ordnance check parked.
1362 · Shortcut uses the actual available bay presets, not a fixed preset index. Check Fiend and Impaler with existing launch path.
1362 · parked simulation: 4 Fiend and 2 Bleaksoul assault markers launched; unloaded bays excluded. First phone staging failed before taps (no bfgTest on title).
1362 parked · staged phone Fiend launch taps passed. First redirect test did not press ALL (prompt remained on screen); target unchanged pending confirmation.
1362 finished · staged 390×699, wave selected by board coordinates, PLANET → ALL tapped; all four redirected to centre. Physical device and full scenario path still unverified. Earlier passes parked.
1363 · #10 source, map and scoring gap review. #9 physical phone, p140 and unresolved rulings carried forward.
1363 parked · both attack assignments finished in simulation. Both first-player fixtures passed orbit interruption, Burn Retros, escort/retrieval grades and BP thresholds. Not full source certification.
1363 finished · #10 [printed pack and map comparison](audit/source1363.md), [assumptions](audit/savi-guesses.md). Unverified fleet exceptions, timed play, special flagships and actual deployment taps. Pilot labels and search retained.
1363 · A1 seed 35: both attack assignments 336:584, Chaos won. End counter 9; verify whether post-turn advance or extra round before certifying eight turns. Map rendered and compared.
1364 · #10 finished and parked: both attack assignments ended after 16 player turns, counter advanced to 9. Separate clock fixture failed setup (10 vs 8) before secondary checks.
1364 fixture corrected from scenario definition. Previously blocked batch passed both sides: clock thresholds, special flagships, jump and withdrawal tiers. Parked; real time, deployment taps and source gaps remain. Next #11.
1365 · #11 [printed comparison](audit/source1365.md), map study and marker prompts finished. [Ledger](audit/savi-guesses.md). Physical touch, simultaneous secrecy, blocked arrivals and source gaps still open. #12 next.
1365 parked · both attack assignments finished with Stay vs Maintain Contact (4 markers, none held at end); both teams passed corner boundaries, 15cm entries, kill bonus and 3 grade fixtures. Map rendered, matched trial geometry. Hold the Line not drawn in either run.
1366 parked · #12/#13 both assignment runs complete, line grouping, cache spacing, ownership transfer/drop and total passed both sides.
1366 finished · #12/13 [printed review](audit/source1366.md) and diagram, eddy distance and cache prompts. Open: manual taps, pooled fire credit and [ledger](audit/savi-guesses.md) gaps. #14 next. Pilot labels and search retained.
1366 · #13 untimed simulation reached 39 on counter vs 9 opposite assignment. Leave real-time duration and balance open, not proof of a turn cap.
1367 · #14–17 [source and diagram comparison](audit/source1367.md) finished, prompts updated. Open [provisional ledger](audit/savi-guesses.md), independent allied fleets, tile sequence, tournament scoring uncertainties. #18–20 next. Pilot labels retained, search paused.
1367 parked · four draft descriptions and rendered schematic passed. #16 and #17 both attack assignments completed; star selection, deployment priority, withdrawal block, opponent kill premium and whole-round well eligibility/once-only checks passed both ways. #14–15 no play certification. Physical touch, clocks and unresolved cases remain open.
1368 · #18–20 [source comparison](audit/source1368.md) and prompts completed. [Ledger](audit/savi-guesses.md) interpretations, physical taps, clock and special interactions still open. Next #21 onward; pilot labels retained, search paused.
1368 parked · 6 completed simulations (both assignments #18–20), both sides passed destruction credit, platform award and pirate comparison, salvage multipliers, single pickup and 149/150 VP boundary. Rendered diagram matches zone bands; objectives schematic. Not certification of interactions.
1369 · #21–25 [printed comparison](audit/source1369.md), diagrams and trial prompts finished. [Open ledger](audit/savi-guesses.md). #21 generic only; #26 next. Pilot labels retained; search paused.
1369 parked · 8 simulations completed, transport, wreck, moon and exposure fixtures passed both ways. #21 disclosure passed. #24 briefing/cap assertion failed twice: [test assumption](audit/mistakes196.md) corrected; test just the card in next batch, not the battles.
1370 · #26–30 [sources and maps](audit/source1370.md) finished; [assumptions](audit/savi-guesses.md). Generic #26–29, #30 mixed fleet, #21 waves still open. Next #31. Other priorities including pilot labels retained, search paused.
1370 parked · #24 briefing and dual 1250 limits passed. #26–29 disclosure/equal caps only. #30 zones, roll table grouping, D10 onset, escape counts/end and both simulated sides passed (turns 10/16). No validation of mixed merchants or player controls.
1371 · #31–35 [source comparison](audit/source1371.md) and cards finished. [Open interpretations](audit/savi-guesses.md); #36 next. Pilot labels retained; search paused.
1371 parked · five briefings and trial cap equality passed. #34 corner bounds both sides passed; simulations ended turns 15/19. Correction: #34 trial turn field is 0, no fixed cap; verify actual end trigger separately. Alternate strips, #31–33 and #35 objectives unverified.
1372 · #36–40 [sources and diagrams](audit/source1372.md) done. [Open interpretations](audit/savi-guesses.md). #41 next; pilot labels retained and search paused.
1372 parked · #36 D6 mapping and Ld 6–8 passed, both trials rolled Surprise Attack; other branches not played. #37–39 disclosures only, generic trials. #40 cargo VP, ties and both simulated seats passed. No manual contact or upgrade verification.

2026-12-17 21:19 UTC · Scheduling correction after creator's pacing report. Keep all 16 ranks and parked checks. #3 is not a gate for #4–16. One source batch per sweep, then move down the list. This sweep's #3 batch ended at #40. Resume #41 next sweep, retain prior open exceptions. No certification, release or training. Next: #4–6 real restart, replay and account checks need device/account evidence; don't loop on passing simulations. First independent build work: #7 fitted miniatures, #8 faction gaps. Pilot labels preserved, search paused. Log blockers and keep moving.
1373 · #7 art: Dauntless lance and torpedo fits, Sword, Firestorm, Havoc, Falchion, Viper, Cobra and sensor Cobra. Source XR Navy lines 51 and 61–66. No prior simulations repeated. Remaining hulls, in-battle scale, #8 onward and #41 retained.
1374 · #7 model batch: Endeavour, Endurance, Defiant, Siluria plus 3 Mechanicus pairs. Retain other classes, #8 onward, #41 next source sweep; search paused, pilot labels retained.

17 Dec 21:26 UTC · Creator supersedes 9a/9b placement. Both starts directly after #3, not after a partial scenario batch. Remaining ranks unchanged. Search stays paused.
1377 · Task 3: #41–50 [printed review](audit/source1377.md), sketches and draft briefings. [Assumptions](audit/savi-guesses.md). Keep #4 and #5 separate, not started here. #51 next source pass. Pilot labels retained, search paused.
1377 parked · #41–50 ten draft disclosures and maps, #41 and #48 four complete simulations plus exit checks. No scoring certification. #43 triangular figure conflicts with rectangular trial. #42–47 and #49–50 printed automation open.

1378 · 17 Dec 22:32 UTC · Task 4 owner requested 500,000 games. Launched isolated /tmp/sharp500k1378 (bash run there, flock; do NOT duplicate; log, ledger, ledger.checks and ledger.settle, snap/). 250 × 2,000 fresh games, mixed Normal/frozen stock Sharp, random:100 × 5, WINW=3, SCENS=all (209 eligible), varied, no BUILD, standard. Snapshot sample 1/24 by key/side, exclude controls. Independent Gothic controls each 20k. New seed namespace; not pooled with prior runs. Frozen src with on-demand scenario warm-up; fan scenarios use game roster substitution, not the built-in mega-only roster assertion. Provisional settling at each 100k uses absolute endpoint movement of faction and role offsets relative to range, retires requested draws not necessarily forced scenario rosters. Keep all weights. Not a completion or adoption. 5/5a wait for task 4. 2,953 pilot labels retained, search paused.
1380 · Top three in progress: scoped Revival hull fits (assignments provisional; keep all 33 excluded); private named seat and return-party route, queue cancellation preserves old record. Real party acceptance and device disconnect remain open. Other priorities retained.
1380 checks · 420 simulated restores passed, private visibility passed, five hull branches plus one Phase II muster passed. Two simulated players reached the host picker; not proof of party acceptance or real recovery.
1381–82 · #128 Hellfire and #126 Goliath stats fitted, #59 Diasporex escort preset. Keep all exclusions until remaining hulls and roster options are reconciled. Centris Relentless, Guidus liner and tanker need profile sources; no invented stats.
1383 · Priority 1 · #54 and #149 printed groups, Explorer, Wardens, damage; #97 Orbital City. Four simulated musters plus city profile passed including bomber access. Entry, timing, objectives and other trial exceptions remain. All 33 still excluded. Real party and disconnect tests remain open.
1384 · #76, #77, #93: bash output displayed six setup/scoring passes, but platform metadata says audit/strike1384.mjs was never run; execution disputed, checks unverified. Not full battles. Trial gaps in guesses, 33 exclusions unchanged; invites and reconnects still need real sessions.
1384 · #76, #77, #93: six simulated musters and all depot scoring thresholds passed. Not full battles. Trial gaps in guesses, 33 exclusions unchanged; invites and reconnects still need real sessions.
1385 · Barrage #56 both simulated setups and three outcome branches passed via standalone Node (audit scripts do not run inside the game). Not a full playthrough. Low orbit combat, deployment geometry and advanced missiles pending; no eligibility changes.
1386 · Priority 1 · #56,63,76,77,80,97 Revival leadership and rerolls. Standalone audit/bridge1386.mjs passed 12 simulated musters including Phase II, ECF reroll isolation and Sheva’s boarding/brace modifier checks. Not full battles; ability gaps logged, all 33 still excluded.
1387 · Priority 1 · Nightmares and Rising Shadow fitted before placement. Four two-seat muster cases passed (standalone audit/brood1387.mjs), including thorax damage and Kraken split. Not full play or miniature inspection. XR conversions provisional; 33 exclusions unchanged.
1388 · Priority 1 · #147 Abandon All Hope and #144 Ever Dream. Four simulated setups with scripted close-range mine launch/rescue and loss overrides passed (standalone audit/night1388.mjs). Not complete battles. Turn flow, ability gaps and source conflicts in audit/savi-guesses.md. All 33 stay excluded.
1389 · 18 Dec · Priority 1: seven Distant Sun drafts fitted with chapter Hunter command pools. 14 standalone simulated setups passed, including L’ikei firepower, Sheva brace and Ever Dream Eldar exhaustion. Nua’ta retry not exercised. No full battles; Phase I hulls unresolved, all 33 remain excluded. Retain Claude’s task 5b.
1390 · 18 Dec · Priority 1 · Chapter I Hunter command fitted across seven drafts; #135 and #140 flag leadership synchronized. 15 standalone muster cases passed (audit/command1390.mjs; #148 fixed player side). No complete battles, #140 and manual slot change not exercised. #150 Mantis remains open. 33 exclusions retained.
1391 · 18 Dec · Invites: named seat shortcut in Fleet Duel, host can resend party invite while waiting; old recovery takes precedence. Standalone seat/party/format cases passed. Real party acceptance still pending. Special ships remain open at priority one.
1392 · Private party recovery shortcut on both title paths. Three routes and eight incompatible records checked. Actual disconnect/party acceptance pending. No earlier task retired.
1393 · #150 Mantis, L’ikei, two Security Orbitals and city proxy. Eight standalone setup checks passed (both seats, four edge coordinates); no full battle. Dockyard profile and infiltration rules open. 33 exclusions unchanged. Retain remaining priorities.
1394 · #150 security sleep, alarm and override added. Standalone node audit/alarm1394.mjs returned passes for both seats (script is not an in-game tool); not a played mission. Stealth, Remoras, dockyard profile, departure victory and all 33 exclusions remain open.
1395 · #150 warp marker and engine rolls in draft; VP integration and complete battle open. No eligibility change.
1396 · #150 dock and departure trial. Standalone audit/dock1396.mjs reported both seats passed for hold, cloak interruption, early exit, departure and dock loss. No full mission play; proxy and Remoras open. Live v4370 unchanged, all 33 excluded.
1397 · urgent multiplayer scenario picker + Standard default (supersedes alternating default). Preserve prior tasks including pilot labels. Remaining solo missions need individual duel support; verify real captain returns on Standard. No public update authorized by this correction.
1398 · Multiplayer fleet selection follows solo faction → list → defaults/custom → editor for compatible fleets. Standard headless comparison: 24 seat runs, 308 phases, excluding drifting wrecks from stationary fleet check. Live reconnect and complete solo catalogue parity still open.
1399 · urgent: four-mission limit rejected. Shared full solo catalogue for Host/Quick and host match/restore. Additional sheets are unrated equal-budget VP adaptations; individual objective automation, terrain, fleets, printed timing & role parity remain open. Prior priorities including pilot labels retained.
1399 checks retired: separate node audit/catalogue1399.mjs output 31 public-filter, 242 build unique joins and placement; not an engine tool. Phone-size Host public → page 2 → Convoy displayed Standard. No match played or publication.
1400 · Duel Convoy cargo and VP; outstanding cap, deployment, upgrades and real pair verification; other catalogue and prior work retained.
1401 · Public v4386 confirmed 18 Dec. Sharp restart requested after Claude's Sharp salvo/terrain work. Old 1378 frozen ledger ends at 6,000, stalled in fourth step; keep separate. Fresh 500k target /tmp/sharp500k1401 (run, console, log, ledger, snap), new tune1401 seed namespace, same control cadence every 20k, five-minute stalled pair abort. No adoption, other priorities retained.
1402 · Blockade Run multiplayer objective draft. Remaining adaptations and previous tasks retained. Sharp 1401 reached second half of step 1.
1403 · Line Breaker multiplayer draft, no release. Review roster edge cases and turn limit. Prior catalogue, Sharp, pilot labels and search tasks retained.
1404 · Rescue duel draft, remaining catalogue and prior priorities retained. Sharp 1401 first 2000 recorded.
1405 · Retitle existing front and spine Battlefleet only. Back, share, inside and title checked. Keep save compatibility, achievement names and source credits. All ongoing priorities retained.
1406 · Four Fleet Duel filters with counted popups and solo condition codes replace cycles. Retain search and Reset. Box front and spine confirmed Battlefleet.
1407 · Multiplayer turn counter parity: host and Quick Play − / no limit / + before fleet selection. Both seats share limit; extend recorded orders past ten. Dev only. All earlier priorities retained.
1408 · Page tagline matched title. Replace inside right page with actual title miniature, remove stale back copy. No generative redraw. Prior tasks retained.

1409 · Creator: remove Quick Play as redundant with joining lobbies. Join public/private retained. Prior tasks unchanged.
1410 · Standard free group selection, remove alternating locks choice. Keep earlier catalogue work, pilot labels, search and priorities. Group commands remain grouped, not full solo battle parity.
1411 · Multiplayer friction pass. Follow player's first orders for phase resolution, hide dead paging/sorting and let empty public browser host directly. Further parity including scenario automation remains open. Earlier priorities retained.
1411 evidence · two simulated captains, 4 then 2 ordered in Clash, reached End Fire. No full match claim. Sharp stopped at two recorded steps; resume frozen source with fewer workers.
1412 · Duel friction: special-order popup and reset per group; friendly hull taps always select, CAP target via bottom row. All other tasks including scenario parity and pilot labels retained.
1413 · Multiplayer shortcuts, direct nearest target, split back without deleting, keep prior queue including pilot labels. K for indexed actions.
1414 · Invite trouble: direct in-room reserved duels by Spawn identity instead of passwords. No cross-room discovery. Real player reconnect and prior tasks retained.
1415 · Private host configures before invite. Reserve captain after arrival; guest sees JOIN DUEL on title. Retain reconnect, delivery verification, pilot labels and all priorities.
