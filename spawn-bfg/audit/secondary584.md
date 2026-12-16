# #17 · Standalone deployment and hands · development evidence only

Read order581 item 1. Original local BFG-main archive, revision `d41a4788ac8e2b8fe20db70bc174197c36e65c4c`, bfgxr/rules, [XR14 lines 390–463](https://github.com/cpsdonnelly/BFG/blob/d41a4788ac8e2b8fe20db70bc174197c36e65c4c/bfgxr/rules/14_scenarios.md#L390-L463); numbers below are chapter:line. `node audit/secondary584.mjs` from world root (allow several minutes). Game line numbers at review time; script prints moving anchors. No rules, training, publication or gameplay changes.

## Daemon Blockade

**Reproduced a real distance mismatch, not a role-roll failure.** XR14:394,414,418: defender first, D6 thirds, any facing, not within **60 cm of attacker edge**; attacker within 15. `game.js:1009–1013 zonesOf` explicitly uses **40**; `layout` 3283 and `click` 8278–80 accept it. Ordinary Blockade separately uses a similar inset via game.js:1003 and charter526.js:5. This looks like the existing 2/3 adaptation to 120×80, not the printed distance. No new scaling assumed.

Seed 584, fresh normal-opponent games, empty terrain, both roles × four modes, actual `muster`, `deployPhase`, simulated player `click` and opponent placement. Stopped before first-turn choice. Of seven blockader stems in each deployment, counts inside 60 (nearest cm):

Mode | human runs | human blockades
---|---|---
Standard | 2 (50) | 7 (45)
Bag | 5 (44) | 7 (45)
Initiative | 4 (53) | 7 (45)
Adjusted bag | 5 (47) | 7 (45)

32 human placement clicks. All eight reached first-turn stage, all defender stems in rolled thirds, runners within 15, ten mines beyond 60 each. `deployPhase` 3409 rolls separately but automatically spaces mines at 63/67.6 cm; the defender has no within-third mine choice. Likewise `layout` returns fixed zone yaw; no player heading choice. `terrainPhase` 4117–22 appears to allow ordinary zone defaults rather than bounding to Outer Reaches/Deep Space (14:392); terrain UI not exercised.

**Proposal:** reconcile printed 60 versus adapted 40 explicitly before changing both blockade maps. If printed, use the same signed edge-distance predicate on every blocker stem in preview, confirmation and AI, not a fixed gap from runners; keep rolls and add facing and mine placement choice within rolled thirds. Stress-test crowded thirds and terrain: `aiPlace`'s last fallback places centre even if `layout.ok` is false. Avoid a smaller-zone softlock. Check battlezone picker separately. These are proposals, not approvals.

**Eligibility.** At the existing 1000 limit, default scenario rosters validate at 500/900 in every setup. `allowed236` 8386–90, `buildWhy` 2328: 24 runner lists, only Incursion and Crusade13 defending, not Chaos Renegades (XR07:222,265). Standard picker-style starter generation and validation: all 26 routes each orientation passed. Alternate defaults tested, not all alternate edits. XR14:406,410,416 specifically conditions Order vs Chaos on the 13th Black Crusade campaign; no standalone roster policy given. `game.js:3899,9078` preset and explicit role choice, not random role assignment. The rolls in setup are for thirds and initiative (14:394,400), not role. Campaign initiative at 1708–13 and benchmark override at 9853 are separate. **Do not add a random swap, force Order or change Renegades eligibility without a standalone decision.** If resolved, keep both picker and validator aligned.

## Hidden Convoy · standard only (game.js:3908)

`contactPick242` 3770 and eligibility249.js:31–58 hold a list **before** rolling if even one stock hand fails. Cycled the real player raider prompt through all lists with player attacking, checked held counts; patrol counts are non-Tyranid nonempty presets, not proof of every legal list. `hand256` counts below are exact unsupported ordered outcomes under current stock restrictions, weighting faces 1–3 separately. Not actual in-play failures.

Capacity | dice | patrols | held raiders | Harvest | Vanguard | total per list
---|---|---|---|---|---|---
2–3 | 3 | 18 | Vanguard | 0 | 91 | 216
4–5 | 4 | 19 | Harvest + Vanguard | 1 | 671 | 1296
6–7 | 5 | 20 | same | 26 | 4651 | 7776
8–9 | 6 | 20 | same | 406 | 31031 | 46656
10 | 7 | 21 | also Dynasty & both Banishers | 4937 | 201811 | 279936

Ran even capacities; odd partners follow same floor in 14:430 and game.js:3841–42. XR13:115 explicitly forbids Tyranid convoy defence. No equivalent faction-wide raider veto.

- XR14:430,437–439 waives most restrictions but not class/size maxima. XR10:182–185: fourth 6 exceeds three Shrouds at 155; other listed capitals exceed 200. **At seven dice** seven 4s also exceed 12 Dirges (two per 100 cap, Jackal pair costs 120). Thus 4936 histories with ≥4 sixes plus one all-four. A real cap conflict, not just stock order.
- XR13:176–177,244,250,290–291: if six effective escorts still required, three cheapest armed Kraken cost 105; drones cost 30 per single slot, so mixing cannot reach 100 either. Every 4 fails. Whether 14:430 relaxes this *minimum* needs ruling. Do not infer a general faction ban. Seven-die Dynasty and Banisher holds are observed stock failures, not separately proved impossible across all custom builds.
- `hiddenRun` 3841–53 still has generic Navy/Chaos benchmarks as fallback on null hand. Not observed reaching player play with current guard. Proposal: segregate fallback explicitly to benchmark only, surface impossible hand before deployment; no automatic reroll, substitution or relaxation without ruling.
- XR14:443,463 requires entry marker ≥45 from both long edges and same entry point for reserves. 80 < 90. `enter372` 3800–07 instead fans arrivals inside the edge; short side is rolled after contacts. This is distinct from contact inset 30. Resolve depth/entry first; no invented coordinates.

No claim of full matches, native device UI, campaign rules, all custom fittings or live verification.
