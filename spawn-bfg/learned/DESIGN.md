# Learned evaluation: design (Claude, 2026-12-14)

The document has three parts: the first draft as written, the flaws found when reviewing it, and the revised design that the code follows. The first draft is kept so the reasoning can be checked.

## Part 1. First draft

**Goal.** A function V(position, scenario) that predicts, for the side about to act, the final VP margin and the chance of winning the scenario. A later search AI uses it to score where candidate plans leave the board. It doesn't replace the rules: dice odds and shooting stay exact in the sharp AI; V judges positions.

**Data.** Positions recorded by the bench with `SNAP` (sharpbench.mjs): the board after every player turn, plus the final result.

**Input as entities, not images.** Each ship, ordnance marker, blast marker and terrain piece is one row of numbers. Coordinates, headings and arcs are continuous, and an image fine enough to show a 15cm cutoff or a broadside arc would be mostly empty.

**Ship features.** Side, position, heading, hull, shields, crippled, braced, special order, crits, escort or capital, class stats (speed, armour, turrets, guns per arc: battery strength, lances, range; torpedoes; launch bays), faction and points.

**Relations between pieces.** For each pair: range, the arc each sits in from the other's point of view, and the guns each can bring to bear on the other at that range.

**Scenario.** A learned code for each scenario, plus turn and turn limit.

**Network.** Entities, then a small MLP each, then 3 to 4 attention layers whose attention scores take a bias from the pair relations, then pooled per side, then two heads: the final VP margin as a fraction of fleet points, and win/draw/loss.

**Training.** PyTorch on exported arrays, 90/10 split, Huber loss on margin, cross-entropy on result.

**Inference.** Weights exported to JSON and a plain-JavaScript forward pass in the game.

**Success.** Lower prediction error than the current VP margin alone, then more wins when the search uses it.

## Part 2. Flaws in the first draft

1. **The labels depend on who played.** The training games are sharp (perturbed) against Normal or a frozen copy. "This position led to a win" means a win between those AIs, and Normal's mistakes make sharp's positions look better than they are against a strong player. The search needs the value under strong play by both sides.
2. **Positions from one game are near-duplicates.** About 20 positions per game share one result. A random split by position puts the same game in training and test, so the test error looks better than it is.
3. **Features computed twice drift apart.** If Python computes features from the saved JSON and JavaScript computes them again in the game, any difference makes the live AI use a slightly different input from the one it was trained on, and nothing reports it.
4. **Class stats come from the code, not the data.** Looking up a ship's guns in today's class table gives wrong features for games recorded before a stats correction, such as Savi's blueprint fixes this week.
5. **Scenario state is missing from the snapshots.** Without current VP, attacker or defender role, runner and objective flags, and scenario counters like bombardment points, the network can't learn scenario play. The scenario code alone only says which scenario it is.
6. **Destroyed and escaped ships disappear from the board** but count in VP. Without current VP as an input, a won position and a lost one can look alike.
7. **When positions are recorded vs when the search evaluates.** Snapshots are taken at the end of a player turn. If the search scores positions mid-turn (after movement, before shooting), it asks the network about a kind of position it never saw.
8. **Mirror symmetry isn't used.** The table is the same rotated 180 degrees. Without using that, the network has to learn each pattern twice, once per side.
9. **Margins vary with fleet size.** A 500-point scenario and a 1500-point one give margins on different scales.
10. **There's no baseline to beat.** A transformer that loses to "current VP margin" or to a linear model on a few features isn't worth its cost, and the draft has no such check.
11. **Data from different code versions is mixed** without a way to tell which rules a game was played under.
12. **Prediction error isn't the real test.** A network can predict outcomes well and still guide the search badly, for example if it's accurate on typical positions but wrong on the unusual ones the search tries.
13. **Speed in the game.** A search may evaluate thousands of positions per decision. Pair relations over 40 pieces with d=128 attention in plain JavaScript could take tens of milliseconds each.
14. **Generic dumps of game state include noise.** Saving every plain field (needed for flaw 5 without hand-coding each scenario) also saves animation timers, random seeds and counters with no meaning, which the network might latch onto.

## Part 3. Revised design (what the code follows)

**Perspective and symmetry (flaws 8, 9).** Every position is encoded from the side about to act. If that's team 1, the board is rotated 180 degrees (x and z negated, headings turned by pi), so "our" side always deploys at the same edge. The margin target is (our VP − their VP) ÷ (total points of both fleets at the start), which puts every scenario size on one scale. Augmentation: also mirror left to right, swapping each ship's port and starboard features.

**Snapshot contents (flaws 4, 5, 6, 11, 14).** Each saved game now also records:
- a static record per ship taken at the start of the game: class, side, faction, kind, speed, armour (prow and other), turrets, shields, hull, points, and its weapons as recorded on the ship (arc or arcs, range, battery strength, lance strength, torpedo strength, launch bays). Features come from this record, never from the current class table (flaw 4).
- the current VP of both sides at each snapshot (flaw 6).
- every plain number and true/false field of the game state and of each ship, as a raw dump (flaw 5). The trainer doesn't feed the dump straight into the network (flaw 14): `learned/fields.mjs` keeps a list of fields chosen from it after checking that they vary within games and are scenario state, not timers. The dump is kept so fields can be added later without replaying games.
- the code fingerprint of game.js (flaw 11). Training can then exclude data recorded before a rules change.

**One feature extractor (flaw 3).** `learned/features.mjs` is plain JavaScript with no game imports: snapshot in, arrays out. The exporter uses it to write training arrays, and the game will use the same file for live inference. Python only reads the arrays and never computes features. A parity test checks that the JavaScript forward pass matches PyTorch on the same inputs.

**Version 15 (27 Dec).** Added the mission as it stands, objective markers, each ship's stake in the mission, damage counts, upgrades and Marks (`learned/upgrades.mjs`), Leadership, rerolls, reserves and a no-limit flag. The budget is 128 pieces and only blast markers can be dropped. Rows are 536 slots, mostly 0, so the export stores the filled ones (`ents.f16`, `cols.u16`, `starts.f64`). A global slot says whether a record saved the mission facts. In a live search copy, a ship's stake is the one from the start of the search.

**Entities (target 64 per position, always retain all live ships, padded with a mask).**
- Ships alive and on the table, from the perspective side: ours or theirs; position ÷ half-table; sin and cos of heading; hull fraction; max hull; shields now; shields down; crippled; braced; escort; squadron ships alive; special order (one-hot); crits (multi-hot over a fixed list); low orbit; fixed; class stats from the static record; guns per arc (battery strength, lances, maximum range); torpedoes; bays; points ÷ fleet points; faction (one-hot); kind (one-hot).
- Torpedo salvos and attack-craft waves: side, position, heading, strength.
- Blast markers: position.
- Terrain: kind (one-hot), position, radius or half-lengths and rotation.

**Pair relations (attention bias).** For ship pairs: range ÷ 60cm; sin and cos of the bearing of j from i; the arc j sits in from i (one-hot over front, left, right, rear); the arc i sits in from j; battery strength and lance strength i can bring on j at this range through that arc. Other pairs get range and bearing only. These go through a small MLP to one bias per attention head. This is where BFG's geometry enters, computed exactly.

**Global token.** Scenario (learned code); turn ÷ limit; turns left; our VP and their VP ÷ fleet points; our and their fleet points ÷ total; the chosen scenario fields; the players (flaw 1, below).

**Who played (flaw 1).** The global token includes a learned code for each side's player: sharp, Normal or frozen sharp. At use time both are set to sharp. The network then learns how the result depends on the players and can be asked about strong play, instead of averaging over weak and strong. Self-play data from the search AI, once it exists, replaces this data's role.

**Network.** Entity MLP to d=96, 4 attention layers with 4 heads and the pair bias, pooling per side (mean and max) plus the global token, then two heads: margin (Huber loss) and win/draw/loss (cross-entropy). About 400,000 numbers. Positions per game are sampled, not all used each epoch (flaw 2).

**Splits (flaw 2).** By game, never by position: 90% train, 5% validation, 5% test, chosen by a hash of the seed key. A second test holds out whole scenarios and factions, to see how far it generalises to scenarios it never trained on.

**Baselines (flaw 10).** Report test error for (a) current VP margin only, (b) a linear model on 20 hand features (fleet strength alive per side, crippled counts, turns left, VP), (c) a small MLP without attention, (d) the full network. The network is only worth its cost if it beats (b) and (c) clearly.

**Evaluation timing (flaw 7).** The search scores positions only at the end of a player turn, the same moment the snapshots are taken. Mid-turn positions are not evaluated until data for them exists.

**The real test (flaw 12).** Search with this network against the sharp AI on the bench, paired seeds, sides swapped. Prediction error only decides whether that test is worth running.

**Speed (flaw 13).** Pair relations are computed once per position, attention costs 4 layers × 64² × 96, about 1.6 million multiply-adds, which is about 2 to 5ms in plain JavaScript. That allows a few hundred evaluations per second. If the search needs more, the fallback is a smaller network (d=64, 2 layers) or batched evaluation on WebGPU.

**Training tools.** PyTorch on the exported arrays, run where there is compute (Savi's machine or a person's). Weights are exported as JSON for the JavaScript forward pass.

## Found while building

15. **Stored pair relations would be too big.** 64 × 64 pairs × 14 numbers per position is about 230 KB, and 10 million positions would be terabytes. The exporter stores only the entity rows (half floats, a few positions sampled per game, `PER_GAME`), and the trainer computes pair relations from each row's geometry columns. That brings back flaw 3 for the pair relations alone, so `pairs()` in features.mjs and the trainer's copy get a parity test.
16. **Attacker and defender.** The tuner's scenario offsets are now split by role (`name#scen:a` and `:d`), and the network's global row carries "we are the attacker". The scenario code plus that flag lets it learn each role separately.
17. **Warm-up games.** Each bench worker plays one throwaway game per scenario before the counted ones. They're excluded from the saved data.

18. **The scenario alone predicts a lot.** On a 480-game test set, the scenario plus "are we the attacker" predicted the winner of the validation games 88% of the time, because some scenarios are nearly always won by one role between these AIs. A network that sees the scenario code beat a linear baseline that didn't, which said nothing about the network. The baselines now include a scenario-and-role table (`scen`) and give the linear model scenario-and-role indicators. Judge the network only against those.
19. **The game's forward pass is slower than estimated, and plain JavaScript is near its limit.** model.mjs took about 30 ms per position cold and 15 ms warm at the full size (d=96, 4 layers, 357,000 weights; 24 entities on average), and 6.4 ms at d=64 with 2 layers (96,000 weights), against the 2 to 5 ms estimated in Part 3. The rewrite to flat buffers, 64-bit weights, cached transposed weights and contiguous attention heads gives bit-identical outputs and is only 10 to 20% faster (12.5 to 14 ms warm). The reason: the full network does about 11 million multiply-adds per position, and a bare multiply loop in Node on this machine peaks at about 1 billion a second (measured: 978 million for 64-bit, 1,071 million unrolled, 531 million for 32-bit arrays). So scalar JavaScript cannot go below about 11 ms at this size; the code is now within about 20% of that. The remaining levers, in order of cost: (a) a smaller network, chosen by strength against speed on the bench (d=64, 2 layers is 6.4 ms); (b) WebAssembly SIMD for the matrix products, 4 lanes of 32-bit floats, likely 3 to 4 times faster, at the cost of a hand-written kernel and a second parity check; (c) WebGPU in the browser, only worth it for much larger networks or batched search leaves. Recommended: build the search first at d=64, 2 layers, measure how strength grows with evaluations per second, and only then decide whether (b) is worth it.

## Training tools: JavaScript, not Python (revised 2026-12-14)

Training is in JavaScript with TensorFlow.js, replacing the PyTorch plan in Part 3, so the trainer, the exporter and the game share one language and one feature extractor, and Savi's Node toolchain runs all of it. TensorFlow.js works out the backward passes, so no hand-written gradients.

Measured on this machine (4 cores), one training step of the planned network (64 positions of 40 entities, d=96, 4 attention layers with pair bias, Adam):

| Backend | ms per position | One pass over 2 million positions |
|---|---|---|
| `@tensorflow/tfjs-node` (native TensorFlow library, multi-threaded) | 2.2 | about 75 minutes |
| `@tensorflow/tfjs-backend-wasm` (no native code, one thread) | 36 | about 20 hours |
| `@tensorflow/tfjs` plain JavaScript | 153 | about 3.5 days |

`tfjs-node` is the trainer's backend; it downloads a prebuilt TensorFlow library on install (Linux and Windows x64, and Macs; check on Savi's machine). The WebAssembly backend is the fallback where that fails. TensorFlow.js is stable but in maintenance mode: fine for this, and the network itself is plain weight arrays, so nothing locks it in.

**In the game,** the network runs as a small hand-written forward pass in plain JavaScript (`learned/model.mjs`) over the exported weights: no TensorFlow in the game's download. Its one parity test is JavaScript against JavaScript: the same positions through TensorFlow.js and through model.mjs must give the same outputs. Pair relations come from `pairs()` in features.mjs for both, so the `pairs.py` copy and its test are gone.

**Prior designs this follows:** AlphaStar (StarCraft II) encoded units as a list with continuous positions through a transformer, plus a coarse spatial map; OpenAI Five (Dota 2) encoded units as rows pooled per side; Leela Chess Zero and KataGo are the open search, self-play and learned-evaluation loop for later; Stockfish's NNUE shows how to keep an evaluation cheap inside a deep search.

## Rule sets and their combinations (2026-12-16)

Games record their rule set as one key per axis (game.js `rulesKeys`): `b:` base rules (xr today) and `a:` turn
structure (std, bag, init, adj). The network reads them three ways, so it can learn each rule's effect and what a
particular combination does beyond the sum of its parts:

- **Main effects:** each axis has a block of slots in the global row (8 per axis, spares kept so a new rule set takes a
  free slot without changing the input layout).
- **Combinations:** each combination of axis values (8 x 8 = 64 today) has its own learned code (`combo_E`), like the
  scenario's. It starts at 0 and an L2 pull (`COMBO_L2`, 0.01) keeps it near 0 unless the data supports it, so a
  combination with few games leans on its axes' main effects, and an unseen one uses the main effects alone.
- **Context reaches the whole board reading:** the global row, scenario code and combination code pass through two
  layers (with a skip) into a context vector. It is added to every piece, gates each piece's features (1 + tanh), and
  shifts the hidden layer that reads each pair of pieces. So "in range of that cruiser" can mean something different
  under Dice Bag, where the enemy may act before you, than under Standard turns; and the two layers let it learn
  scenario x rules interactions.

Checks: the parity test covers all three paths (worst difference 9e-8 on a trained network with non-zero combination
codes). `HOLDRULES=a:init` (or `b:xr+a:adj`) exports games of a combination to the holdout split: train without them and
see whether the network still plays that combination well. The scenario baseline now keys on scenario x role x rule
combination, so the network gets no credit for knowing what the rules alone predict.

## Fleet contents: given raw, totalled by the network (2026-12-16)

The network gets each piece's own numbers and works out fleet-level quantities itself, rather than being handed a
list of hand-made totals. Each ship row has its battery firepower, lance strength and best range per arc (front, left,
right, rear; a weapon counted in every arc it covers, which is what can fire at a ship in that arc), the same
firepower and lance strength again by exact arc combination (front, left, right, rear, left/front, right/front,
left/front/right, left/right, all round, other: one left/front/right battery of 6 is not three batteries of 6), torpedo strength, launch-bay strength, armour, shields, turrets, speed, hits and the special rules of its
weapons (`TRAITS`: nova, warp, pulsar, random firepower and so on, 26 today). Torpedo salvos and attack-craft waves in
flight, blast markers and mines are pieces of their own. Each side is then pooled three ways: mean, max, and sum / 10.
The sum is what lets totals through (all torpedo strength, all bays, all mines): with only mean and max, a fleet of
two cruisers and one of six looked alike. Hand-made totals would add nothing the sum can't form, and they would fix in
advance which combinations matter; the layers after pooling learn which do. The sharp AI is different: it is a set of
weights with linear slopes, so it can only use totals it is given, and it gets a short list (game.js `SHARP_F`).

## The context code (2026-12-16)

One position's context is a set of nested codes, each a row in a learned table; the network adds a child to its
parent, so a level with few games starts from, and is pulled back to, its parent (`CODE_L2` on the child tables):

| Part | Code | Nesting | Table size |
|---|---|---|---|
| Scenario | family FF, sub-family FFS (scenfam.js), scenario | family + sub-family + scenario | 100 / 1000 / 256 |
| Role | attacker or not | global row; the context layers learn its interactions | - |
| Our side | faction, fleet list | faction + list | 32 / 256 |
| Their side | the same tables, read for the enemy | faction + list | shared |
| Rules | base rules, turn mode, and their combination | axis slots + combination code | 8 per axis, 64 combinations |
| Size and state | points, VP, turn, fleet make-up | numbers in the global row and ship rows | - |

They are kept as separate parts, not merged into one number per combination: scenario x role x 2 factions x 2 lists
x rules is millions of cells, almost all never played, and one number per cell would share nothing between them.
Separate parts let every game inform each part it touches, and the two context layers learn the interactions the data
supports. The rule combination is the one place with an explicit combined code, because it has only 64 cells.

## Saved games

Since 25 December every game is saved, magazine missions included (before that only the 31 rulebook battles were, and one game in 24). `packing.mjs` stores each field of each ship as its value over time and compresses 100 games as one block: 4.2 KB a game against 20 KB before, with actions and dice added. `data.mjs` reads entity rows from disk, so the training set may be larger than memory; allow about 33 KB of disk a game for the arrays at 4 positions a game.

## How many games (owner, 26 Dec)

Train at about 100,000, 250,000 and 500,000 games instead of waiting for 2 million. The 10,000-game trial's lowest validation log loss was
0.61 with a quarter of the games, 0.53 with half and 0.53 with all; the linear baseline had 0.49. So the network had not caught the baseline,
and 10,000 games can't show where it levels off. Go past 500,000 only if the last doubling still helps. Then test in matches against the
hand-written evaluation at the same search and thinking time; self-play starts once the network wins that.

## How to run it

```
cd learned && npm i && cd ..                                  # once: TensorFlow.js for training only (never commit learned/node_modules)
SNAP=snaps SNAPRATE=1 VARIED=1 SCENS=all MATCHES=random:60 WORKERS=4 node sharpbench.mjs compare sharp heur 4 data1
node learned/export.mjs snaps arrays                          # PER_GAME=4 by default; HOLD=raid,... for held-out scenarios
node learned/baselines.mjs arrays                             # what the network must beat
D=96 L=4 EPOCHS=10 node learned/train.mjs arrays nets/a       # best epoch to nets/a/net.json
node learned/test.mjs arrays nets/a/net.json                  # the game's forward pass must agree
```

## Build order

1. Snapshot contents as above, checked to leave play unchanged. This comes first because data recorded without it can't be fixed later. **Done.**
2. `learned/features.mjs` and `learned/export.mjs`: snapshots to arrays plus a metadata file. **Done** (checked on 24 games: 385 positions, no non-finite values).
3. `learned/baselines.mjs`: baselines (a) to (c). **Done**, plus the scenario-and-role baseline (finding 18). Baseline (c), no attention, is `train.mjs` with `L=0`.
4. `learned/train.mjs`: the network in TensorFlow.js (tfjs-node), with splits and reports, exporting weights as JSON. **Done** (about 22 s per pass over 5,300 positions on 4 cores at d=64, 2 layers).
5. `learned/model.mjs`: the plain JavaScript forward pass for the game, and the parity test against TensorFlow.js (`learned/test.mjs`). **Done**: agreement to about 1e-7 on fresh networks and 1.4e-6 on a trained one, over 24 positions of different sizes in one padded batch. Speed: finding 19.
6. The search, scoring leaves with the network, measured on the bench. **Stage 1 built** (below); the network leaf waits for training data.

## Search, stage 1: rollouts on a copy of the battle (2026-12-14)

The game's own rules code plays the candidates forward, so the search can't disagree with the rules: nothing is
re-implemented. `game.js`:

- `forkPlay(team, resume, seed)` copies the whole battle (`structuredClone(G)`; checked to work on every field), swaps
  the copy in, and plays it: the rest of this side's turn from the squadron being decided (`aiTurn` with `resume`), then
  the enemy's whole reply turn. While a copy plays, `FORK` is set: both sides fly the sharp mind (the search does not
  peek at the opponent's real mind), every side counts as AI (no questions to a human), sound, floating text and
  replay recording are off, `afterTurn` and `finish` stop instead of continuing the game, and the dice come from a
  seeded generator of the copy's own. The real game's dice, clock and state are put back untouched, so a game stays
  reproducible from its seed (checked: identical results on two runs) and games without the search are unchanged
  (checked: sharp against Normal gives the same result as before).
- `searchPick` builds the candidate list from more than the sharp mind's opinion (a list taken only from sharp's scoring
  would inherit its blind spots): first sharp's actual choice (its best move, or Lock On on the straight course when
  sharp would lock), then sharp's top 3, the straight move with Lock On, the hardest turn each way, the shortest and
  longest move, then seeded random picks from the rest of the move grid, up to C.
- Dice noise is the main problem, so three things fight it. (1) Common random numbers keyed by what is acting: inside a
  copy the dice restart from a stream keyed by rollout seed, turn, side and the squadron or phase, so the same squadron
  rolls the same dice whichever candidate is played. Without this a different move changes how many dice are drawn
  earlier, every later roll shifts, and paired differences were as noisy as raw scores (measured). With it, their
  standard error roughly halved. (2) Successive halving: every candidate gets K rollouts, the better half twice as many,
  down to sharp's choice and one challenger. (3) An evidence rule: the challenger replaces sharp's choice only if it is
  ahead by more than z standard errors (default 1) of the paired difference, measured on the last round's dice only,
  since the earlier rounds chose it and flatter it.
- The leaf is `globalThis.bfgLeaf(G, team)` when the bench supplies one (the learned evaluation, once trained), otherwise
  the VP margin plus partial hull damage valued at the sharp `wear` weight.
- Only standard turns are searched (not the alternating-activation modes), only movement and Lock On (special orders
  before the move, shooting, ordnance and boarding stay sharp's), and only the main move grid (Eldar sails and free
  movers fall back to sharp). Bench only: the live game has no way to pick the sharp or search minds yet.

Bench: `SEARCH=C,K node sharpbench.mjs compare search sharp <pairs> <tag>`, with `SEARCHLOG=1` to log every pick.

Measured (64 games, 8 pairs of 4 matchups, same seeds for both runs, C=8):

| Version | Search against plain sharp | VP margin |
|---|---|---|
| K=4 per candidate, plain dice, best average wins | 48.4% ±11.2 | +4 ±74 |
| keyed dice, successive halving from K=4, evidence rule z=1 | **60.9% ±9.6** | **+105 ±57** |

The second run took 21 minutes on 4 cores, about 80 seconds of compute per game for the searching side (about 3 s per
squadron decision). 64 games is a small sample: the gain is clear of zero but its size is uncertain. Sharp against
Normal and Normal against itself are unchanged with the search code in place.

What stage 1 is not: a tree search. Each candidate is judged by one fixed continuation (sharp for both sides), so it
improves on sharp's choice for one squadron at a time (the rollout algorithm). Stage 2 would search the opponent's reply
and the later squadrons too (MCTS with progressive widening), and stage 3 replaces the VP leaf with the learned
evaluation and the random candidates with a learned move ranker.


16 Dec · Bench protocol 575 and epoch 27. Quarantine 563 and 572 in full, including partial ledger updates. Keep both seats of a fixture together: placement uses key, sampler uses key plus seat. Training records include both drawn lists and actual lists, and prelaunch budgets separate from deployed totals (including scenario extras). No pre-bought Ork side at Pelucidar. An unrevealed Hidden Convoy hand can legitimately show zero deployed attackers. Budget checks apply to lists, not to convoy cargo, earned positions or free arrivals. Require measured nonempty game count, whole convoy holdout and test overlap checks before learning. A mirror controls implementation symmetry, not strength. Separate search uses its original protocol.

16 Dec · Version 3 numeric contract: raw end totals are diagnostics only. Normalise by opening non-fixed hull points as reconstructed from the first recorded position (retain destroyed and departed ships and reserves). Pelucidar and Hidden Convoy start the attacker with zero ship points: count no later random arrivals in that denominator, even if revealed before the first snapshot. Encode actual ships as they arrive. Raw games stay epoch 27; re-export before fitting. Test prefix-only encoding with altered final totals, results and VP (audit/causal580.mjs); those changes must not affect inputs. One fixed fixture split per key. Validate 20k nonempty games before any fit, and keep all convoy-family holdouts out of selection.

### Waves and salvos (feature version 8)
Each attack-craft wave row carries counts of each craft kind (F, B, A, T, O, G, other, each /8) as well as its size. One fighter removes a whole torpedo salvo but only one bomber of a bomber wave, so a wave's size alone misstates its effect. The sharp AI's salvo total counts per torpedo-armed ship, and 2 for torpedo strength 7+, because combining salvos is optional and a big salvo may split.

16 Dec · feature version 9, re-export. Variable-length rows retain all active ships, salvos, waves and mines. Only blast markers and terrain can overflow the 64-piece soft budget. Do not fit earlier data missing mine or trait fields.
### Ordnance rows (feature version 10)
A salvo, wave or mine behaves by who launched it, so each ordnance row carries the launching ships' factions (averaged over a mixed wave), the special rules on their launching weapons, each craft's resilient save (counts at 4+ and 3+, from the game's `craftSaves`, and saves already spent), the piece's true flags and its salvo or mine kind (daemon, orbital, seed...). Flag and kind lists only grow at the end, with an "other" slot for anything new.

19 Dec · Epoch 210 mixed-run provenance (tasks 7/8/14). For this specific run, set PILOT_RUN=sharp210 when exporting with the revised project exporter into a fresh directory. The old 2,953 frozen labels remain separate. The optional pilots.ndjson contains one row per global game index, shared by game.u32 across all splits. For each sampled position the actor is 1-after, not the candidate's seat. `teams` distinguishes Normal, stock Sharp and candidate Sharp even in mirrors: use actual team-ordered minds, rec.side and the mixed run's known empty stock profile. Check against its alternating five-seeds-per-match schedule. The saved weight tag identifies the candidate only, not which sign or strength. Never expose that tag or future results to the model. This is an audit link, not new model input, an approved data split or a claim of training. Use audit/pilot210.mjs on a bounded sample; it distinguishes real records from manufactured seating permutations. No change to the running trainer or its frozen source.

19 Dec · Audit a committed prefix independently of the running tuner with `COMMITTED_STEPS=9 REQUIRE_MIXED=1 PILOT_REPORT=/tmp/new-report.json node audit/pilot210.mjs ../sharp210/snap`. Use a fresh report name. The prefix mode reconstructs scheduled snapshot sides (1 in 24 by seeded key and side, not an exact quota) against frozen draws, quarantines any sampled games from skipped blocks, and requires both distinct candidate tags per scheduled side for the accepted blocks. It checks actual game outcomes and pilot labels in disposable all-position and default four-position exports, including viewpoint and keeping each key in one split. The report retains totals by step, not raw snapshots. Two versions playing the same seed are not independent matches; the tag alone does not identify which version is stronger. This is not a holdout protocol or a model fit. Do not apply the mixed-run identity schedule to the older frozen labels.

A paired budget conflict holds the entire fixture key out of both disposable binary exports in committed-prefix audit mode. For held records check in-memory pilot features and outcomes separately; no training rows are written for these. The ordinary exporter still rejects invalid budgets. `budgetHolds` describes these records, while `quarantined` counts snapshot games from skipped training blocks. In the pinned writer, `lists.map(l=>a.buildPts(l))` uses the initial list objects, and `a.LIMIT_` is read after battle; a campaign can hand off to a battle with a different budget. Neither deployed points nor this possibility proves the actual opening roster was legal. Resolve provenance before using held records. Keep the original 2,953-label review separate.

19 Dec · Campaign budget provenance. The original snapshot writer priced the outer fixture even when scenarioPhase moved to a different mission and buildPhase installed new lists. This can also yield a plausible but unrelated value below the cap. Treat archived handoffs as requiring separate review, not just the over-cap subset. In future project bench runs the pre-launch muster observer after an explicit handoff captures the team-ordered chapter lists using the game’s price function on copies, along with their limits and the outer `selected` entry. A stock reconstruction of a seed is evidence about roster provenance, not a replacement for a historical candidate recording, point-complete legality audit or a label for a different pilot. Do not edit a running frozen source tree or raw recordings.

19 Dec · Frozen Sharp 210 only: for the original writer fingerprint and training keys, reconstruct the selected entry from the fixture seed using the pinned 209-entry order. Refuse a changed order. On a handoff, hold the entire fixture out of learned export whether the draft passes its numeric limits or not, and count those recordings in `campaignHolds` within `skipped`. Non-handoff bad budgets still stop export. The committed archive check compares the draw to the schedule from the frozen ledger, verifies both candidate versions, and checks pilot and outcome fields of held positions separately. Passing its report to the chapter replay checks opening team/hull/price mixes against independent stock play, not tactical equivalence. No historical recording is rewritten or promoted by these checks.

19 Dec · Reviewed correction exception to the campaign hold. Use `node audit/restoreChapters.mjs ../sharp210 12 NEW_FILE` with the pinned run’s Node 24.14.0 and a committed step count. This uses the matching candidate weights for each sign and seat, verifies the archived candidate tag, and requires the new observer to reproduce every historical field except writer ID and the corrected pre-launch budget. The whole prefix must pass before using the resulting `learned/chapterReceipts.json`. Preserve existing receipts on extension. Never overwrite the training archive. The export uses a view with corrected muster only for an exact source digest; new or altered handoffs remain held. Optional pilot metadata records the chapter and corrected costs; none of this is a model input. `COMMITTED_STEPS=12 REQUIRE_MIXED=1 node audit/pilot210.mjs ../sharp210/snap` checks both full and sampled exports including the corrected chapter data.
19 Dec · Rules 211 supersede 210 after the solo Champion bridge fix. The 210 comparison remains pinned to its original rules. pilot210 now checks historical identities and recorded position labels in memory and verifies that the current exporter rejects every old record. No relabelling. Its historical report is not a training corpus; earlier 210 export instructions are superseded. The 14 campaign receipts still refer to the original recordings only.
