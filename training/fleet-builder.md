# Smart fleet builder

Two parts, both in `sharpbench.mjs`.


**Easy way:** double-click `Fleet builder` in this folder (`.bat` on Windows, `.command` on a Mac). See [README.md](README.md). The commands below are what it runs.

## 1. Build preferences (`BUILD=1`, trained inside Sharp tuning)

Weights for how much the AI favours or avoids each kind of unit when it builds a fleet: carriers, escorts, lances, speed, range, torpedoes, prow weapons, big ships, unit count, plus a slope for the points limit. They are split the same way as the Hard AI's piloting weights: scenario seat (attacker and defender separately, with family and sub-family), own faction, enemy faction and points limit.

```bash
BUILD=1 SHARP922=1 SCENS=all MATCHES=random:100 WINW=3 VARIED=1 OPP=mix WORKERS=8 \
  node sharpbench.mjs tune 1000 5 build-ledger.ndjson
```

With `BUILD=1` the tuned side builds with its own preferences, a frozen Sharp opponent with the frozen copy's, and Normal at random. The `b_*` weights in the ledger are the result.

The start file gives each run its own `RUN_TAG`, so runs on different computers play different battles and can be combined. See [tuning.md](tuning.md).

## 2. Fleet-list search (report only)

Races random legal builds of one fleet list with Sharp flying both sides, so only the list differs. The better half plays more games each round; the winner is then tested against random builds and reports `gainVsRandom`.

```bash
VARIED=1 node sharpbench.mjs build gothic 32 4 gothic-lists.ndjson
```

`build LIST CANDIDATES PAIRS OUT`. `MATCHES` chooses the opposing lists. With `SCENS=all`, it plays only scenarios where the list is legal at 1,000 points.

## Status (23 Dec, task 8a in `docs/SAVI-TASKS.md`)

Not yet built: a per-fleet-list level under each faction, list searches at points limits other than 1,000, input from the learned evaluation, and use in the game (Hard building AI fleets from the learned preferences, and a SUGGEST button for players). It trains on complete scenarios only, and is adopted only if the list search shows learned lists beat the current defaults.
