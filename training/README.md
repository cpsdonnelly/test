# Training the game's AI yourself

Three trainers, all run from a copy of the game's code with a recent Node.js. They are offline tools: none of them changes the game until someone copies a result into it.

| Trainer | What it learns | Guide |
|---|---|---|
| Sharp tuning | Weights the Hard AI ("Sharp") uses to fly its ships | [tuning.md](tuning.md) |
| Learned evaluation | A network that predicts who wins from a position | [learned-eval.md](learned-eval.md) |
| Smart fleet builder | Which kinds of ships to buy, by scenario, faction and points | [fleet-builder.md](fleet-builder.md) |

The order matters: tuning plays the games, and with `SNAP` set it also records the positions the learned evaluation trains on. The fleet builder's preferences are tuned in the same run with `BUILD=1`.

## The easy way

1. Install Node.js (the LTS version) from https://nodejs.org.
2. Download this repository: on GitHub, press **Code**, then **Download ZIP**, and unzip it. Keep the `training` and `spawn-bfg` folders side by side, as they are in the ZIP.
3. Open the `training` folder and double-click a start file:

| Start file | What it does | How long |
|---|---|---|
| `Quick check` | Runs a tiny version of all three trainers to make sure everything works | about 2 minutes |
| `Tuning` | Tunes the Hard AI's shared weights, saves positions for the evaluation trainer, then compares the result with the live Hard AI | a day or more (200,000 games) |
| `Evaluation trainer` | Trains the learned evaluation on the saved positions (records its own if there are none) | an hour or more |
| `Fleet builder` | Tunes fleet-building preferences, then searches for the best Gothic fleet list | days |
| `Pack results` | Puts your tuning or fleet builder results into one file to share | under a minute |

**On Windows:** right-click the downloaded ZIP and choose **Extract All** first; the start files don't work from inside the ZIP. Then double-click the `.bat` files. If Windows says it protected your PC, press **More info**, then **Run anyway**. You don't need `spawn-bfg/tools/tune-sharp.sh`, which is for Linux; `Tuning.bat` does the same run.

Use the `.bat` files on Windows and the `.command` files on a Mac. On Linux, run `bash "Tuning.command"` in a terminal. On a Mac, if it says the file can't be opened, right-click it and choose **Open**.

Run `Quick check` first. Then run `Tuning` before `Evaluation trainer`, since the evaluation trainer learns from the positions tuning saves.

## Sharing your results

Every new run gets its own random name, and that name sets its random numbers. So your run plays different battles from Savi's and tries different changes, and the two can be combined. You don't need to choose a seed.

1. When `Tuning` or `Fleet builder` finishes, it writes one file to `training/send/`, named like `battlefleet-tuning-ab12cd34.tar`. To share a run before it finishes, close it and double-click `Pack results`.
2. Upload that `.tar` file to Google Drive.
3. In claude.ai, connect Google Drive under Settings, Connectors, then tell Claude the file's name.

Two runs can only be combined if they used the same trainer version and the same starting weights. The combiner checks this and refuses runs that don't match. The combined weights still have to beat the live Hard AI on fresh battles before they go in the game.

## While a run is going

- Keep the laptop plugged in and stop it going to sleep. A sleeping laptop pauses the run.
- Don't replace or update the `spawn-bfg` folder until the run is finished. The trainer won't resume on changed code. To start again on newer code, download the ZIP into a new folder.

A long run can be stopped at any time by closing its window or pressing Ctrl+C. Starting the same file again resumes where it stopped. Results go to `training/runs/`. The window says where each result is when it finishes.

The start files use as many games at once as your computer has cores (minus one) and memory (about 400 MB a game). The fleet builder searches the Gothic list by default; for another list, run `node run.mjs fleet-builder --list <list name>` in the `training` folder.

The sections below and the other guides explain what each trainer does and its settings, for running the commands by hand.

## Getting the code

Either use the snapshot in this repository (`spawn-bfg/`, refreshed from Spawn main), or clone the live game with your Spawn login:

```bash
git clone https://github.com/cpsdonnelly/test.git && cd test/spawn-bfg
```

```bash
spawn login
git clone https://git.spawn.co/@thepangaean/battlefleet-heretek-s-tactica.git && cd battlefleet-heretek-s-tactica
```

All commands below run from that folder. They are CPU-bound: `WORKERS` sets how many games play at once (default 4); each worker uses about 300 MB of memory.

## Rules epoch

Every game records the rules version (`RULES_EPOCH` in `learned/rules-epoch.mjs`, 218 on 24 Dec). The learned evaluation refuses games from another epoch, so after a rules change, data from before it is dropped. Tuning runs started on older code should be restarted, not resumed.
