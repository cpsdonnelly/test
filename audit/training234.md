# 15 open AI tasks · 15 December 05:34 UTC
## Running and data quality
1. Continue attacker/defender tuning and checkpoint reports. 304,000 parent + 8,000 new = 312,000/2,000,000. Keep pre-release results separate. Next matched check 320,000, then every 20,000. No control result since release yet.
2. Check snapshot coverage, ship/weapon fields, VP, pilot labels and both archives. The double swap was fixed; 6,932 historical sampled positions and 1,083 fresh positions matched. A later 200-record sample has 1 empty snapshot list. Investigate separately; not evidence of a wrong label.
3. Give objective scenarios more training and ship destruction less. Proposed 3:2:1 objective/mixed/destruction per mission is staged only, not current. Preserve all 30 and hold evaluation sampling fixed. Report full wins separately from partials.
## Before changing Hard
4. Retest successful pilots under immediate Standard damage, not alternate pending damage.
5. Test final Sharp on unseen seeds against the frozen opponent with matched Normal and Normal vs Normal controls and uncertainty.
6. Stage weights only if the independent comparison supports adoption. No automatic live change.
## Further learning
7. Train targeting and splitting fire between ships and ordnance.
8. Try multi-turn flanking, screening, closing and kiting.
9. Train fleet selection separately, equal points, identical pilots, both seats, unseen opponents, all eligible missions.
10. Search for fleets with adopted weights only.
## Search paused / later research
11. Five matched search settings and learned evaluator vs baselines. Small trained networks agree across implementations on 24 positions; full quality and scale still open.
12. Compare Claude’s actual difficulty tiers and depth against Normal.
13. Isolate width vs depth (opening moves vs replies).
14. Test whether looking ahead to enemy replies improves on Hard.
15. Last priority: resumable 200-game admiral batches, learned position values and pruning.
