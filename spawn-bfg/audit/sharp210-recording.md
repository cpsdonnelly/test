# Sharp 210 · 19 Dec · recording on/off

Scope: 14 held records (seven sampled fixture sides, both candidate versions per side) from the first 11 committed steps. Not a strength test. No training ledger or archive changes.

Used the frozen worker in Node 24.14.0. Reconstructed the two candidate weight sets from the prior unrounded ledger vector, parameter ranges and seeded perturbation for each step. Matched each saved candidate tag and checked that its fixture was not skipped. Played both seats with the same seed, mixed opponent and stock opponent weights twice: recording every game vs no recording. All 14 two-seat replies agreed exactly on score, VP margin and observed seats; all 14 previously recorded sides matched the historical result, VP, turn count and scenario. The incorrect muster and cap combination was reproduced in the recordings. The pair returns the averages over both seats, not the budget. Fitness is margin/100 + 6 × (score − 0.5). No effect on these training inputs found. Keep the 14 out of learned exports: their budgets still refer to the draft. No claim about other fixtures, list legality, or settlement.

Fixture | archived seat | battle | candidate | two-seat score | two-seat margin
---|---:|---|---|---:|---:
sharp2m4545-3/97/crusade,crusade/4 | 0 | assault | c53d8531ed | 0.5 | -5.5
sharp2m4545-3/97/crusade,crusade/4 | 0 | assault | ad81a93286 | 0 | -172
sharp2m4545-5/82/hivefleet,gestating/1 | 1 | fan80111 | fcdae1a2cf | 0.5 | 0
sharp2m4545-5/82/hivefleet,gestating/1 | 1 | fan80111 | 9c3fd43fa3 | 0.5 | 0
sharp2m4545-5/18/corsair,kororvesh/0 | 1 | fan70506 | fcdae1a2cf | 0.5 | 55.5
sharp2m4545-5/18/corsair,kororvesh/0 | 1 | fan70506 | 9c3fd43fa3 | 0.5 | -105.5
sharp2m4545-6/67/harvest,banisher/2 | 1 | blockade | 271f3fee7c | 0.5 | -222
sharp2m4545-6/67/harvest,banisher/2 | 1 | blockade | 616ab5202c | 0.5 | -123
sharp2m4545-1/3/craftworld,armageddon/4 | 1 | convoy | f78b7fb4ea | 0 | -140.5
sharp2m4545-1/3/craftworld,armageddon/4 | 1 | convoy | e2e281fe5e | 1 | 245
sharp2m4545-10/33/merchantfleet,vanguard4/3 | 1 | blockade | 092ab9b10d | 0.5 | 104.5
sharp2m4545-10/33/merchantfleet,vanguard4/3 | 1 | blockade | 8a51952c71 | 0.5 | -87.5
sharp2m4545-10/56/explorator,greentide/1 | 1 | blockade | 092ab9b10d | 0.5 | -76.5
sharp2m4545-10/56/explorator,greentide/1 | 1 | blockade | 8a51952c71 | 1 | 60
