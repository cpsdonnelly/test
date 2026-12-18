# 1055 · Explorator reserves and their crews — static findings

Queued, **not run**: include `node audit/faction1055.mjs` from the world root in the next combined offline batch. Both seats, independent failure collection, nonzero exit on any mismatch. No change to play. Local Fleet Battle only, not Fleet Duel, campaigns, patrols or scenario reinforcement timing.

## Evidence

Source: local XR packets in `audit/factions.md`; L numbers are those printed within each packet, not current game line numbers.

- XR02 Adeptus Mechanicus L115–123: Explorator may draw from **any Navy list and Space Marine Dominion**. Battle barges count as battleships, strike cruisers as cruisers. Native Mechanicus Lunar, Gothic and Tyrant are 215 each. Native escorts include Nova, Gladius and Hunter; do not turn those into allies. Archmagos compulsory at 1000, not 750.
- XR03 Space Marines L171–175: standard Dominion barge 425, strike cruiser 145. The special Navy-per-strike-cruiser limits describe **Dominion as host**, not Explorator as host. The three native cruisers plus a strike cruiser give a 790-point no-commander example. XR02 and XR03 L7–11 give distinct D6 leadership tables (7/8/8/9/9/9 vs 8/8/9/9/10/10).
- XR12 Tau Allies L82 permits Bastion and Citadel substitutions for allowed reserve cruisers; Explorator is not among the three exclusions. XR01 Imperial Navy L142 also allows the reverse Mechanicus route for Gothic. L178 instead treats Bakka forge substitutions as native and limits its ordinary reserves to Navy. Do not implement the reverse permission as a global Navy change.

## Gap and targeted repairs in `game.js`

1. `pool508` (1416–17) falls through to an empty source list for Explorator. `reservePool` (1415) also skips the two hired substitutes. For Gothic the Navy gather excludes Bakka's forge ships and never reads Explorator. `checkReserve` (1418) counts only entries in the pool as reserves, so even two natives plus a foreign cruiser can escape **that helper**. This is not evidence of an illegal accepted fleet: `buildWhy` (3277) separately rejects the foreign hull in Fleet Battle, including the legal three-native example.
2. Add a host-specific reserve source mapping. For Explorator gather regular Navy hulls using the existing Bakka/Armageddon exclusions, plus Dominion-eligible `smstrike` and `smbarge` (not all of `LISTS.crusade`); include `bast499` and `cit499`. For Gothic add eligible Explorator hulls including `mlunar`, without exporting `ark473` (unique, Explorator-only check). Deduplicate and subtract host-native ids before exposing the pool. Preserve `resKind` and the shared per-class allowance across origins; barge already has `large` and strike cruiser is `cr`. Keep Bakka’s `forge392` native path. Do not just add Explorator to `navy`: that would change unrelated roster and mission eligibility.
3. Sector → Reserves (`bb.chart===2`, 11247) currently appends bare `{ships:[c]}`. Make origin deterministic from host and class, including restored builds, or carry a validated origin through `fleetOf` (3518–22) and its `support66` field. Use the same source for cost, `upFac`, builder preview and `musterUnit` (4280s–4290s); the latter defaults to host faction/table when the hull lacks overrides. A pool-only change risks making the Navy Lunar and Marine strike cruiser Tech-priest crews. Reuse Marine rules without inventing a Dominion list key (`dominion` is also a hull). Keep the Demiurg fixed-Ld path. Review the panel's Navy-only label and two-page 36-entry ceiling before widening the catalogue.

## Boundaries and provisional assumptions for review

Normal matching-class 3:1 follows `ratio308`, XR01 L178's contrast with 4:1 and XR03 L175's ordinary ratio. The ratio probes isolate this layer, not full legality of large battleship fleets. Non-native crew identity and rolls are expected to follow origin absent an exception; Navy's ordinary 6/7/7/8/8/9 is `LD_TABLE` in game, not independently transcribed from a core-rule packet here. Confirm treatment of alternate Navy list costs, allies of convenience, available named variants and command eligibility before broadening. The crew probes convert the same bare row the menu creates and force all six dice at muster, independent of the legality gate. No claim about human menu interaction, save restoration, Sacred Technology withdrawal, or complete fleet parity.

1237 supersedes queued status: 124 Explorator checks passed in core1237. Scope remains local isolated reserves, not full crew and faction approval.
