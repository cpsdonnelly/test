// Source matchups, not muster locks. See audit/labelRules233.md.
const labels = {
  50: ["No specific faction identified", ["Open"]], // adv-road-to-hell
  15: ["No specific faction identified", ["Open"]], // adv-unexpected-encounter
  21: ["No specific faction identified", ["Open"]], // adv-brace-for-impact
  27: ["No specific faction identified", ["Open"]], // adv-capture-station
  47: ["No specific faction identified", ["Open"]], // adv-black-hole
  52: ["No specific faction identified", ["Open"]], // adv-wrecks-o-plenty
  48: ["No specific faction identified", ["Open"]], // inv-chart
  conquest: ["No specific faction identified", ["Open"]], // inv-conquest
  5: ["No specific faction identified", ["Open"]], // inv-breakthrough
  snake: ["No specific faction identified", ["Open"]], // inv-head-snake
  44: ["No specific faction identified", ["Open"]], // inv-retrieval
  29: ["No specific faction identified", ["Open"]], // inv-defensive-ring
  39: ["Faction rules under review", ["Under review"]], // inv-port-maw
  58: ["No specific faction identified", ["Open"]], // inv-boarding-party
  64: ["No specific faction identified", ["Open"]], // inv-deadline
  207: ["No specific faction identified", ["Open"]], // ann-convoy-variants
  209: ["Named forces · Imperial / Marine", ["Named forces", "Imperial", "Marine"]], // ann-sm-scenarios
  42: ["No specific faction identified", ["Open"]], // m01-raiders
  208: ["Named forces · Imperial / Chaos / Eldar / Ork", ["Named forces", "Imperial", "Chaos", "Eldar", "Ork"]], // m01-pirates
  154: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // m01-corribra-1
  155: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // m01-corribra-2
  156: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // m01-corribra-3
  157: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // m01-corribra-4
  7: ["No specific faction identified", ["Open"]], // m04-treasure-fleet
  30: ["Faction rules under review", ["Under review"]], // m04-evacuation
  3: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // m05-cadian-line
  117: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // m06-ahriman
  86: ["Named forces · Imperial / Tyranid", ["Named forces", "Imperial", "Tyranid"]], // m07-rath-last-stand
  36: ["Faction rules under review", ["Under review"]], // m07-wolf-packs-raid
  118: ["No specific faction identified", ["Open"]], // m08-antioc-1
  119: ["No specific faction identified", ["Open"]], // m08-antioc-2
  120: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // m08-antioc-3
  121: ["No specific faction identified", ["Open"]], // m08-antioc-4
  71: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // m08-execution-hour
  2: ["Faction rules under review", ["Under review"]], // m09-siege
  103: ["Named forces · Tyranid / Marine", ["Named forces", "Tyranid", "Marine"]], // m10-macragge
  101: ["No specific faction identified", ["Open"]], // m12-numitor
  102: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // m13-cold-passage
  9: ["Named forces · Dark Eldar", ["Named forces", "Dark Eldar"]], // m13-murder
  131: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // m13-cerberus-1-into-the-nebula
  132: ["Faction rules under review", ["Under review"]], // m14-cerberus-2-warp-space
  133: ["Faction rules under review", ["Under review"]], // m14-cerberus-3-hold-the-line
  134: ["Named forces · Imperial / Chaos / Eldar", ["Named forces", "Imperial", "Chaos", "Eldar"]], // m14-cerberus-4-apotheosis
  196: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // m14-gauntlet
  parol132: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // m14-parols-bait
  pelu: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // m14-pelucidar
  210: ["Faction rules under review", ["Under review"]], // m16-belis-corona-campaign
  124: ["Faction rules under review", ["Under review"]], // m16-crown-belt
  125: ["Faction rules under review", ["Under review"]], // m16-bairsten-prime
  127: ["Faction rules under review", ["Under review"]], // m16-laurentix
  129: ["Faction rules under review", ["Under review"]], // m16-belis-corona-battle
  211: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // m18-elaysion-campaign
  123: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // m18-elaysion-battle-1-reconnaissance
  126: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // m18-elaysion-battle-2-evacuation
  128: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // m18-elaysion-battle-3-centris
  89: ["Named forces · Imperial / Tau", ["Named forces", "Imperial", "Tau"]], // m19-cruiser-crash-hydrass
  91: ["Named forces · Imperial / Tau", ["Named forces", "Imperial", "Tau"]], // m19-evacuation-sylkell
  158: ["Faction rules under review", ["Under review"]], // nem-death-governor
  161: ["No specific faction identified", ["Open"]], // nem-guns-naravona
  167: ["No specific faction identified", ["Open"]], // nem-shadow-comet
  164: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // nem-line-gehenna
  78: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // nem-kravertus
  105: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // nem-great-armada
  109: ["Named forces · Tau / Eldar", ["Named forces", "Tau", "Eldar"]], // nem-longest-travel
  43: ["No specific faction identified", ["Open"]], // nem-recon-force
  4: ["No specific faction identified", ["Open"]], // nem-tearing-flanks
  51: ["No specific faction identified", ["Open"]], // nem-titan-clash
  26: ["No specific faction identified", ["Open"]], // nem-capture-hulk
  14: ["No specific faction identified", ["Open"]], // nem-ambush
  31: ["No specific faction identified", ["Open"]], // nem-gunnery-practice
  clash: ["No specific faction identified", ["Open"]], // bk-cruiser-clash
  bait: ["No specific faction identified", ["Open"]], // bk-the-bait
  chance: ["No specific faction identified", ["Open"]], // bk-chance-encounter
  raid: ["No specific faction identified", ["Open"]], // bk-the-raiders
  blockade: ["No specific faction identified", ["Open"]], // bk-blockade-run
  daemon131: ["Campaign · Forces of Order vs Chaos", ["Named forces", "Chaos"]], // bk-daemon-blockade
  hidden: ["No specific faction identified", ["Open"]], // bk-convoy
  rear: ["No specific faction identified", ["Open"]], // bk-rearguard-attack
  navigate: ["No specific faction identified", ["Open"]], // bk-navigate-the-storm
  docks: ["No specific faction identified", ["Open"]], // bk-destroy-the-docks
  purge: ["No specific faction identified", ["Open"]], // bk-exterminatus
  alien135: ["No specific faction identified", ["Open"]], // bk-alien-intervention
  surprise136: ["No specific faction identified", ["Open"]], // bk-surprise-attack
  assault: ["No specific faction identified", ["Open"]], // bk-planetary-assault
  escalation: ["No specific faction identified", ["Open"]], // bk-escalating-engagement
  engage: ["No specific faction identified", ["Open"]], // bk-fleet-engagement
  mach: ["Chaos attacks · Imperial Navy defends", ["Named forces", "Chaos", "Imperial"]], // bk-macharias-end
  77: ["Named forces · Tau / Marine", ["Named forces", "Tau", "Marine"]], // dd-hunter-prey
  80: ["Named forces · Imperial / Tau", ["Named forces", "Imperial", "Tau"]], // dd-light-and-darkness
  97: ["Named forces · Tau / Rogue Trader", ["Named forces", "Tau", "Rogue Trader"]], // dd-stolen-goods
  56: ["Named forces · Chaos / Tau", ["Named forces", "Chaos", "Tau"]], // dd-barrage
  63: ["Named forces · Tau / Ork", ["Named forces", "Tau", "Ork"]], // dd-crossfire
  93: ["Named forces · Imperial / Tau", ["Named forces", "Imperial", "Tau"]], // dd-silent-strike
  76: ["Named forces · Tau", ["Named forces", "Tau"]], // dd-hunter-cadre
  54: ["Named forces · Tau / Eldar", ["Named forces", "Tau", "Eldar"]], // dd-another-day
  79: ["Named forces · Tau / Dark Eldar", ["Named forces", "Tau", "Dark Eldar"]], // dd-into-darkness
  143: ["Named forces · Tau", ["Named forces", "Tau"]], // dd-ch1-m1
  152: ["Named forces · Tau / Necron", ["Named forces", "Tau", "Necron"]], // dd-ch1-m2
  150: ["Named forces · Tau", ["Named forces", "Tau"]], // dd-ch1-m3
  138: ["Named forces · Tau / Necron", ["Named forces", "Tau", "Necron"]], // dd-ch1-m4
  136: ["Named forces · Imperial / Tau", ["Named forces", "Imperial", "Tau"]], // dd-ch1-m5
  148: ["Named forces · Tau", ["Named forces", "Tau"]], // dd-ch1-m6
  146: ["Named forces · Tau", ["Named forces", "Tau"]], // dd-ch1-sub7
  145: ["Named forces · Tau / Necron", ["Named forces", "Tau", "Necron"]], // dd-ch1-m7
  135: ["Named forces · Tau / Marine", ["Named forces", "Tau", "Marine"]], // dd-ch1-m8
  141: ["Named forces · Tau", ["Named forces", "Tau"]], // dd-ch1-sub9
  140: ["Named forces · Tau", ["Named forces", "Tau"]], // dd-ch1-m9
  149: ["Named forces · Tau", ["Named forces", "Tau"]], // dd-ch1-m10
  142: ["Named forces · Tau / Tyranid", ["Named forces", "Tau", "Tyranid"]], // dd-ch2-claw
  153: ["Named forces · Tau", ["Named forces", "Tau"]], // dd-ch2-supply
  151: ["Named forces · Tau / Eldar / Tyranid", ["Named forces", "Tau", "Eldar", "Tyranid"]], // dd-ch2-nightmares
  139: ["Named forces · Tau / Ork", ["Named forces", "Tau", "Ork"]], // dd-ch2-spirit
  137: ["Named forces · Tau / Tyranid", ["Named forces", "Tau", "Tyranid"]], // dd-ch2-rising
  147: ["Named forces · Tau / Tyranid", ["Named forces", "Tau", "Tyranid"]], // dd-ch2-abandon
  144: ["Named forces · Tau / Eldar / Tyranid", ["Named forces", "Tau", "Eldar", "Tyranid"]], // dd-ch2-ever
  90: ["Faction rules under review", ["Under review"]], // fm01-pursuit-at-resvar-six
  88: ["Faction rules under review", ["Under review"]], // fm01-assault-on-prayen
  40: ["No specific faction identified", ["Open"]], // privateer-s1-wolf-packs
  41: ["Named forces · Tau", ["Named forces", "Tau"]], // privateer-s2-tau-space-tau-trade
  87: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // fo26-reunion-at-daemon-run
  98: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // fo27-surprise-at-lachlon-ii
  110: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // fo28-port-maw-blockade
  107: ["Named forces · Imperial / Chaos / Eldar", ["Named forces", "Imperial", "Chaos", "Eldar"]], // fo34-fate-of-the-abhorrence
  130: ["Named forces · Imperial", ["Named forces", "Imperial"]], // fo53-battle-over-kotol
  84: ["Named forces · Imperial / Eldar / Ork", ["Named forces", "Imperial", "Eldar", "Ork"]], // fo69-planet-fall
  iyanden: ["Named forces · Eldar", ["Named forces", "Eldar"]], // fm03-craftworld-assault
  168: ["Named forces · Eldar / Ork", ["Named forces", "Eldar", "Ork"]], // star-1-dark-crescent
  169: ["Named forces · Chaos / Eldar", ["Named forces", "Chaos", "Eldar"]], // star-2-veil-sorrow
  170: ["Named forces · Imperial / Eldar", ["Named forces", "Imperial", "Eldar"]], // star-3-path-shadows
  171: ["Named forces · Imperial / Eldar", ["Named forces", "Imperial", "Eldar"]], // star-4-grace
  173: ["Named forces · Tau / Eldar", ["Named forces", "Tau", "Eldar"]], // star-5-tragedy
  174: ["Named forces · Tau / Eldar", ["Named forces", "Tau", "Eldar"]], // star-6-unravelling
  175: ["Named forces · Dark Eldar / Eldar", ["Named forces", "Dark Eldar", "Eldar"]], // star-7-prophecy
  176: ["Named forces · Chaos / Eldar", ["Named forces", "Chaos", "Eldar"]], // star-8-tears
  172: ["Named forces · Chaos / Eldar", ["Named forces", "Chaos", "Eldar"]], // star-9-starblade
  193: ["No specific faction identified", ["Open"]], // tv-bbgm-raiders
  202: ["No specific faction identified", ["Open"]], // tv-bbgm-defensive-ring
  187: ["No specific faction identified", ["Open"]], // tv-bbgm-convoy
  186: ["No specific faction identified", ["Open"]], // tv-bbgm-chance-encounter
  185: ["No specific faction identified", ["Open"]], // tv-bbgm-blockade-run
  205: ["No specific faction identified", ["Open"]], // tv-bbgm-retrieval
  195: ["No specific faction identified", ["Open"]], // tv-bbgm-the-bait
  188: ["No specific faction identified", ["Open"]], // tv-bbgm-escalating-engagement
  189: ["No specific faction identified", ["Open"]], // tv-bbgm-exterminatus
  190: ["No specific faction identified", ["Open"]], // tv-bbgm-fleet-engagement
  192: ["Faction rules under review", ["Under review"]], // tv-bbgm-planetary-assault
  38: ["No specific faction identified", ["Open"]], // tv-points-of-interest
  46: ["No specific faction identified", ["Open"]], // tv-star-fort-assault
  8: ["No specific faction identified", ["Open"]], // tv-patrol-war
  204: ["Faction rules under review", ["Under review"]], // tv-pirate-hulks-revised
  10: ["No specific faction identified", ["Open"]], // tp-a1-manna
  197: ["No specific faction identified", ["Open"]], // tp-a2-road-to-hell
  11: ["No specific faction identified", ["Open"]], // tp-a3-space-power
  12: ["No specific faction identified", ["Open"]], // tp-a4-edge-of-warp
  13: ["No specific faction identified", ["Open"]], // tp-a5-scavenger-hunt
  198: ["No specific faction identified", ["Open"]], // tp-a6-black-hole
  16: ["No specific faction identified", ["Open"]], // tp-b1-sink-bismark
  17: ["No specific faction identified", ["Open"]], // tp-b2-supply-run
  199: ["No specific faction identified", ["Open"]], // tp-b3-unexpected-encounter
  18: ["No specific faction identified", ["Open"]], // tp-b4-derelict-base
  19: ["No specific faction identified", ["Open"]], // tp-b5-research-platform
  20: ["No specific faction identified", ["Open"]], // tp-b6-retrieve-salvage
  22: ["No specific faction identified", ["Open"]], // tp-c1-protect-salvage
  200: ["No specific faction identified", ["Open"]], // tp-c2-brace-for-impact
  201: ["No specific faction identified", ["Open"]], // tp-c3-wrecks
  23: ["No specific faction identified", ["Open"]], // tp-c4-neutron-star
  24: ["No specific faction identified", ["Open"]], // tp-c5-shepard-moon
  25: ["No specific faction identified", ["Open"]], // tp-c6-hide-seek
  75: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // wr-mobeel-narrows
  92: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // wr-siege-fularis
  60: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // wr-thousand-voices
  55: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // wr-assassination
  70: ["Named forces · Imperial / Eldar / Ork", ["Named forces", "Imperial", "Eldar", "Ork"]], // wr-eliarenaths-gift
  95: ["Named forces · Imperial", ["Named forces", "Imperial"]], // wr-space-wolf-wolf-hunt
  96: ["Named forces · Imperial", ["Named forces", "Imperial"]], // wr-space-wolf-hunter-hunted
  114: ["Faction rules under review", ["Under review"]], // wr-who-goes-there
  59: ["Named forces · Diasporex", ["Named forces", "Diasporex"]], // wr-cat-and-mouse
  111: ["Named forces · Diasporex", ["Named forces", "Diasporex"]], // wr-solar-collectors
  62: ["Named forces · Imperial", ["Named forces", "Imperial"]], // wr-convoy-battle
  72: ["Named forces · Tau / Tyranid", ["Named forces", "Tau", "Tyranid"]], // wr-fall-of-arcianr
  113: ["Named forces · Tau / Tyranid", ["Named forces", "Tau", "Tyranid"]], // wr-unknown-weapons
  74: ["Faction rules under review", ["Under review"]], // wr-fannons-patrol
  34: ["No specific faction identified", ["Open"]], // wr-minor-engagement
  194: ["Faction rules under review", ["Under review"]], // wr-special-surprise-attack-limante
  73: ["Named forces · Imperial / Tau / Dark Eldar", ["Named forces", "Imperial", "Tau", "Dark Eldar"]], // wr-falling-down
  28: ["No specific faction identified", ["Open"]], // wr-darkening-technology-raid
  32: ["No specific faction identified", ["Open"]], // wr-looting-hulk-race
  33: ["No specific faction identified", ["Open"]], // wr-looting-hulk-perimeter
  83: ["Faction rules under review", ["Under review"]], // wr-pirate-hulks-scenario-2
  165: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // wr-spreading-war-raid-1-convoy
  166: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // wr-spreading-war-raid-2-orbital
  162: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // wr-spreading-war-raid-3-counter-strike
  66: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // wr-death-and-glory
  65: ["Named forces · Imperial", ["Named forces", "Imperial"]], // wr-death-and-glory-2-rear-guard
  68: ["Named forces · Imperial", ["Named forces", "Imperial"]], // wr-down-the-slot
  69: ["Named forces · Imperial", ["Named forces", "Imperial"]], // wr-down-the-slot-2-wrecking-yard
  85: ["Named forces · Imperial", ["Named forces", "Imperial"]], // wr-planetary-assault-spreading-war
  99: ["Named forces · Imperial / Marine", ["Named forces", "Imperial", "Marine"]], // wr-take-the-stations
  81: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // wr-ork-twin-raids-1
  82: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // wr-ork-twin-raids-2
  191: ["No specific faction identified", ["Open"]], // wr-fleet-engagement-variant
  61: ["Named forces · Imperial / Ork", ["Named forces", "Imperial", "Ork"]], // wr-contact
  108: ["Named forces · Imperial / Rogue Trader", ["Named forces", "Imperial", "Rogue Trader"]], // wr-hammer-needs-anvil
  67: ["Named forces · Imperial / Diasporex", ["Named forces", "Imperial", "Diasporex"]], // wr-diversions
  177: ["Named forces · Eldar", ["Named forces", "Eldar"]], // wr-haven-asteroids
  181: ["Named forces · Eldar", ["Named forces", "Eldar"]], // wr-haven
  184: ["No specific faction identified", ["Open"]], // wr-commerce-raiders
  183: ["Named forces · Tyranid", ["Named forces", "Tyranid"]], // wr-solblade-master-node
  163: ["Named forces · Tyranid", ["Named forces", "Tyranid"]], // wr-solblade-let-them-burn
  115: ["Named forces · Tyranid", ["Named forces", "Tyranid"]], // wr-solblade-kill-the-hive
  122: ["Named forces · Imperial / Tyranid", ["Named forces", "Imperial", "Tyranid"]], // wr-solblade-asteroids
  116: ["Named forces · Tyranid", ["Named forces", "Tyranid"]], // wr-solblade-ahbtospars-folly
  159: ["Named forces · Tyranid", ["Named forces", "Tyranid"]], // wr-solblade-do-not-falter
  1: ["Raid · No specific faction identified", ["Open"]], // wr-the-trap
  53: ["Named forces · Rogue Trader / Inquisition / Mechanicus", ["Named forces", "Rogue Trader", "Inquisition", "Mechanicus"]], // wr-eisner-incident
  104: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // wr-engagement-at-norduun
  106: ["Named forces", ["Named forces"]], // wr-fall-of-hyra
  6: ["No specific faction identified", ["Open"]], // wr-shattered-gate
  57: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // wr-battle-of-srinagar
  35: ["No specific faction identified", ["Open"]], // wr-nest-raid
  37: ["No specific faction identified", ["Open"]], // wr-planetary-disease
  49: ["No specific faction identified", ["Open"]], // wr-the-corpse
  45: ["No specific faction identified", ["Open"]], // wr-scavengers-assemble
  100: ["No specific faction identified", ["Open"]], // ws-callavell
  203: ["No specific faction identified", ["Open"]], // ws-hunter-prey
  112: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // ws-torpedo-run
  206: ["Named forces · Marine", ["Named forces", "Marine"]], // ws-cleanse-race-is-on
  179: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // pk-corribra-blockade
  178: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // pk-corribra-baiting-violator
  180: ["Named forces · Chaos / Eldar", ["Named forces", "Chaos", "Eldar"]], // pk-corribra-eldar-enter
  160: ["Named forces · Imperial / Chaos", ["Named forces", "Imperial", "Chaos"]], // pk-corribra-escalation
  182: ["Named forces · Imperial / Chaos / Eldar", ["Named forces", "Imperial", "Chaos", "Eldar"]], // pk-corribra-liberation
  94: ["Named forces · Imperial / Ork / Marine", ["Named forces", "Imperial", "Ork", "Marine"]], // pk-space-hulk-convoy
  gauntlet: ["Orks attack · Imperial Navy defends", ["Named forces","Ork","Imperial"]]
}
export function fleetLabel(k,r){return labels[r?.n ?? k]}
