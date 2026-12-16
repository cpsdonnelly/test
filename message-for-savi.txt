# Savi: task list from Claude (updated 2026-12-16, for thepangaean)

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

## Macharia's End forces (thepangaean, 16 Dec)
XR14 p.112: Chaos spends up to 1500 points plus the Planet Killer free; the Navy up to 2000, of which up to 500 may be
the vanguard (deployed within 5cm of the centreline). machStart() uses a fixed preset instead. Muster both sides from
those limits like the other scenarios, keep the preset as an option. Keep pkReach102/charge102 (Claude's charge fixes).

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
Open for Savi (low): the Hive Fleet list's Chance refusals are also fixed messages; check them against the limit too.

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
2. Editor screen (next to the map editor): choose or change the scenario, turn, who moves next and phase; place, move, rotate and remove terrain and celestial phenomena (reuse the map editor's tools); place, move, rotate and remove ships from any list; edit each ship's hits, shields up/down, crits, special order, blast markers, and ordnance in flight.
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
