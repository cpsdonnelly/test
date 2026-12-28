# Battlefleet

A top-down fleet battle after Battlefleet Gothic (from @thepangaean's BFG:XR simulator, github.com/cpsdonnelly/BFG).

**The moment (0-8 s):** a warp rift tears open over the far edge of the table, a ring of purple and sulfur fire, and three Chaos Murder-class cruisers dive out of it to their places, each landing in a burst.

**What it is:** a default 1000-point fleet each side, even on points, each led by a fleet commander (required over 750 pts). Imperial 980: Vice Admiral (Ld8, 1 re-roll, 50) aboard the Mars Hammer of Terra (260), Dominator Fidelitas Vindex (190), Lunar squadron ×2 (360), Cobra squadron ×4 (120). Chaos 980 (the table's AI): Chaos Lord (Ld8, 1 re-roll, 50) aboard the Desolator Unholy Covenant (300, 60mm base, ponderous), Murder squadron ×2 (340), Slaughter Carrion Psalm (165), raider squadron Idolator + Infidel ×2 (125).

**Deployment (the creator's rule):** both roll a D6 (ties re-roll); the higher chooses to place first or go second (the AI, winning, goes second). Then alternate one capital ship or squadron at a time, anywhere in your 15cm zone along your long edge, facing the far edge; a squadron goes down in a line abreast, bases touching. Chaos ships dive out of the rift as they deploy. Then a second roll-off: the higher chooses first or second turn (the cruiser clash, 14_scenarios.md; the AI takes first).

**Squadrons (core s.8):** one command check for the whole squadron at its best Ld (escort squadrons roll one Ld); one order for all, before any of it moves; AAF one 4D6 roll for all; under fire if any base touches a blast marker; Brace braces the whole squadron. Coherency 15cm stem to stem: the first ship to move goes free, each after must end within 15cm of one already moved. Shooting: every ship of the squadron whose guns bear on the target fires together; each groups its gunnery by its own column and the armour it faces; escorts add FP then halve, capital ships halve their own. Shooting at a squadron: hits go to the nearest ship in range/arc and no harder an aspect, criticals included, until it is destroyed, then the next. Escorts at 0 are removed for a blast marker. Combined ordnance: squadron ships in contiguous base contact may fire one torpedo salvo (toggle), measured from the ship furthest from the aim; its first run must end in every launcher's prow arc; it passes over them and over friends touching them. VP: escort squadron all dead = its points, half or more dead = 25%.

**Fleet commanders:** Ld 8 for their ship; one re-roll of a failed command check for any ship in the fleet (you're asked; the AI saves its for Brace); lost with a smashed bridge or the ship. A commander's points count with his ship for VP.

**Undo:** your last move in the movement phase can be taken back (UNDO MOVE) until movement ends, unless something hit it on the way.

**Ranges are stem to stem** (core s.1); escorts 90° turns at any point of their move; battleships 15cm before turning. 120 x 80 cm table (1 cm = 0.1 m), a gas giant and an asteroid field that block lines of fire; the planet can't be flown into.

**Turn:** (first or second, by the roll) your movement (click a ship, click in its yellow fan: at least half speed, 10 cm straight before one turn up to 45°) → your shooting (click a ship, its arcs show; click a red-ringed enemy: every weapon that bears fires) → end phase (D6 blast markers cleared) → Chaos moves and fires → next turn.

**Gunnery:** the creator's gunnery_table.csv. Column by target aspect (closing A / moving away B / abeam C), left shift under 15 cm, right over 30 cm or through blast markers. Dice ≥ armour (prow armour when closing). Lances hit on 4+. Shields absorb hits (each places a blast marker; markers touching a base drop its shields). Normal damage: 6 triggers the 2D6 critical table. Crippled at half hull: half FP/lances/shields, -5 cm.

**Win / lose:** victory points (core s.38): destroyed (hulk or gone) = its points (Lunar 180, Murder 170), crippled = 25%, holding the field = half of every hulk. Battle ends when a fleet is gone or after 8 turns.

**Numbers:** Lunar 8 hull, 20 cm, shields 2, armour 6+/5+, port+starboard FP6 batteries and 2 lances at 30 cm. Murder 8 hull, 25 cm, shields 2, armour 5+, prow lances 2 at 60 cm, broadsides FP10 at 45 cm. 8 turns (my pick).

**Mars-class battlecruiser (bfgxr/data/ships.json, core s.14):** 260 pts, 8 hits, 20cm, shields 2, 6+ prow / 5+, turrets 2. Macrobatteries FP6 45cm port and starboard, dorsal lances 2 at 60cm left/front/right (a 2 on the crit table now hits them), prow nova cannon 30-150cm: FIRE NOVA CANNON, click a spot in the prow arc; the template can't touch a friend or fire through the planet, asteroids or a hulk; scatter die 2-in-6 HIT else 1/2/3D6cm by range; each base under it 1 hit, on the hole D6, shields work, ordnance under it gone, a miss leaves a blast marker. No orders, Lock On or Reload allow firing. Launch bays are listed but attack craft aren't built yet.

**Torpedoes (bfgxr s.15-16, 28):** Lunar prow torpedoes S6, 30cm. Launch in shooting (button, then click in the 90° prow arc), the salvo runs 30cm in your ordnance phase and in Chaos's. On a base (friend or foe): turrets D6 each, 4+ removes one; then D6 per torpedo vs armour (prow armour from the front), each hit 1 damage through shields and spends a torpedo. Planet, asteroids and the table edge end it; a blast marker on a 6. Fresh salvos only hit ships in the launcher's prow arc. Reload Ordnance is one of the special orders below.

**Leadership & special orders (core s.3, 6, 7, App. 4/6):** each ship rolls Ld on the Default table (D6: 6,7,7,8,8,9). Before a ship moves: All Ahead Full (+4D6cm, straight, must move it all), Come to New Heading (a second 45° turn), Burn Retros (0 to half speed, turn at once), Lock On (no turns, re-roll misses), Reload Ordnance. Command check 2D6 ≤ Ld, -1 with blast markers on the base, +1 if any enemy is on orders; a fail ends checks for that fleet that turn. AAF/CTNH/Retros/Brace halve batteries and lances. Brace for Impact: asked of you when an attack comes, before any roll; 4+ save per hit past shields until the end of the ship's next turn. The Chaos mind uses AAF when far, Lock On on a straight shot, Brace when a blow could gut a ship.

**Damage (core s.33-36, App. 5):** a 6 per hit is critical: the 2D6 table (armaments by arc, engine room, fire, thrusters, bridge, shields collapse, hull breach, bulkhead). End phase: damage control D6 per hull left (half in blast), 6 repairs one; unrepaired fires burn 1. At 0 hull the catastrophic table: drifting / blazing hulk (drifts 4D6cm, blocks fire, can be shot), plasma overload or warp implosion (lance storm over 3D6cm, blast markers).

**Open:** attack craft, shooting at torpedoes, disengaging, more fleets from data/fleets, scenarios, PvP between two players.

- 2026-12-11: first build from the repo's rules.
- 2026-12-11: prow torpedoes and Reload Ordnance, from bfgxr/rules/00_core-rules.md. Repo reading checklist in memory/game/bfg-repo-checklist.md.
- 2026-12-11: special orders, Ld per ship, criticals and repairs, catastrophic damage and hulks, victory points, from bfgxr core s.3-7, 33-38 and appendices 4-6.
- 2026-12-12: the creator asked for a Mars for the Imperials: Hammer of Terra joins the line (Imperials 800 pts vs Chaos 510).
- 2026-12-12: the creator's rule: every matchup even on points; default 1000-pt fleets per faction. Added Dominator, Desolator (pivot 15cm, torps S9: the AI launches and reloads), Carnage, Slaughter from bfgxr/data/ships.json.
- 2026-12-12: the creator asked for deployment (roll-off, winner places first or goes second, alternate ship/squadron), escort and capital squadrons, combined ordnance in base contact, and undo for a misclicked move. Built from core s.1, 5, 8, 10, 15-16, 34, 38 and 14_scenarios.md. Fleets re-dealt to 980 each with commanders and escorts. Simplifications: target aspect for a squadron volley is taken from the nearest firing ship; mixed-armour pooling uses each firer's armour against the clicked ship; target priority not enforced.

## 2026-12-12 decisions
- Fleet builder before deployment (creator): both default 980-pt lists load (Imperial: Mars+VA, Dominator, Lunar, Lunar, 4 Cobras; Chaos: Desolator+Lord, Murder, Murder, Slaughter, Idolator+2 Infidel), each editable on its tab; ↺ resets. No forced capital squadrons: JOIN/SPLIT is the player's choice. Escorts 2-6, cruisers 2-4, battleships 2-3, commander over 750.
- Formation (core s.8): a squadron ship that can reach no spot within 15cm moves free and breaks formation; out of formation it acts alone (capital: own Ld and checks; escort: squadron's shared Ld) until it ends within 15cm again. Start of each movement: largest chain is the main body.
- Turning: one turn anywhere after the class's straight distance (10cm cruisers, 15 battleships, 0 escorts); total still ≥ half speed. Click end point, then swing the heading arrow.
- 2026-12-12 (creator): terrain. After the fleets muster: pick a battlezone (or roll it) and RANDOM GENERATION (core s.39: a D6 per 60x40cm quarter of this 120x80 table, 4+ rolls on the zone's table; one planet max; moons, rings, flares, radiation) or PLACE ANYWHERE (roll-off, winner picks first/second, 3 pieces each, my pick, alternate; middles clear of the deployment zones). Sunward edge rolled (D6); in zones 1-3 gunnery fired sunward doubles range shifts. Rules in play: planets/moons/asteroids/rifts block fire (not to a ship on a planet; inside one field 10cm max, half FP, crippled/braced can't fire); ships may fly over planets; gravity well: no minimum move, free turn toward the centre (≤45°) at the end of a move (asked); asteroid fields Ld test on entry (2D6, AAF 3D6, escorts re-roll), fail D6 damage, shields stop it, no blast markers; gas clouds = a blast marker in contact (shields, Ld, repairs), a right shift through them, torpedoes go off on a 6; warp rifts 3D6 Ld on entry: pass = out up to 2D6x10cm (you click where and which way), fail = lost in the warp (after: 1 destroyed, else disengaged); hulks into planets/fields destroyed, into rifts gone; solar flare (once, on a 6: blast marker each ship, unshielded take a hit crit on 4+, ordnance 4+ gone); radiation burst (5+: D6 off every Ld, re-rolls own squadron only). Not yet: the 5cm slow after a failed asteroid test, the start-of-move orbit turn, low orbit. Sizes: large planets 26-40cm (my pick, under the 50 max for this table).
- 2026-12-12 (creator): ⚑ top left: RESTART (back to mustering, your lists kept) and SURRENDER (ends now, VP counted). Disengaged ships score 10% (core s.38).
- 2026-12-12 (creator): scenarios + AI v AI. After the warp opens: CHOOSE THE BATTLE. Cruiser Clash (rulebook: 1-4 cruisers ≤185 a side, equal count, no commanders, 8 turns, damage points: 1/hit +1 crippled +3 destroyed, lower deployment roll places first), Fleet Battle 1000 pts (the old default: VP, 8 turns), Fleet Engagement (formations sphere/wedge/cross → set-up A-D from the table, D6 +1 fastest/best Ld/most escorts to pick; zones scaled 2/3 from the 180x120 diagrams; divisions must each get a unit; no turn limit: until a fleet is destroyed or disengages). Any ship that flies off a table edge disengages (core s.37). YOU v AI or AI v AI · WATCH (the table's mind plays both; ▶▶ speed ×1-8). Lists kept per scenario. Not yet: Chance Encounter (needs a 500-pt / 13+ hit flagship), the Bait, raids; voluntary Ld disengage test.
- 2026-12-12 (creator: "most important task is the missing features", Mars bays first). Attack craft (core s.18-30): launch bays put one squadron per bay out per turn as one wave (fighters lead), reload with Reload Ordnance. LAUNCH ATTACK CRAFT ✈ in shooting, the mix button cycles presets, click an enemy (attack run), a friend (fighters fly CAP) or a spot; click your wave later to re-aim it. Waves fly in every ordnance phase (mover first): fighters 30cm, bombers 20, assault boats 30. Turrets 4+ kill the lead (+1 per friend in contact, max +3); bombers D6-turrets attacks vs lowest armour through shields, 3 each with a surviving fighter (suppression); assault boats a hit-and-run raid each (D6 on the crit table; escorts 1 dmg on 4+); fighters intercept craft and torpedoes (both removed), CAP intercepts first; blast markers/clouds/asteroids kill a wave on a 6, rifts take it. Shooting at ordnance (s.30): click an enemy wave or salvo, Ordnance column, hits on 6, one hit removes it. New carriers: Dictator (Imperial 210), Devastation (Chaos 190). Fix: escort targets use one column right (gunnery_table.csv). Next on the list: 5cm blast slow, disengage Ld test, target priority, ramming/boarding, orbit turn at start, low orbit; shelved: EV AI port + 20 matches, more scenarios.

## AI comparison (2026-12-12)
- Ported the core of the repo's expected-VP AI (ai_player.py: moves and targets valued in expected VP from the real gunnery table, shields, armour, cripple/kill thresholds, enemy threat) as a second mind, `globalThis.bfgMind = ["heur"|"ev", ...]`. Not the whole 6200-line file: no lookahead search, orders other than Lock On still heuristic.
- Bench (`globalThis.bfgBench = { left: 20 }`): 20 AI-v-AI Fleet Battles, 980 v 980 default lists, random terrain, sides swapped each game.
- Result: heuristic 12 wins, EV 8 (EV 4/10 as Imperial, 4/10 as Chaos); factions split 10-10. Within noise for 20 games.
- Speed: EV ~0.1-0.55 ms per decision, heuristic ~0.02-0.13 ms: EV about 3x slower, both under a millisecond.
- 2026-12-12: three more scenarios from 14_scenarios.md. THE RAIDERS (attacker 500 v 1000; the defender sets up first facing one edge, 20cm from the edges, units 13cm apart; raiders deploy on any edge strip and move first; defenders -1 Ld for D6 turns; 8 turns, VP). BLOCKADE RUN (500 v 1000; a D6 per blockade unit picks left/middle/right third of the half away from the runners; runners within 15cm; roll-off for the first turn; 6 turns; runners off the blockade's edge score full points, a quarter if crippled; the AI runners steer for the edge). THE BAIT (pursuers 500; defender 750, its first unit at most 250 flees from the centre facing the short edge, the rest wait off the table and come in on any turn at the defender's choice, placed automatically on the short edge ahead or up to 30cm per turn past the first along the long edges; defender moves first; until a fleet is destroyed or disengages). Role picked on the battle screen: YOU ATTACK / YOU DEFEND. Lists kept per scenario and role; the starting lists are generated to each side's limit. Bench checked 2 AI-v-AI games of each to the end.
- Not built: Chance Encounter (needs a flagship of 13+ hits or 500+ points: no such class in the roster yet), low orbit (comes with Planetary Assault). Reinforcements are placed by the table, not by hand.

## 2026-12-12 · Chance Encounter + Activated Blackstone Fortress
- creator: "for chance encounter that is specifically the activated blackstone fortress" + "it has special rules too"
- Blackstone (06_support-assets.md): 750pts, 16 hits, 60mm, 10cm any direction (no turns), shields 6, 6+, no turrets, warp cannons 90cm lance 8 all round through shields; no special orders, passes every Ld test, boarding roll 0, can't squadron
- Super Mega-Death Shot per src/blackstone.py rulings: charge at the start of its turn, held 2 turns, fires in turn 3's shooting; 90cm swept nova template; 8 lances through shields / centre destroyed; charging template unmakes escorts + ordnance; a capital ship ending a move on it may disrupt (8 unbraceable lances, Fortress D6 hits, stunned next turn)
- Chance Encounter: atk 1250 (Fortress + ≥1 cruiser), def 1000 (Imperial: Mars flagship; Chaos: its dearest cruiser, my pick, no battlecruiser in its list) + ≥2 cruisers, no battleships; Fortress sets up first 6.7cm (10cm scaled) in from the middle of its edge, then alternate; defender picks first turn; 6 turns
- win: Fortress crippled = defender, destroyed = heroic; Fortress + another capital off the defender's edge = attacker; neither: victory points (my pick: at 10cm a turn the Fortress can't cross the table in 6 turns)
- renamed to Battlefleet Heretek (creator)

## 2026-12-12 · Planetary Assault and low orbit (14_scenarios.md, 00_core s.39, 06_support-assets.md)
Built:
- PLANETARY ASSAULT: 1000 pts each. The attacker gets 4 free Conventional Transports (1 hit, 15cm, 45°, shields 1, 5+, turrets 1, FP2 15cm L/F/R, capacity 1, escort-sized; transport.js) as a "Convoy" squadron; they don't cost points, so the even match holds.
- Planetary defences: the defender rolls D6x10 pts per 500 (2D6x10) and spends it on Defence Laser Silos at 15 pts each (silo.js; up to 8). They stand on the planet edge of the low-orbit table, don't move, and their lances ignore low orbit's 4+.
- The planet: D6 for its size (1 small, 2-5 medium, 6 large). It goes near the +x short edge, and terrain rolled there is cleared off. The defender picks primary or inner biosphere.
- Set-up: the defender puts each unit on alert (inside the gravity well) or on patrol. Patrol rolls a D6: on 1-3 the attacker places it, on 4-6 the defender does, 20cm clear of the edges. The attacker sets up within 10cm of the far short edge, then both roll off for the first turn.
- Low orbit is its own strip (lowtable.js) past the planet's short edge: 45cm from its entry edge to the planet edge, 80cm long. Nothing fires or flies between the two tables.
  - At the start of a side's turn, ships in low orbit fall 5/8/10cm, by planet size. A ship pushed past the planet edge by the fall is destroyed.
  - Low-orbit ships move straight toward or away from the planet, or hold. Off the planet edge, escorts and transports LAND; landing is a disengagement, and a landed transport scores 2 assault points. Off the far edge, a ship returns to high orbit touching the planet, and it can't move again that turn.
  - A whole unit inside the gravity well at the start of its turn may enter low orbit, and it can't leave in the same turn. Low-orbit gunnery shifts one column right. Lances and nova cannon fire only on a 4+. Torpedoes and launch bays are shut.
- Assaults happen at the start of the attacker's shooting phase. A capital or transport within 20cm of the planet edge may assault for 2 x capacity: a transport scores 2, and a capital counts as half capacity, so it scores 1. That ship skips its guns, ordnance and boarding.
- The game ends at 10 assault points or when a fleet is gone. Silos don't count as a fleet.
- Victory table: assault points +1 per full 500 attacker VP −1 per 500 (or part) defender VP. If the attacker holds the field, each uncrippled capital and convoy ship adds 1. Totals: 0-1 defender victory, 2-5 defender marginal, 6-9 attacker marginal, 10+ attacker victory. The assault points show at the top of the HUD.
Simplified, plainly:
- The table stops the battle at 10 turns, a cap of mine; the rule has no limit.
- Low-orbit movement is one straight line along the planet axis (dive / hold / climb), plus a sideways step for the AI defender. You don't steer it in the move fan. Capitals turn freely, auto-facing broadside to the nearest foe. Escort turns and orders in low orbit aren't modelled.
- A ship climbing back is placed by the table, touching the planet at a point matching its low-orbit position.
- Defence Laser Silos are the only planetary defence. Missile silos, defence monitors, orbital platforms and minefields aren't built.
- Patrol units always face the attacker's edge (the defender's facing choice isn't asked). The battlezone is asked after the terrain rolls, so it doesn't change them.
- Attack craft or torpedoes already in flight on the main table can't enter low orbit, and none can be launched there: the "ordnance can't leave low orbit" rule, applied as no ordnance at all.
- Low-orbit hulks don't drift. The AI attacker drives its transports in, holds its capitals short of the burn line, and assaults whenever it can. The AI defender drops into low orbit only once attackers are there.
- 2026-12-12 NECRONS (list "harvest", side 1, 10_necrons.md): Cairn tombship 500, Scythe 275, Shroud light cruiser 155 (its own 0-3 section, not a harvest ship for the tombship ratio), Jackal 60, Dirge 40; Monolith commander Ld9 1 re-roll 50. Exact: no shields, reactive hull save 6+/5+/4+ after armour (2+ braced), lightning arcs on the closing column, particle whip 6s through shields, portals S raids (halved by crippling), AAF D6x10cm, repairs on 4+, disengage with no test, awakening (alert level, Ld wakes; asleep counts as crippled; awake worth double VP). Approximated: star pulse generator as an FP1 all-round 20cm battery at one target (book: one roll vs every ship within 20cm); the inertialess drive's turn every 20cm is not modelled. Default 995: Monolith on Scythe, Scythe, Shroud, 4 Jackals. Bench vs Gothic 980: IMPERIUM WINS on VP at turn 8.
- 2026-12-12 TAU (list "kororvesh", side 0, 12_tau-allies.md Kor'or'vesh Protector Fleet): Custodian battleship 330, Protector cruiser 180, Emissary 110 (a light cruiser hull, but the list puts it in its Cruisers section, so it counts as a cruiser), Castellan escort 45; Kor'O Ld9 1 re-roll 70, rides the Custodian. One Custodian per full 750 points. Exact: railguns as batteries, ion cannons as lances, deflectors (6+ prow armour, lost to a prow critical, not shields), Custodian tracking systems (no long-range right shift for Tau ships within 20cm of it), no teleport attacks. Approximated: gravitic launchers fire missiles as ordinary torpedoes (my pick: speed 30, the launcher's strength); Mantas/Barracudas as generic bombers/fighters; gravitic hooks not modelled (no in-game effect per the book). Default 960: Kor'O on Custodian, Protector, Emissary, 2×3 Castellans. Bench vs Chaos 980: CHAOS WINS at turn 6. Fixed while testing: an attack-craft wave a float short of its move waited forever (moveWave), and a fighter behind bombers made a dogfight that never ended.
- 2026-12-12 ELDAR (Corsairs, MMS v2.0 per 09_eldar.md; list "corsair", left tab): Void Stalker 470, Supernova 270, Eclipse 260, Shadow 230, Aurora 140, Solaris 125 (Aurora/Solaris are in the book's Cruisers section, so they count as cruisers; they count as light cruisers only for the Supernova's one per two), Hellebore 75, Aconite 60, Nightshade 50, Hemlock 50. Shadow Prince Ld9 1 re-roll 50, required over 750. Default 990: Prince on Eclipse, Shadow, Aurora, Solaris, squadron Hellebore + Aconite + Nightshade. Exact: Ld 7-10, holofields (+1 right shift at 15cm+; lance save 5+ over 30cm, 6+ at 15-30cm, none under 15, not vs warp cannons/whips), batteries shift left, pulsars strike again on each hit up to three, fragile (criticals on 5+), turrets hit ordnance on 3+, enemy turrets need 6+ vs Eldar ordnance, speed by facing to the sun (into/away/abeam), no minimum, turn on the spot. Approximated (my picks): the two moves are one path with two turns of up to 90° each at twice the speed of the starting facing; AAF +5D6 with no turns; Lock On re-rolls only a pulsar's first die; Eldar torpedo/bomber re-rolls, fighter saves, Eldar critical table, celestial immunities and Dying Race not modelled.
- 2026-12-12 TYRANIDS (Hive Fleet, Xenos p.118 per 13_tyranids.md; list "hivefleet", right tab). Fixed configurations (my picks, weapon costs folded into points): Charybdis 255 (prow pyro-acid FP8 45cm, thorax launch glands S2, port+starboard pyro-acid FP4), Scylla with minor synapse node 130 (prow pyro-acid, thorax bio-plasma, P/S pyro-acid), Prowler 110 (prow+thorax pyro-acid), Carnivore 130 (hull-borers S4, bio-plasma, pyro-acid; exo-plating), Guardian 100 (thorax pyro-acid, P/S bio-plasma discharges), Kraken 45 (pyro FP6), Vanguard drone 30, Escort drone 20 (pyro FP4). Bio-cruisers count as cruisers (0-3 per Charybdis). Default 970: Hive Mind re-roll (25) on the Charybdis, Scylla, Prowler, Carnivore, squadrons [6 escort drones + vanguard] and [4 escort drones + 2 Kraken]. Exact: composition (Charybdis required, Proteus not offered under 2000pts; 6 drones per Charybdis + 4 per Scylla required; extra escorts 12/8; squadrons 1-12, Kraken count two, 4 a squadron; Scylla node can't squadron; no commander, the Hive Mind re-roll +25), fixed Ld (Charybdis 8, others 7), spore cysts as turrets and spore-cloud shields, bio-plasma through shields and 6s only past 15cm, pyro-acid criticals add a Fire, exo-plating 6+ armour and 4+ save with no cysts, hull-borers as boarding torpedoes at 20cm. Approximated: synaptic control is a Tyranid in synapse range using the creature's Ld for its checks (no Instinctive Behaviour chart; the AI drives them, a human orders them freely); antibodies fly as ordinary craft; feeder tendrils, massive claws/grappling, pheromone sprayers, living barrier, closest-target shooting, blast-marker spore penalty, biomorphs, phage mines and ordnance swarms not modelled.

## 2026-12-12 · Low orbit as its own table, defender's defence points (creator)
- creator: "The low orbit table really should be a different table the player switches too… low orbit comes with its own rules… planetary assault gives the defender extra points that may only be spent on orbital defence stations"
- Low orbit table now sits far off the main one (LO x0 = HW+7); the camera frames one table at a time. LOW ORBIT TABLE ▸ / ◂ MAIN TABLE button (key V) switches; the view follows a selected ship (R), and jumps to low orbit when ships drop in, fall, or assault, then back.
- Defence points: D6x10 per 500 (or part) of the limit (XR), only for defences, unspent lost. The defender buys from DEF_SHOP: Defence Laser Silo 15 (0-8, low orbit), Orbital Defence Laser Platform 30 (lance 60 FP1 all round), Orbital Weapons Platform 30 (batteries 60 FP6 all round), System Escort 20, Defence Monitor 60. Platforms are fixed in the gravity well facing the attacker (placed by the table, my pick); system ships set up like the fleet. AI buys laser platform, weapons platform, then silos.
- Assault range is 30cm (XR 14_scenarios.md; was 20).
- Not built yet: Air Base, Missile Silo, Orbital Torpedo Launcher, minefields; free steering in low orbit (still dive/hold/climb).

## 2026-12-12 · Craft doctrine (creator)
- creator: "it's when the enemy can field more bombers than you can, that's when you play defensively not just Imperial fleets"
- doctrine(team): each turn the AI counts both sides' bays (crippled halved, strike craft in flight half each). Outnumbered (enemy ≥2 and >1.2x mine, my pick) → "def": launches all fighters at the nearest enemy wave/salvo, else as CAP over the capital nearest the enemy carriers; carriers keep 45cm from the nearest foe; ships score +.35 per friend within base reach (massed turrets, max 3). Otherwise "atk": escorted bombers as before. Any faction.
- Bench, 4 fleet battles, gothic vs incursion defaults: 2-2 (was 1-3 vs incursion before).

2026-12-12 · XR 20, 26–29, Orks and support assets. Auto-fire on first eligible contact (my pick), committing each contributing ship for the phase. Massing only adds flak dice. Surviving fighter pairs take fixed 3, other bombers D6 minus native turrets. Orks track both on 5+, fighta-bommerz never suppress. CAP splits to individuals. Outside detection launches homing mines rather than immediate hits, flak reduces 8 dice to 4.

## 2026-12-12 · Match replay
- After a battle (phase "over") the result screen gets ▶ REPLAY THE BATTLE (key P) under FIGHT AGAIN. It plays the battle back on the table, then returns to the result screen by itself (or ✕ RESULT / P).
- Recorded as the battle runs, per device in memory only (lost on reload, cleared when a new battle starts; cap 6000 moments): once per ship its name, team, class property, base size, escort flag; then a moment at each change of phase/actor and each new log line: turn, whose phase, per ship x, z, yaw, hp, flags (alive, hulk, low orbit, disengaged), blast-marker x/z, the top two log lines. A typical 8-turn fleet battle is ~190 moments.
- Playback: ghost ships (the same hull properties, team colours, name tags and hull bars) ease between moments; the real ships are lowered out of sight and put back on exit; G is never written (play test: every ship's x/z/yaw/hp/dead, turn, phase and log identical before and after a replay). Deaths burst and float HULKED/DESTROYED, hull loss floats -n, blast markers show where they were. Planetary Assault: MAIN/LOW switches tables.
- Controls (my pick): ◀◀ turn (Z: this turn's start, again: the turn before), ▶/❚❚ (Space), ▶▶ turn (R), speed ×1 ×2 ×4 ×8 (1-4), progress line over them. A log moment holds ~1.1 s at ×1, a motion moment ~0.35 s. Phone: icon-only 48px buttons in one row scaled to the width, log kept clear of the right rail.
- Not exact: ordnance waves/salvos and terrain changes (moving mines) are not recorded, only ships and blast markers.
## 2026-12-12 · Refits, crew skills and Marks of Chaos (builder + play)
- Builder: each capital row has an ⚙ upgrade button opening a menu (two columns; on a phone names and points only). One per kind per ship: engine refit, ship refit, weapon refit, crew skill, Mark (my pick, after XR's one-refit-per-table spirit). A capital squadron pays per ship. Escorts, Blackstone, Necrons and Tyranids get none. Costs count in buildPts and buildWhy checks eligibility; fleetOf carries them, muster applies them; the ship card shows a "Refits" line.
- Exact costs (XR appendix 2 / 07_chaos.md): refits 5 / 10 / 20 by table; Mark of Chaos Undivided 25, other Marks 15, one Mark per capital ship.
- Refits (pts, effect as wired): Arrester Engines 5 (+1 Ld AAF/Burn Retros), Auxiliary Power Relays 10 (+5cm), Secondary Reactors 10 (+2D6cm AAF), Manoeuvring Thrusters 20 (5cm less before turning), Improved Logic Engines 5 (no -1 Ld for blast markers), Improved Sensor Array 5 (+2 Ld for contacts), Superior Damage Control 10 (+1 repair die), Reinforced Hull 10 (+25% hits, -5cm), Additional Shield Generator 20 (+1 shield), Extra Turrets 5, Auto-loaders 5 (+1 Ld Reload), Superior Fire Control 10 (+1 Ld Lock On), Turbo Weapons 10 (no long-range shift), Targeting Matrix 20 (one more left shift), Piercing Ammunition 10 (xenos: no blast-marker shift), Xenos Weapon Emplacement 20 (dorsal lance 60cm FP1).
- Crew skills: XR gives no standard-game prices, so every crew-skill cost is MY PICK: Expert Gunnery 10, Skilled Engineers 10, Adept Trimsmen 10 (3D6 drop highest for Lock On / AAF-Retros / New Heading), Warrior Host 10 (re-roll boarding), Disciplined Crew 15 (one re-roll of a failed check), Elite Command Crew 25 (once, pass a check outright).
- Marks: Khorne doubles troop rating (boarding/hit-and-run), Nurgle +1 hit, Slaanesh -1 Ld to enemies within 15cm, Tzeentch re-rolls criticals it suffers (approximation: XR's wording is a re-roll on the critical table; I re-roll the result once), Undivided: on the Chaos Lord's ship, once a game a ship may use the Lord's Ld (approximation).
- Left out (no hook to wire, so not sold): refit-table entries for experimental torpedo types, cloaking, and crew skills tied to campaign experience/renown.
- AI: aiBuild spends leftover points under the target on a couple of cheap refits. Default fleets unchanged (980 each).
- Bench (4 games, Imperial Mars Turbo+Expert Gunnery vs Chaos Desolator Nurgle+Arrester, 1000 v 1000): Imp 1082.5-349, Chaos 573-336, Chaos 310-295, Imp 289-165; no errors.

2026-12-12 XR mixed strikes: hold/fire/mass or own only, participant tracking, attacker chooses number of F/B pairs post-flak. My AI pick: save free turrets vs S1 for a nearby strike of 2+ attackers. Support book: no generic defences for Hive/Harvest (dedicated options still missing), no generic orbital platforms for Tau, generic defence hulls use support faction.
2026-12-12 Replay snapshots include flights (strength and composition tags, CAP parent positions and homing mines), interpolated by marker identity. As with ships this replays observed states, not dice re-simulation.
2026-12-12 Provisional alternate rounds: standard stays default, Dice Bag draws one side per unit, Initiative low moves/high fires. My trial cadence: ordnance before movement and after shooting, two upkeep passes. Pending hull damage and critical effects settle at shared end, per creator. Contact locks for ramming and boarding; Chance and Assault standard only. Still to compare shooting-first, adjusted bag and command phase.

2026-12-12 · XR splitting: solo effective S7+ can commit two lanes of at least three, directions and first-run enemy contacts distinct. A flight can queue role detachments for its next move; losses before it moves reduce available markers. CAP saves stay with individual markers. Standard and alternate damage timing unchanged.

2026-12-12 · XR §21 / RULINGS: +40 per eligible Mars, Dictator (including Mechanicus) or Devastation. TB fly 20 cm; from next ordnance phase choose a ship in reach or hold; S2 each, immediate contact including allies, expires that phase. No free-vector shot or Tau drone variant yet.

2026-12-12 · Adjusted Bag trial per AA_ORDER_SYSTEMS_NOTES. My picks: recalculate at round start, grouped capitals, passes on spare draws, AI prefers late movement/early shooting. Gap 0.5 gives first choice; 1.5 and 3 grant rounded-up thirds and halves. No extra activations. Provisional timing and end-phase ledger as before.

2026-12-12 · XR 18,23,25. Lead markers fight until no interaction; saved markers cannot save twice or continue. Before their move, stopped markers may detach. Moving fighters check friendly torpedoes too except seeking. Alternate unit draws share the phase save key.
XR contacts checked at movement origin as well as along the route, including waves without a heading.

2026-12-12 audit: XR §§23,26 and Claude RULINGS resilient exception. Patrol contacts use the parent base, independent replay IDs, orphaned markers wait until next ordnance phase. Patrol blast losses on parent destruction and area losses on explosion. Pending melta/vortex damage no longer takes loaded magazines before shared end.
2026-12-12 Fleet Duel: capture both books after each move and shared fire/end, reopen RESULT on exit; my pick 12s signal grace, not persisted reconnect.
2026-12-12 §21: free bearing at release, even without a target. Confirm or hold after tap.
2026-12-12 Tau list and RULINGS 762–778: Custodian +30, Protector +5 Tiger Sharks replace Mantas. 20cm resilient, S2 missiles per squadron, 20/30/40cm with no ageing, limited fuel. Separate fighter launches to avoid interception of own salvo.
2026-12-12 AA_ACTIVATION_NOTES §Boarding: shared round prompt on finishing movement in base contact. Mutual lock immediately, end-phase boarding by descending initiative after pending damage; one fight per pair. Standard declarations stay in shooting, drawn grapples no longer fight twice at declaration.

2026-12-12 · Chart orders. Movement ARCS projects direct-fire sectors from the proposed pose; red rings check actual gun eligibility. AI MOVE/AIM drafts one decision, not a turn. Six retained ghost endpoints (my UI cap), computed with current helm rules, are aim points only; no combat rolls against phantom hulls. Eligible player waves get KEEP or new targets including split directions each ordnance phase. Standard salvos show their compulsory straight run; guided/boarding turns and later Tau runs accept bearings up to 45°, Tau speed 20–40. Seeking remains automatic. Applies to main battle, not simplified Duel.
2026-12-12 · XR RULINGS §32: roll the boarded capital's critical even at zero, and roll catastrophic damage if the critical deals lethal or additional hull damage. Otherwise a taken capital drifts and its patrol scatters. AA wreck re-rolls (hits and burning drift) now await the end phase rather than disappearing or exploding early.

2026-12-12 · Faction audit. Local battle: Appendix 3 critical dispatch (Eldar MMS fields + XR crits, Necrons, Hive Fleet); Tyranid catastrophe thresholds and biological attacks. Synapse control auto checks at movement setup, nonnodes first then nodes (my ordering), by unit; failures exhaust only that node. Instinct priority drives orders and constrained destinations. Remaining: manual allocation/rerolls, exact hazard courses, massive haemorrhage area splash, commander consequences, Dark Eldar roster/shadowfields, rare chain and online parity.
2026-12-12 · Xenos audio: no cannon samples for Eldar, Necron, Tau or Tyranid volleys, flak, fighters. Shroud passive EW, brace armour, reactive raid saves, blast immunity, sleeping phase-out. Star Pulse at shooting close per activation or team (my timing), not a battery. MMS Corsair AAF 5D6, no rams/retros; pulsars reroll first missed shot on Lock On. Two distinct sail legs still pending.
2026-12-12 · Named weapon audio and alien projectile colours, faction labels for deployment and scoring. Hive Fleet critical 12 now sprays S1 bio-plasma in 2D6 cm (6 against ordnance); delayed until settlement for alternate modes. Remaining: edge-case chains, separate Eldar moves, advanced Necron systems and full faction parity.
2026-12-12 · Hidden Convoy (XR p95) separate from tournament Convoy. My preset: 6 cargo and 300pt patrol vs five contact rolls; automatic short-edge entry, 3 contact stacks at 30cm spacing on this smaller board, automated facing and bomber-only clusters, voluntary wake and swept detection. Standard turns only. Two delivered wins; one or two marginal. Not a selectable-capacity or custom deployment implementation.
2026-12-12 · Appendix 2 refits and skills, Mechanicus Gifts and Vault rolls. Keep optional sandbox purchases, not strict book permissions or earned campaign skills. My prices for new skills 10 each. One choice per category, charged per capital. AI decisions for silent running, Tzeentch and pilot rerolls, Jink. Jets/Anchor optional. Alternate shooting gifts checked before shared shooting. Retain audits of interactions, squadron restrictions, campaign and faction-specific upgrades.

2026-12-12 · XR 15 §4/6, 02 Quest 6, 11 Kustom. Optional per-list solo service register on device indexed by class/ordinal. My sandbox picks: earned rewards outside purchase points, one refit appeal per battle (4+, first eligible capital unless nominated), choose XP priority in advance, crew skills on capitals; replacements clear earned bonuses not purchases. Renown uses VP, battle win/loss, capital losses and experimental objective. Not full map campaigns, escalating appeals or all renown modifiers. One selectable experimental cruiser with two D6, one Kustom pick on solo Warboss. Ork AAF and secondary reactor bonuses share one roll routine for humans and AI.

2026-12-12 · Added Navy cross-list and Ork looted reserves by matching group, paid hull swaps, profile tabs and a solo campaign chart. My sandbox map: Anchor through Crown, one linked capture per victory, latest holding lost on defeat. XR 14 subplot rolls before deployment, automatic nominations; Blood Bond, Unexpected Help, Navigational Hazards and Decoy currently reroll. Orders check looted self-damage via deferred loss. Not all leadership tests, allies or fleet exceptions covered.

2026-12-12 · XR campaign §6: replace preselected auto-refit with optional aftermath declaration, 1 or 2 refits by renown, choose surviving eligible ship on grant. Only refits supported, registry repairs and valuation still partial. XR §31: crew modifiers shared by raids including ordnance, post-turret brace, uncapped bonuses; Tyranid troop & raid rules, Titan boarding rerolls, optional Wings of Fury. Looted Killkannon and bombardment hits and criticals on 4+, normal batteries allocated first.

2026-12-12 · Creator correction: Mars is a battlecruiser, never Ork loot. Limit to regular cruiser hulls for three native kroozers. Added editable Merchant, Gestating, Vanguard and Craftworld lists using existing model families; starter profiles not full variant coverage.
2026-12-12 · Campaign Quest for Knowledge and Business as Usual in addition to ordinary plots. Provisional: automatic nominations, visible mimic to player, approximate convoy kill attribution, treasure ownership and survey at movement end.

2026-12-12 · XR Trader treasure recovered from a remaining hulk by sole field holder. Attack craft hand theft to nearest live opposing bay ship. Trooping threshold scales with opponent limit. Logic Engine accepts marginal/heroic wins. Mimic has zero VP.
2026-12-12 · §32 multi-ship boarding, choose joins and assignment per damage, grouped grapples. AI combines, takes hits on healthiest hull. Pack Hunter troop boost for marine escorts vs larger hulls; mixed crew modifier uses strongest (provisional). Warboss doubles troops.
2026-12-12 · Chapter tactic cycles none/Wings/Pack; Pack bonus requires opt-in, price pending verification. Convoy entry, contacts and revealed packs search nearby clear spots with within-group spacing, original placement fallback if crowded out.
Pack requires all attackers to qualify, from one squadron, target above escort or Vanguard class respectively.
Vanguard targets require battleship size per supplied chapter tactics.
2026-12-12 · Green Tide owner 980 via reset after 1k; named Dethdeala and three Bashas, Kustom shields, Big Mek title, Zzapp Onslaught and looted Dominator as supplied. Standard 1k preserved. Shared Ork hull art.
Owner Orks exception: single Zzapp Onslaught allowed on submitted list only, not standard Green Tide. Big Mek assists repairs or restores one hit.
2026-12-12 · XR core attack craft limit and Orks: random bays use maximum for fleet limit, roll D3+1 once when committed. Reserve up to the preview, recall only needed markers after the roll. AI uses remaining space. Scenario contact clusters exempt. Ork salvos cannot combine.
2026-12-12 · Fleet Battle owner presets after 1k: Corsair Eclipse and 3 escort squadrons; Merchant Explorer and 3 Heroes, Messenger and 3 Orcas. Keep classic toggle.
Merchant owner filename 1000, declared and calculated total 990. Show actual value without adding a refit. Standard full muster retains the extra 10-point refit.
2026-12-12 · Owner reset sequence after full muster adds Gothic, Explorator and Explorator Novas. Dauntless S6 prow swap, Mechanicus Nova and extended Tyrant batteries and extra command reroll.
2026-12-12 · Added owner Styx/Inferno attack group and Wings of Fury strike carrier variants, reusing Chaos cruiser art. Both submitted Mechanicus fleets total 990.
2026-12-12 · Bakka owner 1000: Victory with Fleet Admiral and extra reroll, Tyrant with extended plasma and nova, two Dauntless and three Swords; Victory shares Retribution art.
2026-12-12 · Dynasty distinct from Harvest. Submitted Nemesor builds via 1000 then War, two Shrouds qualify Cairn. Shroud refits trade pylons for weapons or hull.
2026-12-12 · Nightmare Field at shooting close offers target cycle within 20cm, Leadership penalty, order and brace lock, hostile craft sweep. Bloodswarm boosts portal attacks.
2026-12-12 · Nightmare lock lasts through the target’s next end. Shared activation uses next shared end.
2026-12-12 · Vanguard owner: three broods of three with 10-point vents on the third brood leader only, 5cm shorter before turning.
2026-12-12 · Owner Hive 980, Gestating 990, Protector 980. Kraken ducts count twice. Wardens need Custodian hooks. Minelayer and contact effects under test.
2026-12-12 · Emissary mine release at firing close; Scylla retains attack craft or expends loaded glands to drop phage markers.
2026-12-12 · Claws 4+ with ram reroll and tendril armour checks trigger at contact once per victim. Damage uses alternate queue.
2026-12-12 · Dark Eldar owner templates, two-raids Impalers with resilient saves, Wych troops and Dread Archon. Owner Raiders file named 1000 totals 990.
2026-12-12 · Dark Eldar +2 Archon on rolled Ld, no movement minimum, gunnery shifts, tracking per firing unit, degraded shadow save against lances and ordnance. Uses alien sound route.
2026-12-12 · Distinct Kabal variant names in muster. New heading automatic for Dark Eldar. All 18 owner templates selectable; detailed XR parity remains separate.
2026-12-12 · XR appendix 3 Dark Eldar criticals, spectral blast immunity, Raptor resilience, +2 dice ram and extra nova scatter when initial template overlaps live field. Shared rounds start Blackstone charges and defer centre deaths. Last damaging source retained at resolution.
2026-12-12 · Chance Encounter now permits all activation modes. Human ready shot prompts on activation; ending unit defaults to AI bearing. Assault and Hidden Convoy retain standard timing.
2026-12-12 · Dark Eldar XR raids: one field roll per Impaler, armour cut first, choice of captives, critical or two raids. Incubi choose or apply both, Wych pain reroll, boarding capture VP. Hidden Convoy uses deliveries, no optional VP exchange. AI pursues captives against healthy capitals, except Incubi.
2026-12-12 · Greed uses base score before greed adjustments on either side, counts uncrippled disengaged Dark Eldar as destroyed below 25%, except mission escapes and landings.
2026-12-12 · Coven: 25 pt capital crew option, +1 HP and boarding/Impaler criticals become fires, queued in shared rounds. Check explosion reach against both bases.
2026-12-12 · Mimic opening straight line only, 0–15cm stopping before hazards; turn 1 targeting protection vs gunnery, direct nova and torpedo paths; launch, turret and shooting reveal. No mimic against Tyranids or Necrons.
2026-12-12 · Correction: follow supplied combat.py and models.py stem-to-stem 3D6 explosion radius, including exact edge. First roll identifies actual faction.
2026-12-12 · Approach before turn-start effects. Each squadron member shooting ordnance reveals independently.
2026-12-12 · Mimic approach: hold, straight, or initial 45/90° port or starboard pivot. Select 0–15cm in whole cm by narrowing intervals. AI can turn around obstructions. Mid-course pivot not modeled.
2026-12-12 · Removed matching marker when a mixed wave loses individual craft to area effects or recall.
2026-12-12 · Turret casualties also remove their save slots. Veteran native resilient markers show their actual 3+ save.
2026-12-12 · Mimic pivot after any clear whole-cm initial run, checking each leg against the same hazards. Total still capped at 15.
2026-12-12 · Combined carrier launch in contact chain, optional contributing ships, fighters lead, starting marker measured from farthest carrier.
2026-12-12 · Combined craft retain their launching carrier on the marker for speed, raiding upgrades, patrol and interception saves.
2026-12-12 · Combined cover inherits the friendly patrol destination even if the second carrier supplied the fighters.
2026-12-12 · Individual bomber pilot skill follows the launching carrier, not the wave leader.
2026-12-12 · XR squadron launch: Change cycles connected matching ammunition subsets; combined waves and salvos share membership for the turn; fresh immunity follows contiguous friendly contact. All-round mounts exempt from prow test.
2026-12-12 · Campaign system repair table, my pick for world types in chart order: forge, agri, mining, hive, penal, civilised, forge. Automatic capital repairs, cheapest jobs first, scars carry over. Escort replacements remain simplified.
2026-12-12 · No automatic cripple VP from pre-existing campaign damage.
2026-12-12 · A fresh hit actually applied to a campaign survivor counts even after a repair back to its original crippled strength.
2026-12-12 · Campaign register: damaged escort units charge docks by hits; withdrawn units return at full strength after one further campaign game.
2026-12-12 · Sector → Major dock toggles withdrawals before battle; campaign muster checks registered slots. Recalling before sailing cancels the withdrawal.
2026-12-12 · Declare up to two requests of each type before rolling. XR renown bands 1/2/3/4, reinforcements 2+, refits 4+. Escort slots short pending repairs cannot field a full complement.
2026-12-12 · Sector dock reinforcement register uses appeal grants, one capital or up to five escorts per grant. Tap a registered formation to add at usual points, subject to muster legality.
2026-12-12 · Claim only hulls from the enlisted fleet list, player campaign only. Space appeal controls below replay.
2026-12-12 · Major dock can restore repaired escort slots to matching formations within points. Campaign reinforcement identifiers cannot deploy twice.
2026-12-12 · Major dock star assigns one standing repair priority, then cheapest jobs. Repaired escort fill respects formation maximum.
2026-12-12 · Campaign appeal log stays clear of action buttons. Replay retains the recorded log.
2026-12-12 · Sector resumes last completed solo campaign muster; hull IDs travel with edits, mixed escort repairs use class and hits lost in casualty order (my pick). Existing records without loss data retain prior count method.
2026-12-12 · Enlisted escort minus prioritizes unavailable classes; squadron service ID persists through loss of the lead class.
2026-12-12 · XR 10 Necrons: repair points replace campaign skill and refit awards, no carried earned upgrades. Ordered service saves. Flagship follows unit insertion and removal.
2026-12-12 · Campaign refits cost +10% per award at muster and for battle scoring. My rounding choice: add percentages on list hull cost, nearest whole point. Earned skills free.
2026-12-12 · XR campaigns §318: escort cohorts earn and carry crew skills; non-carrier escorts skip pilot results. Dark Eldar use xenos upgrades.
2026-12-12 · Campaign-only registry: lock initial hulls, escort cohorts and fit after first completed battle; Sector Register restores original and Resume restores latest. Existing logs start from latest known roster. Pilot XP only for flight-capable cohorts.
2026-12-12 · Legacy service registers reconstructed from last roster and identifiable class:number service entries. Unknown prior paid fits cannot be inferred. Existing complete registers untouched.
2026-12-12 · No recorded muster: Sector Rebuild allows legacy fleet completion before the next completed campaign battle locks its register.
2026-12-12 · Unassigned refits and pending campaign appeal rolls resume from Sector before the next enlisted deployment; one-off games remain separate.
2026-12-12 · Single snapshot per appeal action to avoid saving an award separately from its consumed request.
2026-12-12 · Optional Other 5+ requests for four Imperial Navy sectors only. Grants use 2D6 without repeats, temporary Marine allies and permanent company, training and equipment assignments. Enemy levies recorded; enforcement pending.
2026-12-12 · Navy enemy fleet levy limits opposing campaign muster, defence levy waits for enemy defending planetary assault. Honour Guard lifts hit limit only. Assigned Thunderhawks share Marine speed, resilience and interception.
2026-12-12 · Sector identifies the pending specialist; resuming skips invalid recipients while preserving outstanding refit selections.
2026-12-12 · XR Tau tracking rerolls missed turret dice once per firing participant. Same table only; bracing does not suppress aura. My AI picks: prefer tracking coverage and a stand-off up to 32 cm, avoid long opening rush. No stat changes.
2026-12-12 · Tau heuristic uses best firing lane instead of summing every drone in range. My picks: launcher strength × .45 and escort discount for direct fire. Expected gunnery respects tracking.
2026-12-12 · Isolate short-lived combat effects at replay boundaries and turn jumps; retain persistent board objects.
2026-12-12 · Replay deployment separated from turn one, final score no longer inflates turn count; normalise archives on playback. Clear impact shake but preserve timed callbacks and terrain growth.
2026-12-12 · Show recorded winner and score on replay result. Legacy films without a score fall back to match identity, never the current battle score.
2026-12-12 · Fleet Duel: fixed battery columns and pre-table cripple penalty. Mars selects bombers or CAP on Fire, using same 40 cm quick reach (my pick), fallback self. Fighters screen one formation member; turrets track a type, up to three touching ships add one defensive die each. Surviving bombers roll D6 less own turrets vs side armour. Hits still commit together. Instant travel, automatic reloads, no terrain or custom rosters in this mode yet.
2026-12-12 · Fleet Duel: fighter assignment and direct target separate in the order book. Select the gun target before switching to fighters; enemy ship taps can also retarget guns.
2026-12-12 · XR Eldar and Tau ship options. Free keel and prow swaps on Dragonships / Wraithships. My 1,000-point Craftworld pick brings eight bays to a carrier fight instead of zero; original all-torpedo hulls remain selectable. Shadowhunter 20/25/35, 1 turret. Bor’kan Explorer and Hero railgun variants.
2026-12-12 · Merchant Tau: Explorer 4+ stern and no inherited 20cm tracking. Messenger 10cm only, one per 500pts or fraction. Shared facing lookup accounts for prow crit and stern including Basha; bomber attacks use weakest armour.
2026-12-12 · AI only: account for Eldar column bonus, holofields, expected pulsar repeats, one best prow shot and preference for attack from astern. Weights my picks. No dice or point adjustments.
2026-12-12 · Fleet Duel recovery. My pick: 60s signal grace. Per-captain backup contains locked phases, not drafts; RESUME at scenario select requires the original rival still waiting. Reconstruct from both books, same seat and seed. Not simultaneous disconnect recovery.
2026-12-12 · Explicit Leave broadcasts quit for two seconds, unlike a signal loss. Expired waiting captains no longer advertise Resume.
2026-12-12 · Phone audit: height-aware scenario and terrain pages, scrolling muster (including picker, upgrades, sector), separate row names, skip inactive setup panels after first hide, replace overlapping mobile callouts in same band, silence automated batch sounds. No fleet rules changed.

2026-12-12 · Quick Duel: my symmetric asteroid pair blocks direct fire and straight salvos; bombers route around. Crossing either movement leg tests once per formation against my fixed quick Ld 8; failed escort reroll splits D6, other ships D6 each. Shields absorb before volleys; HP still commits together at End. Recorded scenery, no locks during signal loss.
2026-12-12 · Online exiting courses warn and require confirmation, disengage instead of clamping; survivors give 10% or crippled 25%. Escort VP assessed for whole formation. Last empty fire order automatic.
2026-12-12 · Five matched 1,000 point Fleet Duel presets from full muster; per-carrier CAP choices travel with each formation order. Resume retains fleet; legacy books still use original 980 rosters.
2026-12-12 · Normal retains 15°; adds legal end pivots at half/full movement and a facing preference (my pick .1 per bearing battery FP per armour step, cap 12). EV threat checks actual facing, bombardment FP separate at 4+. Online damaged ships cannot turn short of pivot. No Hard without measured advantage.
2026-12-12 · Range experiment only, not the regular captain: compare unmasked firepower against opposing arcs at candidate endpoints, with extra preference for just beyond return fire. My trial weights: .12 per FP difference and .9 when closing 10cm would expose the ship, capped at 2.
2026-12-12 · Replace doubled starting speed with Eldar MMS 2.0 two separate sail moves in movement, turn before each within class angle. Exactly 45° counts abeam. One optional 5D6 boost, no turns under AAF/Lock, extra final pivot under New Heading. Shredded sails lose move two, blast slowing carries. Necron drive steering every 20cm; nearest live synapse for brace. Original fan and tap targeting retained for conventional ships.
2026-12-12 · Xenos audit pass: remove extra torpedoes from battery Subjugation (exclusive variant, original preserved in history), Dark Eldar flickerfields, plasma and Eldar torpedo retries, Raptor and Eldar fighter save rotation, spore dual fire and blast penalties, double gland cap, 20cm boarding hull-borers. Necron carrier and Gestating brood limits. Automatic Mob Rule when better/required. Seat-neutral AI rerolls. Failed braces no longer end fleet orders.

2026-12-12 · Sun audit (Core §40, MMS). Show the rolled direction throughout, ×2 for hot-zone range shifts only. Same range rule for AI, ship and ordnance gunnery, Solaris ignores long range. Roll phenomena at each standard player turn, once per shared alternate round. Flare checks pre-impact shields, respects reactive hulls, marks exact sunward side, sweeps individual craft, salvos and mines on 4+, and helps disengagement this turn.
2026-12-12 · Owner and home-built muster audit, fleet battle. Match 18 owner JSONs rather than filename totals. Chaos copied as 13th Black Crusade, not Incursion. Marine tactics cost 15 including VP; Mechanicus & Marine commanders buy each re-roll, Ork boss keeps rolled Ld, basic Warboss no free re-roll. Retinues +15 for Inquisitorial cruisers. Tau full Merchant adds Hero conversion; full Craftworld takes two extra Farseers and two Shadowhunters. Tyranid basic Charybdis 235, Gestating Scylla 140; full carrier and phage packages add 55 and 40. Rebalance defaults preserving totals. Restore innate contact equipment, vents last, location damage to pooled decks. Expedition originals use XR worked examples (now all six available); require captain on highest points + Fortune Man O’ War (R46), no mixed cutters, convoy escort and two-hit caps. Recognition of Service remains the default Warrant.
2026-12-12 · Portrait board rotates by 90°: sun icon now indicates the on-screen edge rather than an unrotated map direction. Terrain review lists generated flare and burst dice; current course displays the aspect and cap. Prior session's copied Chaos list with Inferno routes to Black Crusade outside service; roster selections remain editable. See fleet-audit.md for reference checks and limits.

2026-12-12 · Mine magazines empty on launch. Standard and alternate turns, player, AI and instinct reload them on a passed Reload Ordnance only. Tau no longer refresh for free; phage shares the gland load.
2026-12-12 · Mine fits: pay per bay/gland of actual profile, two hulls not rows for generic conversions. Hellebores replace fighters independently; only Hellebores in mixed escorts pay. No stealth. Ork Terror and Dark Eldar pattern-specific trades, not generic cruiser swaps. Burning Scale trades an equal-cost Voidraven option. Preset Emissary and Gestating packages retain their prices. Phage shares glands with craft; each unsaved hull hit ignites one fire. Locational launcher damage adds D3 through normal critical handling, including deferred settlement. Interpretations: use repo's Corsair cruiser category for hybrid swap, exclude distinct Vanguard group; cover represented hulls, not absent catalogs. AI preference for phage at 20 cm is my pick.

2026-12-12 · Synapse targets chosen per node before movement, Auto Rest for the remaining attempts. Personal command modifiers, no second test; broken link excludes that unit. Living Barrier −1 at 15 cm by stem and intervening base (one shared priority roll; apply the penalty only where screened). Prowlers and Vanguard drones mark targets and ordnance at 15 cm; otherwise closest ship per gun, ties allowed. Enemy contact with a spore cloud affects shields, command, movement and gunnery. Necron captains can decline awakening; late reserves wake automatically. Converted decks cannot receive Thunderhawks or pilot XP. Ambush mines begin unloaded. Alternate damage records fresh injuries at settlement. Marine Vanguard mine conversion +5; not Tyranid Vanguard or Craftworld.
2026-12-12 · Necron lightning on the nearest valid ship per arc ignores ordinary target priority and field shifts. Split effective FP before dice to avoid extra rounding; allocate to other unscreened arcs, retain at least one on the primary. AI splits a third when the primary has at most 2 HP and 6+ FP remains vs a capital (my pick). Successful raids raise alert even without hull loss, unsaved hits count once before critical extras; defer in shared rounds. Empty escort formations hide labels. Replay archive checks snapshot integrity, not dice. Fleet Duel adds minelayer presets and delayed mines in its quick rules.
2026-12-12 · Destroy the Docks · XR p99. Editable 1500/750 defaults for both roles, nearest whole-squadron pincer split, seven orbital objectives and 25% reserves destroyed required by turn eight. Station critical table. Human asteroid, support and mine placement, automatic long-edge arrivals. Standard and shared End modes. My picks: 30 cm central planet, 15 cm fields, default platform mix 2/1/1 per group; attackers value the seven targets +30, stations +4, reinforcement threshold +18. Docks and stations get distinct board pieces; replay uses the platform symbol.
2026-12-12 · Disengagement: fixed defences were attempting to leave at full 2 HP and taking objectives with them. Follow src/disengage.py and XR 37: no voluntary/forced test for immobile or locked ships, escort survivors test at movement end and each turn after a member exits. Capital forced tests use individual Ld. AI voluntary bailout at ≤2 HP now also requires crippling (my pick).
2026-12-12 · XR §§10,13,33,36 and Appendix 7: batteries vs defences and actual moves under 5cm use column D before modifiers; include curtailed moves and sum both sails. Immobile defences roll D6 each to clear contact blasts in their owner's upkeep. 1–2 HP platforms use small-target damage and leave a blast instead of a hulk; 3+ HP yards use station damage. Defence VP still separate.
2026-12-12 · Service uses Appendix 2 Imperial and Xenos refit categories, persists fitted equipment in appeals, Necron skill conversion and first-failed Inquisition reroll. Dark Eldar leech selectable; thrusters at End, no hull loss. Duel roster changes mirrored into captain backups. Phone archive and result actions separated, compact replay in two rows, no Replay during Appeals.
2026-12-12 · Normal AI now takes a legal nova shot before batteries, checking scatter risk and friendly bases. Docks attackers value close-range arcs, objective torpedo and bomber targets and wounds beyond shields, avoid overkill on already doomed stations and prefer wounded reinforcements while below quota. My picks, no change to objective or turn limit.
2026-12-12 · Da Boss’ Orderz on failed orders/brace, priority and disengage: one reroll only, including Disciplined Crew. Instead of fleet reroll, own squadron raid within 15cm, unbraceable and deferred in shared turns. My AI pick: prefer available fleet reroll; otherwise risk boss at 3+ hull and Ld5+ (7+ priority). Other tests, commander rosters and clans still incomplete.
2026-12-12 · Docks: AI short-edge wings initially face the reinforcement approach, weigh mine lanes and coordinate on a visible reserve worth the remaining quota if possible. My picks, unchanged objectives. Track exits, kills, arrivals, hull loss separately. Support Ld7, 3D6 system drive, standard fighters/bombers only; no fixed reload under Brace. Shared End gives each hull one maintenance and fire tick, not one per player.
2026-12-12 · Bench-only tactics: two-turn waypoint and approximate nearest replies with Lock On, not full minimax. No clear gain over normal in the 800-game comparison set; no Hard unlock.
2026-12-12 · MMS Ghost Dragon/Wraith keel alternatives on Craftworld hulls, not the XR +2 HP rule. Group-wide failed special order incl Brace, after rerolls, counts down on own ends (next shared round in AA). Ghosts cannot initiate contact assaults or teleport, lose Fragile and give attackers +1 boarding/raid. Living Aspect Warriors +20. Replays retain station/dock silhouettes. My equal-points Cruiser Clash default now matches three Lunars with three Carnages; Murder and Slaughter remain selectable.
2026-12-12 · Supersedes the one-tick AA pass: repo game_flow.py 1222 owner note. Old fires get two repair attempts, queued damage between the two, new effects one. Reconcile crit deltas against live repairs. Rolls for outstanding fires are held through shared End. Brace in alternate is a prediction on move activation, not a reactive prompt; standard unchanged. AI risk thresholds are my picks. Cruiser Clash checks equal counts. Profile purchases are not campaign XP.
2026-12-12 · Fleet Duel quick orders: choose Reload, Skip, Lock On (straight, reroll misses) or Brace (half gunnery and ordnance, 4+ before criticals), resolved by formation until failure. Existing books retain original bytes. Not full tabletop parity.
2026-12-12 · Other appeals use separate 2D6 tables and saved allocation queues for Chaos and Orks. Implemented 2/4/7/8/9/11/12 Chaos and 7/8/9/10 Ork in represented service paths, conditional on eligible ships; unrepresented grants flagged manual only. Default Chaos already has boarding ordnance. Wrath leaves at least one hit before deployment (provisional); campaign map events, Lords, daemonship and full CSM crew not yet modeled. Matching duel backup pairs can reclaim both seats, not just one, without new orders.
2026-12-12 · Added Docks station focus, advance defence brace choices in shared rounds. Fleet order failures stop later fixed reloads. Replay reads per-device shared bytes in small chunks instead of blocking on whole films. My picks: fixed AI braces at one HP near enemies, station focus only after reserve priority.
2026-12-12 · Tyranid equipment deltas from the basic acid flank pair: remove it for −20, add up to two pairs on Charybdis or one on Scylla. Pool like mounts, including shared gland load and phage cost, preserving named owner packages. Added prow/ thorax options; two separate duct mounts aren't yet supported together.
2026-12-12 · Line Breaker XR p118. My 1000 point cap uses 850 for mobile defenders plus five 30-point independent platforms. Outer Reaches. 2/3 deployment scale, attacker first. Win only on all five destroyed and capital breaking through the defender long edge. Fixed long edge by seat.
2026-12-12 · Line Breaker fixed five-platform bracket (801–1000 defence including the platforms). Hold five centreline sites clear and place AI defences before mobile defenders. Show combined points instead of an unequal fleets warning. Keep alternate activation and mixed-carrier testing in the queue.
2026-12-12 · Follow-up: Scylla prow and thorax ducts are separate magazines, both cycle on the same reload order. A fired or damaged mount no longer masks a second loaded one. Line Breaker uses a deterministic affordable cruiser roster with flag and 150 pts protected for platforms.
2026-12-12 · Optional Siege 1500 cycles with Classic on the Gothic attacking side of Docks. Six Gothic cruisers, Lunar, Dominator and Vice Admiral. No rule concessions: eight turns, seven targets and 25% reserve loss. My pick for a specialist roster, not a balance claim. Chaos trial excluded: too many heavy cruisers.
2026-12-12 · Standard human defence reload is opt-in at start of movement; the warning explains failure. Docks budget displays both force limits instead of presenting scenario asymmetry as an error. Bench reports the last round actually played.
2026-12-12 · Docks keeps exact legal field placements. Nearby invalid corner taps use highlighted valid sites within 16cm, never overlap fields or the gravity well. UI only, no change to scenario requirements.
2026-12-12 · XR core §17 and owner approach rule. Measure from the stem, not the base rim. Keep the initial arc of each contributor and constrain combined Tau lengths to it. Straight on launch for Tau, then up to 45°, 20–40cm, per-point failure on later moves. Normal now checks two legs, armour and friendly crossings for turning salvos, remembers a reachable target. My approximation uses present positions; not the repo's full predictive search. No profile buffs.
2026-12-12 · Fleet Duel adds Full, Retros, commander retries, fighter escort losses/interception and mixed bomber suppression. Hull damage still waits until settlement. Shared book format preserved.
2026-12-12 · Solo Chaos 5/6 and Ork 3/4/5/6/11 appeals: Lord's mark, Marine flagship, extra Warboss, Kustom choice, prize fields, system damage, restricted claims, agri-world recovery; saved choices and replacement cleanup. Phone replay uses the existing camera clear of the rail, separates the report in landscape and enlarges controls.
2026-12-12 · XR Tau 12 and owner list: Kor’vattra and Kor’or’vesh are still separate presets; both now edit one Empire roster. Count hooks by type, escort division, one Messenger per started 500 of the limit, one Custodian per 750 Tau vessels, Kor’O required for it. Halve troop rating by hull not tab. Add Merchant, Defender, Protector range option, Emissary components, Explorer Sharks (+20 Bor’kan, otherwise +40), Kor’el and Kor’O ranks. No allied contingent yet.
2026-12-12 · Expedition shipyard and six Warrants; worked builds retained. Prow, dorsal, paired sides, turret/shield/armour and cargo affect profile, Fortune and legality. Follow owner's escort cargo ruling. Benchmark notes: seeded AI fleet battles (no rendering), 20 seeds per mode, swapped seats. Kor 43/160 before approach changes vs 42/160 after, despite missile hits rising 985 → 1239. Not evidence of stronger AI. Corsairs 122/160 vs Harvest before further revisions; awakened value is doubled VP, not purchase cost. No change to difficulty.
2026-12-12 · 11 Hive/Vanguard/Gestating biomorphs (Drive & Shell); 3/2/1 limits including package carapace and preset vents. Percentages on naked hull, escort rounding once per squadron. XR 32 boarding margin 5+ overwhelms (automatic loser critical, no winner crit). Best crew bonus, one shadowfield test only on new contact, ongoing and new fights by initiative, clear broken locks and re-anchor survivors at End.
2026-12-12 · Docks XR 99: 8cm planet, 30cm well, central reinforcement routes, escape points separate. 1/32 attacker wins, 20 reserve quotas. Harvest deployed alert, per-capital awaken, full awakened cost including Monument, 4+ hulk; particle whip and individual MMS ranges. Merged Corsairs vs Harvest 123/160. Earlier paired runs Kor’or’vesh 41/160 and Kor’vattra 59/160 vs Hive; signal not a balance change.
2026-12-12 · XR 31–32 and owner Remastered: ongoing grapples permit teleport, not fire. Honour guard 20cm. Shadow tracking off by default, saves put blasts on lances, ordnance, teleport and per nova hit instead of extra scatter. Warp Storm (XR 123): my pick 1000 each. Deep Space, 30cm opposite corners, separate balance for capital count and escort groups, intact formations closest feasible split, attacker deploys and moves first. Fleeing capitals test separately and escorts together before final VP. No optional Undivided prompt for storm return yet.
2026-12-12 · XR 16 and owner torpedo rulings. Navy/Chaos barrage bombs +5/strength against shields; only barrage bombs from regular ships in low orbit. Planetary Assault attackers score +1/+2 on planet at S1–6/7+. Mechanicus refitted (+10/20/30), Expedition torpedo Men O’ War (+20), Ork launcha options incl. Kill Kroozer second die for side heavies and looted (+20) use D6 per hull. Single-use rolls 4–6. No splitting random launchas. Matching squadron fits to join, retain kit on split. Ork campaign prize may select looted torpedoes on eligible tubes.
2026-12-12 · Duel now uses the default 2–12 critical table on unsaved hits after both books commit. Damaged armaments cannot fire, Engine prevents turns, Thrusters −10 cm, Bridge −3 Ld and no flagship retry, collapsed shields stay down. Repair old then all, fires tick once, fresh fire criticals wait. No catastrophic table, blast repair penalty or drift in Duel yet. Campaign Looted prize not a paid refit.
2026-12-12 · Muster tray constructed only on entering the builder. Visible upgrade row slots reused across categories. Storm highlights only still-legal divisions. Undivided used automatically at final return when useful, not a separate choice.
2026-12-12 · Solo salvos now detonate on contact even if friendly, approximating each marker by its existing 1.1cm radius; a split clears the common stem first. An asteroid launch detonates at once; friendly fighters ignore boarding and seeking salvos. Seeking in gas fails on 5+. Duel old fires now also tick after the first repair attempt per the owner's game_flow.py. Phone selection and transport controls grouped; intermittent missing drawn buttons reported, not confirmed resolved.
2026-12-12 · Discard the first post-collision comparison: destroyed-at-launch salvos left no object for the AI. Track that exact launch and only steer it if still in play, never a previous salvo.
2026-12-12 · Ruling retained: separate live mounts on one Tyranid hull may fire independently. Like split markers they clear the same stem before checking each other. Campaign registry also checks Expedition yard configuration and Warrant, and prevents unregistered refits on granted reinforcements. AI never chooses torpedo prey across tables.
2026-12-12 · Space Assault (XR p121), my pick 1000 pts: 150 mandatory station in defender total, optional 30-point platforms from remainder. Defender selects long edge; primary biosphere, 30cm bands, clear station at midpoint 30 cm in, defender deploys first. Attacker starts; VP as normal plus 250 to attacker if station destroyed, otherwise defender. No new terrain toggle. Docks paired trial 96 per approach: baseline 1 win/57 reserve quotas, focus 0/42, split 0/41, split with bare platform priority 1/40. Retain baseline. No stat buffs.
2026-12-12 · Campaign aftermath, XR 15. Repair priority is my pick: captain’s star first, then mandatory drone casualties and depleted escort groups, then short jobs. Pay actual hit costs. Resume rebuilds a ready detachment from the last muster, trimming or omitting units only on that editable copy; Register remains unchanged. All candidates still pass normal muster or display a blocking reason. Reinforcement crews enter at −1 Ld unless fixed.
2026-12-12 · XR Appendix 3 p62: Orbit Lost also applies in Space Assault, once per defending movement, toward the nearest planet marker (my choice if multiple). No planet, no fictitious centre. AA impacts use shared End. Resume tries already registered reserve drones on failed Hive/Gestating muster; no free repairs, no automatic spending.
2026-12-12 · Campaign appeals XR 15, Appendix 1, Chaos pp21–22. Chaos 3 offers campaign attacker reroll on next equal-size contest (not the deployment roll); 10 grants a lone, commanderless daemonship in field battles. Translate around a capital, spectral aura, materialise or haunt. Ork 2 random same-category Mek rebuild, keeps crew/earned kit, adds Xenos refit, one battle Ld penalty. 12 offers two reachable systems via Sector on Fleet Battle; my pick 1,500 each. No compulsory change to standard fleet caps. Losing the invasion marks enemy control rather than deleting a home system. Solo campaign remains an adaptation, not a second persistent opponent's registry.
2026-12-12 · Fleet Duel Appendix 5. Resolve all direct hits before capital losses roll 2D6. Hulks drift 4D6; burning hulks reroll, overload and implosion chain via 3D6-radius lance attacks and clear ordnance. Wrecks and blasts visible live and in new recordings. Blast repair penalty; my provisional Duel simplification: clear debris markers after one more round. Hulk targeting and all blast interactions still partial.
2026-12-12 · XR 05 Expedition: Monitor and Escort Carrier have 1 TC each only for scenario requirements, no Fortune, cost 2 Fortune each. Expedition attack rating 3. The Harvest comparison (160 swapped games at 1,000 each) rejected my delay-until-three/keep-crippled-asleep variant, 26 wins vs 38 normally. No profile changes.
2026-12-12 · XR Rogue Trader Expedition p127. Sector → Reserves cycles 15 eligible represented lists. Standard-fit support groups keep native profiles and leadership tables, no Tau towed escorts, Marine support excludes cutters, unaffiliated capital Fortune applies to Exile and Self-Promotion. 3 native capitals per reserve capital (my denominator), shared recommissioned and flagship limits. Overlapping recommissioned classes remain native. No Demiurg or Kroot via this path. Full alliances-of-convenience interactions and Bond-Captains remain open.
2026-12-12 · Allied ships cannot spend Lord Captain rerolls or receive his grants. Incompatible queued choices advance instead of indexing an empty pool. Docks fresh 160 paired: early dock focus 39 dock kills vs 14 baseline, 106 vs 99 reserve quotas, 426 vs 456 targets total. 1 vs 0 victories is not conclusive. No change to normal or victory conditions.
2026-12-12 · Resume considers registered vessels released by a major dock when they can improve the last legal detachment. It tests the edited group and original supporting hulls, preserving stored registry and hard points cap. Still subject to the fleet’s prerequisites. Withdrawing or losing a crew never grants a free replacement of its earned upgrades.
2026-12-12 · Creator ruling reinforced, XR Xenos 38,45: only Necron capital hulls conserve power and can awaken for double VP; Jackal and Dirge are active from the start. Negative Energy Veil is Shroud EW except War (not lost with Khopesh or Cartouche). Enemy Contacts and minefields already excluded these ships; roaming mines now ignore them for acquisition, never for physical contact. Even Tyranid fire and split lightning arcs require target priority while conserving. These are not extra hull saves. Ship detail distinguishes actual damage from conservation.
2026-12-12 · Domination XR pp125–126 (my pick: 1000 each). Six diagram rolls fit 120×80. Lock the roll before terrain, keep features 15 cm clear; claim each unopposed stem-radius 15 cm in owner's End. Alternate rounds score both only after damage. First to 10 ends play, also destruction or disengagement; highest beacon tally wins. Saved films reconstruct rings. Phone Ship card moves below controls in portrait, supports scrolling and landscape.
2026-12-12 · Duel applies one unmodified Ld priority roll per formation for direct-fire retargeting beyond a closer enemy formation in that weapon’s arc; failure uses nearest legal formation. Excludes template shots and ordnance. Under 5 cm travelled uses defence column, crossing visible explosion debris shifts gunnery right once. Retain Appendix 7 and existing locked-book format.
2026-12-12 · Domination gets the full 1,000 pair instead of two 980-point lists. Docks 64 paired-seat runs: 0 wins with Appendix 7 columns; changing only the direct-fire columns to simulator mapping yielded 4/64; applying its beyond-edge shifts too yielded 3/64. Simulations, not a direct Python comparison. Preserve Appendix 7 pending clarification. Avoidance candidates scored no wins.
2026-12-12 · Necron reinforcements after round one awaken on placement (not at next command). XR p39 and creator repository: friendly hulks of matching Necron or Mechanicus origin can be deliberately targeted; failed priority redirects to the nearest legal active enemy per weapon. AI spends spare shots only with a local enemy majority in 10 cm (my pick). A conserving Shroud cannot be slipped into squadron damage allocation without passing priority.
2026-12-12 · XR and repo Necron relays tests: Necron hulks still get reactive hull saves (not against bypass). Nightmare Field requires uncrippled ship, no special order except Lock On. The split-table intermittency has been reported to Spawn.
2026-12-12 · XR p51: Nightmare Field restricted to Cairn among represented Dynasty ships. Gestating muster reports exact mandatory Escort Drone shortage, preserving the rule and leaving reinforcement spending to the admiral.
2026-12-12 · XR 50–51, 43. Preserve default Monolith and Nemesor. Cycle command for Obelisk (hull Ld), Sepulchre (Cairn + free Nightmare Field) and Overlord. One free retry, +1/+2 for 25/75. Dynasty Lord Tesla pylons +15 split FP×1.5 equally by printed arcs before reductions, only nearest live target per arc, lose empty shares.

2026-12-12 · Creator: keep normal simple. No strike trial deployed. Previous movement comparison shared launch choices. Lab only: joint launch/target approximation vs normal, then include one phase of fire prevented. Tesla now uses its printed-arc share against ordnance before reductions too (Cairn 10, not 20). The equipped Dynasty rerun supersedes the earlier unverified claim. Defence column remains Appendix 7.
2026-12-12 · Dynasty Reaper (355) counts separately from Scythes. Each pair of Scythes/Shrouds permits one of each Cairn and Reaper. Nebuloscope contact bonus shared, no veil. Sector cards shrink vertically on short screens.

2026-12-12 · Normal offensive waves: previously picked by enemy ordnance alone. Creator wants assault boats against 6+ on every facing or 3+ turrets without room for suppression. My cutoff: one fighter per turret plus a bomber after joining and bay limits; Ork fighta-bommerz lack separate suppressors. Thunderhawks choose at contact. Preserve restricted craft, patrol and retarget logic.
2026-12-12 · Dynasty secondary command (XR Xenos 51): two Crypteks maximum. CRYPTEK tab on a unit: +1 Ld (30) or with one private re-roll (45 total), charged once per squadron. Private before fleet on failed command checks.
2026-12-12 · Duel bays cycle bombers, escorted bombers if available, assault boats (7 in the cover field), CAP and Hold. Boats fly 30 cm, meet CAP and flak, then surviving boats each raid at shared End, with a brace save. No change to book size.
2026-12-12 · XR Orks: Kill Kroozer and Terror Ship swap heavy prow for Zzapp +5 instead of tubes. Kill Kroozer with single tubes can swap both heavy sides for +20. D3+1 at 5+, natural 1 places rear blast once per turn.
2026-12-12 · Campaign resume now preserves the appeal recipient by register or system rather than always selecting the first candidate.
2026-12-12 · Appeal snapshots retain ally and marine-company exclusions for commander and daemonship grants.
2026-12-12 · Escalating Engagement adaptation: 1000 each, roster round robin into 5 divisions, automatic opening zones and edge signals. Random edge with fallback to a legal edge, 40cm scaled enemy clearance. Speed thresholds 5/4/3+, friendly +2. Not manual marker placement or sliding. Standard VP.
2026-12-12 · Failed Escalation entry permits Stay or a slide either way by the slowest speed, clamped to table edges. AI seeks supporting ships and separation from enemies.
2026-12-12 · Orks can convert a capital with launch bays to an Assault Karrier for free, +1 boat, assault boats only. No simultaneous mines.
2026-12-12 · Keep deck locations through conversion and looting. Escalation retries blocked entry nearby.
2026-12-12 · My pick for unspecified D3+1 Ork mounts: dorsal on Kroolboy and Dethdeala. Assault Karrier excludes torpedo bombers too.
2026-12-12 · Escalation: manual division assignment, roll winner chooses marker order, reverse deployment, constrained opening points ±30cm for 60cm clearance and square setup zones. End edge choice every 5cm with prior scaled clearance. Tyranids +1 to arrive.
2026-12-12 · Fleet Duel: hit-and-run critical extra damage no longer rolls fresh damage criticals.
2026-12-12 · Resume skips unavailable pre-roll recipients one grant at a time instead of dropping later choices; empty refit pool stops safely.
2026-12-12 · XR Ork torpedo bomber option: 30 Kroolboy / Dethdeala, 40 Terror Ship. No Karrier or mine combinations.
2026-12-12 · Slamblasta 295 unique, D3+3 prow, FP10 flanks. Predeployment higher cruiser leadership swap on the three named Ork BBs outside registered campaign ships.
2026-12-12 · Gorbag’s Revenge 315 unique with independent dorsal D3+1 and two S2 decks, 70 TB option and 20 looted tubes.
2026-12-12 · Fresh Fleet Battle defaults and list picks use the full 1000 preset, same for Escalation and Domination. No replacement of existing edits.
2026-12-12 · Ork commander clans: Goffs auto ram and add attacking turrets, Evil Sunz +2D6 burn. +50% commander fee once. Free Snakebites +1 when assaulting. Initial subset.
2026-12-12 · Blood Axes +2 on command retries or Mob Rule, not cumulative.
2026-12-12 · XR p73 clan surcharge counts toward the flagship not commander. Four clans including Blood Axes.
2026-12-12 · Bad Moons automatic higher reroll once per turn on low random batteries, zzapp or decks; Deathskulls half loot surcharge and automatic −1 critical. Partial: no ± choice, all raid or random torpedo coverage.
2026-12-12 · Bad Moons shared once-per-turn higher roll extends to random torps. Deathskulls escort raid rolls reduced by one.
2026-12-12 · Hammer 225, one per two kroozers. Prow FP6 killkannon and D6+2 torpedo modes share one reload. No mine conversion yet.
2026-12-12 · Hammer +20 dorsal mine replacement rolls D3+1 on confirmed launch, before damage reductions. Dorsal launcher critical detonates mines.
2026-12-12 · Creator renamed Battlefleet Heretek to Battlefleet: Heretek's Simulacra. Planet Strike (XR p124): standard turns, attacker first, one free convoy capacity per started 100, +200 orbital budget, contact for whole turn earns remaining hits + cargo + Snakebite. Holding field wins, else D6 table. My adaptation: mirror diagram, automatic orbital placement, no field purchases or fleet-budget defence substitutions.
2026-12-12 · XR §27: suppressed bombers with a pilot attack-count retry now get four attacks, not three, per bomber origin.
2026-12-12 · Escalation XR p107. Reserve markers now on true edges, 60cm not scaled 40 from hostiles. Human can defer a roll and slide in 5cm steps or full after failure. If no legal spot on any edge, retry next End.
2026-12-12 · Deathskulls capital incoming hit-and-run rolls: choose −1, keep or +1 after rerolls, only once. Escorts and AI minimize; ordinary criticals still auto −1.
2026-12-12 · Duel End adds half each surviving friendly and enemy hulk to the sole fleet left (§38), previously missing. No salvage for mutual withdrawal.
2026-12-12 · Planet Strike now gives unspent defender points to the high-orbit shop in addition to the 20% grant.
2026-12-12 · Mandatory convoy support uses Eldar, Dark Eldar or slowed Dirge profiles on transport pieces. Tyranids attack Convoy only; in Planet Strike and Planetary Assault, no generic transports, use working cysts for eligible hulls. Dirge cargo uses scenario grant pending cost ruling.
2026-12-12 · Convoy exit incentive extended to solar sail and stepped drive paths; cyst-bearing drone AI can dive in Assault.
2026-12-12 · Generic fleet support now Ld7, distinct faction profiles keep theirs. Orbital platforms search for clear, non-overlapping sites before fallback. Impossible layouts still need reroll.
2026-12-12 · Support Assets restricts spare fleet points spent on defences to a third of the agreed cap (333 plus grant at 1k).
2026-12-12 · Exterminatus, standard turns, 1k, one nominated capital, patrol units by speed at random edges, first low orbit attack on next own turn. Automated edge spots, no map destruction consequences yet.
2026-12-12 · Exterminatus victory in a sector with a named destination rolls the XR p102 new primary world into the campaign grades.
2026-12-12 · Incoming weapon criticals also offer Deathskulls a modifier, retaining the shared End.
2026-12-12 · Ordnance targets now share per-weapon FP rolls, clan retries and heavy close bonus with ship targets. Tesla still splits.

2026-12-12 · XR Orks: Green Tide adds Grunt 35, attacking troops 4 regardless of HP, ponderous, matching mob equipment per hull. Klaws can renew each End after a decisive fight. Beam can stop at contact to board, not while attempting a ram (my precedence pick). Savage gets built-in fourth burn die.
2026-12-12 · XR Orks: Brute rolls four attack dice. Free and fitted Hull Krushas resolve first; kroozer mobility and grab gear. Exterminatus patrols wait rather than force an invalid arrival.
2026-12-12 · Mob clan affiliation now survives deployment with its matching equipment. Fitting tabs named Klaws and Beam.
2026-12-12 · Campaign escort restoration checks the actual fitted squadron price and eligibility, not bare replacement hull price.
2026-12-12 · Escalation human arrivals can cycle legal entry layouts by formation centre rather than auto-place. Normal keeps its original scan.
2026-12-12 · Ork pilot rerolls keep D3+1. Mandatory Ork turret fire applies with massed support too.
2026-12-12 · Dirge convoys and Eldar transports use faction escort hulls in play and new films, preserving transport rules and cargo.
2026-12-12 · System Dirges in Necron defence shop. My pick: printed 40 each, up to one squadron of six. 25cm, support Ld7, cargo 1.
2026-12-12 · XR force field eligibility: 15 on three kroozers, 20 on Hammer and named battleships. Separate from gun swaps.
2026-12-12 · Exterminatus: battle barges and torpedo Inquisitorial Cruiser retain prow and roll 3+ per planet_scenarios; ordinary conversions 4+.
2026-12-12 · Standard Exterminator conversions strip named prow bays and converted prow mine decks as well as ordinary prow mounts.
2026-12-12 · Looted carriers restricted to fighta-bommerz and assault boats. Block incompatible craft purchases.
2026-12-12 · Duel resolves fresh repairable raid criticals after the old damage repair pass, like the alternating local End.
2026-12-12 · Terrain controls built separately from first phone frame.
2026-12-12 · Pelucidar standalone scenario adaptation. My pick six Imperial capitals in a ring, Orks first, arrival bands and 2000 VP margin from repo. No optional minefields yet.
2026-12-12 · Pelucidar trial revised to twelve capitals, four optional fields, independent edge waves after 40 losses.
2026-12-12 · Pelucidar Navy scores inward movement to stay on station.
2026-12-12 · Pelucidar ring now starts tangentially and AI favours staying in orbit. In 24 games 116 Navy exits instead of 238. No wins, no margin change.
2026-12-12 · Pelucidar Navy roster audited to 2480. Retain 2000 margin.
2026-12-12 · Supersedes 2480 trial: XR p111 via scenario_forces and victory_points. 1500 max, no field salvage. My pick two Dictators, three Lunars and three Gothics. Keep +2000 margin.
2026-12-12 · Ork Rok planetary purchase 80; my shop cap four. 10cm, AAF 2D6 drift sets heading at 10+, fracture +1, no catastrophic roll. Not yet a Pelucidar arrival.
2026-12-12 · Blast markers never slow Roks, even when crippled; retain exposed blast damage.
2026-12-12 · Green Tide lists Roks as Special, not looted or kroozers. My adaptation: individual drift orders. Preserve normal support identities.
2026-12-12 · Looted ships test self-damage on 1–3 after failed target priority, rocks, rift and disengagement as for commands. No purchased nova conversion. Shared round settlement retained.
2026-12-12 · Ravagers use the per-ship D6 roll at launch instead of a fixed 3. Group before expenditure, not before rolling.
2026-12-12 · Random group strength shows MAX; apply weakness after rolling as on a fixed tube.
2026-12-12 · Green Tide first Space Hulk pass: 610, one per 1500 budget, end pivot every other round, permanent D6 criticals, debris/rift. Cluster choice automated largest; single prow torpedo bank for now. Gravity, side tubes, refits and Pelucidar waves remain.
2026-12-12 · Extend catalogue buttons for hull 16. Correction: ork torpedoes remain individual; random per-ship tests used summed strengths, not combined gameplay.
2026-12-12 · Three separate Hulk tubes aimed by facing; 5cm well permits nearby ships to halt and gain orbit turns. Stationary carriage not included.
2026-12-12 · My Pelucidar 15+ pick Space Hulk instead of unavailable-model Hammer fallback, 13–14 Hammer. Suppress duplicate/join actions for autonomous specials.
2026-12-12 · Macharia’s End adaptation: fixed fleets, Navy first with two vanguard cruisers. Three charges, straight 60cm template applied at End. Two consecutive reloads after miss. Normal Armageddon shot not yet supported.
2026-12-12 · Macharia uses fixed 2000 Navy, 1500 Chaos plus free 505 flagship. Scenario-specific imbalance preserved.
2026-12-12 · Standing end damage ruling extended to Standard. Previously individual hits landed during each move/fire phase. Both sides now act before shared settlement; retain individual objective clocks.
2026-12-12 · Standard board button keyed to turn mode, not pending hits. Resolve declarations of both fleets together; Navy prioritises Planet Killer.
2026-12-12 · Keep spectating speed controls through End and movement.
2026-12-12 · Phone watch speed moved to a compact button by the turn banner.
2026-12-12 · Result and restart grouped to preserve visibility alongside the replay controls.
2026-12-12 · Tap result card to fight again. Keep separate appeal actions.
2026-12-12 · Show winner in turn banner as well as result card following intermittent missing phone controls.
2026-12-12 · Compact restart banner as a second target; no restart during campaign appeals.
2026-12-12 · Enable banner hit testing at results only, outside appeals.
2026-12-12 · Macharia destruction shows fragments instead of intact planet; restore planet during local replay.

2026-12-12 · Space Hulk: previously only a free turn. Stationary ships in its 5cm well now ride the next move and pivot, keeping their heading relative to the hulk until they move. My edge ruling: a rider carried beyond the table withdraws. No points or damage sequencing changes.
2026-12-12 · Macharia Navy: my pick, 0.55 radians inward from straight ahead, rear line 19.8cm from its edge, original spacing. 5/48 vs 1/48 baseline. Simultaneous planet hit and cripple gives Chaos victory per repo, not a creator ruling. Keep the shared End.
2026-12-12 · Planet Killer prow torps: L/F/R, not front only (weapons.csv 336); shared single load. Phone result includes outcome in restart banner; scenario rows built separately from first frame.
2026-12-12 · Replay launcher drawn separately from playback controls so the post-battle choice remains visible before playback.
2026-12-12 · Phone post-battle replay reuses the flag control in the lower right; banner still restarts. Desktop retains its own replay control.
2026-12-12 · Duel nova now resolves scatter and 5cm template across both fleets, including shields and shared End instead of hit-or-nothing. My deterministic direction pick: 36 equal headings. Ordnance and empty-space blast parity still open.
2026-12-12 · Duel nova now clears crossed torpedo markers and leaves a blast marker on empty space. Phone Save / Share uses the speed control after results.
2026-12-12 · Random Ork bays now halve the actual roll for weakness as well as brace, never exceeding working decks or requested wave. Previously Gorbag could send six from four.
2026-12-12 · Phone watch: tap the turn banner to cycle simulation speed even when the corner control vanishes.
2026-12-12 · Macharia regular shot at Shooting start when not charging. 90cm template, shields and friendly fire, reload risk even on rerolls. My interpretation: unavailable main gun means Navy wins, and a regular shot needs reloading before overcharge. Shared End retained.
2026-12-12 · Chaos AI holds its regular shot while lined up on Macharia. The unrestrained regular shot often cost the mission. Humans may still choose.
2026-12-12 · Daemon Blockade, XR 93. Chaos 900 and ten free daemon mines against 500. D6 thirds, 10+D6cm hunt, resilient interception and +10 per pre-contact removal. My placement: stagger inside thirds.
2026-12-12 · On phone the top banner also deploys from terrain review, not watch speed until deployment starts.
2026-12-12 · Daemon results now break out mine-clearance VP from the total.
2026-12-12 · Parol’s Bait · my pick Gothic Navy vs Green Tide. Pursued light ships at centre; mine offer out of unspent 500, up to six. Orks score their price and half incoming reinforcements.
2026-12-12 · Parol's pursuers: Warboss, two Kill Kroozers, five Onslaughts. No free commander. 

2026-12-12 · Muster names the chosen opponent, not their seat. Unequal scenario budgets show each cap. Default Fleet restores scenario forces in Parol and Daemon.

2026-12-12 · Bait, Parol and Rearguard reserves: measure long edges from short edge, not 12cm inland. My pick: choose edge per unit from turn two, blocked groups retry next turn rather than overlap.

2026-12-12 · Bench reply search only: discard exact duplicate paths before scoring. Keep alternate routes and bearings. Normal unchanged. Resuming an appeal no longer mutates the stored queue when skipping an ineligible grant.

2026-12-12 · Duel custom rosters now defer to the selected local list for cruiser class ratios and nova limits rather than a second shared ratio table. Keep parity at 1000.

2026-12-12 · Pelucidar p111 replaces ring with two north-facing ranks. Stem spacing 20cm, nearest edge 30cm. Minefields still separate from ship points pending cost audit.

2026-12-12 · Pelucidar replaces four free fields with a 160-point package. My pick: two Dominators, two Dictators, two Gothics and a Lunar with fields or original eight ships without. Both 1500.

2026-12-12 · Macharia p112 missed overcharge: also block boarding, rams and teleports during recharging.

2026-12-12 · Alien Intervention XR 103: fixed adapted deployment. My picks Incursion vs four Navy cruisers and five Nightshades. Tie reroll. One small planet and zero-VP drifting wreck, eight turns, allies enter on 4+/3+/2+/2+/automatic from turn two. No separate third player or bespoke allied builder.

2026-12-12 · Bench only. Compare shortlists on identical candidates; test an upper bound for non-Lock adjusted course values with two separate straight offers. No learned training or Normal changes.

2026-12-12 · Joined carriers use the same fitted craft options as individual launches. Station-first Docks is an experiment only.

2026-12-12 · Macharia XR p112 Chaos stems start 8.2cm from their short edge, formerly 17. Keep Navy vanguard and overcharge priority.

2026-12-12 · Escalation formation fallback packs stems into the actual 10cm circle. Duel avoids deliberate nova placement over allies; scatter still dangerous.

2026-12-12 · Pack corner contacts from the inner base radius. Skip repeated hiding of terrain controls while inactive.

2026-12-12 · Surprise Attack p104 adaptation. My picks: 1000 Gothic vs Incursion, medium planet, laser pickets at 30, D3 formations on alert, four approach edges. Standby blocks movement, boarding, fire, launch and teleport. Wake on Ld; no orders that turn.

2026-12-12 · Navigate the Storm (XR 98) separate from Warp Storm. 750 raids 1000 + ten transports. Alternate 16 rifts; my compact 10×5cm rifts with 20cm centre minimum, diagram scaled to mat, right edge upper half exit. Attacker chooses initiative. Shared End returns on 2+ within 20cm of capital; leadership after movement. Save five plus quarter fleet vs destroy eight plus half fleet VP, else compare cargo, attacker wins ties. Original Docks pincer retained (1/20 vs split 0/20).
2026-12-12 · Storm phase followup: exclude returning ships from contact until materialised; keep raw distance for the enemy-base test.
2026-12-12 · Craftworld Assault first pass: my 1000 vs 1000 Hive Fleet and Craftworld defaults. XR113–115 assault scoring, fortress interception and low orbit pulsars, Spear of Light, damage thresholds. Gates, forges and further setup exceptions pending.
2026-12-12 · Iyanden gates: optional reserves after muster, 5+ from turn two, D3 arrivals. Forges dock capitals until next defender End, reload and repair dice. Discount at purchase and forge protection not included yet.
2026-12-12 · Iyanden GATE at muster halves base hulls only, replacing post-muster reserve selection. Keep at least one starting unit to avoid immediate elimination (my constraint).
2026-12-12 · Iyanden first turn: D6 plus fleet list attack rating, reroll ties, winning player chooses. Based on owner repo scenarios ratings, mixed allies still need a points-majority audit.
2026-12-12 · Iyanden only: my approach weighting 20 per metre to 55mm beyond marker, assault-capable attackers. Held-out 16 matched default starts: assault points 79 vs 35, wins 8 vs 5; not a general AI comparison.
2026-12-12 · Forge fields follow owner's craftworld.py ruling: an additional right shift over holofields, blast contact and flare protection, hold altitude through undocking until next move.

2026-12-12 · Renamed Simulacra to Battlefleet: Heretek's Tactica by request. New reference catalogue tracked separately from Remastered; neither supersedes XR or owner rulings. Optional bench trial uses seat-labelled outcomes, paired candidate swaps and scenario objectives. No live changes to balance, AI or hull prices.
2026-12-12 · Public release. Lord of the Line for a commanded victory, Ashes of Industry for attacking Docks victory, Crossed Stars for Fleet Duel victory. Watch games award none. 2 × 50k bench run requested before any random policy rollout.
2026-12-12 · Creator chose the optional pay-what-you-want Tip Jar, no gameplay benefit. Scenario menu next to Online.
2026-12-12 · Creator: every new mode gets victory honours. Add its config, trophy, citations key and result trigger together. 30 solo missions, four turn systems, Fleet Duel, Veteran and campaign faction pairings. My Elo pick: 1000, K32, completed Fleet Duels only; snapshot ratings and infection before play. Double Tech Heresy via manually verified mod authors, not self-report.
All 144 campaign medals show under Online → Campaign Honours; Chaos also grants page trophies. Public and Quick share a local room pool; Private separates by Spawn party. Friends use Spawn friendship not party membership.
2026-12-12 · Rogue Trader and Inquisition titles at 100. Snapshot paid ships at muster for five-win composition titles. 75% inclusive by cost except bayless by hull count. Direct, missile, boat, bomber, mine milestones at 100 lethal hits; no nova, rams or secondary explosions.

2026-12-12 Creator withdrew tipping. No monetisation. New grimdark tagline verbatim.
2026-12-12 Audit: isolate offline game clocks, deterministic salvo trails instead of consuming gameplay dice per visual substep. Prior batch scores subject to timing drift.
2026-12-12 No gameplay randomness for frame shake. Skip inactive mission sheet after hiding it. Carnage gets brass galleries as well. Docks priorities retained after 2/64 tied trial.
2026-12-12 Protect saved campaign from writes before successful log load. Read errors allow session-only play, not replacement of an unread archive.
2026-12-12 Sword and Firestorm replace shared Cobra silhouette with distinct frigate decks, dorsal profile and drives. Cache idle battle selection layout while checking presses every frame.
2026-12-12 XR p79 recheck: keep 25% cripple, 10% scattered, 100% destroyed; use repo truncation instead of nearest, score defences separately, floor 50% per on-table hulk for sole holder. Trailer shows 980 less conceded VP. Super C is older scoring snapshot.
2026-12-12 Protect replay slots after failed archive read, as with campaign logs. Live replay and room broadcasts remain available.
2026-12-12 · Owner ruling: formerly no separate bridge VP. Score slain commander at full purchase incl spent and unused rerolls; remove that purchase before hull/squad fractions and from salvage (my interpretation). Surviving officers remain in XR p79 unit total. Resolve with damage, not declaration. XR §5 equivalent alien command crits. Added Archon, Corsair, Craftworld and Ork title packages.
2026-12-12 · XR §5, appendix 4 and creator: after rolls choose an eligible flagship in ordinary solo muster. Fixed commander overrides even better rolls. Navy/Orks may lead escorts, Chaos needs costliest capital. Swap natural Ork values before boss bonuses. Mixed Grey Knight escorts roll Astartes and lose one Ld after last Knight dies. Campaign and attached equipment stay anchored.

2026-12-12 · XR profile review, solo. Cobra squadron sensors trade battery for improved enemy-order bonus; Murder FP4 + two lances each flank. Mechanicus light cruiser dorsal swaps and plasma range fittings. Endeavour/Mechanicus sister defence +1, improved thrusters use fifth die on matching groups. Exposed retinue category. Duel retains separate fittings. Mixed drive groups retain shared standard dice pending review.
Idolator also ignores the long-range gunnery penalty (XR Chaos profile).

2026-12-12 · XR 01/07: five battleships added in native lists. Sensor leadership +1 capped 10; Apocalypse rear blast once per turn beyond 30cm. Despoiler two refits. Hull art shares existing frames. Fleet lab isolated, no Normal changes.
2026-12-13 · Keep existing medal IDs; nine retitles. Master of the Void requires one Fleet Duel win. No Sacrifice is too great: scenario victory while strictly behind on final points. Woops!: real friendly torpedo hit, not mere overlap or interception. XR core Combining ordnance, Firing Through Allies: single direct contact, combined contiguous protection; Duel automatically groups compatible locked launches. Retry unconfirmed page medals; seed owner independently of page delivery.
2026-12-13 · All 144 campaign pairings earn in-game medals. Page cap 100: preserve existing Chaos medals and give every faction a first campaign victory trophy. Previously recorded in-game wins enter the award queue once. In Medals → campaigns tap faction to cycle.

2026-12-13 · Creator parity ruling supersedes Chaos exception: all 144 specific campaign matchups are in-game medals only; all twelve factions have one first campaign win trophy each. Preserve medal indexes and progress.
2026-12-13 · Twelve first-battle trophies changed to full campaign victories. XR campaign deadline and highest renown, solo adaptation: my pick of eight completed battles per list, rival command spans opposing fleets. Tour renown starts at 1 each; tie draws. Next engagement opens a fresh tour, preserves lifetime rank, map and register. Player subplots remain player-only. Earlier battle medals do not qualify.
2026-12-13 · Creator rejected guessed rules. Supersedes eight battles and automatic restart: BFG repo bfgxr/rules/15_campaigns.md lines 21 and 384 (XR pp.127,135) set a deadline at briefing; highest renown wins. One real month recommended, not mandatory. Solo implementation: real calendar deadline adjustable by days, completed results before cutoff, no trophy on unresolved tie or empty record. Carrying the register and tracking one AI seat are game-specific, not XR findings. No change to prior saves.
2026-12-13 · Creator supersedes timed victory: eliminate the other primary by taking its last system. Twelve faction trophies follow this. XR 15 Campaigns §§ Getting Started, Incoming Orders, Spoils: nonaligned raiders, no raid capture. Solo choices: Anchor vs Crown with five neutrals; battle winner advances on adjacent system, enemy prefers player's territory, draws hold. Pick multiple other factions in briefing, rotate them as opponents in the six raid scenarios using legal scenario presets. Secret base locations stored; base hunts not implemented. New war after verdict resets ownership only on confirmation, keeps service register. Renown remains for advancement.

2026-12-13 · XR core Base sizes replaces 34 mm default and Duel replay 24 mm escort: 32 mm including escorts, 60 mm for 3+ shields OR 11+ hits (starting profile, not class). Solo small capitals may take free Tractor Fields for 60 mm. No change to hull classification. Trailer reconstruction restores recorded flight paths with illustrative timing, not new attacks.
2026-12-13 · XR core Table permits smaller fields with proportionately smaller fleets. Current table 120×80 cm; typical 180–240 × 120–180. Creator default opposite long edges absent specific setup. XR scenarios: restored Confrontation long 30, tournament Convoy long 30 vs 15–45, Rescue short 30, Ambush attackers any edge 30. Not a full-size conversion. XR §15 both players' surviving ordnance moves each phase, active first. Trailer now separates phase legs.
2026-12-13 · Duel review XR §§15–30. Replace simultaneous flight paths with sequential marker movement; because locked rounds lack an active player my pick is alternate first seat by round. Both ships still fire with damage deferred. Check moving ships against mines. Patrols fly to allies, persist and count towards capacity. My automatic recall policy: older free waves first then patrols on new launches. Direct fire at waves, precise formation shapes and full XR turn structure remain separate.

2026-12-13 • XR core §§13,30. Solo checks nearest hostile marker per weapon separately from ships, reuses squadron leadership, applies blast shifts and Lock On. Duel WAVES targets nearest eligible surviving hostile marker already on table before shooting; spare guns revert to ship targets. No changes to deferred ship damage.
2026-12-13 • Creator found combined commander/reroll cycling awkward. Separate muster buttons; retain legal reroll count on rank change. Officer loss and total price unchanged.
2026-12-13 • Creator: enforce listed caps/prices. XR 01–13: distinguish included fleet rerolls from paid packages; use explicit Navy and Chaos schedules, group Tau by officer including Merchant default, preserve rank indices. No changes to death VP or shared command loss. Private ship rerolls aren't fleet purchases.
2026-12-13 • Creator: no input for straight runs. Automatic salvos skip navWait, preserve animation, defence and steering choices. LIST → Owner fleets indexes 18 github data/fleets/owner JSON builds directly, including standard Dynasty. Scenario constraints still checked.
2026-12-13 • OWNER_FLEETS.md Raiders with six Impalers and four torpedo Raiders (990) alongside JSON variant: 19 choices.
2026-12-13 • Creator: last ship no longer hands off on the course press. Explicit movement review waits for release and a fresh confirmation; keep last legal undo, including final ship of a human activation. Contacts and revealed outcomes still lock undo.
2026-12-13 • Capital helm on touch: my pick 1.6 cm centreline snap with legal end pivot, Use Tap restores the original destination. No change to escort, AI or class turn limits.

2026-12-13 • Fleet Battle: Fill tries one legal squadron addition or escort reinforcement up to the cap. Undo before editing again. No campaign changes.
2026-12-13 • Duel WAVES cycles nearest / second eligible per weapon / ordinary targeting. A second target requires the unit priority check (XR §§13,30); failure takes nearest. Hull losses still wait for End.
2026-12-13 • Docks AI: my pick, keep a station in the attack plan during the reserve interception. Same seven targets and reserve threshold.

2026-12-13 • AI avoids swept blast markers, mines, hostile strike craft, live salvo contact and likely next runs. Savi risk weights, not bans: mission urgency and forced movement still count. Check followers and full thrust too.

2026-12-13 • Trailer damage klaxon when a surviving capital becomes crippled, including replay and duel, overlap guarded. AI intercepts Macharia flagship and values objective approaches in Spaceport, Breaker and convoy actions. Savi weights, unchanged victory, target tests and shared End.

2026-12-13 XR §§11,36: keep two clearance passes in shared alternate End, report rolls, fan shield markers; duel replaces expiry with two D6 free clearance and contact-based shields. Automatic selection remains oldest first.

2026-12-13 • Fleet Duel WAVES cycles legal individual contacts after nearest. Locked high byte preserves original contact index. Failed priority redirects to nearest, spare guns still take ships.

2026-12-13 • Fleet Battle starts with owner Gothic and 13th Crusade when no retained muster. Device editor copies lists, duel-compatible five-formation rosters and asteroid charts. Same-room public or party host/join, Quick, two map votes or deterministic random terrain.

2026-12-13 · Creator confirmed title first. Single player → scenarios, multiplayer → Fleet Duel, editor → device library. Title replaces the opening delay; return from scenarios with Title.

2026-12-13 · Review 111. XR 1/3/11/36/37: stem distances, line intersections including touching markers, active-first repair rolls in both pooled windows, order modifiers before cap. XR 07/11/App2: optional marks and skills, cripple checks, movement samples at blast and mine entry. XR 14: Assault ends on 10 AP or fleet elimination/disengagement. Blockade bonus as a squadron, 25% at half destroyed, full otherwise; provisional reading requires every surviving member to exit correctly. XR 15: nonwar raid win +1; free commander by renown for enlisted rosters, not one-offs. Existing register data retained.
2026-12-13 · Creator override: replace scenario-specific turn caps including Assault with 10 standard or 5 alternate, adjustable or off. Mission objectives still end play. Center switches off/reset, +/- 1–99.

2026-12-13 · XR 07, 11, 14 Warp Storm, 15 renown, 17 crew skills. Return tests offer crew and Undivided choices before scoring, once per escaped escort squadron. No on-table Slaanesh aura applied to an off-table return. Jink, guidance, Vanguard and materialisation route through leadership checks. Don't deduct raid renown twice in wars. Sharp stays an offline opponent pending independent evaluation; no change to Normal's policy.

2026-12-13 · Creator trophy revision: destruction milestones 100 → 10 for direct fire, missiles/torps, assault boats, bombers and mines. Boarding Party also counts teleport kills, boarding actions and boarding torpedoes (still missiles for Missile Massacre). Hold On to Your Butts: 10 enemy ships destroyed by your own ramming attacks, not recoil. Keep prior counters and flags; check existing totals on entry. The First Seal → For the Glory of Chaos!, same campaign victory.

2026-12-13 · Creator: the brace prompt blocked inspection and only showed the attacker. While deciding or spending a fleet reroll, show the defender instead; inspect either fleet without changing the acting ship or the recipient of the order. No change to the dice, timing or combat rules.

2026-12-14 • Invasion pp.5–6 PDF. Two solo ports, not in the frozen 30-scenario study. My port choices: 1000 each, eight turns overridable, central medium diameter 20, measure 20 from rim to stem, surviving model value including attached leader, tie draws. Snake uses actual commander, nominate otherwise, −2 once to others, bonus once on final state. High D6 selects edge and starts alternating deployment; 50 cm enemy separation. Independent first-turn roll. New scenario medals appended without renumbering.

2026-12-14 • Fleet workshop, creator request. Replace GitHub/default identifiers with display names (my titles, not historical claims); all 19 creator lists and stock templates use Defaults, device copies use Custom. Ship rows now open a read-only fitted profile, before random rolls and campaign events. In flexible Navy musters, Gothic / Bakka / Bastion / Armageddon tabs change the rules and prices on the current draft rather than loading a fresh preset. Keep out-of-list hulls for review and normal reserve checks. No change to saved fleet identifiers, campaign rules, or the offline experiment.

2026-12-14 • Creator correction: Standard wrongly opened a shared End queue. Apply normal hits at contact, with boarding/teleport and repair in each End as XR core specifies. Dice Bag, Initiative and Adjusted Bag still defer, with ■ intact, ☒ due, □ lost on hull tracks and in new recordings. Preserve the storm convoy return check once per full round. Sharp’s frozen run predates this; don't treat its score as proof for the corrected rules. Require fresh validation before promotion.

2026-12-14 • High Orbit (XR core §39, creator): replace all-or-nothing free pivot with choice from zero to the lesser of 45° and the angle to centre at start and end. My controls: adjust by 1° / 5°, MAX takes exact fractional limit. A movable blue arrow and blue arcs show planned facing, not the unturned movement fan, while trimming. Hulk drift still takes mandatory full turns.

2026-12-14 • Creator: group all 19 starred templates under their actual list within faction; library Defaults pairs them with the stock roster. No roster IDs changed. Fleet Duel still locks both books at once; resolve asteroid and crossing damage at movement lock, not in the next fire orders. Both captains' shots resolve together at fire lock. The total ship tag now shows current/max. Tested locked resolver from both seats in audit/timing1003.mjs.

2026-12-14 • Creator: combined win count no longer represents multiplayer experience. Solo and Fleet Duel each have a dedicated counter. Keep combined wins only for cross-mode honours. For unlabelled history credit provable minimums without double-counting overlapping flags; show the residual as Unsorted. Separate cabinet tabs distinguish 80 configured trophy designs from 146 local honours. No change to thresholds or publication.
2026-12-14 • Standard damage follow-up: XR Tyranids, Feeder Tendrils and Massive Claws resolve on contact, not boarding time. Alternate still uses the shared queue. My display separates assault damage and remaining hull.
Historical evidence: counted wins arrived at v768; each duel result since then writes nonzero Elo plus both salts, duel wins also set victory flags. Without any such duel evidence, restore the entire saved win total as solo. Keep a mixed record's unprovable remainder separate.
2026-12-14 • Upgrade limits beyond novas, creator request. Reviewed all 170 keys against XR 00–22 (source and unknowns: audit/limits1003.md). Enforce named duplicate refits, Chaos mark restrictions, Ghostship/Dracon limits, Kustom allowance by title, hive eligibility, tactic exclusivity and Navy nova quota including Bakka. Mine conversions already count hulls incl. Tau packages; not a universal cap. Open: sandbox purchase permission, reserve/earned fits and selected variant interpretations. No change to published rules.

2026-12-14 · Come to New Heading: reported missing second turn. XR Core §7 & §10: one shared movement allowance, normal straight minimum before each pivot, each within class angle. Manual helm now plots both pivots plus any remaining straight before committing one course, instead of relying on an automatic closest endpoint. Sail ships retain their separate final pivot. No change to command checks, weapon penalties, or Sharp's frozen study.
2026-12-14 · QoL release: keep both unapproved Invasion prototypes archived outside the selectable mission list, cabinet and all-scenario checks. Conquer requires the 30 original missions, not 32. Preserve earned flag positions. No changes to the running frozen study.
2026-12-14 · Necron All Ahead Full: XR 10 Necrons, All Ahead Full; D6×10 cm bonus and one optional class turn per full 20 cm actually travelled. Retain stepped movement; open the next bearing automatically, including a stationary final pivot for exact multiples; no early turn after slowed travel. Correct the order hint and log. No change to the frozen Sharp experiment.
2026-12-14 · Creator: attack craft may launch in any direction (XR Core, Attack Craft, Movement). The launch path already follows the chosen target, but the aiming display used gunnery sectors. Exclude bays from gun sectors in both modes, report 360° for aircraft irrespective of deck location, and preview first flight, not a target limit. Keep physical mount damage, deck capacity, reload and torpedo restrictions.

2026-12-14 · Creator retired Crossed Stars because it duplicated Master of the Void for Fleet Duel victory. Keep its historical save and atlas slots reserved; credit legacy victory flags to Master without adding wins.
2026-12-14 · Contact review: sweep flight steps for grazing mines, patrol bases, salvos, blast and ship contacts. Keep materialising ships out of patrol contacts and enemy counts. XR Core disengagement: count hostile mine markers as ordnance inside 15 cm.
2026-12-14 · XR Navy 01 lines 63,65,176: Bakka previously offered Sword and Firestorm alone as native escorts. Append separate Navy Havoc and Viper at 35 pts each; keep Chaos Raider, defaults and frozen training unchanged. Hull styling based on Sword and Cobra, an illustrative choice.
2026-12-14 · XR Navy lines 64,164: add Falchion as Armageddon native escort for 35 pts, same Navy hull family by artistic choice. Seconded Marine vessels need their own command restrictions before inclusion.
2026-12-14 · Armageddon now accepts seconded Marine Nova, Hunter and Gladius (Navy 157–164, core 99–105,128). Marine leadership, no Navy upgrades, mixed squadrons, admiral, command rerolls or loans through Armageddon. No scenario ports.
2026-12-14 · XR campaign lines 81–98,114,136–137. Old tour classified a raid as major by player 0’s point cap, reversing the reward when sides swapped. All six ordinary Raid menu missions give +1 to either winner, not +2. Battle +2 unchanged. Major raid requires explicit major orders, +2 in test only; there is no Incoming Orders generator here. No retrospective save adjustment.
2026-12-14 · Mechanicus XR 02 line 17, XR 15 lines 162,169–173. Previously Max Gifts was text only. One purchased Gift per capital; extra campaign slots on the flagship alone at 6 and 51. Interpretation for review: treat the extra choices as permanent free rank upgrades under §3, rather than paid extra capacity. Duplicate Vault effects do not stack. Demotion suspends excess rank picks, not saved choices.
2026-12-14 · XR 02:17 Mechanicus campaign refits 3+ instead of 4+, reinforcements 3+ instead of 2+, repair budget +1 per started ten renown. Other fleets unchanged.
2026-12-14 · XR 11:85,204 and 15:162. Ork campaign Kustom rewards previously selectable on other capital ships. Restrict to the boss’s actual ship, including an escort except for the capital-only Soopa Tellyporta. Retain permanent choices, no reassignment to another vessel.
2026-12-14 · XR 08:220, 15:162. Previously paid Dracons counted toward the fleet limit separately from promotions. Apply three total. Paid slots already selected count first; unused earned choices stay on record. Paid-first is a build choice, not an explicit XR ordering.
2026-12-14 · XR 07:15,263 and 15:162. Earlier campaign marks could pre-empt a saved Undivided or mix marks within a squadron. Reserve the flagship formation for active saved Undivided, keep different marks apart, and count paid 13th Crusade marks before rank grants. Offer non-flagship formations first for other marks. No campaign record rewrite.
2026-12-14 · Choose all newly earned permanent rank benefits before assigning any ships. This prevents an earlier assignment occupying the berth needed by Undivided when it is picked last.
2026-12-14 · XR 11:85,197,204 and 15:162,266. Paid Soopa Tellyporta is capital only. Campaign interpretation to review: title limit shared by paid and free Kustom upgrades, paid first, unassigned rank rewards retained. No change to existing records.
2026-12-14 · Ork campaign slot and clan authority checks now use earned tier, not title strings (Warlord has Mega Boss authority even with no selected chief title). XR 15:266.
2026-12-14 · Tau rank grants: XR 17:114–123 lists six Xenos crew skills; previous category search included foreign upgrades. Keep only the six, skip purchased duplicates, require native launch bays for Superior Pilots. Inapplicable stored picks stay on record but do not apply. Converted bay checks still pending.
2026-12-14 · Tau Superior Pilots rank check excludes mine conversions, ion mine package and gravitic launchers that replace bays. Saved skill resumes with eligible bays.
2026-12-14 · Duel formations, XR 01/07: previously allowed one escort. New wings start at two, removal stops at two, roster validation requires 2–6 even at exactly 1,000 points. Legacy single-escort custom lists may need editing. No stored fleet rewritten.
2026-12-14 · Allow pre-existing one-escort lists only when restoring paired duel orders, not on fresh join or a new save. Other validation still applies.
2026-12-14 · Armageddon Fleet Duel adds its native 35-point Falchion to the escort cycle (XR 01:64,164). Append only; no previous hull code or default formation changes. No seconded Marine rule assumed.
2026-12-14 · Colony Settlement (XR 05:41): replace normal cargo VP with per-ship scoring. Only lethal boarding/raid gives enemy full points; other destruction costs the initiating side the ship price. First hit crossing zero in queued order determines cause. Interpretation: unknown initiator is neutral, later self-fire uses the ship as source, and separate salvage stays. Prior raids alone no longer grant kill credit.
2026-12-14 · Trooping the Colour previously added individual escort losses to ordinary squadron VP but evaluated renown by individual loss only. XR 05:39 and 00:969: double ordinary destroyed/crippled cargo points, use those same points for the 10% cap. Interpretation for review: in a mixed squadron use the whole squadron loss threshold and only double the eligible cargo cost share, rounding the bonus down. No extra points for mere withdrawal.

2026-12-14 · XR 05:44 Treasure Haul: first positive search opens the carrier location on ship records for the rest of the battle, not only a passing announcement. Track recapture, hulk and destruction. My display choice: number by battle roster position. No change to the earlier random secret selection or scoring.
2026-12-14 · XR 13:125–151. Campaign Tyranid appeals roll applicable 2D6 biomorphs instead of losing grants to empty standard tables, one per capital or escort squadron per award round. No crew skill. Savi interpretation: listed biomorph costs for earned fits and same maximum as purchases; paid fits may not displace earned ones. No rewrite of saved campaigns.

2026-12-14 · Creator: an early solo phase/activation end selects an unused ship before skipping; confirm again within 10 seconds (my pick). Reload restores all ordnance together, fixed batteries included. Settings on the front screen changes personal keyboard shortcuts; used bindings swap, linked aliases travel together. Campaign report text is local and distinct from award jobs.
2026-12-14 · 1.11 XR 17 crew tables and Claude checklist: paid generic skills previously allowed. Now campaign XP/benefits only; retain priced faction equipment such as Aspect Warriors. Old drafts can remove their skill before muster. No saved fleet overwritten.
2026-12-14 · 1.10 creator turn ruling: remove my Invasion-only eight-turn default. Same as other local missions, ten standard, five alternate, custom or unlimited; scenario victory conditions still apply. Fleet Duel’s finite simultaneous order book is separate.
2026-12-15 · Main screen art: creator prefers depth and purposeful fittings like the box cover. A broad prow, readable turret silhouettes, a command deck and engines, rather than filling every face with detail. Keep the first poster available as an alternative, not the desired final direction.
2026-12-15 · Unified fleet library, confirmed delete of one or all custom copies only. Solo map editor with terrain on the battle table, separate asteroid-only duel wire format. New shared roster views, opponent save and profile link, title replay categories within existing five device slots. Existing saves and maps kept. Eligibility uses mission muster tests by role, not opponent-dependent guarantees.
15 Dec 2026 · Creator requests optional Hard before release. Normal default, Hard selects role-tuned 304k Sharp for opponent only, Watch unchanged. Earlier adoption gate applies to replacing the incumbent or fleet search, not this optional checkpoint. Publish only after non-training work; resume tuning AND snapshot recording after release. Keep search paused.

15 Dec · Arc viewer report #4b5d69f2: movement previously read one mount flag and shooting ignored damage. Both now derive selected-hull direct fire sectors from current readiness and per-direction critical checks, with centre-to-centre ranges. Squadron target rings remain collective. No change to combat permissions. Infidel moment cover alone does not establish the cause in that battle.
15 Dec · Fleet builder: Stats / Copy adds an independent fitted hull at full fitted cost within the cap. Escort fits are shared so duplicate the squadron. No inherited captain or campaign identity. Fixed five-slot duel builder instead selects a source and replacement capital. Existing fleet legality checks remain in force.

15 Dec 2026 02:56 UTC · Creator ruling, queued: the reported Emissary ion-pair/mines exclusion is incorrect. Allow both because the ion pair replaces the hooks, not the mine fitting. Track separately from duplicate mine purchases. No gameplay change yet.
15 Dec 2026 · Fleet purchase labels: use full hull titles, explicit quantity for escort pairs and separate total points line instead of cropped one-line abbreviations.
15 Dec 2026 · The Magician (Yang Wen-li homage). New trophy for player point victories with no ships lost, solo or Fleet Duel. Interpretation: higher winning score, including damage/beacon points; objective-only results don't count. Each escort counts, damaged or safely withdrawn ships survive; fixed installations aren't ships. Blue teacup with a rising star.
15 Dec 2026 · Ashes of Industry moved from Spawn trophies to local scenario medals (creator: scenario-specific distinction). Preserve yards slot and attacking Docks win rule. Silence the Machine description now “Beat the machine across 30 scenarios”; no eligibility change.
15 Dec 2026 · Battle Brothers: creator changed one friend match to five multiplayer battles with Spawn friends. Count settled wins, draws and losses, including rematches, not entering the lobby or repeated settlement. Keep existing awards; no inferred historical count. Friendly Fire unchanged.
15 Dec 2026 · Creator requested a clearer Crossed Stars name and exact wording “Win a multiplayer game”. The single merged multiplayer-win award (onlinewin, formerly Master of the Void) now displays Fleet Duelist. Existing credit and the retired Crossed Stars migration stay intact.
15 Dec 2026 · Creator superseded Fleet Duelist: Void Champion — “win 5 multiplayer games”. Count recorded duel victories only. Already earned awards remain; a retired Crossed Stars flag alone no longer grants the trophy.
15 Dec 2026 · Kill trophies were all 10. Creator finds direct fire much easier: Gunnery Master now 15; missiles, boarding, bombers, mines and rams each 5. Keep earned awards and recheck stored counts on entry.
15 Dec 2026 · Creator: 100 wins per faction was too much. All 12 faction trophies now require 20 wins apiece. Check saved faction totals on entry as well as on victory.
15 Dec 2026 · Creator retired Standard, Dice Bag, Initiative and Adjusted Bag trophies; preserve saved slots for history only. Move scenario turn selection to Settings → Homebrew. Session selection, 10/5 defaults, fixed Standard missions still enforced.
15 Dec · Creator overrides XR summary S2 for Emissary: one fighter, one 5pt mine conversion, independent deflector and ion pair. Legacy bundle unpacked in fleet cost calculation. Retain 110 pending price evidence. AI watch pause and independent ship inspection, no change to AI orders.
15 Dec 04:00 · Creator clarifies Emissary variants: S1 fighter bay OR S2 torpedoes, not S3. Mines replace the fighter bay only. Ion pair and deflector are separate choices.
15 Dec · Expose campaign enlistment directly above muster on the single-player fleet screen. Same service record and opt-in rules as the upgrade panel.
15 Dec · Replaced automatic solo player end-phase clearance with D6 then choose free markers by tapping numbers, or Auto Remove for remaining quota. AI automatic; one roll per side in shared alternate end. Retain separate stationary-defence exception. Fleet Duel runs a separate resolution.
15 Dec · Duel: end-phase D6 per captain, numbered free markers or auto. Alternate first choice by round (design choice); no extra decision after final result. Store each round's picks in seat and reconnect log. Keep Emissary 110 per GitHub rules and database; creator equipment ruling overrides.
15 Dec 04:06 · Creator confirmed XR values after reviewing source, superseding S1/S2 correction: Emissary 110 points, prow S2 Barracuda fighters only OR two mine launchers (+10) OR S3 missiles (free). Hook-to-ion swap independent. Deflector +10. Fitted owner ship 130.
15 Dec · Emissary purchase shows two hooks and 110 points. Four Tau hook carriers now include capacity on fleet and battle records. Keep the price report and hook omission in the mistake log.

15 Dec · Project Ship names the predicted-position tool, not an actual ghost vessel. Eldar Ghostship fittings unchanged.
15 Dec · Training priority note: prefer missions requiring complex objectives over ship destruction alone in the next training mix. Current uniform run and live AI unchanged; extra practice is not evidence of improved performance.

2026-12-15 · Art direction (planned, not shipped): replace the mismatched placeholder battle miniatures across the playable fleets with the cute title miniature style. Follow each ship’s own stats and fitted variant rather than copying the menu ship’s equipment. See 6d9094b5.

15 Dec · Exit instead of restart at muster and Watch, separate per-seat Hard toggles, Main Menu after results, direct faction tree for either Fleet Battle side with library retained. Surrender & Leave goes to title.
15 Dec · Camera twist or secondary drag, Fit restores default. Armageddon preview and shot share one 60cm segment starting at the base edge. No change to damage or charge.
Clarification: charged shot 60cm. Regular preview follows regular shot 90cm maximum stopped by terrain. Each shares its own calculation.

15 Dec: Undo Course discards an uncommitted helm or plotted move, without spending the last completed move undo.
15 Dec · Solo opponent fast-forward cycles 1/2/4/8, retained between enemy turns; not applied to player decisions, blast selection or replay.

15 Dec · AUTO NEAREST picks the closest enemy reachable by an available squadron gun. Reject drifting and burning hulks. Show target and confirm with FIRE; retain manual scuttling.
15 Dec · A friendly hulk waiting to drift does not prevent special orders. Keep command failures and Armageddon charging restrictions. Screenshot turn six: the hint confirmed drift active.
15 Dec · Dauntless no longer shares the Cobra; its two modelled prow options reflect the actual equipped profile. Same rule base.

15 Dec · XR 14:221 Cruiser Clash permits a faction list per side; equal numbers of regular cruisers at most 185 each.

15 Dec · Chance Encounter follows flagship eligibility rather than seat. Provisional equivalent if no senior cruiser class: regular cruiser. Source XR14:307–309; no invented named factions.

15 Dec 2026 · Title prow flat → swept rounded plough per creator. Lowered dorsal braces. Ship record now folds into name and current/fitted turret strength, using the same value as defence before allied support. XR 14:679 Surprise Attack fixed lists → editable equal limits with original default sides. Parol XR 14:289 permits Navy lists beyond Gothic and light cruisers beyond Dauntless. Existing choices remain available. Publication conditional on completing non-training tasks before AI restart.
15 Dec · XR Appendix 1 (16:13,20–21,31–32): Chaos Warp attack, Shrouded and Warp wake and Ork Looted prizes/Kustom upgrade nominations restricted to capital ships, not escorts. Existing saved grants untouched. Title now one dorsal turret, no change to ship profiles.
15 Dec · Smaller points-limit faction switches now use list-specific legal patrol templates rather than unrelated Navy/Chaos drafts. Docks explicitly excludes the defending mandatory-battleship Hive Fleet list, not Tyranids in general. Saved rosters unchanged.
15 Dec · XR 13:113 overrides ordinary Cruiser Clash for Tyranids. 750 points of capitals, at most one Charybdis, no Proteus, escorts, rerolls or upgrades. Eight twin broadside ports per side on title ship per creator.
15 Dec · XR 14:647 Alien Intervention: both sides editable, 1000 attacking, 750 defending and optional separate allied squadron up to 250 from a different faction. Escort presets are my picks, not exhaustive allied fleet construction. Title miniature: large ventral Nova under shortened prow per creator, art only.
15 Dec · Hidden Convoy: choose raiding list and 300-point patrol preset rather than locked factions. XR14:430 5 random rolls with six transports; XR13:115 excludes Tyranid defence. Presets and the highest-value available entry for each contact tier are design picks. Frozen benchmark still uses its old fleets. No change to board dimensions pending 45cm clearance ruling.
Dec 15 · XR 01 Gothic, Tyrant and Lunar now carry distinct decks and broadside profiles, the latter two receiving separate visual Nova swap identities carried by replays. No change to unit values. Keep the supplied slim Nova silhouette.
Dec 15 · Title miniature: creator replaces the one-turret arrangement with a second matching turret on a raised quarter step. Keep slim Nova, swept prow and eight broadside ports. No change to tabletop profiles.
2026-12-15 06:00 · XR02:88–89 Mechanicus Dictator and Gothic join the +20 Nova swap choices. Former allowlist omitted them; same front slot and replay skin logic as other Mechanicus cruisers. Victory has a dedicated rendering name separate from VP calculations. Title art: raised quarterdeck measured from bridge, one port clear before lower mount, larger bridge per creator.
15 Dec 06:02 · XR 01:15 Victory may replace nova with S9 for −10. XR 02:81 Mechanicus Retribution may replace S9 with nova +10, mutually exclusive with torpedo refits. Count the fitted prow in nova limits. Title stern extends two port pitches behind the enlarged bridge.
2026-12-15 · XR 13:115/121: Tyranids defend Exterminatus, never escort convoys (including Navigate the Storm); validate at list selection and saved-fleet entry. No unsupported exhaustion rules added to Hidden Convoy.

2026-12-15 · Title battlecruiser is the creator's Imperial silhouette guide, not a new class. Replace the old double-barrel dorsal look with two stepped single glowing lance lenses, keep eight twin broadside ports, raised bridge, vented stern and plough. In play match actual fittings, not the illustration: XR 01:30 Mars gets bays and nova, 01:34 Overlord gets S6 torpedoes instead of nova, both have dorsal lances. Art only, no combat change.
2026-12-15 · XR 07:101 Schismatic S4 torpedoes were prow-only, now L/F/R including initial contact. Keep Planet Killer's existing wide launch and report all three sectors to the shared arc reader. No change to broadside gun ranges.
2026-12-15 · Ork Other 12 (XR 16:39) used ordinary defeat transfer. Now the victor claims one neutral, never an Ork holding. Savi tie-break: first frontier neutral, then first other neutral, no transfer if none. Wins remain double capture. No change to normal losses.
2026-12-15 · Creator: round blue-glowing optics looked Tau rather than Imperial. Supersede that treatment on title, Mars and Overlord with angular iron, gold ribbing, long squared single lance and inset dark red glass. No luminous halo. Stepped layout and all other approved silhouette elements remain.

2026-12-15 06:15 · #23 Imperial battlecruisers follow the title silhouette; creator’s lascannon image replaces the box-ended pair with long silver lances under swept hoods. Fitted prows remain class-specific. Fitted Ork and merchant visuals use independent replay data; no stats inferred from art. XR 11:142–144 Basha now gets the omitted D3+1 at +10; Kill and Terror keep +5.
15 Dec 06:16 · Supersedes 06:15 styling: simple twin stepped single-lance mounts, miniature versions of the title Nova, not detailed lascannon artwork. This is silhouette only; neither battlecruiser acquires extra Nova shots.
15 Dec · Alien Intervention XR14:647,659–663 & 00:99–105. Former one escort group → independent allied muster up to 250, retain own command instead of overwriting the main admiral, all units in together on one roll and one chosen long edge. No changes to the normal 750 point main defender or 1000 point attacker. No new missions approved.
15 Dec · XR14:430–439. Hidden Convoy preflight before the five rolls: retain all factions in selection and explain unsupported stock cases (Harvest, Banisher, Vanguard). Hold rather than silently reroll, violate class limits or use an unrelated fleet. No new exhaustion rule adopted. All other contact hands solved together. Offline benchmark remains separate.
15 Dec 06:19 · Title ship: creator asks for half the visible dorsal length. Halved from front of each plain mount; stepped deck, bridge, eight broadside ports and full-size ventral Nova preserved. Same proportions on Mars and Overlord.

2026-12-15 06:22 UTC · Title: restore the exact v1485 macro foundation and tapered shell on both levels instead of the taller box. Preserve the simple half-length single barrels from v1567. Mars and Overlord follow the silhouette with class-specific prows. Aesthetic only, no profile change. Private restores now recheck current party in all four candidate paths, matching new pairings. XR00 blast shift includes either endpoint base off the line; leadership modifiers summed before cap in the Emperor/Slaanesh check. Blockade pays for escaped hulls only, applying the squadron reduction to that share (review 1.9, retained rounding convention).

2026-12-15 06:23 UTC · Creator approves the current stepped-deck title ship specifically as Mercury class, replacing generic battlecruiser as its identity. Render v1572 /cdn/value.f73c33b5f0386a11b2bc7c80f5b8a3038602f9de14c6b58ec48412a6bc516883.webp. This is the reference for its battle miniature.
2026-12-15 · Mercury now available to Bakka in solo muster, including the XR01:32,173 +10 range refit and −20 S6 prow, 255 base. 3D6 fatal damage table capped at 12. Title sculpt exported for the board (simpler bevels), separately with tubes instead of Nova, at the same model scale. Illustrative rolled names. Front cover uses the approved render, retaining title, spine, and publisher mark. Prior cover: https://spawnfile.io/dev/character-assets/1797101362927-box-art-a06d989a-2b54-4dad-9cfd-0e5d49d76f87-closeup-cyanotype-in-deep-prussian-1797101339441-1797101362927-x1536.webp
2026-12-15 · Fleet Duel: new heading and regroup wing orders, normalized crossing order and 32mm escort spacing. Half travel spacing for zero-pivot escorts is a design choice to review. Current-party rule and campaign skill eligibility recorded in audit/privacy256 and service257. Alien command pool separate on loss; Held Grey Knights pool now counts Banisher limits. Navigation preview and cross-layer aura corrected, see species257. No new blueprint missions.

2026-12-15 · XR01:31,35,53,55,173–175: Bakka now includes Dominion (TB +40), Cardinal, Endurance (115 with turret, +1 boarding defence), Siluria (+D6 AAF). Patrol minimum 200+360+400+50=1010. No limit waiver. Mercury unchanged.
2026-12-15 · Mercury: thicker section, one pitch behind lance step, bridge deck +17%, drive cluster longer and taller. Prior sculpt retained as original258.
2026-12-15 · Extra length for cathedral bridge, not lance clearance. Both Mercury fits, title and jacket share nave and three spires.
2026-12-15 · Fleet Duel move: select ALL or one numbered wave per formation. CAP can transfer as a fighter patrol. Snapshot order before movement crossings, resolve before new launches. Keep existing group commands.
2026-12-15 Mercury · simplify cathedral trim and raise both upper drive rings to match raised deck top 1.534.
2026-12-15 XR07:25 · Tzeentch may keep or reroll a direct hit critical or raid, inflicted or suffered, second result stands. Check other critical sources separately.
XR07:25 also use the critical choice on standard boarding and repair-phase fire rolls.
2026-12-15 XR07:230,238,276 · Chaos capital secondary Champion 30 with optional +15 local command reroll. No overlap with fleet commander. Whole-unit fitting, like other upgrades.
2026-12-15 · One slim brass vox aerial on Mercury aft deck, both prows, title and box.
2026-12-15 · XR07:27–31,276 and 03:13–17: Renegade marine crews 35, one/full 750, unlock four god Marks, Astartes leadership and boarding, raid, teleport, assault capacity. Not Stormbirds or Terminators.
2026-12-15 XR14:434–436,455. Human raider chooses deadfall or aircraft on each cluster; at activation divide D3+1 squadrons among waves and assign each type. Existing AI defaults retained.
2026-12-15 XR14:477: automatic convoy victory while capacity survives and all attacking ships, contacts and ordnance gone. Cluster waves each launch from same contact.
2026-12-15 XR07:33,263,276 · Marine crew option extended to Black Crusade. Renegade Marine battleships/grand cruisers have optional +25 Terminators, roll three and discard one.
2026-12-15 · Creator: Silence the Machine → Graduate of the Academy, 30 distinct solo scenario wins at any difficulty rather than the original fixed set. Bane of the Machine: 30 distinct Hard wins, which also count towards Graduate. Existing medals count towards Graduate; no prior difficulty recorded. Never reorder scenario indices.
2026-12-15 · XR07:35. Chaos Marine carriers may replace craft with Stormbirds: half bays rounded up, no torpedo bomber or mine conversion, 20 cm, resilient 4+, intercept/raid/bomb, Marine raid modifier. XR08:191,09:294 spire relocation corrected in standalone campaign checks.
15 Dec · Fleet Duel default 8 → 10 rounds in both order books, sweep choices and resume. Per movement order, choose 1 CAP to recall one attached fighter or release it toward a different group before the escort moves. Groups with several patrols use the first living escort carrying one. XR00 §26. Existing all-wing commands retained.
2026-12-15 · XR07:17 and XR00:37. Chaos Undivided lasts the current player turn in Standard, not both halves of the round. Alternate activation retains the shared turn.
2026-12-15 · XR07:269–276 Renegades may muster the 440 barge and 145 strike cruiser, with Marine rules and crew included, Chaos fleet allegiance. 0–1 barge and one strike cruiser per 500 or part. Both accept Terminators, Stormbirds and Marks.
15 Dec · Individual wing choices no longer overwrite one another: up to 15 per group per movement phase. ALL replaces individual picks and vice versa. Orders saved with both resumption paths. Existing saved single commands remain readable.
15 Dec · XR15 campaign renown is per commander. Optional raider factions now earn separate renown from 1, not the main opponent's. Existing main renown preserved; raids transfer no systems.
15 Dec · XR15:118–120: attacking main player with 21+ renown may search for the first selected established raider in Planetary Assault or Exterminatus. One saved roll per target per campaign game. Rivals’ systems block; victory removes that base without transferring systems. Separate from station assets.
15 Dec · search target selector supersedes first-selected only. Next cycles established raider bases. Prior search result persists within the campaign game.
15 Dec · XR07:64–82,255–257,269–271. Six Chaos profiles with broadside, dorsal and prow-specific miniatures for Renegades and 13th Crusade. Grand cruiser choice of comms, extra thrust or torpedoes replacing ablative prow. XR05:275 adds Siluria to Expedition cruiser count and roster.
15 Dec · XR07:232: Retaliator, Nephilim and Executor with the optional S6 prow can buy special ammunition, as for native tubes. No access with ablative prow.
15 Dec · Hecate follows XR07 heavy cruiser mine option, all four bays replaced for 20 points, still subject to two-ship maximum.
15 Dec · Imperial Renegades per XR07:276. Separate from reserve ratios, each full 750 of the fleet allowance unlocks one regular Bastion/Armageddon cruiser up to 185 and six escorts. Navy defectors use Chaos rules; cruisers subtract one from rolled Ld. No Marine allies, light cruisers or battlecruisers in this category.
15 Dec · XR07:37–55,263. 13th Crusade daemonship refit uses the spectral campaign path on both sides. Lone cruiser/heavy 25, grand 30, battleship 50 per full 1,000; no Marine crew or fleet commander.
15 Dec · Explicit spectral guards on direct attack, damage, contact with waves and orders. Spectral fear applies to opposing ships only; no Slaanesh stacking from an immaterial vessel.
15 Dec · XR07:55 and XR00:931: while haunting, daemonships repair per remaining hit in damage control on 4+, not once per fault at re-entry. Spectral ships neither burn nor repair. First campaign damage record skips dock repair.
15 Dec · XR00:126–134 and XR07:238,263,276. Allow represented Chaos reserves from the other two Chaos lists at 3:1 without reserve chaining. Renegade Navy defectors count toward neither side of that quota. Marine reserves retain their crews.
15 Dec · XR07:41 excludes daemonships from Exterminator assignment. Check before muster and during selection, including campaign gifts; spectral arrivals are not the reserve patrol.
15 Dec · XR15:128. Successful attacking raids grant the targeted system's repair points for that aftermath alone; no permanent capture, duplicate income or reroll for additional repair grants.
15 Dec · Purchased daemonships cannot become daemonships twice or receive a Chaos Lord through appeals. Marine crews cannot receive the daemonship grant. Preserve flags on resumed selections.
15 Dec · XR08 Tormentor, 275 high orbit defence. Primary biosphere only on represented planetary boards, not inner. Initial combat integration; normal and Impaler decks sequential. Campaign quota, docking and Webway incomplete.
15 Dec · Spire docking by leadership check in base contact at own turn start. A docked vessel cannot move, fire or launch, gets +2 damage control dice and reload at turn end. Spire repair bonus only if not used. Impaler deck limited to assault modules.
15 Dec · XR09:5–7,224 explicitly prioritises MMS. Haven offered to both Eldar lists on Primary defence tables, 200 points, 60mm base, 5/5/5 sail profile and defence blast removal. This supersedes the earlier static/moving question, not campaign acquisition rules.

2026-12-15 · XR 08:195 / 09:286. Non-career defence spires offer half-price Webway ships from uncommitted fleet points, separate from Iyanden and patrol. Turn 2+, one 5+ after movement, nearest edge; no mimic or movement, shooting allowed. Staged escort tests across three lists, not a campaign certification. My placement choice: first free berth nearest the spire projection, ties toward the long edge. Hero bonus only on explicit Hero title.
2026-12-15 · XR 01:104 03:142 08:189 09:292. One dedicated appeal among existing requests, 11+ renown, 5+ success. Starting spire on first eligible roster plus two earned lifetime including losses. Defence purchases still pay. Ramilies and Fortress-monastery held on roster only pending legal deployments. No free repair income.
2026-12-15 · XR 06:27. Planetary Assault now adds unspent fleet points up to one third to defence funds (not Iyanden). Subtract any fleet funds used before offering Webway reserves. Service roster losses persist on settlement; reserve additions are battle only, not free permanent roster ships.
2026-12-15 · XR 01:104, 03:144, 15:330–337. Surviving campaign bases generate hidden-base repair income. First withdrawal uses the first unused fortress's 4+ early return that turn, never a spire. Recalling and withdrawing the same hull does not refresh the roll. No fortress deployment implied.
2026-12-15 · My AI preference: when affordable include a high-orbit spire first for an eligible Eldar defender. No fleet price or training changes.
2026-12-15 · XR 01:104 and 03:142. Station register in Sector, dedicated Forge/Hive exchange requires renown 11 and confirmation, fortress retained (one fielded per chapter, deployment pending). My guard: no last system trade to avoid a war with no legal front.
2026-12-15 · Eldar raider base hunt: ring-fence 200 or 275 fleet points to ensure one spire in Primary. My AI choice: attempt relocation to another system after surviving a failed siege. Destroyed or Webway-lost bases drop out. Exterminatus no longer counts unreachable portal reserves after last spire destroyed.
2026-12-15 · Optional Planetary Assault → Sector → Fort 2000. 875 within the fleet, not bonus points. Regular 1000 unchanged. XR01:76–104,03:118–144,18:7–34. Quadrant hits, rotation, bays, batteries and repairs integrated. Advanced split orders, docking, catastrophe and campaign verification pending.
2026-12-15: Corrected Ramilies armour to 6+ (01:72). Static piers +4 dice, two unbraced turns to reload, no rotation. Station destruction uses XR18 rather than ship hulk table. Split-order, massing and multi-ordnance edge cases still under review.
15 December · Sector presets offer Navy or Marine defence and an editable matched Chaos attacker, 2,000 each. Turning off Fort restores the earlier pair in this muster. XR01/03: one teleport per uncrippled quadrant, docked ships may still fire.
15 Dec XR09:61,135,145,328. Dragon Prince and High Admiral retain rank indices and may purchase Hero for 50, improving the kinship reserve ratio from 3:1 to 2:1 including Webway.
15 December · XR09:195,230,336,346. Void Dragon 320, one native hull, High Admiral or Corsair Hero. No Wraithship dependency, not a reserve pick.
15 Dec XR09:185 Hellebore S1 Darkstar fighters only, filter both deck and requested flight. XR01:80 Ramilies has a local command reroll.

2026-12-15 · XR01:80,90 and XR03:122,132. Fortresses previously only rolled a fixed reload. Group living sectors for one command test each. React to incoming fire in standard; choose brace during alternate orders. Shared Basilica receives lock, reload and brace. Mixed battery rolls: my implementation allocates rerolls up to the locked portion's column dice. Check against worked examples before treating this last detail as official.
2026-12-15 · Pending damage applies to fortress sectors too. Project each sector independently; resolve once at End, not when hit.
2026-12-15 · XR01:104,03:144,15:118–120. Rival search for defending player's first available fort at 21+ rival renown in Planet Assault Fort 2000, once per war battle. My AI policy: always try when eligible. If found, fight for station instead of system. Surviving owner may risk relocation via Stations, 1 lost, 2–6 hidden. Other sizes and Exterminatus not covered. War here has two regular powers; no third regular controller.
2026-12-15 · XR01:80 and XR03:122 override normal flagship restrictions: defending commander may move aboard at station deployment. Ramilies reroll then serves fleet. Extra paid station rolls pending.
2026-12-15 · XR01:80,03:122. Sector → Fort 2000, selected defender: cycle 0–3 extra rerolls, 25 points each. Add to fort value. Local unless commander aboard.
2026-12-15 · Campaign: station loss now processed before repair income, rather than after repairs in same report. XR15:330–337.
2026-12-15 · XR01:92 and XR03:134. Only Space Hulk boards either fortress. Use boarded quadrant turrets and contact for damage. Outgoing quadrant participation still to check.
2026-12-15 · XR01:92,03:134. Commit unspent fort quadrants to boarding. Other sectors retain fire. Boarding criticals and final destruction use the station tables.
2026-12-15 · Station raid critical and teleport defence use the approached quadrant (XR01:86, XR18:7–23).
2026-12-15 · XR11:177,181. Ork faction AI chooses the optional pirate base in eligible base hunts, spends 610 fleet points outside the register. Moving gravity well, low-orbit pass, kill ends the siege. Never apply planet destruction to a system for this target.
2026-12-15 · XR15:256–267. Correct 51+ Ork title to Warlord, retain Mega Boss authority, save career choice when made.

15 Dec 2026 · #22 · XR04:66–74 and XR00:168–174. Banisher lists now allow up to three Elite Daemonhunters (30 each, Ld9, one local reroll), not a substitute for a Master. Corresponding fourth cruiser needs an actual matching officer. Hidden Convoy stays held: secondary command cannot fill the fleet command requirement.
15 Dec · #30 fortress lock-on: allocate retries to the affected lance count and battery group only, after reductions. Basilica still inherits all active orders. Retained existing locked-FP-first conversion for mixed battery dice: allocation tie-break not explicitly documented in XR.
15 Dec · Expedition XR05:269 Veteran Bond-Captain for 50 points per two Men O’ War, Leadership 8 and one reroll local or shared with convoy escorts, counted once on loss. No ruling inferred for fleets without a Man O’ War.
15 Dec · XR08:220 Dracon +1 Ld available to escort squadrons as well as capitals. One 25-point purchase per escort squadron, three fleet-wide, not on the Dread Archon. Optional succession not enabled.
15 Dec · XR08 59,129–163. Seven Kabal fits added beside existing presets: Torture Flayed Skull and Bloodied Claw, Succubus Dark Mirror and Bladed Lotus, Corsair phantom, torpedoes and battery. Each phantom result of 5+ gives a second separate save. Existing presets retained.
15 Dec · XR08 p7, list line 221. Four Mortalis patterns. Count Succubus in the list's Cruisers heading for the 1 per 3 ratio. Keep three escorts per capital. At minimum 1250, not a flagship waiver in Chance Encounter. Iron Thorn pays 60 for mines or Voidravens.
15 Dec · XR08:135 Fiend Ascendant can buy Voidraven torpedo bombers +40, exclusive with mines.
15 Dec · Alien Intervention: include 220-point Gestating ally option (XR13:307–309 Scylla and four drones), validated as its own fleet, never with a Tyranid defender.
15 Dec · XR10:181 Alien Intervention: Harvest may muster a free Obelisk on a Shroud with two Dirges. No Monolith waiver.
15 Dec · XR14:651 Alien Intervention formation spacing: lay defender units out as groups, 10 cm clear between bases of different groups; chosen rows avoid the hulk and planet. Fallback for crowded custom deployments still unverified.
15 Dec · Alien Intervention: keep attackers in 20 cm short-edge bands using staggered positions; tighter grouping of defending squadrons. Dense stress formations now pass.

15 Dec · XR Xenos p9, Kabal: restore Burning Scale 150-point standard bay (missing from the picker), optional +20 Voidravens OR +20 mine exchange. Keep existing 170-point Voidraven presets and their straight mine trade for compatibility.
15 Dec · XR08:189–191,09:292–294 and 15:118–120: rival searches now include owned spires during defensive Assault and Exterminatus. A revealed base is at stake instead of a system; reserve deployment only within defence funds. Surviving stations may risk Webway relocation. Forts retain the Fort 2000 assault path.
15 Dec · XR01:168. Bakka Veteran Captain +1 leadership (max 10), 30 points, optional one local reroll at 45 total. Up to three, single charge per escort squadron. No other fleet gains these seats.
15 Dec · XR01:16,172. Add Vae Victis to Bakka, 330 points, unique, 12 hits, ponderous. Side batteries and lances, six prow torpedoes, no dorsal battery.
15 Dec · XR01:108–116 and owner rulings: single-battle Bakka at 1500+ limit may select Lord Admiral Rath and unique Dominus Astra. 150 points with two rerolls; 25 per extra up to three, +1 defending boarding, free Ship and Weapon refits. No replacement of campaign career ranks.
15 Dec · XR01:177 and owner rulings 636–641. Bakka Navy capitals may purchase Fleet Defence Turrets for 5. Suppress massed contribution when crippled, including self.
15 Dec · XR12:112–120, regular Tau command: O’Mesme 110 Ld9 two rerolls, Improved Logic and Superior Pilots. Custodian on his berth may take the unique 70-point upgrade for both craft types.
15 Dec · Combined Superior Pilots applies only when all contributors have the skill, set at launch. O’Mesme uses the Xenos skill, not Imperial Excellent Pilots.

15 Dec · Hidden Convoy (XR14:430–465). Replace automatic terrain nudges with three 30cm spaced columns, manual or automatic placement, balanced stacks before defender edge roll; choose ship and salvo bearing at activation. The three lanes are my layout aid, not a printed restriction. Long-edge entry remains unresolved. Turn selector moved below roles on shallow screens to clear Multi.
15 Dec · XR04:68,73 and XR14:430. Replace three-hull Hidden Convoy cap for both Banisher pools with a 30-pt Brother-Captain in the first Strike contact on 4–5 sixes. Total 195; one local reroll, no change to the dice. Normal fleet command requirements outside this mission unchanged.
15 Dec · Hidden Convoy defence, XR10:181–185. Add 275-pt Harvest preset with free Obelisk on Shroud and two Jackals. No change to Shroud cap on attack.
15 Dec • XR12:114,138. Named O’Mesme previously had only the two included rerolls. Both Tau divisions can also buy a third for 25 or fourth for 50 total extra. Original rank index retained.
15 Dec 2026 • Creator: The Magician now excludes scenarios where the winner outnumbers the enemy on material. Compare starting fleet points, including command and reserves, not survivors or final VP. Equal points eligible. Restore ordinary solo points check instead of awarding for assault objectives. Keep existing credit.
15 Dec · XR09:147,282,334,344–345 and XR08:181. Craftworld Farseer 15 per ship, max three, local reroll not fleet. Both Eldar lists require a commander above 750, not at 750. Defending fleet commanders may move to their Haven or Tormentor at setup.
15 Dec · XR09:198–199,232–244. Ghost Dragon/Wraith may carry a Farseer, not launch bays. Reject either conflicting purchase order and keep keel batteries at runtime.
15 Dec · XR09:133–139,335 using the game’s MMS Corsairs. Gryphon Knights, max three at 25 per ship or escort squadron, may attempt orders despite fleet command failure. Not also the alternate +1 leadership. Same unit cannot retry a failed order.
15 Dec · XR04:84. Both Banisher lists use rating 3 unless non-Grey Knights ships outnumber Grey Knights (then 2), not a constant based on the leader. XR13:286 Vanguard only gets rating 3 with Pheromone Rage, including Iyanden.
15 Dec · XR15:75. Existing campaign initiative contest and appeal reroll now give +1 on each die to the smaller regular empire, not raider encounters. No change to player-picked scenario roles or muster caps here.
15 Dec 2026 • XR15:75. At regular campaign muster the larger empire sets aside 10 points per extra system. Show both limits before committing and preserve rosters when over. No deduction for separate non-territorial raiders or concluded wars.
15 Dec · XR14:443,463. Hidden Convoy previously deployed all ships. Defender may hold whole units totalling at most half the ship count. Keep the lead transport squadron as entry marker. Reserves count as live cargo, enter once on turn two at the same short-edge approach. Existing compact setback pending table ruling. AI keeps all now.
15 Dec · XR13:274. Hive Fleet previously lacked Pheromone Rage. Optional +10 separately from Hive Mind, rating 2 → 3 in campaign contest and Iyanden; include in starting material. Does not switch manually selected roles.
15 Dec · Chance Encounter defending Expedition: use XR05:249,267,273 Grand Galleon equivalent instead of recommissioned cruiser. Carrier, two Murders, three Dauntless, three Caravels and Ld9 cost 1000. Attacker no-Man-O’-War command still unresolved.
15 Dec · XR15:110–112. Briefing uses the attacker’s frontier, not always the player’s. Opponent prefers adjacent player systems, then first neutral (my choice). Uninhabited systems reduce defender by 100; stack with territory and Navy appeal, including generated rival. No change to elimination victory. Post-briefing role reversals need separate validation.
15 Dec · Chaos appeal initiative for regular rival now resolves before committing supply caps. Revisit the briefing with the new attacker; second muster does not roll again. Raider missions retain their assigned roles. Ork double invasion bills supply as attacker.
15 Dec · Ork close passes: resync the approach centre after alternate movement and undo, and before low-orbit steps and climbs. No invented rule for a base leaving while attackers are in low orbit.
15 Dec 14:54 · Creator: instead of always firing every eligible system, Settings → Homebrew → Volley switches fast fire (unchanged default) to select systems. Local direct fire at ships and ordnance; deselections held before priority, including wreck fallback. Cancel commits nothing. Fleet Duel simultaneous orders unchanged.
15 Dec · Expedition support picker previously clipped at 14. Added second page for both longer Chaos lists. No roster changes.
15 Dec · XR04:72, XR01:150,161. Banisher adds Emperor, Retribution, Apocalypse and Oberon at Navy cost under the Inquisitor Lord. Use the Grey Knights Banisher branch for Grand Master and battle barge. Named ships excluded.
15 Dec XR04:80 · Opposing a Banisher fleet: nominate one capital (Chaos D3) before battle. Optional nomination; AI selects highest HP. Automatic extra end teleport into nearest unshielded enemy within 30 cm. Ignore attacking bonuses other than Tzeentch, add 1, apply defence. Normal teleports separate.
2026-12-15 · #385 creator: formerly previews only. Settings → Homebrew offers opt-in solo Hard AI Assist. AI Step resolves a single formation move including orders, or a shooting action, leaving phase control to player. Eligibility locked at muster even without a tap. Assisted sector runs cannot earn campaign victory awards. Multiplayer unchanged.
2026-12-15 · Volley control is not a house rule. Move Volley and AI Assist to Settings → Gameplay; leave turn variants under Homebrew.
2026-12-15 · In-battle gear: solo volley, AI speed, ship stats and music without leaving the table. Turn mode and assist remain pre-match only.
2026-12-15 · Fleet Duel local-room host browser. Explicit host and guest acceptance; Quick Play stays Standard. Duel homebrew uses seeded group activation for each order phase, group-by-group locks, shared resolution and deferred damage. Mode and partial locks resume from both books. Only Fleet Battle is available online, so scenario sort ties by opening time. No solo settings or AI assist enter Duel.
2026-12-15 · XR01:178 Bakka may take Mechanicus Gothic, Lunar, Tyrant or Dictator in place of battlecruisers, not as reserves or qualifying cruisers.
2026-12-15 · Keep the forge substitution specific to Bakka command; do not export the option through the Navy pool.
2026-12-15 · XR02:25–49 Bakka Mechanicus hulls use Mechanicus gift and refit eligibility.
2026-12-15 · XR01:191 Cadia toggle on active Bastion tab. Lower of two rolls for crew, 0–5 veterans on squadrons at 15 or 30 with local reroll. Post-roll assignment remains to check.
15 Dec · Cadia may move paid veterans after command and leadership rolls. Carry their points and reroll with them.
15 Dec · Cadia uses its registered variant across campaign sessions. Do not silently downgrade a Cadia roster to Bastion in Duel imports.
2026-12-15 · XR01:53,54,163,188 added Navy Defiant and Endurance to Bastion and Armageddon, two combined per 500 or part.

2026-12-15 · XR01:22–24,33,162,187. Armageddon battlecruiser joins Armageddon and Bastion. Bastion adds Exorcist, Vengeance and Avenger to its existing shared battlecruiser / grand cruiser allowance. Grand cruisers count for neither the battleship prerequisite nor cruiser quota. Torpedo refit trades away ablative prow. No new scenario approvals.
15 Dec · XR01:157–164, XR03:150. Armageddon secondment now includes up to four Strike Cruisers and one Battle Barge without Chapter tactics, flexibility or Navy upgrades. Master of Fleet option aboard the Barge distinct from Solar Admiral. Admiral requires Navy capital, cannot ride a seconded hull.
15 Dec · XR04:88 forbids either Banisher list providing support to Expedition. Removed those two choices and reject stale support. Scenario-specific third forces distinct. Chance Encounter defaults to Navy cruisers and an Admiral for Armageddon; no unsupported Master aboard Blackstone.
15 Dec · XR04:19,66,78 and XR03:47. Grand Master brings Paladins, Interceptors +5 and Purifiers +15 offered on eligible Banisher capitals; one guard, double teleport range, Paladins keep two of three and Purifiers one of two at +2 instead of the attack bonus.
15 Dec · XR04:72 also admits non-unique Victory (XR01:15) aboard Inquisitor Lord Banisher rosters. Same 1000 minimum and mandatory flagship. Unique Bakka names not added.
15 Dec XR04:66. Banisher Inquisitor Lord on a lone flagship with tubes may select VX for 50 points, one vortex salvo. Moving command invalidates that choice.
15 Dec XR04:78. Retinues on Inquisitorial cruisers and single vessels carrying an Inquisitor, Black Ship already includes one. Mixed escorts lose one leadership when the last Grey Knight dies.
15 Dec XR04:17–19,106,108. Malleus and Xenos attached Lords can replace the 15-point guard with Paladins or Deathwatch Terminators for 30. Downgrading clears this selection. No stacking.
15 Dec XR04:108. Malleus host list offers Grey Knights Strike Cruisers, one per started 500 points up to three, and one Battle Barge from 1000, counting host quotas. No host upgrade purchases on these ships.
15 Dec XR04:94 · attached Lords from all three Ordos may buy the 50-point vortex choice on their individual tube-equipped host without losing its ordinary upgrade options. No stacking with nova substitution.
15 Dec XR04:98. Inquisitor-led fleets may assign up to three Elite Captains at 30 or 45 with local reroll. +1 Ld capped at 9, no penalty to an already higher score.
2026-12-15 · XR04:94. An Inquisitor-led joined fleet can assign two additional Inquisitors to individual capitals using Officers and buy each 0–2 fleet re-rolls. One Lord total. Keep their VP and re-rolls with their hull, separate from Elite Captain local pools. Malleus presence opens its ship selection.
15 Dec · XR04:72,100,128. Black Ship is convoy capacity, not a Banisher Navy battleship selection. Joined fleet gets Inquisitorial Cruisers per three native cruisers, max three, charging Navy/Mechanicus battlecruiser quota too.
15 Dec XR04:46 Inquisitorial Cruiser free independent prow S6 and dorsal bombardment FP6 refits and fitted replay aliases.
15 Dec · XR04:104–108. GUARD on additional Inquisitors follows the embarked Ordo, with Terminators and Paladins limited to Lords and Purifiers shared with the flagship limit.
15 Dec · XR04:94 gives the option, not obligation, of replacing native command. Capital Officers allow taking the detachment directly alongside a native commander. No Elite Captains for this branch.
15 Dec XR15:330–337 read Penal and Civilised repair yields by current grade instead of fixed sector index. Existing downgrade paths already bypassed both index branches. No observed incorrect player payout.
15 Dec · XR04:102. Joined Navy/Mechanicus carriers with a non-flagship Inquisitor may convert their bays to gun-cutters. No second conversion on already fitted cutters.
15 Dec · XR04:92,102. Apply Inquisition capital upgrades to embarked Inquisitor and Elite Captain torpedo hosts, not ordinary ships or escort squadrons.
15 Dec · XR04:86,114 and XR14:198–203. Solo campaign extra Secret Ploys for a Banisher Lord or each distinct attached Ordo, with separate outcomes. Decoy uses a conventional transport at zero VP. No duel or scenario release change.
15 Dec · Campaign decoy: opponents score a Lunar profile when choosing gunfire until either side fires at or from the decoy. Combat and ship losses use the underlying zero-point transport. Lunar is my disguise choice.
15 Dec XR04:47 Grey Knights Strike Cruiser-only patrol and Alien Intervention wing arrival failures offer one retry. Mixed groups and fixed entries do not receive the retry.
15 Dec · Grey Knights arrival retry also applies to dock reserves and contact groups, with the friendly contact bonus included before offering a retry.
15 Dec · XR04:29,40,47. Grey Knights Battle Barge and Strike Cruiser gain +1D6 on All Ahead Full. Boarding group benefits from Knights of Titan even when another ship is first, also for opposing Khorne troop bonus.
15 Dec · XR04:29. Knights of Titan suppress mark effects at base contact; Nurgle's bonus returns on separation only for surviving ships. Removing its final point creates a permanent drifting hulk, not a catastrophe. Check at completed move legs, undo, boarding, shooting gifts and turn start.
15 Dec · XR04:27,82,110 · joined Malleus Inquisitors can take one non-Undivided Mark for 15 points. No Grey Knights including guards, no Banisher exception.
15 Dec · XR09:105,205 · Shadowhunter FP3 or phantom lance S1. Craftworld double hit only on six, unlike XR08:59 Dark Eldar 5+. Both Shadowhunter fits hit ordnance on 4+.
15 Dec · XR04:9 · a retinue cancels an opposing Tzeentch reroll before either side can use it in raids and Blessing teleports.
15 Dec · XR14:309 Chance Encounter patrols enforce the single senior cruiser when the fleet has a senior class. No new regular cruiser equivalences.
15 Dec · XR09:95,196–197 Dragonships with keel bays may pay 10 for Vampires; intact keel tubes may instead take boarding torpedoes for 10. No Ghostship or Wraithship extension. Void Dragon includes its own boats.
15 Dec · XR09:149,345. 50-point Seer Council for High Admiral's lone flagship, no Hero. Once after enemy hits threaten hull, automatic brace, reroll successful critical checks on triggering packet. AI threshold my pick: two exposed hits or lethal.
15 Dec · Seer Council travels with High Admiral, carrying 50 points and preserving whether Foresight was spent.
15 Dec · MMS 09:194,230,346. Craftworld Wyrm 470 per Dragonship or Void Dragon, two S4 tubes, boarding +10 or replace both with S2 pulsar for free.
15 Dec · MMS09:215,348 Alaitoc Sword of Eldanesh 80; unique and must fly solo. Not a normal mixed escort.
15 Dec · MMS09:214 Shadow Point 550 in Craftworld fleets over 1,000, counts as Dragonship. Local reroll refreshes by numbered turn, lost on smashed infinity circuit.
15 Dec · Chance Craftworld invasion now uses Shadow Point and three Wraithships (my pick) to clear 1000.
2026-12-15 · XR09 MMS 211–213,252,346. Three named Dragonships; fixed Aspects, Elite on Serpent and Flame. Implementation interpretation: named rerolls local to ship; Flame in generic Craftworld represents Iyanden, can substitute for eligible Void Dragon or occupy Dragonship quota. No campaign or scenario approval implied.
2026-12-15 · XR09:153,195,211–214,346,348. Aspect Warriors expanded from regular Dragons/Wraiths to Wyrm, Void Dragon and Shadow Point. Named Ld10 stays with the crew, not transferable to another vessel by a 9 Admiral. Cruiser reserves use class, not the large base of Shadow Point/Bahzhakhain.
15 Dec · MMS XR09:169,176,185,188. Hellebore can replace fighter with S2 for free instead of mines, Hemlock cannot initiate boarding and grants enemy +1. Void Stalker requires the +10 Vampire purchase, Eclipse has fighter/bomber complement only.
15 Dec · XR10:175, XR00:99 and XR14:647. Alien Intervention's separate wing is still an ally of convenience. Both Necron lists barred from sending and receiving it. No main faction ban, no invented substitute points. Earlier Harvest wing withdrawn.
15 Dec · XR10:192,200. Nightmare Field upgrade for a Dynasty Lord costs 25 on Cairn or Reaper, not Cairn only. No change to the free Sepulchre field.
15 Dec · XR00 Fleet Commanders overrides earlier named exception. Fixed Ld10 is crew only. Admiral 9 commands at 9, crew resumes 10 when transferred. Applies to the four Eldar named capitals.
2026-12-15 · Chance Encounter: bare hull threshold → invading flagship uses one fitted ship including embarked command package (XR00:166, XR14:307), never entire squadron. Stock presets retained. No new scenario.
2026-12-15 · XR13 Hive Fleet: Charybdis may take Alpha synapse node +40 Ld9. XR04:88 & XR13 fleet composition: remove illegal Tyranid and Banisher wings in both directions; keep main fleets selectable.
15 Dec · XR13:23,279,307. Add Scylla personal Hive Mind packages, one for 15 or two for 30. Failed synaptic control offers one reroll from the testing node before fleet supply. Auto-rest spends available retries automatically (Savi choice).
15 Dec · XR07:228 Chaos command compares eligible capital ships by individual fitted price before assigning command, not naked hull price. The commander's own package does not promote a cheaper hull. This is my interpretation of most expensive.
15 Dec · XR13:295–301. Vanguard ordinary leadership now recalculates from survivors at each check rather than waiting for movement. Brace uses at least seven.
15 Dec · XR13:244–258. Kraken, Escort Drone, Vanguard Drone prow choices by type across mixed squadrons. Slow gestation halves Escort Drone ducts on reload. Duct Kraken no longer erroneously provide Living Barrier.
15 Dec · Campaign briefing now offers XR15 Incoming Orders as an optional alternative to manual selection. Apply 21 renown choice, both-high roll, six raid and six battle entries, selected raider converts battle into major raid for renown. Savi pick: sole eligible computer chooses battle in regular war, raid when raiding. Existing scenario-specific limits retained; review before launching.
15 Dec · XR14:740. Escalation Necron defaults and campaign reinforcements use five legal divisions. My picks: two Scythes, a Shroud, two pairs of Jackals; leaner alternative Scythe plus four pairs of Dirges for rival deductions.
Dynasty costs 25 more in command. Replace one Jackal with a Dirge to fit 1000; Harvest remains at 995.
15 Dec · XR13:69–77,220–236. Carnivore has 3 prows × 6 distinct thorax pairs, Guardian 3 thoraxes × 3 flank sets; retain legacy gland shortcuts. Both contact systems roll once each at first contact instead of claws suppressing tendrils. Resolve claws before raids (my sequencing choice).
15 Dec · XR13:238,279–284,307. Scylla initially carries the node. Hive Fleet only: remove for −5 per hull, no synapse, two biomorphs instead of three, no personal re-rolls or drone quota; squadron allowed. Gestating retains its mandatory Ld8 node. XR18:128–129: contact systems respect wounds to their own location.
15 Dec · XR07:82 Hecate corrected from 3 shields to 2 for Crusade and Renegades. Turrets stay 3, points 230.
15 Dec · XR02:80,82,110,119,121,123. Added Mechanicus Emperor 390 and Oberon 380 with six turrets, sensors, TB upgrades 80/40; Falchion 35; improved escort defences +5 per hull. Split port/starboard launch capacity for these patterns and Navy equivalents.
15 Dec · XR02:79,115 Ark Mechanicus 405 unique at 1000+ points. Archmagos aboard, both named gifts included, no extra gift or second dorsal increment.
15 Dec · XR02:115. Explorator capitals may take up to three secondary Magi, Ld8 and 25 each, separate from Archmagos.
15 Dec · XR03:70,158 Ultima 450 unique chapter flagship, Master aboard at fleet minimum 1000. Three S8 bombardments and S2 prow bays.
15 Dec · XR03:70–71. Crusade Ultima and regular Battle Barge swap boarding ordnance for short-burn +5 or barrage +10, retain standard.
15 Dec · XR03:78 Crusade Vanguard replaces boarding with short-burn free or barrage +5.
15 Dec · XR03:55–64 six separate venerable Crusade barges, one Chapter flagship, Marine rules, ponderous. Half points crippled and 125% destroyed rounded down. Emperor assault boats not Thunderhawks. XR03:78 Vanguard and Relictor extra thrust die.
15 Dec · XR07:120,180–186. Wage of Sin 420 in 13th Crusade, Warmaster aboard, innate Slaanesh and Chaos Marines. Planet Killer co-command and Abaddon exceptions still pending.
2026-12-15 · XR07:119,170–178 · Scion of Prospero joins 13th Crusade at 450. Warmaster flagship in available list; Tzeentch included, exclude Nurgle. One personal retry, failed personal and embarked command retries cost a hit. End-movement vortex affects both sides within 15cm once per movement phase. Nine bays split across three locations, +90 TB. No Planet Killer pairing or Abaddon exception yet.
2026-12-15 · XR07:121,188–198 · Terminus Est 420, 13 hits inclusive of Mark. Warmaster in available 13th Crusade. Seven launch points, +70 TB, Death Guard and Terminators. No 15cm bonus shift. Attack runs test miasma as blast. My choice for path selection: touch narrows distance to a millimetre; AI uses 15% and 45% of course per working hive.
2026-12-15 · supersedes distance picker: tap trail to project to nearest point, or midpoint / skip. AI fractions unchanged.
2026-12-15 · XR07:122,126 and 200–210. Slaverer (400): line 126 explicitly confirms older name Conqueror in Defiant Rage. Failed 3D6 on crippling enemy gunfire: +5 speed, automatic ram checks, quarter strength until firing unit destroyed. Included crew, Mark, thrust and boarding reroll. Keep general fitted Chaos command priority.
2026-12-15 · XR12:59 Tau free Courier replaces conventional transports in the same transport allocations as Eldar. 20cm, 45°, front and side FP1 railguns, no tracking. Not a purchasable escort.
2026-12-15 · XR12:27–31,94–99,151; core 101–105. Dhow squadrons of 2–6 consume Kor’vattra hooks one per ship in lieu of Orcas. +1 starting leadership capped 10, no commander, Tau refits, commander retries, boarding or teleport. Half defending troops rounded up. Excluded from Custodian qualifying spend.
2026-12-15 · Chance Encounter 13th Crusade invasion: supply all three prerequisite cruisers for Terminus Est. No substitution or exception to XR14:307.
2026-12-15 · XR12:66 Security Orbital in Tau planetary defences for 50 points. Four hits, one shield, four turrets, rail and ion systems all round.
2026-12-15 · XR18:161 extend once-per-own-turn orbital fall to Security Orbitals and human Spaceport defence. Use actual planet, no fictitious centre.
2026-12-15 · XR06:92–99 · Dormant Blackstone 400 as planetary defence, any race. Standard crew, deployments, high-orbit damage and conventional batteries/bays. No mobile or awakened powers.
2026-12-15 · Hidden Convoy has a transport capacity requirement, so apply the same faction transports as tournament Convoy (XR08:173, 09:274, 10:143, 12:59). No changes to deployment dimensions, scores or invalid dice.
2026-12-15 · XR05:232–235. Cutter squadron upgrade is 30 total, not per hull. Generic S2 swap free. Named cutter restrictions checked at muster. Pthuxutl anti-ordnance shot before normal turrets on 6, not an extra turret for suppression. Fra’al closing column and no distance penalty. Nekulli two shields. Further generic cutter refit check open.
2026-12-15 · XR13:184,262 Infested Station for Tyranid planetary defence 150; ordinary station, no instinctive orders, double troops, higher boarding die, raids +1/-1.
15 Dec · XR12:100,151 Nicassar Rig 20 points, 4 dedicated Dhows required (other hooks still shared), stationary in deployment zone, no offensive systems. XR12:65 Tau Orbital City 150 in planetary defence pool; optional 20 Tiger Shark swap and one dedicated system squadron. XR06:7,13 cap dormant fortresses at three; system ships get 3D6 extra thrust.
15 Dec · XR12:98 Caravan 200 moves precisely 10cm omnidirectionally with unchanged facing, no thrust/retros/heading orders, distributed systems replace criticals and catastrophic rolls.
15 Dec · XR12:106,124–134,152 Warspheres: up to two, own unit, 6–16 hits scale price and FP, optional improvements at 10+, Rok thrust and distributed damage, double troops cap 20, assault only by landing (+3).
15 Dec · XR12:82–90,150 Tau may hire Demiurg; no more Strongholds than Bastions. Automated hulls, marker collection, linked Bastion launch systems, conditional destruction VP, forced withdrawal tests. Independent War Host roster and other fleets’ reserve substitution still pending.
15 Dec · XR06:41–43,83–85 and XR14:1101–1115. Tournament convoy may spend spare defender points replacing free cargo with heavy transports (one per six holds), or pairs of half-capacity vessels. Preserve per-vessel tournament scoring and separate rounded cargo counter for Hidden.
15 Dec · XR05:232 and XR17:73–109. Generic cutters choose one ≤10 point Xenos refit per squadron, may combine with free S2 torpedoes. Notable configurations remain exclusive.
15 Dec · XR06:81 support Escort Carrier pays 60, uses one required slot, gives no delivered capacity, takes extra −1 on reload. Tournament escaped transports do not pay destruction VP to attackers.
15 Dec · XR06:82 Q-Ship in tournament convoy, starts with conventional miniature. Opens on two hits, firing, choosing both turrets or shooting-phase reveal. Arbitrary timing outside those events and replay concealment still open.
15 Dec · XR06:75 Fire Ships in planetary defences. Optional detonation at end of move if unbraced, destruction on a six triggers it too. 3D6cm, D3 fires each, friend or foe. Earlier mid-path timing still outstanding.
15 Dec · creator asked to audit predeployment support buying. XR06:21–27,53–54, XR14:604,679,703,1195. Added standard stations/docks to eligible defence pools. Surprise Attack previously laser only after placement, now shopping before alert placement; standard planet pool for ordinary asymmetric missions with a rolled planet. Restricted and fixed scenarios separate.
15 Dec · XR13:163,190–196,278–281. Proteus only at 2000+ with 12 drone allowance required; no Chance exemption. 60cm synapse and 12 launch glands. Staged profile, not proof of a reachable legal 2000-point roster.
2026-12-15 · XR06 support follow-up: roll for unassigned planetary control before muster, give separate planet bonuses and a shared unused third after convoy costs. Use campaign planet type table where applicable. Do not add ordinary grants to fixed packages. No change to mission approval or publication.
2026-12-15 · Pelucidar: up to four fields, 40 points each instead of four-or-none. Planet Strike excludes low orbit; field placement follows XR06 outside gravity wells. 
2026-12-15 · XR12:82 Demiurg hired reserves in Navy, Chaos and Eldar pools. Failed mercenary exits steer for nearest edge next high-orbit move. XR05:230–231,291–313 Wolf-Pack initial list and allies; my pick 990 pt muster with Murder captain. Chance uses Expedition Grand Galleon equivalence and XR14 invasion fortress substitution. Extra pirate captains, upgrade and campaign exceptions not complete.
2026-12-15 · XR06 & XR14:430,538 · offer paid cargo replacements within unused patrol funds (six holds in the current Hidden setup; ten for Navigate). XR05 A Problem with Authority: native Wolf-Pack rerolls lose one Ld.
2026-12-15 · XR05 pirate captain command retries: one per turn even if extra rerolls were purchased; 50/75/100 for 1/2/3.
2026-12-15 · XR05:35 Business as Usual on player Wolf-Pack sloops and caravels, excluding mission transport roles. Automated opponent subplot symmetry remains open.
2026-12-15 · XR06:119 Removed mine VP go to the side opposite the actual purchaser. Campaign garrison posts cannot be duplicated on a second planet.
2026-12-15 · Per-world affordability is not a fleet limit. Repeated defence purchases still share campaign posts, minefield, fire ship and Blackstone caps.
2026-12-15 · XR14:848 Pelucidar defender can pick from Gothic cruisers, battlecruisers, battleships, and up to four minefields inside 1500. Review allows undo. AI retains seven cruisers and four fields.
2026-12-15 · XR05:295–299 additional pirate captains as officer upgrades; one per started 500, max three, native capitals ranked by base price. Each has separate once-per-turn rerolls. Fitted-value ranking still to check.
2026-12-15 · XR14:430 Hidden Convoy capacity chosen before lists. My menu range 2–10; watch defaults to 6. One full pair yields 100 points and one extra die. Victory threshold unchanged. No change to clearance decision.
2026-12-15 · XR05:307 Wolf-Pack xenos escorts: one faction per squadron, one Fortune, maximum one per capital; no towed Tau or Craftworld. Allied command restrictions apply.
2026-12-15 · XR05 pirate capital refitted torpedoes; unexempted pirate escort groups deploy with freight, not as scoring holds. Apply faction transport profiles to Navigate and Craftworld Assault too.
2026-12-15 · Creator adopted Claude priority order: current rules with concurrent tuning, fresh data after priority 1. XR07:260 Planet Killer counts as battleship; 505, unique, 1000+, normal shot not Macharia charge.
2026-12-15 · XR14:486–494 Gauntlet variant. Navy minimum three holds, Ork escorts enter from long edges on turn one. My preset sizes Navy pairs and Ork trios, menu 3–10. Separate trophy; no fan records activated.
2026-12-15 · XR07 Exterminatus: chosen Planet Killer retains prow and wins by hitting the planet edge in low orbit at 60cm rather than rolling 4+. Cripple or disable it and Chaos loses. XR14 Macharia uses last shot on overcharge too.
2026-12-15 · Gauntlet puts colliding Ork squadrons farther along the chosen long edge rather than inland.
2026-12-15 · Fleet, Raiders and Blockade deploy from the same centimetre records as atlas previews. Preserved old score/turn rules. No unapproved fan content enabled.
2026-12-15 · XR07 p24 optional Chaos standby target in Surprise Attack instead of planet. Raiders with defending Planet Killer: cripple or destroy it instead of normal VP. No automatic fan scenario approval.
XR14 p89 · 15 Dec 2026: Chance Encounter offers the exact Cadia roster as a separate local setup, preserving normal ratio validation and saved custom fleets.
2026-12-15 · XR14:311,1103 Chance uses Outer Reaches or Deep Space instead of every battlezone; tournament Convoy always Outer Reaches.
2026-12-15 · XR14:313 flagship centre 10cm from own long edge, not scaled diagram offset.
16 Dec 2026 · H4 XR14:305,647,1051,1125: formerly fixed 1000. Bench variable limits now reserve one 30-point platform per started 200, station 150, allied quarter and Chance +250. Standard menu budgets unchanged.

16 Dec 2026 · J1/J2. Replace unchecked local player ship cycling for Pelucidar and fixed-size choices at the Gauntlet with list-based detachments; refuse deployment until normal buildWhy and XR14:848/488 both pass. Keep battle AI presets, costs and objectives unchanged. Pelucidar excludes Bakka because it requires light cruisers for cruisers. No release.
16 Dec · XR08:187 and 09:290. Ordinary planetary defence shops now use the retained terrain zone for both Spires, not only the assault-zone field. Allowed from Primary Biosphere outward. Epoch 26. No decision on campaign appeals.

16 Dec 2026 · Creator removes “Beat the machine in X” from trophies because one per scenario consumes the trophy budget. Old: 31 published-in-config scenario slots in build (30 in v1348). New: 46 configured trophies, including both 30-different-scenario trophies. Individual wins are local medals/records only. Never submit ai_ names, including old retries. Leave saved indices and graphics atlas coordinates intact. This supersedes one-trophy-per-new-scenario. The Magician compares starting fleet points, not ship count; equal or less qualifies. No release implied.

16 December · Graduate of the Academy has its own cap, book and gold tassel in the trophy cabinet and on the configured trophy. Same unlock key, 30 distinct solo scenarios on any difficulty. Public v1348 predates the rename.
16 Dec · Explicit creator clarification: count different scenario IDs, never the total number of wins. Graduate: 30 different scenarios on any difficulty. Bane: 30 different scenarios on Hard. Replaying one mission 30 times contributes 1. A first Hard victory in an already-cleared mission advances only the Hard track. No credit reset.
2026-12-16 · Campaign only, XR15:45–49. Formerly the temporary muster star could transfer command and rerolls when a flagship stayed behind. Bind the commander's battle presence and promotion assignments to the registered ship (escort records are squadron-based). An absent flagship grants neither. Destruction permits a new choice after the battle. No ordinary solo or duel change. Epoch 27. Banisher 990 second muster does not waive the 1,000 barge threshold.

### 2026-12-16 · Learn (practice, not a scenario list or new rule mode)
Title → Learn. B2: 8 short XR drills, victory points before Cruiser Clash (two Lunars vs Murder and Slaughter), then the three Starter Kit rosters. First Battle alone lasts 4 turns; otherwise full exercises use Standard 10. Lesson 9 runs Normal with the Murder restricted to batteries. All practice is excluded from battle awards, career and the training scenario list. My layout: 15.5 cm, 15.3 cm, then a turn through the third gate; the route can be retraced. Short scenes repeat a firing exercise at a stationary target, no invented accuracy bonuses. Battle Settings includes a local 36-entry roll log. Drag a ready friendly hull to plot; open space still pans.

16 Dec 2026 · Claude ruling R-1 (audit/claude-rulings.md): retain Blockade Run and Daemon Blockade's existing 40 cm exclusion from the runners' edge on the compact 120×80 table. Printed 60 cm is half of a 120 cm depth, so this keeps defenders in the far half. No change to play. For booklet imports scale map geometry by 2/3, never piece-to-piece distances, movement or ranges. This supersedes the pending 40/60 question only; no new scenario approved.

16 Dec 2026 · Full table revision supersedes compact R-1. Solo XR and review sheets use 180×120cm, both blockades now 60cm. No compact projection or newly active drafts. Academy distances preserved, opening camera distance reduced to restore prior ship scale. Tilt resets by FIT. Retire epoch 27 recordings, not player progress; learn only from 28/v11.
16 Dec 2026 · Fan queue: review-only records and tagged families throughout. Manual source-led rehearsal is not a menu item or a bot opponent. Explicit adjudication for unsupported clauses; no guessed scenarios enter play. Creator directs a single check pass after the build, including pilot labels and the separate search comparison.
16 Dec · Scenario picker combines symmetry and source. Symmetric means comparable roles, fleet constraints and goals, not equal points alone. Tournament and historical are subsets of XR Rulebook. Fleet Battle is local. No drafts added.
16 Dec · Picker now also uses the established scenario family and subfamily tags. Cycle only matching options; count clears all. Unapproved sheets remain excluded.
16 Dec · Creator authorises Claude's build-room fan tests over prior draft-only rule. Pack from scenario records, no release, training, campaign or awards. My test defaults where missing: 1000 per side, 10 turns, opposing long edges, standard VP. Briefings identify unautomated rules.
- 2026-12-16 · Build tests: Convoy and Wolf Packs use standard turns, random short edge, concealed mustered squadrons on 30 cm grid (my placement aid), forced reveal at 30 cm. Wolf Pack voluntary 5+ grants a defender re-roll. No release.
- 2026-12-16 · TV 45: rolled raider cards fall back down table. My test convention: whole squadrons, first cargo unit enters now, later arrivals use same lane, blocked ships lost.
- 2026-12-16 · Privateer I test: 400 per side, standard transports, defender assigns cargo after muster with 10 minimum. Only destroyed/disengaged or delivered cargo scores.
16 Dec · Privateer I/II lethal escort rolls; my test interpretation: drift replaces movement, repeat 4–5 waits for next movement, 6+ recovers. Wolf Packs optional fits use XR prices pending Armada Appendix II, fees never score. Heavy hulls travel separately.

16 Dec · Tau Space test: my 400 defender vs 600 attacker escort limits, left sun, inner biosphere, attacker contact grid after defenders. Use existing full ship VP.

16 Dec · Privateer both: lone escorts −1 Ld, fleets with no hull above 50 get an assigned no-bonus commander and one reroll unless already commanded.

16 Dec · Tau Space: my 600 pt default is two Castellan groups and three Defenders. Both sunward short edges selectable, CPU vs CPU uses left. Printed escort restriction not a Tau faction lock.

16 Dec · 40002 fixed-table test. Six cargoes, 300 each. Ignore primary planet rolls, stage Ork mobs just inside long edges before first movement. Three left escapes win for Navy.

16 Dec · Gauntlet running option: either heading, shift ships and terrain after Navy phase. My reading: stop once three survivors impossible; D6 6 creates one cloud or asteroid field equally likely. No shift of ordnance or blast markers.

16 Dec · Gauntlet (Magazine 14 p7) permits heavy transports freely, scores ships. Test choice: six hulls, 0–6 one-for-one heavy substitutions using XR profile pending Warp Storm p28. No cargo VP or fleet cost. Both variants count each hull once.

16 Dec · Warp Rift 28 p23. Navy first, Orks reserve until end of Navy turn one. Test: deployment strip 20 cm, nearest clear corner slots, primary biosphere, standard cargo 35 destroyed / 70 delivered, ten turns when unspecified. Printed preset only.

16 Dec · Warp Rift 28 p23 allows replacement Ork escorts, no Ramships. Test ruling: keep 3/3/2/2 and Kill Kroozer, no extra points ceiling; 455 is stock only. Optional changes at muster before deployment.

16 Dec · To find the Light, Chapter I p17–18. Test choices: XR Protector for Ry’zon and five stock freighters, pairwise 10 cm Necron cluster in two ranks, all exits eligible. No timer by default. Stop on second escape or when two become impossible.

16 Dec · Light and Darkness p20, Q2 right edge. Test: Protector, fixed formations, clear Outer Reaches. Check orders at movement completion. Capture survivors with no escape and no escort after 45 cm trigger. Zero escapes Tau per test reading. Protection is an objective not immunity.

16 Dec · Test interpretation: once new orders arrive, freighters leave Tau direct-fire priority and selection. Incidental damage still applies.

16 Dec · Light and Darkness rolls Outer Reaches per usual instead of clear space. Test clearance 2 cm around fixed starts for fields, planets, moons and rings. Phase II stats absent from scenario, keep labelled substitute.

16 Dec · 705 Stolen Goods p21 build test. Fixed 180×120 clear inner biosphere, XR proxies (Galleon + turret, Swords, Cutter, Brig, armed freighters), city 130. Secret uniform draw. First valid Castellan boarding searches before fight. Lost goods draw; top escape wins immediately. Printed profiles and map omissions unresolved.

16 Dec · Stolen Goods AI: prioritise contact, spread Castellan searches, avoid aiming direct fire and missiles at unchecked transports. Search uses public status, not secret roll.

16 Dec · Stolen Goods only: Castellans favour All Ahead Full instead of locking on or ramming during pursuit. My AI thresholds: over 6 cm beyond cruise and under 15 cm sideways. Normal command, thrust, safety and contact tests stand.

16 Dec · Stolen Goods: allocate available AI boarders across the most distinct reachable unchecked freighters, no knowledge of cargo. Retain original pursuit after testing alternatives.

16 Dec · 709 The Lost Tale (sheet 146): shuttle first, 15 cm, 4+ jinx vs fire. Test choices: mobile Dal’yth Merchant facing marker 30cm ahead, Orca marker 1 HP 5+ 90° no orders, intact base reaching 10 cm strip wins; otherwise pursuer wins. Build only.

16 Dec 2026 · Lost Tale, creator ruling: replace assumed escort column and 5+ armour with ordnance column E and 6+ to hit for batteries and lances because the scenario calls the shuttle a marker. Printed 4+ jinx follows. Retain shuttle first turn.

16 Dec · Lost Tale Merchant AI: choose a legal straight pursuit when that brings the shuttle into 30 cm ion range. Tactical preference only.

16 Dec · Garit’s Escape: 20 cm shuttle, 25 cm Barracudas. Marker shooting per p38 overrides normal ordnance targeting. Test rulings in audit/savi-guesses.md.
16 Dec · Very Hard: try K=4 instead of 3 per older search sweep, C=8/top=3/z=1 unchanged. No measured advantage over K=3 claimed.
16 Dec · Mission Nine 714: fixed Tau fleets, 3 boarding wins including two capitals, 3+ self-destruct at Darkness movement. Test choices logged in audit/savi-guesses.md.
16 Dec · 715: Awakening and Mission Seven use fixed test fleets. Any Castellan escapes / five Protectors survive and wipe out Necrons. Assumptions in audit/savi-guesses.md.
16 Dec · 716: When it all Comes Back opens mid-fight with pre-existing damage and craft. Kill both Heroes without losing Ry’zon or L’ikei. Test readings in audit/savi-guesses.md.
16 Dec · 717: Spirit Within, Spirit Without. Five Orks vs Nua’ta; leadership delay and rolls to leave port. Test assumptions in audit/savi-guesses.md.
- 2026-12-16 · Spirit Within: player chooses each Onslaught pair centre then heading instead of a preset centre, respecting the 30 cm setup radius.
- 2026-12-16 · Into the Claw: fixed forces, Tau first, one Protector lost ends battle, destroy all 18 or draw on withdrawal. See guesses 720.
- 2026-12-16 · Mission Six build test: all five Protectors exit right before drones destroy one; automatic pursuit. See guesses 721.

- 2026-12-16 · 722 Mission Six: manual Tau formation or wedge, facing right; AI prioritises high leadership for thrust and braces against drone fire. No stat changes.

- 2026-12-16 · 723 Mission Six: keep wedge, order the trailing Protector first (leadership breaks ties) because later captains risk losing their thrust attempt. No changes to player orders or stats.

- 2026-12-16 · 724 Supply and Demand build: Hunters first. Board cargo, disengage carrier before losing either Hunter. See guesses 724.
2026-12-16 · 725 Mission Eight uses fixed 15 vs 15, secret XR formations and standard VP. Test substitutions in audit/savi-guesses.md.
2026-12-16 · 727 Voidis Fleet Engagement shares XR formation picks, uses full-width B per blueprint. Provisional matrix.
2026-12-16 · 728 WR32 picket and convoy, guard down on matching pickets, leadership/speed/escort roll, strict >10% VP. Partial.
2026-12-16 · Into the Claw: Claude confirmed the existing 9/18 even draw and count by non-destroyed hulls. Briefing now shows thresholds.
2026-12-16 · 731 No Way Out: comet contact, transfer on proximity, both escape or destroy flotilla after transfer. Provisional timing logged.
2026-12-16 · #732 WR32 Picket: final alternating slot for optional strike craft. Any deployed empties all carriers until reload. Role order remains with Claude.
2026-12-16 · 733 WR32 replace post-choice role roll with role choice first. Secret stealth tokens with one decoy per three, voluntary and forced reveals, surprise until own turn.
2026-12-16 · 734 WR32 surprised vessels cannot contribute defensive turret fire or holofields until their next turn. Base profiles retained.
2026-12-16 · 735 Guard Down spacing now required for both seats when a legal spaced position is found. Same squadron exempt.
2026-12-16 · 736 WR32 Convoy every ship linked within 10cm by stems; squadron may chain out from either side.
2026-12-16 · 738 Warp Rift scans use appropriate wing or fleet reroll; surprise local only. Crew reroll does not stack.
2026-12-16 · 739 WR32 p10–11: choose zero to floor(real contacts/3) decoys before numbering. AI takes maximum.
2026-12-16 · 740 WR32 craft may take any one deployment slot, including before carriers. All skipped does not cost a ship placement.
2026-12-16 · 741 Stealth deployment order is the player’s choice, without renumbering or spending extra placements to browse.
2026-12-16 · 742 WR32 reveal: player may pick abreast or column instead of automatic compact grouping, retaining marker facing and 10cm radius.
2026-12-16 · 743 WR32 no stacking on reveal. If no formation fits, keep contact and retry before and after drift with surprise owed.
2026-12-16 · 744 Supply Run and Manna: hold central gravity well both player turns without orders besides Burn Retros to earn cost once. B2 excludes crippled. A1 starts ≥50cm from centre. Test setup 1250.
2026-12-16 · 745 A1 and B2 roll D6 + attack rating for deployment. A1 winner chooses zone, loser places first. B2 winner chooses placement order. Initiative rolled separately.
2026-12-16 · 746 Hard and Very Hard value orbit in both tournament missions and skip voluntary offensive orders during a live hold. Rendezvous and boarding position matter in four fan scenarios. No changes to VP or Normal.
2026-12-16 · 747 Tournament pack p.2 via A1/B2 source notes: choose 1250 (default) or 1500 for both fleets, separate roster slots; no change to other missions.
2026-12-16 · 748 Manna alternates terrain after the central planet, high D6 first. Provisional standard placement allowance.
2026-12-16 · 749 Supply Run: two active hours from battle start. Finish both halves, then stop if less than one mean round remains. Printed default eight turns.
2026-12-16 · 750 A1/B2 roll per fleet before deployment, secret Pickup nomination, Full/Partial/Failed at scoring separate from VP. See guesses 750.
2026-12-16 · 751 A1/B2 Tournament Pack p2: 9/9, 11/7, 14/3, 17/0 across 150/750/1350 VP gaps. Last fleet alone turns 2–5 gets 1000/750/500/250 VP. One BP per fleet surviving a rift jump. Higher BP wins (interpretation). Secondary grades only.
2026-12-16 · 752 A1/B2 fleet validation now requires at least one cruiser-family or battleship profile per fleet, not escorts alone.
2026-12-16 · 753 A1 tournament clock 120/150 minutes selected before deployment. Watch defaults 120. B2 fixed 120.
2026-12-16 · A2 Road to Hell now uses pack setup and BP. Score each surviving non-crippled ship within 20cm of central rift at finish only; three secondary grades separate. Test interpretations 754.
2026-12-16 · 755 A3 pack setup and stratagems. All now, or smaller force arriving T3 via two markers, or larger T4 via four. Place markers the preceding turn. Printed p6, provisional details logged.
2026-12-16 · 756 Claude review 1: Garit arrivals now share a random edge per wave instead of independent edges. Preserve creator 6+ ordnance ruling over contrary reviewer suggestion. Shuttle exit short loses; Claw neutral Tyranid withdrawal draw provisional.
2026-12-16 · 757 Creator ordnance ruling: final E instead of shiftable E, separate shooting-only jinx instead of shield flag. Require actual disengagement for Into the Claw draw labels.
2026-12-16 · 758 Supply and Demand: automatic 3+ becomes optional before rolling (my reading of “can increase”; AI takes it). Mission One keeps opposing Lar’shi as Heroes per force record, proxy not verified.
2026-12-16 · 759 Gauntlet fixed: diagram orientation now reversible by Imperial player. Orks start first movement on long boundary rather than inside it (my placement convention).
2026-12-16 · 760 Both Privateers: damage control drift precedes rather than consumes normal movement. Surviving repeat 4–5 still moves, provisional.
2026-12-16 · 763 · A3 p6 all reserves due together on T3 or T4. Check every unit independently. Only units without any fitting marker retry next turn, a provisional fallback not specified in print.
2026-12-16 · 764 · A3 p6 optional test only: assume both arrows mean 45 cm, mirror offsets at bottom right for parallel diagonals (45,0)–(180,75) and (0,45)–(135,120). Outer triangles by stem, not measured plate proportions. Original long edges still selectable. Needs owner review.
2026-12-16 · 765 · A3 p6 double normal destruction VP: use actual capital destruction value including special premiums, not sticker cost. Individual destroyed escorts still add their printed cost over normal squadron scoring (provisional). No extra for cripple or disengagement alone.
766 · 2026-12-16 A3 redemption uses the damage crossing each threshold once, not the aggregate again at AA settlement.
2026-12-16 · 767 · A3 provisional: surviving unwithdrawn reserves contest the field for wipeout, You Cowards and wreck salvage until entry. Pack p2 mentions ships on the mat, not this interaction. Review a timed end before arrival. Previously only wipeout and clearance waited.
2026-12-16 · A4 generic sheet → central rift, first 5+ scatters each player turn, free facing then normal play, three secondaries, standard VP. 772 · A4 PDF p7. Provisional pack clock without printed turn cap, standard rift size, random continuous direction, squadron stops together on first base reaching edge, common facing by 15° steps. No landing collision resolution yet. Break the Line uses opposite long edge, all non-BB capitals count as cruisers, escaping escorts count as removed for screen. Lost rift ship uses final loss. Review AI, collisions, AA and time expiry later.
2026-12-16 · A5 generic VP → 8 tokens per side, plans 300 VP, others 50 VP held at end, carriers barred from withdrawal, captured on winning offensive boarding, dropped upon destruction. 774 · A5 p8 test rulings: alternate human seat first, 20cm centre spacing, random plans after deployment, base covers token centre at movement finish, first attacker holds group boarding spoils. Pack clock, no printed turn cap. No extra unlocated terrain. AI weights heuristic. Review combined salvo contribution, forced exits, AA, crowded placement and clock before approval.
2026-12-16 · A6 generic VP → marked short edge, escalating shared pull, centre rift, edge-only withdrawal and half VP for swallowed ships; 8 rounds or two hours, Headhunters / screen / breakthrough. 775 · A6 p9: organiser simulated by player choice or random AI side. Sum one shared roll of round-number D6; pull along table x, stem beyond edge destroyed; normal rift test interrupts pull. Include drifting wrecks without paying twice. Half cost rounded down per ship, score remaining escort group separately. Full trios per exiting squadron. Review interrupted rift movement, nonstandard exits, mixed escort losses, AI weight and AA.
2026-12-16 · B1 generic sheet → central rift, most expensive capital with command, enemy kill doubles, 8 rounds or 2 hours. Pickup / Navigate / Disgraced. 776 · B1 p10: each fleet deploys its own Bismark first, splitting any squadron after muster. Tied player chooses, AI uses first. Pack cruiser equivalents excluding defences and Space Hulks. Enemy killing blow pays a second destruction award; forced exit ordinary destruction only. No eligible secondary mark → ungraded. Disgraced Ship uses existing damage attribution, excludes both Bismarks. Review grouped dice contributors, alternate damage, rare forced departures, alien profiles and detached squadron state.
2026-12-16 · B3 generic setup → split fleet, distinct initial cells, turn two and three arrivals. Standard VP, Headhunters / Navigate / Protect the Flag, eight turns or two hours. 777 · B3 p12: six 60cm cells on XR table numbered across rows. Random deployment priority, alternate within rolled cells. Require 3 separate units, shuffle detachment order up front. Both reinforcements roll sectors independently and form inward from the long edge, blocked units retry same sector next turn. Central rift supplied for secondary, no other invented phenomena. Review third-turn edge, timing, crowded formations and AI muster.
2026-12-16 · B4 generic sheet → 2 neutral hunters move 10cm and fire from second player’s first End Phase. Revenge, Pyrrhic Avoidance, Break the Line. 778 · B4 p13: long centreline (60,60 and 120,60 cm), no terrain invented. Use existing Warsphere profile. First actual volley unlocks both; earlier torpedoes stay exempt. Nearest mobile ship by centre, roster order ties; stop at contact, no terrain diversion. End phase per player including alternate close. Killing blow earns 200; review indirect/pending attribution, neutral AI, team indexing, and satellite movement across hazards.
2026-12-16 · B5 generic sheet → pirates, rotating Lunar batteries and competing boarding progress. Capture for 400 VP, pirates 5/3/1 BP. 779 · B5 p14: centre platform and compass patrols, fixed organizer terrain layout with moon. Four groups of three Sword profiles, no roster cost. Activate per group; close up to 25cm within 30cm radius, turn freely. One contact prompt per side at end phase; stay locked on draw/win, crew barred after loss; first opposing win resets codes. Margin = locks, station boarding only. Final hit earns pirate BP added to pack BP. Review arcs, patrol overlap, automated boarding, priority of simultaneous contacts, indirect kills, clock and team 2 interactions.
2026-12-16 · B6 generic → ten hidden markers, 3/2/1 multipliers, salvage primary. 780 · B6 p15 Retrieve the Salvage · OPEN
780.1 Transports unspecified: six free conventional per side inferred from B5; zero VP, split as 3+3, 2+2+2, 2+4 or 6 pending escort minimum review. AI 3+3.
780.2 Two rows: 5 each at x20/55/90/125/160, y40/80 cm. Independent uniform 0–2 rolls, not balanced. Centre moon; organizer placements arbitrary.
780.3 Stop means base covers marker centre at movement end. Bank immediately even on later loss/withdrawal. No cargo transfer. Capital equivalents ×2. AI preference for nearest unclaimed ignores values.
780.4 Salvage alone decides including tied draw. Standard VP separate 7/4/1 secondary, no early clearance or rift points. Inherit 1250/1500, rating placement, two hours, average-round cutoff. Confirm scoring interaction.

2026-12-16 · Hard movement now values B5 station contact, B6 salvage and A5 unclaimed caches; provisional weights 782.
2026-12-16 · 783 · Savi UI choice: A5/B6 marker taps now draft a legal course with pickup or base shortfall preview before MOVE rather than committing a nearby point. Collection still requires a stop. Hidden B6 values stay hidden.
2026-12-16 · 784 · A5 ship cards list controlled tokens, plans and end-game value. Identically located drops share a total on the board and course preview. B6 shows banked salvage by collector, not cargo aboard. Display only; no scoring or timing change.
2026-12-16 · 785 · Hard previously valued unclaimed caches only on movement. Also pursue and prefer boarding for stealable cargo using public two-sided VP swing and win chance; Savi approach discount .55. No changes to resolution or Normal priorities.
2026-12-16 · 786 · Solo multi-contact boarding: pick a legal defender instead of committing to first contact or sequential passes. Savi UI order: highest A5 cargo first. Single target, AI and Fleet Duel unchanged.
2026-12-16 · 787 · Boarding now records both actual strength totals, crew rolls before and after re-roll, contributing modifiers, margin, losses and critical checks in Roll Log. Same odds helper and resolution, no explanatory rolls.
2026-12-16 · 788 · Show pre-roll boarding strengths at contact from current hull and committed ships, not projected damage. Sentry defence shown as range. No extra rolls.
2026-12-16 · 789 · Hard used mean sentries and initial rolls only. Enumerate 2D3, actual defensive strength, crew dice and conditional re-rolls in order before choosing to board. No live dice or Normal changes.
2026-12-16 · 790 · Target selector and alternate contact prompts show current one-on-one clash odds, conditional on reaching the roll. No new prompt, no dice spent.
2026-12-16 · 791 · Combine prompt compares the current attacking group against the same group plus the proposed ship using live boarding modifiers and group retry eligibility. No resolution or control change.
2026-12-16 · 792 · Show the direct hull consequence of assigning one boarding hit before selection. No change to allocation or resolution.
2026-12-16 · 793 · Player allocation: cycle eligible attackers before assigning a hit instead of automatically assigning to the last candidate. One eligible ship still takes it automatically.
2026-12-16 · 794 · Hard previously used healthiest attacker first. Prefer lower estimated loss on each boarding hit; ties and Normal retain healthiest first. AI preference only.
2026-12-16 · 796 · Use existing 36-entry local Roll Log to show resolved B6 values, collectors and running totals and A5 token IDs, transfers and drops. No unrecovered B6 value disclosed.
2026-12-16 · 797 · A5/B6 result replay follows public salvage status at that moment, not final owners. No archived fan battles or secret token values.
2026-12-16 · 798 · Keep turn seeking and add a separate replay shortcut to cycle recorded salvage events, pausing on the selected frame. Local A5/B6 results only.
2026-12-16 · 799 · A5/B6 result replay timeline: narrow gold salvage event ticks, wider green Fleet 1, coral Fleet 2 or ivory tie markers when the salvage lead changes on an event. Salvage only, not overall victory.
2026-12-16 · 800 · Both fleets in result order. A5 splits ordinary scoring caches from the plans; B6 counts collected wrecks including empties, and separates face value from collector bonuses. No changes to scoring or hidden wrecks.
2026-12-16 · 801 · Phone tournament results: separate scrollable report for primary, secondary, bonuses and any cutoff. Keep the rematch banner and separate Main Menu and Replay below. No victory rule changes.
2026-12-16 · 802 · Road to Hell: show distance outside the 20cm objective on ship cards. The phone battle report lists qualifying ships under each fleet, highest contribution first. No new scoring rule.
2026-12-16 · 803 · Show banked orbit awards by fleet and turn in Manna and Supply Run. Use the original bonus, not surviving hulls or recalculated cost. Omit the turn if unknown. No scoring change.
2026-12-16 · 804 · Show the source ships for Space Power and Bismark bonus VP and Black Hole losses in phone tournament reports. No scoring change.
2026-12-16 · 805 · B5 phone result lists final locks, capturing ship when known, pirate kills and BP by side. A2/A4/B1/B3 list central rift success and failure flags by hull, not counts or a new score.
2026-12-16 · 806 · Tournament desktop result uses the same detailed fleet report as phone. Reading and scrolling no longer trigger a rematch; use the Again banner. Non-pack results unchanged.
2026-12-16 · 811. Practice previously tagged campaign records while writing renown. No campaign aftermath in practice, per no-rewards rule; existing saves untouched.
16 Dec 2026 · 816 Saving the Thebes: replace generic VP/oversize presets with Navy vs Orks, 250 escorts each, centre damaged Siluria, Navy T1 east approach. No round cap. Provisional outcomes and commander placement in review 816.
16 Dec 2026 · 817 Practice AI STEP proposes a single squadron course, optionally with lock attempt. Confirm MOVE before rolling. Very Hard uses search in standard movement. Shooting asks permission before automatic selection; exact shot preview outstanding. Editor third ship page edits standard critical counters.
16 Dec 818 · Count deployed Grey Knights by class for Inquisition checks, including class/name pairs. Supply Run bench stopped on mixed representations.

2026-12-16 · 820. Mission Seven: let the Tau player choose Ry’zon’s wing slot instead of always placing him centrally (position unspecified). Three map updates and Hard protection/interception objectives. Practice: preview the chosen shooting action before resolving, not a blind permission prompt. BLASTS adds/removes individual markers. No awards or release changes.
2026-12-16 · Great Armada 821 replaces generic deployment: Navy standby around Valeis, D3 alert units and D3 order ban; Chaos deploys second, moves first, eight free fireships. Exit bonus to Chaos provisional. Epoch 34. Practice order editing on critical page.
2026-12-16 · 823 · Great Armada human defender activation attached to player turn. Practice PLAY FROM changes standard-turn side/phase at DONE. Explicit turn number and placement sanity gate, loaded/edited no-awards banner. No change to multiplayer.
2026-12-17 · 825 Nightmares replaces random fleets with four allies against 23 Tyranids; six Kraken behind Flame; all four must survive. Provisional fits. Epoch 35.
2026-12-17 · 826 · Nightmares uses Adrenaline Sacs on hive and Solar Vanes on second cruiser, Mercurial uses zone 1 generator excluding planets. Great Armada additional terrain via Outer Reaches. Epoch 36.
2026-12-17 · 827 · Practice ADD SHIP selects a side then source list. New hulls retain source list for validation. Mixed practice sides are not tournament fleet legality. Initial solar event counters for scenario generator.
2026-12-17 · 829 · Tearing the Flanks requires three sectors covered, parallel random direction, high attack rating roll starts. Editor terrain rotates 45°. Epoch 37.
2026-12-17 · 832 Protect the Salvage draft · 5/3/1 secondary BP by transport survivors, flagship destruction bonus and edge restrictions. Epoch 38.
2026-12-17 · Hard Docks movement explicitly values remaining required structures and counts reserve objectives only to quota. No scoring change.
2026-12-17 · 836 · Scenario change in practice deliberately confirms a fresh setup; no conversion of live scenario-specific objects. Saves retained.
2026-12-17 · C4 review draft: central neutron star, gravity, salvage 2+ for 450VP and first blood. Epoch 39. Timing and missing secondary in 840.
2026-12-17 · 842 C4 ring and ordinary wave/salvo crossings. Epoch 41.
2026-12-17 · 841 · Star contact on ship course segments, mines subject to pull, Mysterious Wreck moves by gravity instead of ordinary drift. Epoch 40.
2026-12-17 · C6 Hide n’ Seek draft. Line of sight and majority exposure after movement. Epoch 42.
2026-12-17 · 844 C2/C3 tournament drafts with incoming asteroids and seven unstable wrecks; epoch 43.
2026-12-17 · C5 draft, first moon capture 345 VP +1 BP and permanent D6 outcome; epoch 44. Critical menu names accessible outside HUD.
17 Dec · 847 C2 per-impact dice, C4 independent patrol gravity, C5 moon launches independently of boarding hull. Six deployment maps use actual field centres. Practice pursuit asks before acting. No release.
17 Dec · 850 Dark Crescent: two historical Eldar run east through six hidden Ork contacts. Four groups, two blanks; D3 fields per sector. Review-only.
17 Dec · Practice step shows projected firing banks before command tests. Dark Crescent uses a short sunward edge without an extra hot-zone penalty.
17 Dec · 854 Dark Crescent: Eldar AI prioritises eastward escape, no elective retreat; blank reveal says no squadron.
17 Dec · 856 Rising Shadow. Sheva’s flees with two reserve Protectors. Kill all Tyranids to win, lose any Protector and lose immediately. Review only.
17 Dec · 859 Dark Crescent and Rising Shadow scenario diagrams show opening centres and omit random rolls and contact identities.
17 Dec · Practice: select ordnance from the side to remove a marker. Reject edge-straddling edited bases and markers and directionless salvos. Focus invalid placement on Done.
17 Dec · 862 All editor commands stay accessible on two rows, including DONE and MORE. Preserve keyboard order.
17 Dec · Starblade II standalone preset, historical damage, Eldar first. No chapter carry yet. Edit practice for prior hits.
17 Dec · Optional same-session carry from a double escape in Dark Crescent to Veil. Fresh setup remains available.
17 Dec · A Path of Shadows: dock, 4+ informant check per boat, leave alive. Historical standalone draft.
17 Dec · Grace: Navy first, four Corsair groups on Eldar turn four. At fleet departure Arina must have escaped west. Review-only.
17 Dec · Starblade IX final duel draft. Destroy Mortharion’s Blight; Eldar first, no sun.
17 Dec · Prophecy: six asteroid cells drift west. Both Eldar run east; swept ships return 4+.
17 Dec · Tears in Motion: Chaos first, four marked daemonships versus Arina and five escorts. Two radiation bursts.
17 Dec · 877 · Starblade V protect Arina on VP, VI raid and exit with captain before Tau patrol intercepts. Tears routed to daemon start. Review 3 implemented with optional empty Veil. See provisional ledger.
17 Dec · 878 · Tears ends on impossible translation/permanent withdrawal. Practice movement warns of asteroid/rift endpoints, not entire paths.
17 Dec · 880 · Practice terrain uses rotated footprints for picking and table bounds, preserves old piece on invalid edits, refuses malformed ring resize.
17 Dec · 882 Cold Passage draft: Soul of Hate races west. On gate crossing D6 at least remaining hits destroys it. No generic VP.
885 · Proposed course drawn in amber during MOVE confirmation. Practice only, cancelled before resolving or restored on exit.
17 Dec · 890 · Dedicated Emissaries in Comet and Ry’zon fleet. Source Distant Darkness Main. Dive mechanics still open.
17 Dec · 891 · Standard AI mission movement trial on 10085, 90104, 90125. Do not combine outcomes with prior runs.
17 Dec · 893 · Tears daemon crossing returns to warp, Visions AI avoids attacking trader except by raid.
17 Dec · 895 · Into Darkness practice draft: T2 stealth, colony race, talk or fire. Abstract descent, unresolved rulings in ledger.
17 Dec · 897 · Into Darkness: report colony HP, distinguish Tau defeat from Corsair win.
17 Dec · 901 · Transfer command to mobile spires during assault setup without changing movement.

2026-12-17 · 902. Hard now values unfulfilled tournament secondaries while choosing course; no changes to scores or orders. AI STEP shows the proposed firing line and aim point before commitment. Cancel discards it.
2026-12-17 · Cat and Mouse draft replaces generic deployment and initiative with central formation, patrol short edge and mouse first per Warp Rift 15. No voluntary defender withdrawal in ten rounds. Hard favours separation or pursuit. Practice CLEAR CRITS now includes bridge and collapsed shields, not restoration of spent command resources.
2026-12-17 · Diversions draft: fixed forces, six shifting hazards, boarding capture before damage, destruction draw. See provisional 908.
17 Dec · Diversions blast direction from centre of template. Lead escort carries Crowe’s reroll, AI prioritises boarding Metis.
17 Dec · Practice rejects invalid added bases before spawning their ship and retains the placement cursor. Editor-added fixed ships included at DONE.
17 Dec · Diversions players choose their two distinct explosions, between end phase and next fleet movement, instead of automatic rotating pair before end phase.
17 Dec · Diversions opposing ship card hides the selected second bank until fired or launched. WR34 p47.
17 Dec · Wolf-Pack default 990 → 1000 via one Havoc instead of one Iconoclast. Creator wants even starters. Existing campaigns untouched.
17 Dec · Spreading War: Imperial 2000, rebel 1200. Rebel deployment within 20 cm of planet rim and personal 2D6 readiness, Imperials enter either short edge. Hard chases or escapes. Draft.
17 Dec · Spreading War: five free transports, two 4-hit airfields, six craft each on odd rebel turns from turn 3. Provisional range interpretation 922.
17 Dec · WR29 CAPTURE or RAID. Capturing uses assault boat crew against surviving crew, awards destroyed VP without hull damage. Provisional 923.
17 Dec · WR29 attacker Navy, defender Chaos proxy. Maximum 4 Imperial carriers/16 bays and one rebel carrier. Larger fleet draws use the scenario caps.
17 Dec · Spreading War roster charge +5 per Imperial bay; no rebel fee. See 925.
2026-12-17 · 927 Spreading War draft: before deployment attacking cruiser carriers may drop broadside guns for assault-only decks. Include boat cost in battle value. Practice marker placement rejects invalid direction and nonfighter friendly targets.
2026-12-17 · 930 Rising Shadow: first Tau casualty locks defeat but does not end the battle. Await fleet elimination or total withdrawal including viable reserves, per Distant Sun. Count losses on result, as for Tears.
17 Dec · 935 Spreading War uses fitted bay counts for caps, VP and charges. Paid Imperial decks can launch boats in this scenario without the usual ab85 unlock.
17 Dec · 936 Spreading War: credit existing 5-point assault upgrade toward the bay fee. No roster mutation.
17 Dec · 938 AI picks: value surviving assault boats versus crew on damaged rebel capitals. Penalize each Diversions crossing separately. No change to victory, profiles or learned weights.
941 · Practice placement: low orbit has its own boundaries for ship bases, waves and salvos; no campaign or battle rules changed.

944 · Hard Cruiser Clash experiment: preserve the nearest outstanding capital prizes from deliberate volleys, torpedo selection and strike launches. Try direct contact paths. AI only, no objective change.

945 · No Way Out: AI Tau avoid voluntary withdrawal because only an actual escape or eliminating the Imperials satisfies the mission. Keep manual and forced tests. Both 944 Empire boarders still lost; measure prizes separately.

950 · Dark Crescent briefing matches review 3: Arina and surviving Eternity escape. 940 single escape no longer an unexplained result. No scoring change.
17 Dec 953 · Hard Docks attackers favour station fire and two open flanks, discount unrelated kills after reserve quota. Tactical weights my pick. No mission changes.
17 Dec 954 · 40111 only, draft annual Eldar convoy now uses solar freighters rather than generic transports. Six, four marginal or five full escapes, right edge. Assumptions logged 954.
17 Dec 955 · DONE no longer bypasses overlap validation for mobile low orbit bases. Retain existing berth/locked and scenario-fixed exemptions.
17 Dec 956 Tears · Hard Eldar coordinate against a materialised target rather than chasing ghosts. My pick: 22cm desired firing range.
17 Dec · 957 Guidus and Evacuation: defenders first, individual transport tests at −1, no voluntary departure, ten VP for each far exit, end on last transport. Inherited map from Magazine 4. Draft counts in guesses.
17 Dec 958 · Practice wave destinations stay on their originating table; invalid taps leave aim live. Salvo heading remains a direction, not a destination.
17 Dec 959 Unknown Weapons draft: 200cm square, centre splinter force vs inward Tau. One carrier kill unlocks extraction; edge flight destroys Tyranids. Tau must eliminate swarm within ten turns. Guesses 959.
17 Dec 961 Death or Glory. Fixed class selection within printed force counts, Navy first and −1 Leadership. Elimination or departure, normal VP.
17 Dec 963 Breakthrough: top exits, escaped escort groups 150+, cruisers and transports pay +50. Raiders get 10% destroyed/crippled. Runner moves first on a one. Eight turns.
17 Dec 964 · Breakthrough D6 plus rating winner places first and chooses side. Optional transports per cruiser or escort squadron. Assumptions 964.
17 Dec 965 Titan Clash: optional intelligence +200 once for active successful boarding/raid on opposing flagship; highest-cost fallback. Fleet deployment and attack rating. No round cap.
17 Dec 967 Crossfire draft · shared Tau side. Tas’ka must exit right undetected. 30 cm course tests; damaged port Kill Kroozer starts on six. Other fleet objectives separate.
967b · Mark Tas’ka's exit on table rather than relying on compass directions with rotated phone camera.
17 Dec 969 · Attacker places Breakthrough terrain after role choice before deployment.
17 Dec 971 · Private Kill the Hive draft. Solblade closes from right, raids the starred ship and boards once for critical or kill, loses on destruction. Fixed XR choices and ambiguities logged in savi-guesses 971. Epoch 90. No awards.
17 Dec 972 · Practice remove releases boarding and turns incoming flights toward the last position; fixed fleet opening names reflect first actor before movement.
17 Dec 973 · Reconnaissance Run and Elaysion Antioc use Surprise Attack with one successful wake, scan/link and escape. Build-only. See 973 rulings.
17 Dec 976 · Evacuation D10 from turn three on defender turn. Separate panic rolls, defender chooses transports for escort diversion and half speed; missing variants skipped in draft.
17 Dec 979 · Both evacuation entries roll random Inner Biosphere terrain; planet results empty. Only roll convoy events once on eligible turns.
17 Dec 980 · Evacuation replaces point muster in draft with Magazine 4 D3+3 attack rolls and 300-point patrol. Printed caps, provisional hulls. No release.
17 Dec 982 · Antioc selection shows local scans vs returned IDs and unique scan VP. No rule change.
17 Dec 983 · Kill the Hive has six Thunderhawk markers and spore returns, per 983 draft. Selected ship in shooting shows reserve and boarding modifier.
17 Dec 984 · Solblade can opt for silent 10cm drift at movement start; zero shields, no orders, shooting, boarding or launches, detection when enemies end movement at 10cm (Hive 20cm). Draft only.
17 Dec 987 · Chance Encounter Hive Fleet invasion checks actual attacker budget; 2000-point Proteus preset above threshold. No patrol battleship exemption. No change to default sizes.
17 Dec 988 · Chance Encounter Bakka patrols use the actual command and hull total for their budget. Four light cruisers support two regular cruisers. No ratio waiver.
17 Dec 989 · Affordable Bakka rank fallback if Ld9 cannot fit, no command waiver. Practice Done checks editor-added ship stats before accepting edits.
17 Dec 991 · Optional Dictator replaces one Lunar and Cobra in both Antioc drafts. Launch pure fighters at enemy for return patrol; data requires physical return. Provisional.
17 Dec 2026 · 1044 · Private Solblade I, II, V, VI replace generic VP. Node drop vs feeding, supernova phase pursuit, corridor Ld landing, eight-turn assault with delayed waves. Fixed XR stand-ins; map and verdict choices logged for review. No change to campaign or Fleet Duel.
17 Dec 2026 · 1045 · Practice load validates edited hulls before board replacement, preserves queued wrecks and refuses suspended activation saves. XR10 opening presence covers Space Hulk, Proteus and Planet Killer too.
17 Dec 2026 · 1046 · Guidus uses the Magazine 18 active fleet lists and provisional 17-hull P-481 instead of the ten freighter test; 1041 sources and 1046 rulings. No changes to dispersed fleets or campaign.
17 Dec 2026 · 1047 · Barrage uses battery output, including order penalties, not carrier strength.
17 Dec 2026 · 1048 · Solblade IV replaces standard VP with contested crossings. Fixed XR proxy fleets. Two hits remove a thrown rock; ordnance ignores them. See ledger.
17 Dec 2026 · 1049 · Centris inherits Cruiser Clash damage and initiative with printed forces, not standard victory points. Guidus keeps historical groups on one flank.
17 Dec 2026 · 1050 · Child maps replace generic frame deployment in Belis Corona and Elaysion; independent chapter selection, not persistent campaigns.
17 Dec 2026 · 1051 · The Crown Belt: historical XR draft, radioactivity and dock condition, no campaign changes. Guidus heavy moved clear.
17 Dec 2026 · 1052 · Adelphia station criticals and repeated orbital drift, minefields use standard friendly owner.
17 Dec 2026 · 1053 · Three Magazine 16 assault drafts use the separate low orbit strip, printed formations, moving numbered reserves and AP resolution. Fixed forces and role choices in private practice; interpretations logged for review.
17 Dec 2026 · 1055–56 · Explorator and Gothic borrow eligible crews rather than host officers. Practice checks recoverability before replacing a save; runtime centre-at-edge positions distinguished from fresh editor placement. Reinstall station reactor effects.
17 Dec 2026 · 1057–58 · Laurentix relief steers toward enemy ships without piling into a single corner; opt into this session’s Bairsten survivors when choosing Laurentix. Runtime position validation uses centre bounds.
17 Dec 2026 · 1059 · Failed Sacred Technology withdrawal forces nearest-edge course. Separate orbital field for non-fort platforms at Belis Corona. Phone retains full selected ship names and uses compact fleet overview.
17 Dec 2026 · 1060 · Private Wolf Packs raid D6 chooses a parent scenario, separate roster cache and pirate crew rolls. Orbit switch leaves AP in banner.
17 Dec 2026 · 1061 · Race: matched distances, two separate AP totals, player sets threshold. Warp Storm private draft.
17 Dec 2026 · 1062 · Annual Marine drafts: relief, race, planetary defences, reverse landing and scanning. Set race to 555 each rather than 555/560 (my pick). Private review only.
17 Dec 2026 · 1063 · Use deployable defences for Rebellion, full-sized Marine edge contacts and correct orbital braking for both sides.
2026-12-17 · 1067 · Pirates was a reference-only campaign. Now practice session: hide, deploy Navy, claim linked port, draw attacker and parent mission, play, dock losses, continue from Pirates. No writes to career. My 12-port layout and XR substitutions in provisional ledger.
2026-12-17 · 1064–66. C7 default craft restrictions now apply to AI replacement, ordinary direct launches and both Duel seats. Retry feedback uses second threshold. Editor removes Hunt carrier without deleting plans; rejects detached marker links at Done, Save and Load.
2026-12-17 · 1069 · Belis historical continuity now opt-in sequentially from Crown Belt to Belis instead of Bairsten to Laurentix only. No carry from auto, surrender or editor. Earlier losses stay absent, matching hull damage and crew follow role, not player index. Repair allowances and reinforcements not inferred.
2026-12-17 · 1070 · Critical Intercept uses my 500-point patrols and fixed opposed short edges instead of generic deployment. Secret cruiser can transfer after one turn within 10 cm, no escorts. Chaos must escape right; both cruiser targets equal to Hard. Source decisions logged.
2026-12-17 · 1071 · Cadian Line now runs three patrols and standby cruisers, only detected runners targetable, 25/50/75% thresholds. My lane placement and first-turn reading provisional in ledger.

1072 · 17 Dec 2026 · XR12 rows 86–87: Stronghold bombers only at selection and launch, Bastion modular deck unchanged. Epoch 127.

1073 · 17 Dec · Antioc IV private contact draft and ordinary low orbit AP guard, epoch 128. See guesses 1073.

1075 · 17 Dec 2026 · Antioc II private draft and staggered Carrier Clash entries. See guesses. Epoch 129.

1076 · phone: belt lies to the right on portrait. Use relative exit wording and give staggered contact counters a high contrast badge.

1077 · 17 Dec · Practice editor checks contact IDs, arrival turns, asteroid belt, discovery and prize links before replacing current table.

1078 · 17 Dec · Belis carry offers Repair or Keep Damage before next chapter. Trial 5 per fleet, no resurrection or source save mutation. Epoch 130.

1079 · 17 Dec · Belis carry option for an extra Other appeal per side. Surviving Stronghold adds one repair point. Epoch 131.

1080 · 17 Dec · Cadian Line AI both difficulties prioritise forward progress, swept exposure and exit heading. No points or detection change.

1081 · 17 Dec · P-481 only Magazine 4 p10/12 unarmed fast clippers and Pontifex Ironika Goliath profile. XR defaults untouched. Epoch 132.

1083 · 17 Dec · Corona approaching columns expand to 27 with hulk clearance for cumulative appeals.

1084 · 17 Dec · Pirate hunt: resolve initiative before discovery. Only attacking Navy at renown 21+ rolls, attack requires ownership and initiative. Epoch 134.

1087 · 17 Dec · Pirates optional permanent Marine ships on resume, paid each time; no appeal reroll after backing out. Epoch 135.

1088 · Hard prefers recapture and screens ahead of the Dauntless. AI only, no mission VP changes.

1089 · Hard samples 24 legal endpoints around the prototype before ordinary movement scoring. No capture radius or VP change.

1090 · Antioc II Hard lines up a projected 72 percent move toward the prize, without changing contact or turn rules.

1091 · Hard checks a legal Burn Retros approach after discovery, requiring the ordinary command test; skip speed, reload and lock orders on the unclaimed prize approach. No mission rules changed.

1092 · 17 Dec · Return Solblade spore survivors by craft origin before removing wave parts, not all to lead carrier. Epoch 136.

2026-12-17 · 1093 · Six private Solblade scenarios offer cruiser, Sword and mixed detachments. Lethal escort hits use damage table, owner drift and end checks. Provisional choices in review ledger.

1094 · Practice saves distinguish disabled Solblade escorts from invalid zero HP active ships; no editing while drifting.

2026-12-17 · 1095 · Private Pirates campaign now offers Orks or Eldar as alternatives to Chaos. Trial rosters retain losses.

2026-12-17 · 1096 · On loss of command use the recorded crew Ld, not the fallen officer rating, before bridge penalties. Pending damage waits for settlement.

1097 · Disabled escorts display DRIFT instead of a missing squadron label.

2026-12-17 · 1098 · Desperate Search allows Slaughter instead of Dauntless and breaks capture grapples, charging the winning crews.

2026-12-17 · 1099 · Desperate Search tests each exposed ship once a turn, 2D6, separate damage.

2026-12-17 · 1101 · Validate three distinct patrols, standby side, alarm and five carrier divisions per side on practice restore.

1100 · Hard patrol crossing forecast.

2026-12-17 · 1103 · Guard disabled escorts against duplicate movement after recovery failure.

2026-12-17 · 1104 · Antioc IV enemy contact inspection withholds name and stats until detection in manual play, including brace inspection.

2026-12-17 · 1105 · Duel bridge loss uses existing standard crew Ld8 minus 3 and removes flag re-rolls; same locked resolution for both captains.

2026-12-17 · 1106 · Fleet Duel status and result read local captain first; unchanged points and winner.

2026-12-17 · 1110 · Practice restore checks mixed-flight carrier references and repair links.

2026-12-17 · 1111 · Preserve mandatory search terrain on practice removal instead of letting the next save fail.

2026-12-17 · 1112 · Belis now shows separate repair totals and printed XR relief costs. Historical rosters are not budget-limited.

2026-12-17 · 1113 · Belis intermission shows base and relief hull values separately, not a legal campaign roster validation.

2026-12-17 · 1114 · Optional individual relief deployment, retained on roster until lost. Historical chapters remain uncapped practice.

2026-12-17 · 1115 · Campaign filter now groups six Solblade missions by sheet.

2026-12-17 · 1116 · Match Belis and Elaysion campaign filters by chapter membership, not name fragments.

2026-12-17 · 1117 · Desperate Search joint crew contact, penalties and Marine defence.

2026-12-17 · 1118 · Optional Antioc II Marine contingent.

2026-12-17 · 1119 · Hard runners and prizes may order full speed across the goal edge on a clear straight path.

2026-12-17 · 1120 review 7: silent Solblades may board by breaking silence. Kill the Hive: defensive escort sacrifice before boarding, D3 fires per ship in 2D6 cm and one blast; eight Tyranid bays maximum. Deathwatch per C9 +10 lead vessel, extra damage on 4+. Boarding reveals without restoring shields.

2026-12-17 · 1121 Belis Navy Marines or Demiurg, exclusive until lost. Asteroids assigns purchased Deathwatch to first mobile ship.

2026-12-17 · 1122 Carrier Clash chooses free berths on arrival, including initial deployment.

2026-12-17 · 1123 Belis Navy ally exclusion includes historical Marines.

2026-12-17 · 1125 Desperate Search four stock prototype choices; extra cost review pending.

2026-12-17 · 1126 Carrier Clash preselects reveal position when drawing a division.

2026-12-17 · 1127 Pirate survivor draft no longer prunes equal-cost legal groups for incomplete squadrons.

2026-12-17 · 1131 Marine appeal refits carried with relief, +10% nearest point.

2026-12-17 · 1133 Pirate campaign carries surviving capital crew leadership between battles.

2026-12-17 · 1134 Belis optional Dark Eldar appeal and limited betrayal activation before Chaos movement.

2026-12-17 · 1135 Betraying battery escorts count only as withdrawals for squadron points.

2026-12-17 · 1137 Visiting Inquisitor bridge loss returns leadership to crew after settlement.

2026-12-17 · 1138 Cadian runners choose spread, north, south or split along entry edge.

2026-12-17 · 1139 Preserve Cadian squadron cohesion when splitting flanks.

2026-12-17 · 1141 Practice protects mandatory belt across edits; guard boarding groups and terrain dimensions.

2026-12-17 · 1144 Credit Deathwatch final boarding hit in Kill the Hive.

2026-12-17 · 1146 Down the Slot and Wrecking Yard practice drafts; jump and replacement flights.

2026-12-17 · 1148 Slot I/II single result → optional swapped return with combined seat VP per Warp Rift 29. Standard turns for arrival.

2026-12-17 · 1149 Sword setup stations, 10cm default drift, guard relay and leg links.

2026-12-17 · 1150 Deadline generator-linked defence and no turn cap, pending deployment review.

2026-12-17 · 1151 Optional Belis relief ceiling, preserve named fleets. Deadline rechecks wipeout after generator shot.

2026-12-17 · 1152 Slot contacts before first move, replaced by waves before shooting.

2026-12-17 · 1154 Antioc IV report itemises already included carrier bonuses, no change to VP.

2026-12-17 · 1156 Practice positions reject duplicate Slot origins and future generator turns.

2026-12-17 · 1158 Deadline alternates other terrain after generator world.

2026-12-17 · 1159 Wrecking Yard trial prize withdrawal replaces instant removal.

2026-12-17 · 1160 Tomb complex defence trial per XR Xenos p49.

2026-12-17 · 1161 Necron repair rerolls and landing raid.

2026-12-17 · 1162 Tomb crash before removal, XR Xenos p49.

2026-12-17 · 1163 Surface launches and practice frontage validation.

2026-12-17 · 1164 Alternate tomb hits apply at settlement rather than immediately; standard unchanged.

2026-12-17 · 1165 · Tomb ordnance and visibility measured from nearest edge rather than centre. Display pending blasts and suppression instead of nominal HP. AI escort raid trial.

2026-12-17 · 1166 · Wrecking Yard capture no longer skips cruiser critical rolls. Lethal critical prevents transfer.

2026-12-17 · 1167 · AI replacement boats prioritise crippled cruiser targets. Guard prize flags and crew count on save restoration.

2026-12-17 · 1168 · Wrecking Yard prizes no longer take their former patrol with them. Cancel old targeting and split orders against the prize, preserve other orders and original flight attribution.

2026-12-17 · 1169 · Antioc IV first encounter by continuous path, not roster order.

2026-12-17 · 1170 · Hard trial: bias visible carrier targets by next bonus threshold, spotted runners by exit proximity. Masked targets receive distance-only strike rating. No change to VP or policy weights.

2026-12-17 · 1171 · Pirate base defence: offer efficient tradeoffs instead of all or nothing, show mustered fleet and extra defences before commitment.

2026-12-17 · 1172 · Practice tomb placement follows the low orbit edge and permits friendly pylon overlap. Reject off-edge tomb loads.

2026-12-17 · 1174 · Reject broken flight markers, patrol and split orders before restoring a practice table.

2026-12-17 · 1176 · Release old flight patrol and stale prior-side orders on Antioc II recapture.

2026-12-17 · 1177 · Deadline records defender turn, generators, firing or hold, next window at current capacity.

2026-12-17 · 1181 · Antioc II capital ships may use the end-phase teleport to send the first boarding crew. Nominal Ld6, sender −1.

2026-12-17 · 1182 · Practice removal retargets split flights to the vacated point. Captures release old tracking; original Slot denominator and named prize points kept.

2026-12-17 · 1183 · Preserve the destination of a patrol when its protected ship is removed in practice.

2026-12-17 · 1184 · Guidus P-481 printed squadrons replace individual units, preserve manifest order and per-hull crews.

2026-12-17 · 1185 · Guidus uses connected entry columns by squadron instead of wrapping across rows.

2026-12-17 · 1187 Hard only, Kill the Hive: prefer legal shell contact over generic moves and direct attacking Thunderhawks to the hive at launch and on replanning. No change to hit rolls, screens, fleet or scoring.
2026-12-17 · 1188 Hard uses RAID on the shell even against reduced defences. Practice protects the hive, last Solblade, allegiance and reserves. Added practice attackers count as Solblades, not legal muster certification.
2026-12-17 · 1191 Antioc II report identifies unlocated, unboarded, held, destroyed, off-table and escaped prototypes. Escape-first / VP fallback labelled trial, no scoring change.
2026-12-17 · 1193 Guard replay re-entry, reject a short archive before replacing current tape and restore it on setup failure. Keep battle selection from moving the replay off the chosen table.
2026-12-17 · 1196 Validate split orders and patrol allegiance on Done as well as save and restore. Allow smaller formations after attrition. Previous slots untouched.
2026-12-17 · 1198 P-481 illustration covers all five convoy columns, escape edge included. Fixed deployment unchanged.
2026-12-17 · 1202 Prevent editor Remove from breaking mandatory Sword, Attalid, prototype, division, last patrol escort or last runner references. No battle changes.
2026-12-17 · 1203 Light and Darkness explicitly labels right exit a diagram-based trial. No gameplay rule change.
2026-12-17 · 1204 Practice rejects stale salvo ship targets at Done, Save and Load. Requiring symmetric boarding links would break the special codes mission and multiple attackers, so keep those exceptions.
2026-12-17 · 1205 Previously 40111 ended on raider elimination, scoring unescaped survivors as a loss. Trial continues to cargo resolution or turn limit for actual exit percentage. Epoch 187.
2026-12-17 · 1206 Hard only, Annual and Light and Darkness: reward convoy progress, escorts screening ahead and attacker interception; Tau pursue escort ships after hostage orders. No change to scoring.
2026-12-17 · 1208 Belis deployment now matches relief by side as well as name and class, like muster. Prevent cross-side refit premiums. Epoch 188.
17 Dec 2026 · 1214 practice consistency: Slot contact ids use their existing four fixed positions. Reject overlap, mixed hidden and revealed contacts and invalid decoy indices before resuming. No new mission ruling.
17 Dec 2026 · 1216 Warp Rift 29 pp19–21. Human Imperial relay can choose a table point as well as the six convenient presets, preserving its default facing. No change to automatic setups.
17 Dec 2026 · 1218 · Creator moves multiplayer from 8 to 6 and balance/Hard AI from 6 to 8 because working multiplayer matters more. Combat stays 7. No change to rules, approval or release status.
17 Dec 1218 · Clear previous orders and flight slots when a new duel records its opening state. Both returning captains require matching activation rules even when both use backups. Waiting text points to the matching join option.
17 Dec 1221 · XR Xenos p49 L163: launched flights can start anywhere along a tomb edge independently of the lightning arc. Tap projects along frontage, clamped to its ends. Automatic play retains nearest origin. No automatic outcomes changed.
17 Dec · 1222 · On practice restore or Done, require one Deadline generator planet, at least one Cadian runner and bays in Antioc IV carrier profiles. No new combat or scoring rule.
17 Dec 1224 · Low orbit touch selection uses the tomb frontage instead of only the central point. Small tie preference to overlapping pylon centres away from the tomb centre. No simulation change.
17 Dec · 1225 · Xenos p49 L161/163. On a manual ship target choose lightning origin separately from flights. Use chosen ray for visibility, blast line and armour aspect, keep nearest frontage distance. No saving mid-point selection. Automatic choice unchanged.
17 Dec 1226 · Belis betrayal strikes only matching Chaos Dark Eldar reinforcements by affiliation, class and name. No printed roster collision known. Does not change historical results or generated matchups.

17 Dec 2026 · 1228. Practice only. Cadia Remove no longer counts earlier removals as surviving patrol escorts or runners. Extend the Hive reserve bounds to all Solblade flags and protect the last active Solblade in the other chapters too. No change to battle casualty rules or escalation of C9 to approval.
1229 · Dec 17. Light and Darkness final accounting: distinguish live ships left behind from hostages and losses. No scoring change. Right edge and zero-escape ruling remain trials.
1230 · Dec 17. Apply the build-only restriction to practice position restore as well as the mission list. Preserve the original slot. No draft approval.
1231 · Dec 17. Human tomb marker shots share the ship-target lightning origin choice (nearest or tap); same full-base range as 1225, no AI or damage changes. Review as in 1225.
1233 · Dec 17. Private drafts include a Pirates or Wolf Pack campaign using a core mission. Preserve the slot when restored outside build.
1234 · Dec 17. Slot jumps clear models, labels, orders and release patrols as a non-destructive departure. Epoch 189. Existing jump trigger, prize status and scores unchanged.
1238 · 17 Dec. Guidus practice restore checks draft P-481 transport identities, groups, side and delivery values. Current crew leadership can change in battle; round-trip it rather than resetting. No changes to scoring or historical approval.
17 Dec · C10 reviewer push 6462081, XR owner rulings per ledger: Ambush defenders may Brace on first turn, Emergency Energy Reserves floor across reductions up to own Speed, Tesla +50% rounds up and splits down, crippled Blackstone loses charge. Rules epoch 190. Compare B1 any bearing and C45 FDT stem distances separately. No fan release approval.
17 Dec 1242 · C11 Review 8. Replace single decoy restriction with secret toggles for Imperial players. Legacy saves and AI keep one decoy. All false delays to next turn (trial). C11 confirms Tomb origin with nearest measurement, right edge and zero for Tau, destroyed Iconoclast bonus and jump withdrawal. No release approval. Epoch 191.
17 Dec 1243 · Creator: scenario first so fleets fit. Standard join no longer skips scenario. Public and private hosts, joiners and Quick Play review Fleet Battle, 1,000 points, rules, then choose fleet. Quick Play no longer forces Gothic. Resume keeps orders. No new scenarios.
1247 · 17 Dec. Host opens explicit player-only lobby after scenario and fleet, waits for another captain, closes to multiplayer. Seat loss must not fall through to solo menus. No AI substitute.
17 Dec 1249 · Creator: fleet picker should not dump all fleets together. Scope to current faction, current list first, explicit all. Duel saves by faction, choose by name. Editor Exit and Esc return directly to title, including Esc from the library. Not restart/surrender.
17 Dec 1250 · Explicit main menu destination supersedes intermediate editor menu. Restore checks Slot relay ownership, finite launch point and opening count against chapter setup, no change to battle outcomes.
17 Dec 1252 · Belis raiders release prior patrols, targets and orders on defection like other side changes. Keep original flight credit. Epoch 192.
17 Dec 1253 · One Create Map, no separate Duel Maps. Keep old grids loadable. Hosts propose exact layouts (0.05 cm precision; my 96-feature duel limit); each captain accepts or votes random. Duel terrain uses common obstruction and crossing hazards, not solo planetary rules. Quick Play stays random.
17 Dec 1254 · Create Map shows board, six solo scenario presets, resize and rotate placed fields in steps (my picks ×1–2.5, 30°, 24 new pieces for visible table), saved with the chart. Multiplayer remains Fleet Battle. Match rotated intersections to previews.
17 Dec 1255 · Private setup separates room link from party. One other captain present: offer native party invite. Existing party of two proceeds to host/join. No relaxation of privacy.
1256 · 17 Dec. During blast clearance, status names the captain choosing instead of displaying next movement phase and awaiting rival. Confirm key auto removes.
17 Dec 1262 · Creator requests this release now instead of waiting for live reconnect. Keep private drafts gated. Player test still needed.
17 Dec 1263 · Create Map: creator asks for adjustable planets and moons. Use centimetre diameter before placement or select a world to resize it, keeping preset shortcuts, collision checks and shared sizes. Existing maps retain old radii. My step: 1 cm.
17 Dec 1264 · Creator requests direct scenario filters instead of cycling: four pickers, counts, cancel and clear. Lesson 6 correction: no target movement between shooting and ordnance. Aim at present base; retry a miss.
17 Dec 1265 · Lesson 7: creator rejects two special orders on one ship. Replace back-to-back checks across a silent turn jump with one Lock On check and result, no turn reset.
17 Dec 1266 · Come to New Heading: creator prefers Turn 2 initially over Turn 1. Retain Turn 1 if insufficient movement for two turns. Both selectable where legal.
17 Dec 1267 · Lesson 9: creator finds the even fight too long and hard. My pick: two turns max, Lunar vs one 25 VP Iconoclast without orders, a close port shot after 10 cm. Practice only.
17 Dec 1268 · Creator rejects simultaneous orders as multiplayer default. My pick: alternate group orders, switch first captain each round. Phase resolution unchanged. Keep simultaneous optional and existing match ids intact.
17 Dec 1269 · Clear both tactical layers on duel exit. Fleet rings persisted in the menu after ships were removed.
17 Dec 1270 · Creator rejects preset-first multiplayer menu. Scenario selection before rules before filtered library. Only Fleet Battle at 1,000 supported; my pick: optional 4-round short format beside 10 rounds, match same format and preserve on restore.
17 Dec 1271 · Multiplayer scenario and fleet fix: Cruiser Clash alongside Fleet Battle. 740 cap, eight rounds, 185 per cruiser, no commander, score damage. My online subset: four cruisers each, five supported fleet lists, no upgrades. Retain saved Fleet Battle formats. Touch selectors for formation changes.
17 Dec 1272 · Creator requests feedback notes before planning repairs, shared for Claude. Use audit/creator-feedback1272.md alongside previous task and mistake records.
17 Dec 1273 · Creator requested just Battlefleet instead of Battlefleet: Heretek’s Tactica. Remove title subtitle.
2026-12-17 · 1273 Host selects compatible chart after scenario rather than before. Reject incompatible saves with reasons; match scenario on restore; phone safe margins. No publication.
2026-12-17 · 1274 Search compatible fleets by name or hull within selected filters; private setup requires party member in same room. Compact landscape orders.
2026-12-17 · 1275 Defer solo combat panels until read; avoid repeated solo HUD clears on unchanged multiplayer menus. No change to duel score or activation rules.
2026-12-17 · Duel result Exit returns to lobby with latest replay retained; Replay opens viewer separately.
2026-12-17 · Owner correction: Cruiser Clash planets are terrain only. Previously normal planet control awarded spare and bonus points outside restricted fleets. No roll, budget or purchases for either seat; other scenarios unchanged. Epoch 194. Deployment 1–6, duel groups 7–0/I, choices 1–5, order 6, Enter lock, K actions.
2026-12-17 · Neutral planets by default (shared owner ruling). No generic planet control roll or incidental support after terrain. Mission-specific defence budgets stay. Epoch 196. Touch NEXT UNIT cycles deployment; short screens show four actions per page.
2026-12-17 · Duel: equal 1–4 cruiser counts, 185 each. Domination duel variant, my pick: clear field with one of six scaled beacon layouts, uncontested 15cm scores once per round, first to 10 or best after ten rounds or elimination. Shared format locked through restore. Not solo tournament rules.
2026-12-17 · Fleet Battle and Domination previously Navy/Chaos only. Add editable Marine Crusade and Explorator 1000-point forces with locked commander tier and faction picker. Clash unchanged. Keep existing duel formations and shared phase resolution.
2026-12-17 · Marine duel Thunderhawks: 20 cm, Raid → Bomb → CAP → Hold, multirole interceptions and 4+ resilience. Attack choice locked at launch with orders, not solo post-turret prompt.
2026-12-17 · Avoid allocating solo terrain buttons on multiplayer entry; create when terrain panel first shown.
2026-12-17 · Selector: faction → exact fleet list → matching saved/default forces, instead of starting in an arbitrary faction. Multiplayer keeps battle settings first. Marine strike cruiser meets Clash cruiser type and 185 cap.
2026-12-17 · Owner: multiplayer selector shows all factions → matching fleets directly. List filtering optional. Unsupported branches show solo list names without allowing illegal duels.
2026-12-17 · All solo lists represented in 1,000-point duels via fixed starters, IDs 13–29 append-only. Shared rules, not solo special rules. Clash limited to eligible cruiser selections. See audit/savi-guesses.md.
2026-12-17 · New duel lists: curated same-cost ship swaps where legal, chosen before joining; record variant in existing fit byte. No full editor or solo ability parity yet.
2026-12-17 · Additional approved-by-muster 1000-point roster variants are selectable under Change ships, using full formations where individual exchanges cannot preserve cost.
2026-12-17 · Compare swap against active roster, save a new local copy, reopen in the duel editor. Existing copies unchanged.
2026-12-17 · Owner requested editable fleet names. Name & Save makes a new named device copy; Rename fleet only updates a selected custom copy. Names stay local.
2026-12-17 · Owner: reserve Battlefleet for large formations; Gothic starter Task Force Agripinaa, former Wrath of Mars now Task Force Port Maw (my Navy pick). All 19 formerly starred editor presets are ordinary defaults. Identical duel starters share editor names and rows, with both edit routes. Player names untouched.
2026-12-17 · Owner naming choice: Task Force Port Maw → Port Maw Garrison Fleet. Task Force Agripinaa unchanged.
2026-12-17 · Owner correction: Port Maw Garrison Fleet → Port Maw Garrison because it is not a full fleet.
2026-12-17 · unify identical Dynasty and Raider defaults under The Shrouded Court and Symphony of Torment; shared editor/duel buttons. My names for unnamed pirates, minelayers and Mechanicus escort variant. Do not rewrite user saves.
2026-12-17 · Add six distinct 1000-point fixed lineups to shared duel selection, same names as solo. Exclude upgrade-only War of the Ancients (no War Shell effect in shared rules) and under-cap rosters. No save migration.
2026-12-17 · Shared named lineup swaps use same commander, fixed 1000-point alternatives and unchanged roster on Reset starter.
2026-12-17 · Owner: first roster edit to a default creates a personal, device-local copy. Further edits in that session update the copy, not the default. Opening without changing does not save.
2026-12-17 · Navy list changes on an in-progress default edit follow the same custom copy. Rename follows the copy, never the original. Solo shows save status.
2026-12-17 · Reopen an automatically created custom fleet to continue saving to that same copy. Older manual saves retain explicit Save New. Default rosters unchanged.
2026-12-17 · Explicit Save New and Duplicate fleet save detached copies. Rename and automatic edits keep the existing copy identity.
2026-12-17 · New named and duplicated fleets receive independent autosave identities when created. Reopening in the editor continues that copy. Older manual saves untouched.
2026-12-17 · Saved solo drafts may be off cap. Show exact difference for 1000-point duel entry without changing solo validity.
2026-12-17 · Duel swaps and starter reset retain the open personal copy identity. The default remains independent.
2026-12-17 · Fleet autosaves retain the last edit while moving between game menus even if the first save is pending. Not a guarantee against closing the app.
2026-12-17 · Name & Save before any ship edit starts a named copy; explicit Save New creates a detached snapshot. Matching titles never identify the save destination.
2026-12-17 · Personal fleet titles in duel lobby and scoreboard stay local to the captain. Opposing display still uses the public list name.
2026-12-17 · Same-device resume recovers the personal title only for matching seat salt, time, list and ship fit. Other captains never receive the title.
2026-12-17 · Owner: Copy enemy fleet at game end. Save starting roster to Custom with independent editable identity, not surviving ships or career record. Clash goes to solo library; full duels to duel library. Scripted fleets without usable list omitted.
2026-12-17 · Lesson 5: replace automatic weapon selection with two guided solo volleys using Select Systems. Preserve player preferences. No duel change.
2026-12-17 · 1309 supersedes 1308. Lesson 5 requires real solo Select Systems; use battle gear, never force the picker. Explicit changes persist; existing selection counts.
2026-12-17 · Owner split fire: solo Select Systems previously held whole systems only. Fixed batteries/lances allocate full effective strength to distinct eligible ships before resolution. All priority checks precede firing, failure cancels the split. Reuse the unit's priority result. No same-system second volley. Duel group orders separate.
2026-12-17 · Lesson 5 optional split fire drill: two separate Murders at different ranges, real solo priority and split panel, repeat on failed leadership. No medals.
2026-12-17 · Multiplayer split orders: one direct system per group, 2–6 distinct legal ships, full strength committed before firing. Group priority once; failed split collapses to nearest. Locked allocation travels with both order books and their backups.
2026-12-17 · Multi-system split orders replace the single-system duel limit. Review each allocation; one group priority check after validation. My storage cap: 24 shares per group, 6 recipients per system. Unchanged systems follow standard orders.
2026-12-17 · Duel review groups split allocations on a single sheet, paging only at system boundaries. Tap a system to revise. Report priority once per group, not once per system.
2026-12-17 · Solo Gunz: Roll + Split keeps FP on the original system for the turn, including if cancelled. Resolve only the allocated shares. Heavy Gunz restricted to equal-strength ranges.
2026-12-17 · Duel fpD Gunz now roll once per round per system from the shared battle seeds, replacing fixed average in allocation and fire. No fishing by reopening.
2026-12-17 · Solo Zzapp can split rolled lance strength. Retain the result through cancellation; defer backlash until firing, once per ship per turn.
2026-12-17 · Duel zz70 systems use the shared roll for allocation and firing. Natural 1 creates one rear blast per ship in the fire phase; fixed Zzapp escorts retain their printed profile.
2026-12-17 · My 1,000-point Zzapp option: Green Tide final swap replaces Terror Ship and Savages with Slamblasta and a fourth Onslaught.
2026-12-17 · Heavy Gunz duel normal fire uses close value strictly below 15 cm (Orks L44). Split in either single range band, never both, pending a mixed-band ruling. Failed priority uses full nearest-band strength.
2026-12-17 · Creator ruling 1321 supersedes 1315/1319: instead of prohibiting mixed bands, Heavy Gunz use the lower rating for the entire split if any allocated target is at least 15 cm away. Unassigned ships do not count. Applies to solo and duels.
2026-12-17 · Heavy Gunz: tap an assigned target to make it the source of transfers. Source order never changes leadership or nearest fallback.
2026-12-17 · Private return points back to party setup. Back during restoration keeps the previous locked order log; explicit leave still clears it. Practice saves queue after device read, protecting unreadable slots. Replay playback rechecks the recording; repeated Save no longer consumes a second device slot. Practice wins excluded at solo credit entry too.
17 Dec 1325 · Private disconnect still pauses 60s; remaining captain may reinvite to room then party. Pause clearance input during recovery. Reject malformed service records, do not truncate overfull device archives. Explicit solo award exclusions for drafts and edited starts.
17 Dec 1326 · Cold Passage AI prioritizes a legal gate crossing and approach heading over combat; no change to printed escape roll or duration. Offline fan pairs clear menu fleet history each leg.
17 Dec 1327 · New duel wins count the selected list’s actual faction, like solo, not hardcoded Navy/Chaos. No speculative reassignment of past wins. Check pending appeals before resume; replay delete confirms the exact device slot. Exclude draft/editor sink and friendly-fire medals.
1328 · 17 Dec. Duel extended rosters preserve original unit upgrades before five-group compression, use solo yard profile for fitted weapons, shields, speed, pivot and turrets. Honour fixed Ld and use chief80 for commander effect. Not full post-roll assignment.
1330 · 17 Dec. New two-book non-Clash Navy duels: seeded leadership before orders, keep or transfer flagship, star on table. Commander points, rerolls and Ld move once before deployment. No change to existing books. Based on solo flags80 and Appendix 4 LD_TABLE, creator #1083437.
1331 · 17 Dec. New non-Clash duels roll Green Tide and Chaos crews. Slamblasta can exchange natural leadership with a better cruiser before orders (solo swapLead73); Chaos capital comparison includes fitted cost (capital461). Separate saved choice.
1334 · 17 Dec. Practice saves carry a per-slot checksum. Reject damaged contents, dangling links and duplicate object IDs before replacing the board. Unsealed old positions still load subject to structural checks.
17 Dec · 1335 · my choice: retain 32 most recent duel salt pairs per captain for settlement, including the old last pair. Same Elo formula and awards. Not an unlimited history.
1337 · 17 Dec · Guidus freight previously hid its track until actual hull loss. Show crossed boxes for pending losses even at full HP, as on other ships. No change to activation order or settlement.
1339 · 17 Dec · Practice slots stamp base and activation keys; reject mismatches and unsupported editions. Legacy xr means cur, unstamped valid saves still accepted. Duel rules391 is activation scheduling, not an edition selector.
1340 · 17 Dec · A matching rival already found on the timeout frame takes precedence over expiry. No extension to the 60-second wait. Clear retired buttons with the duel screen.
1341 · Rejoin Private now looks only for the reciprocal duel record. Other party members no longer divert recovery to new lobby setup. Back leaves locked orders unchanged.
1346 · 17 Dec · Magazine 13 PDF 14: disclose Prince Issus 5+ lances and one right battery shift on inspection and volley selection. Nova unaffected. No combat change.
1348 · 17 Dec · Build only #9 They Come Only to Murder: replace generic equal caps and rolled order with printed attacker 75%, defender deployment first and attacker first turn. Not release eligible.
1349 · 17 Dec · #9 build draft: end-phase RAID PLANET or pass to ordinary targets. Award 50 VP per successful planet teleport or fixed defence raid, no damage or captive reward. Provisional range and special cases in audit/savi-guesses.md.
1350 · 17 Dec · #9 replaces optional disengagement for crippled Dark Eldar attackers with compulsory tests each subsequent turn per Magazine 13 p19, build only.
1351 · 17 Dec · #9 build only. Remove generic ten-turn cap. Compare normal VP including raids when one side has no ships left. Source and unresolved edge cases: audit/savi-guesses.md.
1352 · 17 Dec · #9 build only: Magazine 13 p19 requires Dark Eldar instead of generic attacker. New editable Kabal starter, block incompatible rosters. Existing defence choices unaffected.
1353 · 17 Dec · Build #9: replace uniformly ready defenders with printed unit readiness and reserve rolls. See audit/savi-guesses.md.
1354 · Dec 17 #9 defender ≤60 cm, Dark Eldar ≥90 cm on attacker edge, central medium planet. Source1348, no printed figure; provisional south 15 cm edge band with maximum formation width 19.5 cm, centre-to-stem, shown as curved zones. No new approval.
1355 · Dec 17 #9 build draft · up to a quarter of agreed total from unspent defender points for orbital shop, no bonus dice; auto-position around central world before readiness. Inventory provisional.
1357 · Dec 17 #9 trial: replace always Primary with choice of Primary or Inner before sunward roll. Inhabited XR world type names raid target. Original table pending.
1358 · Dec 17 #9 build draft: direct assault boats onto central world for raid VP, previously no planet contact. AI directs boats there. Other craft continue. See provisional ledger.
1359 · 17 Dec · #9 build trial: idle hint and results now identify raids, separate their contribution from other VP, and label sides independent of seat. No scoring change. Map atlas/murder1359.svg.
1360 · Dec 17, #9 draft: show readiness state with existing ship orders, one tag per escort group. No change to standby timing. Page 72 independent Leadership tests; no orders on waking.
2026-12-17 · #9 build trial: planet target shortcut for attacker assault-boat launch and redirection alongside free aim. Reuse launch confirmation, mixed-wave orders and contact scoring. No change to VP or release eligibility.
2026-12-17 · #9 trial: direct assault-boat mix shortcut when aiming eligible Dark Eldar bays. Selection only; the player still chooses destination and launches. Preserve existing free aim and mix cycling.
2026-12-17 · A1 #10: clarify trial setup and separate grades from BP in source notes. No gameplay change.
2026-12-17 · #11 Space Power trial: name actual excluded corner and entry turn when placing markers. No mechanics change.
2026-12-17 · #12 show unclipped roll at edge and current heading; #13 teach pickup and withdrawal before placement. No rules changed.
2026-12-17 · 1367 · #14–17 trial source labels and limits; see audit/source1367.md. No rule, release or training change.
2026-12-17 · 1368 · Clarify trial prompts #18–20: satellite immunity, platform lockout and separate pirate rewards, provisional transport count and secondary margin. No mechanics change.
2026-12-17 · #21–25 source notes and trial briefings clarified. No mechanical change.
2026-12-17 · #26–30 source-linked review cards separate printed goals from test omissions. No change to battle rules.
2026-12-17 · #31–35 briefing disclosures and review plates only. Printed objectives separate from trial rules.
2026-12-17 · #36–40 source review, draft objective disclosures and cargo explanation. No rule change.
2026-12-17 · #7 art only. Navy light patrol line, separate prow fits, no dorsal mount on either Dauntless. Title unchanged.
2026-12-17 · Light cruiser art: class-specific flanks, raised Mechanicus lance exchange replaces tubes. No changes to stats, title or rules.
2026-12-17 · #41–50 draft briefing distinctions and map review, not approved additions.

17 Dec 1380 · Private hosting reserves a named party member before setup instead of accepting the first party join. Cancelling an unrelated queue must not erase a pending duel. Restoration offers a party invite for the matched captain. Distant Darkness trial profiles follow the Revival sheets, provisional assignments only; no training exclusions lifted.
17 Dec 1381 · Centris Bloodlust uses Hellfire stats, lances disabled on all ahead full and burn retros. Guidus repair tender uses Goliath stats in place of bulk transport.
17 Dec · #59 preset mouse now uses six Diasporex escorts instead of a conventional Navy force. BUILD remains an open trial.
17 Dec 1383 · #54/149 generic forces → printed expedition groups, Ly’tan and special Wardens. #97 Revival city replaces XR station stats. Revival engines 5D6 except dockyard. Tracking no longer locks every carrier to fighters. Trials only, see guesses.
17 Dec 1384 · #93 depot destruction replaces standard VP. #76 and #77 printed squadrons replace generic fleets; surprise and order restrictions per Revival. Trial exceptions logged.
17 Dec 1385 · #56 Barrage trial replaces generic fleets and VP with printed forces and Reliquary victory. Destroy it with no Tau capital surviving for a draw. Trial positions logged.
17 Dec 1386 · Revival command in six draft missions follows p17. In #80 Ry’zon starts Phase II with Elite Command Crew instead of waiting for turn-one name detection. Sheva’s gives combined attackers +1 but costs 2 Ld on brace while aboard in #97. Chapter rules unchanged.
17 Dec 1387 · #151/#137 install Chapter II organs before miniature creation, not after deployment. Trial XR mounts separate thorax and prow damage. Nightmares starts with eight craft but regrows four launch slots, not eight.
17 Dec 1388 · Chapter II #147/144 draft fleets replace generic battles. Turn-two Kraken and close launch for Nua’ta; damaged squadron and Spirit of Arina rescue. Trial interpretations in guesses.
18 Dec 1389 · Distant Sun drafts: use chapter leadership and one shared Hunter retry pool, not Revival leader prices. L’ikei keeps guns on new heading, Nua’ta retries failed braces, Sheva’s braces at −1 and boards at +1. Flag assignment provisional.
18 Dec 1390 · Chapter I trial commanders follow their hull, not their position. #145 moves Ry’zon’s entire ship to the chosen slot; #149 gives each Empire Hero one independent retry.
18 Dec 1391 · Private duel seat shortcut in Fleet Duel. Keep recovery first. Joining still needs same party, host settings and fleet choice. Return to host list on a stale invitation.
18 Dec 1392 · Private reconnect: when matching opposite captain records are in-room but party membership is lost, title REJOIN opens party recovery directly. No automatic party action; normal RESUME still needs matching party and valid fleets.
18 Dec 1393 · #150 trial: replace generic rosters with Mantis infiltration and orbital guard, choose entry edge, L’ikei first. Dockyard remains proxy, not an approved mission.
18 Dec 1394 · #150 trial: security guns asleep until detection and failed override. Check once per defending turn. Show status on orbital names and record the rolls.
18 Dec 1395 · #150 choose hidden warp entry or edge. Marker free on initial arrival; normal speed thereafter, surface facing chosen point from following phase. Dive failure on 4+ prevents further dives.
18 Dec 1396 · #150 trial: visible base contact at attacker End holds the Mantis through next attacker End. Then sail off any edge alive while dockyard survives. Lost contact cancels hold.
18 Dec 1397 · Creator replaces alternating default with solo-style Standard. Captain A movement/fire then B movement/fire; commit damage before reply. Existing alternating, simultaneous and homebrew books unchanged. Mission first; Clash size and Fleet Battle length on setup. Confrontation duel uses the missions.js long-edge VP brief on compact duel table with ten rounds, not full solo deployment.
18 Dec 1398 · Duel fleet list selection now mandatory after faction like solo; only compatible fleets offered, custom and default independently visible.
2026-12-18 · 1399 creator requests full catalogue for multiplayer. Shared solo list, fan build gate unchanged. New picks use distinct shared variants, Standard first side and scaled deployment where available, capped at ten rounds, unrated VP. Not solo scenario automation.
2026-12-18 · Duel Convoy: defender moves first in Standard, two five-ship freighter groups, cargo VP plus normal losses. Last cargo ends action; 10 round book cap retained.
1402 · Fleet Duel Blockade Run: host escapes north, seeded first captain and guest thirds, six rounds and escape VP. Scaled equal-point adaptation. Catalogue parity work continues; no release.
1403 · Line Breaker duel: five Bulwarks in one fixed command. Host wins only with all five destroyed and a capital through gold, either order. Guest defends through ten rounds. Build adaptation.
1404 · Rescue duel draft: guest flagship centre, guest first in Standard, home short edge or double loss to host. Highest fleet VP wins.
2026-12-18 · Creator: replace fixed duel caps and 4/10 buttons with solo’s 1–99 or no limit. Hosts set, guests read; Quick Play pairs like limits. Preserve mission defaults, alternate generic 5, Standard 10. Objective endings still apply.

2026-12-18 · Creator removed Quick Play from multiplayer: join lobby already serves this purpose. Keep public and private host/join and private recovery.
2026-12-18 · Standard: captain turns, free group selection in movement and fire; edit until End Move / End Fire. Retire multiplayer-only alternating locks from new games. Preserve old book IDs and optional simultaneous play. Solo unchanged.
2026-12-18 · Standard resolves edited command groups in first-order sequence, then untouched defaults. Store phase ranks per captain for deterministic recovery. Empty public list offers hosting directly.
2026-12-18 · Duel 1412: replace cycling movement orders with direct choice. Reset group removes its current draft and priority; CAP assignment via target buttons, friendly hulls select. No change to battle rules.
2026-12-18 · Duel: explicit ship target replaces saved split for that group. Back preserves prior split; nearest preserves bay and torpedo choices. R cycles live groups, X cycles wings. Keyboard alongside pointer.
2026-12-18 · Private duels: host selects an existing Spawn captain in this room. Reciprocal player references for new seats instead of party gate. Old records retain party requirement. No password.
2026-12-18 · Private setup before reservation. Closed to everyone until host picks a Spawn captain in this room; named recipient can enter from title.
2026-12-18 · Share ordnance geometry and risk across solo and Sharp without changing odds or rolls. Touch: make the contextual Actions drawer available in duels as well as solo; direct buttons and gestures remain.
2026-12-18 · First scenario registry entry: Convoy muster, deployment, cargo, end and report. Reuse the same cargo VP calculation in Fleet Duel, no scoring change intended.
2026-12-18 · Line Breaker: use one calculation for platform losses plus capital escape in both modes. Existing solo variable counts and duel standard count retained.
2026-12-18 · Rescue uses a common first-turn restriction and double-value adjustment while preserving each mode’s regular VP calculation.
2026-12-18 · Grouped XR setup and results by mission. No intended rule changes. Preserve existing beacon contact tolerances across modes.
2026-12-18 · Shared blockade stations, breakthrough and escort awards; moved siege and navigation muster into mission hooks. No intended balance change.
2026-12-18 · Centralized Cruiser Clash and Chance Encounter fleet restrictions. Preserve Tyranid exception and flagship costs including fittings.
2026-12-18 · Move deployment and objective rules into scenario records, retaining existing timing, thresholds, surrender paths and solo scoring.
2026-12-18 · XR setup: group existing starter, entry and role choices with scenario records. Keep Parol reserve budget, mine award and reinforcement scoring together. No new ruling.
2026-12-18 · Fan scoring: preserve existing cargo losses, escape divisors, captures and command bonuses in shared sheet awards. No approval or change to source status.
2026-12-18 · Shared claim ledger for moon, wrecks, codes and related objectives. Retain surviving-wreck requirement and specific award amounts.
2026-12-18 · Fan objectives: share exit directions across AI and movement, retain selected-edge tolerances, separate early stops from victory, draw and normal VP fallback. Preserve cargo thresholds, report wording and draft status. No intended gameplay changes.
2026-12-18 · Sharp mission movement: use each sheet’s named tactic with live position and table size during forks. Retain existing positional weights and additive card priorities separately from the actual scoring rules.
2026-12-18 · Task 0 · Fan setup: the current chapter selects the fleet, field, deployment and initiative. Keep printed roster overrides after custom selection, campaign transitions, draw order, historical names, late zones and Standard-only flags. No intended gameplay changes.
2026-12-18 · Task 0 · Preserve mission timing, scores, seat labels and setup rolls. The dock and its guns carry different jobs through muster even on identical hulls. Hostage/colony checks return facts to commit at battle end. Chance Encounter reports a verdict, not playback commands. No rule change intended.
2026-12-18 · Task 0 · Destroy the Docks still accepts the same asteroid sites and taps. The mission owns placement legality, the table owns the gold stars and their cleanup. No change to scores, deployment, timing or controls.
2026-12-18 · Task 0 · Reuse slowest-ship thresholds for patrols, contacts and docks, retaining support and retry modifiers. Declare reinforcement, pre-service and post-clearance jobs separately. Keep triggered entries ahead of contacts, stations and optional reserves. The engine owns marker graphics; missions request random choices and marker updates. No rule, mode or eligibility changes intended.

18 Dec 2026 · Task 0. One roster recipe supplies previews, starting fleets and fixed-preset validation. Keep Thebes editable within its escort and point limits, Light order-sensitive, and Warp Rift 28 insensitive to squadron order. Keep each template separate from the player's editable copy. No intended changes to lineups, points, commander choices or rolls.

18 Dec · Task 0: search, boarding, prize capture, withdrawal. The active sheet owns the boarding mode, flight variant, early penalties and escape exceptions. Public search orders never consult a hold’s contents. Sharp, end conditions and reports use the same number of wins and capital ships. Preserve distinct restrictions on voluntary disengagement and crossing the table edge. Saved prize checks read the saved mission, not the active table. No rule or training change intended.

2026-12-18 · Task 0 · A position belongs to its own table. Editor and restore share hull, marker, formation and mission constraints. Validate against the saved dimensions without installing that battle; only load a valid position. Use the actual Guidus squadron sizes, Slot contact rows, prototype choices, Hive bay cap and Scavenger cache count at creation and validation. Keep the existing save format, choices, rolls, point values and draft gates.
2026-12-18 · Creator via Claude · INFO on scenario choice and live table, one local scrollable reference card in both modes. Only printed ending and victory wording with publication credit, not the active ruleset, the chosen turn limit, or a promise a duel implements the printed mission. Missing printed victory conditions get only the marked ruling from the ledger where available. No pause, captain sync, scoring change or new eligibility. The local Fleet Battle is not a printed XR scenario. The printed Convoy (pp.94–95) and the tournament Convoy (p.120) must stay distinct.
2026-12-18 · Architecture / training recovery. Campaign series and chapters declared together for filters, picker and episode selection. Simulation setup reports the scenario it actually launched so a legitimate chapter isn't rejected as a different battle. Validate the finished key against that handoff and the eligible pool. Normal scoring, turn caps, selection and scenario eligibility unchanged. Live tuning keeps its isolated copy.
2026-12-18 · #102 owner ruling, BFG Magazine 13. A failed warp rift test destroys Soul of Hate; no normal end-of-game return die or disengagement. Apply to older saved lost states as well. Gate entry stays distinct. The Imperial win is unchanged; ship state and narration now agree. The running training copy predates the ship-state fix; it already awards the Imperial win.

18 Dec 2026 · #141, #146: replace Orca aliases and lance-based marker fire with named counters. One source for direct weapon dice, movement and jinx. Normal fire stays in E at 6+, Barracudas use their own 5+ shot; keep firing and movement under the scenario’s control. #150 warp contact is untargetable while hidden. Drafts only.

2026-12-18 · Special ships, architecture 0. A single experimental drive handles #77/#79/#143/#150. The mission selects the deployment window; the hull grants the ability. Hidden contact remains off-table for combat, can move again or emerge to a chosen heading. A broken drive on emergence now costs disengagement VP without removing L’ikei. Separate deployment interpretations logged in audit/savi-guesses.md. Drafts excluded as before.
2026-12-18 · Special ships / architecture. Cat and Mouse preset: pick a Diasporex wing, including two cruisers, scouts and fitted Terran escorts (Warp Rift 15). Replace the old post-muster Firestorm/Sword swap with actual classes from roster through display and replay. Keep the 25% draft ceiling, centre deployment, first turn and withdrawal threshold. Separate custom trial, no eligibility change. Source interpretations logged.
18 Dec · Antioc II now offers Planet Killer’s eight-hit Fra’al prize instead of the ten-hit pirate. Existing saves keep the old hull. Normal pirate unchanged. Ether dice bypass shields, overload before lance absorption and do not reroll. Rulings in master ledger.
18 Dec · Guidus P-481 now musters a Goliath forge tender from its own profile, not a renamed heavy transport. Old saved tenders remain readable. Printed ship data from Magazine 4 p12 and Magazine 18 p5; existing contact interpretation retained.
18 Dec · Centris Bloodlust musters directly as a Hellfire, no Hades substitution. Magazine 18 uses 295 for this encounter vs Annual 2002 p60 generic 285. No alteration to historical point discrepancy or eligibility.
18 Dec · #97 Stolen Goods · Revival p21 launch bay all round, remove inherited forward-only arc on this fit. City profile owns the squadron cost, decks, tracking and model; XR city unchanged.
18 Dec · Owner ruling per 7888612 supersedes Lunar proxy in Centris, Bairsten Prime and Belis Corona: Aegis is 180 points with FP8 batteries per flank and S8 torpedoes. Eight tubes, eight macro ports per flank, no lances. Lunar chassis and 30 cm range still provisional. No new list access.
18 Dec · #97 replaces XR stand-ins and two surplus Swords with Warp Rift 17 historical ships. Armed holds retain the secret D6 selection. No change to normal expedition lists.

18 Dec · Falling Down dev starts at belt ambush rather than generic fleet pick. Fixed even muster with provisional Tau fit, double boarding hulk VP, edge withdrawal only. See audit/savi-guesses.md.

18 Dec · Falling Down trial swaps Phase III for Fanatic 75 profiles and fittings. Direct IA III match unresolved.

18 Dec · Revival paired bays use one order with separate side damage. Ly’tan opens Mission Ten with three usable of six.

18 Dec · Revival Protector II/III and Phase III Emissary launch damage follows dorsal location, not unspecified bays.

18 Dec · Revival pp10–11 emissaries: dorsal Barracuda deck, Marauder salvo loses only damaged mounts.

18 Dec · Marauder advanced missiles enable exclusive low orbit bombardment ignoring shields. Ordinary barrage unchanged.

18 Dec · Marauder full strength reserve headings for 7, 5+2 or 3+2+2 before launch. Damaged banks still combine.

18 Dec · Marauder split trial: previously combined below seven, now offer intact remaining banks if full surviving output. Track launch clearance per pair so a third lane does not collide at origin.

18 Dec · #56 Barrage: Sharp prioritizes a clear one-run Reliquary shot before guns and craft; uses combined barrage.

18 Dec · #56 automatic orbital heading: instead of the capital broadside default, nose toward the surviving Reliquary for the forward missile banks. Human helm unchanged.

18 Dec · Barrage replaces rectangular Chaos area with shared orbital band for chart, table, human and AI placements per p22; dimensions provisional.

18 Dec · Revival Advanced Missile System: barrage is the payload, not the drive. Preserve normal Tau steering and drive attrition instead of a straight 30cm run.

18 Dec · Barrage ground models distinguish unarmed Reliquary and trial surface battery. No combat changes.

18 Dec · Silent Strike #93 · Dedicated silo and battery geometry for four connected supply depots. Combat unchanged.

18 Dec · #93 patrol centre now follows map arrows provisionally, replacing corner anchor.

18 Dec · Silent Strike Tau guns now target own hulks under existing friendly wreck policy per Revival p25. No nearest-target change.

18 Dec · Silent Strike full-width asteroid collision and sight belt, matching flank strips, superseding ellipse and mismatched entries per p25.

18 Dec · #93 Starking previously free. Charge XR Ld8 two-roll package including extra reroll, preserve printed title and penalty.

18 Dec · #93 Revival p17 and p25: Custodian requires 1500, Wardens require hooks. Replace illegal preset with three Protectors, one standard Emissary and two Castellan triples. Printed fleet list 125 for Emissary here, not shared 130. No optional Tau commander. Reconcile both in-battle totals after command assignment.

18 Dec · #93 Silent Strike · Equal points standing ruling supersedes unequal default. 995 each: 500 patrol + Mars 260 + command 75 + 3 Cobras and 2 Firestorms 160. Full Navy retains 1490 under printed cap.

18 Dec · #93 Put Equal first; charge Starking at muster rather than deployment so the opening tally reflects the fitted fleet.

18 Dec · #93 Revival p17/p25 optional boarding wing trades Emissary 125 for Sheva’s 75 plus Castellan 50. Both 995. Uses existing brace and boarding modifiers.

18 Dec · Chapter hunter cadres · Tas’ka combines separate touching waves before movement, retaining craft and origins. Three other ships maximum. Revival one-bay Protector cannot pool separate wings.

18 Dec · Chapter I, fleet-list-pdd special characters: Survival Instinct “may re-roll” replaces forced free brace retry with choice. AI takes it, decline accepts failure. Never spend a fleet re-roll after retry.

18 Dec · #56 Barrage · Revival p17 Ambush Specialist previously absent. Nua’ta deploys openly: improved enemy critical checks turns 1 and 2. Count his 90 points on refitting.

18 Dec · #56 fixed muster: skip discarded builder step before printed roster override.

18 Dec · Local captain included in unit display; only separately itemised fleet commander deducted.

18 Dec · #79 and 70511: move named Marauder fitting from placement to muster. #79 has separate captain pools and early critical bonus. Chapter I uses the free brace retry instead. Shared Revival command setup also handles #56.

18 Dec · #77 Hunter-Prey: map deployment replaces generic roll. L’ikei may redeploy up to Mantis speed after placement, then Tau first. Preserve heading and movement allowance. Include captain in group.

18 Dec · #77 Hunter-Prey: generic terrain replaced by nine D3+1 sectors; sight/fire blocked separately from physical hazards. 10cm slowdown supersedes blast slowdown, sun disabled. Chart now holds 36 terrain pieces.

18 Dec · #77 Hunter-Prey · generic VP replaced by printed destruction, escape or successful offensive raid/boarding objectives, evaluated only on exit/destruction. Both marked edges count; both/neither draw provisionally.

18 Dec · #77 Hunter-Prey: replace provisional turn-two lockout with start of first movement after fixed deployment. Emergence failure is VP-only, not a physical exit.

18 Dec · #77 dense nebula course hint previews distance under the existing speed cap, stopping at contact when already past the shortened cap.

18 Dec · #77 staged course shows dense cloud distance, projected hull stops at predicted endpoint. No rule changes.

18 Dec · #77 AI evaluates projected nebula position and swept path for standard ship courses, escape bonus and lock-on; keeps original course for movement. No training restart.

18 Dec · #77 #76 #93 defender captain and hull now declared in setup rather than conditional defaults. Same pricing; Veliaz Ld9 one reroll and DuPouzin Ld8 two per Revival mission texts.

18 Dec · #77 first actual boundary crossing determines escape on diagonal orders, not the off-board destination.

18 Dec · Task 2: materialising daemonships now rank with the same base speed bonus as at round start. No reranking of existing units.

18 Dec · Task 2 solo: one draw at a time, starting pools doubled once only in bag modes, contested redraw before replacement, force first in initiative. Standard stays default.

18 Dec · Duel flagship pools use the same bag multiplier as solo; initiative speed shared.

18 Dec · Duel bag commits a single activation at a time; deterministic reconstruction from order counts.

18 Dec · Task 3 Fleet Duel: captain books persist per-activation redraws, contests, admiral dice-off retries and force-first choices. Apply costs once before resolving orders.

2026-12-18 · Owner #1190073: replace planned 10 min normal timer with optional default-on real 20 min per phase / 5 per alternate activation; both must pause. Prevent abandoned wins. Shared clock in captain books, separate from turn limit. Provisional expiry and resume policy in guesses ledger.

18 Dec · Timed duel recovery: same restoration for either entry; matching completed opposing book presents the outcome instead of reopening orders. No rating mutation from a notice.

2026-12-18 · Rated timed result on return uses the live Elo change once, retaining intervening results. Matching last captain books only; unrated missions excluded.

2026-12-18 · Duel recovery keeps 32 compact timed results per captain separately from current orders; exact pair, opposite seat and same setup only. Same-room delivery.

18 Dec · During mutual pause signal loss no longer forfeits after 60s. Remaining captain may resume with full grace, unchanged clock balance. Explicit concessions still stand.

18 Dec · Redraw and contest decisions share the activation budget per captain. Switching sides cannot erase expiry.

18 Dec · During duel clock catch-up, wait for matching orders before enabling decisions. Returning to duels retains the book.

18 Dec · Alternate duel movement hits: roll mitigation once at contact, hold hull deduction to shared End. Standard immediate.

18 Dec · Duel replays carry unresolved hull losses on movement frames, cleared once settled at End.

18 Dec · Held hull counts toward lethal hit attribution, not reduced firepower. Later overkill cannot replace that credit.

18 Dec · Brace saves consume hits in resolution order. Credit follows the unsaved lethal hit, never displacing lethal held damage.

18 Dec · Show resolved alternate firing losses with movement losses immediately before shared End in replay; brief END track on live labels.

18 Dec · Both duel bag modes: separate gold/violet remaining dice and used activations. A redraw or contested decision does not consume a second group.

18 Dec · Solo bag readout: die count excludes current draw; used is completed units this phase, never passes or redraws.

18 Dec · Adjusted duel passes follow solo: only Pass consumes spare dice, not acting on a bonus draw. Sequence and timer window advance only on completed activations.

18 Dec · Adjusted duels use solo’s rounded initiative gap. At 0.5 choose opening side each phase, at 1.5 or 3 grant spare dice as in solo. First choice is not a random draw.

18 Dec · Task 3 · Chaos Incursion and 13th Black Crusade editable duel formations: non-flag capital Aspiring Champion with one ship-only reroll costs 45 (Chaos §Secondary). +1 Ld, max 9. Initiative forces only its own ship, never a fleet contest. Local before fleet on force and special-order retry. Doubled only in bag modes. Bit 6 of fit byte, existing hull IDs <64.
18 Dec · New paired Dice Bag and Adjusted duels: colour assigns captain; captain picks any remaining live order group, after pass/redraw resolution, within the same activation window. Last group automatic. Old books retain seeded group assignment.
19 Dec · Initiative ties: first compare group Ld then admiral Ld then seeded tie, reversing all comparisons in shooting as solo does. Old paired books retain old sorting. No change to Standard or bag.
19 Dec · New paired Initiative and Adjusted duels follow solo roundRanks: keep opening ranks, exact ties and fleet advantage through firing, excluding departed groups. Force and bag choices remain per phase. Recovery rebuilds the snapshot by replaying movement. Earlier books keep their original phase calculations.
19 Dec · Newly paired duels follow solo on a tied force or redraw contest: fresh 2D6 and fresh admiral offers to the trailing captain while funded. Initial costs once only; same activation clock. Older books continue automatic tie resolution.
19 Dec · Editable Incursion and 13th Crusade duel fleets: cycle the existing fitting to choose Aspiring Champion 30 (+1 Ld up to 9) or Champion + RR 45 (ship-only). No new controls. Existing 45-point books unchanged; basic variant in unused rank bits. As solo, do not lower superior leadership.
19 Dec · Duel clearance: previously only committed orders survived reconstruction. Keep partial picks in the captain backup to avoid repeat taps after reconnect, never apply them as a submitted sweep.
19 Dec · Duel blast removal: checked buttons previously ignored repeat taps; allow undo while still choosing to correct a mistaken pick. The last required pick and Auto Remove still commit immediately.
19 Dec · Duel clearance drafts survive pauses and temporary loss of signal, not terminal clock results. No marker submissions while reconnecting.
19 Dec · Previously a first Leave tap carried over between active and paused duel screens. Reset it on clock votes and mutual pause transitions so resuming cannot leave a one-tap concession armed.
19 Dec · A first Leave tap previously stayed armed indefinitely on the same screen. My UI choice: expire it after five real seconds in play and mutual pause, independent of the match timer.
19 Dec · Five-second Leave safeguard uses the earlier of room and wall deadlines, not the frozen duel budget.
19 Dec · Leave used to carry across quick signal changes. Clear the first tap on loss, replacement, return or resuming a paused reconnect countdown; two taps still work while continuously disconnected.
19 Dec · Timed duels: previously a returning seat could clear an observed outage before checking its deadline. Resolve the earlier of clock expiry and reconnect deadline before rebind, keeping mutual freezes and existing clock-first ties.
19 Dec · Previously both captains had to tap Resume for expiry after both lost seats. A waiting captain can now settle an expired clock from matching reciprocal, active, unpaused saved windows and balances in the same room. Mismatches wait for reconstruction. No unilateral clock estimate or new disconnect deadline.
19 Dec · Standard expiry recovery: equal order counts alone excluded normal waiting captains. Accept the passive captain’s automatic one-phase lead only for the exact shared regular clock window, with the acting captain still unsubmitted. Other unequal states still wait. No clock budget change.
19 Dec · Task 2/17 · Previously recovered results changed Elo without counting the rated victory, and a transient menu message could be lost. Use the same deduplicated rating and win/faction path as a live duel, retain the unread verdict on the captain until Return to Duels, and accept a matching rival receipt while waiting. Unrated sheets stay unrated. No combat feats inferred from an absent board.
19 Dec · Fleet Duel clock arbitration. Previously each captain used a local wall reading and an exact timestamp tie could favour their own copy. Use the room's wall second for timed play, pause, resume, grace and recovery. For two live stamps on the current window take the newest revision then earlier start; for exact ties use one whole stamp in deterministic order, favouring the current running mask then earlier active expiry when masks and pause state agree. Different deadlines crossed in one update lose in order, not a draw. Conflicting offline saves still cannot award a unilateral victory. This does not move battle orders or scoring onto the server.
19 Dec · Task 3, solo all modes. Previously an Aspiring Champion could lend a local reroll after command loss. XR core Fleet Commander Re-rolls + Chaos Secondary: destroy the remaining local pool on loss, immediate in Standard or at shared End for queued damage. Never remove another officer’s pool or spend a dead commander's saved reroll on Force. Ship detail shows the remaining local reserve or loss. Epoch 211; frozen 210 pilot comparison stays separate.
19 Dec · Task 3 · Fleet Duel commander selection. Former two-rank toggle and two fixed officers replaced with standard solo command packages on the seven editable lists, including paid rerolls. Keep existing special-command exclusions, flagship rules, 1,000 total and bag doubling. Old legal packages encode identically. High bit in the first custom byte selects additional packages (Chaos: offsets 0–3 plus five basic Champion flags). Clash, fixed lists, solo play and training rules untouched.
19 Dec · Crusade exception: the Master with three paid retries leaves 875 for hulls, between the no-barge ceiling of 870 and the with-barge floor of 895 in five-group Fleet Duel. Do not offer an impossible build. Solo menu untouched.
19 Dec · Task 3. Armageddon Fleet Duel: instead of Navy-only, use the solo secondment check. Master (Ld10, 50, 0–3 retries at 25) stays on a Battle Barge, Admirals transfer only among Navy capitals. Resolve Marine raiding bonuses per incoming wave, not by the enemy’s first ship. No Crusade tactics or mixed escort squadrons. Existing command and ship identifiers retained.
19 Dec · Task 3. Previously only Chaos offered a purchased local retry in editable duels. Navy ★ now assigns a Strategic Commander to a capital or escort squadron, including its own Force First option; S retries kept apart from fleet ↻, only doubled in the bag modes. First escort bears the cost, Ld and retry; admiral cannot move onto another commander. See provisional readings in audit/savi-guesses.md.
19 Dec · Owner: SINGLE PLAYER and MULTI PLAYER, same rules. Replace the Fleet Duel display name but retain existing replay tags and saved books. Standard Gothic/Bastion/Armageddon secondary commanders now use shared prices, retry entitlement and Ld cap. Officer fittings on a standard formation translate to and from the compact representation on copies. Not a replacement for the two-seat match protocol. Existing restrictions on special formations and scenarios still apply.
19 Dec · Owner wants the single player game in multi player too. The host uses the ordinary scenario chart before confirming network options; both captains use the single player builder for normal matches. Preserve actual shared equipment and formation choice through a versioned match roster and backup. Old compact books remain readable, no new simultaneous order option. Host clock and player-dependent controls remain, not campaign effects or the AI. No change to publication or the separate Sharp study.
19 Dec · Cruiser Clash now uses the common muster view too. Store the captain's selected groupings, validate each hull via the single player Clash roster, match cruiser count against host size, disallow officers and refits, and retain the special Tyranid build allowance. Keep compact Clash books readable.
19 Dec · Mobile planning: use one preview position and facing for the ghost ship, arrow, blue firing arcs and eligible target rings while dragging and after choosing a heading. Panning and zooming aren't courses. Multi Player draws the same blue sectors on the chosen group's drafted course. No combat changes.
19 Dec · Previously automatic facing for manual deployment → user request for ship rotation. Tap a legal spot to preview, turn by 5°/45°, centre to reset, tap to reposition or DEPLOY to commit. Scenario-mandated directions remain; shared directions bind later placements. Multi Player takes group facing offsets before pairing and restores them with the captain's book. Zero is the old default.
19 Dec · Creator: Chaos commanders optional under 750 points, mandatory starting at 750. XR07. Instead of hiding none behind the last rank, show REMOVE for optional command and release automatic command when trimming below threshold. Keep intentional choices, campaign officers and scenario-specific requirements.
19 Dec · Owner: previously editable enemy strength had no achievement floor. For a 1000-point enemy allowance require at least 900 at muster to prevent farming. Other caps unchanged; no change to battle or campaign rules.
19 Dec · Multiplayer parity: accept five more single-player weapon fits through the same validator and profile. Append only to preserve existing formation indices.
19 Dec · Let captains open and correct non-campaign draft fleets before multiplayer validation. Include owner defaults by name from Single Player; edits work on a copy. No change to submission or order limits.
19 Dec · Owner report: cannot confirm after Lock On. Touch fixed paths now wait for confirmation at the helm, preserving heading, distance and undo regardless of arc visibility.
19 Dec · Owner requested movement highlight audit. Gold shows on-table reach with base clearance and moved squadron range, not disengagements. Fixed headings are centreline strokes. No movement rule change.
19 Dec · Two-turn preview: initial gold sector describes the first tap with the second pivot reserved if available. Gold dots show on-board legal finish positions for the selected dial's 5° trims. Use current table bounds for intermediate pivots. Turn 2 still opens first when available.
19 Dec · Multi Player uses the Single Player Shroud weapon fitter for Khopesh and Cartouche; append IDs without changing earlier captain books. Report all remaining unsupported upgrades together.
19 Dec · Multiplayer Nightmare Field follows Single Player nightmare(): optional 20 cm projection, leadership and formation order effects, enemy flight sweep. Store target in the high byte of a firing order when not aiming at a wave. Explicit wave aim takes precedence.
19 Dec · Bloodswarm raids opt in with the non-carrier fire toggle. Use the selected enemy group or nearest exposed target, within 10 cm at resolution. Apply +1 after the multiplayer raid roll. Shared Dynasty fleet can now transmit all five fits.
19 Dec · Nightmare Field is independent of guns and wave priority. Reset clears both. Old firing books keep their high byte. When waves need that byte use a separate saved projection index by phase and group.
19 Dec · Both battle screens share helm controls and phase button styling. Multi Player selects ships and targets on the table or from named lists, not two permanent strips. Keep clock, pause and simultaneous state transport independent.
19 Dec · Multi Player plots movement from the table with Single Player turnSpan and newBearing; course records per group and movement index accompany confirmed orders. Old books without paths retain preset playback. Failed special orders use ordinary movement limits.
19 Dec · Multiplayer custom groups no longer stop at five. Use the deployed fleet width (minimum five), including sunk groups. Keep 6/7 for wave modes, with extra ship, CAP and initiative choices in a separate saved column. Legacy five-group records keep their layout.
19 Dec · Optional Text Movement in Gameplay for both helms (off by default). Type cm and L/R degrees per leg, extra distance and angle for Come to New Heading. Validate before confirmation, reuse current plotted path and shared order format. Special free movement and staged drives retain their controls.
19 Dec · Shared look, controls and fleet editor are the target. Both helms use staged numeric sail inputs with heading before distance, solar limits and final pivot. Solo drive uses its existing 20 cm stages. Shared builder tabs use one faction rendering, with Library instead of editable opponent in multiplayer.
19 Dec · Use solo thrust dice for new shared battles with both books opted in. Keep prior dice stream for saved games. Necron boosted distance multiplies the die by ten. Shared orders resolve after submission, not before course entry.
19 Dec · Shared Necron typed boost records conditional turns at 20 cm marks before rolling; preview uses maximum thrust, failed orders go straight. Solo boost prompts after roll.
19 Dec · Creator wants the solo flow. Replace required rules/faction/list/roster steps with scenario → shared editor → lobby. Optional match options from scenario; guests inherit host settings.
19 Dec · Public/private roles → scenario (join selects an advertised scenario) → shared fleet, faction and subfaction editor → battle once paired. Reserve a private rival at role selection, never after fleet setup. Keep explicit custom map consent.
19 Dec · Guest used to join only after editing. Now host acknowledges one guest before fleet selection so the guest can build for that scenario; Back frees the seat, Ready submits the fleet. No battle clock while choosing.
19 Dec · Creator: remove Multi Player pre-map Rotate. Once the map and formations exist, select a placed group and use solo bearing controls. Deploy locks fleet headings before movement. Preserve fixed headings and old books.
19 Dec · Owner: remove extra Options page. Host changes clock, mode, cruiser count and available map directly on the scenario screen.
19 Dec · Replace fixed 1000 on agreed-point battles with shared presets and role allowances. Fleet Engagement keeps compulsory division headings. Fixed forces unchanged.
19 Dec · Daemon Blockade uses half vs agreed minus 100; 90165 uses 750–1250. [Point and orientation notes](audit/scenarioBearings.md) separate source from implementation.
19 Dec · Multiplayer Fleet Engagement replaces generic positions with formation choices and the solo A–D division arrows. Automatic spacing remains an adaptation.
19 Dec · Creator replaces cycling point presets with − / + and a 100 → 500 → 50 → 100 stride in both scenario screens. Retain scenario bounds and two-choice tournament totals.
19 Dec · Multi Player replaces automatic positions with map taps and per-group Deploy. Keep scenario bearing locks independent of placement. Simultaneous private setup, shared reveal.
19 Dec · Creator override: separate Merchant and Protector selectable hulls both ways in both editors, including Clash and refits. Shared allies remain. No rewriting authored mission forces or old books.
19 Dec 2026 · Creator found Normal and Hard too similar. One Hard choice now uses former Very Hard, including Watch per fleet. Preserve former search exclusions (alternate activations, Docks, Hidden Contacts); bench pilot identities unchanged.
19 Dec · Diversions 90004: when eligible to board Metis, Crowe AI prioritizes the capture objective instead of ordinary damage valuation, as in alternate activation. No change to combat odds or victory rules.
19 Dec · Supersedes automatic Crowe boarding. Standard evaluates gun/boarding splits at contact; alternate considers acting ship plus committed allies. My AI weights: capture 1, salvage draw ½, deferred capture discounted by half. No change to rules.

19 Dec · 80102 is not a two-sided scenario. Exclude from future Sharp duels and new learning exports; historical scenario indices and existing recordings stay intact. No change to current run.

19 Dec · Future Sharp duels and learning exports also hold the 19 print/generic trials listed in audit/printTrials.md. Reopen by verified sheet, no historical rescheduling.

19 Dec · Retrieval draft: ordinary VP replaced with possession, nobody holds = draw. Searches, handoff and theft in build room only. Training hold remains.

19 Dec · Quit mid-playback; record live cues instead of only inferring damage sounds. No change to battle outcomes.

20 Dec 2026 · Perimeter #90006 held draft: replace ordinary VP with Warp Rift 28 pp18–19 loss points and explicit hulk outcomes. Without a hulk the trial is partial, never assume a +2 defence. No normal VP tiebreak. No release or training change.

20 Dec 2026 · Dev drafts only: salvage actions (90006); egg count, orbital points, contacts and harvested points instead of standard VP winner (50406,60026,90169,90402); alternating blind wrecks and route searches in Retrieval. No changes to launch or eligibility. Open readings in guesses ledger.
20 Dec · 80102 practice draft: first cruiser, scatter facing, six solo asteroid waves, undamaged survivor plus kill required. No campaign changes. See guesses.
20 Dec · apply solo defender gaps to duel placement on its 12×8 display board (180×120 cm), including Alien Intervention 10 cm both modes. XR L370,516,651 in deployment index. Keep same-group exemptions. Existing battles not retroactively repositioned.
20 Dec · Creator: other Imperial battlecruisers use Mercury's step, midsection, bridge and thrusters, retaining their weapons. Dev Ship Models → Index → faction → class → ship for Imperial, Chaos, Eldar, Orks and Rogue Traders. Tau by Protector, Merchant or Allied Auxiliaries only. Necrons, Dark Eldar, Space Marines and Inquisition go directly to ships.
2026-12-20 · Creator: Dark Eldar now use gallery class sections rather than a flat list, like Imperial.
2026-12-20 · Creator: Space Marines now use class sections instead of a flat gallery list.
20 Dec · Imperial cruisers share battlecruiser hulls without dorsal guns. Avenger replaces flat grand cruiser sculpt with a Mercury-derived hull at +25% beam, +20% height, five drives, conventional bridge and two banks of eight twin mounts on each side. Both prow fits. No profile change.
20 Dec · Creator requested shorter Avenger bridge. My pick: lower tower by a third above deck, retaining hull depth and gun decks.
20 Dec · Creator: add hull depth around Avenger batteries, no protruding gun boxes above or below. Applies to standard and torpedo fits.
20 Dec · Avenger: continuous armour to drives, both fits. Creator requested another slight tower reduction; my pick 59% of original above deck instead of 67%.
20 Dec · Creator: spread Avenger outer drives and match centre diameter to all four, both fits. My pick: offsets ±.805 instead of ±.69, radius .484 throughout.
20 Dec · Approved Avenger hull used for Exorcist (upper hangars) and Vengeance (upper lances), including torpedo versions. Lower twin guns retained.
20 Dec · Vengeance both fits: replace oversized upper lances with Lunar-sized barrels per creator; preserve lower row and Avenger hull.
20 Dec · Navy escorts: exclude bridge when comparing length, beam and depth. My art target near 8:1 length to deck width and 1:1 width to depth, preserving slimmer destroyers.
20 Dec · No dorsal lance step on Imperial grand cruisers; no dorsal lances. Remove on both fits of each.
20 Dec · Creator: slide Imperial grand cruiser bridge and antenna aft as a unit. All six fits, antenna near aft edge of engine casing.
20 Dec · Escort drive and gun rings: cancel uneven transverse scaling so circular parts stay round.
20 Dec · Imperial grand cruiser bridge: creator requests two illuminated glass rows, double only the support directly under the projecting bridge wings. Keep cap and hull scale.
20 Dec · Imperial cruisers, battlecruisers and grand cruisers: creator reference image-u1d4u2bjp. Paired swept wings carrying forward-facing cylinders interpreted as retro thrusters. Visual only.
20 Dec · Per creator, both retro wings moved aft together to the drive housing on all 21 Imperial variants. No change to armament or movement.
20 Dec · Imperial retro wings: plain hull finish, no contrasting stripe panels or bands per creator. Aft position and nozzle details unchanged.
20 Dec · Lower retro wings below slanted side panels on regular Imperial cruisers and battlecruisers per creator. Leave grand cruiser mounts unchanged.
20 Dec · Grand cruisers: lower both aft retro mounts clear of the slanted panels on all six variants per creator. No shift along the hull.
20 Dec · Grand cruiser underside: creator spotted cone tips embedded in armour. Seat eight cones on short mounting posts below the plating, retain retro wings. Visual treatment only.
20 Dec · Creator supersedes lowered retro-wing decision. Delete five slanted plates each side; align both retro barrels to the centre of the main drive array, keeping their aft station. All 21 fits.
20 Dec · Imperial escort exhausts match the capital ships’ orange per creator; windows keep their original colour.
20 Dec · Imperial escorts: capital-style metal barrels and torpedo mouths, Firestorm lance hung under prow like a nova, no luminous tip. Cosmetic only.
20 Dec · Escort dorsal cannon silhouette supersedes lance-like sleeves: original battlecruiser macro drum, short plain barrels. Church bridge on seven escort fits, not grand cruisers. Retain Firestorm lower lance.
20 Dec · Creator flagged matching Sword and Firestorm. Sword gets a wider armoured bow, buttressed shoulders, twin-spire command chapel. Visual only.
20 Dec · Sword bridge lifted on a taller armoured support to clear both dorsal guns. No cannon changes.
20 Dec · Sword bridge correction supersedes lift: original height, omit lower middle chapel only. Keep flanking towers and upper span.
20 Dec · Sword: join the side towers in one central bridge, no separate lower chapel. Keep windows clear of guns.
20 Dec · Sword: compact bridge with inset octagonal steeple, no full-width pyramid.
20 Dec · Sword: keep central bridge, shorten spike; stepped aft command deck and side galleries.
20 Dec · Sword side windows reduced to clear steps; front windows unchanged.
20 Dec · Sword: square-section spire and lower pointed caps over side and rear galleries. Keep central height and window clearance.
20 Dec · Creator approved Sword bridge and requested same on Firestorm. Both share the five-spire gallery bridge; hull and weapon differences remain.
20 Dec · Sword and Firestorm: clean red prows with ivory band, no orange lines.
20 Dec · Creator: Imperial Havoc shares Firestorm hull and bridge, one dorsal triple gun, replace underslung lance with single cannon. Model only.
20 Dec · Falchion matches Havoc including triple dorsal mount, one short underslung torpedo tube replaces prow cannon. Visual only.
20 Dec · Torpedo visuals: replace launcher turrets with dark recessed mouths in prow armour per creator references. Preserve nova cannons and actual weapon rules. GLB rebuild: apply bore.py after retro.py.

20 Dec · Trade Pinnace: include its two prow tubes in the flush-port pass (tradePinnace in rules.js).

20 Dec · Extend flush torpedo ports to Ork armoured brows and orbital torpedo defence; keep ground missile silo distinct.

20 Dec · Creator: Cobra and Viper smaller than 5+ Imperial frigates. Shared destroyer mesh including sensor Cobra now 10% shorter and 8% smaller across and vertically (art choice); existing 4+ armour unchanged.

20 Dec · Creator replaces my 10% length reduction with 20% off original size uniformly for both Cobras and Viper (4/5).

20 Dec · All seven Navy escort variants: plain swept retro wings beside the engine bank, nozzles facing forward level with main drive centres. Preserve destroyer scale.

20 Dec · Creator: both Cobras and Viper share the five-spire frigate bridge at destroyer scale.

20 Dec · Creator: all retrothruster mouths black and unlit, main engines orange. Avoid simultaneous firing appearance.

20 Dec · Imperial battleship art. Creator: 1.5× cruiser length and 12 stations, two decks a side vs Mercury’s eight stations. Use Grand hull bridge and drive, keep cold retro nozzles. Equipment per Navy and Mechanicus XR. No changes to weapons or battle bases.

20 Dec · Creator replaces flat Avenger command decks on Imperial battleships only with Mercury-style cathedral bridges. Both window tiers must sight forward above the highest lance. Hull length, gun rows and rules preserved.

20 Dec · Imperial battleships: second dorsal mount now at the rear of its step, keeping the other two, deck and bridge fixed. Visual only.

20 Dec · Creator: centre the aftermost dorsal mount on its own upper step. Middle remains at the back of the lower step, forward mount unchanged.

20 Dec · Imperial battleships: trim unused forward length of the middle step and brass lip, keeping aft seam and all three turret positions fixed.
20 Dec · Close the unwanted notch between rear dorsal platform and bridge foot on Imperial battleships. Keep turret and bridge positions.
20 Dec · Raise Imperial battleship drive casing level with the upper lance step, lifting the top two exhaust assemblies intact.
20 Dec · Creator wants extra battleship drives. My layout: seven in 2–3–2, smaller outer pair in middle row, unchanged five and unchanged speed.
20 Dec · Battleships: replace uneven auxiliary pair layout with a regular hexagon of six full drives around one equal central drive.
20 Dec · Battleships: both retrothruster wings and black mouths align with the new centre drive of the hexagonal cluster.
20 Dec · Creator: Apocalypse, Oberon and Emperor (including shared hulls) show their 15 cm speed with five drives in an X, omitting the uppermost and lowermost engines. Other battleships retain seven. Art only.

20 Dec · Creator: on Apocalypse, Oberon and Emperor move both outer rows equally away from the middle for a taller X. Centre drive and wings fixed.
20 Dec · Battleships: navy drive casing replaces brass roof at unchanged deck height. Both side window rows fit between towers.
20 Dec · Creator prefers battleship bridge silhouette. All seven Imperial escorts replace their five-spire chapel with the Apocalypse vaulted nave, paired tall side towers and smaller aft pair, double windows and escort-sized footing. Destroyer reduction retained.
20 Dec · Orange crossing upper towers: blend continuous brass and luminous bands into navy structure on 15 Navy cruisers/battlecruisers; retain individual arched lights.
20 Dec · Art choice from Armageddon feedback: raise forward arches .29 model units for visible clearance, same lift for cruisers. Visual only, creator verdict open.
20 Dec · Imperial light cruisers: 75% Tyrant length, six station bays instead of eight. Use raised bridge, main and retro drives, fit lances or hangars instead of guns where applicable. Visual choice: slightly slimmer beam and height, retain matching prow armament. No stat changes.
20 Dec · Supersedes 75% length: six half-width single-barrel gun boxes, compact launch and lance bays. My length pick 63% of Tyrant (16% shorter than previous), keeping beam, height and prow weapons. Visual only.
2026-12-20 · Creator correction: Imperial light cruisers only, overall beam 75% of Lunar (was .30208, now .27051); keep compact length and height. No change to escorts or battle rules.
2026-12-20 · Oversized light cruiser bridges (creator feedback). My pick: reduce chapel height above plinth by 40%, width by 28%, length by 37%, retaining paired towers and arched windows. Art only, awaiting creator verdict.
2026-12-20 · Light cruiser dorsal guns: my art choice, twin boxed housings on brass bearing races at 2.36 instead of 3.27, optional single lance at .918. No armament changes. Awaiting creator verdict.
2026-12-20 · Creator: no raised second weapon deck on light cruisers. Remove inherited step even on Dauntless; optional Mechanicus lances retain only a narrow rotating pedestal to clear twin guns. Supersedes step placement, no rules changes.
2026-12-20 · Endurance image: chapel resize pulled cone tips toward centre without moving bases. All 12 light cruiser variants: replace cones with bevelled buttresses centred on pillars. Check partial transforms around neighbouring geometry in future.
2026-12-20 · Creator: Dauntless lance model has one large prow lance instead of three barrels. Lunar nova silhouette at 70% scale, keeping hull size, gun projects beyond ram. Torpedo fit and game statistics unchanged.
2026-12-20 · Smaller stern for 20cm Imperial light cruisers per creator: my visual choice 20% smaller in all three dimensions from the engine room aft including the wings. Endeavour, Endurance and Defiant including Mechanicus and lance fits. Keep 25cm hulls unchanged. No battle rule changes.
2026-12-20 · Creator undo: 20cm light cruisers return to the previous full-sized engine sections and wings. Supersedes the 20% reduction.
2026-12-20 · Creator undo: reverted the recessed stern on nine 20cm fits. All Imperial light cruisers keep projecting thrusters.
2026-12-20 · Creator clarified overhang means sideways beyond the flat stern. Keep full rearward length. Only the nine 20cm Endeavour/Endurance/Defiant variants get slimmer main engines moved inboard. My fit: 71.6% diameter, leaving a small margin inside the rectangular stern. No changes to the two 25cm classes, wings, bridge or rules.
2026-12-20 · Creator: five thrusters for 25cm light cruisers in same slightly overhanging footprint. My fit: 16% thinner, four corners around one centre engine, full length, original outside edges. Siluria and both Dauntless prows only; no 20cm, wing, bridge or battle-rule changes.
2026-12-20 · Creator distinguishes 25cm Imperial Mercury (both prows) and Cardinal from 20cm cruisers and battlecruisers by stern. My fit follows accepted light cruiser treatment: five full-length engines in an X with slight overhang (.84 original diameter), four slimmer engines inboard on standard 20cm hulls (.716). No change to weights, speeds, retro wings or grand cruisers.
2026-12-20 · 20cm cruiser stern follow-through: Relentless plus four Mechanicus cruiser classes in both prows, original four drives scaled to 74% diameter (my fit for the shorter rectangular stern), no change to length or exhaust colour.
2026-12-20 · Creator reference: Emperor and Oberon have sensor equipment in the prow. My interpretation of the supplied image: stepped paired receivers on both cheeks, staggered contact rods, an optical lens and a longer lower aerial. Navy, Dominus Astra and Mechanicus fits share these hulls. Keep the prow batteries, hull scale and existing sensor leadership bonus; gallery bounds include the tips. No battle rule changes.
2026-12-20 · Creator reports eagle/sensor clash. Raise gold prow eagle along armour slope and separate shoulder feather trim from sensor pods on both Emperor and Oberon families, keeping new arrays and battery mounts intact.
2026-12-20 · Creator flagged prow cannons clashing after the eagle lift. Replace high forward mounting with a low circular triple battery and shorter side pinnacles on all five Emperor/Oberon fits. Keep the eagle and sensors; first dorsal battery must clear the whole prow when firing ahead.

2026-12-20 · Creator: Emperor broadsides change from a full upper launch row and lower cannon row to two rows of cannons forward, two rows of launch bays in the middle and aft, mirrored port and starboard. Includes Dominus Astra and Mechanicus Emperor. Oberon, prow equipment and battle profiles unchanged.

2026-12-20 · Creator: replace Oberon’s mixed upper lance/launch and lower cannon layout with three double-deck sections on each broadside: forward cannons, middle lances, aft launch bays. Navy and Mechanicus Oberon; no prow, Emperor or rules changes.
2026-12-20 · Creator likes Imperial ship art and supplied reference views for the Tau Protector, Emissary, Custodian and Hero. Replace stretched generic hulls with a broad curved wing and round bridge, swept hammerhead, forked carrier with illuminated disc, and segmented cruiser with half-disc bow respectively. Photo palette, weapon-class fits and refit distinctions, no battle changes.

2026-12-20 · Tau display spans (my picks): .86 Protector, .74 Emissary, 1.32 Custodian and .49 Hero; existing tabletop bases and role separate.
2026-12-20 · Creator: Hero and Explorer share a fishbone form, bow, middle ribs, stern. Hero two middle sections, Explorer three with a different armament and longer hull. Explorer reference u5v0mpulk.

2026-12-20 · Creator reference u9wcuw5q1: Merchant cruiser has a rounded bow, four shoulder batteries, two empty gravitic hooks on transverse arms, no attached Orcas. All towed escorts detach before battle. Dal’yth swaps the hooks for ions. Battle rules unchanged.

2026-12-20 · Creator Orca photo u1r2n7i11: replace generic escort with cambered ochre hammerhead, stepped lit command block and slender drive section. Independent gunship, never displayed on a tow arm. No profile changes.

2026-12-20 · Creator Messenger u6xpl9fk4 and Defender u3orjh85j: Defender about 50% bigger than both other Merchant Fleet escorts. Match Orca and Messenger beam at .278, Defender .417, similar length ratios. Crimson tracker and broad silver heavy escort with wing rails and gravitic launcher. No base, combat or roster changes.

2026-12-20 · Creator Castellan u279xuf16 and Warden u9c5c4gog: curved outer blade wings and white/yellow launcher rails on Castellan and Heavy Escort fit; swept angular Warden wings, rounded central nose, gold-collared guns and twin engines. Detached Warden as for Orca. No profile changes.

2026-12-20 · Escort art scale (my picks): .278 Orca and Messenger beam; .417 Defender following creator. Castellan .48 including Heavy fit; Warden .395 including Ly’tan ion fit. Same battle bases and weapon rules.

2026-12-20 · Creator: simplify the over-detailed Tau ships. Replace etched, studded armour and repeated service details with broad smooth shells, keep visible weapon fits and class silhouettes, Hero / Explorer section counts and Defender scale. Art only.
2026-12-20 · Creator Tau Orbital City and Security Orbital elevation + spec sheet. Three roof levels over an inverted stepped core for City, smaller two-ended spindle for Security. Retain existing table widths and profiles; launch bays and empty hook fittings only on City, ion mount only on Security.

2026-12-20 · Creator support elevations. Art only: Heavy Transport, Fast Clipper, Armed Freighter, Conventional Transport, System Escort, Fire Ship, Escort Carrier; Space Station, Orbital Dock, 3 platforms, dormant and activated Blackstones. Ship Models → Support Assets. Use each profile's existing battle art footprint and actual new height; leave game rules, bases, list legality and replay keys alone. The open cradles and the plan views are my reconstruction, not printed plans.
2026-12-20 · Creator: a single white scheme on Tau ships for now; overrides ochre, wine, yellow, gold and blue hull paint on individual references. My choices: cool white principal plates, silver-grey joints, graphite apertures and cyan lamps. Includes courier. Detached allied races keep their own colours.

2026-12-20 · Demiurg auxiliaries from creator elevations d0b81b5f. Keep all three commerce ships in Tau → Allied Auxiliaries, independent industrial colours, existing length, base, battle stats and alliance rules. Fit distinct silhouettes (Stronghold needle, twin stacked cargo banks and deep fin; Bastion open double spine; Citadel narrow spar and hammer prow). Centre all three in the turntable and add pinch beside the existing tap zoom buttons.
2026-12-20 · Creator Kroot Warsphere and Nicassar Dhow miniatures. Kroot: opposed plated shells around an exposed connector with radial guns. Dhow: low rounded delta, stepped dorsal and ventral fins, paired flank batteries; independent ship in battle. Same Allied Auxiliaries shelf, lengths and battle rules as before.
2026-12-20 · Creator's ten Eldar Corsair drawings (06:53). Visual replacements only: four escorts, two light cruisers, Eclipse, Shadow, Supernova and Void Stalker. Carry the Hellebore silhouette through the keel torpedo swap. Keep class lengths for both loadouts, measure sail height and width off the models, retain original bases, rules and replay IDs. Art choices: preserve the fleet’s pearl, teal and rose palette and infer the hidden faces from the plates.
2026-12-20 · Creator 07:00 elevations distinguish Imperial hulls while retaining existing weapon and drive decisions. Dauntless' ribbed waist against Siluria's diagonal inserts, both with a swept face; Endeavour/Defiant/Endurance and Mechanicus refits get inserts and a hooked armoured prow. Raked Cobra/Viper, long scooped Sword/Firestorm, stepped Havoc and slab-sided Falchion incl. sensor Cobra. No profile or game-rule change.
2026-12-20 · Creator Cardinal elevation: unlike the Imperial plough prows, Cardinal has a pointed upper blade above a raked lower jaw. Preserve the five-drive stern and profile. Model only.
2026-12-20 · Creator Ramilies plate: replace the generic Imperial keep with a four-quadrant cathedral fort (0.92 span, my fit matching previous gun tips), gallery Imperial Fortresses. Marine monastery retains its own previous shape. Existing battles and replay keys unchanged.
2026-12-20 07:06 UTC · Creator's Avenger vs Mars drawings supersede the common plough for Imperial grand cruisers only. Avenger, Vengeance and Exorcist incl. torpedo refits: low taper, swept side inlays and solid horizontal beak. Retain Mars, broadside fits, bridge, drive, scale and all rules. Apply grandBeaks.py after retro and bore.
2026-12-20 07:09 UTC · Creator's Mechanicus Heavy Escorts drawing: separate Explorator Nova, Gladius and Hunter art, not replacements for Marine ships sharing the rules profiles. Gallery under Adeptus Mechanicus escorts; select by faction at deployment and record display aliases for new replays. No point, weapon or fleet rule edits.
2026-12-20 07:16 UTC · Creator Mars side elevation: add missing downward wings to Imperial cruisers and battlecruisers. Paired swept ventral fins aft, distinct from level side retrothrusters. 15 imported fits plus Relentless. Preserve model length by compensating for deeper keel, including replay display. No fleet, combat, grand/light cruiser or Mechanicus change.
2026-12-20 07:18 UTC · Creator supplied ten Chaos side drawings. New profiles on 14 existing keys incl. four prow swaps. Raked and pierced line ships, deep rudders and stepped armoured prows on the three older grand cruisers, serrated Styx and open arched Planet Killer with axial Armageddon Gun. Preserve per-class lengths, combat rules and fitting IDs; read updated dimensions in replays.
2026-12-20 07:20 UTC · Creator: skull and cog throughout the Adeptus Mechanicus. Eight standard cruiser fits use the matching Imperial hulls, wings, decks and one dorsal lance. Light cruiser lance remains the optional torpedo replacement. Explorator escort art selected separately by faction; shared Navy and Marine classes unchanged. Preserve fitted variants in gallery, deployment and new replay keys. No profile or roster edits.
2026-12-20 07:30 UTC · Creator supplied 16 Chaos elevations: four escorts (Havoc raider, NOT Navy nhavoc), three light cruisers, five cruisers plus Murder lance refit, three heavy cruisers and the Chaos Space Hulk. Separate the latter from the Ork leviathan. Keep the class IDs, model lengths, Imperial ships, previous Chaos batch and combat tables intact. Fit high dorsal guns on stepped mounts and flank weapons outboard.
2026-12-20 07:35 UTC · Art batch from creator plates 7011,13,15,17,19,21. Grey Knights and both Inquisitorial patterns, amidships skull-and-cog on the Mechanicus Lunar and Endeavour incl. refits; six Rogue Trader examples and Universe. Worked configurations use the same fixed appearance whether or not the builder wrote the yard array; custom loadouts still use their component fits. No change to stats, roster or replay codes.
2026-12-20 07:39 UTC · Creator plates 7023/25/27/29/31. Art only. Space Marines keep their own silhouettes and cobalt livery, distinct from Grey Knights and Mechanicus. Convoy ships and Minor Xenos are grouped under Rogue Traders. Unavailable hulls/fits (three Venerable conversions, two Rapid Strikes, second Carrack, Clipper) are catalogue studies only; actual notable cutter refits follow fittings. Retain the 7021 set.
07:39 continued · Strike cruiser prow torpedo and bombardment refits, with and without side bays, added as four gallery studies according to p.136. No new builder options. Study suffix distinguishes the display-only entries.
2026-12-20 07:42 UTC · Creator 7035, Craftworld Eldar. Wyrm, Void Dragon, Dragonship, Wraithship, Shadowhunter including keel, prow and ghostship fits. Reuse the Corsair colours, distinguish Ghostships with icy sails and keel batteries, retain roster and rules.
2026-12-20 07:46 UTC · Art from the creator's Dark Eldar plate and Shroud photo: Torture, Succubus, Corsair, Subjugation, convoy transport and Tormentor. Dynasty masks retain the paired upright wings and stepped pyramid. No combat or fleet changes.
2026-12-20 07:56 UTC · Creator 7046. Necron Scythe Harvest Ship model: copper inset vanes, forked silver bow and open rail tail. Same .8 length, no roster or rules changes.
2026-12-20 07:57 UTC · Creator Cairn image: broad open crescent with radial green tracery, thin bronze outer rim and stepped tomb aft. Preserve 1.1 length and original combat profile.
2026-12-20 08:00 UTC · Creator Jackal & Dirge elevations. Jackal taller, added midships armour and pyramid cluster; Dirge low with longer visible circuit. Same .42/.38 lengths, profiles unchanged.
2026-12-20 08:00 UTC · Shroud variants: retain photo-based standard. Seven Dynasty refits use paired upright crescent vanes based on three side elevations. Stepped tomb retained between. No change to rules.
2026-12-20 08:01 UTC · Creator: Cairn must read as crescent, not pan. Replace circular band and long tail with two intersecting arcs and pyramid embedded on broad back. 1.1 now maximum span instead of length. Art only.
2026-12-20 08:06 UTC · Creator Ork elevations. Five escort, three cruiser, two battleship and Ork Space Hulk stock models replaced. Same lengths. Refitted component models separate and unchanged.

2026-12-20 · Creator: Gothic checkpoints every 20k now compare tuned vs Normal and Normal vs Normal only (20 each). Drop the extra stock arm, retain past records. Training opponents unchanged.
2026-12-20 · Imperial Navy: creator corrected paired ventral fins to one central wing, missing on grand cruisers and battleships. All 16 cruiser/battlecruiser fits centered, 6 grand and 8 battleship fits equipped. Escorts unchanged. Retrothruster mounts stay paired.
2026-12-20 · Creator: oversized split dorsal wing on Iconoclast → one small centered fin. Same hull length and armament.

2026-12-20 · Creator elevations replace Terminus Est, Wage of Sin and Scion of Prospero shared placeholders with dedicated models, existing lengths and rules.
2026-12-20 · Slaverer elevation replaces fourth shared placeholder. Same length, stats and eligibility.
2026-12-20 · Shroud art: simplified standard only, smooth crescent vanes, three gold tiers instead of seven. Refits unchanged.
2026-12-20 · Creator extended Shroud simplification to all seven refits. Removed layered panels, wirework, studs and stern spikes. Three tiers, keep refit fittings.
2026-12-20 · Omnissiah’s Victory: creator prefers vertical alignment. Moved four broadside lance mounts per flank from split upper banks to the middle battery, two above two. Dorsals and stats unchanged.
2026-12-20 · Clarification: four lance centres form a square on each broadside of Omnissiah’s Victory, equal pitch both axes.
2026-12-20 · Creator moved the square lance group on Omnissiah’s Victory from midships to the aftmost battery on both sides. Macrobatteries fill the middle.
2026-12-20 · Ark: centred each lance in its own housing by narrowing the housings around the square, retaining aft position and spacing.
2026-12-20 · Supersedes equal pitch and narrow boxes: original broadside housings fixed; lances follow box centres in the aft 2×2 bank.

2026-12-20 · AdMech: one central ventral wing like Navy on 8 cruiser, 6 light and 5 battleship fits. Separate retrothrusters and escorts unchanged.
2026-12-20 · Imperial light cruisers: small centred ventral wing added on all six fits. Existing drives and lateral wings unchanged.

2026-12-20 · Venerable Strike Cruisers: creator wants Imperial grand cruiser shape. Heavy, Battlecruiser and Grand gallery fits now use the three Navy grand cruiser masters with chapter colours. Rules unchanged.
2026-12-20 · Space Marine gallery only: added Chaos Repulsive, Executor, Nephilim and Retaliator alongside Imperial venerable studies. Creator holds all venerable strike cruisers out of fleet lists pending Marine conversions (Imperium p.137). No playable profiles or roster changes.

2026-12-20 · Creator: Imperial or Chaos battleships may serve as Marine battle barges; names indicate the hull. Replace generic Marine barge art on Emperor, Apocalypse, Oberon, Desecrator, Retribution and Relictor with their parent silhouettes in chapter livery. XR03 lines 53–64: keep separate Marine profiles, no parent refits. No roster changes.

2026-12-20 · Desecrator battleship and battle barge: creator flagged missile-turret appearance. Replace projecting square rack with recessed torpedo tubes. XR Marine and Chaos tables both S9. Staggered five over four my visual choice; artwork only.
2026-12-20 · Extend same recessed S9 prow to Relictor Chaos battleship and Marine barge per creator. Both XR profiles confirmed, five over four my layout.
2026-12-20 · Desecrator recessed S9 treatment extends to Desolator and Despoiler Torps. XR Chaos table: retain two prow bays on refit. Standard carrier untouched. Art only.
2026-12-20 · Scion of Prospero: same creator correction for the torpedo rack. XR Chaos profile S9 and prow bays S3. Art only, same five over four layout.
2026-12-20 · Same recessed tubes on Wage of Sin, six per XR Chaos table. Two rows of three my layout. Raised the lip above the top row on both it and Scion for clearance.
2026-12-20 · Slaverer shares recessed torpedo housing, preserving its S8 profile from XR Chaos; two rows of four my layout. No game rule changes.
2026-12-20 · Creator requested recessed torpedo prows on six more Chaos fits. GitHub XR Chaos: S6 Repulsive and torpedo refits of Retaliator, Nephilim and Executor; S4 Schismatic and S2 Infidel. Preserve non-torpedo fittings. Art only.
2026-12-20 · AI responsiveness: split live planning at candidate boundaries, preserve the same move grid and offline policy. Cache common dice distributions, fixed pilot weights and per-position evaluations; no difficulty or speed-control change.
2026-12-20 · Corrected the earlier wing addition: the six Imperial light cruiser fits use the original wingless bodies again. Q-ship retains the monitor placeholder using its actual yard name. Shared marker width and contact distances for cohesion, approach, hazards and HUD; no rules change.

2026-12-21 · Task 9 · “you need to work on making the campaigns work”. Sector campaigns now have title entry by fleet list and a direct continuation from results, instead of requiring discovery of the enlistment toggle and Fight Again. My UI choice: reuse Fleet Battle, player attacking by default, existing Incoming Orders optional. Same last-system objective. Persist muster and opponent for return to the sector, not a mid-battle snapshot. Keep the register through reductions, offer an eligible detachment within territory limits, and resolve saved appeals before the next battle. Keep practice and careers separate: no Hard AI step in an enlisted engagement. No fan sheet change, release, overwriting prior saves on entry, or training change.

2026-12-21 · Campaign continuation, XR15 and XR16:39. Replace automatic winner/front substitution with a choice after a successful player attack on the fought adjacent site, before repairs. AI takes legal claims. Ork double invasion retains both gains or a neutral consolation. Raids never transfer control. Raider AI aims at player holdings in rotation (my targeting preference, not a printed restriction); regular captains keep their selected front. Reveal a base only by search. Its loss disables that base, not the faction. Keep old selections and lost markers; manually reselect a previously removed faction. See audit/campaignRules.md.

21 Dec 2026 · Sector campaigns. Legacy seven-system registers stay on the old path. New wars are keyed by printed Remastered plate and player list; use XR 15 for orders, repairs, renown and required chapters. Separate roll-off, starting choice, fixed permanent rosters, detachment selection and optional opponents. Retain creator's last-system ending. Unknown Eidolon grades block commissioning. No change to training or the campaign victory criterion. See audit/campaignStatus.md for scope.

- 2026-12-21 · Printed wars: enemy crew records follow register IDs, not class order. XR 15 experience and replacements. AI choice: train skills from Ld 8.
22 Dec 2026 · Missing entry points reported. Single Player now links saved charts and the existing solo war desk. Host map selection preselects the compatible scenario and map. No change to release eligibility, campaign rules or guest authority.
22 Dec · Creator wants versus and cooperative campaigns. Sector Command prototype on the 23 eligible charts, separate from solo. Host register and guest dispatch, two home picks, attacks via links, victorious attacker may claim, last primary system ends play. Provisional abstract three-order exchanges instead of tabletop battles. Not chapter parity.
22 Dec · Creator replaced Legacy Sectors flat fleet selection with Custom Campaign: player faction → main enemy → optional raiders. Preserve existing campaigns and printed war restrictions.
22 Dec · Torpedo aim line warns of friendly contact on the initial run, without vetoing a launch. Interception and damage still depend on play.
22 Dec · Extend manual launch warning to friendly ordnance. Estimate earlier salvos on current heading; only fighters eligible for interception count.
22 Dec · XR14 special openings: manual human setup for the Navy in Gauntlet, defenders in Pelucidar and Surprise Attack, both sides in Alien Intervention and Macharia’s End. Preserve entry and reserve stages.

- 2026-12-22 · Scenario labels: source-based faction filter and briefing, not keyword guesses. Named forces need not be mandatory. No change to muster, training, public access or campaign rolls.

2026-12-22 · Solo incoming orders: creator replaces wildcard mission roll with optional bonus Gunnery Practice on D6=1. Never consumes enemy orders, a chapter or a campaign turn. Dev only.
2026-12-22 · Creator: after type and before mission, D6 1–2 draws a nonstandard scenario of that type, 3–6 normal table. Solo dev rolled orders only. Never replace a prescribed chapter or hidden base assault.
22 Dec · Priority: replace blanket fan exclusion in solo dev orders with scoped trial eligibility, not direct enlistment. On extra battle: second die selects bank (4+ fan), original face indexes it. Equal odds. Preserve registered ships and losses. No change to public or training.
2026-12-22 · Expand dev incoming orders: 36 extra battles via two dice, three extra raids (two major). Fleet Engagement only: D6 1–3 draws one of two equal-cap variants, otherwise original. Other variants await muster support. Provisional trials count losses. Search unchanged.
22 Dec · New solo campaign orders: toggles per standard and extra scenario, extra master switch retains individual exclusions. Keep one standard per type, empty extras fall back to standard. Fixed chapters and hunts exempt. Practice separate. Existing saves unchanged.

22 Dec · Solo dev raids: add Boarding Party (space half) and BBGM Blockade Run as variant only on its parent. Existing exclusions apply.
22 Dec · Hunter, Prey (Warp Storm p95) in dev solo extra raids, one slot rather than also weighting Raiders. Escort gate, replacement raid if muster unavailable, no territory. Provisional orbit approximation in audit/savi-guesses.md.
22 Dec 2026 · Step 3.5, creator change from flat 1–2: raid (including major raid) draws extra only on 1; battle draws extra on 4–6. Chosen types follow the same rule. Variant roll remains separate.
22 Dec · Dev solo Hunter, Prey and Raiders get D6×10 separate face-down platform allowance; Defensive Ring reserves minimum station and platform budget, BBGM rolls centre and three defence packages with optional grouping. Trial limits in audit/savi-guesses.md.
22 Dec · Dev solo marker trials for all eleven cases in audit/markerReview22.md; reserve until due or revealed, not defeated while still waiting. Minor Engagement layout choice, wider platform placement. Trial details audit/savi-guesses.md.
22 Dec · Defensive Ring BBGM defence rolls 4–6 then 1 or 3 now field ASC 2.0 Defender or Enforcer instead of skipping. Scenario only. Commander still unavailable.
22 Dec 10:57 · Creator replaces missing BBGM Commander with a Dauntless-like house profile: same port/starboard guns, HP, shields, speed and turrets; no lance. Free rolled scenario defence only, not a purchased fleet entry.
22 Dec · Creator allows reserves for support, explicitly Craftworld → Corsair Solaris. Dev solo BBGM Ring and Docks: printed or separate roster/reserve picks. House caps 125 cruiser (including provisional Commander), 60 monitor and 100 Docks patrol. Patrol = one type, 2–6 (2–4 for multi-hit). No regular roster ratios on these external units.
2026-12-22 · Creator sets Haven Spire to two shields (previously zero in game, four in transcription), by analogy with 150-point stations. Retain MMS holofields.
2026-12-22 · Dark Eldar: remove optional tracking marks (XR 08:47–49) entirely at creator request. Active shadowfields retain their 2+ save regardless of prior gunnery hits.
22 Dec · Deployment repair pass based on archive setup maps. Assault defender roll deferred to end of first turn; Minor Engagement uses a shared deployment and turn roll. Contacts try to fit complete formations. Provisional cases remain dev only.
2026-12-22 · Creator house rule: previously only Shroud had a Negative Energy Veil. Cairn, Reaper and Scythe may now trade 2 maximum and starting hits for the same veil at no points change. Shroud unchanged including War configuration.
2026-12-22 · Replace all-fan exclusion with per-sheet checks for solo selection/resume and separate Duel clearance. A verified run is not approval. Keep unresolved, incomplete, unapproved or review-only missions private. Campaign and training rules unchanged.
22 Dec · Dev C2: move fragments to actual field exits and stop asteroids on first planetary contact. No unrelated Rift BP. C3: wrecks 10cm from giant surface. Neither defines auxiliary fleets; no guessed awards or release.
22 Dec · C2–6 dev trial only: captain designates auxiliary units at setup. Printed BP values, provisional roster/survival/first kill interpretation; no release or training change.

22 Dec · Creator: skip unresolved auxiliary bonuses C2–6 rather than trial designation. Keep separate C6 command leadership objective (pack p21).

22 Dec · C2/C3 solo review: show rolled entry lanes and fragment count, exclude reserves from impacts; report each numbered wreck token even after destruction. No release approval.

22 Dec · C2 fragments queued at field exit until next round. C3: unclaimed wrecks receiving catastrophic results now follow hulk drift and blazing rerolls instead of being permanently anchored. Claimed tokens retained. Timing and cruiser scale still implementation readings, not printed or approved for release.

22 Dec · Brace for Impact: animate one simultaneous 30 cm sweep, truncate at board edge or planet. Use ordnance footprints, exclude low orbit. Tournament clock choice here and in Wrecks O’ Plenty; only Brace for Impact shows numbered asteroid entry markers.

22 Dec · Wrecks O’ Plenty p18: both sides can target salvage hulks. Restore 11 printed markers; no storm imported.

22 Dec · Standing decision: every future simulated battle records board positions and final result, including independent tests. Quarantine uncleared missions. Do not mix evaluation fixtures with training or change running frozen studies.

22 Dec 13:01 · Supersedes mandatory recording. Keep learned evaluation compatibility, opt-in capture and sampling. Exclude invalid games and unapproved scenarios.

## Standing interface rule · 2026-12-22

“Every piece of on-screen text must fight for its existence.”

The creator values minimalism. Keep text that changes a decision, identifies an action or explains a consequence. Remove repetition and decoration. Reveal detail where needed; preserve readable controls, critical warnings and access to rules.

2026-12-22 · Battle text: standard gun volley totals and calculation belong in the roll log, not across the board (creator screenshot).

2026-12-22 · Current shields below hull as blue squares instead of SHIELDS HOLD popups.

2026-12-22 · Scenario descriptions belong behind Info, not repeated on the picker.

22 Dec · Retrieval (Voidis p81): connect artefact possession, 30 cm derelict clearance and carrier withdrawal restriction. Keep Invasion spacing distinct. Dev only.

22 Dec · Voidis Retrieval, printed p81 via pinned transcription: high roll places first anywhere, alternate, 60cm enemy separation, 30cm squadron span. Edge drops follow crossing point.

22 Dec · Voidis Retrieval p81: block voluntary edge crossings for carrier and escort squadron.

22 Dec · Retrieval (90016): prevent deployment loops and restore artefact at first table crossing on forced movement.

22 Dec · The Bait (Tactica Voidis p82): replace ordinary first-turn choice with attacker D6, 6 defender first, otherwise attacker.

22 Dec · The Bait (Voidis p82): attacker flagship centre, defender behind, individual attacking reserves, +25% on arrival.

22 Dec · The Bait and Commerce Raiders roll 1–3 Outer Reaches, 4–6 Deep Space; Blockade Run restricted to the same zones.

22 Dec · Blockade Run (Tactica Voidis p80) now rolls deployment thirds independently per defending ship or squadron and restricts placement to that third.

22 Dec · Tactica Voidis Blockade Run p80: unlock defending ship headings through the existing 5° controls. Award half (quarter crippled) only on crossing the far edge first; do not use the projected endpoint beyond a corner.

22 Dec · Commerce Raiders (Warp Rift 38 pp29–31): defender deploys first, standard convoy per started 100 points, central 60cm exit. Attacker scores only destroyed mission transports; defender keeps normal VP plus escaped transports and survivors on driving attackers off.

22 Dec · Commerce Raiders, Warp Rift 38 pp29–31. Optional defending rearguard on turn two. Raiders must commit at least one unit on turn one. Short edge only then; long edges open another 30 cm per turn. Uncommitted attackers count as disengaged at settlement.

22 Dec · Commerce Raiders (Warp Rift 38 pp29–31): leaders limited to one third of actual military points including rearguard. Mission transports stay in the convoy box. Long escort lines fold into ranks.

22 Dec · Commerce Raiders (Warp Rift 38 pp29–31): standard convoy now optionally exchanges equal capacity for heavy transports, fast clippers and armed freighters out of unused defender points. Each mission hull scores 100 plus its own fee. No Q-ship substitutions.

22 Dec · Commerce Raiders, Warp Rift 38 pp29–31: Q-ships are separate purchases from unused fleet points after cargo upgrades. No cargo replacement, transport score or extra holds.

22 Dec · Commerce Raiders deployment: pack neighbouring free convoy slots rather than forcing an invalid centre placement. AI prioritises mission cargo.

22 Dec · Commerce Raiders crowded deployment: try compact ranks and legal forward slots before rearguard, manual consent or redeploy. No cargo or Q-ships moved to reserves.

22 Dec · Commerce Raiders: replace six-list guess with XR Support Assets L5 for generic convoy upgrades and Q-ships. All except Necrons, Tyranids, Eldar and Dark Eldar. Faction-specific options separate.

22 Dec · Commerce Raiders previously allowed Tyranid defenders. Apply XR 13 L115 (Convoy or equivalent) to all three Tyranid lists: attack only.

22 Dec · Commerce Raiders, Warp Rift 38: only turn one requires a raider to enter. Removed later forced entry when no attackers remain on board. Other squadrons may wait and count as disengaged if still off table at settlement.

23 Dec 2026 · Owner ruling: Defender, Commander and Enforcer system light cruisers follow the same general fleet support rules as Defence Monitors when the scenario provides them. XR main rulebook p.75, System Ships: all fleets except Necrons and Tyranids, including Eldar, Dark Eldar and Tau. They retain their own cruiser profiles and costs. This settles support eligibility, not scenario bans or replacements. Recorded; gameplay unchanged.

23 Dec · XR Dirge special rule supplied by creator. Both support roles: 25 cm, capacity one, support orders, otherwise Necron. Previously some scenario picks were regular raiders or human ships. Interpretation for Docks and BBGM 50116: spend existing mobile support allowances in 40-point Dirges, not a printed exchange ratio. No change to regular raiders or station eligibility.

23 Dec 2026 · Owner confirmed Infested Space Station for Tyranids. Replace normal station slots in Defensive Ring and Destroy the Docks with the existing 150-point infested profile. Orbital docks unchanged during testing.

23 Dec · Solo chart register. Home choice leads to regular one-side muster, locked to the chosen list and neutral cap. Temporary empty career context avoids inherited perks, losses and assignments. Commission validates again and binds fresh identities, one leadership roll per capital or escort squadron. No new composition restrictions: a legal register can lack a suitable small detachment for a later mission. Existing sectors resume directly; legacy campaigns and AI muster unchanged.

23 Dec 2026 · Creator found Exterminatus patrols automatically placed, with no way to see a ship’s class or weapons before choosing it. Replaced the automatic human placement with tap along assigned edge, not choice of rolled edge; comparable entries in audit/edgeEntries23.md. Print-specific points and markers stay. Human patrol and Exterminator choices show actual fitted details. No change to leadership, scoring or movement costs.

2026-12-23 · Battle readability, creator request. The battle narration previously drawn above SHIP now belongs in ⚙ → Battle Log with rolls, not over the live table. Preserve decisions, targeting feedback and replay commentary. INFO shows the player’s assigned subplots before the mission wording. A normal enemy tap during movement inspects instead of plotting or confirming; deliberate drag and explicit targeting modes keep their rules. Replace longest-gun-only arcs with stacked fitted ranges, independent violet Nova sector (inner/outer weapon limits, not legal template centre distances). No combat or scoring changes.

23 Dec · Editor previously required opening a prepared fleet. At the creator's request, New Fleet now picks faction then list and starts with zero ships. New Blank Fleet in the library uses the selected list, not the previous working draft. First edit autosaves separately. Save Copy duplicates the working roster. No changes to muster legality, commissions, or enemy setup.

23 Dec · Creator reiterates single/multiplayer editor parity. The second button opened a legacy fixed-format starter by list ID; Open fleet now always uses the selected roster in the standard builder. Remove first-edit copy explanation, obsolete 1,000-point gap and mode tags. Keep compatibility checks, match limits, autosave, and old save slots.

23 Dec · The standalone fleet editor previously had no adjustable budget. Use the existing Fleet Battle bounds of 500–2,000 points, initially 1,000. Apply the creator’s ± step rule (100→500→50), keep the budget with the saved fleet, never resize a roster to fit. A game’s own limit still takes priority; legal scenario limits remain a report, not the budget selector.

23 Dec · At the creator’s request Skirmish replaces Single Player on the title and opens scenario selection immediately. Campaigns stays separate. Move Load Custom Map beside Create Map under Editor; Back returns there. A normal Skirmish starts free of any previously chosen custom map.

23 Dec 09:43 UTC · Supersedes the 09:41 placement of Load Custom Map. Skirmish → choose scenario → muster → The Battlefield. There choose a matching saved map, random generation or alternate placement, then Set the Table. Use the current battlezone; never change the scenario, turn limit or selected ships. Host voting unchanged.

23 Dec · Title: replace single Mercury shot with current Emperor leading Lunar and Dauntless, to distinguish it from the old silhouette. Keep box separate. No rule or ship changes.

23 Dec 09:50 UTC · Creator chose Victory-class with Nova Cannon over Emperor for the title. Retain Lunar and Dauntless and the existing box.

23 Dec 10:00 UTC · Editor: Back goes to the Editor hub, Exit still goes to title. New Fleet is available directly in a roster and while changing factions, with a blank option on cards. Cancel Name & Save should return to the originating roster; keep library renames on the card.

23 Dec 10:09 UTC · The creator confirmed the Mars and Dauntless both earn a turn after 10 cm, independently of minimum total movement (10/20 and 12.5/25 cm). Burn Retros permits turning in place. Come to New Heading still needs 10 cm before each turn. A straight stop adjusted to the legal movement range used to lose its turning controls; decide from the actual stop instead. No change to class stats or order allowances.

23 Dec 10:15 UTC · Creator asked for a camera lock when touch aim also moved the table. Local Lock Camera option when choosing torpedo headings. In locked launch aim, hold the world bearing through lift and require Fire. Allow changes before firing, retain the ordinary unlocked tap, and restore normal camera gestures outside aiming. Do not alter weapon arcs, strength, friendly-fire checks or salvo rules.

2026-12-23 · Creator reports accidental releases while adjusting heading. Previously only camera lock required confirmation. Torpedoes now default to a separate Launch press on touch; use Battle Settings or Gameplay to switch between Launch Button and Tap to Fire. Keep desktop direct taps by default, store choices separately for touch and mouse, and always require confirmation with camera locked. No changes to fleet or ordnance rules.

2026-12-23 · Creator: clipped roll text during board generation, no solo speed button. Keep setup narration and dice in Battle Log only, not over the table. Solo gets the Watch speed steps (1, 2, 4, 8×) for setup independently. Never auto-accept a choice, place for the captain, or carry accelerated setup into enemy turns.

23 Dec 2026 · Starter fleets sometimes have no explicit list; upgrades now use the same faction fallback as the roster rather than failing at the header. Desktop: number keys open the matching gear and select refits, brackets cycle tabs, Space closes. K covers the remaining actions by page. Keep the redundant opening muster brief in Battle Log only; fleet totals stay in the roster. No point or eligibility changes.

23 Dec 2026 · Tutorial navigation: Title goes directly home from the lesson list, briefings, drills, battle lessons and results. List stays within practice. Step Back is a drill action, not navigation.

23 Dec · Advanced tutorial header: no empty reroll plaque over instructions. Commander lessons keep counts beside their hint.

23 Dec · The ship stats switch used to fold away the whole record and did nothing on inspected ships. Summary shows class, hull, shields, armour, turrets, leadership and speed; Full also lists weapons. Friendly taps select a ready ship with its stats, otherwise inspect without replacing plotted movement. Drags and shooting targets keep command semantics.
23 Dec · Academy list tracks completed lessons, not wins: show a check and total for reaching the result without a mandatory retry or surrender. No medals, retroactive guesses or locked lessons.

23 Dec 2026 · Compact replaces the reduced Summary: shorthand rather than missing weapons. Use Arm 6+/5+, Ld without the redundant order test, show the current special order (e.g. Lock On), range per battery and lance. Matching port and starboard share per-side ratings, diverging sides are distinct. Full keeps the detailed record. Preserve contact masking and inspection independent of activation.

23 Dec 2026 · Board clarity: suppress special order names including Brace under ship and squadron labels. Preserve other status warnings, names, damage, hull and blue shields. Read orders on ship cards instead.

23 Dec 2026 · Fleet rows: label the standard torpedo selector Torps instead of T. Keep selected store codes, point costs and cycling unchanged.

23 Dec 2026 · Ship cards previously omitted special rules. Fleet stats now toggle between armament and XR Companion rules; identified battle records carry the same source notes after the live data. Class identity, not borrowed art, governs lookups. Reference only; no battle or price changes. Anointed D3 describes one special salvo, not shot count.

23 Dec · Battle muster gains Save Fleet under the points report. Name a new device-library copy of the displayed non-campaign fleet without commissioning, overwriting or changing the battle. No change to eligibility checks.

23 Dec · Ordinary deployment shows both teams’ zones in solo and duel. Active selection restrictions stay local to that side; scripted placements and reserve entries retain their own markings.

23 Dec · Record > Trophies: click tracked cards for saved milestones or eligible scenario checklists. Retain existing win and Hard credit. Track eligible solo results going forward separately from trophy credit; blank history does not prove never played.

23 Dec · Patrol War reserve choices now stack and wrap at their measured width. Selection and points unchanged.

23 Dec · Patrol War: replace human 17-choice list with continuous deployment preview. Mark surviving wing at turn end; enter on scheduled turn. AI unchanged.

23 Dec · Orange deployment: Escalating Engagement and Ahriman edge markers, Ork Twin Raids Two gap, An Unexpected Encounter tile, BBGM Planetary Assault attacker. No free positioning for prescribed points.

23 Dec · Previously ordinary clicks inspected ships and right drag rotated. To prevent orders being intercepted, use right-click or 0.5s touch hold for both fleets and wheel-button drag to rotate and tilt.

23 Dec · Wheel previously trimmed plotted headings. Creator wants zoom only. Keep Trim left/right (default [ and ]) independent; camera changes alone must not steer.

23 Dec · First Battle required completion only, Navy locked. Now choose Navy or Chaos, victory only; legacy completion byte 11 does not prove victory, use 211.

23 Dec · Brace preview now separates actual battery, bombardment and lance dice instead of a single threat total. No change to rolls.

23 Dec · Blast markers previously left the full fan visible. Clip affected approaches and preview actual travel, keeping combat resolution unchanged.

23 Dec · Deployment: replaced static warp ring and long flights with short ship-aligned arrivals at each assigned spot. Dev only.

23 Dec · Per-hull rifts: stagger the openings, one thunderclap on breakthrough instead of an explosion on close. Duel reveal also uses per-ship rings after both captains deploy. No change to turn clocks. Dev.

23 Dec · Eldar (including Dark Eldar), Necrons and Tyranids: thunder only, no deployment rift. Solo and duel. Unique FTL visuals deferred by request. Dev.

23 Dec · Fleet catalogue: separate Stats before purchase, Previous/Next across available classes, Add ship/pair subject to the same cap and restrictions. Fitted fleet inspection remains separate. Dev.

23 Dec · View beside Stats opens a rotatable, zoomable catalogue model without adding it. Dev.

23 Dec · Clear Fleet and Undo Clear on editable fleet drafts. Saved copies and opponent untouched. Dev.

23 Dec · Catalogue View lacked vertical camera movement. Added ▲/▼ tap or hold, W/S and arrow keys, Reset and wider initial framing. Dev.

23 Dec 2026 · Weapon silhouettes: distinguish ordinary guns (dark bore, plain shaft) from three-ring lances on Imperial hulls and derivatives, including refits. Creator wants weapon types readable on sight.

23 Dec 2026 · Broadside proportions (creator screenshot): long lances, short twin guns. Dev art pass: seat ringed lances deeper, extend twin barrels and dark centres together. No changes to stats or dorsal weapons.

23 Dec 2026 · Supersedes partial broadside adjustment: remove lance sleeves; align tips with twin cannon bores on mixed hulls and family reference on lance-only hulls. Preserve three rings. Dev only.

23 Dec · Lunar raised lance plates hid the shaft even with aligned tips. Recess Lunar-pattern mount faces to cannon level; retain three rings and aligned muzzles. Dev.

2026-12-23 · Creator approved recessed housings; equal muzzle reach superseded. Broadside lances +50% from mount face to tip. Keep cannons, housings and dorsal guns unchanged. Dev only.

2026-12-23 · Creator changed broadside lance art from one to two per housing. Keep mount count, longer barrels and three rings per shaft. Visual only; no additional attack dice. Dev.

2026-12-23 · Keel wing simplified per creator: one swept blade, no shield relief, studs, rods or spikes. Preserve silhouette height and weapon fittings. Dev.

2026-12-23 · Creator correction to plain keel: retain one forward-facing black retrothruster at the tip, no probes or shield relief. Dev art only.

2026-12-23 · Creator chose four openings per hangar instead of extra detailing. Dev: 2×2 dividers on 168 bays across 18 Imperial-pattern variants, including refits. Cosmetic only; launch capacity unchanged.

2026-12-23 · Creator spotted inconsistent hangar tops after subdivision. Matched the gold header on each of four openings, 18 variants in dev.

2026-12-23 · Dev · Selected ship description: Minimize keeps a single name strip across selections; Show Stats restores the previous compact/full choice. Separate dismissible inspections and brace prompts unchanged.
23 Dec 2026 · Sector maps now offer Campaign Menu for printed and custom commands. Save & Quit keeps the register. Restart returns to setup and End releases the slot; either requires explicit confirmation and successful storage before removing the selected register.
23 Dec 2026 · Creator found Restart and End redundant. Replaced Campaign Menu with direct Save & Quit (Quit Campaign before first register). Neither route deletes progress.
23 Dec 2026 · Clarification supersedes direct quit: Restart duplicated End. One Campaign Menu on sector maps; Save & Quit keeps progress, End permanently clears only this command after confirmation. No Restart.
23 Dec 2026 · Dark Eldar free Mimic approach: replace repeated binary distance and pivot prompts with movement fan, helm trim, undo, Set Course or Hold. Keep 15 cm, one pivot, obstacles and normal turn.
23 Dec · XR Dark Eldar L35: Mimic is a basic move up to 15 cm. Removed blanket terrain and ship crossing veto for players and AI. Apply normal travel hazards, preserve turn-one move. Dev.
23 Dec · XR Mimic Engine (creator supplied): first enemy marker contact within 30 cm permits the torpedo line. Corrected wide arcs, marker radius and contact order; ram hits and boarding declarations expose attacker. Solo dev.
2026-12-23 · Creator request: Setting the Table starts at 8× instead of 1×. Manual cycling and battle speed unchanged. Dev.
2026-12-23 · Mobile: orbit switch moved from overlapping shooting row to Actions during battle, both directions. Dev.
2026-12-23 · Creator request: Wolfpack Tactics Expert changes from 75% escort points to no capital ships or at least two escorts per capital ship by count. Five wins, same progress, solo and duels. Dev.
2026-12-23 · Green Tide campaign drafts: add Looted Cruisers to native catalogue. XR Orks L112–120, three native kroozers per looted cruiser. Dominator nova becomes front FP6 30cm Killkannon. Dev.
2026-12-23 · Dev: Looted Cruisers in regular Green Tide muster as well as campaign drafts, separate from Save/Clear. Fixed rosters excluded.
2026-12-23 · Dev: Hold On to Your Butts lowered from five ramming kills to one at creator request. Same saved counter and trophy.
2026-12-27 · Owner asked for Random scenario + both factions. Solo Play → Random uses filtered, released battles with two open sides, no campaign/printed overrides. My pick: distinct factions, draw factions before sublists, avoid immediate scenario repeats when possible. Preview and reroll before committing; keep the pilot setting. No change to combat, training or player saves.
