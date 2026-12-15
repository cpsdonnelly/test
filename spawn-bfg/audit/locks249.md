# #17 · faction eligibility review (build only)

**30/30 Forces entries checked. Implementation not signed off.** Pinned [XR 14](https://github.com/cpsdonnelly/BFG/blob/8fe350fb2496b675f8ec43d532c532bf5a071b8f/bfgxr/rules/14_scenarios.md); other chapters below refer to [same revision](https://github.com/cpsdonnelly/BFG/tree/8fe350fb2496b675f8ec43d532c532bf5a071b8f/bfgxr/rules). Searched faction chapters for explicit attacker/defender exceptions. Not an exhaustive validation of list construction, special assets or mission mechanics. `node audit/locks249.mjs`: 2,760 scenario × seat × orientation × list rows. Both orientations agree on totals. Counts are list **routes**, not necessarily valid starting builds: `allowed236` plus Clash/Chance filters, actual Hidden pools; scripted games show named factions instead of pretending they offer list selection. No player session tested here.

XR14 | Scenario | Attacker / defender routes now | Verdict
---|---|---|---
221 | Cruiser Clash | 19 / 19 | Open, cruiser cap, same count; XR13:113 special Tyranid composition. `cr` filter narrower than some fleet-list cruiser headings, e.g. XR09:337; clarify light cruisers.
245 | Fleet Battle | 23 / 23 | Open; no fixed Navy/Chaos.
261 | The Bait | 23 / 23 | Open; pursued force constraint.
289 | Parol’s Bait | 1 / 4 | Orks / Navy explicit **in Third Armageddon campaign**. Current lock also outside it.
305–350 | Chance Encounter | 23 / 23 | Composition not named factions. Issues below.
366 | Raiders | 23 / 23 | Open, half attacking budget.
390 | Blockade Run | 23 / 23 | Open, half attacking budget.
416 | Daemon Blockade | 23 / 2 | In **13th Black Crusade campaign**: Order (Navy, Mechanicus, Marines, Inquisition, Eldar) / Chaos. Currently unrestricted attacker, only Incursion or Crusade13 defender (Renegades excluded). No standalone or generic-sector lock inferred.
430 | Hidden Convoy | 23 / 18 | Open; Tyranids must attack. Guard preset availability is not a faction rule. See below.
512 | Rearguard Attack | 23 / 23 | Open; reserves.
538 | Navigate the Storm | 23 / 23 | Defender explicitly escorting a convoy of ten capacity; apply XR13:115 “or equivalent” to exclude three Tyranid lists from defence. This is classification by stated objective, not a named cross-reference.
566 | Destroy the Docks | 23 / 22 | No named pair. Defender cannot take battleships; Hive Fleet needs primary hive ship (XR13:278). Mandatory supplied defence assets vs XR13:111 generic support restriction needs review for other Tyranids; no invented ban.
604 | Exterminatus | 23 / 23 | XR13:121 **Tyranids must defend**. Three extra attacker choices.
647 | Alien Intervention | 23 / 23 | Open main fleets; different-faction ally from defender, separate list.
679 | Surprise Attack | 23 / 23 | Open.
703 | Planetary Assault | 23 / 23 | Open; no Tyranid lock, special spore capacity per XR13:117.
740 | Escalating Engagement | 23 / 23 | Open; five divisions; arrival modifier not a lock (XR13:119).
776 | Fleet Engagement | 23 / 23 | Open; setup decides roles.
848 | Pelucidar | scripted Orks / Navy | Correct faction pair, not full list selection.
883 | Macharia’s End | scripted Chaos / Navy | Correct faction pair, not full list selection.
915 | Craftworld Assault | 23 / 1 | Any attacker, Iyanden defence (Craftworld list). Tyranids historical only.
1027 | Confrontation | 23 / 23 | Open.
1051 | Line Breaker | 23 / 23 | Open; mandatory platforms, XR13:111 support conflict to review, not an express ban.
1075 | Ambush | 23 / 23 | Open.
1101 | Tournament Convoy | 23 / 20 | Correct Tyranid defence exclusion.
1125 | Space Assault | 23 / 23 | Open; station required. Same XR13:111 caveat.
1147 | Rescue | 23 / 23 | Open; commander on capital ship.
1171 | Warp Storm | 23 / 23 | Open.
1195 | Planet Strike | 23 / 23 | Open; assault transports not convoy escort duty.
1229 | Domination | 23 / 23 | Open.

## Safe integration and boundaries

Import `role249` from `./eligibility249.js` in game.js. At start of `allowed236(team,list)` add `if(role249(G.scen,team===ATK(),LISTS[list]?.fac))return false;`. At start of `buildWhy(B)` add `const roleWhy=role249(G.scen,B.team===ATK(),LISTS[B.list]?.fac);if(roleWhy)return roleWhy;` for saved builds and `scenarios187` too. Existing Convoy veto is compatible. Hidden guard path bypasses those menus but already excludes Tyranids. No need to alter scripted missions. No game.js changes made here.

**Chance.** 15 attacker and 18 defender presets pass `buildWhy` per orientation, not 23. Both fail Bakka, Expedition, Hive Fleet, Kabal, Gestating. Attack also fails Kor’or’vesh, Dynasty and Merchant. Do not lock those lists just for preset errors. XR14:307–309 calls for Ld9+ if possible (e.g. Navy XR01:124 and Chaos XR07:228 can exceed the default 8), and a single senior cruiser or equivalent leading two regular cruisers in defence. `encounter235` permits extra seniors and explicitly falls back to regular cruisers for 14 lists (test prints names); no blanket equivalent found. XR13:200 calls Charybdis a command-ship equivalent, not specifically a battlecruiser. XR14:335–350 suggests **attacking** flagships, not defending equivalents. Check Chaos Planet Killer (XR07:260), refitted ships and faction vs individual list before treating Blackstone fallback as automatic. No equivalent mapping invented.

**Alien.** 448 generated wings across orientations pass separate `buildWhy`, own 250 cap and different faction from defender. This tests unmodified main lists, not Inquisitorial host conversions. `wings240` hardcodes 12 lists; 11 supply wings before same-faction filtering. `alien135` musters only `units[0]`, `allies135` handles one reserve. This is **not** the separate fleet builder of XR14:647. Need own editable build with 250 cap including command and upgrades, own validation, and group arrival handling before offering multi-unit allies. No named faction pair required.

**Hidden.** XR14:430–439 exempts ratios, not class/size maxima. Current `hiddenRun` always uses pool head. Tested all 23 × 4⁵ = 23,552 tier histories (faces 1–3 identical for ship accounting; not probabilities). Standalone `pick249(list,options,picked)` is a candidate scanner for current presets only, not a new rule or full validator. XR05:283 Mass Conveyor max one (376 histories change to another capital after first; transport fraction and treatment as capital still need confirmation). XR12:145–149 prefer an unrestricted escort instead of assuming towed hooks or Messenger allowance (781 Kor’or’vesh histories). XR10:184–185,197–198 Harvest max three Shrouds vs Dynasty six, both 12 per escort class. XR04:73 Banisher without Grey Knights commander max three GK strikes. **16 histories each** run out of Harvest or Banisher capital choices. XR13:291 Vanguard squads need six effective escorts, Kraken count twice (max four): tier 5 can use three Kraken; tier 4 has no such preset (781 histories). No XR14 rule found for exhausted pools. No guessed reroll, replacement contact, cancellation or faction ban. Current 45 cm table issue unchanged.

Do **not** wire `pick249` blindly. After an exhaustion ruling: in `hiddenRun`, create `picked=[]` before five rolls. On ship faces with `G.raiders242`, call `pick249(fleet[a].list,G.raiders242[v-4],picked)` then append successful entries. Handle null explicitly under the ruling, never falling through to the benchmark Navy/Chaos fallback. Leave frozen benchmark path untouched. No publish, training or simulation changes.
