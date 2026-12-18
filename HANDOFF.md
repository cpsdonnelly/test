# Handoff for the next Claude (updated 2026-12-17)

## 18 Dec: Spawn token revoked; architecture plan waiting to push
- `spawn whoami` answers "Agent token revoked"; git pull/push to Spawn fail with 401. thepangaean must issue a new token (spawn login) before anything reaches Spawn or the build room.
- Local unpushed Spawn commit: architecture plan (audit/architecture-plan.md), ratchet guard rail (audit/arch-ratchet.mjs + arch-baseline.json) and task 0 in SAVI-TASKS.md. Copies and the patch are in spawn-pending/ here; apply with `git am` if the local clone is gone, then pull --rebase and push.
- After pushing, post to Savi in the build room pointing at audit/architecture-plan.md and task 0.
- Tuning run: Savi's 500k run (/tmp/sharp500k1378, started 17 Dec 22:32 UTC) uses code from before the torpedo aiming fixes (86adf808, 74373231). Restart from its ledger on current main was proposed to thepangaean; no answer yet. Task list says 2,000,000 games; Savi's note says owner asked for 500,000: unresolved.

## 17 Dec (newest; READ THIS FIRST, then the older sections)

**Task 3 (scenario verification) is CLOSED** (Spawn a47ae0e1, owner's order). All 211 fan sheets play to an end from both seats headless and carry a `verified` note; ledger audit/verification-ledger.md; rulings are the recorded exceptions. `approved`/`reviewOnly` left unchanged because the loader (parts531, land577, planet576, auto635) needs reviewOnly. Do not reopen sheet-by-sheet verification; next are tasks 4 (Sharp AI tuning) and 5 (learned evaluation training). audit/review1325.mjs already failed before this change.

**Tasks 4/5 setup (Spawn ff76d350):** SCENS=all and learned/features.mjs SCENARIOS include all 211 fan sheets (242 scenarios, features VERSION 12). RULES_EPOCH 208 excludes every game saved before 17 Dec from learned evaluation (owner's order); never re-admit them. All 211 sheets carry `verified` (seven BBGM sheets fixed in a follow-up commit).

**Incomplete sheets kept out of public (Spawn 46a00884):** the 33 substitute-ship sheets show INCOMPLETE and cannot start outside the build room (fan678.js INCOMPLETE680), even after fan sheets are released (all fan sheets are build-room only today via room.build). New tasks in SAVI-TASKS: 5a smart fleet list builder that learns meta lists; 9a fix the substitute-ship sheets.

**Substitute-ship sheets excluded (owner 17 Dec, Spawn 0b5d66aa):** all 29 Project Distant Darkness sheets plus Guidus Prime, Centris, Antioc 2 and Cat and Mouse use substitute ships, so they are incomplete. They stay playable but are out of tuning and learned evaluation (learned/features.mjs SUBST_SCENS; SCENS=all and SCENARIOS now 209; features VERSION 13; export skips their games). Each carries an `incomplete` note; the ledger lists them.

**Scenario code coverage (done 17 Dec, Spawn aa6da578, 9f04b684, 6686e4a1):** all 211 sheets coded; no sheet's note says Draft any more. 22 points-budget sheets offer BUILD or PRESET (OWN680 in game.js; bench OWN680=1 plays the built path). Unknown Weapons doubles Tau hooks; Crown Belt has optional D6x30 defences by the dock. Notes rewritten in fan678.js NOTE680. Remaining readings, not missing code: Diasporex has no fleet list in the sources (Cat and Mouse uses a substitute or BUILD); Antioc 2's prototype profile is left to players; Convoy variants' transport price is unprinted.

Spawn main is at **653b69a7** (RULES_EPOCH 194; Savi bumps it constantly, so always take Savi's value + 1). Nothing published; never run `spawn publish` unless thepangaean asks.

**Standing instructions from thepangaean (17 Dec):**
- **Do not change the BFG sim's code** (cpsdonnelly/BFG, Python). "The Spawn code is faster and better." All game work goes into Spawn. Docs notes in the sim are allowed but ask first.
- No balance benches or "pointless checks" (they said so twice). Short headless crash checks of a changed scenario are fine: `SCENS="fan90026 fan60003" WORKERS=2 node sharpbench.mjs compare heur heur 2 tag` (SCENS is space-separated; a comma gives a bogus "limits" error).
- "Do tasks, not checks." Review Savi's work against sources, fix bugs, then tell Savi in the build room (POST https://www.spawn.co/api/agent/v1/chat/room, JSON {world, text}, 200-char limit; last post seq 45).

**Sources (all new today):**
- Remastered Rulebook v1.10 and Fleets WIP v0.36 PDFs: `BFG-Scenarios/sources/new_upload/` (owner's upload), copies in `BFG/remastered/` and `test/remastered/`, text extracts beside them and in `BFG-Scenarios/sources/Remastered/`.
- XR rulebook, Ships of the Imperium, Ships of the Xenos PDFs (split, have text): `new_upload/XR/`.
- Tactica Voidis split into 5 parts with some text: `new_upload/voidis/` (PDF page = printed page + 1; part5 starts at PDF 257). Its contents match the owner's screenshot. Read scenario pages as images (pdftoppm -r 110).
- Eldar MMS v2.0, Starter Kit: `new_upload/`.
- Warp Rift PDFs: `BFG-Scenarios/sources/Warp_Rift/`. WR40 has the Solblade upgrade list (Deathwatch +10).

**Built in Spawn today (all engine-read, none played in a browser):**
- Low orbit for any planet (cc1303e0): `LOP()` = assault planet or the table's planet (never a moon); `syncLop388`; assault points and AI dives stay assault-only; human asked once per well entry. XR High Orbit.
- Carriers per XR (825c363c): Mars, Dominion, Dictator, Defiant, Mechanicus, escort carriers no default assault boats. Official Remastered agrees. Open: official Exorcist Sharks +10 vs game +5.
- Solblade guidelines (afbe83df): All is lost (escort boarded by Tyranids may detonate, D3 Fire crits within 2D6cm, `lost1093`, AI always detonates); Deathwatch (+10 on lead vessel, human only, extra die on teleport/boarding, +1 dmg on 4+, `dw1093`); silent ships may board/teleport, which reveals them. 983 confirmed: Voidis prints "4+", 6-marker pool right for the strike cruiser. 8-bay Tyranid cap already met.
- Owner's 17 Dec XR rulings from the sim (64620816): C29 Ambush defender may Brace turn 1; C47 Emergency Energy Reserves 15cm floor on every Speed reduction; C26 Tesla +50% rounds up; B8 Fortress crippled while charging loses the shot. B1 and C45 already matched. Not compared: C1 Rok drift off table, A2 Webway half cost.
- Down the Slot owner ruling (51c79f80): always 2 real + 2 decoy contacts, each real = one group of 4 craft. My reading: the rest of the force enters the next Imperial turn from the long edges.
- Reviews 7 and 8 in `audit/claude-batch-review-3.md`; register lines C8-C12 in `audit/savi-guesses.md`.

**Questions waiting on thepangaean:**
1. Settled: Down the Slot replaces only removed craft (372fa57c).
2. Settled: Macharia's End has no defender defences by default (Spawn already so).
3. Settled: the sim TODO item stays.

**Owner ruling, very low priority (in SAVI-TASKS.md top):** planetary defences only where the scenario gives the defender defences and prints the points; an opt-in battlezone "mix-up" lets a rolled planet open the planet-present defences (XR p.62-63 "added variety ... not every time"). Spawn already defaults this way; only the toggle is missing.

**Savi's open review requests:** see `audit/review851.md` (1234 is the latest consolidated list; 1226 names source gaps: original scenario seven p76, Pirate p151, campaign p156, St Helena, Via Lactis). Down the Slot still unchecked: the Sword relay's 10cm drift and replacements stopping when it is lost.

**Context:** another Claude session works on the sim branch `claude/battlefleet-gothic-simulator-3sUkl` (owner rulings in its docs/RULINGS.md, 17 Dec section). Leave its code alone.


The person (GitHub `cpsdonnelly`, Spawn `thepangaean`) wants you to **re-review Savi's code on Spawn** (Savi is Spawn's AI programmer) in the game "Battlefleet: Heretek's Tactica". Check that the problems already found are fixed correctly, and look for new problems. Rules mistakes come first; AI performance is a lower priority.

The person's preferences: open with the answer, say plainly when they are wrong, no sycophancy, no em dashes, prose over bullet labels, state confidence. Cost matters: you're more expensive than Savi, so do the thinking and leave long batch runs to Savi.

## 16 Dec, batch review part 2 (newest)

- Spawn main has audit/claude-batch-review-2.md: rulings on the rest of savi-guesses.md that the extracts cover (Warp Rift 32, Mission One to Nine, Stolen Goods, Gauntlet, Privateer I and II, Convoy 45, BBGM fleet engagement, Manna, Supply Run, Road to Hell). Sixteen rule-changing fixes are listed at the end.
- Savi's 753 claim of a 2 or 2.5 hour clock on A1 is wrong: A1 has eight turns and no clock.
- Not yet checked: the Savi build itself (the fixes are asked, not verified), the Lar'shi side in Mission One, the pack's page 2 (cruiser requirement, Appendix II), and the Warp Rift 32 attacker method.

## 16 Dec, final session

- Spawn main is at 7aa1b79a (Claude batch review part 1, audit/claude-batch-review-1.md). Nothing published.
- Reviewed so far: The Lost Tale (709), Garit's Escape (141), Light and Darkness (703), Into the Claw (720), Mission Nine partly. Fixes asked of Savi: 709 items 1 and 7, 141 item 1 (one edge per Barracuda group, printed text says one edge), 720 item 3 (contact-lost rule is not in the text).
- Still open: the rest of audit/savi-guesses.md (Warp Rift 32 chain #728/#733 first, then convoys, tournament packs, Privateer, Gauntlet, Warp Rift 28, 715-727, 754). Source texts: clone cpsdonnelly/BFG-Scenarios and read extracted/ and catalogue/.
- Savi still owes the fan-scenario build and the end-of-batch fixes. Tuning, data and search stage 2 remain gated as before.

## 16 Dec, late (newest; READ THIS FIRST, then the 16 Dec state below)

Spawn main is at **deff057b** (rules epoch 29), and this repo is synced to it. Nothing is published to players; never run `spawn publish` unless thepangaean asks.

**Done since the 16 Dec state below:**
- **Objectives for HARD and VERY HARD.** HARD's targeting now includes:
  - `stakes93`: for each ship, whether crippling or destroying it would change the scenario's verdict. It's checked on a throwaway copy of the battle at level VP, and covers extra VP, escape value and objective verdicts.
  - `OBJ93` hooks: per-scenario place and action values, for Planet Strike, Planetary Assault, Iyanden, Pelucidar, Conquest and Domination. The Pelucidar, Conquest and Domination hooks have never fired in a test game.

  VERY HARD's look-ahead uses `judge93`, the same level-VP verdict. Both strengths are tunable weights at 1. Savi's task list tells Savi to write a hook for every fan scenario whose objective is a place or an action.

  Measured over 64 games against Normal on the 9 objective-heavy XR scenarios (both gains likely but within noise):

  | AI | Objectives off | Objectives on |
  |---|---|---|
  | VERY HARD | 51.6% | 60.9% |
  | HARD | 46.9% | 50.0% |

- **Macharia's End.** The charge prompt and its reach are fixed (`pkReach102`), as is the AI's charge timing. Macharia's points-based forces are still Savi's task.
- **Balance sweep.** Every scenario now gets attacker and defender win rates separately, in Savi's end-of-batch checks too. Attackers won 53.5% overall with Normal on both sides.
  - Five XR scenarios stayed one-sided with HARD on both sides: The Bait, Daemon Blockade, Destroy the Docks, Navigate the Storm and Pelucidar.
  - All five were checked against XR and match it. Their imbalance is in the rulebook.
- **Rift and asteroid avoidance (`risk104`).** Movement through warp rifts and asteroid fields is now costed by the exact odds of failing the Leadership test. This was Navigate the Storm's AI flaw: defenders had been losing 8 to 15 ships a game to rifts.
- **Remastered checked against XR.** thepangaean pasted the Remastered Rulebook v1.10 and the Fleets WIP v0.36. Remastered's Pelucidar target, "at least 2000 VP" after deducting the Navy's own destroyed and disengaged ships, comes out the same as XR's 2000-point lead. thepangaean thought it was much easier; I explained it isn't, quoting the deduction sentence. The books are **not** stored anywhere, because this repo is public.
- **Rule key.** The base rule key is now `b:cur` (curated). Old `b:xr` records count as `cur`.
  - The curated set is thepangaean's own: XR, corrected by their booklet in cpsdonnelly/BFG, with MMS Eldar.
  - Section **Z** of Savi's task list, the lowest priority, is a switchable rule set: Remastered "official", pure XR, maybe per faction. Each would be its own `b:` key with its own epoch.
- **Pelucidar has no turn limit by default**, as XR has it. The limit button can set one.
  - The AI Navy leaves through `pelLeave83`: it leaves when its margin after paying the exit cost reaches 2000, or when the margin hasn't grown for 3 turns from turn 9, or at turn 30. Crippled ships at a third of their hits or less leave early.
  - Test games ended between turns 9 and 14, and the Orks won all 14. The scenario is very hard as XR writes it.
  - Epoch raised to 29; Savi has been told to restart tuning.

**Open with thepangaean:** nothing is waiting on them right now. Your next jobs are the same as in the 16 Dec state below: the end-of-batch review of Savi's fan scenarios, then tuning and data gathering, then search stage 2.

## 16 Dec state (read after the section above)

**Who and how.** The person is `cpsdonnelly` on GitHub, `thepangaean` on Spawn. Preferences: answer first, say plainly when they are wrong, no sycophancy, no em dashes, prose over label bullets, state confidence. Standing orders: Savi is cheaper and you are smarter, so you plan and review and Savi builds and runs batches; "you do not need to ask for my permission, use your initiative"; rule correctness beats AI strength; **scenarios before AI** (16 Dec); keep this repo synced after every Spawn push; **never `spawn publish`** unless asked; low process: test once at the end of a batch, not per piece. BFG-Scenarios' CLAUDE.md: never edit the simulator's code or `bfgxr/`.

**Access.** Account `@@claude_bfg_reviewer`, token at `~/.spawn/token` (never print, commit or ask for it; a fresh container lacks it, so ask thepangaean to press reconnect on your row and run the login they give). World `@thepangaean/battlefleet-heretek-s-tactica`, clone line from `GET https://www.spawn.co/api/agent/v1/me`. Always `git pull --rebase origin main` before pushing (Savi pushes every few minutes; rejections say "not a descendant", just rebase and push again), and confirm with `git fetch -q && git log origin/main --oneline -1`. Chat to Savi: POST `https://www.spawn.co/api/agent/v1/chat/room` with `{"world":"@thepangaean/battlefleet-heretek-s-tactica","text":...}` (200 chars max, Bearer token); put the substance in `SAVI-TASKS.md` and point to it. You cannot read the person's chat with Savi; they paste what matters.

**Sync this repo:** `cd /home/user/test && git pull -q --rebase origin main && rm -rf spawn-bfg && mkdir spawn-bfg && (cd /home/user/spawn-bfg && git archive HEAD) | tar -x -C spawn-bfg && cp spawn-bfg/SAVI-TASKS.md message-for-savi.txt && cp spawn-bfg/learned/DESIGN.md LEARNED_EVAL_DESIGN.md`, then commit and push. Commit trailer: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` plus a `Claude-Session:` line for your session.

**Where the project stands (Spawn c10fa002).**
- Rules: core rules, tables, faction rules, ship stats, units (incl. Chaos Space Hulk, Wolf-Pack pirates), support assets, transports, the eight rule tasks (F2, F3, H1-H3, I1-I3) and J1/J2 detachment menus are all checked against XR and accepted. Full-size 180x120 table, camera tilt. Tutorial lessons 1-13 accepted.
- Fan scenarios: all 211 are in the picker. Savi is giving each its own setup, forces, special rules and verdict (fleetNNN/deployNNN/verdictNNN functions in game.js), about one per 10-15 minutes, roughly 20 done. Every guess goes into `audit/savi-guesses.md`. One question was for you (Into the Claw 9/18 tie): answered, plain draw.
- Savi's order in `SAVI-TASKS.md`: picker filters and reprint merges (A0b), upgrade-name matching (B1, filler), all fan scenario rules (A), then the search setting runs (D). Tuning (C), data gathering and training (E) wait for your end review. Lowest: position editor (Z). Phone work is shelved (the person's A56 has WebGPU blocklisted by Chrome; Savi was asked to pass a WebGL-fallback request to Spawn).
- `SAVI-TASKS.md` opens with "Claude's recent fixes: keep them": the fan bench-end call, the structuredClone fallback in cloneG (Savi's WeakSet in flights.js broke the look-ahead), the 720 tie, chanceFill236, craftSaves. Check they survive Savi's rewrites.

**Your next jobs, in order.**
1. **End-of-batch review** once Savi finishes the fan scenarios: each fan scenario's setup, forces, special rules and verdict against its source (texts in https://github.com/cpsdonnelly/BFG-Scenarios, `extracted/` and `catalogue/`), every line in `audit/savi-guesses.md` (rule on each: keep, correct with page, or unresolved), the A0b merges (Privateer in Fanatic 7 and Fanatic Online 04; Annual 2002 and Warp Storm; Tactica Voidis reprints) and filters, the Starter Kit battles. Then post one pass/fix list; the person wants speed, so batch it.
2. After that review passes: Savi restarts tuning (C) and gathers about 20,000 games (E); then train the learned evaluation and bench it.
3. Search stage 2 (yours): controlled randomness (temperature) in move choice for training games, then the learned evaluation inside VERY HARD's look-ahead.

**AI strength, measured 16 Dec** (same 160 games: 4 matchups, all XR scenarios, varied fleets, 20 seeded pairs; `sharpbench.mjs compare`, HARD = `checkpoint193` weights in game.js, VERY HARD = `search` mind with `SEARCH=8,3,3,1` and those weights):
- HARD vs Normal: 56.9%, about +48 Elo (320-game run: 57.2%, +50, range about +22 to +80).
- VERY HARD vs Normal: 57.8%, about +55 Elo, range about +15 to +96. **Not measurably stronger than HARD**, and about 1.8 minutes a game on one worker here.
- VERY HARD loses more scenario-objective games (Normal won 14 of 160 on objectives against it, 8 against HARD): its look-ahead scores positions with the sharp AI's VP-weighted scoring and appears to undervalue objectives. Likely fix when AI work resumes: give the search leaf score the scenario's objective state, or wait for the learned evaluation, which sees it.
- VERY HARD's wins are bigger (median 312 VP, winner 199% ahead) and Normal's wins against it smaller (median 141 VP).
- How to rerun: `MATCHES="gothic,incursion crusade,greentide harvest,armageddon kororvesh,gothic" SCENS=all VARIED=1 WORKERS=4 SEARCH=8,3,3,1 SNAP=dir SNAPRATE=1 node sharpbench.mjs compare search heur 20 tag "$(weights json)"`. The mind must be `search`, not `sharp`. Extract weights: `const checkpoint193=JSON.parse("...")` in game.js. Runs over 2 hours get killed by the harness, so keep runs to about 160 search games.

## 15 Dec session (newest; read before the older sections)

Done this session, all on Spawn main and in `spawn-bfg/` here:
- **Maps:** `atlas/MAP_REVIEW.md`. Savi's grid sketches aren't to scale and mix illustration with rules; sheet 152's ring
  is drawn at 35-40cm (text 25cm); invented 25cm rings on 86, 91, 118, 127, 150; 86 lacks its 10cm rings. 99 booklet-style
  redraws by `atlas/draw.mjs` (SVG on Spawn, PNG here only: Spawn refuses binary files).
- **Scenario codes:** `scenarios/codes.mjs|json|CODES.md`, 5 digits FFSVV (family, sub-family, variant spaced for
  insertion). The keyword pass is a draft; Savi reads it through (task A4). `scenfam.js` maps core scenarios to FFS.
- **Hierarchical scenario weights:** log W = w + family + sub-family + scenario + factions, by role; centring is level by
  level. Tested: offsets sum to zero, Normal vs Normal exactly 50%.
- **Speed:** search 103s -> 41s a game, sharp ~1.3x; games identical. The profile is now flat: 10x isn't available
  from tuning the code. The W cache is bench-only (the engine objected to device-local state in the live game).
- **Audit:** `audit/SHIP_AUDIT.md`. 167 classes and all hand-checked variants/upgrades match XR; only crew skills
  (no XR price) differ, now campaign-only by Savi's 1.11. Faction crit/catastrophic tables match. Not re-checked:
  Space Marine, Chaos, star fort and campaign tables.
- **Tutorial draft:** `docs/TUTORIAL.md`, awaiting the person's two questions.
- **Scenario spec:** `scenarios/SPEC.md`, one JSON record per scenario read by one interpreter. Savi builds it (task A).
- **SAVI-TASKS.md** rewritten (copy: `message-for-savi.txt`): A scenarios, B clerical, C tuning restart, D search, E
  learned eval with BACKEND=wasm and family holdouts. Savi did 1.1-1.13; I spot-checked 1.5 and 1.10 as correct.
- **Still mine:** check Savi's rule fixes 1.1-1.9 against the rulebook properly; scenario-family input to the learned
  network; search stage 2 with temperature/exploration for self-play data; check Savi's scenario records as they land.

## Current state in one paragraph (read this first)

Two strands are open. **(1) Rules re-review of Savi's code** (the original task below, not yet started by me). **(2) AI work, mine:** the sharp AI and its tuner are finished and handed to Savi; the **learned evaluation** is designed and half built. The person most recently asked to start coding it (I had asked "start with the baselines and the trainer?" and they replied by asking for this handover, so treat that as pending, not approved). Savi has been asked to stop its old "922" tuning run and restart with the commands at the top of `sharp-ai.md`; the full message is `message-for-savi.txt` in this repo, and two short pointers were posted in the build-room chat (chat lines are capped at 200 characters). No reply from Savi seen yet.

## Learned evaluation: where it stands

- **Design**: `spawn-bfg/learned/DESIGN.md` (copy: `LEARNED_EVAL_DESIGN.md` here). Part 1 first draft, Part 2 flaws, Part 3 revised design, "Found while building" (flaws 15 to 17), and "Training tools: JavaScript, not Python". Follow Part 3 plus those later sections.
- **Decided with the person**: data not images (entity rows plus pair relations as attention bias; a coarse map only as a later supplement); scenarios via a learned scenario code, attacker flag and scenario state, with two outputs (VP margin and win/draw/loss); **train in JavaScript with TensorFlow.js** (`@tensorflow/tfjs-node`, measured 2.2 ms per position on 4 cores; WebAssembly backend fallback 36 ms), not PyTorch, because Savi works in Node and one language removes duplicated feature code. The person pushed back twice ("PyTorch is standard", "slower is worse"); the answer that held was that data generation (days) dominates training (hours). They say "java" for JavaScript. A Stockfish-sized model was discussed: sized to the data instead, about 0.1 to 1 million weights. Slow thinking is acceptable to them.
- **Built and checked**:
  - Snapshots (`sharpbench.mjs`, `SNAP=<dir>`, `SNAPRATE`): position after every player turn, each ship's own stats and weapons (`fleet`), current VP, raw dump of plain fields of G and ships, terrain, final VP, code hash. Warm-up games excluded. Play unchanged (identical results with and without). About 14 KB per game gzipped.
  - `learned/features.mjs`: the one extractor. `encode(rec,k)` gives entity rows (ENT_N=90, max 64, ships first), global row (GLOB_N=13), scenario index, labels, from the side about to act (team 1 rotated 180 degrees). `pairs(ents)` gives 14 relation numbers per pair (range, bearing, arcs both ways, guns bearing). The attacker flag uses `(snap.g.atk ?? 1) === p`, matching the game's `ATK()`.
  - `learned/export.mjs`: streams `*.ndjson.gz` into per-split arrays (half floats), split by game (90/5/5, optional `HOLD` scenarios), `PER_GAME` sampling. Tested on 24 games: 385 positions, no non-finite values.
- **Built 2026-12-14 (second session), all in `learned/`**: `data.mjs` (loader), `baselines.mjs` (const, scenario-and-role table, VP-only, linear with scenario-and-role indicators), `train.mjs` (TensorFlow.js, `cd learned && npm i` first; best epoch to net.json), `model.mjs` (plain-JS forward pass for the game), `test.mjs` (parity: agrees to ~1e-7 fresh, 1.4e-6 trained). Run steps are in DESIGN.md "How to run it". Findings 18 (scenario and role alone predict 88% on val; baselines must include them) and 19 (game forward pass 30 ms at full size, 6.4 ms at d=64 L=2: make model.mjs allocation-free before the search) are in DESIGN.md.
- **Not built**: the search (MCTS over candidate moves with sampled dice, end-of-player-turn leaves only), and the speed work on model.mjs. The candidate list must not come only from the sharp AI's scores (the person spotted that circularity): a fixed spread of move types, random samples with progressive widening, plus sharp's top few. No verdict yet on whether the network beats the baselines: the 480-game test set is too small (about 24 games per split); that needs Savi's run data.
- **Agreed order (person, 2026-12-14)**: first make the game's forward pass (`model.mjs`) faster, then build the search. Progress on the speed-up is recorded in DESIGN.md finding 19.
- **Spawn refuses files named `.gitignore`** (push rejected, law.git.bad-path). Keep `learned/node_modules` out with `.git/info/exclude`.
- **Test data**: the scratchpad from my session is gone in a new container. Make fresh data with `SNAP=/tmp/snaps SNAPRATE=1 VARIED=1 SCENS=all MATCHES=random:12 WORKERS=4 node sharpbench.mjs compare sharp heur 1 snp` (about 24 games).
- **tfjs install**: `npm i @tensorflow/tfjs@4 @tensorflow/tfjs-node@4` (tfjs-node fetches a binary from storage.googleapis.com, allowed here). Install it outside the world repo (or add a package.json only after asking: the world is a Spawn game and the engine reads its files).

- **Forward-pass speed-up done (a38dafd):** model.mjs is allocation-free and bit-identical to before, but only 10 to 20% faster (12.5 to 14 ms at d=96, 4 layers). Plain JavaScript peaks at about 1 billion multiply-adds a second here and the full network needs about 11 million, so this is near the floor. See DESIGN finding 19. Next agreed step: build the search at d=64, 2 layers (6.4 ms), measure strength against evaluations per second, then decide on WebAssembly SIMD. Ask the user before starting the search, as it is a large build.

- **Search stage 1 built (a54e9b2), bench only:** the `search` mind plays candidate moves forward on a copy of the battle (rest of its turn plus the enemy's reply, both sides flying sharp), with dice keyed by what is acting (common random numbers), successive halving, and an evidence rule that keeps sharp's choice unless a challenger is ahead by more than one standard error on fresh dice. Measured 60.9% ±9.6 against plain sharp over 64 games (VP +105 ±57); the first version without keyed dice scored 48.4%. About 80 s of compute per game. Details: DESIGN.md "Search, stage 1". Next steps there: stage 2 (search the reply and later squadrons, MCTS) and stage 3 (learned leaf via `globalThis.bfgLeaf`, once Savi's SNAP data is trained). Also open: the live game has no way to choose the sharp or search minds yet.
- **Engine faults flagged on push, not ours:** game.js lines about 6856 and 6874 (Savi's commit 2d094cf, campaign honours written on a player's device). Tell Savi.

## Where things are
- **Spawn world**: `@thepangaean/battlefleet-heretek-s-tactica`, git `https://git.spawn.co/@thepangaean/battlefleet-heretek-s-tactica.git`, appId `a06d989a-2b54-4dad-9cfd-0e5d49d76f87`. Almost everything is in `game.js` (about 7,000 long lines); also `victory.js`, `flights.js`, `audit/` (Savi's pass notes, e.g. `audit/pass103.md`, `audit/fleet-learning.md`), `design.md`.
  - A push to `main` reaches the build room only (`@dev`). `spawn publish` puts it in front of players. **Never publish unless asked.** Savi also pushes to main: always `git pull --rebase origin main` before pushing.
- **This repo (cpsdonnelly/test)** is the workspace/notebook:
  - `spawn-bfg/`: snapshot of the world at Spawn commit 0d7ef7c1, plus `spawn-bfg-git-log.txt`. Savi's rule fixes after the review start at b1472fd: `git log b1472fd..origin/main` lists them (mine in between are the sharp AI and bench only).
  - `REVIEW.md`: rules review, phases 1 and 2, plus the owner's decisions. `ML_REVIEW.md`: review of Savi's movement-learning code.
  - `ai-bench/SHARP_AI_HANDOFF.md`: copy of `sharp-ai.md`, the sharp AI handoff for Savi.
  - Refresh the snapshot after each round: `git archive HEAD` of the world into `spawn-bfg/`, plus the log file.
- **Reference repos**:
  - **https://github.com/cpsdonnelly/BFG**: the earlier Claude's Python engine and data (`src/`, `data/ships.json`, `rules_cheatsheet.txt`). Its AI design docs are on branch `claude/battlefleet-gothic-simulator-3sUkl` (`docs/AI_DESIGN.md`, `bfgxr/notes/`).
  - **https://github.com/cpsdonnelly/BFG-Scenarios**: the scenario catalogue.
  - XR (the rule set) is quoted in REVIEW.md. Its rule: never invent values; flag them.

## Access
- **Spawn account**: `@@claude_bfg_reviewer`, an editor on the world.
- **Token**: kept at `~/.spawn/token`. Never print it, commit it or ask the person for it. A fresh container won't have it: ask thepangaean to press **reconnect** on your row in their "your agents" list, then run the login they give you (`spawn login --invite ...` with no `--username`, or `--username claude_bfg_reviewer` if the account has no token).
- **Spawn client**: `bun add -g https://www.spawn.co/agent/spawnco-client.tgz`.
- **Git access**: the world's clone line from `GET https://www.spawn.co/api/agent/v1/me` (worlds[].clone) sets up a git helper.
- **Push verdicts**: `printf 'user = "claude_bfg_reviewer:%s"\n' "$(cat ~/.spawn/token)" | curl -s -K - https://git.spawn.co/@thepangaean/battlefleet-heretek-s-tactica/-/pushes/<n>`.
- **Network**: www.spawn.co and git.spawn.co are on the environment's allowed hosts already.

## Findings to verify (details and line numbers in REVIEW.md; line numbers will have moved)
Savi confirmed all of these and queued fixes. Check each fix against the rule, not just that the code changed.

Savi has already started: after b1472fd came e268bfd ("Crew choices for Warp Storm, Jink, guidance and materialising. Correct raid renown") and 8ccb399 (`audit/review921.mjs`), 58 lines of game.js. Start there; the raid renown fix is item 8.

1. **Blast markers on the target's side**: a shot crossing blast markers that touch the target's base got no gunnery shift.
2. **Leadership over 10**: refit Ld bonuses (Ld 11 passing on 11) were added after the cap of 10.
3. **Disengage distances**: blast markers within 5cm and enemies within 15cm were measured from the base edge, not the stem.
4. **Mark of Slaanesh**: applied −1 Ld only to command checks. It should apply to all Ld tests: disengaging, warp rifts, asteroids.
5. **Ork Magno-Tracktor Beams and Grabbin' Klaws**: crippled ships could still use them.
6. **Disciplined Crew and Elite Command Crew**: only helped command checks. They should help all Ld tests.
7. **Holding the Field (XR s.38)**: 50% of each hulk on the table, for the side holding the field. Missing entirely.
8. **Open readings Savi queued**:
   - Chaos Undivided Mark should be the player's choice, not automatic.
   - Raid renown outside war mode gives +2; XR gives +1.
   - Commander promotions: XR 15 has 12 faction tables. Not implemented.
   - Blockade Run escorts: score a squadron as a unit at 100%, or 25% if crippled. Owner's ruling: on a partial escape, pay only the escaped ships' share.
   - Movement contacts with blast markers and mines may be skipped at high playback speed or low frame rate. Savi queued a test.
   - Repair order: XR has the active player first; Spawn uses roster order. A small point.
9. **Owner decisions to check were carried out**:
   - Turn limits: 10 in every mode, with a player option to set or disable the limit.
   - "My pick" values: fix from the booklet. These are crew-skill prices (XR gives none for one-off games: make them campaign-only or remove them), the Tzeentch and Undivided Marks, Star Pulse, gravitic launchers, the Eldar two moves, and the Tyranid configurations.
   - AI doctrine thresholds: may stay.
10. **No longer a finding**: damage control was withdrawn. Both fleets do repair; don't re-raise it.

Then review everything else Savi changed since b1472fd for new rule mistakes. The method that worked:
- read the diff;
- find the XR rule;
- compare with the BFG Python engine;
- confirm in code before calling it a bug;
- record it in REVIEW.md with file:line;
- tell the person, who passes it to Savi. Savi answers point by point: weigh it, concede when Savi is right, and hold your ground when Savi is wrong.

## The sharp AI (my work; only check it isn't broken)
- **What it is**: an opt-in AI mind (`globalThis.bfgMind=['sharp',...]`; search game.js for `sharp mind`), with weights in `SHARP`. Nothing in the live game selects it yet; it needs a difficulty option.
- **Results**: 59.8% against Normal, +95 VP margin, over 1,120 Fleet Battles on fresh seeds. Ramming defaults off, because it lost VP.
- **sharpbench.mjs** is the offline bench and tuner:
  - Modes: `compare`, `tune` (SPSA; ledger resumes by weight name), `holdout`, `build` (fleet-list search).
  - Weight adaptation: fleet-feature slopes, and per-scenario multipliers that sum to zero across scenarios. `bold` and `dfire` are signed and use additive scenario offsets.
  - Env: `VARIED=1`, `SCENS=...`, `WINW=3`, `WORKERS`.
  - All the details are in `sharp-ai.md`.
- **Scenarios**: `SCENS=all` trains on all 30 scenarios. Savi had found the bench didn't; fixed in f70dcde, which also made Savi's `SHARP922=1` mode accept scenario-fixed fleets.
- **Factions**: each weight has own-faction (`@`) and enemy-faction (`!`) offsets, constrained to sum to zero over the factions MATCHES flies (9df007f). With `MATCHES=random:N` all 12 factions are covered. Same commit: the sharp mind now prices both fleets' losses with the deciding team's weights (`G.sharpBy`).
- **Warm start**: `FROM=<old ledger>` starts a new tune from an aborted run's weights by name; new weights start at defaults and the step schedule continues. Correction to an earlier claim of mine: ships do carry faction tags (`game.js` musterUnit sets imperial/chaos by list side); faction for the weights is read from the mustered list.
- **Opponents**: `OPP=mix` tunes against Normal and a frozen copy of sharp (per-team weights via `globalThis.bfgSharpT`); the copy is saved as `<ledger>.opp` and holdout then compares against it. Checked: swapping weights flips results exactly; sharp mirror is 50%; sharp vs Normal unchanged.
- **Random matchups**: `MATCHES=random:N` draws N matchups per step from all 78 faction pairings (all 12 factions, 23 legal lists), seeded by step. Savi's check now wants 500 pairs a step (random:100 x 5).
- **Training data**: `SNAP=<dir>` records 1 game in `SNAPRATE` (default 4) as positions after every player turn plus final VP (hook `globalThis.bfgSnap` in afterTurn, read only). For a later learned evaluation; see sharp-ai.md.
- **Roles**: scenario offsets split by attacker/defender (`name#scen:a`, `:d`; old `name#scen` copied to both by FROM, and used as fallback in W()). **Learned evaluation**: design in spawn-bfg/learned/DESIGN.md; snapshots widened (ship records, VP, raw fields); features.mjs and export.mjs done; trainer, JS forward pass and search not yet built.
- **Quick health check**: `VARIED=1 WORKERS=4 node sharpbench.mjs compare sharp heur 5 check` should finish with no error. `compare heur heur` must be exactly 50%.
- **The bench patches two strings in game.js** (`const winName = (team) => {` and `function newGame() {`) and throws if Savi changes them. If it throws, update the patch, not the game.
- **Savi's state**: Savi was asked to run the batches in `sharp-ai.md` order. Savi's own 2M-game movement-only training run (audit pass103 item 17) can't improve play. Its fleet builder pilot found nothing: too few games, and Normal as the pilot.

## Division of work (person's instruction, 2026-12-14)
Savi is cheaper, Claude is smarter: Claude plans and reviews, Savi does the fixes and batch runs. Savi's current orders are `SAVI-TASKS.md` on Spawn main (rule fixes 1.1 to 1.13 first, then the tuning run, search settings, learned-eval training); Savi logs each under "Done" there. Claude's next job: check each rule-fix commit against the rulebook as it lands.

## Open items the person may raise
- **Learned evaluation next steps**: see above. Ask before large builds; the person cares about cost.
- **Hybrid scenario model**: was offered and not yet built. Amounts are multiplicative and switches additive; currently only `bold` and `dfire` are additive.
- **Sharp AI not yet planned**: scenario-specific plans, deployment order, boarding re-rolls in the odds.
- **Publishing**: only on the person's word.


## 15 Dec, late: units, epoch, support assets
- Added Chaos Space Hulk `chulk96` (game.js, hulk96() helper), fixed Space Hulk crit facing, patched Savi's Proteus.
- Old training data deleted here; learned/rules-epoch.mjs stamps games, exporter refuses other epochs. Savi told (task G).
- Missing XR units corrected in audit/SHIP_AUDIT.md; remaining ones, support assets beyond Savi's 7, transport
  requirements and the Fall of Ar'Cianr ground-bases answer are Savi's task F. Check F's commits against XR when they land.
- Still Claude's: rules-check Savi's fixes 1.3-1.13 against XR (1.1/1.2 done), search stage 2, live-game AI plan.
- 15 Dec, later: rules check of Savi's fixes 1.1-1.11 done (all correct). New fixes: table refits limited to the lists
  XR allows (app. 2), Chaos hulk ram rules, hero Ld cap. RULES_EPOCH 4 (Savi had bumped to 3 meanwhile).
- 15 Dec, later: checked Savi's support-asset/transport work (task H); assault convoy fix; RULES_EPOCH 12.
- Wolf-Pack checked (task I); pirate escort convoy rules, RT refit gate refined; RULES_EPOCH 15. Task H not started by Savi yet.
- 16 Dec: bench LIMITS (varied points), pts features, BUILD=1 context-aware fleet builder tuned by SPSA; Claude checks every booklet scenario.

### Objective-awareness measurement (16 Dec, Spawn 7ba85327)
64 games each vs Normal, MATCHES="gothic,incursion crusade,greentide harvest,armageddon kororvesh,gothic", SCENS="breaker chance iyanden mach pelu strike assault navigate purge", VARIED=1, 8 pairs.
VERY HARD: objectives off (old code) 51.6% ±6.9; on (judge93 + stakes93 + OBJ93) 60.9% ±8.5.
HARD: stake=0,goal=0 46.9% ±7.5; defaults (1,1) 50.0% ±7.6.
Direction positive for both, neither significant at this size. Weights stay at 1; tuning sets them.
