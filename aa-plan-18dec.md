# AA initiative and dice bag: notes and plan (18 Dec)

Nothing below is built. A push attempt failed in rebase and was rolled back; Savi was told (build room line 77).
The draft notes are stashed in /home/user/spawn-bfg as `stash@{0}` (SAVI-TASKS.md section, savi-guesses line).

## Owner's rules (from the owner's message)
1. Aim: Space Marines gain too much from initiative via high Ld; give the Eldar an edge.
2. Initiative adds speed: every faction except Eldar adds floor(speed / 10): 15cm +1, 20cm +2, 30cm +3.
3. Eldar add floor(slowest speed, i.e. into the sun / 10) + 2.
4. Applies to Initiative and to Adjusted Dice Bag.
5. Dice bag: draws are not all made at the start of a phase.
6. Bag display: a small bag shows whose turn it is; coloured dice are drawn until none remain; text counters show dice of each colour left.
7. Redraw: a command re-roll may be spent to redraw; the opponent may contest with a re-roll; a contest forces a straight roll-off; the winner decides redraw or continue.
8. Double all re-rolls (free + 1 bought = 4) now that re-rolls have this extra use.
9. Every game shows the player how many re-rolls they have left.

## What the code does today (Spawn main)
- Modes: G.mode 0 std, 1 bag, 2 init, 3 adj (`ACT_KEYS`, game.js ~11008).
- `roundRanks()` (~11500): unit initiative = max Ld - Bridge + 10 - hits (escorts: summed hits) - crippled members. No speed term.
- `activationPass()` (~11509): already draws one unit at a time from those left, so rule 5 already holds. Adj mode adds spare "pass" dice for the edge holder.
- No bag display, no redraw, no re-roll counter (re-rolls left show only inside the re-roll prompt).
- Eldar speeds: `spd: [into the sun, away, abeam]` on MMS/Corsair hulls; `spd[0]` is the slowest.

## What the existing notes already say (BFG repo bfgxr/notes)
- AA_activation_order_notes_for_Claude_Code.md, System 1 (fixed initiative, from ABFG): optional "forcing an activation". At the start of shooting or movement a player spends a re-roll to make one ship, friendly or enemy, activate first. A character's ship-only re-roll can force only that ship. If both force: dice-off 2D6 + the fleet's highest Ld, which admiral re-rolls can influence. "ABFG suggests doubling re-rolls as a test."
- BFGXR_AltActivation_Notes.md B1: re-rolls are "once per turn"; under AA that must mean per round.
- The draft PDF repeats the force rule and calls it something that "could sit on top of any system as a re-roll use".

## Open questions for the owner
A. Doubling: all modes, or only the bag modes where the redraw exists? (Rule 8 ties it to the new mechanic.)
B. Contest roll-off: plain D6 each with ties re-rolled, or ABFG's 2D6 + highest Ld?
C. Are both spent re-rolls lost whoever wins the roll-off?
D. Does a redraw put the drawn die back in the bag, or set it aside until the next draw?
E. Keep ABFG's force-activation as an option for Initiative mode, or drop it in favour of the redraw?
F. Speed: base class speed after refits (not reduced by damage or crits)? Squadron uses its slowest ship?
G. Eldar: does the +2 apply to every variable-speed hull (MMS and Corsair lists alike)? Dark Eldar have fixed speeds, so they use the normal rule?

## Plan (one batch, check at the end)
1. Claude: speed term in `roundRanks` (about 3 lines), RULES_EPOCH +1. Golden games use std mode, so they should not move.
2. Claude: record the rules in SAVI-TASKS.md task 17 and audit/savi-guesses.md (restore stash@{0}, updated with the owner's answers).
3. Savi: bag display with colour counters (HUD, both bag modes).
4. Savi: redraw and contest flow, human prompts plus AI choice; AI choice tuned via Sharp's per-mode offsets.
5. Savi: re-roll doubling per answer A; re-roll counter in the HUD for every mode.
6. One batch check (`bash tools/check.sh`), one push, one 200-character pointer to Savi.

## Owner's answers (18 Dec, second message)
- A. Doubling: only in the mode with the redraw contest (Dice Bag and Adjusted Dice Bag).
- B. Contest roll-off: ABFG's system, 2D6 + the fleet's highest Ld, which admiral re-rolls can influence.
- C. Both spent re-rolls are lost, whoever wins.
- D. Redraw order: draw the new die first, then put the old die back in the bag. (Owner's example: drew red, wants blue; returning red first would raise the odds of drawing red again.)
- E. Force rule: keep it, in the Initiative system (mode init). At the start of movement or shooting a player may spend a re-roll to make one ship, friendly or enemy, activate first; a character's ship-only re-roll forces only that ship; if both force, 2D6 + highest Ld decides.
- F. Speed: class speed after refits, ignoring damage; a squadron uses its slowest ship. Yes.
- G. Eldar +2 for every variable-speed hull; Dark Eldar use the normal rule. Yes.
- Crippled term explained: initiative is recomputed at the start of each round (`G.roundRanks=roundRanks()`), and each crippled ship in a unit costs it a flat 1 while it stays crippled, not cumulative per round (ABFG System 1: "a crippled ship has -1 initiative", applied from the next turn).
