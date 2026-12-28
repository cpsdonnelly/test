# Self-play plan (code built 26 December on the owner's OK; not started, waits for a match win)

The learned evaluation judges positions, the search picks moves with it, the games it plays teach the next network. One turn of that loop is a generation.

**Starts when** a network beats the hand-written evaluation in `tools/net-match.sh`: the whole 95% range above 50% in `seen`, and not clearly below 50% in `sheets`. The matches against Hard and Normal only show its level. A network that loses that match writes worse lessons than the tuned AI already gives. If it isn't settled, collect more tuned games first.

## One generation

1. **Play about 8,000 games**: 6,000 battles, the champion against itself once, every other meeting from both seats.
   - Pilots: 70% champion against itself, 20% champion against an older champion or the hand-judged search, 10% against Normal. The mix stops it learning to beat only itself.
   - Missions: every released one. Each gets a floor, and the rest go to missions where the network's predictions are worst.
   - Fleets: random legal fleets of every faction and size, as now.
   - Thinking: one squadron move in four gets the full search (6,2). The others get a quick one (3,1).
   - Trying things: in the first half of the game, one move in ten takes another candidate from within the search's noise. Such moves are marked in the record.
2. **Save** the position, final result, each full search's own value, and every candidate move with its score. The candidates later train a move ranker; they can't be recovered if not saved now.
3. **Train** on from the champion.
   - Target for win, draw, loss: 75% the final result, 25% the search's value of that position. The result is the truth but carries all the dice; the search's value averages dice but is only an opinion. Test 0% against 25% once, in generation 1.
   - Games: the last four generations, plus a share of the tuned games that halves each generation.
   - Player code: `search` becomes a pilot the network knows beside `sharp` and `heur`. Leaves are then asked about search play.
   - Validation and test fixtures never enter training.
4. **Match** the new network against the champion, same search and thinking time. 200 pairs, then up to 600, with stopping limits fixed beforehand. It becomes champion only if clearly stronger. Otherwise its games are kept and the champion stays.
5. **Anchor.** Every champion also plays 150 pairs against the hand-judged search and against Normal. If that score falls while it keeps beating its predecessor, it is going in circles: stop.

**Ends** after two generations in a row without a new champion.

## Cost

One searched game was measured at about 20 seconds at 6,1 and 750 points. At 6,2 and 1,000 points expect about a minute (estimate; Savi's match will measure it). The mixed search should bring that to about 35 seconds. With three games at once that is about 300 games an hour on one machine: 8,000 games take a bit over a day, the matches about half a day more. Three machines share one generation in under a day. The tuned games cost about a second each, so this data is some 30 times dearer. That is why it starts from the pooled network.

## Running it

`learned/selfplay.mjs` runs the loop. Every step saves as it goes; the same command carries on.

- `node learned/selfplay.mjs start DIR net.json TUNED` begins with that champion. TUNED is a folder of saved tuned games.
- `node learned/selfplay.mjs play DIR NAME 2000` plays this machine's share, in battles (6,000 are a generation). NAME must differ on each machine, or they play the same battles.
- `node learned/selfplay.mjs learn DIR` trains, plays the match and the anchors, and opens the next generation.
- `node learned/selfplay.mjs loop DIR NAME` does it all on one machine.

With several machines, copy DIR to each after `start` or `learn`, run `play`, and gather every machine's `gN/snaps` files in one copy before `learn`. Keep `SEARCH` the same everywhere. A rules change needs a new folder, started from the champion.

`state.json` holds the champions and each generation's scores. Saved positions gain `judged` (the search's win, draw, loss and margin) and `search` (each squadron decision: ship, full search or quick, which candidate was played, whether it was a trial move, and every candidate's place, heading, Lock On, mean score and rollouts).

- Matches look after 200, 400 and 600 pairs and promote above 2.289 standard errors, the limit for three looks.
- Eight positions are kept from a self-play game, four from a tuned one.
- Passes are judged on held-out self-play games once there are 500 such positions.
- Still to try: judging the position straight after our own move, without playing the enemy's reply. It would halve the cost if it plays as well.

## What this can't teach yet

The search only chooses moves and Lock On. Special orders, targets, torpedoes, attack craft and boarding still follow the tuned AI, in real play and inside the search. So self-play first improves manoeuvre. After it stops gaining, in this order:

1. Search special orders, then torpedo and craft launches, then targets.
2. A move ranker trained on the saved candidates replaces the random ones.
3. Re-tune the tuned AI's weights against the champion, since it flies every look-ahead.
