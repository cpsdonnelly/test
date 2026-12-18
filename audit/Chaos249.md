# Chaos miniature pass · build only · 15 December
Reference [XR 07, Chaos](https://github.com/cpsdonnelly/BFG/blob/8fe350fb2496b675f8ec43d532c532bf5a071b8f/bfgxr/rules/07_chaos.md#L63) direct from creator repo (not a local checkout). Title reference a2279412. Compared the two Chaos lists and Incursion, game class tables including capitals85 and Macharia’s End. No new XR-only hulls, no neutral Blackstone scenario scenery change. Rogue Trader Murder/Carnage reuse these bodies. Havoc here is havoc, NOT nhavoc.

[x] = base card compared, renderer replaced, staged musterUnit → placeUnit produced that property, capture → JSON → project returned that key. Tested 19/19 via adapted fleet246 harness with crusade13 plus pk102, not a legal fleet assertion. Port density illustrative only. B batteries, L lances, T torps, bay numbers from source per side. B prow and all dorsals cover L/F/R; fixed prow L/T front unless noted.

- [x] 63 despoiler: B, bays 2 each + 4 prow, dorsal L; was Desolator
- [x] 65 desolator: L sides, dorsal B, prow T
- [x] 72 repulsive: B, dorsal L, prow T; was Carnage
- [x] 81 styx: bays 3, dorsal L, prow B; was Murder
- [x] 83 hades: B, dorsal + prow L; was Carnage
- [x] 84 acheron: L, dorsal L, prow B; was Carnage
- [x] 90 devastation: L, bays 2, prow B; was Murder
- [x] 91 carnage: two B banks (45/60), prow B
- [x] 92 inferno: L then B, prow B; old Murder clone
- [x] 93 murder: B, prow L
- [x] 94 slaughter: B then L, prow B, swept fins
- [x] 100 fanatic: B, prow L; was Murder
- [x] 101 schismatic: L, prow T; was Slaughter. **Rules discrepancy** XR says wide L/F/R but game class has arc front and no wide120, unlike PK. Check launch and first-run validation separately.
- [x] 102 heretic: B, prow B; was Carnage
- [x] 108 idolator: B + fixed L
- [x] 109 infidel: B + T
- [x] 110 havoc: B + fixed B; was Idolator
- [x] 111 iconoclast: B only; was Infidel
- [x] 117 pk102: B, prow B, wide T, dorsal L, central Armageddon iris; was Desolator-derived

## Follow-through
- [x] Staged engine close comparison Styx / Murder / Desolator / Despoiler / PK / Infidel: stepped silhouette, broadside and bay breaks visible. Added clearance over prow lip, lowered PK torpedo chin. Shape, hues and horned visor are art choices not source drawings.
- [ ] Route fitted **murder + lance83 → murderLance249**, **despoiler + prow85 → despoilerFish249** in game skin79 + chronicle accepted keys; if duel offers these fits, route in online too. Both renderer files built; shared code outside this lane. spire85 changes strength/range not mount family, compatible with either Despoiler. Craft changes use same bay geometry.
- [ ] Verify all at actual zoom, both sides, duel, fitted replay and fleet frame budget before signoff. Staged keys are not an end-to-end UI or live test.
