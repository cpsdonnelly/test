# Where movement search paid off

**Rath’s Last Stand · final, 23 Dec.** Without search: 3 wins, 13 draws, 4 losses. With search: 3 wins, 12 draws, 5 losses. All 20 pairs verified, 116 attempts excluded. Three results improved, four worsened, thirteen held. No net win gain; particularly severe timeout bias.
23 December • Tuned 400k versus Normal • frozen test rules, not the current build

**My read:** search does well when one squadron’s course can change the score before the opponent finishes replying. It struggles when it must commit several units now for a payoff several turns later. That’s a hypothesis, not a universal split between combat and objective missions. A special objective can still turn on one short approach.

**“Solved” here means below 40% without search and above 50% with it on the same completed sample.** Six sides qualify, three attacking and three defending. Not a guarantee of a majority next time: 11/20 is one win above half. Exactly 40% starts like The Asteroids (8→16) aren’t in the six. Ending at 10/20 isn’t above half either.

## The six crossings

**Boarding Party • attacker • 5/20 → 11/20.** The clearest fit. Kept all five wins, turned six losses into wins. Despite the name, the space battle uses ordinary victory points. In those six flips, Tuned scored more in five and conceded less in five. One went from 300–306 to 300–130 without scoring another point. Another went 277–490 to 502–490 without conceding less. So the gain wasn’t just killing more ships. I suspect weighing return fire helped avoid bad exchanges. We cannot tell which course or firing arc did it from final scores.

**Commerce Raiders • defender • 7/20 → 13/20.** Six rescues, no lost wins. My guess: better screens protect cargo or punish exposed raiders. This was the frozen version; the end records here show points, not cargo trajectories. Don’t credit a particular convoy tactic or assume it transfers after rule changes.

**Pirate Hulks • defender • 5/20 → 11/20.** Seven wins gained, one lost. A move shielding a vulnerable hulk or opening fire on the other one could pay off immediately. The final points don’t identify which hulk was threatened. Check both hulks’ damage after the reply.

**Capture the Research Platform • attacker • 6/20 → 11/20.** Four draws and two losses became wins; one win became a draw, one draw a loss. Most new wins came from breaking ties. One reversal includes the 400-point capture bonus, another goes from tied battle points to a win without that capture. Better exchanges and pirate points could matter as much as reaching the platform.

**Surprise at Lachlon II • defender • 7/20 → 11/20.** Six gained, two lost. Protecting Legatus Stygies during a dangerous approach fits the short forecast. But the results don’t distinguish successful docking from a turn-limit win. Weakest net crossing; check that distinction first.

**The Master Node • attacker • 6/20 → 12/20.** Six rescues, no lost wins, despite changing a move in only nine games. Three rescues landed more craft, easing the landing test. The other three landed the same number and rolled a pass instead. That’s a warning: changing play can change which dice get used. I’d credit better delivery as plausible, not all six wins as tactical fixes.

## Three different ways search falls short

**Macharia’s End • attacker • 6/20 → 6/20.** Not inactivity. It changed choices in all 20 games. Five losses became wins and five wins became losses. Only one win survived both ways. Earlier games improved 2/10 → 4/10, fresh games declined 4/10 → 2/10. Chaos needs the Planet Killer alive long enough to destroy Macharia, not a favourable exchange. The AI starts a three-turn charge on a reach check; charging constrains its course and orders. Search compares one unit’s movement through the next reply, not alternative charge schedules. My guess: it changes the screen without consistently protecting the whole firing window. Compare expected survival through the shot, not just damage next turn.

**Navigate the Storm • defender • 0/20 → 0/20.** Changed choices in 19 games. Best cargo saved was still three in either arm against a displayed target of five. This looks like a route or convoy coordination bottleneck. Check whether deployment, speed and exit timing even allow the required cargo through under pressure before tuning combat.

**The Race Is On • defender • 5/20 → 1/20.** Four wins lost, none gained. All four reversals ended with Marines at ten assault points and Chaos below ten. A tactically safer move may be a losing delay. Test turns to ten and points denied rather than fleet value alone.

## What I’d test next

1. Start with Macharia. At the first differing move, save both positions and play through the charge with matched dice by event. Record shield cover, threats bearing on the Planet Killer, crippling turn and shot. Compare the existing choice against a charge-window forecast.
2. Use Boarding Party as a positive check. Separate damage inflicted from damage prevented through the reply. For objective missions record cargo, docking, landings and assault pace separately from VP.
3. Validate on new seeds before adopting any change. The older matchups were selected for poor results. On fresh pairs across tested sides the lift was smaller (170/609 → 211/609). Don’t infer balance from 20 games, especially after checking many sides.

## Evidence and limits

Final: 1,240 verified pairs including 20 off/off controls. Frozen 400k comparison, not a test of the subsequent goal AI. The test compares up to eight courses, simulates the rest of the turn and an opponent reply using Sharp for both sides, not the actual Normal opponent, and can keep the original move. It doesn’t independently search deployment, fleet building or a multi-turn team plan. Paired verdicts show what changed, not the decisive move. Goal descriptions refer to the study’s scenario review, not independent proof every printed objective was implemented correctly.

## Paired evidence by side
Wins without → with. Gained/lost counts wins entering or leaving the win column, including changes from or to draws. Changed means at least one search override in that game. Fresh is a subset, not extra games.

**01 · TUNED DEFENDER — Navigate The Storm**  
0/20 → 0/20 · gained 0, lost 0 · changed 19/20 · fresh 0/8 → 0/8

**02 · TUNED ATTACKER — Destroy The Docks** • control  
0/20 → 0/20 · gained 0, lost 0 · changed 0/20 · fresh 0/8 → 0/8

**03 · TUNED ATTACKER — Line Breaker**  
2/20 → 1/20 · gained 1, lost 2 · changed 19/20 · fresh 2/10 → 0/10

**04 · TUNED DEFENDER — Let them burn! (Solblades, scenario two)**  
0/20 → 0/20 · gained 0, lost 0 · changed 13/20 · fresh 0/10 → 0/10

**05 · TUNED ATTACKER — Cadian Line**  
1/20 → 1/20 · gained 1, lost 1 · changed 20/20 · fresh 1/10 → 0/10

**06 · TUNED DEFENDER — The Gauntlet**  
2/20 → 4/20 · gained 4, lost 2 · changed 15/20 · fresh 2/10 → 2/10

**07 · TUNED ATTACKER — Ahbtospar's Folly (Solblades, scenario five)**  
2/20 → 3/20 · gained 2, lost 1 · changed 15/20 · fresh 2/10 → 1/10

**08 · TUNED DEFENDER — Battle 3: Laurentix**  
0/20 → 0/20 · gained 0, lost 0 · changed 20/20 · fresh 0/10 → 0/10

**09 · TUNED DEFENDER — Do not falter! (Solblades, scenario six)**  
0/20 → 0/20 · gained 0, lost 0 · changed 20/20 · fresh 0/10 → 0/10

**10 · TUNED ATTACKER — Diversions**  
0/20 → 0/20 · gained 0, lost 0 · changed 18/20 · fresh 0/10 → 0/10

**11 · TUNED ATTACKER — Kill the Hive (Solblades, scenario three)**  
1/20 → 1/20 · gained 0, lost 0 · changed 13/20 · fresh 1/10 → 1/10

**12 · TUNED ATTACKER — Starblade IX: Starblade**  
1/20 → 1/20 · gained 0, lost 0 · changed 0/20 · fresh 1/10 → 1/10

**13 · TUNED ATTACKER — Starblade VIII: Tears in Motion**  
0/20 → 0/20 · gained 0, lost 0 · changed 0/20 · fresh 0/10 → 0/10

**14 · TUNED ATTACKER — Asteroids? (Solblades, scenario four)**  
0/20 → 0/20 · gained 0, lost 0 · changed 19/20 · fresh 0/10 → 0/10

**15 · TUNED DEFENDER — Pelucidar**  
0/20 → 0/20 · gained 0, lost 0 · changed 20/20 · fresh 0/17 → 0/17

**16 · TUNED DEFENDER — Battle 1: The Crown Belt**  
1/20 → 1/20 · gained 1, lost 1 · changed 13/20

**17 · TUNED ATTACKER — Craftworld Assault**  
2/20 → 1/20 · gained 1, lost 2 · changed 19/20 · fresh 1/10 → 1/10

**18 · TUNED ATTACKER — Warp Storm**  
8/20 → 8/20 · gained 2, lost 2 · changed 19/20 · fresh 7/10 → 5/10

**19 · TUNED DEFENDER — The Longest Travel**  
2/20 → 4/20 · gained 3, lost 1 · changed 18/20 · fresh 1/10 → 3/10

**20 · TUNED DEFENDER — Down the 'Slot' (First Scenario of the Black Star Express set)**  
1/20 → 0/20 · gained 0, lost 1 · changed 19/20 · fresh 0/10 → 0/10

**21 · TUNED DEFENDER — Privateer Scenario I: The Wolf Packs**  
1/20 → 2/20 · gained 2, lost 1 · changed 17/20 · fresh 0/10 → 2/10

**22 · TUNED DEFENDER — Antioc 1: Reconnaissance Run**  
2/20 → 2/20 · gained 1, lost 1 · changed 17/20 · fresh 1/10 → 1/10

**23 · TUNED DEFENDER — Down the Slot, pt. 2: Through the Wrecking Yard!**  
2/20 → 7/20 · gained 6, lost 1 · changed 17/20 · fresh 1/10 → 3/10

**24 · TUNED ATTACKER — Antioc 4: Carrier Clash**  
3/20 → 8/20 · gained 6, lost 1 · changed 20/20 · fresh 2/11 → 4/11

**25 · TUNED DEFENDER — Battle 1: Reconnaissance Run of Antioc (Elaysion)**  
3/20 → 9/20 · gained 6, lost 0 · changed 19/20

**26 · TUNED ATTACKER — Daemon Blockade**  
4/20 → 3/20 · gained 1, lost 2 · changed 18/20 · fresh 2/10 → 2/10

**27 · TUNED DEFENDER — Alien Intervention**  
8/20 → 9/20 · gained 5, lost 4 · changed 20/20 · fresh 6/10 → 4/10

**28 · TUNED ATTACKER — Macharia’s End**  
6/20 → 6/20 · gained 5, lost 5 · changed 20/20 · fresh 4/10 → 2/10

**29 · TUNED DEFENDER — Corribra: Mission III, Saving the Thebes**  
3/20 → 2/20 · gained 2, lost 3 · changed 19/20 · fresh 1/10 → 2/10

**30 · TUNED ATTACKER — Unknown Weapons**  
4/20 → 4/20 · gained 3, lost 3 · changed 20/20 · fresh 2/10 → 0/10

**31 · TUNED DEFENDER — Raid First Scenario: Ork raiders vs Imperial convoy**  
4/20 → 5/20 · gained 4, lost 3 · changed 20/20 · fresh 2/10 → 2/10

**32 · TUNED ATTACKER — Convoy**  
4/20 → 5/20 · gained 3, lost 2 · changed 16/20 · fresh 2/10 → 3/10

**33 · TUNED DEFENDER — The Engagement at Norduun**  
10/20 → 14/20 · gained 7, lost 3 · changed 19/20 · fresh 8/10 → 8/10

**34 · TUNED DEFENDER — The Race Is On (Space Marine variant of Planetary Assault)**  
5/20 → 1/20 · gained 0, lost 4 · changed 15/20 · fresh 3/10 → 0/10

**35 · TUNED ATTACKER — B5 Capture the Research Platform**  
6/20 → 11/20 · gained 6, lost 1 · changed 16/20 · fresh 4/12 → 7/12

**36 · TUNED ATTACKER — B1 Sink the Bismark**  
8/20 → 12/20 · gained 6, lost 2 · changed 18/20 · fresh 6/10 → 6/10

**37 · TUNED ATTACKER — Boarding Party (BFG half)**  
5/20 → 11/20 · gained 6, lost 0 · changed 17/20 · fresh 3/10 → 6/10

**38 · TUNED ATTACKER — Planetary Assault**  
7/20 → 9/20 · gained 3, lost 1 · changed 15/20 · fresh 4/10 → 3/10

**39 · TUNED DEFENDER — Parol’s Bait**  
7/20 → 10/20 · gained 5, lost 2 · changed 20/20 · fresh 4/10 → 8/10

**40 · TUNED ATTACKER — Space Assault**  
7/20 → 9/20 · gained 4, lost 2 · changed 17/20 · fresh 4/10 → 6/10

**41 · TUNED DEFENDER — C1 Protect the Salvage**  
8/20 → 11/20 · gained 4, lost 1 · changed 20/20 · fresh 6/11 → 7/11

**42 · TUNED DEFENDER — Death and Glory!**  
5/20 → 9/20 · gained 7, lost 3 · changed 20/20 · fresh 2/10 → 5/10

**43 · TUNED ATTACKER — A2 The Road to Hell**  
8/20 → 15/20 · gained 7, lost 0 · changed 17/20 · fresh 6/11 → 9/11

**44 · TUNED ATTACKER — Deadline (BFG half)**  
7/20 → 8/20 · gained 2, lost 1 · changed 20/20 · fresh 4/10 → 4/10

**45 · TUNED DEFENDER — Starblade II: Veil of Sorrow**  
7/20 → 9/20 · gained 9, lost 7 · changed 20/20 · fresh 4/10 → 5/10

**46 · TUNED DEFENDER — Surprise at Lachlon II**  
7/20 → 11/20 · gained 6, lost 2 · changed 18/20 · fresh 4/10 → 6/10

**47 · TUNED DEFENDER — The Bait**  
7/20 → 6/20 · gained 1, lost 2 · changed 18/20 · fresh 4/10 → 4/10

**48 · TUNED DEFENDER — Privateer Scenario II: Tau Space, Tau Trade**  
5/20 → 3/20 · gained 0, lost 2 · changed 18/20 · fresh 2/10 → 2/10

**49 · TUNED DEFENDER — Convoy Run Variants (with Eldar rules and variant convoy ships)**  
9/20 → 9/20 · gained 1, lost 1 · changed 14/20 · fresh 6/10 → 6/10

**50 · TUNED DEFENDER — Execution Hour**  
9/20 → 17/20 · gained 9, lost 1 · changed 20/20 · fresh 6/10 → 10/10

**51 · TUNED DEFENDER — Commerce Raiders**  
7/20 → 13/20 · gained 6, lost 0 · changed 17/20 · fresh 4/10 → 7/10

**52 · TUNED DEFENDER — Defensive Ring**  
5/20 → 9/20 · gained 4, lost 0 · changed 17/20 · fresh 2/10 → 3/10

**53 · TUNED ATTACKER — The Master Node (Solblades, scenario one)**  
6/20 → 12/20 · gained 6, lost 0 · changed 9/20 · fresh 3/10 → 8/10

**54 · TUNED ATTACKER — Scenarios Involving Space Marines (five variant ideas)**  
5/20 → 9/20 · gained 5, lost 1 · changed 20/20 · fresh 2/10 → 5/10

**55 · TUNED ATTACKER — Line of Gehenna**  
12/20 → 15/20 · gained 3, lost 0 · changed 19/20 · fresh 9/10 → 10/10

**56 · TUNED DEFENDER — Hunter, Prey**  
7/20 → 10/20 · gained 3, lost 0 · changed 18/20 · fresh 4/10 → 6/10

**57 · TUNED ATTACKER — The Asteroids (Eldar Haven, scenario one)**  
8/20 → 16/20 · gained 8, lost 0 · changed 18/20 · fresh 5/10 → 9/10

**58 · TUNED DEFENDER — Rath’s Last Stand**  
3/20 → 3/20 · gained 1, lost 1 · changed 20/20 · fresh 3/17 → 3/17

**59 · TUNED DEFENDER — Starblade VI: Unravelling Visions**  
7/20 → 9/20 · gained 5, lost 3 · changed 18/20 · fresh 4/10 → 3/10

**60 · TUNED DEFENDER — Pirate Hulks (Scenario 2, untitled in the text)**  
5/20 → 11/20 · gained 7, lost 1 · changed 19/20 · fresh 2/10 → 5/10

**61 · TUNED ATTACKER — The Shattered Gate**  
10/20 → 14/20 · gained 5, lost 1 · changed 18/20 · fresh 7/10 → 6/10

**62 · TUNED ATTACKER — Corribra: Mission I, First Blood**  
6/20 → 8/20 · gained 2, lost 0 · changed 15/20 · fresh 4/12 → 5/12
