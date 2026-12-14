# Handoff for the next Claude (2026-12-13)

The person (GitHub `cpsdonnelly`, Spawn `thepangaean`) wants you to **re-review Savi's code on Spawn** (Savi is Spawn's AI programmer) in the game "Battlefleet: Heretek's Tactica". Check that the problems already found are fixed correctly, and look for new problems. Rules mistakes come first; AI performance is a lower priority.

The person's preferences: open with the answer, say plainly when they are wrong, no sycophancy, no em dashes, prose over bullet labels, state confidence. Cost matters: you're more expensive than Savi, so do the thinking and leave long batch runs to Savi.

## Where things are
- **Spawn world**: `@thepangaean/battlefleet-heretek-s-tactica`, git `https://git.spawn.co/@thepangaean/battlefleet-heretek-s-tactica.git`, appId `a06d989a-2b54-4dad-9cfd-0e5d49d76f87`. Almost everything is in `game.js` (about 7,000 long lines); also `victory.js`, `flights.js`, `audit/` (Savi's pass notes, e.g. `audit/pass103.md`, `audit/fleet-learning.md`), `design.md`.
  - A push to `main` reaches the build room only (`@dev`). `spawn publish` puts it in front of players. **Never publish unless asked.** Savi also pushes to main: always `git pull --rebase origin main` before pushing.
- **This repo (cpsdonnelly/test)** is the workspace/notebook:
  - `spawn-bfg/`: snapshot of the world at Spawn commit fcef515, plus `spawn-bfg-git-log.txt`. Savi's rule fixes after the review start at b1472fd: `git log b1472fd..origin/main` lists them (mine in between are the sharp AI and bench only).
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
- **Factions**: each weight has own-faction (`@`) and enemy-faction (`!`) offsets, constrained to sum to zero over the factions MATCHES flies (9df007f). Dark Eldar and Rogue Traders are not in the default MATCHES, so they get no offsets until a matchup is added. Same commit: the sharp mind now prices both fleets' losses with the deciding team's weights (`G.sharpBy`).
- **Warm start**: `FROM=<old ledger>` starts a new tune from an aborted run's weights by name; new weights start at defaults and the step schedule continues. Correction to an earlier claim of mine: ships do carry faction tags (`game.js` musterUnit sets imperial/chaos by list side); faction for the weights is read from the mustered list.
- **Opponents**: `OPP=mix` tunes against Normal and a frozen copy of sharp (per-team weights via `globalThis.bfgSharpT`); the copy is saved as `<ledger>.opp` and holdout then compares against it. Checked: swapping weights flips results exactly; sharp mirror is 50%; sharp vs Normal unchanged.
- **Random matchups**: `MATCHES=random:N` draws N matchups per step from all 78 faction pairings (all 12 factions, 23 legal lists), seeded by step. Savi's check now wants 500 pairs a step (random:100 x 5).
- **Training data**: `SNAP=<dir>` records 1 game in `SNAPRATE` (default 4) as positions after every player turn plus final VP (hook `globalThis.bfgSnap` in afterTurn, read only). For a later learned evaluation; see sharp-ai.md.
- **Roles**: scenario offsets split by attacker/defender (`name#scen:a`, `:d`; old `name#scen` copied to both by FROM, and used as fallback in W()). **Learned evaluation**: design in spawn-bfg/learned/DESIGN.md; snapshots widened (ship records, VP, raw fields); features.mjs and export.mjs done; trainer, JS forward pass and search not yet built.
- **Quick health check**: `VARIED=1 WORKERS=4 node sharpbench.mjs compare sharp heur 5 check` should finish with no error. `compare heur heur` must be exactly 50%.
- **The bench patches two strings in game.js** (`const winName = (team) => {` and `function newGame() {`) and throws if Savi changes them. If it throws, update the patch, not the game.
- **Savi's state**: Savi was asked to run the batches in `sharp-ai.md` order. Savi's own 2M-game movement-only training run (audit pass103 item 17) can't improve play. Its fleet builder pilot found nothing: too few games, and Normal as the pilot.

## Open items the person may raise
- **Hybrid scenario model**: was offered and not yet built. Amounts are multiplicative and switches additive; currently only `bold` and `dfire` are additive.
- **Sharp AI not yet planned**: scenario-specific plans, deployment order, boarding re-rolls in the odds.
- **Publishing**: only on the person's word.
