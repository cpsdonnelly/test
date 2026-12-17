# C7 carrier audit · 1064

**Queued, not run.** Include `node audit/carrier1064.mjs` from the world root with the group batch. No gameplay edits. Scope: Claude's 17 Dec C7 entry in `audit/savi-guesses.md`, not a fresh XR source ruling. Line references below describe the code read for this note.

## Solo

The regression uses actual muster, deck strength, preset, fitting, launch, reload and cost functions with isolated units, not full legal fleet lists. It checks the complete craft alphabet, pure waves, mixed fighter/bomber availability, braced decks, launched payloads (order-independent), spent decks and reloads.

- Fighters and bombers only by default, no `ab85`: Mars, Dominion, Dictator, Defiant, Mechanicus Dictator and Defiant, Rogue Trader Escort Carrier (`rtcarrier`, not the Galleon) and convoy Escort Carrier (`escort501`). Convoy support already gets only F/B via `baseMix`; testing that real configuration checks behaviour, not whether its name appears in a list.
- Emperor, Oberon, Exorcist and the existing Dominus Astra variant: same default, boats with `ab85`, +5 on roster and ship. Existing Mechanicus Emperor/Oberon variants are default F/B but absent from the upgrade whitelist. Styx, Devastation and Despoiler retain boats without buying them. The extra variant expectations track current code, not new source rulings.
- Controls: Mars torpedo bomber fit, looted Dictator preset branch, `fan60211` attacking vs defending Mars and Emperor and the scenario's +5 per bay with credit for the Emperor upgrade. No inference that this makes a particular force or commander legal.

**Remaining gap from static reading:** `game.js` 8399 restricts `PRESETS`, not `baseMix`. `strike69` (8449–8461), called after AI `combined18` around 10375, asks `baseMix(2, origin)` for allowed replacements. Against all-round 6 armour or a wave no larger than sufficiently strong turrets, it can turn fighters/bombers into boats even on restricted non-support decks. The batch prints those hulls separately using a synthetic all-6 target; this diagnostic is not a passing assertion of AI legality. `prepareCraft`/`launchCraft` also do not generally reject directly supplied A for these hulls. Do not treat a preset pass as end-to-end enforcement. A follow-up should use the origin's actual permitted types and preserve explicit scenario exceptions.

## Fleet Duel · static inspection only

- `online.js` 42–50, 62–97, 137–143, 191–203: of C7’s eight changed hulls only **Mars and Dictator** appear in the modern duel hull table and selectable pools. Both also have preset representation. Styx and Devastation are present Chaos controls. The other six changed hulls and Emperor/Oberon/Exorcist are absent, not tested or implicitly fixed. The fit bit represents `mineSwap` only, not `ab85`; mine conversion replaces the bay rather than conferring raid permission.
- 865–872, 886, 895: any ready non-mine bay cycles from B through F+B (when power ≥2) to **A 30cm / Raid** then CAP. At power 1 it jumps directly from B to A. No hull filter. The order records `8 * coverPick`, including value 7 for raid.
- 686–709: `cover=(code>>3)&7`; the resolver passes `!!w.bays&&cover===7` to `launchWave` without checking class. 409–418, 435: this sets a real raid flag and speed 3 rather than bomber speed 2. 642–647, 752–761: survivors after CAP/flak accumulate `raids70` and resolve as raids, not bomber passes. Thus Mars/Dictator can still raid in Duel; it is not just a stale label. No online session run.
- Follow-up: gate both selection and deterministic resolution for both seats, preserving Chaos, mine fits and cover numbering. Decide how already recorded raid orders should replay before changing shared resolution.

1194 update supersedes queued status: combined run 1193 passed solo C7 17 hulls and 84 launches. Not full fleet legality or physical verification.
