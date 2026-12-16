// The rules epoch of saved games (learned/DESIGN.md). sharpbench stamps it on every saved game, and
// learned/export.mjs refuses any game from another epoch: a game played under rules since corrected teaches the
// network the wrong game. BUMP THIS NUMBER IN THE SAME COMMIT AS ANY RULES FIX THAT CHANGES GAMES ALREADY PLAYABLE
// (damage, orders, scoring, ship stats, points, an existing scenario or list). Adding a new scenario or list doesn't bump
// it: saved games of the old ones still play the same. AI-only changes don't need a bump: the game is the same, only the players differ.
// 1: 15 Dec 2026, after the review fixes 1.1-1.13, the Space Hulk critical fix and the added XR units.
// 4: 15 Dec, Claude: table refits limited to the lists XR allows, Chaos hulk ram rules, hero Ld cap.
// 12: Claude, Planetary and Craftworld Assault convoy = 2 per started 500, squadrons of at most 6.
// 15: Claude, Wolf-Pack escorts follow convoy rules unless exempted; table refits for Wolf-Pack Men O' War and strike cruiser only.
// 18: Planet Killer exterminator and final overcharge.
// 19: Gauntlet edge spacing.
// 20: XR14 Chance and tournament Convoy zones.
// 21: Chance Encounter flagship position.
// 22: XR variable limits for four additional missions.
export const RULES_EPOCH = 29   // 29: Pelucidar has no turn limit by default (XR). 28: the full 180 x 120 table with XR's printed deployment distances. 25: Daemon Blockade escort escapes scored as in Blockade Run; Exterminatus at the turn limit decided by VP unless the field is held. 24: Chance fill adds capital+escort pairs (Tyranids); Dark Eldar patrol allowed where its 1520-point minimum fits
// 26: ordinary planets retain the selected battlezone for Haven and Tormentor eligibility.

// 27: registered campaign flagship attendance; commander benefits withheld if absent.
// Epochs are per base rule set (game.js rulesKeys, axis b): a fix to XR voids XR games only. A game records its rule
// set as rec.ruleset; one saved before that is XR. A new base rule set adds its own entry here
// 'cur' is the curated set the game plays today (XR, corrected by the booklet, MMS Eldar); games saved before
// the rename recorded it as 'xr' and count as 'cur'.
export const EPOCHS = { cur: RULES_EPOCH }
export const epochOf = rec => EPOCHS[(rec.ruleset || []).find(k => k.startsWith('b:'))?.slice(2).replace(/^xr$/, 'cur') ?? 'cur']
