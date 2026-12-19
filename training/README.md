# Training the game's AI yourself

Three trainers, all run from a copy of the game's code with a recent Node.js. They are offline tools: none of them changes the game until someone copies a result into it.

| Trainer | What it learns | Guide |
|---|---|---|
| Sharp tuning | Weights the Hard AI ("Sharp") uses to fly its ships | [tuning.md](tuning.md) |
| Learned evaluation | A network that predicts who wins from a position | [learned-eval.md](learned-eval.md) |
| Smart fleet builder | Which kinds of ships to buy, by scenario, faction and points | [fleet-builder.md](fleet-builder.md) |

The order matters: tuning plays the games, and with `SNAP` set it also records the positions the learned evaluation trains on. The fleet builder's preferences are tuned in the same run with `BUILD=1`.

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

Every game records the rules version (`RULES_EPOCH` in `learned/rules-epoch.mjs`, 210 on 19 Dec). The learned evaluation refuses games from another epoch, so after a rules change, data from before it is dropped. Tuning runs started on older code should be restarted, not resumed.
