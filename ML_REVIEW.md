# Review of Savi's machine-learning AI code (Spawn commit a2c7036)

Files: `curriculum.mjs` (game runner, features, worker), `evolve.mjs` (genetic step and value fit), `mega.mjs` (training loop), `control113.mjs`, `stats114.py`, `gothic108.mjs`, `validate107.mjs`, `admiral-*.json` (checkpoints), `admiral-plan.md`, `audit/*.md`.

## What the model is
- A 10-number linear score added to the Normal AI's movement score (`score()`, `game.js:5066`), patched in by string replacement only when the bench runs. Shooting, special orders, ordnance, bracing and boarding stay Normal.
- "Genetic": 10 weight vectors; each plays 20 games against Normal; top 2 kept, 8 mutated copies (Gaussian-ish noise 0.18) of the top 3.
- "Learned": a value estimate fitted to the game result from per-turn fleet summaries, its weights times 0.25 used as move weights.
- "Combined": both added.
- No model is used in the live game. Players only ever face Normal.

## Correct as written
- The arc function in `features()` agrees with the game's `arcOf(bearing())` (checked on 100,000 random cases; 4 boundary differences).
- Paired seats, common seeds across policies in a cycle, rejected incomplete pairs, and the paired standard errors in `mega.mjs` and `validate107.mjs` are computed correctly. `stats114.py` uses leave-one-out residuals and Bonferroni correction across 24 intervals, which is sound.
- The value fit's update (error x input on a tanh output) is the right gradient for a cross-entropy style loss.
- Savi's write-ups report the null results honestly and never promote a model.

## Problems
1. **The learned value is applied to the wrong thing.** It is fitted on a whole-fleet summary (own ships minus enemy ships, divided by 10) but used to score one ship's candidate position, counting only that ship's own features. The enemy side of the same features (what the enemy can now shoot, how close they are) also changes when the ship moves, and is left out. So "learned" moves are not the moves the value estimate prefers.
2. **Selection is mostly noise.** Each genome's fitness is win/draw/loss over 20 games. The standard error of a 20-game win rate is about 11 points, so a genome needs a true edge of roughly 20 points to rank reliably. In practice the top 2 are the lucky ones and the population drifts: in `admiral-C.json` all ten genomes are nearly identical (e.g. weight 4 is 11.4 to 12.2 everywhere). Using VP margin (the pilot did) and many more paired games per genome, or an evolution strategy with mirrored pairs, would cut the noise.
3. **Mutation has no bound or decay**, so weights wander (values above 11) without the selection signal to hold them.
4. **Movement only.** The biggest decisions in BFG (targets, Lock On, Brace, Reload, disengaging, ordnance) are untouched, which caps what any weights can gain.
5. **Feature gaps.** The terrain feature tests a circle of `a + 0.3` around rocks and rifts only; asteroid rings and gas clouds (`kind: 'ring'`) are never seen. Range uses centre-to-centre distance. Four of the original ten features did not change between candidate moves (Savi fixed this in cycle B).
6. **Timeouts bias the sample.** A game pair taking over 30 s is rejected and redrawn (`mega.mjs`), so long, large or slow battles are under-represented in both training and validation.
7. **Fragile plumbing.** The training patch is a text replacement into `game.js`; if the target line changes, only the `gothic108` path notices, and other runs would train a model that has no effect. In cycle B, one retried slot changes the game id and `evolve.mjs` throws `unmatched`, stopping the whole run.
8. **Old rules.** The 2M-game run uses the frozen v868 snapshot, which predates the rule fixes now queued, so its results won't carry over unchanged.

## Results so far
After 100,000+ training games every variant scores 48-52% against Normal with intervals covering 50%; `audit/control113.md` up to 160,000 games shows the same, with Normal-vs-Normal itself swinging from 7 to 12 wins in 20. There is no evidence any model is stronger.

## Recommendation
Stop scaling this design (the 2M and 10M runs): it has plateaued, and more games cannot fix problems 1, 2 and 4. For a stronger, more fun opponent:
- Make difficulty come from search. Spawn already has bounded look-ahead planners ("reply", "audit", widths 2/5/8/12); BFG's AI does the same with expected-VP search at depths 0 to 10 turns. Tune and expose those as difficulty levels.
- If learning stays, learn a value of the whole position after a candidate action (both fleets), score with VP margin, and use it inside that search, covering targeting and special orders as well as movement.
- Rerun anything after the rule fixes land.
