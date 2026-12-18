# Claude batch review, part 1 · 16 Dec 2026

Checked against the printed text in the BFG-Scenarios extracts (`extracted/distant_darkness/`). Rulings: **keep**, **correct** (change the build), or **open** (needs the source or the person). Only the items below were checked in this pass. The rest of audit/savi-guesses.md is still to review; it is listed at the end.

## 709 · The Lost Tale (fan40131, sheet 146)

Printed text (dd-ch1-sub7, p.26): 120 × 120 cm, Outer Reaches, 10 cm asteroid field on one edge. A Merchant (Ion Cannon variant) touching the opposite edge. Ly'tan's shuttle marker 30 cm from the Merchant, speed 15 cm, a 4+ save when hit by enemy fire (the "jinx"), first turn. Endtime: the shuttle must reach the field intact.

1. **Ordnance marker (ruling, amended 16 Dec; supersedes the earlier "ship-class, drop the 6+").** Owner ruling: the shuttle is an ordnance marker. Enemy fire hits it on a 6+ and batteries use the rightmost (ordnance) gunnery column. An unsaved hit destroys it. Support in the printed text: the shuttle is called a marker and given only a speed (no armour, hits, shields, turrets or turn rate). It "also has" a jinx save, which is a rule added to a unit that otherwise has none. In sub-mission nine, the railgun's "another marker" target is a Barracuda, a Tau fighter at its normal 25 cm. So both firing units in that scenario are ordnance markers carrying weapons specific to the scenario. The jinx is a separate save and must not reuse the resilient-craft save. The resilient 4+ (Thunderhawks, Mantas; `craftSaves` via `interceptLoss`) only covers enemy craft and never covers hits from capital ships. The jinx covers every hit from enemy fire, including the Merchant's ion cannon and batteries (and, in sub-mission nine, the Barracudas' 5+ shots). Build impact: `marker713` (game.js) currently builds the shuttle and Barracudas as 1-hit ships with armour 6 and fixed to-hit lance weapons. Move them to the ordnance-marker targeting path, or show that the current model gives the same results. Then apply the 4+ jinx to each hit from any enemy source.
2. **Pursuer and Merchant (keep, label the guess).** The text says "a Merchant (Ion Cannon variant)" opposes the shuttle; it does not name Dal'yth or say whether it may move. A mobile pursuer is the simplest reading. Keep it as a guess in the record.
3. **Placement (keep, label the guess).** Only "touching the opposite edge" and "30 cm away" are printed. Centring the Merchant on the edge, the straight-ahead line, and both facing the top are your choices. Label them. Measure the 30 cm from the centre of each base, and say so in the record.
4. **Shuttle stats (keep, label the guess).** No hit points, turn rate, weapons or class are printed. One hit point, a 90° turn and no weapons are guesses. Keep them and label them.
5. **Save (keep).** "A 4+ save roll when it is hit by enemy fire" is per hit, not blanket protection. Your reading is right. Check that the save applies to every hit from enemy fire, the Merchant's included (see item 1), and to no other damage (blast markers, hazards).
6. **Reaching the field (keep).** "Must reach the asteroid field intact" is open: enter it, or pass through and off the table. Your reading (leading base touches the inner boundary) is the simplest that plays. Keep it, label it.
7. **Failure and no cap (keep, add one gap).** "Destroyed before reaching it" loses. The text gives no cap. Add one case the text leaves open: a shuttle that leaves the table without reaching the field, or a game with no contact after a long stalemate. Choose one rule and label it. Do not leave the verdict unset.

## 141 · Garit's Escape (sub-mission nine, Distant Darkness p.38)

1. **Barracuda arrivals: one edge per group (correct).** The text says the Barracudas "show up from a randomly decided table edge except the asteroid field edge." One roll sets one edge for the group that arrives. Your build gives each Barracuda an independent edge. Change it to one edge per arrival group, decided by one roll each movement phase.
2. **D3 each movement phase (keep, open on which phases).** "The Empire Tau player rolls a D3 at the start of each movement phase." Your reading (both sides' movement phases, including turn one) is a fair reading of "each movement phase". Keep it and label it. Flag that the roll belongs to the Empire Tau player.
3. **Shuttle speed, jinx, railgun (keep).** Speed 20 cm, 4+ save per hit, small railgun 15 cm, a 6+ hit destroys a marker. These are printed.
4. **Barracuda profile (keep).** Speed 25 cm, fire up to 15 cm, hit on 5+. Printed. "One die each" and "single-hit markers" are your choices; label them if they are not in the text.
5. **Top belt contact wins (keep, label).** The endtime says "must reach the asteroid field intact". Top-belt contact is your reading. Keep it.

## 714 · Mission Nine (Distant Darkness p.37), partial

1. **Asteroid corner (open).** The text places a 20 × 30 cm field in a corner, the Distant Darkness deployment zone, but does not say which corner. "NW" is your choice. Label it.
2. **Fleet lists (keep).** Printed: Distant Darkness fleet and the Tau fleet with random leadership; the Tau Kor'O list is printed.

## Light and Darkness (703, p.20), partial

1. **Zero escapes favour Tau (keep).** The text puts 1 to 2 escapes as a Major Tau victory, so zero is Tau's.
2. **Trigger at 45 cm (keep).** Printed: "when Ry'zon gets into weapon range (45cm) of the freighters." Keep it at movement completion, as you have it.
3. **Capture as a hostage (keep).** Printed: the Tau player must "take them as hostages by eliminating all enemy forces before any freighter leaves the area." Your capture rule is the simplest reading of that.
4. **Standard Protector standing in for Phase II (open).** I did not check this against the page.

## 720 · Into the Claw (10136), verdict

1. **Exact 9 of 18 is a plain draw (keep).** The text says "more than 50%" survived gives a losing draw, "less than 50%" a winning draw. Neither covers exactly 50%. Keep the even draw and label it as your call.
2. **Disengaged Tyranids count as survivors (keep).** The text says "survived", and it does not say that disengaged ones are removed. Keep.
3. **"Non-destruction end with Tau still present = contact lost" (correct).** This is not in the text. The printed end is: one fleet destroyed or disengaged completely. Remove the contact-lost rule, or label it as a guess and say which end it replaces.

## Not checked in this pass

Everything else in audit/savi-guesses.md: the Warp Rift 32 role entries (#728, #733 to #743), the convoy and tournament pack rulings (#744 to #754), Privateer I and II, the Gauntlet, Warp Rift 28 Raid I, Stolen Goods, To Find the Light, 715, 716, 717, 719, 721 to 727, Tactica Voidis Convoy 45, Mission Nine's full forces, and the Road to Hell (754). Each still needs a ruling. Those in the Warp Rift 32 chain should be checked against pp.10–11 of that sheet first, since #733 corrects #728.

Please batch the fixes: 709 items 1 and 7, 141 item 1, 720 item 3. Everything else above is keep or label.
