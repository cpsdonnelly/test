# New-player tutorial: draft (Claude, 15 Dec 2026)

## How to teach this game

Battlefleet Gothic has more rules than a new player can hold at once, and most of them only matter
once the basics are automatic. The tutorial should follow four principles:

1. **One new idea per lesson, used straight away.** Each lesson introduces one rule, gives the player a
   small task that needs it, and ends when the task is done. No lesson is reading only.
2. **Show the dice, never hide them.** Every roll shows what it needed and why (column, armour, shields),
   so the player learns the tables by watching them work, not by studying them.
3. **Cruiser against cruiser before fleets.** The book's Cruiser Clash is the right scale: a handful of
   ships with the core weapons (batteries, lances, torpedoes), no ordnance, no escorts, no terrain
   until late. Imperial against Chaos shows the game's central contrast: Imperial armoured prows and
   torpedoes, Chaos speed and long-range broadsides.
4. **A tame opponent first, a real one last.** Early lessons use a scripted Chaos ship that does one
   predictable thing. Only the final lesson plays the normal AI.

## The lessons

Each lesson is one short scene on a plain table. Ships are a Lunar (Imperial) and a Murder (Chaos)
unless stated; both are in the game's Cruiser Clash roster.

| # | Lesson | The player does | Rule introduced | Ends when |
|---|---|---|---|---|
| 1 | Moving | Fly the Lunar through three gates | Move at least half speed; turn 45° after 10cm; the turning arc shown as a ghost | Third gate passed |
| 2 | Arcs | Park the Lunar so a stationary Murder is in its port broadside | Fire arcs (prow, port, starboard); range bands | Murder inside the arc and 30cm |
| 3 | Batteries | Fire the broadside at a Murder that sits still | Firepower, the gunnery table, armour roll; aspect (closing / abeam / moving away) and range shift the column | Two hits scored |
| 4 | Shields and blast markers | Keep firing until the shield is down | Shields absorb hits first; each absorbed hit leaves a blast marker at the target; each marker touching a ship takes down one of its shields, and fire through markers shifts a column | Shield down and a hull hit |
| 5 | Lances | Fire the Lunar's lances at the same target | Lances hit on 4+ whatever the armour, and aspect doesn't matter; compare with batteries | Both weapon types used |
| 6 | Torpedoes | Launch the prow torpedoes at a Murder crossing ahead | Torpedo salvo moves next turn; turrets shoot torpedoes; aim ahead of a moving target | Salvo hits or misses |
| 7 | Special orders | Lock On, then Come to New Heading | Command checks against Ld; a failed check ends orders for the turn; what each order trades away | Both orders tried |
| 8 | Taking damage | The Murder now fires back; Brace for Impact once | Hits, critical hits, crippled at half hits, bracing halves your next guns | One brace used |
| 9 | Winning | Play the scripted Murder to the end | Victory points: destroyed, crippled, disengaged; the turn limit | Game ends |
| 10 | Cruiser Clash | Two Lunars against two Chaos cruisers, normal AI on Easy | Everything above together | Game ends |

After lesson 10 the player moves on to the three Starter Kit battles below, each adding one layer, with
a one-screen tip the first time a new rule appears.

## The Starter Kit battles (added 16 Dec, from the community BFG Starter Kit)

The community Starter Kit ("How To - Starter Kit", BFG Remastered) teaches through three consecutive games
with fixed fleets. Its progression fits the lesson plan above, so the tutorial ends with these three:

| Battle | Imperial Navy | Chaos | New layer |
|---|---|---|---|
| First Battle | 2 Lunar, 1 Dauntless | 2 Murder, 1 Slaughter | Cruisers only; **4-turn limit** (the kit's advice: small fleets rarely destroy a ship) |
| Second Battle | + Fleet-Admiral (Ld 8), 5 Firestorm, 3 Cobra | + Chaos Lord (Ld 8), 3 Idolator, 3 Infidel | Commanders and re-rolls, escort squadrons |
| Third Battle | + Mars battlecruiser | + Styx heavy cruiser | Carriers, fighters and bombers |

The game keeps its XR profiles and points for these ships. The Starter Kit uses BFG Remastered, which
differs from XR in a few places that touch these rosters:

| Item | Starter Kit (Remastered) | XR (the game) |
|---|---|---|
| Firestorm frigate | 40 pts | 35 pts |
| Mars battlecruiser | 270 pts | 260 pts |
| Infidel raider | 1 turret | 2 turrets |
| Murder lance variant | at most 2 per started 750 pts | no limit |
| Ld 8 Chaos commander | called "Warmaster" | Chaos Lord (a Warmaster is Ld 9, 75 pts) |
| Improved thrusters | "+5D6 on All Ahead Full" | "+D6cm on All Ahead Full" (the same: 4D6 + D6) |

Everything else on these ten ships matches. None of the differences change how the battles teach, so the
tutorial uses the game's XR values and names, without a separate rules mode.

This also answers the second open question below: First Battle pairs Murders with a Slaughter, so the
player meets two kinds of Chaos cruiser straight away.

## What the game needs for it

- A **tutorial scenario type**: fixed ships, a scripted opponent, a goal check per lesson, and the
  usual game underneath so nothing is a fake. The existing `clash` scenario already fixes the
  rosters; a lesson adds a goal and an opponent script.
- **Dice explanations** on every roll (needed already for lessons 3 to 8): the column, the
  shifts that moved it, the score needed.
- **A ghost of the move** while dragging (lesson 1) and **arc wedges** on the selected ship
  (lessons 2 to 6). Both are useful to every player, not just the tutorial.
- **A step-back button** inside lessons, so a mistake costs nothing.
- The Murder's script: lesson 3 to 6 it holds still or flies a straight line at a set speed;
  lesson 8 it closes and fires its broadside; lesson 9 it plays the normal AI with fewer guns.

## Open questions for thepangaean

- ~~Scoring before the first real game?~~ Yes (thepangaean, 16 Dec): lesson 9 teaches victory points and the turn
  limit before lesson 10, and the First Battle's 4-turn limit is explained when it starts.
- ~~Lesson 10's opponent~~ settled by the Starter Kit: Murder and Slaughter (see above).
