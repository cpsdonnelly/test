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

After lesson 10 the menu suggests the next step: Fleet Engagement at 750 points, which adds escorts,
ordnance and terrain, each with a one-screen tip the first time it appears.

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

- Should the tutorial teach the turn limit and victory points before the first real game, or leave
  scoring to lesson 10's summary screen?
- Lesson 10's opponent: two Murders, or Murder and Slaughter (faster, closer range) to show that
  Chaos ships differ?
