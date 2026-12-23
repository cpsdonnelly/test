# Does looking ahead help Tuned?
22 December · interim, not the final 20 pairs per side.

**Read the fresh games first.** Tuned at 400,000 games against Normal. Each pair repeats the same starting fleet, mission, side and random seed. Only Tuned gets Hard’s movement search in the second game. It compares candidate moves by playing ahead through an enemy reply. It does not retrain Tuned.

482 of 1,240 pairs validated. 9 Destroy the Docks checks kept search off both times and all matched. 10 failed attempts excluded. Earlier games helped select these 62 weak sides (under 40% wins), so improvement there can be inflated. New games avoid reusing those seeds but still cover selected weaknesses, not the whole game.

## Fresh games

**58 → 71 wins in 207 (+13)** · 28.0% → 34.3% wins.

Without search ↓ | Win with | Draw with | Loss with
---|---:|---:|---:
Win | 42 | 0 | 16
Draw | 2 | 2 | 0
Loss | 27 | 2 | 116

Search changed 1,119 of 6,095 movement choices (18.4%). Different decisions need not change the winner.

- Attacker: 30 → 33 wins in 103 (+3)
- Defender: 28 → 38 wins in 104 (+10)
- Direct: 25 → 32 wins in 91 (+7)
- Conditional: 16 → 14 wins in 70 (-2)
- Neither: 17 → 25 wins in 46 (+8)

Direct = at least one explanation predicted a direct movement effect. Conditional = only indirect possibilities. Neither = none of the proposed causes looked reachable by search. These three groups partition the same games as attacker/defender.

Approximate 95% paired range: -0.0 to +12.6 percentage points, treating pairs as independent. Zero remains plausible. Repeated missions and unfinished slow games add uncertainty.

## Earlier games

**40 → 77 wins in 266 (+37)** · 15.0% → 28.9% wins.

Without search ↓ | Win with | Draw with | Loss with
---|---:|---:|---:
Win | 25 | 1 | 14
Draw | 2 | 3 | 5
Loss | 50 | 4 | 162

Search changed 1,395 of 7,595 movement choices (18.4%). Different decisions need not change the winner.

- Attacker: 23 → 42 wins in 125 (+19)
- Defender: 17 → 35 wins in 141 (+18)
- Direct: 16 → 28 wins in 115 (+12)
- Conditional: 12 → 21 wins in 86 (+9)
- Neither: 12 → 28 wins in 65 (+16)

Direct = at least one explanation predicted a direct movement effect. Conditional = only indirect possibilities. Neither = none of the proposed causes looked reachable by search. These three groups partition the same games as attacker/defender.

## Where it changed most on fresh starts

- Privateer Scenario I: The Wolf Packs · defender: 0 → 2 wins in 4 (+2)
- Parol’s Bait · defender: 1 → 3 wins in 4 (+2)
- Death and Glory! · defender: 0 → 2 wins in 3 (+2)
- The Master Node (Solblades, scenario one) · attacker: 1 → 3 wins in 3 (+2)
- Starblade II: Veil of Sorrow · defender: 2 → 1 wins in 3 (-1)
- Convoy Run Variants (with Eldar rules and variant convoy ships) · defender: 2 → 1 wins in 3 (-1)
- The Shattered Gate · attacker: 2 → 1 wins in 3 (-1)
- Warp Storm · attacker: 3 → 1 wins in 4 (-2)

My read: search rescued losses but also threw away wins. Gains even outside the predicted movement cases mean the original explanations are incomplete. Compare the first changed move in both rescued and lost games before crediting a cause. Keep training unchanged.

## Every tested side · ranked by fresh net wins

**Privateer Scenario I: The Wolf Packs · defender** (conditional)  
Fresh: 0 → 2 wins in 4 (+2)  
Earlier: 0 → 0 wins in 5 (+0)

**Parol’s Bait · defender** (direct)  
Fresh: 1 → 3 wins in 4 (+2)  
Earlier: 1 → 1 wins in 4 (+0)

**Death and Glory! · defender** (direct)  
Fresh: 0 → 2 wins in 3 (+2)  
Earlier: 2 → 2 wins in 4 (+0)

**The Master Node (Solblades, scenario one) · attacker** (direct)  
Fresh: 1 → 3 wins in 3 (+2)  
Earlier: 1 → 2 wins in 4 (+1)

**Scenarios Involving Space Marines (five variant ideas) · attacker** (direct)  
Fresh: 0 → 2 wins in 3 (+2)  
Earlier: 2 → 2 wins in 4 (+0)

**The Asteroids (Eldar Haven, scenario one) · attacker** (neither)  
Fresh: 1 → 3 wins in 3 (+2)  
Earlier: 2 → 4 wins in 4 (+2)

**Pirate Hulks (Scenario 2, untitled in the text) · defender** (neither)  
Fresh: 0 → 2 wins in 3 (+2)  
Earlier: 0 → 2 wins in 4 (+2)

**The Longest Travel · defender** (neither)  
Fresh: 1 → 2 wins in 4 (+1)  
Earlier: 0 → 1 wins in 5 (+1)

**Alien Intervention · defender** (direct)  
Fresh: 1 → 2 wins in 4 (+1)  
Earlier: 0 → 2 wins in 5 (+2)

**Raid First Scenario: Ork raiders vs Imperial convoy · defender** (direct)  
Fresh: 1 → 2 wins in 4 (+1)  
Earlier: 1 → 1 wins in 4 (+0)

**Convoy · attacker** (conditional)  
Fresh: 1 → 2 wins in 4 (+1)  
Earlier: 1 → 2 wins in 4 (+1)

**Capture the Research Platform · attacker** (conditional)  
Fresh: 1 → 2 wins in 4 (+1)  
Earlier: 0 → 1 wins in 3 (+1)

**Boarding Party (BFG half) · attacker** (neither)  
Fresh: 1 → 2 wins in 4 (+1)  
Earlier: 1 → 2 wins in 4 (+1)

**Space Assault · attacker** (direct)  
Fresh: 1 → 2 wins in 3 (+1)  
Earlier: 2 → 3 wins in 4 (+1)

**Protect the Salvage · defender** (direct)  
Fresh: 1 → 2 wins in 3 (+1)  
Earlier: 0 → 0 wins in 3 (+0)

**Execution Hour · defender** (neither)  
Fresh: 2 → 3 wins in 3 (+1)  
Earlier: 0 → 2 wins in 4 (+2)

**Line of Gehenna · attacker** (neither)  
Fresh: 2 → 3 wins in 3 (+1)  
Earlier: 1 → 2 wins in 4 (+1)

**Starblade VI: Unravelling Visions · defender** (conditional)  
Fresh: 0 → 1 wins in 3 (+1)  
Earlier: 0 → 3 wins in 4 (+3)

**Corribra: Mission I, First Blood · attacker** (neither)  
Fresh: 1 → 2 wins in 3 (+1)  
Earlier: 0 → 1 wins in 4 (+1)

**Navigate The Storm · defender** (conditional)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 0 → 0 wins in 5 (+0)

**Let them burn! (Solblades, scenario two) · defender** (direct)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 0 → 0 wins in 5 (+0)

**Cadian Line · attacker** (direct)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 0 → 1 wins in 5 (+1)

**Battle 3: Laurentix · defender** (direct)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 0 → 0 wins in 5 (+0)

**Do not falter! (Solblades, scenario six) · defender** (conditional)  
Fresh: 0 → 0 wins in 1 (+0)  
Earlier: 0 → 0 wins in 5 (+0)

**Diversions · attacker** (direct)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 0 → 0 wins in 5 (+0)

**Kill the Hive (Solblades, scenario three) · attacker** (neither)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 0 → 0 wins in 5 (+0)

**Starblade IX: Starblade · attacker** (conditional)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 0 → 0 wins in 5 (+0)

**Starblade VIII: Tears in Motion · attacker** (conditional)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 0 → 0 wins in 5 (+0)

**Asteroids? (Solblades, scenario four) · attacker** (direct)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 0 → 0 wins in 5 (+0)

**Pelucidar · defender** (direct)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 0 → 0 wins in 3 (+0)

**Battle 1: The Crown Belt · defender** (direct)  
Fresh: no results yet  
Earlier: 0 → 1 wins in 5 (+1)

**Down the 'Slot' (First Scenario of the Black Star Express set) · defender** (direct)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 0 → 0 wins in 5 (+0)

**Antioc 1: Reconnaissance Run · defender** (conditional)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 1 → 0 wins in 5 (-1)

**Down the Slot, pt. 2: Through the Wrecking Yard! · defender** (direct)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 0 → 3 wins in 5 (+3)

**Antioc 4: Carrier Clash · attacker** (neither)  
Fresh: 0 → 0 wins in 4 (+0)  
Earlier: 0 → 1 wins in 5 (+1)

**Battle 1: Reconnaissance Run of Antioc (Elaysion) · defender** (neither)  
Fresh: no results yet  
Earlier: 1 → 3 wins in 5 (+2)

**Daemon Blockade · attacker** (conditional)  
Fresh: 1 → 1 wins in 4 (+0)  
Earlier: 2 → 1 wins in 5 (-1)

**Macharia’s End · attacker** (conditional)  
Fresh: 1 → 1 wins in 4 (+0)  
Earlier: 2 → 1 wins in 5 (-1)

**Corribra: Mission III, Saving the Thebes · defender** (direct)  
Fresh: 1 → 1 wins in 4 (+0)  
Earlier: 0 → 0 wins in 5 (+0)

**The Engagement at Norduun · defender** (direct)  
Fresh: 4 → 4 wins in 4 (+0)  
Earlier: 1 → 2 wins in 4 (+1)

**The Road to Hell · attacker** (direct)  
Fresh: 2 → 2 wins in 3 (+0)  
Earlier: 1 → 2 wins in 4 (+1)

**Deadline (BFG half) · attacker** (direct)  
Fresh: 3 → 3 wins in 3 (+0)  
Earlier: 2 → 1 wins in 4 (-1)

**Surprise at Lachlon II · defender** (conditional)  
Fresh: 1 → 1 wins in 3 (+0)  
Earlier: 0 → 1 wins in 4 (+1)

**The Bait · defender** (neither)  
Fresh: 2 → 2 wins in 3 (+0)  
Earlier: 1 → 1 wins in 4 (+0)

**Privateer Scenario II: Tau Space, Tau Trade · defender** (direct)  
Fresh: 2 → 2 wins in 3 (+0)  
Earlier: 2 → 1 wins in 4 (-1)

**Commerce Raiders · defender** (neither)  
Fresh: 2 → 2 wins in 3 (+0)  
Earlier: 1 → 2 wins in 4 (+1)

**Defensive Ring · defender** (neither)  
Fresh: 1 → 1 wins in 3 (+0)  
Earlier: 1 → 2 wins in 4 (+1)

**Hunter, Prey · defender** (neither)  
Fresh: 2 → 2 wins in 3 (+0)  
Earlier: 2 → 2 wins in 4 (+0)

**Rath's Last Stand · defender** (neither)  
Fresh: no results yet  
Earlier: 0 → 0 wins in 1 (+0)

**Line Breaker · attacker** (direct)  
Fresh: 1 → 0 wins in 4 (-1)  
Earlier: 0 → 1 wins in 5 (+1)

**The Gauntlet · defender** (direct)  
Fresh: 1 → 0 wins in 4 (-1)  
Earlier: 0 → 1 wins in 5 (+1)

**Ahbtospar's Folly (Solblades, scenario five) · attacker** (conditional)  
Fresh: 1 → 0 wins in 4 (-1)  
Earlier: 0 → 2 wins in 5 (+2)

**Craftworld Assault · attacker** (conditional)  
Fresh: 1 → 0 wins in 4 (-1)  
Earlier: 1 → 0 wins in 5 (-1)

**Unknown Weapons · attacker** (conditional)  
Fresh: 1 → 0 wins in 4 (-1)  
Earlier: 2 → 3 wins in 5 (+1)

**The Race Is On (Space Marine variant of Planetary Assault) · defender** (conditional)  
Fresh: 1 → 0 wins in 4 (-1)  
Earlier: 1 → 0 wins in 4 (-1)

**Sink the Bismark · attacker** (conditional)  
Fresh: 3 → 2 wins in 4 (-1)  
Earlier: 0 → 3 wins in 4 (+3)

**Planetary Assault · attacker** (conditional)  
Fresh: 2 → 1 wins in 4 (-1)  
Earlier: 1 → 3 wins in 4 (+2)

**Starblade II: Veil of Sorrow · defender** (direct)  
Fresh: 2 → 1 wins in 3 (-1)  
Earlier: 1 → 1 wins in 4 (+0)

**Convoy Run Variants (with Eldar rules and variant convoy ships) · defender** (conditional)  
Fresh: 2 → 1 wins in 3 (-1)  
Earlier: 1 → 1 wins in 4 (+0)

**The Shattered Gate · attacker** (neither)  
Fresh: 2 → 1 wins in 3 (-1)  
Earlier: 2 → 3 wins in 4 (+1)

**Warp Storm · attacker** (direct)  
Fresh: 3 → 1 wins in 4 (-2)  
Earlier: 0 → 1 wins in 5 (+1)
