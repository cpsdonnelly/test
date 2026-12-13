# Admiral research plan · 12 Dec 2026
1. Curriculum first, training last. Read current scenario and fleet registries, include mirrors, both attacker assignments, full and creator presets, generated vs generated and either vs premade. Respect locked stories and asymmetric limits. Vary points in Fleet Battle research only, not the live rules. Audit gaps by cause; failing muster is never a loss. Re-audit after rule changes. New epochs redraw candidates. Generator is a sampler, not a proof that an unresolved combination is impossible.
2. Seed each fixture, swap controllers on the same fixture; stratify by scenario and matchup, prioritize uncovered cells. Before training expand per-list fit diversity, verify deployment and scenario legality, freeze rules revision, reserve unseen fleets and whole fixture families for validation. Keep timeouts, missing data and incomplete pairs out of scores. Keep campaign state and online duels separate.
3. Collect legal decisions, observed ship profiles, VP at risk, bearings, arcs, specials, reload, armour, leadership, shields, terrain, markers, delayed damage and objectives with terminal result. Mask hidden information. Mix Normal, actual Claude at named widths/depths and evolving policies; local ev is NOT Claude. Fit value to final outcome and VP margin, evolve heuristic weights by matched matches, checkpoint both and the coverage ledger every 200 completed battles. Recheck pruned choices against full search and measure speed and held-out wins, not just agreement.
4. Price audit: compare near-identical legal fleets swapping one hull or equivalent packages, reverse seats and controllers. Estimate marginal strength against measured extra-budget controls, not the model's price input. Cluster uncertainty by paired seed and fleet, correct for multiple hull tests; flag only replicated intervals wholly above +10 (underpriced) or below −10 (overpriced). Report scenario, synergy and AI dependence; never automatically change costs.

### Bench only · reproducible recipe
`node curriculum.mjs audit 200 normal,normal 1 /tmp/log.ndjson` counts pending playable jobs and failed constraints. Substitute `manifest` for per-ID jobs including full rosters and gap reasons, or `run` for up to 200 games. Optional final argument filters scenario slug. Repeating the same run skips recorded results. Use a fresh epoch for redraws. Preserve the ledger under memory before session end; temp storage is disposable. Test before changing the sim: the headless loader adapts the bench list selector to accept validated full builds. Normal, local ev, reply (bounded) and audit (instrumented five-choice planner) only. Scripted missions are native runs, not arbitrary cross-list battles. Ready counts are candidate IDs, not distinct fleet compositions, completed games or training examples. The 10-point matching tolerance is a bench pick separate from the price flag threshold.

### First audit · not a training run
Epoch 1, empty ledger: 115,360 scheduled IDs including native scenarios; 103,183 candidates, not completed games. 9,559 pairings outside the 10-point bench tolerance; 2,320 escalation division and 252 rescue command conflicts. 46 skipped due to Hive Fleet on Docks defence: compulsory Charybdis is a battleship and not permitted. The generator now draws legal weighted Kraken groups. First smoke runs covered all 28 scenarios and all ten Fleet Battle limits, not all combinations. Headless dimensions supplied after two initial misses. Rerun after rule changes. No actual Claude or evolved model results.

Pilot protocol (bench only, after the backlog passes): Fleet Battle VP margin divided by cap then tanh, observed once per candidate turn. Ten genomes each see twenty games alternating seat, not matched fixtures. Keep two and mutate three parents. Ten coarse input features only: maximum arc power, threat, nearest range, armour facing, terrain, salvos, hull fraction, price, shields, leadership. Linear state estimator, not a ship-level network. No price inference from this. Trials require held-out paired testing, richer observations, isolated draws and broader missions before promotion. Run using ADMIRAL pointing at the model and fresh ledger per epoch; keep all model versions separate from live Normal.

2026-12-12: CAMPAIGN_TRIAL=1 with ADMIRAL pointing to a checkpoint uses 100 legal fixtures, paired pilots, same battle seed, outcomes by seat including mirrors. Use a fresh ledger per generation and separate validation. Epoch 197: 30 scenarios, 23 lists, 200 training; not every combination. Epoch 201 frozen champion 28/60 then missing Assault added (2 wins) = 30/62, no promotion. Training sampler should advance within a scenario past invalid draws before cycling to avoid missing scenarios in short samples. 48 matched hull games then 128 fresh tests, Gothic for Lunar at 180 points, no reliable difference. VP margin is not a price.

Objective2 fixes coverage by skipping blocked fixtures within each mission before cycling. Fresh first 60: 30 scenarios, 33 wins, no strength claim. Trials 1–3 in tactics shared the same planner (not distinct tiers). Real Claude capped mirrors kept separate.
Epoch 222 updated both models, 30 scenarios and 23 lists again, bringing the checkpoint to 800 games (400 fleet only, 400 mixed). Frozen elite 32/60 epoch 223. Not a promotion. 128 fresh hull swap battles: Gothic minus Lunar paired mean -8.16 VP, seed SD 226.79 across 32 starts, not a price estimate.
Objective3: group Fleet Battle draws by cap. Epoch 245 ran 100 fixture pairs including 30 missions, 23 lists, all ten requested Fleet Battle limits. Checkpoint generation five contains 1,000 total training games, not exhaustive coverage. No rule or deployment in live AI.
Frozen gen 5 validation epoch 246: 40/80 wins across all 30 missions. Not stronger on this sample. No promotion.

Mega trials (requested Dec 12). node mega.mjs /tmp/tacticaMega resumes from the last full generation. 500 generations of 100 swapped fixtures, starting at pilot 5. At generations 255 and 505 play 100 swapped held-out fixtures for each of 12 comparisons: genetic, learned, and combined against Normal and local EV, each other, and their own previous checkpoint. Population leader = last selected elite. Paired uncertainty uses the fixture, not independent seat wins. Local EV is NOT native Claude. Reject incomplete pairs; check repeated fixtures and holdout consistency before interpreting. No automatic switch; require repeatable improvement over Normal before enabling random selection in test battles. No points changes.

### Mega results · 2026-12-12
500 rounds of 200 additional training games, combined vs Normal; starting pilot had 1,000. Frozen copies: admiral-mega.json, keyed by additional rounds. Scores below count a draw as half. Each row has 100 paired fixtures, 200 games; approximate 95% intervals from paired SE, unadjusted. EV is local, not Claude. Old is pilot then 50k respectively.


After 50000 additional games

First vs second | W-L-D | score | approx 95%
---|---|---|---
genetic vs normal | 97-103-0 | 48.5% | 43.4–53.6%
genetic vs ev | 107-92-1 | 53.75% | 48.5–59.0%
learned vs normal | 103-97-0 | 51.5% | 48.0–55.0%
learned vs ev | 111-88-1 | 55.75% | 49.8–61.7%
combined vs normal | 96-104-0 | 48% | 42.8–53.2%
combined vs ev | 108-92-0 | 54% | 48.7–59.3%
genetic vs learned | 97-103-0 | 48.5% | 43.0–54.0%
combined vs learned | 93-107-0 | 46.5% | 41.4–51.6%
combined vs genetic | 101-99-0 | 50.5% | 47.2–53.8%
genetic vs oldgenetic | 91-109-0 | 45.5% | 39.9–51.1%
learned vs oldlearned | 103-97-0 | 51.5% | 48.6–54.4%
combined vs oldcombined | 91-109-0 | 45.5% | 39.9–51.1%

After 100000 additional games

First vs second | W-L-D | score | approx 95%
---|---|---|---
genetic vs normal | 96-102-2 | 48.5% | 43.2–53.8%
genetic vs ev | 102-98-0 | 51% | 45.8–56.2%
learned vs normal | 100-100-0 | 50% | 47.2–52.8%
learned vs ev | 103-96-1 | 51.75% | 46.3–57.2%
combined vs normal | 98-101-1 | 49.25% | 43.4–55.1%
combined vs ev | 103-97-0 | 51.5% | 46.2–56.8%
genetic vs learned | 97-101-2 | 49% | 43.4–54.6%
combined vs learned | 98-101-1 | 49.25% | 43.2–55.3%
combined vs genetic | 102-98-0 | 51% | 49.0–53.0%
genetic vs oldgenetic | 96-102-2 | 48.5% | 43.5–53.5%
learned vs oldlearned | 97-103-0 | 48.5% | 45.6–51.4%
combined vs oldcombined | 97-102-1 | 48.75% | 43.1–54.4%

No promotion. Movement-score adjustments only, not new planners: the ten inputs include four ship attributes constant between candidate positions (hull, points, shields, leadership). Training ranks genomes on ten paired starts apiece, different fixtures per genome. Next experiment: common starts and move-dependent features before more volume. Do not infer ship prices.
Cycle B: resume 100k elite and population, retain six compatible learned inputs, reset four now move-dependent coefficients. Ten common starts per 200 games, all ten genomes play each from both seats. Fresh validationB, not directly comparable to earlier fixtures. Old-model comparisons use the new feature basis, not frozen old code.
2026-12-12 Super run: 2500 matched generations continuing B500, validationC unseen starts every 50k. Offline only.
B250 → B500 Normal comparison (200 games per cell, draws half): genetic 47.75→50, learned 50.5→52.5, combined 48.25→48.5. Against previous selves: 49,53,49.5. Paired approximate 95% interval for learned vs Normal 48.7–56.3% before clock confound. No promotion. B checkpoints and all holdouts saved. C restarts the offline clock for every game and uses deterministic salvo trails.
C snapshot (not live weights): 140 checks across 30 missions, extra 48 alternate-turn Fleet Battles. Search audit of 64 local fleet games: widths 2/5/8/12 missed peak 238/100/58/29 of 2034 searches. Not Claude difficulty trials. Holdout improvements still required before mixing.
B250 → B500 scores against EV proxy: genetic 57.25→58; learned 57→56.75; combined 58.25→59. Genetic vs learned 46.75→47.5, combined vs learned 47.25→48, combined vs genetic 48.5→47.5. No Claude comparisons. C passed 11,000 of 500,000 with pre-rounding scoring; test against current rules before promotion.
