# 19 Dec 2026 · Diversions (90004) · Crowe AI change log

**Initially dev-only; later reported live in v5078.** In Diversions, Crowe must capture Metis by boarding to win. Destroying her is a draw (Warp Rift 34, Diversions victory conditions). The issue was action selection, not the approach or boarding dice.

1. Before: Standard chose Metis as a target, then ordinary combat value or strength could veto boarding. In 14 reproduced records, 13 had an eligible target but no one declared a boarding.
2. First fix (superseded): prioritize boarding whenever legal against Metis. 13/14 games with declarations, 3 wins. The creator wanted the AI to consider shooting when better.
3. Current: `game.js` → `croweBoard908`, `plan908`, `capture908`. Standard compares splits of eligible ships between direct gunfire and a joint boarding. Alternate activations consider the ship acting now and already committed boarders. The estimate uses guns that bear, shielding, existing brace, likely hull damage and boarding odds. A weakening volley can improve a later capture; wrecking Metis salvages a draw.

**AI assumptions, not rules:** win 1, draw 0.5, loss 0. Waiting discounts a future capture by half, not a measured return rate. Tied grapples approximate repeated odds. No forecast of torpedoes, fresh brace choices, criticals, hazards or future maneuvers. No changes to combat rolls, human controls, victory conditions or Sharp training. No new tuning weights. Measure repeat contact before tuning the discount.

**Evidence:** `audit/croweChoice.mjs` passed five scripted decisions including holding off to shoot. On the same 14 historical Standard records (seven paired fixtures), the comparison still boarded at every opportunity and won 3/14. No demonstrated improvement over automatic boarding. Alternate activation not battle-tested. See `audit/balance210-56k.md` for baseline, replay table and other scenarios.

**Not game changes:** reviewed 168 records from 21 other scenarios. The separate replay comparison stopped at step zero without a preceding vector; 20/30 baselines matched. Turning off Deadline’s cannon flipped three matched losses in a diagnostic copy only. The cannon, generators, Pelucidar margin and shockwave rules were not changed. No change to published v5063, the running training job or pilot labels.
