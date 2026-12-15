# 20 · Creator fleet cross-check finished — local Fleet Battle, build only

Pinned [cpsdonnelly/BFG 8fe350f](https://github.com/cpsdonnelly/BFG/tree/8fe350fb2496b675f8ec43d532c532bf5a071b8f). `node audit/fleet256.mjs /path/to/BFG/data/fleets` checks the directory inventory itself before running both seats. `owner_` + suffix + `.json` below. Use `total_points`, not the filename. Faction order by English name. Parentheses: page if not first. Total includes command and bought rerolls.

|Faction · list|Source suffix → points|Selections to distinguish|
|---|---|---|
|Adeptus Mechanicus · Explorator|mechanicus_1000 → 990; mechanicus_novas_990 (2) → 990|Dictator + two boosted nova Tyrants + four Novas; or four nova Lunars|
|Chaos · 13th|chaos_1000 → 1000|Styx, Devastation, Inferno, Murder, four Iconoclasts|
|Dark Eldar · Kabal|dark_eldar_1000 → 990; dark_eldar_succubi_990 (2) → 990; dark_eldar_tortures_1000 (3) → 1000|Burning Scale, four Impalers, seven torpedo Raiders and five battery Raiders; Fiend + two Gaze Wyches; Incubi Fiend + Wych Dracon Bleaksoul|
|Eldar · Corsair|eldar_1000 → 1000|Eclipse + three escort flights|
|Imperial Navy · Bakka|bakka_1000 → 1000|Victory, long nova Tyrant, two lance Dauntless|
|Imperial Navy · Gothic|gothic_1000 → 1000|Mars, Lunar, long Tyrant, torpedo Dauntless|
|Necrons · Dynasty|necrons_1000 → 1000; necrons_war_1000 (2) → 1000|Nightmare + nanoscarabs; both Shrouds Khopesh and Cartouche; second page adds War|
|Orks · Green Tide|orks_980 → 980|Big Mek Dethdeala, three Bashas, Zzapp Onslaught, looted Dominator|
|Space Marines · Crusade|space_marines_1000 → 1000|Wings, five shielded Strike Cruisers, two deck variants|
|Tau · Merchant|tau_merchant_1000 → 990|Explorer, three Heroes, Messenger, three Orcas|
|Tau · Kor'or'vesh|tau_protector_980 → 980|Custodian, two ion/mine/deflector Emissaries, three Wardens, Protector|
|Tyranids · Gestating|tyranid_gestating_990 → 990|two Scyllas, three Guardians, Carnivore, ten Drones|
|Tyranids · Hive|tyranid_hive_980 → 980|two Charybdis, four duct Kraken, twelve Drones|
|Tyranids · Vanguard|tyranid_vanguard_1000 → 1000|three triples, vents on last hull only|

18/18 distinct source files, 36/36 validations, 336 mustered records (168 unique source slots, not 336 different designs). Compared multiset of normalized class, individual deployed value including commander, squadron size and rerolls on that hull. Does not equate ordering or squad IDs, distinguish same-class equal-cost alternate fits by price, or make all other lists owner-supplied; e.g. no Rogue Trader file. Supersedes an assumption that only roster totals were known. See `../fleet-audit.md` for previous manual profile comparison and limits.

## 18–19 · roster-side delta to limits1003.md

Chapter:line references in pinned `bfgxr/rules`. No general inference that all optional book upgrades are available. `limits1003.md` remains the catalogue-level trace; these are additional actual muster and boundary checks, **not** exhaustive combat verification.

* 03:27,77 — real pricing error: without a chosen tactic the deck swap still cost 20. Tactical Flexibility now discounts that variant by 10 per Strike Cruiser, not the secondary shield. Applied in roster, fitting prices and deployed hull values. Owner has Wings, so remains 1000 with two S4 decks, three S2, shields 2 on all. Remove Wings → 965 (15 tactic and twice 10); deployed sum agrees. Third variant in five rejected.
* 07:63,232; 01:130 — Despoiler S9 replacement couldn't take paid torpedo types and the fallback would charge S6. Guided now offered and costs 45 like torpedo Victory, versus 30 on S6 Dauntless. Verified actual tube strength, installed guided key and deployed price. Dorsal replacement no longer offers tube refits. 17:54,106 Auto-loaders now considers tube swaps on tested Navy and Mechanicus hulls, blocking no-ordnance conversions. Sandbox refit eligibility is not general XR permission. Nova conversions tested for actual template in place of torpedoes and long Tyrants for 45 cm batteries (01:45).
* 12:56,154 — paired Emissaries have two mines, no bays, two ion strength and front 6 each. Their lost hooks aren't needed: three Wardens fit the Custodian (12:54). Third mine conversion hits cap in Tau and Gothic, pair doesn't trip it. Not an active towing test.
* 10:133–139,193 — both Shrouds lose pylons, show FP8 and combined S2 whip, 4 HP / 1 turret or War 6 / 2. Two Cryptek appointments offered; third refused. Negative veil resolution not exercised.
* 08:220, 09:244,346, 07:263 — tested last allowed and first rejected paid Dracon, Ghostship and identical 13th Mark at 3, 3 and 1 via upgrade gate. No claim about free campaign promotions or other Chaos lists. 13:63,214,236 — Gestating Scylla observed four phage mines **and** four glands; Hive Charybdis eight glands. Not combat or reload checks.

Remaining for broader 18–19: no automatic weapon-by-weapon, special-rule, rank or hidden campaign comparison for every hull. Not retested here: free gifts, random Ork effects, heroic appointments, all mixed/saved/earned fits, alternate chapter tactics, deployment UI, Fleet Duel, scenarios, network or physical devices. No changes to Chance, battle menus, training or release.
