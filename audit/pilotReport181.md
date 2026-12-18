# What a pilot label means

A pilot here means the computer strategy steering a fleet, not a ship’s captain or a player’s name. The training record stores which strategy controlled each team. The learned evaluator is meant to estimate how a position will turn out, so it matters which side was in which strategy’s hands.

Example: Normal controls the left fleet and Sharp the right. The recorder already puts them in that order when they swap seats for a rematch. The exporter was swapping them **again** for the reversed seat. It could tell the new evaluator Sharp played Normal’s position. It did not change who actually played, the scores or the ongoing Sharp weight tuning. When both sides say Sharp, that label alone can’t distinguish frozen and tuned versions.

The corrected exporter looks up the side about to play and the other side directly. I compared both labels against 500 recorded battles: 6,932 positions, including 3,631 with different strategies. Zero mismatches in that sample. I kept the recordings; earlier exported arrays need rebuilding before training. That does not mean the new network is trained or stronger.

## What else has moved

- 57 cards retained: now 52 attempted, 5 queued. Not 52 completed. Settings now opens from the start menu. I changed a binding and reset it on a simulated phone. Reopening still needs a test.
- 8 offline reload combinations passed, and I’m checking actual launches. The skip warning selects an unused ship; full turn-flow checks are pending. Campaign appeals passed simulated reloads for 23 lists and a separate three-list Tyranid test.
- Sharp is still running. At the 280,000 checkpoint, Sharp and stock each won 13/20 against Normal, and Normal won 7/20 against Normal. Same 20 Gothic openings, not a full comparison. No adoption or publication. The five search comparisons are a separate experiment.
- [All tasks, with the earlier status snapshot and Claude’s full checklist](/cdn/value.ab4010a17c234b7d0288ebb853e160e66a8756542dbab349aaf4c56e82f9d7cf.md)
