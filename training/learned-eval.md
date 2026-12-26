# Learned evaluation

A small attention network that reads a battle position (every ship, ordnance marker, blast marker and terrain piece as one row) plus the scenario, and predicts the final VP margin and the chance of a win, draw or loss for the side to act. Design and findings: `learned/DESIGN.md`. Training uses TensorFlow.js in Node; the game runs the trained network with plain JavaScript (`learned/model.mjs`).


**Easy way:** double-click `Evaluation trainer` in this folder (`.bat` on Windows, `.command` on a Mac). See [README.md](README.md). The commands below are what it runs. If the fast TensorFlow (`tfjs-node`) won't load on your computer, the start file uses the slower built-in one by setting `BACKEND=cpu`.

## Run it

```bash
cd learned && npm i && cd ..                                 # once; never commit learned/node_modules
```

1. Get positions. Either use the `SNAP` folder from a tuning run, or record a batch:

   ```bash
   SNAP=snaps SNAPRATE=1 VARIED=1 SCENS=all MATCHES=random:60 WORKERS=4 node sharpbench.mjs compare sharp heur 4 data1
   ```

   **How many games:** a tuning run now saves every game (about 4 to 5 KB each, so about 1 GB for 200,000), magazine missions included. Runs started before 25 December saved only 1 game in 24, rulebook battles only. The plan is to train at about 100,000, 250,000 and 500,000 games, adding everyone's runs together, and to go further only if the results are still improving. At each point train on a quarter, half and all of the games (`PART=0.25`, `PART=0.5`, `PART=1` in front of the training command), and record more only if the last doubling still improves the validation score. The training arrays need about 33 KB of disk a game.

2. Turn the saved games into training arrays (90% train, 5% validation, 5% test, split by game so one game's positions never land in two splits):

   ```bash
   node learned/export.mjs snaps arrays
   ```

   `PER_GAME=4` positions per game by default (0 keeps all). `HOLD=raid,blockade` moves those scenarios to a separate holdout split; `HOLDRULES=a:init` does the same for a turn mode. Games from another rules epoch are refused.

3. Measure what the network has to beat:

   ```bash
   node learned/baselines.mjs arrays
   ```

4. Train (best epoch saved to `nets/a/net.json`):

   ```bash
   D=96 L=4 EPOCHS=10 node learned/train.mjs arrays nets/a
   ```

   `D` width, `L` attention layers (`L=0` is the no-attention baseline), `H` heads, `EPOCHS`, `BATCH`, `LR`, `SEED`.

5. Check the game's forward pass agrees with the trainer:

   ```bash
   node learned/test.mjs arrays nets/a/net.json
   ```

## Status (23 Dec)

The pipeline is built and tested on small batches. It needs positions recorded under the current rules (epoch 218), which the next tuning run saves in its `snaps` folder. Games from the earlier runs are refused, because the rules have changed since. `SCENS=all` now means finished battles only. A network is only worth using if it beats the baselines on the test and holdout splits, and then wins more games when the search uses it.
