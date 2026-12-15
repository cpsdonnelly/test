# Necron sickles · stock art done, Shroud routing outstanding

Compared class profiles, refit changes and size table with [XR Necrons](https://github.com/cpsdonnelly/BFG/blob/8fe350fb2496b675f8ec43d532c532bf5a071b8f/bfgxr/rules/10_necrons.md#L89) lines 89–110, 123–143. Six ship profiles agree on weapon strengths, arcs and portal counts. Fixed faction paint, -Z prow and original size keys; no rule edits. Crescent shapes, jade/gold and the specific emitter geometry are art interpretations, not rules. Lightning (30) is one distributed mount, not FP per prism. Whip (45) is a single raised prow crystal above forward contacts, not a row of barrels. No aft batteries. Portal wells count S, star pulse is the elevated ringed sphere (area, not aimed). No new sounds. Non-ship defences outside this pass.

- [x] Cairn: vaults, double shell, L/F/R FP20 and whip 6, pulse, four wells.
- [x] Reaper: tandem sickles and sensor spikes, L/F/R 12 and whip 5, pulse, three wells.
- [x] Scythe: hooked blade with lateral contacts only (8); prow whip 4 L/F/R, pulse, three wells.
- [x] Shroud: long open horns, veil hoop, sensor spikes, one well, L/F/R 10. Refit meshes remove sensors, War also trades hoop for paired housings and armour, Khopesh removes front lightning contacts, Cartouche reduces side contacts, either adds whip, combined uses one larger crystal.
- [x] Jackal and Dirge: forward contacts only (4 and 3); thick sickle and single well vs delta fins, shallow tail and no portal. Dirge support uses the same mount.
- [x] Route `shroud${mask}Fit255` (mask 1 khopesh, 2 cartouche, 4 warShell; sum them, zero uses stock) to fitted visuals and base aliases for replay. No custom command/Tesla ornament; changes to power distribution do not replace mount type.

Staged 13 bool properties; equal-size visual comparison of all six stock and Shroud masks 1, 2 and 7. Adjusted Cairn silhouette, whip height and output brightness afterward. Not an actual deployment, refit picker, replay, phone or live test.
