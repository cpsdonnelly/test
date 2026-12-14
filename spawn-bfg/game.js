import {promote111} from './promotion111.js'
import {footprint} from "./bases.js"
import {officer79,squad79,fractionVP,unitVP,scoreHull79} from './victory.js'
import { fleet89, medal, solo, profile, sink } from "./honours.js"
import {stop138,damage138,pulse138} from './iyanden.js';
import {exit98,count98,field98,clear98} from './storm98.js';
import {open73,divide71,call71,enter71} from './contacts.js';
import {merchant62,combine62,caste62,systems62,hulls62,outfit62} from './tauEmpire.js';
import { man, trade, ledger, delta, captain, fitTrade, refRule, yardMenu } from './expedition.js';
import {breach,lineZone,lineOK,barrier,status58} from './breaker.js';
import { choices57,check57,profile57,morph62,fee62,why62,fit62 } from './biofit.js';
import { tactics } from "./tactics.js";
import { dock } from "./docks.js";
import {options46,fee46,allowed46,limit46} from "./mineFits.js";
import { charter67,claim67,score67,pull67,port65,portPoints65,divides63,return63,missions, missionZones, prepMission, addFreight, cargoReport, missionExit } from "./missions.js";
import {helm, panel, course, trimHeading, newBearing, doubleDial} from "./helm.js";
import {intercepts,flySpeed,interceptLoss,stalled,sortie,hawk,flightRank,mms} from "./flights.js";
// BATTLEFLEET: a top-down fleet battle after Battlefleet Gothic (the creator's BFG:XR simulator: its gunnery table,
// its turn sequence, its movement, squadron and deployment rules). You command a 1000-point Imperial fleet; a
// 1000-point Chaos fleet comes out of a warp rift against you, played by the table's own mind. Both admirals roll
// off and deploy a ship or squadron at a time, roll again for the first turn, then fight eight turns.
// Each device plays its own battle: everything here is this device's own (local things, plain variables).
import { duel } from "./online.js";
import { sound } from "lib/sound";
import { fullMuster, commands, planetaryCosts, planetary, genericMine, pylonProfile } from "./musterRules.js";
import { marks, tmarks } from "./board.js";

const CM = 0.1;               // meters of the world per game centimeter
const HW = 6, HD = 4;          // the table's half width and depth, meters (120 x 80 cm)
const BASE = 0.16;             // a small (32mm) base's radius, meters; a large (60mm) base is LARGE
const LARGE = 0.3;
const BM = 0.07;               // a blast marker's radius, meters
const TR = 0.11;              // a torpedo marker's reach, meters (the booklet's 2.5 x 2 cm marker)
const TURNS = 8;               // turns in a battle (the cruiser clash: eight turns each)
const SHIP_Y = 0.24;           // how high the hulls stand over the mat on their flight stands
const COHERE = 15 * CM;        // squadron coherency (core s.8): each ship within 15cm of another, stem to stem
const ZONE_DEPTH = 15;         // deployment zones: 15cm from each long edge (my pick for this 80cm-deep table)
const PIECES = 3;               // in place-anywhere set-up, each admiral puts down this many phenomena (my pick)

// GUNNERY TABLE (gunnery_table.csv): dice by firepower 1..20 and column A..E
const GUN = [[1,1,1,0,0],[2,1,1,1,0],[3,2,2,1,1],[4,3,2,1,1],[5,4,3,2,1],[5,4,3,2,1],[6,5,4,2,1],[7,6,4,3,2],[8,6,5,3,2],[9,7,5,4,2],[10,8,6,4,2],[11,8,6,4,2],[12,9,7,5,3],[13,10,7,5,3],[14,11,8,5,3],[14,11,8,6,3],[15,12,9,6,3],[16,13,9,6,4],[17,13,10,7,4],[18,14,10,7,4]];
const gunDice = (fp, col) => fp <= 0 ? 0 : fp > 20 ? GUN[19][col] + gunDice(fp - 20, col) : GUN[fp - 1][col];
const COLS = ["A", "B", "C", "D", "E"];

// profiles from bfgxr/data/ships.json. turn: degrees a turn may be; pivot: cm straight before it (escorts: none)
import {capitals85} from './capitals85.js'
const CLASSES = {...capitals85,
  pylon: pylonProfile,
  // sector-list ships (bfgxr/data/ships.json): Gothic, Tyrant, Overlord, Dauntless, Sword, Firestorm; Hades, Acheron, Iconoclast
  gothic: { title: "Gothic-class Cruiser", kind: "cr", hp: 8, speed: 20, pivot: 10, shields: 2, armorFront: 6, armor: 5, turrets: 2,
    weapons: [{ name: "Port lances", arc: "left", range: 30, lance: 4 }, { name: "Starboard lances", arc: "right", range: 30, lance: 4 }, { name: "Prow torpedoes", arc: "front", torp: 6, speed: 30, loaded: true }] },
  victory:{title:'Victory-class Battleship',kind:'bb',large:true,ponderous:true,hp:12,speed:20,pivot:15,shields:4,armorFront:6,armor:5,turrets:4,weapons:[{name:'Port lances',arc:'left',range:60,lance:4},{name:'Starboard lances',arc:'right',range:60,lance:4},{name:'Dorsal macrobatteries',mount:'dorsal',arcs:['left','front','right'],range:60,fp:9},{name:'Prow nova cannon',arc:'front',nova:true,min:30,range:150}]},
  tyrant: { title: "Tyrant-class Cruiser", kind: "cr", hp: 8, speed: 20, pivot: 10, shields: 2, armorFront: 6, armor: 5, turrets: 2,
    weapons: [{ name: "Port batteries (45cm)", arc: "left", range: 45, fp: 4 }, { name: "Starboard batteries (45cm)", arc: "right", range: 45, fp: 4 },
      { name: "Port batteries (30cm)", arc: "left", range: 30, fp: 6 }, { name: "Starboard batteries (30cm)", arc: "right", range: 30, fp: 6 }, { name: "Prow torpedoes", arc: "front", torp: 6, speed: 30, loaded: true }] },
  overlord: { title: "Overlord-class Battlecruiser", kind: "bc", hp: 8, speed: 20, pivot: 10, shields: 2, armorFront: 6, armor: 5, turrets: 2,
    weapons: [{ name: "Port macrobatteries", arc: "left", range: 60, fp: 8 }, { name: "Starboard macrobatteries", arc: "right", range: 60, fp: 8 },
      { name: "Dorsal lances", arcs: ["left", "front", "right"], mount: "dorsal", range: 60, lance: 2 }, { name: "Prow torpedoes", arc: "front", torp: 6, speed: 30, loaded: true }] },
  dauntless: { title: "Dauntless-class Light Cruiser", kind: "lc", hp: 6, speed: 25, pivot: 10, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 1,
    weapons: [{ name: "Port macrobatteries", arc: "left", range: 30, fp: 4 }, { name: "Starboard macrobatteries", arc: "right", range: 30, fp: 4 }, { name: "Prow lances", arc: "front", range: 30, lance: 3 }] },
  sword: { title: "Sword-class Frigate", escort: true, hp: 1, speed: 25, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 4 }] },
  firestorm: { title: "Firestorm-class Frigate", escort: true, hp: 1, speed: 25, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 2 }, { name: "Lance", arc: "front", range: 30, lance: 1 }] },
  hades: { title: "Hades-class Heavy Cruiser", kind: "hc", hp: 8, speed: 25, pivot: 10, shields: 2, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Port batteries", arc: "left", range: 45, fp: 10 }, { name: "Starboard batteries", arc: "right", range: 45, fp: 10 },
      { name: "Dorsal lances", arcs: ["left", "front", "right"], mount: "dorsal", range: 60, lance: 2 }, { name: "Prow lances", arc: "front", range: 60, lance: 2 }] },
  acheron: { title: "Acheron-class Heavy Cruiser", kind: "hc", hp: 8, speed: 25, pivot: 10, shields: 2, armorFront: 5, armor: 5, turrets: 3,
    weapons: [{ name: "Port lances", arc: "left", range: 60, lance: 2 }, { name: "Starboard lances", arc: "right", range: 60, lance: 2 },
      { name: "Dorsal lances", arcs: ["left", "front", "right"], mount: "dorsal", range: 45, lance: 2 }, { name: "Prow batteries", arcs: ["left", "front", "right"], mount: "prow", range: 45, fp: 6 }] },
  endeavour: { title: "Endeavour-class Light Cruiser", kind: "lc", hp: 6, speed: 20, pivot: 10, turn: 90, shields: 1, armorFront: 6, armor: 5, turrets: 2,
    weapons: [{ name: "Port macrobatteries", arc: "left", range: 30, fp: 6 }, { name: "Starboard macrobatteries", arc: "right", range: 30, fp: 6 },
      { name: "Prow macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 2 }, { name: "Prow torpedoes", arc: "front", torp: 2, speed: 30, loaded: true }] },
  // Adeptus Astartes (03_space-marines.md): 6+ armour all round; bombardment cannons hit on 4+ whatever the armour;
  // Thunderhawk bays (multi-role: they launch as fighters, bombers or boats here)
  smbarge: { title: "Space Marine Battle Barge", kind: "bb", hp: 12, speed: 20, pivot: 15, shields: 4, armorFront: 6, armor: 6, turrets: 4, large: true, ponderous: true,
    weapons: [{ name: "Thunderhawk bays (prow S3)", bays: 3, mount: "bays", arc: "front", loaded: true },
      { name: "Port macrobatteries", arc: "left", range: 45, fp: 12 }, { name: "Starboard macrobatteries", arc: "right", range: 45, fp: 12 },
      { name: "Dorsal bombardment cannon", arcs: ["left", "front", "right"], mount: "dorsal", range: 30, fp: 8, bomb: true },
      { name: "Prow torpedoes", arc: "front", torp: 6, speed: 30, loaded: true }] },
  smstrike: { title: "Space Marine Strike Cruiser", kind: "cr", hp: 6, speed: 25, pivot: 10, turn: 90, shields: 1, armorFront: 6, armor: 6, turrets: 2,
    weapons: [{ name: "Thunderhawk bays (prow S2)", bays: 2, mount: "bays", arc: "front", loaded: true },
      { name: "Port macrobatteries", arc: "left", range: 30, fp: 4 }, { name: "Starboard macrobatteries", arc: "right", range: 30, fp: 4 },
      { name: "Prow bombardment cannon", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 3, bomb: true }] },
  vanguard: { title: "Space Marine Vanguard Cruiser", kind: "vc", hp: 6, speed: 25, pivot: 10, turn: 90, shields: 1, armorFront: 6, armor: 6, turrets: 3,
    weapons: [{ name: "Thunderhawk bay (prow S1)", bays: 1, mount: "bays", arc: "front", loaded: true },
      { name: "Port macrobatteries", arc: "left", range: 30, fp: 5 }, { name: "Starboard macrobatteries", arc: "right", range: 30, fp: 5 },
      { name: "Prow torpedoes", arc: "front", torp: 4, speed: 30, loaded: true }] },
  gladius: { title: "Gladius-class Frigate", escort: true, hp: 1, speed: 30, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 4 }] },
  hunter: { title: "Hunter-class Destroyer", escort: true, hp: 1, speed: 35, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 1,
    weapons: [{ name: "Macrobattery", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 1 }, { name: "Torpedoes", arc: "front", torp: 2, speed: 30, loaded: true }] },
  nova: { title: "Nova-class Frigate", escort: true, hp: 1, speed: 35, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 1,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 2 }, { name: "Lance", arcs: ["left", "front", "right"], mount: "prow", range: 30, lance: 1 }] },
  // Orks (11_orks.md): gunz with random firepower (fpD: dice, sides, plus; fp is its average, for the card and the
  // table's mind), heavy gunz with a second firepower inside 15cm (fpNear). 6+ prow armour, 5+ elsewhere (escorts 4+)
  killkroozer: { title: "Ork Kill Kroozer", armorRear:4, kind: "cr", hp: 10, speed: 20, pivot: 10, shields: 1, armorFront: 6, armor: 5, turrets: 3,
    weapons: [{ name: "Prow gunz (D6+6)", arc: "front", range: 45, fp: 9, fpD: [1, 6, 6] }, { name: "Prow heavy gunz", arc: "front", range: 30, fp: 6, fpNear: 10 },
      { name: "Port gunz", arc: "left", range: 30, fp: 6 }, { name: "Starboard gunz", arc: "right", range: 30, fp: 6 },
      { name: "Port heavy gunz", arc: "left", range: 30, fp: 4, fpNear: 6 }, { name: "Starboard heavy gunz", arc: "right", range: 30, fp: 4, fpNear: 6 }] },
  terrorship: { title: "Ork Terror Ship", armorRear:4, kind: "cr", hp: 10, speed: 20, pivot: 10, shields: 1, armorFront: 6, armor: 5, turrets: 3,
    weapons: [{ name: "Launch bays (port S2 + starboard S2)", bays: 4, mount: "bays", arc: "left", loaded: true },
      { name: "Prow gunz (D6+4)", arc: "front", range: 45, fp: 7, fpD: [1, 6, 4] }, { name: "Prow heavy gunz", arc: "front", range: 30, fp: 6, fpNear: 10 },
      { name: "Port gunz", arc: "left", range: 30, fp: 6 }, { name: "Starboard gunz", arc: "right", range: 30, fp: 6 }] },
  gorbag: { title: "Gorbag’s Revenge", ponderous:true,kind: "bb", hp: 12, speed: 20, pivot: 15, shields: 2, armorFront: 6, armor: 5, turrets: 4, large: true,
    weapons: [{ name: "Launch bays (D3+5)", randomBay:true, bays: 8, mount: "bays", arc: "left", loaded: true },
      { name: "Prow gunz (D6+6)", arc: "front", range: 45, fp: 9, fpD: [1, 6, 6] }, { name: "Prow torpedoes D6+4", arc:"front",torp:10,loaded:true,speed:30,random63:1,extra63:4 },
      { name: "Port gunz", arc: "left", range: 30, fp: 6 }, { name: "Starboard gunz", arc: "right", range: 30, fp: 6 },
      { name: "Port heavy gunz", arc: "left", range: 30, fp: 6, fpNear: 10 }, { name: "Starboard heavy gunz", arc: "right", range: 30, fp: 6, fpNear: 10 }] },
  slamblasta: { title: "Slamblasta Battleship", ponderous:true,kind: "bb", hp: 12, speed: 20, pivot: 15, shields: 2, armorFront: 6, armor: 5, turrets: 4, large: true,
    weapons: [{ name: "Launch bays (D3+1)", randomBay:true, bays: 4, mount: "bays", arc: "left", loaded: true },
      { name: "Prow gunz (D6+6)", arc: "front", range: 45, fp: 9, fpD: [1, 6, 6] }, { name: "Prow Zzapp gunz", arc: "front", range: 45, lance:5, zz70:true,zzBase73:3 },
      { name: "Port gunz", arc: "left", range: 30, fp: 10 }, { name: "Starboard gunz", arc: "right", range: 30, fp: 10 },
      { name: "Port heavy gunz", arc: "left", range: 30, fp: 6, fpNear: 10 }, { name: "Starboard heavy gunz", arc: "right", range: 30, fp: 6, fpNear: 10 }] },
  pk102:{title:'Planet Killer',large:true,fac:'chaos',kind:'bb',hp:14,speed:20,pivot:15,shields:4,armorFront:5,armor:5,turrets:5,weapons:[...['left','right'].map(arc=>({name:'Macrobatteries',range:60,arc,fp:6})),{name:'Prow batteries',arcs:['left','front','right'],mount:'prow',fp:12,range:60},{name:'Lances',arcs:['front','left','right'],mount:'dorsal',lance:6,range:60},{name:'Prow torps L/F/R',arc:'front',wide120:true,torp:9,loaded:true,speed:30}]},
  levi96:{title:'Ork Space Hulk',kind:'levi',large:true,fac:'orks',ldFix:6,hp:40,turn:45,pivot:10,ponderous:true,speed:10,turrets:6,shields:3,armorFront:4,armor:4,weapons:[...['front','left','right'].map(arc=>({name:'Gunz 2D6+6',arc,range:45,fp:13,fpD:[2,6,6]})),{name:'Heavy Gunz',arc:'front',range:30,fp:8,fpNear:12},{name:'Lances',arcs:['front','left','right','rear'],mount:'dorsal',lance:4,range:60},...['front','left','right'].map(arc=>({name:arc+' torps 2D6',arc,speed:30,random63:2,extra63:0,loaded:true,torp:12})),{name:'Port + starboard D6+2',arc:'left',mount:'bays',randomBay:true,loaded:true,bays:16}]},
  rok87:{title:'Ork Rok',kind:'rok',system:true,fac:'orks',ponderous:true,hp:8,speed:10,turn:0,pivot:0,shields:1,armorFront:5,armor:5,turrets:2,weapons:[{name:'Gunz D6+6',arcs:['front','left','right','rear'],mount:'dorsal',range:45,fp:9,fpD:[1,6,6]},{name:'Heavy Gunz',arcs:['front','left','right','rear'],mount:'dorsal',range:30,fp:2,fpNear:6},{name:'Torps D6',arc:'front',allround:true,torp:6,speed:30,loaded:true,random63:1,extra63:0}]},
  hammer74: { title: "Hammer Battlekroozer", ponderous:true,kind: "bc", hp: 10, speed: 20, pivot: 10, shields: 2, armorFront: 6, armor: 5, turrets: 3,
    weapons: [{ name: "Launch bays (D3+1)", randomBay:true, bays: 4, mount: "bays", arc: "left", loaded: true },
      { name: "Prow gunz (D6+6)", arc: "front", range: 45, fp: 9, fpD: [1, 6, 6] }, { name: "Kustom Kannon", arc: "front", range: 30, fp: 6, bomb:true,dual74:true,loaded:true }, {name:"Kustom torps D6+2",arc:"front",torp:8,loaded:true,speed:30,random63:1,extra63:2,dual74:true },
      { name: "Port gunz", arc: "left", range: 30, fp: 6 }, { name: "Starboard gunz", arc: "right", range: 30, fp: 6 },
      { name: "Port heavy gunz", arc: "left", range: 30, fp: 6, fpNear: 10 }, { name: "Starboard heavy gunz", arc: "right", range: 30, fp: 6, fpNear: 10 }] },
  dethdeala: { title: "Dethdeala Battleship", ponderous:true,kind: "bb", hp: 12, speed: 25, pivot: 15, shields: 2, armorFront: 6, armor: 5, turrets: 4, large: true,
    weapons: [{ name: "Launch bays (D3+1)", randomBay:true, bays: 4, mount: "bays", arc: "left", loaded: true },
      { name: "Prow gunz (D6+6)", arc: "front", range: 45, fp: 9, fpD: [1, 6, 6] }, { name: "Prow Killkannon", arc: "front", range: 30, fp: 6, bomb:true },
      { name: "Port gunz", arc: "left", range: 30, fp: 8 }, { name: "Starboard gunz", arc: "right", range: 30, fp: 8 },
      { name: "Port heavy gunz", arc: "left", range: 30, fp: 6, fpNear: 10 }, { name: "Starboard heavy gunz", arc: "right", range: 30, fp: 6, fpNear: 10 }] },
  basha:{title:'Basha Lite Kroozer',kind:'cr',hp:8,speed:20,pivot:10,shields:1,armorFront:6,armor:5,armorRear:4,turrets:3,weapons:[{name:'Prow gunz',arc:'front',range:45,fp:5,fpD:[1,6,2]},{name:'Prow heavy gunz',arc:'front',range:30,fp:4,fpNear:6},{name:'Port gunz',arc:'left',range:30,fp:4},{name:'Starboard gunz',arc:'right',range:30,fp:4}]},
  zzons:{title:'Zzapp Onslaught',escort:true,hp:1,speed:20,pivot:0,turn:45,shields:1,armorFront:6,armor:4,turrets:2,weapons:[{name:'Gunz',arcs:['left','front','right'],mount:'prow',range:30,fp:2},{name:'Zzapp gun',arc:'front',range:30,lance:1}]},
  kroolboy: { ponderous:true, title: "Ork Battleship Kroolboy", kind: "bb", hp: 12, speed: 25, pivot: 15, shields: 2, armorFront: 6, armor: 5, turrets: 4, large: true,
    weapons: [{ name: "Launch bays (D3+1)", randomBay:true, bays: 4, mount: "bays", arc: "left", loaded: true },
      { name: "Prow gunz (D6+6)", arc: "front", range: 45, fp: 9, fpD: [1, 6, 6] }, { name: "Prow heavy gunz", arc: "front", range: 30, fp: 6, fpNear: 10 },
      { name: "Port gunz", arc: "left", range: 30, fp: 8 }, { name: "Starboard gunz", arc: "right", range: 30, fp: 8 },
      { name: "Port heavy gunz", arc: "left", range: 30, fp: 6, fpNear: 10 }, { name: "Starboard heavy gunz", arc: "right", range: 30, fp: 6, fpNear: 10 }] },
  savage: { title: "Ork Savage Gunship", escort: true, hp: 1, speed: 25, pivot: 0, turn: 45, shields: 1, armorFront: 6, armor: 4, turrets: 2,
    weapons: [{ name: "Heavy gunz", arc: "front", range: 30, fp: 2, fpNear: 6 }] },
  onslaught: { title: "Ork Onslaught Attack Ship", escort: true, hp: 1, speed: 20, pivot: 0, turn: 45, shields: 1, armorFront: 6, armor: 4, turrets: 2,
    weapons: [{ name: "Gunz (D6+1)", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 4, fpD: [1, 6, 1] }] },
  ravager: { title: "Ork Ravager Attack Ship", escort: true, hp: 1, speed: 25, pivot: 0, turn: 45, shields: 1, armorFront: 6, armor: 4, turrets: 3,
    weapons: [{ name: "Gunz", arc: "front", range: 30, fp: 2 }, { name: "Torpedoes D6", arc: "front", random63:1,extra63:0, torp: 6, speed: 30, loaded: true }] },
  grunt:{title:'Grunt Assault Ship',escort:true,ponderous:true,hp:2,speed:25,pivot:0,turn:90,shields:1,armorFront:6,armor:4,turrets:3,weapons:[{name:'Gunz',arc:'front',range:30,fp:2}]},
  brute: { title: "Ork Brute Ramship", escort: true, hp: 1, speed: 25, pivot: 0, turn: 90, shields: 1, armorFront: 6, armor: 4, turrets: 2,
    weapons: [{ name: "Gunz", arc: "front", range: 30, fp: 2 }] },
  // Chaos ships of the 13th Black Crusade and Renegades lists (bfgxr/data/ships.json)
  repulsive: { title: "Repulsive-class Grand Cruiser", kind: "gc", hp: 10, speed: 20, pivot: 10, shields: 2, armorFront: 5, armor: 5, turrets: 3,
    weapons: [{ name: "Port batteries", arc: "left", range: 45, fp: 14 }, { name: "Starboard batteries", arc: "right", range: 45, fp: 14 },
      { name: "Dorsal lances", arcs: ["left", "front", "right"], mount: "dorsal", range: 30, lance: 3 }, { name: "Prow torpedoes", arc: "front", torp: 6, speed: 30, loaded: true }] },
  inferno: { title: "Inferno-class Cruiser", kind: "cr", hp: 8, speed: 25, pivot: 10, shields: 2, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Port lances", arc: "left", range: 45, lance: 2 }, { name: "Starboard lances", arc: "right", range: 45, lance: 2 },
      { name: "Port batteries", arc: "left", range: 45, fp: 4 }, { name: "Starboard batteries", arc: "right", range: 45, fp: 4 }, { name: "Prow batteries", arcs: ["left", "front", "right"], mount: "prow", range: 60, fp: 6 }] },
  fanatic: { title: "Fanatic-class Light Cruiser", kind: "lc", hp: 6, speed: 25, pivot: 10, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Port batteries", arc: "left", range: 45, fp: 6 }, { name: "Starboard batteries", arc: "right", range: 45, fp: 6 }, { name: "Prow lances", arc: "front", range: 45, lance: 2 }] },
  schismatic: { title: "Schismatic-class Light Cruiser", kind: "lc", hp: 6, speed: 30, pivot: 10, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Port lances", arc: "left", range: 30, lance: 2 }, { name: "Starboard lances", arc: "right", range: 30, lance: 2 }, { name: "Prow torpedoes", arc: "front", torp: 4, speed: 30, loaded: true }] },
  heretic: { title: "Heretic-class Light Cruiser", kind: "lc", hp: 6, speed: 30, pivot: 10, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Port batteries", arc: "left", range: 30, fp: 6 }, { name: "Starboard batteries", arc: "right", range: 30, fp: 6 }, { name: "Prow batteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 6 }] },
  havoc: { title: "Havoc-class Raider", escort: true, hp: 1, speed: 25, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 3 }, { name: "Prow battery", arc: "front", range: 30, fp: 2 }] },
  // Adeptus Mechanicus (02_adeptus-mechanicus.md): refitted Navy hulls, an extra turret, a dorsal lance on the cruisers
  mretribution: { title: "Mechanicus Retribution Battleship", kind: "bb", hp: 12, speed: 20, pivot: 15, shields: 4, armorFront: 6, armor: 5, turrets: 5, large: true, ponderous: true,
    weapons: [{ name: "Port macrobatteries", arc: "left", range: 45, fp: 18 }, { name: "Starboard macrobatteries", arc: "right", range: 45, fp: 18 },
      { name: "Dorsal lances", arcs: ["left", "front", "right"], mount: "dorsal", range: 60, lance: 3 }, { name: "Prow torpedoes", arc: "front", torp: 9, speed: 30, loaded: true }] },
  mdictator: { title: "Mechanicus Dictator Cruiser", kind: "cr", hp: 8, speed: 20, pivot: 10, shields: 2, armorFront: 6, armor: 5, turrets: 4,
    weapons: [{ name: "Launch bays (port S2 + starboard S2)", bays: 4, mount: "bays", arc: "left", loaded: true }, { name: "Port macrobatteries", arc: "left", range: 30, fp: 6 }, { name: "Starboard macrobatteries", arc: "right", range: 30, fp: 6 }, { name: "Dorsal lance", arcs: ["left", "front", "right"], mount: "dorsal", range: 60, lance: 1 }, { name: "Prow torpedoes", arc: "front", torp: 6, speed: 30, loaded: true }] },
  mgothic: { title: "Mechanicus Gothic Cruiser", kind: "cr", hp: 8, speed: 20, pivot: 10, shields: 2, armorFront: 6, armor: 5, turrets: 3,
    weapons: [{ name: "Port lances", arc: "left", range: 30, lance: 4 }, { name: "Starboard lances", arc: "right", range: 30, lance: 4 }, { name: "Dorsal lance", arcs: ["left", "front", "right"], mount: "dorsal", range: 60, lance: 1 }, { name: "Prow torpedoes", arc: "front", torp: 6, speed: 30, loaded: true }] },
  mlunar: { title: "Mechanicus Lunar Cruiser", kind: "cr", hp: 8, speed: 20, pivot: 10, shields: 2, armorFront: 6, armor: 5, turrets: 3,
    weapons: [{ name: "Port lances", arc: "left", range: 30, lance: 2 }, { name: "Starboard lances", arc: "right", range: 30, lance: 2 }, { name: "Port macrobatteries", arc: "left", range: 30, fp: 6 }, { name: "Starboard macrobatteries", arc: "right", range: 30, fp: 6 }, { name: "Dorsal lance", arcs: ["left", "front", "right"], mount: "dorsal", range: 60, lance: 1 }, { name: "Prow torpedoes", arc: "front", torp: 6, speed: 30, loaded: true }] },
  mtyrant: { title: "Mechanicus Tyrant Cruiser", kind: "cr", hp: 8, speed: 20, pivot: 10, shields: 2, armorFront: 6, armor: 5, turrets: 3,
    weapons: [{ name: "Port batteries (45cm)", arc: "left", range: 45, fp: 4 }, { name: "Starboard batteries (45cm)", arc: "right", range: 45, fp: 4 }, { name: "Port batteries (30cm)", arc: "left", range: 30, fp: 6 }, { name: "Starboard batteries (30cm)", arc: "right", range: 30, fp: 6 }, { name: "Dorsal lance", arcs: ["left", "front", "right"], mount: "dorsal", range: 60, lance: 1 }, { name: "Prow torpedoes", arc: "front", torp: 6, speed: 30, loaded: true }] },
  mendeavour: { title: "Mechanicus Endeavour Light Cruiser", kind: "lc", hp: 6, speed: 20, pivot: 10, turn: 90, shields: 1, armorFront: 6, armor: 5, turrets: 3,
    weapons: [{ name: "Port macrobatteries", arc: "left", range: 30, fp: 6 }, { name: "Starboard macrobatteries", arc: "right", range: 30, fp: 6 }, { name: "Prow macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 2 }, { name: "Prow torpedoes", arc: "front", torp: 2, speed: 30, loaded: true }] },
  mendurance: { title: "Mechanicus Endurance Light Cruiser", kind: "lc", hp: 6, speed: 20, pivot: 10, turn: 90, shields: 1, armorFront: 6, armor: 5, turrets: 3,
    weapons: [{ name: "Port lances", arc: "left", range: 30, lance: 2 }, { name: "Starboard lances", arc: "right", range: 30, lance: 2 }, { name: "Prow macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 2 }, { name: "Prow torpedoes", arc: "front", torp: 2, speed: 30, loaded: true }] },
  mdefiant: { title: "Mechanicus Defiant Light Cruiser", kind: "lc", hp: 6, speed: 20, pivot: 10, turn: 90, shields: 1, armorFront: 6, armor: 5, turrets: 3,
    weapons: [{ name: "Launch bays (port S1 + starboard S1)", bays: 2, mount: "bays", arc: "left", loaded: true }, { name: "Prow macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 2 }, { name: "Prow torpedoes", arc: "front", torp: 2, speed: 30, loaded: true }] },
  iconoclast: { title: "Iconoclast-class Destroyer", escort: true, hp: 1, speed: 30, pivot: 0, turn: 90, shields: 1, armorFront: 4, armor: 4, turrets: 1,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 3 }] },
  // Rogue Traders (05_rogue-traders.md): the Man O' War is built to order; these are the rulebook's worked builds
  // (examples 1-6) as fixed hulls, each with its points and Fortune. Convoy ships and their escorts as printed.
  rtbrig: { title: "Man O' War, Brig", kind: "rtx", fortune: 2, hp: 6, speed: 25, pivot: 10, turn: 45, shields: 2, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Port macrobatteries (45cm)", arc: "left", range: 45, fp: 4 }, { name: "Starboard macrobatteries (45cm)", arc: "right", range: 45, fp: 4 }, { name: "Prow lances", arc: "front", range: 30, lance: 3 }] },
  rtgalleon: { title: "Man O' War, Galleon", kind: "rtx", fortune: 7, hp: 8, speed: 20, pivot: 10, turn: 45, shields: 2, armorFront: 6, armor: 5, turrets: 2,
    weapons: [{ name: "Port macrobatteries (45cm)", arc: "left", range: 45, fp: 6 }, { name: "Starboard macrobatteries (45cm)", arc: "right", range: 45, fp: 6 }, { name: "Port lances (45cm)", arc: "left", range: 45, lance: 2 }, { name: "Starboard lances (45cm)", arc: "right", range: 45, lance: 2 },
      { name: "Dorsal lances", arcs: ["left", "front", "right"], mount: "dorsal", range: 60, lance: 2 }, { name: "Prow torpedoes", arc: "front", torp: 6, speed: 30, loaded: true }] },
  rtgcarrier: { title: "Man O' War, Galleon Carrier", kind: "rtx", fortune: 5, hp: 8, speed: 20, pivot: 10, turn: 45, shields: 2, armorFront: 6, armor: 5, turrets: 3,
    weapons: [{ name: "Launch bays (port S3 + starboard S3)", bays: 6, mount: "bays", arc: "left", loaded: true }, { name: "Dorsal lances", arcs: ["left", "front", "right"], mount: "dorsal", range: 60, lance: 2 }, { name: "Prow torpedoes", arc: "front", torp: 6, speed: 30, loaded: true }] },
  rtgrandbay:{title:"Man O' War, Grand Galleon Carrier",kind:'rtf',fortune:5,hp:10,speed:20,pivot:10,turn:45,shields:2,armorFront:5,armor:5,turrets:3,
    weapons:[{name:'Launch bays (port S3 + starboard S3)',bays:6,mount:'bays',arc:'left',loaded:true},{name:'Prow macrobatteries',arcs:['left','front','right'],mount:'prow',range:60,fp:6}]},
  rtgrand: { title: "Man O' War, Grand Galleon", kind: "rtf", fortune: 11, hp: 10, speed: 20, pivot: 10, turn: 45, shields: 4, armorFront: 5, armor: 5, turrets: 4,
    weapons: [{ name: "Port lances (45cm)", arc: "left", range: 45, lance: 2 }, { name: "Starboard lances (45cm)", arc: "right", range: 45, lance: 2 }, { name: "Port macrobatteries (60cm)", arc: "left", range: 60, fp: 8 }, { name: "Starboard macrobatteries (60cm)", arc: "right", range: 60, fp: 8 },
      { name: "Prow macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 60, fp: 6 }] },
  rtline: { title: "Man O' War, Ship of the Line", kind: "rtf", fortune: 13, hp: 12, speed: 15, pivot: 15, turn: 45, shields: 4, armorFront: 5, armor: 5, turrets: 4, large: true, ponderous: true,
    weapons: [{ name: "Port lances (45cm)", arc: "left", range: 45, lance: 2 }, { name: "Starboard lances (45cm)", arc: "right", range: 45, lance: 2 }, { name: "Port macrobatteries (45cm)", arc: "left", range: 45, fp: 6 }, { name: "Starboard macrobatteries (45cm)", arc: "right", range: 45, fp: 6 },
      { name: "Port macrobatteries (60cm)", arc: "left", range: 60, fp: 4 }, { name: "Starboard macrobatteries (60cm)", arc: "right", range: 60, fp: 4 }, { name: "Dorsal lances", arcs: ["left", "front", "right"], mount: "dorsal", range: 60, lance: 2 }, { name: "Prow macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 60, fp: 6 }] },
  rtconveyor: { title: "Universe-class Mass Conveyor", kind: "cv", tcap: 8, critDown: true, hp: 14, speed: 15, pivot: 15, turn: 45, shields: 4, armorFront: 5, armor: 5, turrets: 5, large: true, ponderous: true,
    weapons: [{ name: "Port macrobatteries", arc: "left", range: 30, fp: 10 }, { name: "Starboard macrobatteries", arc: "right", range: 30, fp: 10 }, { name: "Dorsal macrobatteries", arcs: ["left", "front", "right"], mount: "dorsal", range: 30, fp: 5 }, { name: "Prow macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 5 }] },
  rtcarrack: { title: "Rogue Trader Carrack", kind: "cv", tcap: 2, hp: 6, speed: 15, pivot: 10, turn: 45, shields: 2, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Port macrobatteries", arc: "left", range: 15, fp: 3 }, { name: "Starboard macrobatteries", arc: "right", range: 15, fp: 3 }, { name: "Prow macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 15, fp: 2 }] },
  rtcarrier: { title: "Rogue Trader Escort Carrier", escort: true, convoy: true, fortune: 2, hp: 2, speed: 15, pivot: 0, turn: 45, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Launch bays (port S1 + starboard S1)", bays: 2, mount: "bays", arc: "left", loaded: true }, { name: "Dorsal macrobatteries", arcs: ["left", "front", "right"], mount: "dorsal", range: 15, fp: 2 }] },
  rtmonitor: { title: "Rogue Trader Convoy Monitor", escort: true, convoy: true, fortune: 2, hp: 2, speed: 15, pivot: 0, turn: 45, shields: 1, armorFront: 6, armor: 6, turrets: 2,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 6 }, { name: "Lance", arc: "front", range: 30, lance: 1 }] },
  rtsloop: { title: "Rogue Trader Sloop", escort: true, convoy: true, tcap: .5, hp: 1, speed: 20, pivot: 0, turn: 45, shields: 1, armorFront: 5, armor: 5, turrets: 1,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 15, fp: 3 }] },
  rtcaravel: { title: "Rogue Trader Caravel", escort: true, convoy: true, tcap: 1, hp: 1, speed: 15, pivot: 0, turn: 45, shields: 1, armorFront: 5, armor: 5, turrets: 1,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 15, fp: 2 }] },
  rtcutter: { title: "Xenos Cutter", escort: true, hp: 1, speed: 25, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 2 }, { name: "Lance", arc: "front", range: 30, lance: 1 }] },
  // Inquisition & Grey Knights (04_inquisition-grey-knights.md): Grey Knights ships follow every Space Marine rule
  // (fac "marines", their Ld table); Inquisition ships carry boarding torpedoes free and a retinue (raids and boarders re-roll)
  inqcruiser: { title: "Inquisitorial Cruiser", kind: "cr", hp: 8, speed: 25, pivot: 10, turn: 45, shields: 2, armorFront: 6, armor: 6, turrets: 2,
    weapons: [{ name: "Port macrobatteries (60cm)", arc: "left", range: 60, fp: 8 }, { name: "Starboard macrobatteries (60cm)", arc: "right", range: 60, fp: 8 }, { name: "Dorsal lances", arcs: ["left", "front", "right"], mount: "dorsal", range: 45, lance: 2 },
      { name: "Prow launch bays (gun-cutters, S2)", bays: 2, mount: "bays", arc: "front", loaded: true, cutters: true }] },
  blackship: { title: "Black Ship", kind: "bb", retinue: true, ldFix: 9, hp: 12, speed: 20, pivot: 15, turn: 45, shields: 5, armorFront: 6, armor: 5, turrets: 5, large: true, ponderous: true,
    weapons: [{ name: "Port macrobatteries", arc: "left", range: 30, fp: 10 }, { name: "Starboard macrobatteries", arc: "right", range: 30, fp: 10 }, { name: "Dorsal lances", arcs: ["left", "front", "right"], mount: "dorsal", range: 30, lance: 2 },
      { name: "Prow macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 60, fp: 5 }] },
  gkbarge: { title: "Grey Knights Battle Barge", kind: "bb", fac: "marines", ldt: [8, 8, 9, 9, 10, 10], hp: 12, speed: 25, pivot: 15, turn: 45, shields: 4, armorFront: 6, armor: 6, turrets: 4, large: true, ponderous: true,
    weapons: [{ name: "Prow launch bays (S2)", bays: 2, mount: "bays", arc: "front", loaded: true }, { name: "Port macrobatteries", arc: "left", range: 45, fp: 12 }, { name: "Starboard macrobatteries", arc: "right", range: 45, fp: 12 },
      { name: "Dorsal bombardment cannon", arcs: ["left", "front", "right"], mount: "dorsal", range: 30, fp: 8, bomb: true }, { name: "Prow bombardment cannon", arc: "front", mount: "prow", range: 30, fp: 6, bomb: true }] },
  gkstrike: { title: "Grey Knights Strike Cruiser", kind: "cr", fac: "marines", ldt: [8, 8, 9, 9, 10, 10], hp: 6, speed: 30, pivot: 10, turn: 90, shields: 2, armorFront: 6, armor: 6, turrets: 2,
    weapons: [{ name: "Prow launch bays (S1)", bays: 1, mount: "bays", arc: "front", loaded: true }, { name: "Port macrobatteries", arc: "left", range: 30, fp: 4 }, { name: "Starboard macrobatteries", arc: "right", range: 30, fp: 4 },
      { name: "Dorsal bombardment cannon", arcs: ["left", "front", "right"], mount: "dorsal", range: 30, fp: 3, bomb: true }, { name: "Prow bombardment cannon", arc: "front", mount: "prow", range: 30, fp: 2, bomb: true }] },
  gknova: { title: "Grey Knights Nova Frigate", escort: true, fac: "marines", ldt: [8, 8, 9, 9, 10, 10], hp: 1, speed: 35, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 1,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 2 }, { name: "Lance", arcs: ["left", "front", "right"], mount: "prow", range: 30, lance: 1 }] },
  gkgladius: { title: "Grey Knights Gladius Frigate", escort: true, fac: "marines", ldt: [8, 8, 9, 9, 10, 10], hp: 1, speed: 30, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 4 }] },
  gkhunter: { title: "Grey Knights Hunter Destroyer", escort: true, fac: "marines", ldt: [8, 8, 9, 9, 10, 10], hp: 1, speed: 35, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 1,
    weapons: [{ name: "Macrobattery", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 1 }, { name: "Torpedoes", arc: "front", torp: 2, speed: 30, loaded: true }] },
  lunar: { title: "Lunar-class Cruiser", hp: 8, speed: 20, pivot: 10, shields: 2, armorFront: 6, armor: 5, turrets: 2,
    weapons: [
      { name: "Port batteries", arc: "left", range: 30, fp: 6 }, { name: "Starboard batteries", arc: "right", range: 30, fp: 6 },
      { name: "Port lances", arc: "left", range: 30, lance: 2 }, { name: "Starboard lances", arc: "right", range: 30, lance: 2 },
      { name: "Prow torpedoes", arc: "front", torp: 6, speed: 30, loaded: true }] },
  mars: { title: "Mars-class Battlecruiser", hp: 8, speed: 20, pivot: 10, shields: 2, armorFront: 6, armor: 5, turrets: 2,
    weapons: [
      { name: "Launch bays (port S2 + starboard S2)", bays: 4, mount: "bays", arc: "left", loaded: true },
      { name: "Port macrobatteries", arc: "left", range: 45, fp: 6 }, { name: "Starboard macrobatteries", arc: "right", range: 45, fp: 6 },
      { name: "Dorsal lances", arcs: ["left", "front", "right"], mount: "dorsal", range: 60, lance: 2 },
      { name: "Prow nova cannon", arc: "front", nova: true, min: 30, range: 150 }] },
  // Dictator cruiser (210 pts): launch bays S2 + S2, macrobatteries 30cm FP6 L/R, prow torpedoes S6
  dictator: { title: "Dictator-class Cruiser", hp: 8, speed: 20, pivot: 10, shields: 2, armorFront: 6, armor: 5, turrets: 3,
    weapons: [
      { name: "Launch bays (port S2 + starboard S2)", bays: 4, mount: "bays", arc: "left", loaded: true },
      { name: "Port macrobatteries", arc: "left", range: 30, fp: 6 }, { name: "Starboard macrobatteries", arc: "right", range: 30, fp: 6 },
      { name: "Prow torpedoes", arc: "front", torp: 6, speed: 30, loaded: true }] },
  // Devastation cruiser (190 pts): launch bays S2 + S2, lances 45cm FP2 L/R, prow macrobatteries 30cm FP6 L/F/R
  devastation: { title: "Devastation-class Cruiser", hp: 8, speed: 25, pivot: 10, shields: 2, armorFront: 5, armor: 5, turrets: 3,
    weapons: [
      { name: "Launch bays (port S2 + starboard S2)", bays: 4, mount: "bays", arc: "left", loaded: true },
      { name: "Port lances", arc: "left", range: 45, lance: 2 }, { name: "Starboard lances", arc: "right", range: 45, lance: 2 },
      { name: "Prow macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 6 }] },
  dominator: { title: "Dominator-class Cruiser", hp: 8, speed: 20, pivot: 10, shields: 2, armorFront: 6, armor: 5, turrets: 2,
    weapons: [
      { name: "Port macrobatteries", arc: "left", range: 30, fp: 12 }, { name: "Starboard macrobatteries", arc: "right", range: 30, fp: 12 },
      { name: "Prow nova cannon", arc: "front", nova: true, min: 30, range: 150 }] },
  // Cobra destroyer (30 pts, 1 hit, 30cm, 90°, shields 1, 4+, turrets 1)
  // Planetary Assault (06_support-assets.md): the attacker's convoy, free, and the defender's ground silos on the low-orbit table
  transport: { title: "Conventional Transport", escort: true, transport: 1, hp: 1, speed: 15, pivot: 0, turn: 45, shields: 1, armorFront: 5, armor: 5, turrets: 1,
    weapons: [{ name: "Macrobattery", arcs: ["left", "front", "right"], mount: "prow", range: 15, fp: 2 }] },
  silo: { title: "Defence Laser Silo", escort: true, ground: true, fixed: true, hp: 1, speed: 0, pivot: 0, turn: 0, shields: 0, armorFront: 6, armor: 6, turrets: 0,
    weapons: [{ name: "Defence lasers", arcs: ["front"], mount: "dorsal", range: 60, lance: 3 }] },
  // the defender's other planetary defences (06_support-assets.md): high orbit platforms in the gravity well, system ships
  wplat: { title: "Orbital Weapons Platform", defence: true, fixed: true, hp: 2, speed: 0, pivot: 0, turn: 0, shields: 1, armorFront: 6, armor: 6, turrets: 2,
    weapons: [{ name: "Macrobatteries", arcs: ["front", "left", "right", "rear"], mount: "dorsal", range: 60, fp: 6 }] },
  lplat: { title: "Orbital Defence Laser Platform", defence: true, fixed: true, hp: 2, speed: 0, pivot: 0, turn: 0, shields: 1, armorFront: 6, armor: 6, turrets: 2,
    weapons: [{ name: "Defence laser", arcs: ["front", "left", "right", "rear"], mount: "dorsal", range: 60, lance: 1 }] },
  msilo: { title: "Missile Silo", escort: true, ground: true, fixed: true, hp: 1, speed: 0, pivot: 0, turn: 0, shields: 0, armorFront: 6, armor: 6, turrets: 0,
    weapons: [{ name: "Missiles (torpedoes)", arc: "front", torp: 6, speed: 30, loaded: true }] },
  otorp: { title: "Orbital Torpedo Launcher", defence: true, fixed: true, hp: 2, speed: 0, pivot: 0, turn: 0, shields: 1, armorFront: 6, armor: 6, turrets: 2,
    weapons: [{ name: "Torpedoes, all round", arc: "front", allround: true, torp: 6, speed: 30, loaded: true }] },
  abase: { title: "Air Base", escort: true, ground: true, fixed: true, hp: 1, speed: 0, pivot: 0, turn: 0, shields: 0, armorFront: 6, armor: 6, turrets: 2,
    weapons: [{ name: "Launch bays", bays: 4, mount: "bays", arc: "front", loaded: true }] },
  sysesc: { title: "System Escort", escort: true, system: true, hp: 1, speed: 15, pivot: 0, turn: 45, shields: 1, armorFront: 5, armor: 5, turrets: 1,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 3 }] },
  dmon: { title: "Defence Monitor", escort: true, system: true, hp: 2, speed: 10, pivot: 0, turn: 45, shields: 2, armorFront: 6, armor: 6, turrets: 2,
    weapons: [{ name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 8 }, { name: "Lance", arc: "front", range: 30, lance: 1 }] },
  falchion:{title:'Falchion-class Frigate',escort:true,hp:1,speed:25,pivot:0,turn:90,shields:1,armorFront:5,armor:5,turrets:2,weapons:[{name:'Macrobatteries',arcs:['left','front','right'],mount:'prow',range:30,fp:3},{name:'Torpedoes',arc:'front',torp:1,speed:30,loaded:true}]},
  nhavoc:{title:'Havoc-class Frigate',escort:true,hp:1,speed:25,pivot:0,turn:90,shields:1,armorFront:5,armor:5,turrets:2,weapons:[{name:'Macrobatteries',arcs:['left','front','right'],mount:'prow',range:30,fp:3},{name:'Prow battery',arc:'front',range:30,fp:2}]},
  viper:{title:'Viper-class Destroyer',escort:true,hp:1,speed:30,pivot:0,turn:90,shields:1,armorFront:4,armor:4,turrets:1,weapons:[{name:'Torpedoes',arc:'front',torp:3,speed:30,loaded:true}]},
  cobra: { title: "Cobra-class Destroyer", escort: true, hp: 1, speed: 30, pivot: 0, turn: 90, shields: 1, armorFront: 4, armor: 4, turrets: 1,
    weapons: [
      { name: "Macrobattery", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 1 },
      { name: "Torpedoes", arc: "front", torp: 2, speed: 30, loaded: true }] },
  styx:{title:'Styx-class Heavy Cruiser',kind:'hc',hp:8,speed:25,pivot:10,shields:2,armorFront:5,armor:5,turrets:3,weapons:[{name:'Launch bays',bays:6,mount:'bays',arc:'left',loaded:true},{name:'Dorsal lances',arcs:['left','front','right'],mount:'dorsal',range:60,lance:2},{name:'Prow macrobatteries',arcs:['left','front','right'],mount:'prow',range:60,fp:6}]},
  inferno:{title:'Inferno-class Cruiser',kind:'cr',hp:8,speed:25,pivot:10,shields:2,armorFront:5,armor:5,turrets:2,weapons:[{name:'Port lances',arc:'left',range:45,lance:2},{name:'Starboard lances',arc:'right',range:45,lance:2},{name:'Port batteries',arc:'left',range:45,fp:4},{name:'Starboard batteries',arc:'right',range:45,fp:4},{name:'Prow macrobatteries',arcs:['left','front','right'],mount:'prow',range:60,fp:6}]},
  murder: { title: "Murder-class Cruiser", hp: 8, speed: 25, pivot: 10, shields: 2, armorFront: 5, armor: 5, turrets: 2,
    weapons: [
      { name: "Prow lances", arc: "front", range: 60, lance: 2 },
      { name: "Port batteries", arc: "left", range: 45, fp: 10 }, { name: "Starboard batteries", arc: "right", range: 45, fp: 10 }] },
  // the Desolator battleship (300 pts, 12 hits, 60mm base, 25cm, shields 4, 5+, turrets 4, ponderous): pivots after 15cm
  desolator: { title: "Desolator-class Battleship", hp: 12, speed: 25, pivot: 15, shields: 4, armorFront: 5, armor: 5, turrets: 4, large: true, ponderous: true,
    weapons: [
      { name: "Port lances", arc: "left", range: 60, lance: 4 }, { name: "Starboard lances", arc: "right", range: 60, lance: 4 },
      { name: "Dorsal macrobatteries", arcs: ["left", "front", "right"], mount: "dorsal", range: 60, fp: 6 },
      { name: "Prow torpedoes", arc: "front", torp: 9, speed: 30, loaded: true }] },
  carnage: { title: "Carnage-class Cruiser", hp: 8, speed: 25, pivot: 10, shields: 2, armorFront: 5, armor: 5, turrets: 2,
    weapons: [
      { name: "Port batteries (45cm)", arc: "left", range: 45, fp: 6 }, { name: "Starboard batteries (45cm)", arc: "right", range: 45, fp: 6 },
      { name: "Port batteries (60cm)", arc: "left", range: 60, fp: 4 }, { name: "Starboard batteries (60cm)", arc: "right", range: 60, fp: 4 },
      { name: "Prow batteries", arcs: ["left", "front", "right"], mount: "prow", range: 60, fp: 6 }] },
  slaughter: { title: "Slaughter-class Cruiser", hp: 8, speed: 30, pivot: 10, shields: 2, armorFront: 5, armor: 5, turrets: 2,
    weapons: [
      { name: "Port lances", arc: "left", range: 30, lance: 2 }, { name: "Starboard lances", arc: "right", range: 30, lance: 2 },
      { name: "Port batteries", arc: "left", range: 30, fp: 8 }, { name: "Starboard batteries", arc: "right", range: 30, fp: 8 },
      { name: "Prow batteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 6 }] },
  // Idolator raider (45 pts, 1 hit, 30cm, 90°, shields 1, 5+, turrets 2)
  idolator: { title: "Idolator-class Raider", escort: true, hp: 1, speed: 30, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [
      { name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 45, fp: 2 },
      { name: "Lance", arc: "front", range: 30, lance: 1 }] },
  // Infidel raider (40 pts, 1 hit, 30cm, 90°, shields 1, 5+, turrets 2)
  infidel: { title: "Infidel-class Raider", escort: true, hp: 1, speed: 30, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [
      { name: "Macrobatteries", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 2 },
      { name: "Torpedoes", arc: "front", torp: 2, speed: 30, loaded: true }] },
  // the Activated Blackstone Fortress (06_support-assets.md, Rulebook p.69): 750 pts, 16 hits, 60mm base, 10cm in any
  // direction (it never turns), shields 6, 6+, no turrets, warp cannons 90cm FP8 all round: lances through shields;
  // no special orders, passes every other Ld test, no crew to board with, and the Super Mega-Death Shot
  // ---- NECRONS (10_necrons.md, ships.json "Necrons"): no shields, a reactive hull save instead (rh: 6+ escorts,
  // 5+ cruisers, 4+ battleships). Lightning arcs (closing: true) are batteries that always use the closing column;
  // particle whips (whip: true) are lances whose 6s go through shields and holofields; portals: S teleport attacks.
  // Star pulse resolves separately at shooting close.
  cairn: { title: "Necron Cairn Tombship", kind: "bb", hp: 12, speed: 20, pivot: 15, turn: 45, shields: 0, armorFront: 6, armor: 6, turrets: 4, large: true, ponderous: true, rh: 4, portals: 4,
    weapons: [{ name: "Lightning arc", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 20, closing: true }, { name: "Particle whip", arcs: ["left", "front", "right"], mount: "prow", range: 45, lance: 6, whip: true },
      { name: "Star pulse generator", arcs: ["front", "left", "right", "rear"], mount: "dorsal", range: 20, pulse: true }] },
  reaper: {title:'Reaper Grand Harvest Ship',kind:'cr',hp:10,speed:25,pivot:10,turn:45,shields:0,armorFront:6,armor:6,turrets:4,rh:5,portals:3,weapons:[{name:'Lightning arc',arcs:['left','front','right'],mount:'dorsal',range:30,fp:12,closing:true},{name:'Particle whip',arcs:['left','front','right'],mount:'prow',range:45,lance:5,whip:true},{name:'Star pulse generator',arcs:['front','left','right','rear'],mount:'dorsal',range:20,pulse:true}]},
  scythe: { title: "Necron Scythe Harvest Ship", kind: "cr", hp: 8, speed: 30, pivot: 10, turn: 45, shields: 0, armorFront: 6, armor: 6, turrets: 3, rh: 5, portals: 3,
    weapons: [{ name: "Lightning arc", arcs: ["left", "right"], mount: "dorsal", range: 30, fp: 8, closing: true }, { name: "Particle whip", arcs: ["left", "front", "right"], mount: "prow", range: 45, lance: 4, whip: true },
      { name: "Star pulse generator", arcs: ["front", "left", "right", "rear"], mount: "dorsal", range: 20, pulse: true }] },
  // the Shroud sits in the Harvest list's own "Light Cruisers" section (0-3); it does not count as a harvest ship
  // toward tombships (the book: "up to one per harvest ship")
  shroud: { title: "Necron Shroud Light Cruiser", kind: "lc", hp: 4, speed: 30, pivot: 10, turn: 45, shields: 0, armorFront: 6, armor: 6, turrets: 1, rh: 5, portals: 1,
    weapons: [{ name: "Lightning arc", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 10, closing: true }] },
  jackal: { title: "Necron Jackal Raider", escort: true, hp: 2, speed: 40, pivot: 0, turn: 90, shields: 0, armorFront: 6, armor: 6, turrets: 1, rh: 6, portals: 1,
    weapons: [{ name: "Lightning arc", arc: "front", range: 30, fp: 4, closing: true }] },
  dirge: { title: "Necron Dirge Raider", escort: true, hp: 1, speed: 50, pivot: 0, turn: 90, shields: 0, armorFront: 6, armor: 6, turrets: 1, rh: 6,
    weapons: [{ name: "Lightning arc", arc: "front", range: 30, fp: 3, closing: true }] },
  // ---- TAU (12_tau-allies.md, ships.json "Tau & Allies", the Kor'or'vesh protector fleet): railguns are batteries,
  // ion cannons lances, deflectors a 6+ prow armour lost to a prow critical (defl), the Custodian's tracking systems
  // (track: cm) take the long-range right shift off Tau gunnery within reach. Gravitic hooks and
  // towed Wardens are not offered (they have no effect but the towed escorts)
  custodian: { title: "Tau Custodian Battleship", kind: "bb", hp: 10, speed: 20, pivot: 15, turn: 45, shields: 3, armorFront: 6, armor: 5, turrets: 4, large: true, ponderous: true, defl: true, track: 20,
    weapons: [{ name: "Launch bays (port S3 + starboard S3)", bays: 6, mount: "bays", arc: "left", loaded: true },
      { name: "Port railguns", arcs: ["left", "front"], mount: "port", range: 45, fp: 6 }, { name: "Starboard railguns", arcs: ["right", "front"], mount: "starboard", range: 45, fp: 6 },
      { name: "Port ion cannons", arcs: ["left", "front"], mount: "port", range: 45, lance: 1 }, { name: "Starboard ion cannons", arcs: ["right", "front"], mount: "starboard", range: 45, lance: 1 },
      { name: "Prow gravitic launcher", arc: "front", torp: 8, speed: 30, loaded: true }] },
  protector: { title: "Tau Protector Cruiser", kind: "cr", hp: 6, speed: 20, pivot: 10, turn: 90, shields: 2, armorFront: 6, armor: 5, turrets: 3, defl: true,
    weapons: [{ name: "Prow launch bays (S1)", bays: 1, mount: "bays", arc: "front", loaded: true },
      { name: "Port railguns", arcs: ["left", "front"], mount: "port", range: 45, fp: 2 }, { name: "Starboard railguns", arcs: ["right", "front"], mount: "starboard", range: 45, fp: 2 },
      { name: "Prow railguns", arc: "front", range: 45, fp: 6 },
      { name: "Port ion cannons", arcs: ["left", "front"], mount: "port", range: 30, lance: 1 }, { name: "Starboard ion cannons", arcs: ["right", "front"], mount: "starboard", range: 30, lance: 1 },
      { name: "Prow gravitic launcher", arc: "front", torp: 5, speed: 30, loaded: true }] },
  // the Emissary is a light cruiser hull, but the Kor'or'vesh list puts it in its Cruisers section ("any number",
  // beside the Protector): it counts as a cruiser, so its kind here is cr
  emissary: { title: "Tau Emissary Light Cruiser", kind: "cr", hp: 4, speed: 20, pivot: 10, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Prow launch bays (S2)", bays: 2, mount: "bays", arc: "front", loaded: true },
      { name: "Port railguns", arcs: ["left", "front"], mount: "port", range: 45, fp: 4 }, { name: "Starboard railguns", arcs: ["right", "front"], mount: "starboard", range: 45, fp: 4 }] },
  warden5:{title:'Tau Warden Gunship',escort:true,hp:1,speed:25,pivot:0,turn:90,shields:1,armorFront:5,armor:5,turrets:1,weapons:[{name:'Railguns',range:30,fp:2,arc:'front'},{name:'Ion cannon',range:30,lance:1,arcs:['left','front','right']}]},
  duct5:{title:'Kraken · Excretion ducts',escort:true,hp:2,speed:25,pivot:0,turn:90,shields:0,armorFront:6,armor:6,turrets:0,ldFix:7,exo:true,weapons:[{name:'Prow excretion ducts',torp:2,arc:'front',speed:20,loaded:true}]},
fiend5:{title:'Torture · Fiend',shadow5:true,impaler5:0,hp:6,speed:35,turn:90,pivot:0,shields:0,armorFront:5,armor:5,turrets:2,kind:'cr',weapons:[{name:'Prow weapons battery',arc:'front',mount:'prow',range:30,fp:12},{name:'Keel launch bays',arc:'front',mount:'bays',bays:4,loaded:true}]},
bleak5:{title:'Torture · Bleaksoul',shadow5:true,impaler5:1,hp:6,speed:35,turn:90,pivot:0,shields:0,armorFront:5,armor:5,turrets:2,kind:'cr',weapons:[{name:'Prow weapons battery',arc:'front',mount:'prow',range:30,fp:12},{name:'Impaler bay',arc:'front',mount:'bays',bays:2,loaded:true}]},
burn5:{title:'Succubus · Voidravens',shadow5:true,impaler5:0,hp:4,speed:40,turn:90,pivot:0,shields:0,armorFront:5,armor:5,turrets:1,kind:'lc',weapons:[{name:'Prow weapons battery',arc:'front',mount:'prow',range:30,fp:6},{name:'Keel launch bays',arc:'front',mount:'bays',bays:2,loaded:true}]},
gaze5:{title:'Succubus · Baleful',shadow5:true,impaler5:1,hp:4,speed:40,turn:90,pivot:0,shields:0,armorFront:5,armor:5,turrets:1,kind:'lc',weapons:[{name:'Prow weapons battery',arc:'front',mount:'prow',range:30,fp:6},{name:'Impaler bay',arc:'front',mount:'bays',bays:2,loaded:true}]},
hook5:{title:'Corsair · Impaler',shadow5:true,impaler5:1,hp:2,speed:40,turn:90,pivot:0,shields:0,armorFront:4,armor:4,turrets:0,escort:true,weapons:[{name:'Prow weapons battery',arc:'front',mount:'prow',range:30,fp:2},{name:'Impaler bay',arc:'front',mount:'bays',bays:1,loaded:true}]},
fang5:{title:'Subjugation · Torps',shadow5:true,impaler5:0,hp:1,speed:45,turn:90,pivot:0,shields:0,armorFront:4,armor:4,turrets:0,escort:true,weapons:[{name:'Prow weapons battery',arc:'front',mount:'prow',range:30,fp:1},{name:'Prow torpedoes',arc:'front',torp:2,speed:30,loaded:true}]},
spike5:{title:'Subjugation · Battery',shadow5:true,impaler5:0,hp:1,speed:45,turn:90,pivot:0,shields:0,armorFront:4,armor:4,turrets:0,escort:true,weapons:[{name:'Prow weapons battery',arc:'front',mount:'prow',range:30,fp:4}]},
  castellan: { title: "Tau Castellan Escort", escort: true, hp: 1, speed: 25, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2,
    weapons: [{ name: "Railguns", arcs: ["left", "front", "right"], mount: "prow", range: 45, fp: 2 }, { name: "Gravitic launcher", arc: "front", torp: 2, speed: 30, loaded: true }] },
  // ---- ELDAR (09_eldar.md: the MMS v2.0 rules; ships.json "Eldar", the Corsair list). spd: [into the sun, away, abeam]
  // cm by the ship's facing to the sunward edge (no minimum). shields are the "N+H" number; holo: holofields (one
  // extra right shift at 15cm+, a 5+ save over 30cm / 6+ at 15-30cm against lances). pulsar: lances that attack again
  // on each hit, up to three. keel weapons are dorsal mounts here (my pick: the table has no keel)
  voidstalker: { title: "Eldar Void Stalker Battleship", kind: "bb", hp: 10, speed: 15, spd: [10, 15, 20], pivot: 0, turn: 45, shields: 3, armorFront: 5, armor: 5, turrets: 4, large: true, holo: true,
    weapons: [{ name: "Prow launch bays (S4)", bays: 4, mount: "bays", arc: "front", loaded: true },
      { name: "Port pulsar lance", arcs: ["left", "front"], mount: "prow", range: 45, lance: 2, pulsar: true }, { name: "Starboard pulsar lance", arcs: ["right", "front"], mount: "prow", range: 45, lance: 2, pulsar: true },
      { name: "Keel weapons battery", arcs: ["left", "front", "right"], mount: "dorsal", range: 45, fp: 8 },
      { name: "Keel torpedoes", arc: "front", mount: "dorsal", torp: 4, speed: 30, loaded: true }] },
  supernova: { title: "Eldar Supernova Grand Cruiser", kind: "gc", hp: 8, speed: 15, spd: [10, 15, 20], pivot: 0, turn: 45, shields: 2, armorFront: 5, armor: 5, turrets: 3, holo: true,
    weapons: [{ name: "Prow pulsar lance", arc: "front", mount: "prow", range: 45, lance: 3, pulsar: true }, { name: "Keel pulsar lance", arc: "front", mount: "dorsal", range: 30, lance: 2, pulsar: true }] },
  eclipse: { title: "Eldar Eclipse Cruiser", kind: "cr", hp: 6, speed: 20, spd: [10, 20, 25], pivot: 0, turn: 45, shields: 2, armorFront: 5, armor: 5, turrets: 2, holo: true,
    weapons: [{ name: "Keel launch bays (S4)", bays: 4, mount: "bays", arc: "front", loaded: true }, { name: "Prow pulsar lance", arc: "front", mount: "prow", range: 30, lance: 2, pulsar: true }] },
  shadow: { title: "Eldar Shadow Cruiser", kind: "cr", hp: 6, speed: 20, spd: [10, 20, 25], pivot: 0, turn: 45, shields: 2, armorFront: 5, armor: 5, turrets: 2, holo: true,
    weapons: [{ name: "Prow weapons battery", arc: "front", mount: "prow", range: 30, fp: 12 }, { name: "Keel torpedoes", arc: "front", mount: "dorsal", torp: 4, speed: 30, loaded: true }] },
  // Aurora and Solaris are light cruisers by name, but MMS lists them in the Corsair Cruisers section (0-12, with the
  // Eclipse and Shadow), so they are cruisers (kind cr); they count as light cruisers only for the Supernova's 1 per 2
  aurora: { title: "Eldar Aurora Light Cruiser", kind: "cr", hp: 4, speed: 20, spd: [15, 20, 30], pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2, holo: true,
    weapons: [{ name: "Prow pulsar lance", arc: "front", mount: "prow", range: 30, lance: 2, pulsar: true }, { name: "Keel torpedoes", arc: "front", mount: "dorsal", torp: 4, speed: 30, loaded: true }] },
  solaris: { title: "Eldar Solaris Light Cruiser", kind: "cr", hp: 4, speed: 20, spd: [15, 20, 30], pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2, holo: true,
    weapons: [{ name: "Prow weapons battery", arc: "front", mount: "prow", range: 45, fp: 10 }] },
  hellebore: { title: "Eldar Hellebore Frigate", escort: true, hp: 1, speed: 20, spd: [15, 20, 30], pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2, holo: true,
    weapons: [{ name: "Keel launch bay (S1)", bays: 1, mount: "bays", arc: "front", loaded: true }, { name: "Prow pulsar lance", arc: "front", range: 30, lance: 1, pulsar: true }, { name: "Prow weapons battery", arc: "front", range: 30, fp: 2 }] },
  aconite: { title: "Eldar Aconite Frigate", escort: true, hp: 1, speed: 20, spd: [15, 20, 30], pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 2, holo: true,
    weapons: [{ name: "Prow weapons battery", arc: "front", range: 30, fp: 5 }] },
  nightshade: { title: "Eldar Nightshade Destroyer", escort: true, hp: 1, speed: 25, spd: [20, 25, 30], pivot: 0, turn: 90, shields: 1, armorFront: 4, armor: 4, turrets: 1, holo: true,
    weapons: [{ name: "Prow weapons battery", arc: "front", range: 30, fp: 1 }, { name: "Keel torpedoes", arc: "front", torp: 2, speed: 30, loaded: true }] },
  hemlock: { title: "Eldar Hemlock Destroyer", escort: true, hp: 1, speed: 25, spd: [20, 25, 30], pivot: 0, turn: 90, shields: 1, armorFront: 4, armor: 4, turrets: 1, holo: true,
    weapons: [{ name: "Keel pulsar lance", arc: "front", range: 30, lance: 1, pulsar: true }] },
  // ---- TYRANIDS (13_tyranids.md; ships.json "Tyranids", the Hive Fleet list). The book has every ship choose its
  // weapons when the list is made; the game has fixed profiles, so each class here is one configuration (my picks),
  // its weapon costs in its points. No commander: Ld is fixed (ldFix) and a synapse creature (syn: cm) lends its own Ld
  // to every Tyranid in range (unitLd). Spore cysts: turrets, and a spore cloud of that many shields. Pyro-acid
  // batteries are weapon batteries (a critical from them adds a Fire); bio-plasma is a lance through shields (warp)
  // that hits only on a 6 past 15cm (bio). Excretion ducts are hull-borers: boarding torpedoes at 20cm. Launch glands
  // are launch bays (APPROX: antibodies fly as the game's own craft, not as 15cm fighter/assault-boat hybrids).
  // Base contact equipment travels with the profile; maul5 resolves it.
  // Charybdis: prow pyro-acid battery (+30), thorax launch glands (+20), paired pyro-acid batteries (+20) = 235
  charybdis: { tendrils5:2, title: "Charybdis Hive Ship", kind: "bb", hp: 10, speed: 15, pivot: 15, turn: 45, shields: 3, armorFront: 5, armor: 5, turrets: 3, large: true, ponderous: true, ldFix: 8, syn: 45,
    weapons: [{ name: "Prow pyro-acid battery", arc: "front", mount: "prow", range: 45, fp: 8 }, { name: "Thorax launch glands (S2)", bays: 2, mount: "bays", arc: "front", loaded: true },
      { name: "Port pyro-acid battery", arc: "left", mount: "port", range: 30, fp: 4 }, { name: "Starboard pyro-acid battery", arc: "right", mount: "starboard", range: 30, fp: 4 }] },
  // Scylla strain (+15) with a minor synapse node (+5): prow pyro-acid (+10), thorax bio-plasma spines (+10), one
  // port/starboard pyro-acid set (+20) = 130. Ld 7, synapse 30cm; can't be squadroned
  scylla: { tendrils5:1, title: "Scylla Bio-Cruiser (synapse node)", kind: "cr", hp: 6, speed: 20, pivot: 10, turn: 45, shields: 2, armorFront: 5, armor: 5, turrets: 2, ldFix: 7, syn: 30,
    weapons: [{ name: "Prow pyro-acid battery", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 4 }, { name: "Thorax bio-plasma spines", arc: "front", mount: "dorsal", range: 30, lance: 2, warp: true, bio: true },
      { name: "Port pyro-acid battery", arc: "left", mount: "port", range: 30, fp: 4 }, { name: "Starboard pyro-acid battery", arc: "right", mount: "starboard", range: 30, fp: 4 }] },
  // Prowler strain (+20, -1 spore cyst, pheromone sprayers): prow and thorax pyro-acid batteries (+10 each) = 110
  prowler: { tendrils5:1, title: "Prowler Bio-Cruiser", kind: "cr", hp: 6, speed: 20, pivot: 10, turn: 45, shields: 1, armorFront: 5, armor: 5, turrets: 1, ldFix: 7,
    weapons: [{ name: "Prow pyro-acid battery", arcs: ["left", "front", "right"], mount: "prow", range: 30, fp: 4 }, { name: "Thorax pyro-acid battery", arcs: ["left", "front", "right"], mount: "dorsal", range: 30, fp: 4 }] },
  // Carnivore strain (+25, bonded exo-plating: 6+ armour, a 4+ save, no spore cysts, no brace): prow excretion ducts
  // (+15), thorax bio-plasma spines and pyro-acid battery (+10 each) = 130 (its massive claws not modelled)
  carnivore: { claws5:2, title: "Carnivore Bio-Cruiser", kind: "cr", hp: 6, speed: 20, pivot: 10, turn: 45, shields: 0, armorFront: 6, armor: 6, turrets: 0, ldFix: 7, exo: true,
    weapons: [{ name: "Prow excretion ducts (hull-borers)", arc: "front", mount: "prow", torp: 4, speed: 20, loaded: true }, { name: "Thorax bio-plasma spines", arc: "front", mount: "dorsal", range: 30, lance: 2, warp: true, bio: true },
      { name: "Thorax pyro-acid battery", arcs: ["left", "front", "right"], mount: "dorsal", range: 30, fp: 4 }] },
  // Guardian strain (free, -1 spore cyst, living barrier not modelled): thorax pyro-acid (+10), port/starboard bio-plasma discharges (+20) = 100
  guardian: { tendrils5:1, title: "Guardian Bio-Cruiser", kind: "cr", hp: 6, speed: 20, pivot: 10, turn: 45, shields: 1, armorFront: 5, armor: 5, turrets: 1, ldFix: 7,
    weapons: [{ name: "Thorax pyro-acid battery", arcs: ["left", "front", "right"], mount: "dorsal", range: 30, fp: 4 },
      { name: "Port bio-plasma discharge", arc: "left", mount: "port", range: 15, lance: 2, warp: true, bio: true }, { name: "Starboard bio-plasma discharge", arc: "right", mount: "starboard", range: 15, lance: 2, warp: true, bio: true }] },
  // escorts: Kraken with a pyro-acid battery FP6 (+15) = 45; Vanguard drone with pyro-acid FP4 (free) = 30; Escort drone with pyro-acid FP4 (free) = 20
  kraken: { title: "Kraken", escort: true, hp: 2, speed: 25, pivot: 0, turn: 90, shields: 0, armorFront: 6, armor: 6, turrets: 0, ldFix: 7, exo: true,
    weapons: [{ name: "Pyro-acid battery", arc: "front", range: 30, fp: 6 }] },
  vdrone: { title: "Vanguard Drone", escort: true, hp: 1, speed: 25, pivot: 0, turn: 90, shields: 1, armorFront: 5, armor: 5, turrets: 1, ldFix: 7,
    weapons: [{ name: "Pyro-acid battery", arc: "front", range: 30, fp: 4 }] },
  edrone: { title: "Escort Drone", escort: true, hp: 1, speed: 15, pivot: 0, turn: 45, shields: 1, armorFront: 5, armor: 5, turrets: 1, ldFix: 7,
    weapons: [{ name: "Pyro-acid battery", arc: "front", range: 30, fp: 4 }] },
  blackstone: { title: "Activated Blackstone Fortress", hp: 16, speed: 10, pivot: 0, turn: 0, shields: 6, armorFront: 6, armor: 6, turrets: 0, large: true, free: true, fortress: true,
    weapons: [{ name: "Warp cannons", arcs: ["front", "left", "right", "rear"], mount: "dorsal", range: 90, lance: 8, warp: true }] },
};
// points (bfgxr/data/ships.json) for victory points (core s.38)
const POINTS = {falchion:35,nhavoc:35,viper:35,emperor:365,oberon:355,retribution:355,apocalypse:365,despoiler:390,pk102:505,levi96:610,rok87:80,grunt:35,fiend5:250,bleak5:230,burn5:170,gaze5:150,hook5:60,fang5:40,spike5:40,warden5:30,duct5:40,victory:355,styx:260,inferno:180,hammer74:225,gorbag:315,slamblasta:295,dethdeala:285,basha:110,zzons:30, ...planetaryCosts, charybdis: 235, scylla: 130, prowler: 110, carnivore: 130, guardian: 100, kraken: 45, vdrone: 30, edrone: 20, voidstalker: 470, supernova: 270, eclipse: 260, shadow: 230, aurora: 140, solaris: 125, hellebore: 75, aconite: 60, nightshade: 50, hemlock: 50, inqcruiser: 250, blackship: 300, gkbarge: 430, gkstrike: 165, gknova: 45, gkgladius: 40, gkhunter: 40, rtbrig: 115, rtgalleon: 250, rtgcarrier: 260, rtgrandbay:225, rtgrand: 295, rtline: 350, rtconveyor: 200, rtcarrack: 40, rtcarrier: 60, rtmonitor: 60, rtsloop: 20, rtcaravel: 10, rtcutter: 35, custodian: 330, protector: 180, emissary: 110, castellan: 45, mretribution: 380, mdictator: 245, mgothic: 215, mlunar: 215, mtyrant: 215, mendeavour: 130, mendurance: 130, mdefiant: 130, cairn: 500, reaper:355,scythe: 275, shroud: 155, jackal: 60, dirge: 40, repulsive: 230, inferno: 180, fanatic: 125, schismatic: 125, heretic: 120, havoc: 35, killkroozer: 155, terrorship: 175, kroolboy: 265, savage: 25, onslaught: 30, ravager: 35, brute: 20, smbarge: 425, smstrike: 145, vanguard: 130, gladius: 40, hunter: 40, nova: 45, transport: 0, silo: 15, msilo: 5, abase: 20, mines: 40, otorp: 30, wplat: 30, lplat: 30, sysesc: 20, dmon: 60, endeavour: 110, gothic: 180, tyrant: 175, overlord: 220, dauntless: 110, sword: 35, firestorm: 35, hades: 200, acheron: 190, iconoclast: 25, blackstone: 750, dictator: 210, devastation: 190, lunar: 180, murder: 170, mars: 260, dominator: 190, desolator: 300, carnage: 180, slaughter: 165, cobra: 30, idolator: 45, infidel: 40 };
// the default 1000-point fleets, even on points (the creator's rule). A fleet over 750 points must have a fleet
// commander (core s.5): an Admiral or Chaos Lord, Ld 8 with one fleet re-roll, 50 pts.
// Imperial 980: Vice Admiral 50 (aboard the Mars), Mars 260, Dominator 190, Lunar squadron 360, Cobra squadron 120
// Chaos 980: Chaos Lord 50 (aboard the Desolator, the most expensive ship), Desolator 300, Murder squadron 340,
//            Slaughter 165, raider squadron 125 (Idolator + 2 Infidels)
const FLEETS = [
  { side: "IMPERIAL NAVY", cmd: { title: "Vice Admiral", ld: 8, pts: 50, rerolls: 1, aboard: "Hammer of Terra" }, units: [
    { name: "Hammer of Terra", ships: [["mars", "Hammer of Terra"]] },
    { name: "Lunar squadron", ships: [["lunar", "Emperor's Wrath"], ["lunar", "Saint Drusus"]] },
    { name: "Fidelitas Vindex", ships: [["dominator", "Fidelitas Vindex"]] },
    { name: "Cobra squadron", ships: [["cobra", "Vigilant"], ["cobra", "Dutiful"], ["cobra", "Swift Justice"], ["cobra", "Sanctity"]] }] },
  { side: "CHAOS", cmd: { title: "Chaos Lord", ld: 8, pts: 50, rerolls: 1, aboard: "Unholy Covenant" }, units: [
    { name: "Unholy Covenant", ships: [["desolator", "Unholy Covenant"]] },
    { name: "Murder squadron", ships: [["murder", "Bloodied Hand"], ["murder", "Hate Unending"]] },
    { name: "Carrion Psalm", ships: [["slaughter", "Carrion Psalm"]] },
    { name: "Raider squadron", ships: [["idolator", "Gorefang"], ["infidel", "Viper's Kiss"], ["infidel", "Black Oath"]] }] },
];
const DEAL = JSON.stringify(FLEETS) + ":4";
// ---- fleet building (core s.8 "Forming Squadrons"): you pick 1000 points; escorts come in squadrons of 2 to 6, cruisers
// may squadron 2 to 4, battleships 2 to 3 and never with cruisers; over 750 points the fleet must take a commander.
// The table's mind then builds Chaos to the same points (the creator's rule: even matchups).
const ROSTERS = [["lunar", "dominator", "dictator", "mars", "cobra"], ["desolator", "murder", "carnage", "slaughter", "devastation", "idolator", "infidel"]];
// a weapon's firepower as it fires: Ork gunz roll theirs (D6+6...), heavy gunz use their second value inside 15cm
function zap70(m,w,why,roll=d6){
 if(!w.zz70)return w.lance||0;
 let r=roll();if(hasUp(m,'moon73')&&m.moon73!==G.turn&&r<=2){m.moon73=G.turn;r=Math.max(r,roll())}const n=(w.zzBase73||1)+Math.ceil(r/2);why?.add('Zzapp · '+r+' → '+n);
 if(r===1&&m.zapTurn70!==G.turn){m.zapTurn70=G.turn;const [x,z]=fwd(m.yaw);G.blasts.push(blastAt(m.x-x*(m.base+BM*.95),m.z-z*(m.base+BM*.95)));float(m,'ZZAPP · REAR BLAST','#ff975a')}
 return n;
}
async function weapon76(m,w,d,why=new Set()){let wf = gunFP(w, d, why);if(w.fpD&&hasUp(m,'moon73')&&m.moon73!==G.turn&&wf<w.fp){m.moon73=G.turn;wf=Math.max(wf,gunFP(w,d,why));why.add('Bad Moons · higher FP '+wf)}else if(w.fpD&&hasUp(m,'kd')&&m.dakka!==G.turn&&(isAI(m.team)?wf<w.fp:await ask({title:'More Dakka! · FP '+wf,body:w.name+' · keep the second roll',yes:'REROLL',no:'KEEP'}))){m.dakka=G.turn;wf=gunFP(w,d,why)};return wf}
function gunFP(w, d, why) {
  if (w.fpD) { const [n, sd, k] = w.fpD; let v = k; const r = []; for (let i = 0; i < n; i++) { const q = sd === 3 ? Math.ceil(d6() / 2) : d6(); r.push(q); v += q; } why?.add(`${w.name}: rolled ${r.join("+")}+${k} = FP${v}`); return Math.max(0,v); }
  if (w.fpNear && d < 15) { why?.add(`${w.name} within 15cm: FP${w.fpNear}`); return w.fpNear; }
  return w.fp || 0;
}
// ---- fleet lists (01_imperial-navy.md Sector Fleet Lists, 07_chaos.md): each its own ships, ratios and way of
// counting light cruisers. n: ships by kind (bb battleship, gc grand cruiser, bc battlecruiser, hc heavy cruiser,
// cr cruiser, lc light cruiser, esc escort) and by class; a rule answers what's wrong, or "".
const kindOf = (c) => CLASSES[c].kind ?? (CLASSES[c].fortress ? "fort" : CLASSES[c].escort ? "esc" : CLASSES[c].large ? "bb" : c === "mars" ? "bc" : "cr");
const novaN = (n) => (n.extraNova||0)+ Object.keys(n.cls).filter((c) => CLASSES[c].weapons?.some((w) => w.nova)).reduce((a, c) => a + n.cls[c], 0);
const LISTS = {
  gothic: { side: 0, name: "GOTHIC SECTOR", note: "the simplest list · light cruisers count as cruisers",
    ships: ["emperor","retribution","mars", "overlord", "dictator", "dominator", "gothic", "lunar", "tyrant", "dauntless", "firestorm", "sword", "cobra"],
    def: [["mars"], ["dominator"], ["lunar"], ["lunar"], ["cobra", "cobra", "cobra", "cobra"]],
    rule: (n, pts) => { const cr = n.cr + n.lc;
      return cr > 12 ? "12 cruisers at most (light cruisers count)" : n.bb > Math.floor((cr + n.bc) / 3) ? "one battleship per three cruisers or battlecruisers"
        : n.bc > Math.floor(cr / 2) ? "one battlecruiser per two cruisers" : novaN(n) > Math.ceil(pts / 500) ? `one nova cannon ship per 500 points or part of it (${Math.ceil(pts / 500)} here)` : ""; } },
  armageddon: { side: 0, name: "ARMAGEDDON SECTOR", note: "one battlecruiser per cruiser · light cruisers count as cruisers",
    ships: ["apocalypse","emperor","oberon","mars", "dictator", "gothic", "lunar", "tyrant", "endeavour", "firestorm", "sword","falchion","nova","gladius","hunter"],
    def: [["mars"], ["dictator"], ["lunar"], ["gothic"], ["sword", "sword", "sword"]],
    rule: (n, pts) => { const cr = n.cr + n.lc;
      return cr > 12 ? "12 cruisers at most (light cruisers count)" : n.bb > Math.floor((cr + n.bc) / 3) ? "one battleship per three cruisers or battlecruisers"
        : n.bc > cr ? "one battlecruiser per cruiser" : novaN(n) > Math.ceil(pts / 500) ? `one nova cannon ship per 500 points or part of it (${Math.ceil(pts / 500)} here)` : ""; } },
  bastion: { side: 0, name: "BASTION FLEETS", note: "battlecruisers and grand cruisers one per two cruisers · light cruisers count as cruisers",
    ships: ["apocalypse","emperor","retribution","mars", "overlord", "dictator", "gothic", "lunar", "tyrant", "dauntless", "endeavour", "firestorm", "sword", "cobra"],
    def: [["overlord"], ["dictator"], ["lunar"], ["tyrant"], ["firestorm", "firestorm", "cobra", "cobra"]],
    rule: (n, pts) => { const cr = n.cr + n.lc;
      return cr > 12 ? "12 cruisers at most (light cruisers count)" : n.bb > Math.floor((cr + n.bc) / 3) ? "one battleship per three cruisers or battlecruisers (grand cruisers don't count)"
        : n.bc + n.gc > Math.floor(cr / 2) ? "one battlecruiser or grand cruiser per two cruisers" : novaN(n) > Math.ceil(pts / 500) ? `one nova cannon ship per 500 points or part of it (${Math.ceil(pts / 500)} here)` : ""; } },
  bakka: { side: 0, name: "BAKKA SECTOR", note: "light cruisers are their own class: cruisers one per two of them · +1 turret on Gothic, Lunar, Tyrant, Dauntless, Endeavour (in the cost)",
    ships: ["retribution","victory", "gothic", "lunar", "tyrant", "dauntless", "endeavour", "firestorm", "sword","nhavoc","viper"], pts: { gothic: 185, lunar: 185, tyrant: 180, dauntless: 115, endeavour: 115 }, turret: ["gothic", "lunar", "tyrant", "dauntless", "endeavour"],
    def: [["lunar"], ["gothic"], ["dauntless"], ["dauntless"], ["endeavour"], ["endeavour"], ["sword", "sword", "sword"]],
    rule: (n, pts) => n.lc > 12 ? "12 light cruisers at most" : (n.cls.dauntless ?? 0) > 2 ? "2 Dauntless at most" : n.cr > Math.floor(n.lc / 2) ? "one cruiser per two light cruisers (light cruisers are their own class here)"
      : n.bc > Math.floor((n.cr + n.lc) / 3) ? "one battlecruiser per three cruisers or light cruisers" : n.bb > Math.ceil(pts / 750) ? "one battleship per 750 points or part of it" : "" },
  explorator: { side: 0, fac: "mechanicus", faction: "ADEPTUS MECHANICUS", name: "EXPLORATOR FLEET", note: "Ld 7-9 · an extra turret and a dorsal lance on the cruisers · one more die repairing crits · raiders and boarders re-roll against them · Archmagos needed at 1000+",
    ships: ["mretribution", "mdictator", "mgothic", "mlunar", "mtyrant", "mendeavour", "mendurance", "mdefiant", "nova", "gladius", "hunter", "firestorm", "sword", "cobra"], ld: [7, 8, 8, 9, 9, 9],
    cmd: { title: "Archmagos Explorator", ld: 9, pts: 50, rerolls: 0 }, cmdAt: 1000,
    def: [["mlunar"], ["mgothic"], ["mtyrant"], ["mendeavour"], ["sword", "sword"]],
    rule: (n) => { const cr = n.cr + n.lc; return cr > 15 ? "15 cruisers at most (light cruisers count)" : n.bb > Math.floor(cr / 3) ? "one battleship per three cruisers" : ""; } },
  crusade: { side: 0, fac: "marines", faction: "ADEPTUS ASTARTES", name: "SPACE MARINE CRUSADE", note: "Ld 8-10 · boarding +2, hit-and-run +1, raids on them -1 · teleport past bigger foes · bombardment cannons hit on 4+",
    ships: ["smbarge", "smstrike", "vanguard", "gladius", "hunter", "nova"], ld: [8, 8, 9, 9, 10, 10], cmd: { title: "Master of the Fleet", ld: 10, pts: 50, rerolls: 0 },
    def: [["smbarge"], ["smstrike"], ["smstrike"], ["vanguard"], ["gladius", "gladius"]],
    rule: (n, pts, B) => { const all = B.units.flatMap((u) => u.ships);
      if (n.bb > Math.floor(LIMIT_(B.team) / 1000)) return "one battle barge per 1000 points of the game";
      if (n.cr > 10) return "10 strike cruisers at most"; if (n.vc > 6) return "6 Vanguard cruisers at most";
      if (B.cmd && !B.inq && n.bb && B.adm && B.units[B.adm.u] && !isBB(B.units[B.adm.u].ships[B.adm.s])) return "the Master of the Fleet rides a battle barge (★ on it)";
      return ""; } },
  // Rogue Trader Expedition Fleet (Imperium p.127). Warrant of Trade: Recognition of Service, Fortune 5 (my pick),
  // +1 Fortune per point of convoy transport capacity (sloops count half, rounded down). 0-6 expedition cruisers (brig,
  // galleon, Dauntless, Endeavour), 0-1 flagship (grand galleon or ship of the line, 1000+ points), recommissioned
  // cruisers one per expedition cruiser at 1 Fortune each, one escort squadron per capital ship, at least one squadron of
  // convoy escorts, carracks no more than a third of the transport capacity, monitors and escort carriers one per point of it
  expedition: { side: 0, fac: "rogue", faction: "ROGUE TRADERS", name: "EXPEDITION FLEET", note: "⚙ Warrant · Fortune + transport capacity pays for men o' war, monitors, escort carriers and recommissioned cruisers · 0-6 expedition cruisers · flagship at 1000+ · at least one convoy escort squadron",
    ships: ["rtline", "rtgrand", "rtgrandbay", "rtgalleon", "rtgcarrier", "rtbrig", "dauntless", "endeavour", "lunar", "tyrant", "carnage", "murder", "rtconveyor", "rtcarrack", "rtcarrier", "rtmonitor", "rtsloop", "rtcaravel", "rtcutter"],
    ld: [6, 7, 7, 8, 8, 9], cmd: { title: "Lord Captain", ld: 8, pts: 50, rerolls: 1 }, cmdAt: 750,
    def: [["rtgalleon"], ["rtbrig"], ["endeavour"], ["lunar"], ["rtconveyor"], ["rtcarrack"], ["rtcaravel", "rtcaravel", "rtcaravel"]],
    rule: (n, pts, B) => { const c = n.cls, k = (x) => c[x] ?? 0;
      const {tc,spent,rating,error}=ledger111(B,UPS);if(error)return error;
      const recom = k("lunar") + k("tyrant") + k("carnage") + k("murder"), expd = n.rtx + k("dauntless") + k("endeavour"), caps = expd + n.rtf + recom + n.cv+B.units.filter(u=>u.support66&&!u.escort66).reduce((a,u)=>a+u.ships.length,0);

      const escSq = B.units.filter((u) => isEsc(u.ships[0]) && !u.ships.some((x) => CLASSES[x].convoy)).length, convSq = B.units.filter((u) => u.ships.some((x) => CLASSES[x].convoy)).length;
      if (expd > 6) return "6 expedition cruisers at most (men o' war, Dauntless, Endeavour)";
      if (n.rtf > 1) return "one expedition flagship at most";
      if (n.rtf && pts < 1000) return "an expedition flagship needs a fleet of 1000+ points";
      if (recom > expd) return "one recommissioned cruiser per expedition cruiser";
      if (k("rtconveyor") > 1) return "one mass conveyor at most";
      if (k("rtconveyor") && 8 > tc * .75) return "the mass conveyor may be no more than 75% of the transport capacity";
      if (2 * k("rtcarrack") > tc / 3) return "carracks may be no more than a third of the transport capacity";
      const men=B.units.flatMap((u,j)=>u.ships.map((h,i)=>({j,i,h,cost:costOf(B,h)+captain(h,u,UPS)+(upCost(u)+torpCost(u))/u.ships.length}))).filter(q=>['rtf','rtx'].includes(kindOf(q.h)));
      if(B.cmd&&men.length&&!men.some(q=>q.j===B.adm?.u&&q.i===B.adm?.s&&q.cost===Math.max(...men.map(m=>m.cost))))return "Lord Captain on the costliest Man O' War · points + Fortune";
      if(B.units.some(u=>u.ships.includes('rtcutter')&&u.ships.some(h=>h!=='rtcutter')))return 'Xenos Cutters cannot mix with other escorts';
      if(B.units.some(u=>u.ships.some(h=>CLASSES[h].convoy)&&u.ships.length<2))return 'Convoy escorts need a squadron of 2–6';
      if (!convSq) return "at least one squadron of convoy escorts (sloops, caravels, monitors, escort carriers)";
      if (escSq > caps) return "one escort squadron per capital ship";
      if (spent > rating) return `Fortune ${spent} spent, rating ${rating} · ⚙ Warrant`;
      return ""; } },
  // Ordo Malleus Banisher Fleet (Imperium p.109): a Master Daemonhunter at 750+ (here the Inquisitor Lord, Ld 10, 75);
  // a battleship only at 1000+ (a Black Ship, or a Grey Knights barge); 0-12 cruisers, 0-6 of each kind, three of a kind
  // without its own commander; escorts in squadrons of 2-6. Grey Knights ships use every Space Marine rule.
  banisher: { side: 0, fac: "inquisition", faction: "INQUISITION", name: "ORDO MALLEUS BANISHER", note: "Inquisitor Lord Ld 10 · Grey Knights ships are Space Marines (their Ld, boarding +2, bombardment cannons) · Inquisition ships: boarding torpedoes free, a retinue makes raiders and boarders re-roll · battleship at 1000+",
    ships: ["blackship", "gkbarge", "inqcruiser", "gkstrike", "gknova", "gkgladius", "gkhunter", "firestorm", "sword", "cobra"], ld: [7, 8, 8, 9, 9, 10], cmd: { title: "Inquisitor Lord", ld: 10, pts: 75, rerolls: 1 }, cmdAt: 750,
    def: [["inqcruiser"], ["inqcruiser"], ["gkstrike"], ["gkstrike"], ["gkgladius", "gkgladius"]],
    rule: (n, pts) => { const c = n.cls, k = (x) => c[x] ?? 0;
      if (n.bb > 1) return "one battleship at most"; if (n.bb && pts < 1000) return "a battleship needs a fleet of 1000+ points";
      if (k("gkbarge")) return "a Grey Knights battle barge needs a Grey Knights Grand Master (not built yet: take the Black Ship)";
      if (n.cr > 12) return "12 cruisers at most"; if (k("inqcruiser") > 6) return "6 Inquisitorial cruisers at most"; if (k("gkstrike") > 3) return "3 Grey Knights strike cruisers without a Grey Knights commander";
      return ""; } },
  // the same Banisher list led by a Grey Knights Grand Master (Ld 10, 75): he brings the battle barge instead of a Black Ship
  banishergk: { side: 0, fac: "inquisition", faction: "INQUISITION", name: "GREY KNIGHTS BANISHER", tree: ["IMPERIUM", "INQUISITION"], note: "Grey Knights Grand Master Ld 10 · a Grey Knights battle barge at 1000+ · Grey Knights ships are Space Marines · Inquisition ships: boarding torpedoes free, retinues",
    ships: ["gkbarge", "inqcruiser", "gkstrike", "gknova", "gkgladius", "gkhunter", "firestorm", "sword", "cobra"], ld: [7, 8, 8, 9, 9, 10], cmd: { title: "Grey Knights Grand Master", ld: 10, pts: 75, rerolls: 1 }, cmdAt: 750,
    def: [["gkbarge"], ["gkstrike"], ["gkstrike"], ["gknova", "gkhunter"], ["gkgladius", "gkgladius"]],
    rule: (n, pts, B) => { const c = n.cls, k = (x) => c[x] ?? 0;
      if (n.bb > 1) return "one battleship at most"; if (n.bb && pts < 1000) return "a battle barge needs a fleet of 1000+ points";
      if (n.cr > 12) return "12 cruisers at most"; if (k("gkstrike") > 6) return "6 Grey Knights strike cruisers at most"; if (k("inqcruiser") > 3) return "3 Inquisitorial cruisers without an Inquisitor";
      if (B.cmd && n.bb && B.adm && B.units[B.adm.u] && !isBB(B.units[B.adm.u].ships[B.adm.s])) return "the Grand Master rides the battle barge (★ on it)";
      return ""; } },
  greentide: { side: 1, fac: "orks", faction: "ORKS", name: "ORK GREEN TIDE", note: "Ld 5-8 · gunz roll their firepower · heavy gunz hit harder inside 15cm · 'Ere We Go: All Ahead Full always passes, +3D6 · boarding +1 · attacking Grunts count 4 troops each · escort mobs of 3-10",
    ships: ["kroolboy", "terrorship", "killkroozer", "savage", "onslaught", "ravager", "brute","grunt","basha","dethdeala","zzons","slamblasta","gorbag","hammer74","rok87","levi96"], ld: [5, 6, 6, 7, 7, 8], cmd: { title: "Warboss", ld: 8, pts: 40, rerolls: 0 }, cmdAt: 500, esc: [3, 10],
    def: [["terrorship"], ["killkroozer"], ["killkroozer"], ["killkroozer"], ["onslaught", "onslaught", "onslaught"], ["savage", "savage", "savage", "savage", "savage"], ["brute", "brute", "brute", "brute"]],
    rule: (n) => n.cls.gorbag>1||n.cls.slamblasta>1||n.cls.dethdeala>1||n.cls.kroolboy>1?"Named battleships are unique":n.bb > Math.floor(n.cr / 2) ? "one battleship per two kroozers" : n.bc > Math.floor(n.cr / 2) ? "one battlekroozer per two kroozers" : "" },
  // Necron Harvest fleet (Xenos p.50): a Monument always (here the Monolith, Ld 9, 50 pts, one re-roll), on the
  // largest capital ship; tombships up to one per harvest ship; Shrouds 0-3 in their own section (not cruisers for
  // the tombship ratio); escorts up to 24 in squadrons of 2-6, at most four Jackals (two-hit escorts) a squadron
  harvest: { side: 1, fac: "necrons", faction: "NECRONS", name: "NECRON HARVEST", note: "no shields: reactive hull save 6+/5+/4+ (2+ braced, armour 4+) · lightning arcs fire as closing · particle whip 6s ignore shields · portals · only capitals conserve power · escorts always active · AAF D6x10cm · repair on 4+ · disengage at will",
    ships: ["cairn", "scythe", "shroud", "jackal", "dirge"], cmd: { title: "Monolith", ld: 9, pts: 50, rerolls: 1 }, cmdAt: 0,
    def: [["scythe"], ["scythe"], ["shroud"], ["jackal", "jackal", "jackal", "jackal"]],
    rule: (n, pts, B) => { const c = n.cls, esc = B.units.filter((u) => isEsc(u.ships[0]));
      if (!(n.bb + n.cr + n.lc)) return "a Necron fleet needs at least one capital ship";
      if ((c.cairn ?? 0) > (c.scythe ?? 0)) return "one Cairn tombship per Scythe harvest ship";
      if ((c.scythe ?? 0) > 6) return "6 Scythe harvest ships at most"; if ((c.shroud ?? 0) > 3) return "3 Shroud light cruisers at most";
      if ((c.jackal ?? 0) > 12 || (c.dirge ?? 0) > 12) return "12 Jackals and 12 Dirges at most"; if (n.esc > 24) return "24 escorts at most";
      if (esc.some((u) => u.ships.filter((x) => x === "jackal").length > 4)) return "four Jackals (two-hit escorts) a squadron at most";
      if (B.cmd && B.adm && B.units[B.adm.u]) { const top = Math.max(...B.units.flatMap((u) => u.ships).filter((x) => !isEsc(x)).map((x) => POINTS[x])), on = B.units[B.adm.u].ships[B.adm.s];
        if(cmdOf(B).title==='Sepulchre'&&on!=='cairn')return 'Sepulchre requires a Cairn';if(cmdOf(B).title==='Monolith'&&on&&!['scythe','cairn'].includes(on))return "Monolith requires a Scythe or Cairn";if (on && POINTS[on] < top) return "the Monument rides the largest capital ship (★ on it)"; }
      return ""; } },
  corsair: { side: 0, fac: "eldar", faction: "ELDAR", name: "ELDAR CORSAIRS", note: "MMS: Ld 7-10 · speed by facing to the sun, no minimum, turn on the spot, two moves · holofields: +1 right shift at 15cm+, 5+/6+ save vs lances · batteries shift left · pulsars strike again on a hit · fragile: criticals on 5+ · turrets 3+ · stealthy ordnance",
    ships: ["voidstalker", "supernova", "eclipse", "shadow", "aurora", "solaris", "hellebore", "aconite", "nightshade", "hemlock"], ld: [7, 8, 8, 9, 9, 10], cmd: { title: "Shadow Prince", ld: 9, pts: 50, rerolls: 1 },
    def: [["eclipse"], ["shadow"], ["aurora"], ["solaris"], ["hellebore", "aconite", "nightshade"]],
    rule: (n, pts) => { const c = n.cls, k = (x) => c[x] ?? 0;
      if (k("voidstalker") > Math.floor(pts / 1000)) return "one Void Stalker per full 1000 points";
      if (k("supernova") > Math.floor((k("aurora") + k("solaris")) / 2)) return "one Supernova per two light cruisers (Aurora, Solaris)";
      if (n.cr > 12) return "12 cruisers at most";
      return ""; } },
  // Tyranid Hive Fleet (Xenos p.118): a Charybdis primary hive ship required (the Proteus needs 2000pts: not offered);
  // bio-cruisers 0-3 per Charybdis; escort drones required, 6 per Charybdis and 4 per Scylla with a synapse node; more
  // escorts 0-12 per Charybdis and 0-8 per Scylla; squadrons of 1-12, a Kraken counting two, 4 Kraken a squadron at most.
  // No fleet commander: the "commander" is the Hive Mind re-roll (+25) on the hive ship, never required
  hivefleet: { side: 1, fac: "tyranids", faction: "TYRANIDS", name: "TYRANID HIVE FLEET", note: "no Ld rolls: Ld fixed, synapse creatures lend theirs in range (Charybdis 8 at 45cm, Scylla 7 at 30cm), else 7 · spore cysts: turrets and shields · pyro-acid criticals add a Fire · bio-plasma: lances through shields, 6s only past 15cm · hull-borers · Kraken and Carnivores: 6+ armour, 4+ save",
    ships: ["charybdis", "scylla", "prowler", "carnivore", "guardian", "duct5", "kraken", "vdrone", "edrone"], ld: [7, 7, 7, 7, 7, 7], cmd: { title: "Hive Mind", ld: 8, pts: 25, rerolls: 1 }, cmdAt: Infinity, esc: [1, 12],
    def: [["charybdis"], ["scylla"], ["prowler"], ["carnivore"], ["edrone", "edrone", "edrone", "edrone", "edrone", "edrone", "edrone", "vdrone"], ["edrone", "edrone", "edrone", "edrone", "kraken", "kraken"]],
    rule: (n, pts, B) => { const c = n.cls, k = (x) => c[x] ?? 0, esc = B.units.filter((u) => isEsc(u.ships[0]));
      if (!k("charybdis")) return "a hive fleet needs its Charybdis primary hive ship";
      if (k("scylla") + k("prowler") + k("carnivore") + k("guardian") > 3 * k("charybdis")) return "three bio-cruisers per Charybdis at most";
      if(B.units.some(u=>u.ships.length>1&&u.ships.includes('charybdis')))return 'Charybdis must operate alone';
      if(esc.some(u=>u.ships.includes('duct5')&&u.ships.includes('kraken')))return 'All Kraken in a squadron must use the same weapon';
      if (B.units.some((u) => u.ships.length > 1 && u.ships.includes("scylla"))) return "a Scylla with a synapse node can't be squadroned";
      const need = 6 * k("charybdis") + 4 * k("scylla");
      if (k("edrone") < need) return `${need} escort drones required (6 per Charybdis, 4 per Scylla)`;
      if (n.esc > need + 12 * k("charybdis") + 8 * k("scylla")) return "too many escorts: 12 more per Charybdis and 8 per Scylla past the required drones";
      if (esc.some((u) => u.ships.length + u.ships.filter((x) => ["kraken","duct5"].includes(x)).length > 12)) return "12 escorts a squadron at most (a Kraken counts two)";
      if (esc.some((u) => u.ships.filter((x) => ["kraken","duct5"].includes(x)).length > 4)) return "four Kraken a squadron at most";
      if (B.cmd && B.adm && B.units[B.adm.u] && B.units[B.adm.u].ships[B.adm.s] !== "charybdis") return "the Hive Mind re-roll belongs to the hive ship (★ on the Charybdis)";
      return ""; } },
  crusade13: { side: 1, name: "13TH BLACK CRUSADE", note: "Chaos in all its forms · light cruisers (0-6) are their own class: they don't count toward the cruisers that unlock battleships and grand cruisers (my reading)",
    ships: ["despoiler","desolator", "repulsive", "styx", "hades", "acheron", "devastation", "carnage", "inferno", "murder", "slaughter", "fanatic", "schismatic", "heretic", "idolator", "infidel", "havoc", "iconoclast"],
    def: [["desolator"], ["murder"], ["carnage"], ["slaughter"], ["fanatic"]],
    rule: (n) => n.bb > Math.floor(n.cr / 3) ? "one battleship per three cruisers" : n.gc > Math.floor(n.cr / 3) ? "one grand cruiser per three cruisers"
      : n.hc > Math.floor(n.cr / 2) ? "one heavy cruiser per two cruisers" : n.lc > 6 ? "6 light cruisers at most" : "" },
  // Kor'or'vesh: one Custodian per full 750pts of Tau vessels; Protectors and Emissaries any number; Castellans any
  // number; a commander over 750pts, a Kor'O (Ld9) when a Custodian is present (the Kor'O is the one offered here)
  kororvesh: { side: 0, fac: "tau", faction: "TAU EMPIRE", name: "TAU KOR'OR'VESH", note: "railguns · ion cannons as lances · deflectors: 6+ prow armour (lost to a prow critical) · Custodian tracking: no long-range shift within 20cm · gravitic launchers fire missiles (as torpedoes) · no teleport attacks",
    ships: ["custodian", "protector", "emissary", "castellan","warden5"], cmd: { title: "Kor'O", ld: 9, pts: 70, rerolls: 1 },
    def: [["custodian"], ["protector"], ["emissary"], ["castellan", "castellan", "castellan"], ["castellan", "castellan", "castellan"]],
    rule: (n, pts, B) => { const tau=pts-(B.cmd?cmdOf(B).pts:0);const hooks=3*n.bb+2*B.units.reduce((a,u)=>a+(u.up?.includes('mine5')?0:u.ships.filter(x=>x==='emissary').length),0);if(n.cls.warden5>hooks)return 'Warden hooks: '+hooks+' · ion conversions lose both';if(B.units.filter(u=>u.up?.includes('mine5')).reduce((a,u)=>a+u.ships.length,0)>2)return 'Two minelayers maximum';
      if (n.bb > Math.floor(tau / 750)) return "one Custodian per full 750 points of Tau ships";
      if (B.cmd && n.bb && B.adm && B.units[B.adm.u] && !isBB(B.units[B.adm.u].ships[B.adm.s])) return "the Kor'O rides the Custodian (★ on it)";
      return ""; } },
  renegades: { side: 1, name: "CHAOS RENEGADES", note: "turncoat Imperial fleets · light cruisers (0-6) are their own class · Chaos Space Marine ships not built yet",
    ships: ["despoiler","desolator", "repulsive", "styx", "hades", "acheron", "devastation", "carnage", "inferno", "murder", "slaughter", "fanatic", "schismatic", "heretic", "idolator", "infidel", "havoc", "iconoclast"],
    def: [["repulsive"], ["inferno"], ["murder"], ["slaughter"], ["heretic"], ["havoc", "havoc"]],
    rule: (n) => n.bb > Math.floor(n.cr / 3) ? "one battleship per three cruisers" : n.gc > Math.floor(n.cr / 3) ? "one grand cruiser per three cruisers"
      : n.hc > Math.floor(n.cr / 2) ? "one heavy cruiser per two cruisers" : n.lc > 6 ? "6 light cruisers at most" : "" },
  incursion: { side: 1, name: "CHAOS INCURSION", note: "a raiding force · no light cruisers · the Lord rides the dearest capital ship",
    ships: ["despoiler","desolator", "hades", "acheron", "devastation", "carnage", "murder", "slaughter", "idolator", "infidel", "iconoclast","styx","repulsive"],
    def: [["desolator"], ["murder"], ["murder"], ["slaughter"], ["idolator", "infidel", "infidel"]],
    rule: (n) => n.bb > Math.floor(n.cr / 3) ? "one battleship per three cruisers" : n.gc > Math.floor(n.cr / 3) ? "one grand cruiser per three cruisers" : n.hc > Math.floor(n.cr / 2) ? "one heavy cruiser per two cruisers" : "" },
};
// where a list sits in the fleet picker: a top group, then its faction; lists with no path go under XENOS by faction
const fan4=['left','front','right'];
const prow4=(name,fp,range=30)=>({name,fp,range,arc:'front'});
const bay4=bays=>({name:'Launch bays',bays,loaded:true,mount:'bays',arc:'left'});
const rail4=fp=>({...prow4('Railguns',fp,45),arcs:fan4});
Object.assign(CLASSES,{
 explorer4:{...CLASSES.custodian,title:'Explorer Starship',track:0,armorRear:4,speed:15,hp:12,turrets:5,shields:1,armor:5,armorFront:5,defl:false,weapons:[rail4(6),bay4(8)]},
 hero4:{...CLASSES.protector,title:'Hero Starship',hp:8,turn:45,weapons:[rail4(4),bay4(2),...CLASSES.protector.weapons.filter(w=>w.lance||w.torp).map(w=>w.torp?{...w,torp:6}:w)]},
 orca4:{...CLASSES.castellan,title:'Orca Gunship',speed:20,turrets:1,weapons:[{...rail4(2),range:30},{name:'Ion cannon',range:30,lance:1,arc:'front'}]},
 messenger4:{...CLASSES.castellan,title:'Messenger Starship',track:10,speed:25,turrets:2,weapons:[{...rail4(1),range:30}]},
 dragon4:{...CLASSES.eclipse,title:'Dragonship',kind:'bc',turn:45,turrets:3,armor:5,armorFront:5,weapons:[prow4('Prow batteries',12),{name:'Keel torpedoes',arc:'front',torp:8,loaded:true}]},
 wraith4:{...CLASSES.eclipse,title:'Wraithship',kind:'cr',turn:90,turrets:2,armor:5,armorFront:5,weapons:[prow4('Prow batteries',8),{name:'Keel torpedoes',arc:'front',torp:4,loaded:true}]},
 hunt4:{...CLASSES.aconite,title:'Shadowhunter',speed:25,spd:[20,25,35],turrets:1,armor:4,armorFront:4,weapons:[prow4('Prow battery',3)]}
});
Object.assign(POINTS,{explorer4:230,hero4:180,orca4:25,messenger4:50,dragon4:270,wraith4:180,hunt4:45});
const broodRule=n=>n.cls.scylla||0;
Object.assign(LISTS,{
 kabal5:{side:1,fac:'darkeldar',faction:'DARK ELDAR',name:'DARK ELDAR RAIDERS',note:'Three escorts per capital · 2+ shadowfields · saves leave blasts · Pain Frenzy',cmd:{title:'Dread Archon',ld:9,pts:50,rerolls:0},cmdAt:0,ld:[7,8,8,9,9,10],ships:['fiend5', 'bleak5', 'burn5', 'gaze5', 'hook5', 'fang5', 'spike5'],esc:[2,6],def:[['fiend5'],['bleak5'],Array(3).fill('fang5'),Array(4).fill('hook5')],rule:(n,p,b)=>!b.cmd?'Dread Archon required':n.esc<3*(n.cr+n.lc)?'Three escorts per capital ship':''},
 dynasty:{...LISTS.harvest,ships:[...LISTS.harvest.ships,'reaper'],name:'NECRON DYNASTY',note:'One tombship per two Scythes or Shrouds · Nemesor · escorts always active · Shrouds keep their veil unless at War',cmd:{title:'Nemesor',pts:75,ld:10,rerolls:1},cmdAt:750,def:[['cairn'],['shroud'],['shroud'],['dirge','dirge']],rule:(n,p,b)=>!(n.bb+n.cr+n.lc)?"Dynasty needs a capital ship":Math.max(n.bb,n.cls.reaper||0)>Math.floor(((n.cls.scythe||0)+n.lc)/2)?'Two Scythes or Shrouds per Cairn or Reaper':(n.cls.scythe||0)>3||n.lc>6?'Max three Scythes and six Shrouds':n.esc>24||n.cls.jackal>12||n.cls.dirge>12||b.units.some(u=>u.ships.filter(c=>c==='jackal').length>4)?'Max 12 per escort type and four Jackals per squadron':''},
 merchantfleet:{...LISTS.kororvesh,name:"KOR'VATTRA · MERCHANT",note:'Three Orca hooks per Explorer · half troop rating',ships:['explorer4','hero4','messenger4','orca4'],cmd:{title:"Kor’O + reroll",ld:9,rerolls:2,pts:95},def:[['explorer4'],['hero4'],['hero4'],['hero4'],['orca4','orca4','orca4'],['messenger4']],esc:[1,6],rule:(n,p,b)=>b.units.some(u=>u.ships.includes('orca4')&&(u.ships.includes('messenger4')||u.ships.length<2&&n.esc>1))?'Orcas must form their own squadron':(n.cls.messenger4||0)>Math.ceil(p/500)?'One Messenger per 500 points or part thereof':(n.cls.orca4||0)>3*(n.cls.explorer4||0)?'Three Orcas per Explorer':''},
 craftworld:{...LISTS.corsair,name:'CRAFTWORLD ELDAR',note:'One Dragonship per two Wraithships · flagship exempt',ships:['dragon4','wraith4','hunt4'],cmd:{title:'Admiral',ld:9,pts:50,rerolls:1},def:[['dragon4'],['wraith4'],['wraith4'],['wraith4'],['hunt4','hunt4','hunt4']],rule:(n,p,b)=>n.bc>Math.floor(n.cr/2)+Number(!!b.cmd&&b.units[b.adm?.u]?.ships[b.adm?.s]==='dragon4')?'Two Wraithships per non-flag Dragonship':''},
 vanguard4:{...LISTS.hivefleet,name:'TYRANID VANGUARD',ships:['prowler','kraken','vdrone'],esc:[1,12],note:'Independent command tests · Prowlers gain leadership together',cmd:{title:'Pheromone Rage',ld:7,rerolls:0,pts:10},def:Array.from({length:9},()=>['prowler']),rule:(n,p,b)=>b.units.some(u=>isEsc(u.ships[0])&&(u.ships.filter(c=>c==='kraken').length>4||![6,7,8,9,10,11,12].includes(u.ships.length+u.ships.filter(c=>c==='kraken').length)))?'6–12 escorts, Kraken count twice (max four)':''},
 gestating:{...LISTS.hivefleet,name:'GESTATING FLEET',ships:['scylla','guardian','prowler','carnivore','edrone','kraken','vdrone'],note:'Scylla Ld8 · 4 Escort Drones required · up to two bio-cruisers per node',pts:{scylla:140},cmd:{title:'Synapse',ld:8,pts:0,rerolls:0},def:[['scylla'],['scylla'],['guardian'],['guardian'],['guardian'],['carnivore'],Array(5).fill('edrone'),Array(5).fill('edrone')],rule:(n,p,b)=>b.units.some(u=>isEsc(u.ships[0])&&(u.ships.filter(c=>c==='kraken').length>4||u.ships.length+u.ships.filter(c=>c==='kraken').length>12))?'Four Kraken maximum · count twice toward 12':!broodRule(n)?'Need a Scylla':n.cr>3*broodRule(n)?'Two bio-cruisers per Scylla':(n.cls.edrone||0)<4*broodRule(n)||n.esc>12*broodRule(n)?(n.cls.edrone||0)<4*broodRule(n)?'Need '+(4*broodRule(n)-(n.cls.edrone||0))+' more Escort Drones'+(b.service?' · Sector → Reinforcements':''):'Up to 12 escorts per Scylla':b.units.some(u=>u.ships.includes('scylla')&&u.ships.length>1)?'Scylla operates alone':''}
});
const TREE_FAC = { imperial: ["IMPERIUM", "IMPERIAL NAVY"], marines: ["IMPERIUM", "SPACE MARINES"], mechanicus: ["IMPERIUM", "ADEPTUS MECHANICUS"], rogue: ["IMPERIUM", "ROGUE TRADERS"], inquisition: ["IMPERIUM", "INQUISITION"], chaos: ["CHAOS", "CHAOS FLEETS"] };
const treeOf = (k) => { const L = LISTS[k], f = L.fac ?? (L.side ? "chaos" : "imperial"); return L.tree ?? TREE_FAC[f] ?? ["XENOS", L.faction ?? f.toUpperCase()]; };
// factions on the list to build, shown greyed in the picker until they land
// XR Imperial detachments join an existing fleet, never a separate allied force.
const ordos = ["Hereticus","Xenos","Malleus"];
const hostOK = B => ["imperial","mechanicus","marines"].includes(listOf(B).fac ?? (listOf(B).side ? "chaos":"imperial"));
function inqCmd(B) {
  const i = B.inq, ord = i.ord, guard=i.guard, sisters=ord==="Hereticus" && guard;
  return { title:`${ord} ${i.lord?"Lord":"Inquisitor"}`, ld:i.lord?10:9, rerolls:i.rr,
    pts:(i.lord?75:50)+25*i.rr+(guard?(sisters?10:15):0)+(i.ret?15:0), ord, guard, sisters, ret:i.ret, cutters:i.cutters };
}
function inqOptions(rows,B) {
  const i=B.inq, c=inqCmd(B), h=c.ord==="Hereticus";
  rows.push({t:"◂  FLEET LISTS", option:"back"},{t:`${c.title.toUpperCase()} · ${c.pts} pts`,head:true},
    {t:`${i.lord?"Lord  Ld10 · 75":"Inquisitor  Ld9 · 50"}   ↻`,option:"lord"},
    {t:`Fleet re-rolls  ${i.rr}/2 · ${25*i.rr} pts   ↻`,option:"rr"},
    {t:`${i.ret?"✓":"+"} Retinue · 15`,option:"ret"},
    {t:`${i.guard?"✓":"+"} ${h?"Sisters + Celestians · 10":c.ord==="Xenos"?"Deathwatch kill-team · 15":"Grey Knight Purifiers · 15"}`,option:"guard"});
  if(c.ord==="Xenos") rows.push({t:"Hellfire sentries included · +2D3 defence",head:true});
  if(listOf(B).fac!=="marines" && CLASSES[B.units[B.adm?.u]?.ships[B.adm?.s]]?.weapons.some(w=>w.bays)) rows.push({t:`${i.cutters?"✓":"+"} Gun-cutters · half bays · free`,option:"cutters"});
  rows.push({t:`${buildPts(B)} / ${LIMIT_(B.team)} · ★ chooses host`,head:true},{t:"DONE",option:"done"},{t:"Remove detachment",option:"remove"});
}
hulls62(CLASSES,rail4);Object.assign(POINTS,{trader62:105,defender62:50});
combine62(LISTS,b=>cmdOf(b),team=>LIMIT_(team));
const listOf = (B) => LISTS[B.list] ?? LISTS[B.team ? "incursion" : "gothic"];
function commandMenu(B){
 const L=listOf(B),c=L.cmd;if(L.fac==='tau')return caste62(c);
 const extra=(n,base=c)=>Array.from({length:n+1},(_,i)=>({...base,pts:base.pts+25*i,rerolls:base.rerolls+i}));
 if(L.fac==='necrons'){
 const rows=B.list==='harvest'?[c,{title:'Obelisk',ld:null,pts:0},{title:'Sepulchre',ld:10,pts:75}]:[c,{title:'Overlord',ld:9,pts:50}];
 return rows.flatMap(q=>[0,25,75].map((cost,i)=>({...q,pts:q.pts+cost,rerolls:i+1})));
 }
 const priced=(base,prices)=>prices.map((v,i)=>({...base,pts:base.pts+v,rerolls:base.rerolls+i}));
 if(B.list==='kabal5')return priced(c,[0,25,50,100]);
 if(['craftworld','corsair'].includes(B.list)){
  const prices=B.list==='craftworld'?[0,25,50]:[0,25,50,100];
  return [...priced(c,prices),...priced({title:B.list==='craftworld'?'High Admiral':'Dragon Prince',ld:10,pts:100,rerolls:1,board79:true},prices)]
 }
 if(B.list==='greentide')return ['Warboss','Big Mek','Freebooter Kaptin'].flatMap((name,j)=>['',' · Big Boss',' · Mega Boss'].map((label,i)=>({title:name+label,mek:j===1,free79:j===2,ld:8,pts:(j===2?30:40)+20*i,rerolls:i})));
 if(B.list==='crusade')return extra(3);
 if(['explorator','craftworld','banisher','banishergk'].includes(B.list))return extra(2);
 if(B.list==='expedition')return [...extra(2),...extra(2,{title:'Venerable Lord Captain',ld:9,pts:75,rerolls:1})];
 return commands(L,c??CMDS[L.side]);
}
function career111(B){if(!B.service||B.team||G?.auto||G?.scen==='clash')return null;const f=B.inq?'inquisition':LISTS[B.list]?.fac||(LISTS[B.list]?.side?'chaos':'imperial'),R=records[B.list],c=promote111(f,R?.renown||1,B.list);if(f==='orks'&&c.tier>=2){const t=R?.chief111||B.chief111;if(t){c.title=t+(c.tier>=4?' · Mega Boss':c.tier===3?' · Big Boss':'');c.mek=t==='Big Mek';c.free79=t==='Freebooter'}}return c}
function ledger111(B,U){const m=ledger(B,U);m.rating+=career111(B)?.fortune||0;return m}
const cmdOf = B=>career111(B)??(B.inq?inqCmd(B):B.list==='kabal5'&&B.extra5?commandMenu(B)[2]:B.list==='kororvesh'&&B.extra5?commandMenu(B).find(q=>q.ld===9&&q.rerolls===3):B.mek&&B.list==='greentide'?commandMenu(B)[4]:B.rank||listOf(B).fac==='tau'?commandMenu(B)[B.rank||0]??commandMenu(B)[0]:listOf(B).cmd??CMDS[listOf(B).side]);
// Keep the stored rank indices intact; order purchases within an officer, not across the list.
function rollPackages100(B,ranks,c){
 const groups=[];
 for(const q of ranks){let g=groups.find(a=>a[0].ld===q.ld&&!!a[0].mek===!!q.mek&&!!a[0].free79===!!q.free79);if(!g){g=[];groups.push(g)}g.push(q)}
 for(const g of groups)g.sort((a,b)=>a.rerolls-b.rerolls);
 const active=groups.find(g=>g.some(q=>q.ld===c.ld&&q.pts===c.pts&&q.rerolls===c.rerolls&&!!q.mek===!!c.mek&&!!q.free79===!!c.free79))||groups[0];
 const free=B.inq?0:B.list==='hivefleet'?0:active[0].rerolls;
 const max=B.inq?2:B.list==='hivefleet'?1:active[active.length-1].rerolls-free;
 const base=B.inq?c.pts-25*c.rerolls:B.list==='hivefleet'?0:active[0].pts;
 return {groups,active,free,max,base,paid:c.rerolls-free,fee:c.pts-base}
}
const winName = (team) => { const f = G?.fleets?.[team]?.side ?? SIDES[team]; return f === "IMPERIAL NAVY" ? "IMPERIUM" : f; };
const sideOf = (B) => listOf(B).faction ?? SIDES[listOf(B).side];
const costOf = (B, c) => (B.list==='expedition'&&!LISTS.expedition.ships.includes(c)?LISTS[support66(B)]:listOf(B))?.pts?.[c] ?? POINTS[c];
// ---- scenarios (bfgxr/rules/14_scenarios.md)
const SCENS = {
  iyanden:{name:'CRAFTWORLD ASSAULT',turns:0,limits:{atk:1000,def:1000},defFirst:true,sub:'Iyanden · 10 assault points.\nBreak through the fortress pulsars.'},
  clash: { name: "CRUISER CLASH", turns: 8, limit: 740, roster: [["lunar"], ["murder", "carnage", "slaughter"]],
    sub: "the rulebook's first battle · 1 to 4 cruisers a side, 185 points or less each, the same number each\nno fleet commanders · 8 turns · won on damage: 1 a hit, +1 a crippled ship, +3 a destroyed one" },
  fleet: { name: "FLEET BATTLE · 1000 PTS", turns: 8, limit: 1000,
    sub: "Cruiser Clash, its alternatives: up to 1000 points from the full lists, fleet commanders\nvictory points · 8 turns" },
  engage: { name: "FLEET ENGAGEMENT", turns: 0, limit: 1000,
    sub: "up to 1000 points · each admiral picks a formation: sphere, wedge or cross\nthe table picks attacker, defender and set-up A to D, deployed by divisions\nfight until a fleet is destroyed or disengages (fly off any edge) · victory points" },
  // the rulebook's asymmetric battles: the attacker spends half the defender's points (the Bait: see its own line)
  raid: { name: "THE RAIDERS", turns: 8, limits: { atk: 500, def: 1000 }, defFirst: true, atkFirst: true,
    sub: "raiders, 500 points, strike a 1000-point fleet at anchor\nthe defender sets up first: every ship facing one edge, 20cm from the edges, squadrons 13cm apart\nthe raiders come on from any table edge and move first · the defenders are -1 Ld for the first D6 turns\n8 turns · victory points: the raiders can die to a ship and still win" },
  daemon131:{name:'DAEMON BLOCKADE',turns:6,limits:{atk:500,def:900},defFirst:true,sub:'500 vs Chaos 900 + ten daemon mines.\nBreak through · +10 VP per mine cleared.'},
  blockade: { name: "BLOCKADE RUN", turns: 6, limits: { atk: 500, def: 1000 }, defFirst: true,
    sub: "500 points must break through a 1000-point blockade\nthe blockade rolls a D6 per ship or squadron: left, middle or right third, not within 40cm of the runners' edge\nthe runners set up within 15cm of their edge · a roll-off for the first turn\n6 turns · victory points, and a runner off the blockade's edge scores its full points (a quarter if crippled)" },
  // Chance Encounter (14_scenarios.md, printed p.88): the invader's flagship is the Activated Blackstone Fortress
  chance: { name: "CHANCE ENCOUNTER", turns: 6, limits: { atk: 1250, def: 1000 }, chance: true,
    sub: "an invading fleet led by an Activated Blackstone Fortress, 1000 points +250 · the patrol: 1000 points, a battlecruiser flagship and 2 cruisers\nno battleships · the Fortress sets up first, 10cm in from the middle of its long edge · then each side places a ship or squadron in turn\nthe defender picks who goes first · 6 turns · the defender wins if the Fortress is crippled (destroyed: a heroic victory)\nthe invader wins if the Fortress and another capital ship fly off the defender's long edge · else victory points" },
  // Planetary Assault (14_scenarios.md): convoy ships and capital ships drop into low orbit and assault the world
  assault: { name: "PLANETARY ASSAULT", turns: 0, limits: { atk: 1000, def: 1000 }, defFirst: true,
    sub: "1000 points each · the attacker brings 4 free transports\nthe defender: a planet, D6x10 pts of defences per 500, ships on alert or patrol\nenter low orbit, assault from 30cm of the planet edge, or land\n10 assault points ends it · the victory table" },
  parol132:{name:'PAROL’S BAIT',turns:0,limits:{atk:500,def:750},defFirst:true,defMoves:true,sub:'500 Orks chase Navy lights.\nOrks score mines + half arriving reserves.'},
  bait: { name: "THE BAIT", turns: 0, limits: { atk: 500, def: 750 }, defFirst: true, defMoves: true,
    sub: "one ship or squadron, 250 points at most (the defender's first unit), flees across the table\n500 points of pursuers set up more than 40cm behind it; the rest of the 750 wait off the table\nthe fleeing side moves first and calls its reinforcements in on any turn, from the short edge ahead\n(each turn after the first, up to 30cm further along the long edges) · until a fleet is destroyed or disengages" },
  ...missions,
 surprise136:{name:'SURPRISE ATTACK',turns:0,limits:{atk:1000,def:1000},sub:'Raid a sleeping fleet. D3 units on alert.\nStandby crews test Leadership each turn.'},
 alien135:{name:'ALIEN INTERVENTION',turns:8,limits:{atk:1000,def:1000},sub:'Chaos 1000 vs Navy 750 + Corsairs 250.\nAllies roll to enter from turn two.'},
  purge:{name:'EXTERMINATUS',limits:{atk:1000,def:1000},turns:0,defFirst:true,sub:'1000 each. Nominate a capital. Defender sends patrols.\nStart in low orbit: 4+ · virus bombs 3+.\nDefender wins by destroying the Exterminator.'},
  strike:{name:'PLANET STRIKE',limits:{atk:1000,def:1000},turns:0,atkFirst:true,atkDeploy:true,sub:'1000 each. Defender +200 and spare points. Convoy per 100.\nHold position touching planet for a turn: hits + cargo.\nHold field or roll at 6+ points. 31 guarantees victory.'},
  escalation:{name:'ESCALATION',limit:1000,turns:0,sub:'Escalating Engagement · 1000 each. Choose five divisions and place contacts. One starts, contacts arrive by speed. Friendly ships within 30cm give +2. Highest VP wins.'},
  docks:dock.spec,
  breaker:breach,
 mach:{name:"MACHARIA’S END",turns:0,limits:{atk:1500,def:2000},sub:'Chaos · charge for three turns and hit Macharia.\nNavy · cripple the Planet Killer.'},
 pelu:{name:'PELUCIDAR',turns:0,limits:{atk:0,def:1500},sub:'1500 Navy points vs random Ork arrivals.\nOrks first. Navy needs a 2000 VP lead\nwhen its last ship leaves.'},
 hidden:{name:'HIDDEN CONVOY',turns:0,limits:{atk:300,def:300},sub:'6 freighters · 300pt patrol vs 5 raider rolls.\nExit the opposite short edge with 2 to win.\nContacts activate within 30cm. Standard turns.'},
};
const ATK = () => G?.atk ?? 1, DEF = () => 1 - ATK();
const SC = () => SCENS[G?.scen ?? "fleet"];
const LIMIT_ = (team = G?.build?.side ?? 0) => G?.scen==='fleet'&&!G.auto&&(G.build?double66(G.build.lists[0]):G.second66!=null)?1500:SC().limits ? SC().limits[team === ATK() ? "atk" : "def"] : SC().limit;
const LISTKEY = () => SC().limits ? `${G.scen}:${ATK()}` : G.scen;
const ROSTER = new Proxy([], { get: (o, k) => {
  if (G?.scen === "chance" && (k === "0" || k === "1")) { const t = +k, r = ROSTERS[t].filter((c) => !isBB(c)); return t === ATK() ? ["blackstone", ...r] : r; }
  if (SC().roster) return SC().roster[k];
  const B = G?.build?.lists?.[k]; if (B && (k === "0" || k === "1")) return listOf(B).ships;
  return ROSTERS[k]; } });
const invasion=()=>G?.scen==='snake'||G?.scen==='conquest';
const maxTurns = () => (G.limit112??(invasion()?8:G.mode?5:10))||Infinity;
// deployment zones: rects in cm on the rulebook's 180 x 120 table, scaled by 2/3 to this 120 x 80 one; facing as a yaw.
// a set-up's "top" side is drawn on the far edge; when you are that side it's mirrored so you're on the near edge
const Y_DOWN = Math.PI, Y_UP = 0, Y_RIGHT = -Math.PI / 2, Y_LEFT = Math.PI / 2;
const SETUPS = {
  A: { top: [{ r: [60, 0, 120, 30], yaw: Y_DOWN }], bot: [{ r: [0, 0, 30, 120], yaw: -Math.PI / 4, div: 1 }, { r: [30, 90, 150, 120], yaw: Y_UP, div: 2 }, { r: [150, 0, 180, 120], yaw: Math.PI / 4, div: 3 }] },
  B: { top: [{ r: [22.5, 0, 67.5, 30], yaw: Y_RIGHT, div: 1 }, { r: [67.5, 0, 112.5, 30], yaw: Y_RIGHT, div: 2 }, { r: [112.5, 0, 157.5, 30], yaw: Y_RIGHT, div: 3 }],
       bot: [{ r: [22.5, 90, 67.5, 120], yaw: Y_LEFT, div: 3 }, { r: [67.5, 90, 112.5, 120], yaw: Y_LEFT, div: 2 }, { r: [112.5, 90, 157.5, 120], yaw: Y_LEFT, div: 1 }] },
  C: { top: [{ r: [60, 0, 120, 45], yaw: Y_DOWN }], bot: [{ r: [0, 0, 30, 120], yaw: Y_UP, div: 1 }, { r: [150, 0, 180, 120], yaw: Y_UP, div: 2 }] },
  D: { top: [{ r: [45, 0, 135, 30], yaw: Y_DOWN }], bot: [{ r: [0, 90, 60, 120], yaw: Y_UP, div: 1 }, { r: [60, 90, 120, 120], yaw: Y_UP, div: 2 }, { r: [120, 90, 180, 120], yaw: Y_UP, div: 3 }] },
};
function zonesOf(team, u, std) {
  const S2 = std ? null : G?.scen, home = team ? Math.PI : 0;
  if(!std&&invasion()){
    const edge=((G.edge963??0)+2*team)%4;
    return [[{x0:-6,x1:6,z0:1,z1:4,yaw:0}],[{x0:-6,x1:-3,z0:-4,z1:4,yaw:Y_RIGHT}],[{x0:-6,x1:6,z0:-4,z1:-1,yaw:Math.PI}],[{x0:3,x1:6,z0:-4,z1:4,yaw:Y_LEFT}]][edge];
  }
  if(S2==='purge')return [u?.edge76||(team===ATK()?{x0:-6,x1:-4.5,z0:-4,z1:4,yaw:Y_RIGHT}:{x0:-3,x1:3,z0:-1,z1:1,yaw:Y_LEFT})];
  if(S2==='strike')return [{x0:team===ATK()?-HW:HW-4.5,x1:team===ATK()?-HW+3:HW,z0:-HD,z1:HD,yaw:team===ATK()?Y_RIGHT:Y_LEFT,div:0}];
  if(S2==='escalation')return [u?.zone71||G.units.find(q=>q.team===team&&q.zone71)?.zone71||{x0:-4,x1:4,z0:-2,z1:2,yaw:home}];
  if(G?.relay67)return G.relay67.zones[Number(team!==ATK())];
  if(S2==='breaker')return lineZone(team,ATK(),u);
  if(S2==="docks"&&G.dockPlanet)return dock.zone(G,team,u);
  if ((S2==="iyanden"||S2 === "assault") && G.apl) {
    const P = G.apl, tm = u?.team ?? team;
    if (tm === ATK()) return [{ x0: -HW + .1, x1: -HW + 1.0, z0: -HD + .1, z1: HD - .1, yaw: Y_RIGHT, div: 0 }];
    const W = { x0: P.x - P.r - P.well + .05, x1: HW - .1, z0: Math.max(-HD + .1, P.z - P.r - P.well), z1: Math.min(HD - .1, P.z + P.r + P.well), yaw: Y_LEFT, div: 0 };
    const Pt = { x0: -HW + 2, x1: HW - 2, z0: -HD + 2, z1: HD - 2, yaw: Y_LEFT, div: 0 };
    return !u ? [W, Pt] : u.alert ? [W] : [Pt];
  }
  if (G?.reinf && team === DEF() && !std) {   // the Bait's reinforcements: the short edge ahead, then up the long edges
    const t = G.reinf.turn, along = Math.min(HW * 2 - .2, Math.max(0, t - 1) * 30 * CM);
    const Zs = [{ x0: HW - 1.2, x1: HW - .1, z0: -HD + .1, z1: HD - .1, yaw: Y_LEFT, div: 0 }];
    if (t > 1) Zs.push({ x0: HW - along, x1: HW - .1, z0: -HD + .1, z1: -HD + 1.1, yaw: Math.PI, div: 0 }, { x0: HW - along, x1: HW - .1, z0: HD - 1.1, z1: HD - .1, yaw: 0, div: 0 });
    return Zs[G.reinf.edge] ? [Zs[G.reinf.edge]] : Zs;
  }
  const mz = !G?.reinf && missionZones(S2,S2==='spaceport'?Number(team===DEF()?G.north65:!G.north65):team,DEF()); if(mz) return mz;
  if (["raid","rear","ambush"].includes(S2)) {
    if (team === DEF()) return [{ x0: -HW + 2, x1: HW - 2, z0: -HD + 2, z1: HD - 2, yaw: home, div: 0 }];
    return [{ x0: -HW + .1, x1: HW - .1, z0: -HD + .1, z1: -HD + .8, yaw: Math.PI, div: 0 }, { x0: -HW + .1, x1: HW - .1, z0: HD - .8, z1: HD - .1, yaw: 0, div: 0 },
      { x0: -HW + .1, x1: -HW + .8, z0: -HD + .1, z1: HD - .1, yaw: Y_RIGHT, div: 0 }, { x0: HW - .8, x1: HW - .1, z0: -HD + .1, z1: HD - .1, yaw: Y_LEFT, div: 0 }];
  }
  if ((S2 === "blockade"||S2==="daemon131") && team === DEF()) {
    // not within 40cm of the runners' edge: the half of the table away from them, cut in three along its length
    const z0 = ATK() === 0 ? -HD + .1 : .05, z1 = ATK() === 0 ? -.05 : HD - .1, cols = [[-HW + .1, -2], [-2, 2], [2, HW - .1]];
    const pick = u ? [G.blockCol?.get(u) ?? 1] : [0, 1, 2];
    return pick.map((c) => ({ x0: cols[c][0], x1: cols[c][1], z0, z1, yaw: wrap(home + Math.PI), div: 0 }));
  }
  if(S2==="parol132"&&team===DEF())return [{x0:-.55,x1:.55,z0:-2,z1:2,yaw:Y_RIGHT,div:0}];
  if (S2 === "bait"||S2==="parol132") {
    if (team === DEF()) return [{ x0: -.6, x1: .6, z0: -.6, z1: .6, yaw: Y_RIGHT, div: 0 }];
    return [{ x0: -HW + .1, x1: -4.2, z0: -HD + .1, z1: HD - .1, yaw: Y_RIGHT, div: 0 }];
  }
  if (G?.setup && !std) {
    const S = SETUPS[G.setup.key], topTeam = G.setup.top, mine = team === topTeam ? S.top : S.bot, flip = topTeam === 0;
    return mine.map((q) => {
      let [x0, z0, x1, z1] = q.r.map((v) => v * 2 / 3 * CM); x0 -= HW; x1 -= HW; z0 -= HD; z1 -= HD; let yaw = q.yaw;
      if (flip) { [x0, x1] = [-x1, -x0]; [z0, z1] = [-z1, -z0]; yaw += Math.PI; }
      return { x0: x0 + .03, x1: x1 - .03, z0: z0 + .03, z1: z1 - .03, yaw: wrap(yaw), div: q.div ?? 0 };
    });
  }
  const [z0, z1] = team ? [-HD + .1, -HD + .1 + ZONE_DEPTH * CM] : [HD - .1 - ZONE_DEPTH * CM, HD - .1];
  return [{ x0: -HW + .1, x1: HW - .1, z0, z1, yaw: team ? Math.PI : 0, div: 0 }];
}
const inZone = (q, x, z, pad = 0) => x > q.x0 - pad && x < q.x1 + pad && z > q.z0 - pad && z < q.z1 + pad;
const NAMES = {
  charybdis: ["The Devourer", "Maw of Hunger", "Leviathan's Heart", "The Great Devouring", "Kraken Mother", "Behemoth Prime"],
  scylla: ["Synapse Node Ash", "Neural Bloom", "Psychic Thrum", "Shadow in the Warp", "Hive Whisper", "Brood Mind"],
  prowler: ["Stalker Strain", "Spore Hound", "Scent of Prey", "Pheromone Trail", "Hunting Gland", "Night Lurker"],
  carnivore: ["Rending Maw", "Bone Breaker", "Carapace Ram", "Flesh Render", "Hull Gnawer", "Iron Eater"],
  guardian: ["Living Wall", "Chitin Bulwark", "Spore Shield", "Brood Warden", "Carapace Ward", "Hive Sentinel"],
  kraken: ["Kraken Alpha", "Kraken Beta", "Kraken Gamma", "Kraken Delta", "Kraken Epsilon", "Kraken Zeta", "Kraken Eta", "Kraken Theta", "Kraken Iota", "Kraken Kappa"],
  vdrone: ["Vanguard Mu", "Vanguard Nu", "Vanguard Xi", "Vanguard Omicron", "Vanguard Pi", "Vanguard Rho", "Vanguard Sigma", "Vanguard Tau", "Vanguard Upsilon", "Vanguard Phi"],
  edrone: ["Drone Ashveil", "Drone Brine", "Drone Cinder", "Drone Dross", "Drone Ember", "Drone Fester", "Drone Gristle", "Drone Husk", "Drone Ichor", "Drone Jaw", "Drone Knot", "Drone Lurch", "Drone Mire", "Drone Node", "Drone Ooze", "Drone Pith", "Drone Quill", "Drone Rasp", "Drone Sinew", "Drone Tallow"],
  voidstalker: ["Thirsting Blade", "Sorrow of Ulthanash", "Dusk Eternal"], supernova: ["Burning Star", "Asuryan's Wrath", "Shattered Sun"],
  eclipse: ["Veiled Moon", "Silent Hunter", "Night's Embrace", "Fading Light"], shadow: ["Shadow of Khaine", "Whisper Blade", "Starless Path", "Cold Mirror"],
  aurora: ["Dawnstrider", "First Light", "Bright Lance", "Morning Song"], solaris: ["Sunspear", "Golden Wake", "Radiant Thorn", "Corona"],
  hellebore: ["Bitter Root", "Winter Bloom", "Black Petal", "Thornwind", "Poison Kiss", "Pale Rose", "Frost Lily", "Night Orchid", "Ash Blossom", "Silver Briar"],
  aconite: ["Wolfsbane", "Monkshood", "Blue Rocket", "Venom Crown", "Leopard's Bane", "Queen of Poisons", "Helmet Flower", "Devil's Helm", "Cold Root", "Mournbell"],
  nightshade: ["Belladonna", "Deadly Berry", "Sleepweaver", "Dark Ivy", "Mandrake", "Dwale", "Banewort", "Sorrowvine", "Ghost Berry", "Murk Bloom"],
  hemlock: ["Water Hemlock", "Socrates' Cup", "Spotted Stem", "Kecksie", "Poison Parsley", "Devil's Bread", "Beaver Poison", "Herb Bennet", "Musquash", "Cowbane"],
  inqcruiser: ["Inexorable", "Judgement of Thor", "Purgatus", "Veritas", "Lex Talionis", "Anathema"], blackship: ["Saint Ishmael's Burden", "Black Sabbat"], gkbarge: ["Purgation", "Titan's Wrath"],
  gkstrike: ["Rites of Sanctity", "Ward of Titan", "Silver Blade", "Malleus Sanctus", "Argent Vow", "Daemonbane"], gknova: ["Aegis", "Nemesis", "Halberd", "Psycanon"], gkgladius: ["Purifier", "Paladin", "Justicar", "Libris"], gkhunter: ["Brother Tyrus", "Banisher", "Hexagrammic", "Grimoire"],
  rtline: ["Aurum Dominus", "Vel'Kaar's Fortune"], rtgrandbay:["The Last Dividend"], rtgrand: ["Golden Throne's Due", "Hand of Profit"], rtgalleon: ["Emperor's Coin", "Velvet Wake", "Margrave's Reach"],
  rtgcarrier: ["Gilded Swarm", "Merchant's Hawks"], rtbrig: ["Sable Venture", "Dowager's Dagger", "Quickening Tide", "Saint Avis"], rtconveyor: ["Universe of Plenty", "Bounteous Hold"],
  rtcarrack: ["Brass Larder", "Lady Ossory", "Spice Ward", "Ironmonger"], rtcarrier: ["Little Hawk", "Kestrel Nest", "Talon Ward"], rtmonitor: ["Watchful Ledger", "Grim Tally", "Bailiff"],
  rtsloop: ["Gull", "Petrel", "Tern", "Skua", "Wren", "Finch"], rtcaravel: ["Pennyweight", "Saffron", "Cinnabar", "Peppercorn", "Clove", "Mace"], rtcutter: ["Thrax", "Vel'thi", "Oorn", "Skarrak", "Pthux", "Nekul"],
  custodian: ["Kor'O'Vash Shi'ur", "Ka'vash Dawn", "Por'sral Bastion"], protector: ["Kor'vattra Fio'nar", "Steady Blade", "Ru'lan's Promise", "Mont'yr Shield", "Far Sight", "T'olku Ember"],
  emissary: ["Swift Accord", "Shas'ar Herald", "Dal'yth Courier", "Kel'shan Voice", "Bright Hand", "Sa'cea Envoy"],
  castellan: ["Ke'lshan", "Vior'la", "Fal'shia", "Bork'an", "Elsy'eir", "D'yanoi", "Tau'n", "Au'taal", "N'dras", "Ksi'm'yen", "Arkunasha", "Mu'gulath"],
  mretribution: ["Omnissiah's Wrath", "Cog of Mars"], mdictator: ["Ferrum Fidelis", "Machina Rex"], mgothic: ["Logic Engine", "Binary Psalm", "Motive Force"],
  mlunar: ["Ordinatus", "Iron Litany", "Noosphere"], mtyrant: ["Lex Mechanicus", "Data Hymn", "Calculus"], mendeavour: ["Probe Seraph", "Cognition"],
  mendurance: ["Auspex Prime", "Electrum"], mdefiant: ["Servitor Mother", "Lathe Hound"],
  repulsive: ["Foebane", "Damnation's Fury", "Malignus Maximus"], inferno: ["Hellfire", "Brimstone", "Ashen Crown"], fanatic: ["Zealot", "Frenzy", "Ruinous Path"],
  schismatic: ["Apostate", "Discord", "Severance"], heretic: ["Traitor's Kiss", "Black Litany", "Profane"], havoc: ["Ravager", "Despair", "Agony", "Cinder", "Blight", "Woe"],
  killkroozer: ["Gorkfist", "Big Choppa", "Dakka Dakka", "Wurldkilla", "Skullsmasha"], terrorship: ["Grimskull's Revenge", "Krumpa", "Bad Moon Risin'"], pk102:["Planet Killer"],levi96:["Scrapworld","The Heap"],rok87:["Da Moon","Da Anvil","Da Toof","Big Pebble"],hammer74:["Hammer"],gorbag:["Gorbag’s Revenge"],slamblasta:["Slamblasta"], kroolboy: ["Kroolboy"],
  savage: ["Zogga", "Snik", "Grot", "Bilge", "Rusty", "Krak", "Gob", "Nobbla", "Spikey", "Dregg"], onslaught: ["Blasta", "Boomer", "Kaboom", "Shoota", "Burna", "Dakka", "Zappa", "Smasha", "Lobba", "Krunch"],
  grunt:["Gobbler","Borda","Gnasher","Klaw","Gork","Ripjaw"], ravager: ["Stabba", "Gutsa", "Rippa", "Slasha", "Hakka", "Kutta", "Bitey", "Gnasha", "Snappa", "Kleava"], brute: ["Bash", "Thump", "Krump", "Bonk", "Wallop", "Smak", "Klonk", "Donk", "Stomp", "Butt"],
  smbarge: ["Eternal Crusader", "Hammer of Dorn", "Fist of Guilliman"], smstrike: ["Valiant Blade", "Sword of Macragge", "Vigilant Warden", "Shield of Faith", "Spear of Truth"],
  vanguard: ["Swift Vengeance", "Unrelenting", "Fury of Fenris"], gladius: ["Praetor", "Bellicose", "Indomitus", "Aquila", "Triumph", "Lion's Roar"],
  hunter: ["Sabre", "Talon", "Stalker", "Rapier", "Javelin", "Arrow"], nova: ["Star of Victory", "Thunderhead", "Bright Flame", "Warden", "Zephyr", "Comet"],
  transport: ["Ark of Thessaly", "Saint Velkan's Hold", "Ferrum Pax", "Iron Psalter", "Vow of Ages", "Penitent Load"],
  abase: ["Air Base Primus", "Air Base Secundus", "Air Base Tertius", "Air Base Quartus"],
  pylon: ["Pylon I","Pylon II","Pylon III","Pylon IV"],
  msilo: ["Missile Silo A", "Missile Silo B", "Missile Silo C", "Missile Silo D", "Missile Silo E", "Missile Silo F", "Missile Silo G", "Missile Silo H"],
  otorp: ["Launcher Hydra", "Launcher Gorgon", "Launcher Wyrm", "Launcher Basilisk"],
  wplat: ["Platform Aegis", "Platform Vigil", "Platform Bastion", "Platform Ward", "Platform Rampart", "Platform Sentinel"],
  lplat: ["Laser Platform Kappa", "Laser Platform Sigma", "Laser Platform Tau", "Laser Platform Omicron", "Laser Platform Rho", "Laser Platform Phi"],
  sysesc: ["Picket I", "Picket II", "Picket III", "Picket IV", "Picket V", "Picket VI"],
  dmon: ["Monitor Gaunt", "Monitor Hesk", "Monitor Ironside", "Monitor Vorne", "Monitor Kell", "Monitor Drax"],
  silo: ["Silo A", "Silo B", "Silo C", "Silo D", "Silo E", "Silo F", "Silo G", "Silo H"],
  endeavour: ["Abdiel", "Tireless", "Watchful", "Bulwark"],
  gothic: ["Cardinal Boras", "Fortitude", "Silent Fury", "Righteous Power"], tyrant: ["Lord Daros", "Ex Cathedra", "Hammer of Light"],
  overlord: ["Emperor's Fist", "Duke Lorenzo", "Imperial Will"], dauntless: ["Defiant", "Purgation", "Saint Jowen", "Vanguard"],
  sword: ["Swift Blade", "Valiant", "Stalwart", "Lance of Light", "Honour", "Zeal"], firestorm: ["Retribution's Fire", "Torch", "Ardent", "Vigour", "Pyre", "Flame of Truth"],
  hades: ["Abomination", "Unholy Pact", "Pestilence"], acheron: ["Soulfire", "Tormentor", "Charnel Lord"], iconoclast: ["Shriek", "Gutter", "Barb", "Rattle", "Thorn", "Hook"],
  lunar: ["Emperor's Wrath", "Saint Drusus", "Righteous Fury", "Dauntless Faith", "Iron Resolve", "Lord Solar"],
  dictator: ["Lord Sabatier", "Emperor's Mercy", "Divine Right"],
  devastation: ["Excessive", "Black Wing", "Contagion"],
  dominator: ["Fidelitas Vindex", "Sword of Orion", "Imperial Wrath", "Hand of Thor"],
  mars: ["Hammer of Terra", "Gothic Dawn", "Fist of Bakka"],
  cobra: ["Vigilant", "Dutiful", "Swift Justice", "Sanctity", "Zealous", "Ardent", "Faithful", "Steadfast", "Valiant", "Pious", "Lance of Light", "Blessed Arrow"],
  emperor:['Divine Light','Star of Dawn'],oberon:['Granite Oath'],apocalypse:['Final Bell'],retribution:['Stern Judgement'],despoiler:['Black Choir'],
  desolator: ["Unholy Covenant", "Despoiler's Due"],
  murder: ["Bloodied Hand", "Hate Unending", "Red Ruin", "Murderous Intent"],
  carnage: ["Plague of Iron", "Torment", "Butcher's Hymn"],
  slaughter: ["Carrion Psalm", "Ravenous", "Gnawing Dark"],
  idolator: ["Gorefang", "Hellmaw", "Bile Fang", "Witch Eye"],
  cairn: ["Sepulchre of Eternity", "The Undying Tomb", "Silent Throne"], reaper:["Sickle of Twilight","The Unseen Sun"],scythe: ["Harvester of Stars", "Reaper of Sautekh", "Eclipse Unending", "Cold Dawn", "Gleaming Ankh", "Thousand Graves"],
  shroud: ["Veil of Night", "Whisper Blade", "Shadow of Nihil", "Pale Shroud"],
  jackal: ["Szarekh's Fang", "Emerald Lash", "Grave Hound", "Lantern of Bone", "Cold Spark", "Glimmer", "Hunting Wraith", "Tomb Jackal", "Ankh-Ra", "Hollow Star", "Mute Echo", "Deathless"],
  dirge: ["Dirge of Ash", "Lament", "Requiem", "Threnody", "Elegy", "Keening", "Coronach", "Knell", "Mourning Star", "Last Psalm", "Silent Hymn", "Vigil"],
  blackstone: ["Talisman of Vaul", "The Silent Stone"],
  infidel: ["Viper's Kiss", "Black Oath", "Soul Thief", "Witchfire", "Ash Tongue"],
};
const CMDS = [{ title: "Vice Admiral", ld: 8, pts: 50, rerolls: 1 }, { title: "Chaos Lord", ld: 8, pts: 50, rerolls: 1 }];
const SIDES = ["IMPERIAL NAVY", "CHAOS"];
const isBB = (cls) => !!CLASSES[cls].large && !CLASSES[cls].fortress;
const isFort = (cls) => !!CLASSES[cls].fortress;
const isEsc = (cls) => !!CLASSES[cls].escort;
const short = (cls) => ({fiend5:'Fiend',bleak5:'Bleaksoul',burn5:'Burning',gaze5:'Baleful',hook5:'Corsair',fang5:'Torp',spike5:'Battery',duct5:'Ducts'}[cls])||CLASSES[cls].title.replace(/^(Mechanicus |Space Marine |Necron )/,"").split("-")[0];
// XR Imperial, Mechanicus, Traders and Orks. Per-hull pricing and per-hull rolls.
const tech63={mretribution:30,mdictator:20,mgothic:20,mlunar:20,mtyrant:20,mendeavour:10,mendurance:10,mdefiant:10};
const cache63=['sb','barrage','guided','seeking','melta','vortex'];
function stores63(B,u){
 if(G.scen==='clash'||!u.ships.length||u.ships.some(isEsc))return [];
 const l=listOf(B),every=f=>u.ships.every(f);
 if(l.fac==='orks'&&every(c=>['gorbag','hammer74'].includes(c)))return ['loot'];
 if(l.fac==='orks')return every(c=>['killkroozer','terrorship','basha'].includes(c))?['tube','loot',...(every(c=>c==='killkroozer')?['double','doubleLoot']:[])]:[];
 if(l.fac==='mechanicus')return every(c=>tech63[c])?['refit']:[];
 if(B.list==='expedition')return every(c=>man(c)&&(u.up?.includes('rtfish')||trade(c,[],u.yard).fish))?['refit']:[];
 if(!['imperial','chaos'].includes(l.fac??(l.side?'chaos':'imperial')))return [];
 return every(c=>CLASSES[c]?.weapons.some(w=>w.torp)||u.up?.includes('dauntFish'))?['sb','barrage','guided','rare']:[];
}
const tube63=k=>['tube','loot','double','doubleLoot'].includes(k);
const torpCost = u=>!u.tk?0:u.ships.reduce((a,c)=>a+(tube63(u.tk)?(['basha','gorbag','hammer74'].includes(c)?0:10)+(['loot','doubleLoot'].includes(u.tk)?u.up?.includes('skull73')?10:20:0):u.tk==='refit'?tech63[c]||20:u.tk==='rare'?50:5*(CLASSES[c].weapons.find(w=>w.torp)?.torp??6)),0);
function install63(s,k,roll=d6){
 if(tube63(k)&&!['gorbag','hammer74'].includes(s.cls)){
  const twin=k==='double'||k==='doubleLoot',extra=s.cls==='basha'?1:2;
  s.weapons=s.weapons.filter(w=>!(w.fpNear&&(twin||w.arc==='front')));
  s.weapons.push({name:'Prow torpedo launcha',torp:(twin?12:6)+extra,arc:'front',speed:30,loaded:true,random63:twin?2:1,extra63:extra});
 }
 if(k==='rare')s.torpBuy=cache63[3+Math.floor((roll()-1)/2)];
 else if(['refit','loot','doubleLoot'].includes(k))s.torpBuy=cache63[roll()-1];
 else s.torpBuy=tube63(k)?null:k;
 if(s.torpBuy&&['refit','rare','loot','doubleLoot'].includes(k))say(s.name+' · special torpedoes',s.torpBuy==='sb'?'Short burn':s.torpBuy.toUpperCase());
}
function salvo63(s,roll=d6){const w=torpReady(s);if(!w.random63)return torpStr([s]);const draw=()=>roll()+(w.random63===2?roll():0)+w.extra63;let v=draw();if(hasUp(s,'moon73')&&s.moon73!==G.turn&&v<w.extra63+3.5*w.random63){s.moon73=G.turn;v=Math.max(v,draw())}return halve(impaired(s,Math.max(0,v)),(s.braced?1:0)+Number(s.weak66!=null&&s.weak66===G.turn))}
// ---- refits, crew skills and Marks of Chaos (BFG:XR appendix 2 and 07_chaos.md), bought per capital ship. A capital
// squadron's ships all carry its unit's picks and each pays. Limits (my pick): one engine, one ship and one weapon refit,
// one crew skill, one Mark. t: imp = the Imperial table (Imperial, Chaos, Mechanicus, Rogue Traders, Inquisition, Marines),
// xen = the Xenos table (Eldar, Orks, Tau), all = both, chaos = Marks. Necrons and Tyranids take none (XR).
const UPS = {
 tractor93:{cat:"ship",t:"all",pts:0,name:"Tractor Fields",tip:"60mm base · easier to contact both ways"},
 ...{
 "nav": {
  "cat": "engine",
  "t": "all",
  "pts": 5,
  "name": "Navigational Shields",
  "tip": "No blast or cloud slowdown"
 },
 "jets": {
  "cat": "engine",
  "t": "imp",
  "pts": 20,
  "name": "Evasive Jets",
  "tip": "Ld pivot before enemy shooting, skip next orders"
 },
 "silent": {
  "cat": "engine",
  "t": "xen",
  "pts": 5,
  "name": "Silent Running",
  "tip": "+2 disengage, 10cm forward on failure"
 },
 "anchor": {
  "cat": "engine",
  "t": "xen",
  "pts": 20,
  "name": "Gravity Anchor",
  "tip": "Extra pivot outside gravity wells"
 },
 "jink": {
  "cat": "engine",
  "t": "xen",
  "pts": 20,
  "name": "Jink Engines",
  "tip": "Ld for 6+ direct fire save unless braced"
 },
 "caps": {
  "cat": "ship",
  "t": "imp",
  "pts": 20,
  "name": "Overloaded Shield Capacitors",
  "tip": "Each active shield cancels a hit on 6"
 },
 "jam": {
  "cat": "ship",
  "t": "xen",
  "pts": 5,
  "name": "Signal Jamming Array",
  "tip": "Unit hidden from enemy order checks"
 },
 "field": {
  "cat": "ship",
  "t": "xen",
  "pts": 10,
  "name": "Magneto-Gravitic Deflector Field",
  "tip": "Pass asteroid tests, no blast damage"
 },
 "refract": {
  "cat": "ship",
  "t": "xen",
  "pts": 20,
  "name": "Refraction Shield",
  "tip": "Enemy direct fire range +10cm required"
 },
 "restore": {
  "cat": "ship",
  "t": "xen",
  "pts": 20,
  "name": "Extraordinary Repair Systems",
  "tip": "Repair hull on 6 if no criticals"
 },
 "rail": {
  "cat": "weapon",
  "t": "xen",
  "pts": 10,
  "name": "Rail-Accelerated Torpedoes",
  "tip": "+10cm on launch"
 },
 "track": {
  "cat": "weapon",
  "t": "all",
  "pts": 20,
  "name": "Motion-Tracking Targeters",
  "tip": "75% gunnery on manoeuvre orders"
 },
 "pilots": {
  "cat": "crew",
  "t": "imp",
  "pts": 10,
  "name": "Excellent Pilots",
  "tip": "Fighter resilience and bomber reroll"
 },
 "ace": {
  "cat": "crew",
  "t": "xen",
  "pts": 10,
  "name": "Superior Pilots",
  "tip": "Improved resilience"
 },
 "analyst": {
  "cat": "crew",
  "t": "xen",
  "pts": 10,
  "name": "Strategic Analyst",
  "tip": "May order after fleet failure"
 },
 "energy": {
  "cat": "gift",
  "t": "mech",
  "pts": 0,
  "name": "Emergency Energy Reserves",
  "tip": "75% crippled systems, minimum 15cm"
 },
 "aegis": {
  "cat": "gift",
  "t": "mech",
  "pts": 5,
  "name": "Fleet Defence Turrets",
  "tip": "\u22122 turrets, mass within 15cm"
 },
 "motor": {
  "cat": "gift",
  "t": "mech",
  "pts": 5,
  "name": "Advanced Engines",
  "tip": "Power relays and reactors"
 },
 "screen": {
  "cat": "gift",
  "t": "mech",
  "pts": 10,
  "name": "Advanced Shields",
  "tip": "Capacitors and right shift while shielded"
 },
 "arsenal": {
  "cat": "gift",
  "t": "mech",
  "pts": 10,
  "name": "Advanced Weapons",
  "tip": "Matrix and +1 dorsal lance"
 },
 "vault": {
  "cat": "gift",
  "t": "mech",
  "pts": 0,
  "name": "Vault of Technology",
  "tip": "D6 gift at muster, choose on 6"
 }
},
  tiger6:{cat:'bay',t:'xen',pts:30,name:'Tiger Sharks',tip:'replace Mantas · S2 each'},
  tiger1:{cat:'bay',t:'xen',pts:5,name:'Tiger Sharks',tip:'replace Mantas · S2 each'},
  tbay:{cat:'bay',t:'imp',pts:40,name:'Torpedo bombers',tip:'20cm · release S2 each next phase'},
  arrest: { cat: "engine", t: "imp", pts: 5, name: "Arrester Engines", tip: "+1 Ld for All Ahead Full / Burn Retros" },
  aux: { cat: "engine", t: "all", pts: 10, name: "Auxiliary Power Relays", tip: "+5cm speed" },
  secr: { cat: "engine", t: "all", pts: 10, name: "Secondary Reactors", tip: "+2D6cm on All Ahead Full" },
  manv: { cat: "engine", t: "imp", pts: 20, name: "Manoeuvring Thrusters", tip: "5cm less straight before turning" },
  logic: { cat: "ship", t: "all", pts: 5, name: "Improved Logic Engines", tip: "no -1 Ld for blast markers" },
  sensor: { cat: "ship", t: "imp", pts: 5, name: "Improved Sensor Array", tip: "+2 Ld (not +1) for enemy contacts" },
  dmgc: { cat: "ship", t: "imp", pts: 10, name: "Superior Damage Control", tip: "+1 damage-control die" },
  reinf: { cat: "ship", t: "all", pts: 10, name: "Reinforced Hull", tip: "+25% hits, -5cm speed" },
  shield: { cat: "ship", t: "imp", pts: 20, name: "Additional Shield Generator", tip: "+1 shield" },
  turret: { cat: "weapon", t: "all", pts: 5, name: "Extra Turrets", tip: "+1 turret" },
  autol: { cat: "weapon", t: "all", pts: 5, name: "Auto-loaders", tip: "+1 Ld for Reload Ordnance" },
  sfc: { cat: "weapon", t: "imp", pts: 10, name: "Superior Fire Control", tip: "+1 Ld for Lock On" },
  turbo: { cat: "weapon", t: "imp", pts: 10, name: "Turbo Weapons", tip: "no long-range right shift" },
  pierce: { cat: "weapon", t: "xen", pts: 10, name: "Piercing Ammunition", tip: "no right shift through blast markers" },
  matrix: { cat: "weapon", t: "imp", pts: 20, name: "Targeting Matrix", tip: "an extra left shift" },
  xlance: { cat: "weapon", t: "xen", pts: 20, name: "Xenos Weapon Emplacement", tip: "dorsal lance 60cm FP1" },
  gunn: { cat: "crew", t: "all", pts: 10, name: "Expert Gunnery", tip: "Lock On: 3D6, drop the highest" },
  eng: { cat: "crew", t: "imp", pts: 10, name: "Skilled Engineers", tip: "AAF / Retros: 3D6, drop the highest" },
  trim: { cat: "crew", t: "imp", pts: 10, name: "Adept Trimsmen", tip: "New Heading: 3D6, drop the highest" },
  host: { cat: "crew", t: "xen", pts: 10, name: "Warrior Host", tip: "re-rolls its boarding result" },
  disc: { cat: "crew", t: "all", pts: 15, name: "Disciplined Crew", tip: "once: re-roll a failed Ld test or command check" },
  elite: { cat: "crew", t: "all", pts: 25, name: "Elite Command Crew", tip: "once: pass an Ld test or command check before rolling" },
  undiv: { cat: "mark", t: "chaos", pts: 25, name: "Mark of Chaos Undivided", tip: "Lord's ship: once, the fleet uses its Ld" },
  khorne: { cat: "mark", t: "chaos", pts: 15, name: "Mark of Khorne", tip: "doubles its troop rating" },
  nurgle: { cat: "mark", t: "chaos", pts: 15, name: "Mark of Nurgle", tip: "+1 hit" },
  slaanesh: { cat: "mark", t: "chaos", pts: 15, name: "Mark of Slaanesh", tip: "enemies within 15cm -1 Ld" },
  tzeentch: { cat: "mark", t: "chaos", pts: 15, name: "Mark of Tzeentch", tip: "re-rolls criticals it suffers" },
};
const navy=['gothic','armageddon','bastion','bakka'];
const resKind=c=>isEsc(c)?'escort':isBB(c)?'battleship':'cruiser';
// XR 05 p127. Recommissioned hulls stay native; supporting ships carry
// their actual fleet list and never silently become Rogue Traders.
const partners66=['gothic','armageddon','bastion','bakka','explorator','crusade','incursion','renegades','crusade13','corsair','craftworld','kororvesh','merchantfleet','banisher','banishergk'];
const support66=B=>B.support66||'gothic';
function supportWhy66(B){
 const key=support66(B),pool=reservePool(B),native=LISTS.expedition.ships;
 if(!partners66.includes(key))return 'Invalid supporting fleet';
 let allied=0,home=0,heavy=0,light=0,exp=0,recom=0;
 for(const u of B.units){
  if(u.support66){
   if(u.support66!==key||u.ships.some(c=>!pool.includes(c)||isEsc(c)!==!!u.escort66))return 'Use one supporting list · remove mismatched ships';
   if(u.tk||u.yard||u.up?.length)return 'Supporting fleet · standard fits only';
   if(!u.escort66)for(const c of u.ships){allied++;if(['bb','gc'].includes(kindOf(c)))heavy++;else light++}
   if(B.cmd&&B.units[B.adm?.u]===u)return 'Allies cannot carry the Lord Captain';
  }else for(const c of u.ships){if(!native.includes(c))return 'Use Sector → Reserves for allies';
   if(!isEsc(c))home++;if(kindOf(c)==='rtx'||c==='dauntless'||c==='endeavour')exp++;
   if(['lunar','tyrant','murder','carnage'].includes(c))recom++;
   if(key==='crusade'&&c==='rtcutter')return 'Marine support bars xenos cutters';
   if(kindOf(c)==='rtf')heavy++;
  }
 }
 if(allied*3>home)return 'Three native capitals per supporting capital';
 if(light+recom>exp)return 'Allied cruisers share the recommissioned limit';
 if(heavy>1||heavy&&buildPts(B)<1000)return 'One flagship or allied grand cruiser / battleship at 1000+';
 return ''
}
const marine127=c=>['nova','gladius','hunter'].includes(c);
function reservePool(B){if(B.list==='expedition')return partners66.includes(support66(B))?LISTS[support66(B)].ships.filter(c=>!(support66(B)==='armageddon'&&marine127(c))&&!LISTS.expedition.ships.includes(c)&&!['orca4','warden5'].includes(c)&&!isFort(c)):[];const ork=B.list==='greentide',src=ork?[...navy,'renegades','incursion','kororvesh','merchantfleet']:navy.includes(B.list)?navy:[];
 return [...new Set(src.flatMap(k=>LISTS[k].ships.filter(ship=>k!=='armageddon'||!marine127(ship))))].filter(c=>!listOf(B).ships.includes(c)&&(!ork||kindOf(c)==='cr'&&c!=='emissary'))}
function checkReserve(B){if(B.list==='expedition')return supportWhy66(B);const pool=reservePool(B),all=B.units.flatMap(u=>u.ships);if(B.list==='greentide'){const foreign=all.filter(c=>!LISTS.greentide.ships.includes(c)&&!isFort(c));if(foreign.some(c=>!pool.includes(c)))return 'Loot only regular Navy, Chaos or Tau cruisers';return foreign.length*3>all.filter(c=>LISTS.greentide.ships.includes(c)&&['cr','lc'].includes(kindOf(c))).length?'Three native kroozers per looted cruiser':''}for(const k of ['cruiser','escort','battleship']){const group=all.filter(c=>resKind(c)===k),n=group.filter(c=>pool.includes(c)).length,r=B.list==='bakka'?4:3;if(n*r>group.length-n)return r+' native '+k+'s per reserve'}return ''}
function loot(s){s.looted=true;s.faction='orks';s.defl=false;s.name='Looted '+s.name;for(const w of s.weapons){if(w.lance)w.name='Zzapp gunz';if(w.bays)w.name='Fighta-bommerz · '+w.name;if(w.nova){delete w.nova;delete w.min;Object.assign(w,{fp:6,range:30,bomb:true,name:'Killkannon'})}}}
const heavy78='basha killkroozer terrorship hammer74 kroolboy gorbag slamblasta dethdeala';
const mob78={krush78:['brute','prow',10,'Hull Krusha'],ram78:['basha','weapon',5,'Hull Krusha'],fast78:['basha','engine',20,'Soopa boostas'],rush78:['killkroozer terrorship hammer74','engine',25,'Soopa boostas'],boost78:['grunt brute ravager onslaught zzons','engine',5,'Soopa boostas'],flak78:['grunt brute ravager onslaught zzons savage','ship',5,'Extra turret'],grab78:['grunt '+heavy78,'pair2',10,'Grabbin’ klaws'],beam78:['grunt '+heavy78,'pair3',5,'Magno-tracktor beam']};
const variants={ab85:['emperor oberon','bay',5,'Assault boats'],tb85:['despoiler emperor oberon','bay',80,'Torpedo bombers'],prow85:['despoiler','prow',10,'S9 torpedoes · lose two bays'],spire85:['despoiler','dorsal',10,'45cm dorsal lances S4'],array83:['cobra','prow',0,'Sensors · +2 vs orders, no battery'],lance83:['murder','sides',0,'FP4 + two lances per flank'],plasma83:['mdictator mlunar mendeavour mendurance mdefiant','sides',10,'Plasma batteries · 45cm'],dorsal83:['mendeavour mendurance mdefiant','prow',0,'Dorsal lance instead of tubes'],...mob78,gorTB73:['gorbag','bay',70,'Torpedo bombers'],orkTB73:['kroolboy dethdeala slamblasta hammer74','bay',30,'Torpedo bombers'],terrorTB73:['terrorship','bay',40,'Torpedo bombers'],zzP70:['killkroozer terrorship','prow',5,'Zzapp gunz · D3+1'],zzS70:['killkroozer','sides',20,'Zzapp sides · needs single tubes'],...systems62,ret45:['inqcruiser','retinue',15,'Inquisitorial retinue'],tigerHero:['hero4','bay',10,'Tiger Sharks'],cwL:['dragon4 wraith4','prow',0,'Pulsar lance'],cwB:['dragon4 wraith4','bay',0,'Keel launch bays'],borKan:['explorer4','prow',0,'Bor’kan · 4 bays + S8'],heroRails:['hero4','sides',0,'Twin FP3 railguns'],coven7:['fiend5 bleak5 gaze5 burn5','crew',25,'Haemonculi Coven'],witch5:['gaze5 bleak5 fiend5 burn5','crew',15,'Wych Cult'],incubi5:['fiend5 bleak5 gaze5 burn5','crew',20,'Incubi'],dracon5:['bleak5 gaze5 burn5 fiend5','gift',25,'Dracon'],carrier5:['charybdis','prow',55,'S8 glands · ducts · carapace'],mine5:['emissary','prow',20,'Ion · mines · deflector'],spore5:['scylla','prow',40,'Gestating · phage glands'],guard5:['guardian','prow',0,'Acid · glands'],guardT5:['guardian','prow',5,'Ducts · glands'],claws5:['carnivore','prow',-5,'Massive claws'],vents4:['prowler','engine',10,'Extra discharge vents · last ship'],tesla67:['cairn scythe reaper shroud','boss',15,'Tesla pylons · +50%, equal arcs'],nightField:['cairn scythe reaper shroud','gift',25,'Nightmare field'],bloodNano:['cairn scythe reaper shroud','weapon',10,'Bloodswarm nanoscarabs'],khopesh:['shroud','prow',0,'Khopesh'],cartouche:['shroud','sides',0,'Cartouche'],warShell:['shroud','thorax',0,'War · +2 hull, +1 turret, no veil'],secondShield:['smstrike','prow',15,'Secondary shield'],wingDeck:['smstrike','sides',20,'Broadside launch decks'],kff:['basha terrorship killkroozer','hide62',15,'Kustom force field'],kffBig:['dethdeala kroolboy gorbag slamblasta hammer74','hide62',20,'Kustom force field'],novaSwap:['lunar tyrant mlunar mtyrant','prow',20,'Nova cannon'],dauntFish:['dauntless','prow',0,'Prow torpedoes S6'],longT:['tyrant mtyrant','sides',10,'45cm broadside'],longD:['dominator','sides',-5,'45cm · FP6'],aimKit:['mars overlord','sides',15,'Targeting matrix'],moreAA:['mars overlord','prow',10,'Third turret'],fang:['charybdis','prow',-10,'Bio-plasma S4'],spine:['charybdis','thorax',0,'Bio-plasma S4'],acid:['charybdis','thorax',10,'Pyro-acid FP8'],acidS:['scylla','thorax',0,'Pyro-acid FP4'],glands:['charybdis scylla','sides',0,'Launch glands S2'],discharge:['charybdis scylla','sides',0,'Plasma S2 each'],rtfish:['rtbrig','prow',0,'S6 torps · −1 Fortune'],rtguns:['rtbrig','sides',0,'30cm FP6'],rtbay:['rtbrig','sides',10,'Launch bays S2']};
for(const [k,[types,cat,pts,name]] of Object.entries(variants))UPS[k]={types:types.split(' '),cat,pts,name,tip:'Profile swap · '+name};
Object.assign(UPS,options46,choices57,morph62);
const clans73={moon73:'Bad Moons · higher roll',skull73:'Deathskulls · ±1 raids and hits',axe73:'Blood Axes · +2 Ld retries',goff73:'Goffs · ram and board',sun73:'Evil Sunz · +2D6 burn',snake73:'Snakebites · +1 assault'};
for(const [k,name] of Object.entries(clans73))UPS[k]={cat:'clan',name,pts:0,tip:name};
function clanPrice73(B,j,k){return clans73[k]&&k!=='snake73'&&B.cmd&&B.adm?.u===j?cmdOf(B).pts/2:0}
UPS.karrier72={cat:'bay',name:'Assault Karrier · +1 boat',pts:0,tip:'Only assault boats. No minelayer conversion.'};
UPS.cryp70={name:'Cryptek · +1 Ld',cat:'cryp',pts:30,tip:'One ship or squadron. Two per Dynasty.'};
UPS.crypRoll70={name:'Cryptek · +1 Ld + re-roll',cat:'cryp',pts:45,tip:'One private re-roll for this ship or squadron.'};
const cryp70=k=>k==='cryp70'||k==='crypRoll70';
UPS.ghost53={types:['dragon4','wraith4'],name:'Ghostship · keel batteries',cat:'bay',pts:0,tip:'No boarding or teleport. Failed order: move only next turn.'};
UPS.aspect53={types:['dragon4','wraith4'],name:'Aspect Warriors',cat:'crew',pts:20,tip:'+1 boarding and hit-and-run. Living crews only.'};
function price46(u,k){if(mob78[k])return UPS[k].pts*u.ships.length;if(cryp70(k))return UPS[k].pts;if(k==='sharks62'&&u.up?.includes('borKan'))return 20*u.ships.length;if(morph62[k])return fee62(u.ships,k);if(k==='mineSwap'&&u.yard&&man(u.ships[0]))return trade(u.ships[0],u.up,u.yard).bays*5*u.ships.length;return options46[k]?u.ships.reduce((a,c)=>a+fee46(c,u.up||[],k),0):(UPS[k]?.pts??0)*(k==='vents4'?1:u.ships.filter(c=>!isEsc(c)).length)}
UPS.coven7.tip='+1 HP · boarding and Impaler criticals cause fire';
function fitProfile(s){
 if(hasUp(s,'spire85'))for(const w of s.weapons)if(w.lance){w.lance=4;w.range=45}
 if(hasUp(s,'prow85')){for(const w of s.weapons)if(w.bays){w.bays=6;w.name='Launch bays S6'}s.weapons.push({name:'Prow torpedoes',arc:'front',torp:9,speed:30,loaded:true})}
 if(hasUp(s,'array83'))s.weapons=s.weapons.filter(w=>!w.fp);
 if(hasUp(s,'lance83'))s.weapons=s.weapons.flatMap(w=>w.fp?[{...w,fp:4},{arc:w.arc,name:(w.arc==='left'?'Port':'Starboard')+' lances',range:45,lance:2}]:[w]);
 if(hasUp(s,'plasma83'))s.weapons=s.weapons.map(w=>w.fp&&w.range===30?{...w,range:45}:w);
 if(hasUp(s,'dorsal83'))s.weapons=s.weapons.map(w=>w.torp?{name:'Dorsal lance',mount:'dorsal',arcs:['left','front','right'],range:30,lance:1}:w);
 if(s.faction==='tau')outfit62(s);if(hasUp(s,'ret45'))s.retinue=true;if(hasUp(s,'dracon5'))s.ld=Math.min(10,s.ld+1);
 const ducts=n=>({name:'Excretion ducts',torp:n,arc:'front',loaded:true,speed:20,mount:'prow'}),glands=n=>({name:'Launch glands',bays:n,mount:'bays',arc:'front',loaded:true});
 if(hasUp(s,'cwL'))s.weapons[0]={name:'Prow pulsar lance',arc:'front',mount:'prow',range:30,lance:s.cls==='dragon4'?3:2,pulsar:true};
 if(hasUp(s,'ghost53')){
   s.ghost53=true;s.title=s.cls==='dragon4'?'Ghost Dragon':'Ghost Wraith';
   s.weapons[1]={name:'Keel batteries',mount:'keel',arc:'front',range:30,fp:s.cls==='dragon4'?8:4};s.boardTorp=false;
 }
 if(hasUp(s,'cwB'))s.weapons[1]={...bay4(s.cls==='dragon4'?4:2),name:'Keel launch bays',arc:'front'};
 if(hasUp(s,'borKan'))s.weapons=[rail4(6),bay4(4),{...CLASSES.hero4.weapons.find(w=>w.torp),torp:8}];
 if(hasUp(s,'heroRails'))s.weapons=s.weapons.map(w=>w.lance?{...w,lance:0,fp:3,range:45,name:'Railguns'}:w);
 if(hasUp(s,'carrier5')){s.hp+=2;s.maxHp+=2;s.weapons=[ducts(8),glands(8)];s.tendrils5=2}
 if(hasUp(s,'mine5')){s.armorFront=6;s.defl=true;s.weapons.shift();for(const a of ['left','right'])s.weapons.push({name:'Ion cannon',arcs:[a,'front'],mount:a==='left'?'port':'starboard',range:30,lance:1});s.mine5=2}
 if(hasUp(s,'spore5')){s.weapons=CLASSES.prowler.weapons.map(w=>({...w}));s.weapons.push(glands(4));s.mine5=4;s.tendrils5=1}
 if(hasUp(s,'guard5')||hasUp(s,'guardT5')){s.weapons=[hasUp(s,'guard5')?s.weapons[0]:{...ducts(4),name:'Thorax excretion ducts',mount:'thorax'},glands(2)];s.tendrils5=1}
 if(hasUp(s,'claws5')){s.weapons.shift();s.claws5=4}
 const has=k=>hasUp(s,k);if(has('moreAA'))s.turrets=3;
 if(has('glands')||has('rtbay')){s.weapons=s.weapons.filter(w=>!['left','right'].includes(w.arc));s.weapons.push({name:has('glands')?'Launch glands':'Launch bays',bays:2,loaded:true,mount:'bays',arc:'left'})}
 if(has('secondShield'))s.shields++;if(has('wingDeck'))s.weapons=s.weapons.filter(w=>!w.fp||w.bomb).map(w=>w.bays?{...w,bays:4,name:'Launch decks'}:w);
 s.weapons=s.weapons.map(w=>{const side=['left','right'].includes(w.arc);if(has('novaSwap')&&w.torp)return {name:'Nova cannon',arc:'front',nova:true,min:30,range:150};if((has('rtfish')||has('dauntFish'))&&w.arc==='front')return {name:'Prow torpedoes',arc:'front',torp:6,speed:30,loaded:true};if(side&&has('discharge'))return {name:'Bio-plasma',mount:w.mount,arc:w.arc,lance:2,warp:true,bio:true,range:15};if((has('fang')&&w.mount==='prow')||(has('spine')&&w.bays&&/thorax/i.test(w.name)))return {name:'Bio-plasma',arc:'front',mount:w.bays?'dorsal':'prow',range:30,lance:4,bio:true,warp:true};if(has('acid')&&w.bays&&/thorax/i.test(w.name))return {name:'Thorax pyro-acid',mount:'dorsal',arc:'front',fp:8,range:45};if(has('acidS')&&w.mount==='dorsal')return {name:'Thorax pyro-acid',mount:'dorsal',arcs:['left','front','right'],fp:4,range:30};if(side&&w.fp){if(has('longT')){w.range=45;w.name=w.name.replace('30cm','45cm')}if(has('longD')||has('rtguns')){w.fp=6;w.range=has('longD')?45:30;w.name='Macrobatteries'}}return w})}

const kustom={kt:['Extra Turrets',20,'+2 turrets · max 6'],kp:['Extra Power Field',20,'+1 shield'],km:['Mad Meks',20,'Repair criticals on 4+'],kboss:['Mega Armoured Parties',15,'Boarding +2 · raids +1 · enemy raids −1'],kg:['Grot Riggers',15,'Reload +1 Ld'],kd:['More Dakka!',10,'Reroll random gun power once per turn'],ks:['Soopa Tellyporta',10,'Teleport up to 30cm']};
for(const [k,[name,pts,tip]] of Object.entries(kustom))UPS[k]={name,pts,tip,t:'boss',cat:'boss'};
UPS.trial={name:'Experimental Ship',pts:0,tip:'Quest 6 · random improvement and drawback · survive uncrippled',cat:'quest',t:'mech'};
const trialA=['','Range +15','Shield +1','Turret rerolls','90° turns','Ld relay 15cm','Lances pierce on 6'],trialB=['','Half guns','Start −2 HP','Turrets −2','Pivot +5','Speed −5','Lances need 6'];
function prototypeRoll(s,a=d6(),b=d6()){
 const l=s.weapons.some(w=>w.lance&&['dorsal','prow'].includes(mountOf(w)));
 if(!l){if(a===6)a=1+Math.floor(Math.random()*5);if(b===6)b=1+Math.floor(Math.random()*5)}
 s.boon=a;s.flaw=b;s.trial=trialA[a]+' / '+trialB[b];
 if(a===1)for(const w of s.weapons)if(w.lance||w.fp)w.range+=15;
 if(a===2)s.shields++;if(a===4)s.turn=90;
 if(b===2)s.hp-=2;if(b===3)s.turrets=Math.max(0,s.turrets-2);if(b===4)s.pivot+=5;if(b===5)s.speed-=5;
}
let records={},readyLog=false,readFailure=false;
const logKey='heretek-service-v1';
async function loadLog(){try{const data=await storage.read(logKey);if(data){const next=JSON.parse(new TextDecoder().decode(data));if(!next||typeof next!=='object'||Array.isArray(next))throw Error('Invalid campaign');records=next}readyLog=true}catch{readFailure=true;readyLog=true}}
loadLog();
function bind27(B){
 const used=new Set(B.units.filter(u=>u.sq27).map(u=>u.sq27));for(const u of B.units){if(u.extra25)continue;u.ids27=(u.ids27||[]).slice(0,u.ships.length);for(let i=0;i<u.ships.length;i++){const id=u.ids27[i];if(!i&&u.sq27===id&&id)continue;if(!id?.startsWith(u.ships[i]+':')||used.has(id))u.ids27[i]=null;else used.add(id)}}
 for(const u of B.units)if(!u.extra25)u.ships.forEach((c,i)=>{if(u.ids27[i])return;let n=1;while(used.has(c+':'+n))n++;used.add(u.ids27[i]=c+':'+n)})
}
function fleetLoss27(r,sq){const lost=sq.filter(q=>q.dead||q.hp<=0);if(lost.length===sq.length){r.loss27=[];return}r.loss27??=[];for(const q of lost)r.loss27.push({c:q.cls,h:q.maxHp});r.damage=r.loss27.reduce((a,v)=>a+v.h,0)}
function trim27(B,j){const u=B.units[j];let ix=u.ships.length-1;
 if(B.service&&!B.team&&isEsc(u.ships[0])){const id=registerShip(B,j,0);u.sq27=id;const r=records[B.list]?.hulls?.[id];if(r?.loss27?.length){const available=ready27(r);for(const [i,c] of u.ships.entries()){const k=available.indexOf(c);if(k<0){ix=i;break}available.splice(k,1)}}}
 u.ids27?.splice(ix,1);u.ships.splice(ix,1)}
function registerShip(B,j,i){if(B.service&&!B.team&&!i&&B.units[j].sq27)return B.units[j].sq27;if(B.service&&!B.team&&!B.units[j].extra25){bind27(B);return B.units[j].ids27[i]}if(B.units[j].extra25)return 'reinforcement:'+B.units[j].extra25+':'+i;const c=B.units[j].ships[i];return c+':'+B.units.slice(0,j+1).reduce((n,u,h)=>u.extra25?n:n+u.ships.slice(0,h===j?i+1:undefined).filter(x=>x===c).length,0)}
const yards23=['Forge','Agri','Mining','Hive','Penal','Civilised','Forge'];
const grade61=(R,i)=>R?.grades61?.[i]||yards23[i];
function mech131(){return LISTS[G.service]?.fac==='mechanicus'}
function docks23(R,roll=d6){const tier=[6,11,21,31,51].filter(n=>R.renown>=n).length;
 return (mech131()?Math.ceil(R.renown/10):0)+(R.own||[0]).reduce((a,i)=>a+(grade61(R,i)==='Uninhabited'?1:grade61(R,i)==='Agri'?[1,1,1,2,2,3][tier]:grade61(R,i)==='Mining'?[2,2,2,2,3,4][tier]:i===4?tier?Math.max(1,roll()+tier-5):1:i===5?tier+1:[3,3,4,5,6,12][tier]),0)}
function withdraw24(r,turn){if(!r.damage||r.back24||r.grants55?.includes(30))return false;r.back24=turn+1;return true}
function return24(R){for(const r of Object.values(R.hulls))if(r.back24&&r.back24<=R.turn){delete r.back24;r.damage=0;r.loss27=[];r.returned67=true;r.note='Returned from dock'}}
// Preserve the captain's starred priority. A depleted brood can't sail without
// its mandatory escort drones. Spend actual repairs on those casualties first.
function queue66(R){
 const b=R.origin31||R.roster27;
 if(!['gestating','hivefleet'].includes(b?.list))return;
 const rows=Object.values(R.hulls).filter(r=>r.types26&&!r.back24),need=b.units.reduce((a,u)=>a+u.ships.reduce((v,c)=>v+(c==='charybdis'?6:c==='scylla'?4:0),0),0);
 let gap=need-rows.reduce((a,r)=>a+ready27(r).filter(c=>c==='edrone').length,0);
 for(const r of rows)if(gap>0&&r.loss27?.length){const drones=r.loss27.filter(v=>v.c==='edrone').slice(0,gap);r.loss27=[...drones,...r.loss27.filter(v=>!drones.includes(v))];gap-=drones.length}
}
function repairs23(R,only28=null){let budget=only28??(docks23(R)+(R.points28||0));if(only28==null)R.points28=0;queue66(R);let used=0,left=0;
 const rank=r=>r===R.hulls[R.priority26]?3:r.loss27?.[0]?.c==='edrone'?2:r.types26&&ready27(r).length===1?1:0;
 for(const r of Object.values(R.hulls).filter(r=>r.damage>0&&!r.back24&&!r.grants55?.includes(30)).sort((a,b)=>rank(b)-rank(a)||a.damage-b.damage)){const n=Math.min(budget-used,r.damage);used+=n;r.damage-=n;if(r.loss27){let k=n;while(k&&r.loss27.length){const a=r.loss27[0],d=Math.min(k,a.h);a.h-=d;k-=d;if(!a.h)r.loss27.shift()}}left+=r.damage}return 'Docks '+used+'/'+budget+' · '+left+' damage left'}
function scars23(s,r){if(s.escort||!r?.damage)return;s.hp=Math.max(1,s.hp-r.damage);s.entryHp23=s.hp}
function enlist(s,F,U){if(!F.service||s.team||G.auto||!U.ids)return;
 const id=U.ids[s.escort?0:s.unit.ships.length];if(!id)return;
 const r=records[F.list]?.hulls[id];s.register=id;s.claim=U.claim;G.ldFirst=F.ldFirst;G.service=F.list;s.baseLd=r?.ld??(id.startsWith('reinforcement:')&&!s.ldFix?Math.max(1,s.ld-1):s.ld);s.ld=s.baseLd;
 if(r){s.earned=s.faction==='necrons'?[]:[...(r.earned||[]),...(r.bonus61||[]).filter(k=>k!=='prize63')];s.replacement=r.gen}
}
function escortSkill30(s){const xen=UP_XEN.includes(s.faction);if(!xen&&!UP_IMP.includes(s.faction))return null;const pool=(xen?['gunn','host','analyst','disc','elite']:['gunn','eng','trim','disc','elite']).concat(s.unit?.ships.some(q=>!q.impaler5&&q.weapons.some(w=>w.bays))?[xen?'ace':'pilots']:[]).filter(k=>!hasUp(s,k));return pool[Math.floor(Math.random()*pool.length)]}
// Creator's sector conquest. XR raid missions cannot transfer territory.
const raid91=()=>['raid','blockade','convoy','rear','navigate','docks'].includes(G.scen)
const factions91={navy:'Imperial Navy',chaos:'Chaos',mech:'Mechanicus',marine:'Space Marines',inq:'Inquisition',trader:'Rogue Traders',ork:'Orks',tau:'Tau',hive:'Tyranids',dark:'Dark Eldar',eldar:'Eldar',necron:'Necrons'}
const side91=id=>fleet89(LISTS[id])
function targets91(own){return systems.map((_,i)=>i).filter(i=>!own.includes(i)&&routes[i].some(x=>own.includes(x)))}
function muster91(id){
 const cap=LIMIT_(1),base=ownerFleet(1,id)||{team:1,list:id,cmd:true,units:LISTS[id].def.map(ships=>({ships:[...ships]}))}
 let best=null,high=0
 function consider(q){fixAdm(q);const n=buildPts(q);if(n>high&&n<=cap&&!buildWhy(q)){best=q;high=n}}
 const preset=defaultBuild(1,id,true);if(preset.list===id)consider(preset)
 if(high===cap)return best
 const count=Math.min(base.units.length,9)
 for(let mask=1;mask<1<<count&&high<cap;mask++){
  const units=base.units.filter((u,i)=>mask&(1<<i));for(const cmd of [true,false]){
   const q={...base,owner:0,full:false,adm:null,cmd,units:JSON.parse(JSON.stringify(units))};consider(q)
  }
 }
 return best
}
function status91(R){const a=R.war91;return (a.verdict?'CAMPAIGN '+a.verdict:'Systems')+' · '+R.own.length+' vs '+R.rivals66.length}
function settle91(R){const a=R.war91;if(!a||a.verdict)return
 const win=/VICTORY/.test(G.result),lose=/DEFEAT/.test(G.result);a.games++
 let note='No transfer'
 if(raid91()||G.raider91){note=G.raider91?factions91[G.raider91]+' raid':'Raid · no capture';if(G.raider91)a.cursor++}
 else if(win||lose){const take=win?R.own:R.rivals66,other=win?R.rivals66:R.own,legal=targets91(take)
 const dest=win&&legal.includes(G.dest)?G.dest:legal.find(i=>other.includes(i))??legal[0]
 const gains=[dest];if(win&&legal.includes(G.second66)&&G.second66!==dest)gains.push(G.second66)
 for(const k of gains){if(k==null)continue;take.push(k);if(other.includes(k))other.splice(other.indexOf(k),1)}
 note=(win?'Secured ':'Lost ')+gains.map(i=>systems[i]).join(' + ')
 if(!other.length){a.verdict=win?'WON':'LOST';if(!globalThis.bfgBench){if(win)medal('campaign_'+side91(G.service));try{page.moment('Last system · '+note,7,4)}catch{}}}}
 G.standing89=status91(R)+' · '+note
}
function tour89(R,mine,theirs,change){
 const a=R.war91
 if(!a)return change
 const win=/VICTORY/.test(G.result),loss=/DEFEAT/.test(G.result),reward=raid91()&&!G.majorRaid128?1:2
 const field=field4(),hulks=G.scen==='pelu'?0:G.ships.filter(q=>q.hulk&&!q.gone&&!q.off).length
 const cost=i=>(G.units||[]).filter(u=>u.team===i).reduce((n,u)=>n+(u.pts||0),0)
 const bonus=i=>(field===i?hulks:0)+Number(i?a.player>a.rival:a.rival>a.player)+(cost(i)<cost(1-i)?(i?loss:win)?2:win||loss?1:0:0)
 const x=change+(win?reward-(raid91()?1:2):0)+bonus(0),y=Math.ceil(theirs/100)+(loss?reward:win?-1:0)+bonus(1)-G.ships.filter(q=>q.team===1&&q.dead&&!q.escort&&!q.fixed&&!q.transport&&!q.convoy).length
 a.player=Math.max(1,a.player+x);a.rival=Math.max(1,a.rival+y);settle91(R)
 return x
}
function aftermath(mine,theirs){if(!G.service||G.honours||G.result==='SURRENDER'||G.auto)return;
 const R=records[G.service]??={renown:1,hulls:{},turn:0};if(G.roster27){delete R.rebuild32;delete R.draft32;R.origin31??=R.roster27||G.roster27;R.roster27=G.roster27;}if(R.gifts55){R.gifts55=R.gifts55.filter(k=>!(k===23&&G.initiative66||k===52&&G.second66!=null)&&![22,24,31,32,42,43,50,51].includes(k));for(const v of Object.values(R.hulls))if(v.grants55)v.grants55=v.grants55.filter(k=>![24,31,32].includes(k))}if(R.aids34){delete R.cut11;if(G.scen==='assault'&&DEF()===1)delete R.cut12;R.aids34=R.aids34.filter(k=>k>4&&k!==11&&(k!==12||R.cut12));if(R.aids34.includes(10))(R.training34=true)}R.turn++;return24(R);let change=Math.ceil(mine/100)+(/VICTORY/.test(G.result)?(raid91()?1:2):/DEFEAT/.test(G.result)?-1:0),wins=0;const seen=new Set();const options=[];
 for(const s of G.ships){if(!s.register||(!s.unit.placed&&s.off&&!s.dead&&!s.disengaged)||seen.has(s.register))continue;seen.add(s.register);
 const r=R.hulls[s.register]??={ld:s.baseLd,earned:[],gen:0};const sq=s.escort?s.unit.ships:[s],lost=sq.filter(q=>q.dead||q.hp<=0).length;
 if(s.trial&&s!==G.specialShip)change+=lost||crippled(s)?-1:1;
 delete r.mek66;delete r.returned67;r.label24=s.escort?s.unit.name:s.name;r.size24=Math.max(r.size24||0,sq.length);r.hit24=s.maxHp;if(s.escort&&sq.length>=(r.types26?.length||0))r.types26=sq.map(q=>q.cls);r.damage=s.escort?(lost===sq.length?0:lost*s.maxHp+(r.damage||0)):lost?0:Math.max(0,s.maxHp-s.hp);if(s.escort&&(r.loss27||r.damage===lost*s.maxHp))fleetLoss27(r,sq);r.note='';if(lost===sq.length){delete r.aids34;delete r.grants55;delete r.bonus61;r.ld=6;r.earned=[];r.gen++;r.note='Replacement';if(!s.escort)change--;continue}
 if(!s.ally66&&!isFort(s.cls)&&(!s.escort||s.faction==='tyranids')){if(s.faction==='tyranids')s.brood173=sq.map(t=>t.cls);if(s.faction!=='tyranids'||available173(s,r).length)options.push({r,s})}
 if(s.escort?lost*2>=sq.length:crippled(s)){r.ld=Math.max(6,r.ld-1);r.note='Crippled';continue}
 const pick=cat=>{const pool=Object.keys(UPS).filter(k=>(!['ace','pilots'].includes(k)||s.weapons.some(w=>w.bays))&&UPS[k].cat===cat&&!UPS[k].types&&!hasUp(s,k)&&!upWhy({units:[{ships:[s.cls]}],list:G.service},0,k));return pool[Math.floor(Math.random()*pool.length)]};
 const roll=d6()+d6();r.note='XP '+roll;
 if(roll>r.ld){const skill=s.faction!=='tyranids'&&r.ld>=8&&(!G.ldFirst||r.ld===10)&&(s.escort?escortSkill30(s):pick('crew'));if(LISTS[G.service]?.fac==='necrons'&&(r.ld===10||r.ld>=8&&!G.ldFirst)){R.points28=(R.points28||0)+1;r.note+=' · +1 repair';wins++}else if(skill){r.earned.push(skill);r.note+=' · '+UPS[skill].name;wins++}else if(r.ld<10){r.ld++;wins++;r.note+=' · Ld +1'}}

 }
 change+=plotEnd(R)+score4();change=tour89(R,mine,theirs,change);R.renown=Math.max(1,R.renown+change);// A hull-bound boon lost with its last crew is available to roll again.
 for(const field of ['gifts55','aids34'])if(R[field])R[field]=R[field].filter(k=>![5,6,7,8,25,28,29,30,44,45,46,47,49].includes(k)||Object.values(R.hulls).some(r=>r[field==='gifts55'?'grants55':field]?.includes(k)));
 G.appeals=appeals25(R,options);if(R.training34&&eligible34(G.appeals,10).length)G.appeals.queue34=[10];
 G.honours=`${G.standing89}\n${G.subQuestText||""}\nRenown ${R.renown} · ${wins} promotions\n${repairs23(R)}`;stash33();saveService();
}
const aidNames34=['','','Battle barge','Two strike cruisers','Strike cruiser','Two Marine companies','Marine company','Thunderhawks','Boarding torpedoes','Honour Guard','Boarding training','Enemy levy','Defence levy'];
// Appendix 1; use separate numbers so a saved Imperial grant is never reinterpreted.
const gifts55={22:'Wrath · flagship critical',23:'Campaign initiative reroll',24:'Warp attack',25:'Chaos Lord',26:'Marine flagship',27:'Chosen crew',28:'Terminators',29:'Boarding ordnance',30:'Daemonship',31:'Shrouded',32:'Warp wake',42:'Mek rebuild',43:'Trade a system',44:'Looted prizes',45:'Kustom upgrades',46:'Extra Boss',47:'Veteran Boyz',48:'Mega Armoured Parties',49:'Extra Boyz',50:'Win tied rolls',51:'Agri-world',52:'Double invasion'};
const side55=()=>['incursion','crusade13','renegades'].includes(G.service)?20:LISTS[G.service]?.fac==='orks'?40:0;
const name55=k=>gifts55[k]||aidNames34[k];
function eligible34(a,k){
 if(k===30)return a.options.filter(({s,r})=>['bb','cr','hc','gc'].includes(kindOf(s.cls))&&!s.cmd&&!r.grants55?.some(x=>x===25||x===30)&&(!s.faction||s.faction==='chaos')&&!s.company34);

 if(k===43||k===51){const R=records[G.service];return (R.own||[0]).filter(i=>(k!==43||!a.traded61?.includes(i))&&(grade61(R,i)==='Uninhabited')===(k===51)).map(i=>({i,s:{name:systems[i]+' · '+grade61(R,i)}}))}
 if(k===25||k===46)return a.options.filter(({s,r})=>!s.cmd&&!s.ally66&&!r.grants55?.includes(30)&&!r.grants55?.includes(k)&&!(s.faction&&s.faction!==(k===25?'chaos':'orks')));
 if(k===44||k===45)return a.options.filter(({s,r})=>!r.grants55?.includes(k)&&choices61(a,k,s,r).length);
if(k>=20)return a.options.filter(({s,r})=>!r.grants55?.includes(k)&&(!(k===47||k===49)||!r.grants55?.some(x=>x===47||x===49))&&(k!==29||fitAppeal49(s).fish||fitAppeal49(s).bay));return a.options.filter(({s,r})=>!r.aids34?.includes(k)&&(![5,6].includes(k)||!r.aids34?.some(n=>n===5||n===6))&&(k!==7||!s.ups?.includes('mineSwap')&&CLASSES[s.cls].weapons.some(w=>w.bays))&&(k!==8||(!s.ups?.includes('novaSwap')&&CLASSES[s.cls].weapons.some(w=>w.torp))))}
function choices61(a,k,s,r){
 if(k===25)return ['',...['khorne','nurgle','slaanesh','tzeentch','undiv'].filter(x=>!s.ups?.some(u=>UPS[u]?.cat==='mark')&&!a.options.some(v=>v.s.ups?.includes(x)||v.r.bonus61?.includes(x)))];
 return (k===44?['kp',...(fitAppeal49(s).fish&&!s.torpBuy&&!s.bought63?['prize63']:[])]:Object.keys(kustom)).filter(x=>!hasUp(s,x)&&!r.bonus61?.includes(x)&&!(x==='kt'&&fitAppeal49(s).turrets>=6));
}
function double66(B){return B?.service&&B.list==='greentide'&&B.second66!=null&&records[B.list]?.gifts55?.includes(52)&&front(B).includes(B.goal)&&B.goal!==B.second66&&front(B).includes(B.second66)}
function rate66(b){const k=b.list;return ['harvest','corsair','kabal5'].includes(k)?4:['crusade','banishergk','greentide','dynasty','craftworld','expedition'].includes(k)||k==='vanguard4'&&b.cmd?3:2}
function contest66(a,b,roll=d6){const pool=n=>Array.from({length:n},()=>roll()).sort((x,y)=>y-x);
 for(let j=0;j<50;j++){const x=pool(a),y=pool(b);for(let i=0;i<Math.max(a,b);i++)if(x[i]!==y[i])return {won:(x[i]||0)>(y[i]||0),line:x.join(' ')+' vs '+y.join(' ')}}return {won:false,line:'Unresolved tie'}
}
async function initiative66(b,foe){
 const R=records[b.list];if(!b.service||G.auto||!R)return;
 if(double66(b)&&G.scen==='fleet'){G.atk=0;G.second66=b.second66;return}
 if(!R.gifts55?.includes(23)||!['fleet','storm','clashline','convoy','assault','rescue'].includes(G.scen))return;
 const draw=()=>contest66(rate66(b),rate66(foe));let v=draw();
 if(globalThis.bfgBench?!v.won:await ask({title:'Campaign initiative · '+(v.won?'you attack':'you defend'),body:v.line+'\nChaos appeal · second result stands',yes:'RE-ROLL',no:'KEEP'}))v=draw();
 G.atk=Number(!v.won);G.initiative66=true;say('Campaign initiative · '+(v.won?'you attack':'you defend'),v.line);await sleep(1.3)
}
function meks66(a,R){
 const flag=a.options.find(v=>v.s.cmd&&v.s.register===R.roster27?.units[R.roster27.adm?.u]?.ids27?.[R.roster27.adm?.s]);if(!flag)return [];
 const {s}=flag,base=R.origin31||R.roster27,unit=base.units.find(u=>u.ids27?.includes(s.register));if(!unit||unit.ships.length!==1)return [];
 return LISTS.greentide.ships.filter(c=>c!==s.cls&&kindOf(c)===kindOf(s.cls)&&(!isBB(c)||!base.units.some(u=>u.ships.includes(c)))&&(!unit.tk||stores63(base,{...unit,ships:[c]}).includes(unit.tk))).map(c=>({c,...flag}))
}
function rebuild66(a,R,roll){
 const choices=meks66(a,R),v=choices[Math.floor(Math.random()*choices.length)];if(!v)return;
 const {s,r,c}=v,old=s.register;let i=1;const taken=new Set([...(R.origin31||R.roster27).units.flatMap(u=>u.ids27||[]),...Object.keys(R.hulls)]);while(taken.has(c+':'+i))i++;const id=c+':'+i;
 for(const b of new Set([R.origin31,R.roster27]))if(b)for(const u of b.units){const j=u.ids27?.indexOf(old)??-1;if(j<0)continue;u.ships[j]=c;u.ids27[j]=id;
  if(u.up)u.up=u.up.filter(k=>!UPS[k]?.types||UPS[k].types.includes(c));
 }
 R.hulls[id]=r;delete R.hulls[old];if(R.priority26===old)R.priority26=id;
 // Appeal snapshots must not mutate the battle report's live ship.
 v.s={...s,cls:c,register:id,name:short(c),weapons:CLASSES[c].weapons,turrets:CLASSES[c].turrets,fit49:null};a.options.find(q=>q.r===r).s=v.s;
 r.mek66=true;r.label24=short(c);r.damage=Math.min(r.damage||0,CLASSES[c].hp-1);const rows=refits49(v.s,r).filter(row=>row.some(Boolean));
 const key=rows.length&&draw49(rows[(roll()-1)%rows.length],roll);if(key)r.earned.push(key);
 G.honours+=' · '+short(c)+(key?' + '+UPS[key].name:'')+' · −1 Ld next battle'
}
function petition55(a,R,roll){
 const offset=side55(),valid=[];
 const slots={44:a.hulks61||0,45:(R.own||[]).filter(i=>['Civilised','Hive'].includes(grade61(R,i))).length};
 for(let i=1;i<=6;i++)for(let j=1;j<=6;j++){
   const k=offset+i+j;if(R.gifts55?.includes(k))continue;
   if(slots[k]===0||k===42&&!meks66(a,R).length||k===30&&!eligible34(a,30).length)continue;
   if([24,25,28,29,31,32,43,44,45,46,47,49,51].includes(k)&&eligible34(a,k).length<((k===49?2:1)+([47,49].includes(k)?a.queue34?.filter(x=>x===47||x===49).length||0:0)))continue;
   valid.push(k)
 }
 if(!valid.length){G.honours+='\nTable exhausted';return}
 let k=offset+roll()+roll();if(!valid.includes(k))k=valid[Math.floor(Math.random()*valid.length)];
 G.honours+='\n'+(k-offset)+' · '+name55(k);
 if(k===42){rebuild66(a,R,roll);(R.gifts55??=[]).push(42);return}
 ;(R.gifts55??=[]).push(k);
 if([24,25,28,29,30,31,32,43,44,45,46,47,49,51].includes(k))(a.queue34??=[]).push(...Array(slots[k]||(k===49?2:1)).fill(k));
}
function fit55(s,R){
 const grants=R?.hulls?.[s.register]?.grants55||[],all=R?.gifts55||[];
 if(R?.hulls?.[s.register]?.mek66){s.ld=Math.max(1,s.ld-1);if(s.cmd){s.cmd.ld=s.ld;if(G.cmd[0]?.ship===s)G.cmd[0].ld=s.ld}}
 if(grants.includes(30)){s.daemon66=true;s.unit.placed=true;s.haunting66=0;(G.daemons66??=[]).push(s)}
 if(s.cmd){if(all.includes(48)&&!hasUp(s,'kboss'))s.ups.push('kboss');if(all.includes(27))s.veteran55=true;if(all.includes(22))s.curse55=true}
 if(s.cmd&&all.includes(26)){
   // Replace Chaos boarding and raid modifiers with the Astartes ones.
   s.faction='marines';s.ld=Math.min(10,s.ld+1);s.cmd.ld=s.ld;if(G.cmd?.[0]?.ship===s)G.cmd[0].ld=s.ld;
 }
 if(!s.cmd&&(grants.includes(25)||grants.includes(46))){
   const lord=grants.includes(25);if(lord)s.ld=Math.max(8,s.ld);
   s.cmd={title:lord?'Chaos Lord':'Warboss',ld:s.ld,pts:0,rerolls:0};
   if(lord&&all.includes(27))s.veteran55=true;
 }
 if(grants.some(k=>k===47||k===49))s.veteran55=true;
 if(R?.hulls?.[s.register]?.bonus61?.includes('prize63')&&!s.torpBuy&&s.weapons.some(w=>w.torp))install63(s,'refit');
 if(grants.includes(28))s.term55=true;
 if(grants.includes(29)&&fitAppeal49(s).fish)s.boardTorp=true;
 if(grants.includes(31))s.veil55=true;
 if(grants.includes(32))G.wake55=s;
 if(grants.includes(24))s.warp55=true;
}
async function warp55(s){
 const pool=G.ships.filter(t=>t.team!==s.team&&alive(t)&&!t.low===!s.low&&distCm(s,t)<=15);
 if(!pool.length)return;let i=0;
 for(;;){const t=pool[i],choice=isAI(s.team)?true:await ask({title:s.name+' · Warp attack',body:t.name+' · D6 dice against armour, ignoring shields',yes:'STRIKE',no:'PASS',...(pool.length>1?{alt:'NEXT TARGET'}:{})});
 if(choice==='alt'){i=(i+1)%pool.length;continue}if(!choice)return;
 const n=d6(),arm=facingArmour(t,arcOf(bearing(t,s.x,s.z)));await braceChance(t,s,n);const was=crippled(t);let hits=0;for(let j=0;j<n;j++)if(d6()>=arm)hits++;
 const res=await receive76(t,hits,{shields:false,from:s});say('Warp attack · '+t.name,n+' dice · '+res.dmg+' damage');play('warp',.6);await afterDamage(t,s,res,was);return}
}
function aid34(a,R,roll){if(side55())return petition55(a,R,roll);const keys=[];for(let i=1;i<=6;i++)for(let j=1;j<=6;j++){const k=i+j;if(!R.aids34?.includes(k)&&(![5,6,7,8,10].includes(k)||eligible34(a,k).length>=(k===5?2:1)+([5,6].includes(k)?a.queue34?.filter(v=>v===5||v===6).length||0:0)))keys.push(k)}if(!keys.length)return;let k=roll()+roll();if(!keys.includes(k))k=keys[Math.floor(Math.random()*keys.length)];(R.aids34??=[]).push(k);G.honours+='\n'+k+' · '+aidNames34[k];if([5,6,7,8,10].includes(k))(a.queue34??=[]).push(k,...(k===5?[5]:[]));if(k>=11){R['cut'+k]=roll()*30;G.honours+=' −'+R['cut'+k]}}
function next34(a){while(a.queue34?.length&&!eligible34(a,a.queue34[0]).length)a.queue34.shift();a.index=0;if(!a.queue34?.length&&!a.left)G.appeals=null}
function labels34(a){let k=a.queue34?.[0];if(k){
 const row=eligible34(a,k)[a.index];if(!row)return ['CONTINUE'];const {s,r}=row;
 if(k===43||k===51)return [name55(k)+' · '+s.name,'NEXT SYSTEM',k===43?'DONE':''];
 if(k===25||k===45||k===44){const list=choices61(a,k,s,r),x=list[(a.pick61||0)%list.length];return [s.name+' · '+(x==='prize63'?'Looted torpedoes':x?UPS[x].name:name55(k)),'NEXT SHIP',list.length>1?(k===25?'CHANGE MARK':'CHANGE KUSTOM'):'']}
 return [name55(k)+' · '+s.name,'NEXT SHIP']}
if(a.rolls)return [(a.options[a.index].s.faction==='tyranids'?'BIOMORPH · ':'REFIT · ')+a.options[a.index].s.name,'NEXT SHIP'];const [n,m,o]=a.plans[a.p];return ['ROLL · '+[n&&n+(mech131()?' REFIT 3+':' REFIT 4+'),m&&m+(mech131()?' REINF 3+':' REINF 2+'),o&&o+' OTHER 5+'].filter(Boolean).join(' · '),a.plans.length>1?'CHANGE REQUEST':'','PASS']}
function allies34(F,R){for(const n of R?.aids34||[])if(n<=4)for(let j=0;j<(n===3?2:1);j++){const c=n===2?'smbarge':'smstrike',name=NAMES[c][n===4?2:j];F.units.push({name,ships:[[c,name]],ally34:true})}}
// Appendix 2, D6 in printed order. Keep the fitted profile through pending appeals.
function fitAppeal49(s){const w=s.weapons||CLASSES[s.cls].weapons;return s.fit49||{fish:!hasUp(s,'novaSwap')&&!hasUp(s,'dorsal83')&&w.some(x=>x.torp),bay:!hasUp(s,'mineSwap')&&w.some(x=>x.bays),turrets:s.turrets??CLASSES[s.cls].turrets}}
function refits49(s,r){const f=upFac({list:G.service},s.cls),x=UP_XEN.includes(f),fit=fitAppeal49(s);
 if(!x&&!UP_IMP.includes(f))return [];
 const rows=x?[['logic','jam','field','reinf','refract','restore'],['silent','nav','aux','secr','anchor','jink'],['turret','autol','rail','pierce','xlance','track']]:[['logic','sensor','dmgc','reinf','shield','caps'],['arrest','nav','aux','secr','manv','jets'],['turret','autol','sfc','turbo','matrix','track']];
 return rows.map(row=>row.map(k=>hasUp(s,k)||r.earned.includes(k)||k==='rail'&&!fit.fish||k==='turret'&&fit.turrets>=6||k==='autol'&&!fit.bay&&!fit.fish&&!hasUp(s,'mineSwap')?null:k));
}
function draw49(row,roll){const valid=row.filter(Boolean);if(!valid.length)return null;for(let i=0;i<36;i++){const pick=row[roll()-1];if(pick)return pick}return valid[Math.floor(Math.random()*valid.length)]}
function appeals25(R,options){const max=1+[11,31,51].filter(n=>R.renown>=n).length,plans=[];
 for(let n=max;n>=1;n--)for(let m=0;m<=Math.min(2,n);m++)if(n-m<=2&&(options.length||m===n||LISTS[G.service]?.fac==='necrons'))plans.push([n-m,m]);
 if(side55()||['gothic','bastion','armageddon','bakka'].includes(G.service))for(let o=1;o<=2;o++)for(let n=0;n<=(options.length?2:0);n++)for(let m=0;m<=2;m++)if(n+m+o<=max)plans.push([n,m,o]);
 const held=G.ships?.some(s=>!s.team&&alive(s))&&!G.ships?.some(s=>s.team&&alive(s));
 return {hulks61:held?G.ships.filter(s=>s.team&&s.hulk&&!s.gone).length:0,options,index:0,max,plans,p:0,n:plans[0][0]}}
function stash33(){const R=records[G.service],a=G.appeals;if(!R)return;if(!a){delete R.pending33;return}const pool70=a.queue34?.length?eligible34(a,a.queue34[0]):a.options;
 const chosen70=pool70[a.index%pool70.length];
 R.pending33={...a,chosen70:chosen70?.s?.register,system70:chosen70?.i,options:a.options.map(({s})=>({register:s.register,brood173:s.brood173,name:s.name,cls:s.cls,cmd:!!s.cmd,ally66:s.ally66,company34:!!s.company34,faction:s.faction,ups:s.ups,bought63:!!(s.bought63||s.torpBuy),fit49:fitAppeal49(s)})),honours:G.honours}}
function resume33(list){const R=records[list],a=R?.pending33;if(!a)return;G.service=list;G.honours=a.honours;const savedGrant=a.queue34?.[0];G.appeals={...a,queue34:a.queue34?.slice(),options:a.options.map(s=>({s,r:R.hulls[s.register]})).filter(v=>v.r)};G.appeals.index=0;if(a.rolls)next34(G.appeals);else while(G.appeals.queue34?.length&&!eligible34(G.appeals,G.appeals.queue34[0]).length)G.appeals.queue34.shift();if(G.appeals){
 const q=G.appeals,k=q.queue34?.[0],pool=k?eligible34(q,k):q.options;
 const j=pool.findIndex(v=>a.chosen70!=null?v.s?.register===a.chosen70:a.system70!=null&&v.i===a.system70);
 q.index=j<0?0:j;if(j<0||savedGrant!==k)q.pick61=0;
 }if(a.rolls&&!G.appeals?.options.length&&!G.appeals?.queue34?.length)G.appeals=null;if(!G.appeals){delete R.pending33;saveService()}}
function appealStep(action,roll=d6){resolve33(action,roll);if(G.service&&records[G.service]){stash33();saveService()}}
const adapt173=['vanes62','sacs62','scream62','vents62','cysts62','shell62','mucous62','heal62','link62','tenacity62','drive62'];
function available173(s,r){const u={ships:s.brood173||[s.cls],up:[...new Set([...(s.ups||[]),...(r.earned||[])])]};return adapt173.filter(k=>!u.up.includes(k)&&!why62({list:G.service},u,k))}
function resolve33(action,roll=d6){const a=G.appeals;if(!a)return;
 if(a.queue34?.length&&!eligible34(a,a.queue34[0]).length){next34(a);return}
 if(a.queue34?.length){const k=a.queue34[0],pool=eligible34(a,k);if(action==='next'){a.index=(a.index+1)%pool.length;a.pick61=0;return}
 const {s,r,i}=pool[a.index%pool.length],R=records[G.service];
 if(k===43||k===51){
   if(action!=='pass'){
    const grade=k===51?'Agri':({Forge:'Mining',Civilised:'Agri'})[grade61(R,i)]||'Uninhabited';(R.grades61??={})[i]=grade;
    G.honours+='\n'+systems[i]+' → '+grade;
    if(k===43){R.trades61=(R.trades61||0)+1;R.grants25=(R.grants25||0)+1;(a.traded61??=[]).push(i);if(pool.length>1){a.index=0;return}}
   }
   a.queue34.shift();next34(a);return
 }
 if([25,44,45].includes(k)){
   const list=choices61(a,k,s,r);
   if(action==='pass'){a.pick61=((a.pick61||0)+1)%list.length;return}
   const x=list[(a.pick61||0)%list.length];if(x){(r.bonus61??=[]).push(x);G.honours+=' · '+(x==='prize63'?'Looted torpedoes':UPS[x].name)}a.pick61=0;
 }
 if(k>=20)(r.grants55??=[]).push(k);else (r.aids34??=[]).push(k);G.honours+='\n'+s.name+' · '+name55(k);a.queue34.shift();if(a.rolls)next34(a);else a.index=0;return}
 if(action==='next'){if(a.rolls)a.index=(a.index+1)%a.options.length;else{a.p=(a.p+1)%a.plans.length;a.n=a.plans[a.p][0]}return}
 if(!a.rolls){if(action==='pass'){G.appeals=null;return}const [n,m]=a.plans[a.p],R=records[G.service];let retry=R.renown>=11&&LISTS[G.service]?.fac==='inquisition';const request=need=>{const v=roll();if(v>=need||!retry)return v;retry=false;const again=roll();G.honours+='\nInquisition '+need+'+ · '+v+' → '+again;return again};const ref131=mech131()?3:4,rein131=mech131()?3:2;a.rolls=Array.from({length:n},()=>request(ref131));a.left=a.rolls.filter(v=>v>=ref131).length;const rein=Array.from({length:m},()=>request(rein131)),grants=rein.filter(v=>v>=rein131).length;R.grants25=(R.grants25||0)+grants;G.honours+=(n?'\nRefit '+a.rolls.join(', ')+' · '+a.left+' granted':'')+(m?'\nReinforce '+rein.join(', ')+' · '+grants+' granted':'');if(a.left&&LISTS[G.service]?.fac==='necrons'){G.honours+='\nNecron repairs · '+repairs23(R,a.left);a.left=0}const others=Array.from({length:a.plans[a.p][2]||0},()=>roll());for(const v of others){G.honours+='\nOther '+v;if(v>=5)aid34(a,R,roll)}next34(a);return}
 if(!a.options.length){G.appeals=null;return}const {r,s}=a.options[a.index];
 if(s.faction==='tyranids'){
  const pool=available173(s,r);let k;
  if(pool.length){for(let i=0;i<72&&!k;i++){const x=adapt173[roll()+roll()-2];if(pool.includes(x))k=x}
   if(!k){const weighted=pool.flatMap(x=>Array(6-Math.abs(adapt173.indexOf(x)-5)).fill(x));k=weighted[Math.floor(Math.random()*weighted.length)]}
   r.earned.push(k);r.note=(r.note||'')+' · '+UPS[k].name;G.honours+='\n'+s.name+' · '+UPS[k].name;a.left--
  }
  a.options.splice(a.index,1);a.index=0;if(!a.options.length||!a.left)G.appeals=null;return
 }
 const cats=refits49(s,r).flatMap(row=>row.some(Boolean)?[row,row]:[null,null]);
 const row=draw49(cats,roll);if(!row){G.honours+='\n'+s.name+' · no eligible refits';a.options.splice(a.index,1);a.index=0;if(!a.options.length)G.appeals=null;return}
 const k=draw49(row,roll);r.earned.push(k);r.note+=' · '+UPS[k].name;G.honours+='\n'+s.name+' · '+UPS[k].name;if(!--a.left)G.appeals=null;
}
let writes28=Promise.resolve();
function saveService(){if(!readyLog||readFailure){G.honours=(G.honours||'')+' · campaign not saved';return Promise.resolve()}const snapshot=JSON.stringify(records);writes28=writes28.then(()=>storage.write(logKey,snapshot)).catch(()=>{G.honours=(G.honours||'')+' · session only'});return writes28;
}

const UP_IMP = ["imperial", "chaos", "mechanicus", "rogue", "inquisition", "marines"], UP_XEN = ["darkeldar","eldar", "orks", "tau"];
const upFac = (B, c) => CLASSES[c].fac ?? listOf(B).fac ?? (listOf(B).side ? "chaos" : "imperial");
const hasUp = (s, k) => !!s?.ups?.includes(k);
// Paid choices only. A unit-wide purchase consumes one slot per hull;
// Kustom choices instead belong to the single embarked boss (XR 11).
function bossSlots1003(B){const c=cmdOf(B);if(c?.career&&B.list==='greentide')return c.tier>=4?3:c.tier===3?2:1;const t=c?.title||'';return /Mega Boss/i.test(t)?3:/Big Boss/i.test(t)?2:1}
function fitLimit1003(B,j,k,U,u){
 const a=u.up||[], has=x=>a.includes(x);
 const count=x=>B.units.reduce((n,v,i)=>n+(j!==i&&v.up?.includes(x)?v.ships.length:0),u.ships.length);
 if(k==='dracon5'&&count(k)>3)return 'Three Dracons per fleet';
 if(k==='ghost53'&&count(k)>3)return 'Three Ghostships per fleet';
 if(U.cat==='mark'){
  if(B.list==='crusade13'&&count(k)>1)return '13th Crusade · each Mark once per fleet';
  if(['incursion','renegades'].includes(B.list)&&(!B.cmd||B.adm?.u!==j||u.ships.length!==1))return 'Mark requires a leader or eligible crew on each ship';
 }
 if(k==='ks'&&u.ships.some(isEsc))return 'Soopa Tellyporta · capital ships only';
 if(U.t==='boss'&&B.cmd&&a.filter(q=>q!==k&&UPS[q]?.t==='boss').length>=bossSlots1003(B))return 'Kustom limit for this title: '+bossSlots1003(B);
 if(k==='scream62'&&B.list!=='gestating'&&u.ships.includes('scylla'))return 'Psychic Scream requires a hive ship';
 for(const [x,y] of [['aimKit','matrix'],['moreAA','turret'],['motor','aux'],['motor','secr'],['screen','caps'],['arsenal','matrix']])if(k===x&&has(y)||k===y&&has(x))return 'Refit already included · '+UPS[y].name;
 return '';
}
// can unit j of list B take upgrade k: "" if so, else why not
function upWhy(B, j, k) {if(B.list==='greentide'&&k==='novaSwap')return 'Looted cruisers cannot buy nova cannons';
  const u = B.units[j], U = UPS[k], c = u?.ships[0]; if (!u || !U) return "no such upgrade";if(u.support66)return "Allied ships keep standard fits";
  const fitError=fitLimit1003(B,j,k,U,u);if(fitError)return fitError;
  if(k==="tractor93")return G.scen!=="clash"&&u.ships.every(id=>{const h=CLASSES[id];return h&&!h.defence&&!h.transport&&!h.escort&&footprint(h)===BASE})?"":"Small-base capitals only";
  if(B.list==='expedition'){
   if((u.yard||!u.up?.includes(k))&&['rtfish','rtguns','rtbay'].includes(k))return 'Use the yard';
   if(k==='mineSwap'&&u.yard&&man(c))return trade(c,u.up,u.yard).bays?'':'No launch bays';
   const msg=refRule(B,u,k,U);if(msg!==null)return msg;
  }
  if(k==='array83')return G.scen!=='clash'&&u.ships.every(x=>x==='cobra')?'':'All Cobras must match';
  if(k==='dorsal83'&&u.tk)return 'Clear special torpedoes first';
  if(mob78[k])return B.list==='greentide'&&G.scen!=='clash'&&u.ships.every(x=>U.types.includes(x))?'':'Requires a matching Ork mob';
  if(B.service&&!B.team&&!G.auto&&LISTS[B.list]?.fac==='tyranids'&&(morph62[k]||k==='carrier5'||k==='vents4')){
   for(let i=0;i<u.ships.length;i++){
    const earned=inherited173(B,j,isEsc(c)?0:i);if(!earned.length)continue;
    const up=[...new Set([...(u.up||[]),k,...earned])];if(earned.includes(k)||earned.some(x=>why62(B,{ships:[u.ships[i]],up},x)))return 'Conflicts with campaign biomorph';
   }
  }
  if(morph62[k])return G?.scen==='clash'?'No equipment here':why62(B,u,k);
  if(choices57[k]&&check57(u,k))return check57(u,k);
  if(clans73[k]){
   if(B.list!=='greentide'||G.scen==='clash'||u.ships.some(isFort))return 'Green Tide only';
   if(k==='snake73')return '';
   if(!B.cmd||!B.adm)return 'Requires commander';
   if(j===B.adm.u)return '';
   if(!B.units[B.adm.u]?.up?.includes(k))return 'Match commander clan';
   const n=bossSlots1003(B)-1;
   return B.units.filter((v,i)=>i!==j&&i!==B.adm.u&&v.up?.includes(k)).length<n?'':'Clan authority full';
  }
  if(k==='aspect53'&&u.up?.includes('ghost53'))return 'No Aspect Warriors on a Ghostship';
  if(k==='ghost53'){
    if(B.cmd&&B.adm?.u===j)return 'No fleet commander on Ghostships';
    if(u.up?.some(a=>['aspect53','rail','autol','pilots','ace'].includes(a))||u.tk)return 'Ghostships: batteries only on keel, no Aspects';
  }
  if(u.up?.includes('ghost53')&&['aspect53','rail','autol','pilots','ace'].includes(k))return 'Not on Ghostships';
  if(['orkTB73','terrorTB73','gorTB73'].includes(k))return B.list==='greentide'&&G.scen!=='clash'&&u.ships.every(c=>U.types.includes(c))&&!u.up?.some(x=>['mineSwap','karrier72'].includes(x))?'':'Requires matching Ork decks';
  if(['karrier72','mineSwap'].includes(k)&&u.up?.some(x=>['orkTB73','terrorTB73','gorTB73'].includes(x)))return 'Remove torpedo bombers first';
  if(k==='tbay'&&u.up?.includes('karrier72')||k==='karrier72'&&u.up?.includes('tbay'))return 'Assault boats only: no torpedo bombers';
  if(B.list==='greentide'&&['tigerHero','tiger6','tiger1','sharks62','tbay'].includes(k))return 'Looted carriers use Ork craft';
  if(k==='karrier72')return B.list==='greentide'&&G.scen!=='clash'&&!u.up?.includes('mineSwap')&&u.ships.every(x=>!isEsc(x)&&CLASSES[x].weapons.some(w=>w.bays))?'':'Ork capital with working launch bays only';
  if(k==='mineSwap'&&u.up?.includes('karrier72'))return 'Remove Assault Karrier first';
  if(k==='zzP70'&&u.tk)return 'Clear prow torpedoes first';if(k==='zzS70'&&!['tube','loot'].includes(u.tk))return 'Fit single torpedoes first';
  if(cryp70(k))return B.list!=='dynasty'||G.scen==='clash'||u.ships.some(isFort)?'Dynasty only':B.units.filter((v,i)=>i!==j&&v.up?.some(cryp70)).length>=2?'Two Crypteks maximum':'';
  if(options46[k])return G?.scen==='clash'?'No equipment here':allowed46(B.list,u,k);
  if(k==='mine5'&&!['kororvesh','merchantfleet'].includes(B.list))return 'Protector fleet only';
  if (isEsc(c) || u.ships.some(isFort) || G?.scen === "clash") return "capital ships only";
  const f = upFac(B, c);if(['tesla67','nightField','bloodNano','khopesh','cartouche','warShell'].includes(k)){if(B.list!=='dynasty')return 'Dynasty only';if(k==='nightField'&&c!=='cairn')return 'Nightmare Field needs a tombship';if(['tesla67','nightField','bloodNano'].includes(k)&&(!B.cmd||B.adm?.u!==j||u.ships.length!==1))return 'Lord only'}if(k==='spore5'&&B.list!=='gestating')return 'Gestating only';if(U.types)return u.ships.every(x=>U.types.includes(x))&&!(k==='novaSwap'&&f==='orks')?'':'wrong hull';
  if(U.t==='boss'&&!(f==='orks'&&B.cmd&&B.adm?.u===j&&u.ships.length===1))return 'single Warboss ship only';if(k==='trial'&&(u.ships.length!==1||CLASSES[c].kind!=='cr'))return 'single cruiser only';if(U.t==='mech'&&f!=='mechanicus')return 'Mechanicus only';
  if(k==='rail'&&!u.ships.every(x=>CLASSES[x].weapons.some(w=>w.torp)))return 'no torpedoes';
  if(['ace','pilots'].includes(k)&&!u.ships.every(x=>CLASSES[x].weapons.some(w=>w.bays)))return 'no bays';
  if (U.t === "chaos" ? f !== "chaos" : U.t === "imp" ? !UP_IMP.includes(f) : U.t === "xen" ? !UP_XEN.includes(f) : !UP_IMP.includes(f) && !UP_XEN.includes(f)) return `not for ${f}`;
  if(k==="undiv"&&u.ships.length!==1)return "commander only";
  if (k === "undiv" && !(B.cmd && B.adm?.u === j)) return "the commander's ship only";
  if(k.startsWith('tiger')&&!u.ships.every(x=>x===(k==='tiger6'?'custodian':'protector')))return 'wrong carrier';
  if(k==="tbay"&&!u.ships.every(x=>["mars","dictator","mdictator","devastation"].includes(x)))return "no TB option";
  if (k === "autol" && !u.ships.every((x) => CLASSES[x].weapons.some((w) => w.torp || w.bays))) return "no ordnance";
  if (k === "turret" && u.ships.some((x) => CLASSES[x].turrets >= 6)) return "turrets already 6";
  return "";
}
const upCost = (u) => delta(u)+(u.up ?? []).reduce((a,k)=>a+price46(u,k),0);
// a mustered ship takes its unit's picks
const gifts=['energy','aegis','motor','screen','arsenal'];
function grantGift(s){
 const add=k=>{if(!hasUp(s,k))s.ups.push(k)};
 if(hasUp(s,'motor')){add('aux');add('secr')}
 if(hasUp(s,'screen'))add('caps');
 if(hasUp(s,'aegis')&&!s.aegis130){s.aegis130=true;s.turrets=Math.max(0,s.turrets-2)}
 if(hasUp(s,'arsenal')&&!s.arsenal130){s.arsenal130=true;add('matrix');const w=s.weapons.find(w=>w.lance&&mountOf(w)==='dorsal');if(w)w.lance++;}
}
async function vaults(){for(const s of G.ships.filter(q=>q.vaultRoll)){
 if(!s.vaultPick130){let i=0;while(!await ask({title:s.name+' · Vault 6',body:UPS[gifts[i]].name+' · '+UPS[gifts[i]].tip,yes:'TAKE GIFT',no:'NEXT GIFT'}))i=(i+1)%5;
 const had=hasUp(s,'aux');s.vaultPick130=gifts[i];if(!hasUp(s,gifts[i]))s.ups.push(gifts[i]);grantGift(s);if(!had&&hasUp(s,'aux'))s.speed+=5;}
 say(s.name+' · Vault '+s.vaultRoll,UPS[s.vaultPick130].name);await sleep(1.2);
}}
function applyUps(s, ups, yard, preview1002=false) {
  if(yard)fitTrade(s,yard);
  s.ups = [...(ups ?? [])].filter((k) => UPS[k]); s.upUsed = {}; for(const k of s.earned??[])if(!hasUp(s,k))s.ups.push(k); if(s.escort){const mines=s.cls==='hellebore'&&ups?.includes('helMine');s.ups=[...(ups||[]).filter(k=>morph62[k]||clans73[k]||k==='array83'),...(s.earned||[]).filter(k=>UPS[k]?.cat==='crew'||morph62[k]&&!ups?.includes(k))];for(const k of ups||[])if(mob78[k]&&UPS[k].types.includes(s.cls)){s.ups.push(k);s.pts=(s.pts??POINTS[s.cls])+UPS[k].pts;if(k==='boost78')s.speed+=5;if(k==='flak78')s.turrets++}if(mines){s.ups.push('helMine');s.pts+=5}return}if(!s.ups.length)return;
  s.pts = (s.pts ?? POINTS[s.cls]) + (ups??[]).reduce((a, k) => a + (k==='sharks62'&&ups.includes('borKan')?20:yard&&k==='mineSwap'?trade(s.cls,ups,yard).bays*5:options46[k]?fee46(s.cls,ups,k):morph62[k]?0:UPS[k].pts), 0);
  for(const w of s.weapons)if(w.fpNear&&hasUp(s,w.arc==='front'?'zzP70':'zzS70')){
    delete w.fpNear;delete w.fp;Object.assign(w,{lance:3,zz70:true,name:'Zzapp gunz D3+1'});
  }
  if(!preview1002&&hasUp(s,'vault')){s.vaultRoll=d6();if(s.vaultRoll!==6||isAI(s.team)){s.vaultPick130=gifts[s.vaultRoll-1]||'arsenal';if(!hasUp(s,s.vaultPick130))s.ups.push(s.vaultPick130)}}
  if(hasUp(s,'warShell')||hasUp(s,'khopesh')||hasUp(s,'cartouche')){s.noPylons=true;const a=s.weapons[0];if(hasUp(s,'warShell')){s.hp+=2;s.maxHp+=2;s.turrets++;s.warShell=true}if(hasUp(s,'khopesh'))a.arcs=['left','right'];if(hasUp(s,'cartouche'))a.fp=8;const n=Number(hasUp(s,'khopesh'))+Number(hasUp(s,'cartouche'));if(n)s.weapons.push({name:'Particle whip',whip:true,range:45,lance:n,arcs:['left','front','right'],mount:'prow'})}
  grantGift(s);if(hasUp(s,"kt"))s.turrets=Math.min(6,s.turrets+2);if(hasUp(s,"kp"))s.shields++;
  if (!preview1002&&hasUp(s, "undiv")) (G.undiv ??= {})[s.team] = { ship: s, used: false, turn: -1 };
  if(hasUp(s,'fast78')||hasUp(s,'rush78'))s.speed+=5;
  if (hasUp(s, "aux")) s.speed += 5;
  if (hasUp(s, "reinf")) { s.hp = s.maxHp = Math.ceil(s.maxHp * 1.25); s.speed -= 5; }
  if (hasUp(s, "nurgle")||hasUp(s,"coven7")) { s.hp++; s.maxHp++; }
  if (hasUp(s, "manv")) s.pivot = Math.max(0, (s.pivot ?? 0) - 5);
  if (hasUp(s, "shield")) s.shields++;
  if (hasUp(s, "turret")) s.turrets = Math.min(6, s.turrets + 1);
  if (hasUp(s, "xlance")) { const w = s.weapons.find((w) => w.lance && !w.fp && w.range === 60 && String(arcsOf(w)) === "left,front,right"); if (w) w.lance++; else s.weapons.push({ name: "Xenos dorsal lance", arcs: ["left", "front", "right"], mount: "dorsal", range: 60, lance: 1, fired: false }); }
}
// a Mark of Slaanesh within 15cm (stem to stem) of the ship or its squadron
const slaNear = (s) => G.ships.some((q) => q.team !== s.team && alive(q) && hasUp(q, "slaanesh") && mates(s).some((m) => distCm(q, m) <= 15)) ? 1 : 0;
// Chaos Undivided: the fleet uses the marked ship's Ld this turn
const undivLd = (s) => { const U = G.undiv?.[s.team]; return U && U.turn === G.turn && G.ships.includes(U.ship) && alive(U.ship) ? U.ship.ld : 0; };
// Ld bonuses for one order, and the dice: crew skills roll 3D6 and drop the highest
function thrustDice(s,ms){if(s.cls==='rok87'||s.cls==='levi96')return [d6(),d6()];const n=(ms.length&&ms.every(m=>['dauntless','fanatic','heretic','schismatic','slaughter'].includes(m.cls))?1:0)+(hasUp(s,'sun73')?2:0)+(s.faction==='necrons'?1:(s.spd?5:s.faction==='support'?3:s.faction==='orks'?(ms.every(m=>['dethdeala','kroolboy','savage'].includes(m.cls)||hasUp(m,'boost78')||hasUp(m,'fast78')||hasUp(m,'rush78'))?4:3):4)+(ms.some(m=>hasUp(m,'secr')||hasUp(m,'sacs62'))?2:0));return Array.from({length:n},()=>d6())}
function upOrder(s, what) {
  const sq = mates(s), any = (k) => sq.some((m) => hasUp(m, k));
  let ld = (what==="LOCK ON"&&s.practice?1:0)-(s.duty&&["LOCK ON","RELOAD ORDNANCE"].includes(what)?1:0); const aafR = what === "ALL AHEAD FULL" || what === "BURN RETROS";
  if(what==='RELOAD ORDNANCE')ld+=Number(sq.some(q=>q.cls==='rtsloop'))-Number(sq.some(q=>q.cls==='rtcarrier'));
  if(what==='LOCK ON'&&sq.some(q=>q.cls==='rtmonitor'))ld--;
  if (aafR && any("arrest")) ld++;
  if(what==="RELOAD ORDNANCE"&&any("kg"))ld++;if (what === "RELOAD ORDNANCE" && any("autol")) ld++;
  if (what === "LOCK ON" && any("sfc")) ld++;
  const three = (aafR && any("eng")) || (what === "LOCK ON" && any("gunn")) || (what === "COME TO NEW HEADING" && any("trim"));
  return { ld, three };
}
function upDice(three) { const r = [d6(), d6()]; if (three) { r.push(d6()); r.sort((a, b) => a - b); r.length = 2; } return r; }
function inherited173(B,j,i){return (records[B.list]?.hulls?.[registerShip(B,j,i)]?.earned||[]).filter(k=>morph62[k])}
function premium29(B,j){if(!B.service||B.team||G.auto||LISTS[B.list]?.fac==='necrons')return 0;const R=records[B.list];if(!R)return 0;return B.units[j].ships.reduce((a,c,i)=>{if(LISTS[B.list]?.fac==='tyranids')return isEsc(c)&&i?a:a+inherited173(B,j,i).reduce((v,k)=>v+fee62(isEsc(c)?B.units[j].ships:[c],k),0);if(isEsc(c))return a;const v=R.hulls[registerShip(B,j,i)];return a+refitPrice29(costOf(B,c),v?.earned)},0)}
function refitPrice29(cost,ups){return Math.round(cost*(ups||[]).filter(k=>['ship','engine','weapon'].includes(UPS[k]?.cat)).length/10)}
function gatePrice(B,u,c){return costOf(B,c)*(G?.scen==='iyanden'&&B.team===DEF()&&B.list==='craftworld'&&u.web138?.5:1)}
function buildPts(B) { return B.units.reduce((a,u,j)=>a+clanPrice73(B,j,u.up?.find(k=>clans73[k])),0)+B.units.reduce((a,u,j)=>a+premium29(B,j),0)+((B.wings||B.pack)&&B.list==="crusade"&&B.cmd?15:0)+B.units.reduce((a, u) => a + u.ships.reduce((b, c) => b + gatePrice(B,u,c), 0) + torpCost(u) + upCost(u), 0) + (B.cmd ? cmdOf(B).pts : 0); }
function needCmd(B) { if(career111(B))return true; if (G?.scen === "clash") return false; const at = listOf(B).cmdAt ?? 750; return buildPts(B)-(B.cmd?cmdOf(B).pts:0)>=at; }
// what's wrong with a list, or ""
function ready27(r){const a=[...(r.types26||[])];if(r.loss27){for(const v of r.loss27){const i=a.lastIndexOf(v.c);if(i>=0)a.splice(i,1)}}else if(r.damage)a.splice(Math.max(0,a.length-(r.loss27?.length??Math.ceil(r.damage/(r.hit24||1)))));return a}
function diff27(r,u){const a=ready27(r);for(const c of u.ships){const i=a.indexOf(c);if(i<0)return null;a.splice(i,1)}return a}
function restore26(B){const R=records[B.list];if(!B.service||B.team||G.auto||!R)return 0;let added=0;
 for(const [j,u] of B.units.entries()){if(!isEsc(u.ships[0]))continue;const r=R.hulls[registerShip(B,j,0)];if(!r?.types26||r.back24)continue;const more=diff27(r,u);if(!more)continue;for(const c of more){if(u.ships.length>=(listOf(B).esc?.[1]||6))break;u.ships.push(c);if(buildPts(B)>LIMIT_(B.team)||u.up?.some(k=>upWhy(B,j,k))){u.ships.pop();continue}added++}}
 return added}
// Work on a copy at Resume, never on the stored commissioning register.
// Return the largest legal detachment we find. Never bypass fleet-specific rules.
function readyFleet66(R,borrow=true,returning=true){
 // A completed dock job is not a free ship. Reconsider the actual registered
 // group, including any accompanying hulls it needed to satisfy its ratio.
 if(returning&&R.origin31&&Object.values(R.hulls).some(r=>r.returned67||r.note==='Returned from dock')){
  const prior=readyFleet66(R,borrow,false),has=(b,id)=>b.units.some(u=>u.sq27===id||u.ids27?.includes(id)||u.extra25&&id==='reinforcement:'+u.extra25+':0');
  const ids=Object.keys(R.hulls).filter(id=>!has(prior,id)&&(R.hulls[id].returned67||R.hulls[id].note==='Returned from dock'));
  if(!ids.length)return prior;
  const roster=JSON.parse(JSON.stringify(R.roster27));
  for(const id of ids){const group=R.origin31.units.find(u=>u.sq27===id||u.ids27?.includes(id));
   if(group){if(isEsc(group.ships[0])){if((group.sq27||group.ids27[0])===id)roster.units.push({...group,sq27:id})}
    else {const i=group.ids27.indexOf(id);if(i>=0)roster.units.push({...group,ships:[group.ships[i]],ids27:[id]})}}
   else{const g=R.extra25?.find(q=>id==='reinforcement:'+q.id+':0');if(g)roster.units.push({ships:Array(g.count).fill(g.c),extra25:g.id})}
  }
  let best=prior;
  for(const source of [roster,{...roster,units:[...R.origin31.units,...roster.units.filter(u=>u.extra25)],adm:R.origin31.adm}]){
   const alt=readyFleet66({...R,roster27:source},borrow,false);
   if(!buildWhy(alt)&&ids.some(id=>has(alt,id))&&(buildWhy(best)||buildPts(alt)>buildPts(best)))best=alt;
  }
  return best;
 }
 const copy=v=>JSON.parse(JSON.stringify(v)),b=copy(R.roster27);bind27(b);
 const flag=b.units[b.adm?.u],slot=b.adm?.s;
 for(let j=b.units.length-1;j>=0;j--){const u=b.units[j];
  if(isEsc(u.ships[0])){
   const id=registerShip(b,j,0),r=R.hulls[id];if(!u.extra25)u.sq27=id;
   if(r?.back24)u.ships=[];
   else if(r?.types26){u.ships=ready27(r);if(u.extra25)u.ships=u.ships.slice(0,R.extra25?.find(q=>q.id===u.extra25)?.count||0)}
  }else for(let i=u.ships.length-1;i>=0;i--)if(R.hulls[registerShip(b,j,i)]?.back24){u.ships.splice(i,1);u.ids27?.splice(i,1);if(u===flag&&i<=slot)b.adm.s--}
  if(!u.ships.length)b.units.splice(j,1)
 }
 if(flag&&b.adm)b.adm.u=b.units.indexOf(flag);if(b.adm?.s<0)b.adm=null;fixAdm(b);
 if(!buildWhy(b))return b;
 // Test one or two omissions and escort trimming (bounds keep large registers cheap).
 let best=null,score=-1,attempts=0;const max=LIMIT_(0);
 function test(v){if(!v.units.length||attempts++>=100)return;
  fixAdm(v);let pts=buildPts(v);
  for(let t=0;t<24&&pts>max;t++){
   let j=-1,w=Infinity;v.units.forEach((u,i)=>{if(!isEsc(u.ships[0])||u.ships.length<=1)return;const c=u.ships.at(-1),price=costOf(v,c),d=(c==='edrone'?500:0)+Math.abs(price-(pts-max));if(d<w){w=d;j=i}});
   if(j<0)break;v.units[j].ships.pop();pts=buildPts(v)
  }
  if(pts>score&&!buildWhy(v)){best=v;score=pts}
 }
 test(copy(b));for(let i=0;i<b.units.length&&score<max&&attempts<100;i++)for(let j=-1;j<i&&score<max&&attempts<100;j++){
  const v=copy(b),u=v.units[v.adm?.u];v.units=v.units.filter((_,k)=>k!==i&&k!==j);if(v.adm)v.adm.u=v.units.indexOf(u);test(v)
 }
 if(!best&&borrow&&['hivefleet','gestating'].includes(b.list)){
  const roster=copy(R.roster27);
  for(const g of R.extra25||[]){
   if(g.c!=='edrone'||roster.units.some(u=>u.extra25===g.id))continue;
   roster.units.push({ships:Array(g.count).fill(g.c),extra25:g.id});
   const v=readyFleet66({...R,roster27:roster},false,false);if(!buildWhy(v))return v
  }
 }
 return best||b
}
function recover32(R,list){if(!R||R.origin31)return R?.origin31;if(R.draft32)return R.draft32;if(!R.roster27&&!Object.keys(R.hulls||{}).length)return null;
 const b=JSON.parse(JSON.stringify(R.roster27||{team:0,list,service:true,cmd:true,units:[],adm:{u:0,s:0}}));bind27(b);const known=new Set(b.units.flatMap(u=>[...(u.ids27||[]),u.sq27]));
 for(const [id,r] of Object.entries(R.hulls||{})){const [c,n]=id.split(':');if(!CLASSES[c]||!Number(n)||known.has(id))continue;
 if(isEsc(c)){const ships=r.types26||Array(r.size24||1).fill(c);if(ships.every(x=>CLASSES[x]))b.units.push({ships:[...ships],sq27:id,ids27:[id]})}else b.units.push({ships:[c],ids27:[id]})}
 if(!b.units.length)return null;bind27(b);if(!R.roster27){R.rebuild32=true;R.draft32=b;return b}R.origin31=b;return b}
function registry31(B,R){const base=recover32(R,B.list);if(!base||R.rebuild32)return '';if(B.list==='expedition'&&support66(base)!==support66(B))return 'Restore the registered supporting fleet';if(B.cmd&&B.adm&&B.units[B.adm.u]&&R.hulls[registerShip(B,B.adm.u,B.adm.s)]?.grants55?.some(k=>k===25||k===46||k===30))return 'Commander already aboard · choose another flagship';bind27(base);bind27(B);const ledger=new Map(),used=new Set();if(B.list==='expedition'&&(base.originRT??2)!==(B.originRT??2))return 'Restore the registered Warrant';const fit=u=>JSON.stringify([u.support66||'',u.tk||'', [...(u.up||[])].sort(),u.yard||null]);
 for(const [j,u] of base.units.entries())if(!u.extra25)for(const i of u.ships.keys()){if(i&&isEsc(u.ships[0]))break;ledger.set(registerShip(base,j,i),u)}
 for(const [j,u] of B.units.entries()){
 if(u.extra25){if(u.yard||u.tk||u.up?.length)return 'Use the registered reinforcement fit';const grant=R.extra25?.find(q=>q.id===u.extra25);if(!grant||u.ships.length>grant.count||u.ships.some(c=>c!==grant.c))return 'Check reinforcement register';continue}
 for(const [i,c] of u.ships.entries()){if(i&&isEsc(c))break;const id=registerShip(B,j,i),v=ledger.get(id);if(R.hulls[id]?.grants55?.includes(30)&&(u.ships.length>1||G.scen==='docks'||G.scen==='bait'||G.scen==='rear'||G.scen==='storm'||G.scen==='rescue'))return 'Daemonship · deploy alone in a field battle';if(!v||used.has(id))return id+' not registered · Sector → Register';used.add(id);if(fit(u)!==fit(v))return id+' · restore registered fit';if(isEsc(c)&&!diff27({types26:v.ships},u))return id+' · check escort roster';}}
 return ''}
function buildWhy(B) {
 if(B.list==='armageddon'){
  for(const u of B.units)if(u.ships.some(marine127)){
   if(!u.ships.every(marine127))return 'Seconded Marines need a separate squadron';
   if(u.up?.length||u.tk)return 'Seconded escorts cannot use Navy upgrades';
  }
  if(B.cmd&&marine127(B.units[B.adm?.u]?.ships[B.adm?.s]))return 'Admiral must embark on a Navy vessel';
  if(B.cmd&&!B.units.some(u=>u.ships.some(c=>!isEsc(c)&&!isFort(c))))return 'Admiral requires a Navy capital ship';
 }

 if(B.inq&&![0,1,2].includes(B.inq.rr))return 'Inquisitor · up to 2 rerolls';
 if(B.cmd&&!B.inq&&B.rank&&!commandMenu(B)[B.rank])return 'Choose a legal commander and rerolls';
 if(G.scen==='iyanden'&&B.team===DEF()&&B.list!=='craftworld')return 'Iyanden requires Craftworld Eldar';
 if(G.scen==='parol132'){
 if(B.team===ATK()&&B.list!=='greentide')return 'Green Tide pursues';
 if(B.team===DEF()){
 if(B.list!=='gothic')return 'Gothic Navy pursued';const keys=B.units.flatMap(u=>u.ships).filter(x=>isEsc(x)||x==='dauntless');const n=keys.reduce((a,c)=>a+costOf(B,c),0);if(!n||n>250)return 'Pursued: 1–250 pts of Dauntless or escorts';if(buildPts(B)-n>500)return 'Reserves: 500 pts maximum';}}

 if(G.scen==='daemon131'&&B.team===DEF()&&!['incursion','crusade13'].includes(B.list))return 'Chaos defends this blockade';
 if(G?.scen==='purge'&&B.team===ATK()&&!B.units.some(u=>u.ships.some(c=>!isEsc(c))))return 'Exterminatus needs a capital ship';
 if(G?.scen==='convoy'&&B.team===DEF()&&LISTS[B.list]?.fac==='tyranids')return 'Tyranids must attack in Convoy';
 if(G?.scen==='escalation'&&B.units.length<5)return 'Five divisions: field at least five units';
 if(B.team===1&&G.build&&!G.auto){const h=G.build.lists[0],cut=h.service&&records[h.list]?.cut11;if(cut&&buildPts(B)>LIMIT_(1)-cut)return 'Navy appeal · reduce enemy to '+(LIMIT_(1)-cut)+' pts'}
 if(B.service&&!B.team&&!G.auto){const R=records[B.list];if(R?.pending33)return 'Sector · finish appeals';const err31=registry31(B,R);if(err31)return err31;const ids=B.units.filter(u=>u.extra25).map(u=>u.extra25);if(new Set(ids).size!==ids.length)return 'Reinforcement already deployed';for(const [j,u] of B.units.entries())for(const [i,c] of u.ships.entries()){const id=registerShip(B,j,i),r=R?.hulls?.[id];if(i&&isEsc(c))continue;if(!i&&isEsc(c)&&r?.damage&&!r.back24&&(r.types26?!diff27(r,u):u.ships.length>r.size24-(r.loss27?.length??Math.ceil(r.damage/(r.hit24||1)))))return id+' · '+(r.loss27?.length??Math.ceil(r.damage/(r.hit24||1)))+' missing · reduce escort count or withdraw';if(r?.back24)return id+' withdrawn · remove for one battle';}}
  if(B.pack&&B.wings)return 'Choose one Chapter Tactic';
  const mineErr=limit46(B);if(mineErr)return mineErr;
  const pts = buildPts(B), esc = B.units.filter((u) => isEsc(u.ships[0])), escN = esc.reduce((a, u) => a + u.ships.length, 0);
  if (B.inq && (!hostOK(B) || !B.cmd || !ordos.includes(B.inq.ord))) return "Inquisition requires a Navy, Marine or Mechanicus host";
  if (!B.units.length) return "add some ships";
 if(G?.scen==='breaker'&&B.team===DEF()&&buildPts(B)<=650)return 'Defence · 651–850 pts plus five platforms';
 if(G?.scen==='docks'){const why=dock.error(B,ATK(),isBB);if(why)return why}
  if(G?.scen==='rescue'&&B.team===DEF()&&(!B.cmd||!B.adm||B.units[B.adm.u]?.ships.length!==1||isEsc(B.units[B.adm.u]?.ships[0])))return 'Rescue: commander on a lone capital ship';
  if(G?.scen==='rear'&&B.team===DEF()&&B.units.slice(1).reduce((a,u)=>a+u.ships.reduce((x,k)=>x+POINTS[k],0),0)<pts/4)return 'Rearguard: leave at least 25% in units after the first';
  for (const [j, u] of B.units.entries()) { if(u.tk&&!stores63(B,u).includes(u.tk))return 'Special torpedoes require eligible launchers · clear T';if(u.tk&&u.up?.includes('cwB'))return 'Remove special torpedoes before fitting bays';if(u.tk&&u.up?.includes('novaSwap'))return 'Remove special torpedoes before fitting nova';if(B.units.filter(v=>v.up?.includes('trial')).length>1)return 'One Experimental Ship only';const ks = u.up ?? [];if(ks.some(k=>['carrier5','spore5'].includes(k))&&ks.some(k=>['glands','discharge','spine','acid','acidS'].includes(k)))return 'Full bio-profile already specifies sides and thorax'; for (const k of ks) { const w = upWhy(B, j, k); if (w) return `${UPS[k]?.name ?? k}: ${w}`; } if (new Set(ks.map((k) => UPS[k]?.t==='boss'||morph62[k]||B.list==='expedition'&&u.ships.every(man)&&['engine','ship','weapon'].includes(UPS[k]?.cat)?k:UPS[k]?.cat)).size < ks.length) return "one refit of each kind, one crew skill, one Mark a ship"; }
  if (G?.scen === "clash") { const n = B.units.reduce((a, u) => a + u.ships.length, 0); if (n > 4) return "4 cruisers at most";
    if(B.units.some(u=>u.ships.some(c=>!SC().roster[B.team].includes(c)||POINTS[c]>185)))return 'Clash · cruisers up to 185 only';
    const enemy=G.build?.lists[1-B.team];if(enemy&&enemy.units.reduce((a,u)=>a+u.ships.length,0)!==n)return 'Clash · match cruiser counts'; if (B.cmd) B.cmd = false; }
  if(B.units.flatMap(u=>u.ships).filter(c=>c==='levi96').length>Math.floor(LIMIT_(B.team)/1500))return 'One Space Hulk per 1500 points';
  if(B.units.some(u=>u.ships.includes('levi96')&&u.ships.length>1))return 'Space Hulks move alone';
  if(B.units.some(u=>u.ships.includes('rok87')&&u.ships.length!==1))return 'Roks operate independently';
  if (pts > LIMIT_(B.team)) return `${pts - LIMIT_(B.team)} points over ${LIMIT_(B.team)}`;
  if (G?.scen === "bait" && B.team === DEF() && B.units[0] && B.units[0].ships.reduce((a, c) => a + POINTS[c], 0) > 250) return "the fleeing ship or squadron (your first) is 250 points at most";
  if (pts >= (listOf(B).cmdAt ?? 750) && !B.cmd) return `${listOf(B).cmdAt ?? 750} points or more: the fleet must take its commander`;
  if(G.scen==='iyanden'&&B.team===DEF()&&B.units.every(u=>u.web138))return 'Keep one unit on the table';
  if (B.units.some((u) => u.ships.some(isFort) && u.ships.length > 1)) return "the Blackstone Fortress can't join a squadron";
  if (G?.scen === "chance") {
    const all = B.units.flatMap((u) => u.ships), crs = all.filter((c) => !isEsc(c) && !isBB(c) && !isFort(c));
    if (all.some(isBB)) return "no battleships in a Chance Encounter";
    if (B.team === ATK()) {
      if (all.filter(isFort).length !== 1) return "the invaders are led by one Activated Blackstone Fortress";
      if (!crs.length) return "the invaders need at least one cruiser";
      if (!B.cmd || !isFort(B.units[B.adm?.u]?.ships[B.adm?.s] ?? "lunar")) return "the fleet commander rides the Fortress (★ on it)";
    } else {
      const flag = B.team === 0 ? all.filter((c) => c === "mars").length : crs.length ? 1 : 0;
      if (B.team === 0 && !flag) return "the patrol's flagship is a Mars battlecruiser";
      if (crs.length < 3) return "the patrol needs its flagship and two more cruisers";
      if (!B.cmd) return "the patrol's flagship must carry the fleet commander";
    }
  }
  // the fleet list's own limits: its ships, its ratios, its way of counting light cruisers
  if (G?.scen !== "clash" && !SC().roster) {
    const all = B.units.flatMap((u) => u.ships), Ls = listOf(B);
    if(['corsair','craftworld'].includes(B.list)&&pts>2000&&(!B.cmd||cmdOf(B).ld!==10))return 'Over 2000 · High Admiral or Dragon Prince required';
    if(['banisher','banishergk'].includes(B.list)&&B.cmd&&all.some(isBB)&&!isBB(B.units[B.adm?.u]?.ships[B.adm?.s]||'lunar'))return 'Master Daemonhunter must lead from the battleship';
    if(B.list==='crusade'&&B.units.reduce((a,u)=>a+(u.up?.includes('wingDeck')?u.ships.length:0),0)*2>all.filter(h=>h==='smstrike').length)return 'At most half of Strike Cruisers can use variant decks';
    if(['expedition','kabal5','corsair','craftworld'].includes(B.list)&&esc.some(u=>u.ships.filter(h=>CLASSES[h].hp===2).length>4))return 'Four two-hit escorts per squadron maximum';
    const bad=checkReserve(B);if(bad)return bad;const off = all.find((c) => !reservePool(B).includes(c)&&!Ls.ships.includes(c) && !isFort(c)); if (off && G?.scen !== "chance") return `the ${CLASSES[off].title} isn't in the ${Ls.name} list`;
    const n = { bb: 0, gc: 0, bc: 0, hc: 0, cr: 0, lc: 0, vc: 0, esc: 0, fort: 0, rtx: 0, rtf: 0, cv: 0, rok:0, levi:0, cls: {} }; for (const c of all) { n[kindOf(c)]++; n.cls[c] = (n.cls[c] ?? 0) + 1; }
    n.extraNova=B.units.filter(q=>q.up?.includes("novaSwap")).reduce((a,u)=>a+u.ships.length,0);if(B.list==='bakka'&&novaN(n)>Math.ceil(pts/500))return 'One nova cannon ship per 500 points or part';const w = Ls.rule(n, pts, B); if (w) return w;
    if ((Ls.fac ?? (Ls.side ? "chaos" : "imperial")) === "chaos" && B.cmd && B.adm && B.units[B.adm.u]) {
      const top = Math.max(...B.units.flatMap((u,j)=>u.ships.map((c,i)=>isEsc(c)||B.service&&!B.team&&!G.auto&&records[B.list]?.hulls?.[registerShip(B,j,i)]?.grants55?.includes(30)?0:costOf(B,c)))), on = B.units[B.adm.u].ships[B.adm.s];
      if (on && costOf(B, on) < top && !isFort(on)) return "the Chaos Lord rides the most expensive capital ship (★ on it)";
    }
  }
  const [eMin, eMax] = (G?.scen === "clash" ? null : listOf(B).esc) ?? [2, 6];
  for (const u of esc) if (u.ships.length > eMax) return `an escort squadron is ${eMax} ships at most`;
  if (!(B.list==="greentide"&&escN===1)&&(escN > 1 || eMin > 2 || listOf(B).fac==="necrons")) for (const u of esc) if (u.ships.length < eMin) return `escorts go in squadrons of ${eMin} to ${eMax}${eMin === 2 && listOf(B).fac!=="necrons" ? " (a lone escort only if it's your only one)" : ""}`;
  for (const u of B.units) if (!isEsc(u.ships[0]) && u.ships.length > (isBB(u.ships[0]) ? 3 : 4)) return "too many ships in one capital squadron";
  if (B.cmd && !B.units.some((u) => u === B.units[B.adm?.u] && (escortFlag80(B)||!isEsc(u.ships[0])))) return "pick a capital ship for your commander (★)";
  return "";
}
function escortFlag80(B){return !B.inq&&(['gothic','armageddon','bastion','bakka','greentide'].includes(B.list))}
function chief80(s,c){if(c.career)return c.add||s.shadow5||s.faction==="orks"?Math.min(10,s.crew80+c.add+Number(!!c.free79)):c.ld;return s.shadow5?Math.min(10,s.crew80+2):s.faction==='orks'?Math.min(10,s.crew80+Number(!!c.free79)):c.ld}
function transfer80(s){
 const c=G.cmd[s.team],old=c.ship;if(s===old)return;
 const flag=old.cmd;old.cmd=null;old.ld=old.crew80;s.cmd=flag;c.ship=s;
 c.aboard=flag.aboard=s.name;c.ld=flag.ld=s.ld=chief80(s,flag);
 const fee=(flag.clanFee73||0)+(old.pack||old.wings?15:0);old.pts-=fee;s.pts+=fee;
 for(const u of [old.unit,s.unit])u.pts=u.ships.reduce((n,q)=>n+shipPts(q),0);
 if(!s.team&&!G.auto)G.composition=profile(G.ships.filter(q=>!q.team),shipPts);
}
async function flags80(B){
 const c=G.cmd[B.team],old=c?.ship;
 if(!old||B.service||B.inq||['chance','clash'].includes(G.scen)||['harvest','hivefleet','gestating','vanguard4'].includes(B.list)||old.crew80==null)return;
 const row=B.units[B.adm?.u];if(!row||row.up?.some(k=>k==='undiv'||clans73[k]||UPS[k]?.t==='boss'))return;
 const pool=[];
 for(const s of G.ships){if(s.team!==B.team||s===old||s.cmd||s.ally66||s.fixed||s.defence||s.transport||s.unit.cryptek||s.slot80==null||s.escort&&!escortFlag80(B)||s.escort&&s!==s.unit.ships[0]||s.escort&&old.unit===s.unit)continue;
 const adm={u:s.slot80,s:s.unit.ships.indexOf(s)},u=B.units[adm.u];if(u?.ships[adm.s]!==s.cls||u.up?.includes('ghost53')||u.up?.some(k=>clans73[k]))continue;
 if(buildWhy({...B,adm}))continue;pool.push(s)}
 if(!pool.length)return;
 pool.sort((a,b)=>a.crew80-b.crew80||b.pts-a.pts);
 if(isAI(B.team)){if(old.faction!=='orks'&&pool[0].crew80<old.crew80)transfer80(pool[0]);return}
 const line=s=>`${s.name} · ${s.escort?'escort':short(s.cls)}\nLd ${s.crew80} → ${chief80(s,c)}`;
 for(let i=0;;i=(i+1)%pool.length){const s=pool[i],v=await ask({title:c.title+' · choose flagship',body:'★ '+line(old)+'\n'+(i+1)+'/'+pool.length+' · '+line(s),yes:'TRANSFER',no:'KEEP ★',alt:pool.length>1?'NEXT SHIP':''});if(v==='alt')continue;if(v===true)transfer80(s);break}
 say(c.title+' · '+c.ship.name,'Leadership '+c.ld)
}

function fixAdm(B) {
  const ok = B.adm && B.units[B.adm.u] && !(B.list==='armageddon'&&marine127(B.units[B.adm.u].ships[B.adm.s])) && (escortFlag80(B)||!isEsc(B.units[B.adm.u].ships[0])) && B.adm.s < B.units[B.adm.u].ships.length;
  if (ok) return;
  let best = null; B.units.forEach((u, i) => { if (isEsc(u.ships[0])&&!escortFlag80(B)) return; u.ships.forEach((c, j) => { if(B.list==='armageddon'&&marine127(c))return; if (!best || POINTS[c] > POINTS[B.units[best.u].ships[best.s]]) best = { u: i, s: j }; }); });
  B.adm = best;
}
// the default 980-point lists, one per faction: they load first, and any of it can be changed
function ownerFleet(team,list,page=1){
 if(list==='greentide')return ownerOrks(team);
 const unit=(c,n=1,...up)=>({ships:Array(n).fill(c),up});
 const preset=(units,rank=0)=>({units,rank,team,list,owner:page,cmd:true,adm:{u:0,s:0}});
 if(list==='kabal5'&&page===4)return {...preset([unit('burn5'),unit('hook5',3),unit('hook5',3),unit('fang5',4),unit('spike5',5)]),extra5:true};
 if(list==='kabal5')return page===2?preset([unit('fiend5'),unit('gaze5',1,'witch5'),unit('gaze5',1,'witch5'),unit('fang5',6),unit('spike5',3)]):{...preset(page===3?[unit('fiend5',1,'incubi5'),unit('bleak5',1,'witch5','dracon5'),unit('fang5',3),unit('hook5',4)]:[unit('burn5'),unit('hook5',4),unit('fang5',4),unit('fang5',3),unit('spike5',5)]),extra5:true};
 if(list==='hivefleet')return {...preset([unit('charybdis',1,'carrier5'),unit('charybdis',1,'carrier5'),unit('duct5',4),unit('edrone',6),unit('edrone',6)]),cmd:false,adm:null};
 if(list==='gestating')return preset([unit('scylla',1,'spore5'),unit('scylla',1,'spore5'),unit('guardian',1,'guard5'),unit('guardian',1,'guard5'),unit('guardian',1,'guardT5'),unit('carnivore',1,'claws5'),unit('edrone',5),unit('edrone',5)]);
 if(list==='kororvesh')return {...preset([unit('custodian'),unit('emissary',2,'mine5'),unit('warden5',3),unit('protector')]),extra5:true};
 if(list==='vanguard4')return {...preset([unit('prowler',3),unit('prowler',3),unit('prowler',3,'vents4')]),cmd:false,adm:null};
 if(list==='dynasty')return preset([unit('cairn',1,'nightField','bloodNano'),...Array.from({length:2},()=>unit('shroud',1,'khopesh','cartouche',...(page===2?['warShell']:[]))),unit('dirge',2)]);
 if(list==='crusade13')return preset([unit('styx'),unit('devastation'),unit('inferno'),unit('murder'),unit('iconoclast',4)],3);
 if(list==='crusade')return {...preset([...Array.from({length:3},()=>unit('smstrike',1,'secondShield')),...Array.from({length:2},()=>unit('smstrike',1,'secondShield','wingDeck')),unit('nova')],2),command45:true,wings:true};
 if(list==='bakka')return preset([unit('victory'),unit('tyrant',1,'novaSwap','longT'),unit('dauntless'),unit('dauntless'),unit('sword',3)],4);
 if(list==='gothic')return preset([unit('mars'),unit('lunar'),unit('tyrant',1,'longT'),unit('dauntless',1,'dauntFish'),unit('cobra',4),unit('firestorm',2)],2);
 if(list==='explorator')return page===2?preset(Array.from({length:4},()=>unit('mlunar',1,'novaSwap'))):preset([unit('mdictator'),unit('mtyrant',1,'longT','novaSwap'),unit('mtyrant',1,'longT','novaSwap'),unit('nova',4)],1);
 if(!['corsair','merchantfleet'].includes(list))return null;
 return {team,list,owner:true,cmd:true,adm:{u:0,s:0},units:list==='corsair'?[unit('eclipse'),unit('nightshade',5),unit('hemlock',4),unit('aconite',4)]:[unit('explorer4'),unit('hero4'),unit('hero4'),unit('hero4'),unit('messenger4'),unit('orca4',3)]};
}
function ownerOrks(team){return {team,list:'greentide',owner:true,mek:true,cmd:true,adm:{u:0,s:0},units:[{ships:['dethdeala'],up:['kp','kffBig']},...Array.from({length:3},()=>({ships:['basha'],up:['kff']})),{ships:['zzons']},{ships:['dominator']}]}}
function defaultBuild(team, list, full=false) {if(!list&&G.scen==='iyanden')return defaultBuild(team,team===DEF()?'craftworld':'hivefleet',true);
 if(!list&&G.scen==='navigate'&&team===DEF())return defaultBuild(team,team?'incursion':'gothic',true);
 if(!list&&G.scen==='parol132'){const d=team===DEF();return {team,list:d?'gothic':'greentide',cmd:true,adm:{u:d?2:0,s:0},units:d?['dauntless','dauntless','dictator','dictator'].map(c=>({ships:[c]})):[{ships:['killkroozer']},{ships:['killkroozer']},{ships:Array(5).fill('onslaught')}]}}

 if(!list&&G.scen==='daemon131'){
 const def=team===DEF();return {team,list:def?'incursion':'gothic',cmd:def,adm:def?{u:0,s:0}:null,units:def?[{ships:['devastation']},{ships:['carnage']},{ships:['carnage']},{ships:['murder']},{ships:['idolator','idolator','infidel']}]:[{ships:['lunar']},{ships:['gothic']},{ships:['sword','sword','sword','sword']}]}}

 if(!list&&['fleet','domination','purge','strike','escalation'].includes(G?.scen))return defaultBuild(team,team?'incursion':'gothic',true);
 if(!list&&['breaker','spaceport'].includes(G?.scen)){
   if(team===ATK())return defaultBuild(team,team?'incursion':'gothic',true);
   // Reproducible 850-point force rather than generating thousands of random builds on the menu press.
   const B={team,list:team?'incursion':'gothic',cmd:true,adm:{u:0,s:0},units:[]};
   const capitals=team?['devastation','carnage','murder','slaughter']:['dictator','dominator','lunar','tyrant'];
   const esc=team?['iconoclast','infidel','idolator']:['cobra','sword','firestorm'];
   for(const c of capitals)for(const d of capitals)for(const e of capitals){
     B.units=[capitals[0],c,d,e].map(h=>({ships:[h]}));
     for(let rank of [0,1])for(let count of [0,2,3,4])for(let i=0;i<esc.length;i++){
       B.rank=rank;B.units.length=4;if(count)B.units.push({ships:Array(count).fill(esc[i])});if(buildPts(B)===850&&!buildWhy(B))return B;
     }
   }
   return aiBuild(850,team)
 }
 if(!list&&G?.scen==='docks')return dock.fleet(team,ATK());
 if(list==='kabal5')return {...ownerFleet(team,list,3),owner:0,full};
 if(list==='dynasty'&&full){return {...ownerFleet(team,list),owner:0,full:true}} 
  if(full && LIMIT_(team)===1000 && LISTS[list]?.def && !SC().roster && !['chance','clash'].includes(G?.scen)) {const b=fullMuster(defaultBuild(team,list));if(list==='merchantfleet')b.units[1].up=['tigerHero'];if(list==='gestating')b.units[4].ships=['prowler'];if(list==='craftworld'){b.units[4].ships.pop();b.rank=2;b.units[0].up=['cwB'];b.units[1].up=['cwL','cwB'];b.units[2].up=['cwB'];b.units[3].up=['cwL']}return b}
  if (list && LISTS[list]?.def && (!SC().limits || LIMIT_(team)===1000 && !SC().roster) && G?.scen !== "clash" && G?.scen !== "chance") return { team, list, cmd: true, units: LISTS[list].def.map(sh=>({ships:[...sh],...(list==='gestating'&&sh[0]==='scylla'?{up:['spore5']}:{})})), adm: { u: 0, s: 0 } };
  if (G?.scen === "chance") return chanceBuild(team);
  if (!list && (G?.scen==="assault"||missions[G?.scen]&&LIMIT_(team)===1000)) return defaultBuild(team,team?"incursion":"gothic");
  if (SC().limits) return aiBuild(LIMIT_(team), team);
  if (G?.scen === "clash") return team ? { team: 1, cmd: false, units: [{ ships: ["carnage"] }, { ships: ["carnage"] }, { ships: ["carnage"] }], adm: null } : { team: 0, cmd: false, units: [{ ships: ["lunar"] }, { ships: ["lunar"] }, { ships: ["lunar"] }], adm: null };
  return team ? { team: 1, list: "incursion", cmd: true, units: [{ ships: ["desolator"] }, { ships: ["murder"] }, { ships: ["murder"] }, { ships: ["slaughter"] }, { ships: ["idolator", "infidel", "infidel"] }], adm: { u: 0, s: 0 } }
    : { team: 0, list: "gothic", cmd: true, units: [{ ships: ["mars"] }, { ships: ["dominator"] }, { ships: ["lunar"] }, { ships: ["lunar"] }, { ships: ["cobra", "cobra", "cobra", "cobra"] }], adm: { u: 0, s: 0 } };
}
// Chance Encounter's starting lists (my picks): the Fortress with two cruisers and two escorts, 1230 of 1250;
// the patrol: Imperial Mars, Lunar, Dominator, Dictator and two Cobras, 950; Chaos Devastation flagship, two Murders,
// a Carnage, a Slaughter and an Idolator, 970 of 1000 (Chaos has no battlecruiser here: its dearest cruiser leads)
function chanceBuild(team) {
  const B = team === ATK()
    ? { team, cmd: true, units: [{ ships: ["blackstone"] }, ...(team ? [{ ships: ["murder"] }, { ships: ["carnage"] }, { ships: ["infidel", "infidel"] }] : [{ ships: ["lunar"] }, { ships: ["dominator"] }, { ships: ["cobra", "cobra"] }])], adm: { u: 0, s: 0 } }
    : { team, cmd: true, units: team ? [{ ships: ["devastation"] }, { ships: ["murder"] }, { ships: ["murder"] }, { ships: ["carnage"] }, { ships: ["slaughter"] }, { ships: ["idolator"] }] : [{ ships: ["mars"] }, { ships: ["lunar"] }, { ships: ["dominator"] }, { ships: ["dictator"] }, { ships: ["cobra", "cobra"] }], adm: { u: 0, s: 0 } };
  return B;
}
// the table's mind picks a Chaos list as near your points as it can, never over 1000
function aiBuild(target, team = 1) {
  if (G?.scen === "chance") return chanceBuild(team);
  let best = null, bd = 1e9;
  const big = team ? "desolator" : "mars", crs = team ? ["murder", "carnage", "slaughter", "devastation"] : ["lunar", "dominator", "dictator"], esc = team ? ["idolator", "infidel"] : ["cobra", "cobra"];
  for (let i = 0; i < 3000; i++) {
    const units = [];
    if (G?.scen === "bait" && team === DEF()) units.push({ ships: Math.random() < .5 ? [crs[Math.floor(Math.random() * crs.length)]] : [esc[0], esc[1], esc[0]].slice(0, 2 + Math.floor(Math.random() * 2)) });
    if (Math.random() < .6) units.push({ ships: [big] });
    const nc = Math.floor(Math.random() * 5);
    for (let k = 0; k < nc; k++) units.push({ ships: [crs[Math.floor(Math.random() * crs.length)]] });
    const ne = Math.random() < .75 ? 2 + Math.floor(Math.random() * 5) : 0;
    if (ne) { const sq = []; for (let k = 0; k < ne; k++) sq.push(Math.random() < .4 ? esc[0] : esc[1]); if (ne > 4 && Math.random() < .5) { units.push({ ships: sq.slice(0, Math.ceil(ne / 2)) }); units.push({ ships: sq.slice(Math.ceil(ne / 2)) }); } else units.push({ ships: sq }); }
    if (!units.some((u) => !isEsc(u.ships[0]))) continue;
    const B = { team, units, cmd: false };
    B.cmd = needCmd(B) || buildPts(B) + 50 <= target + 5;
    fixAdm(B);
    const p = buildPts(B); if (p > LIMIT_(team) || buildWhy(B)) continue;
    const d = Math.abs(p - target) + Math.random() * 3;
    if (d < bd) { bd = d; best = B; }
  }
  // cruisers of a kind fly as a squadron half the time
  const cr = best.units.filter((u, i) => !isEsc(u.ships[0]) && !isBB(u.ships[0]) && !(i === 0 && G?.scen === "bait" && team === DEF()));
  if (cr.length >= 2 && Math.random() < .5) { cr[0].ships.push(...cr[1].ships); best.units.splice(best.units.indexOf(cr[1]), 1); }
  best.adm = null; fixAdm(best);
  // a couple of cheap refits with the points left over (never past the target)
  for (const k of ["turret", "logic", "autol"]) { let n = 0; for (const [j, u] of best.units.entries()) { if (n >= 2 || u.up || upWhy(best, j, k)) continue; u.up = [k]; if (buildPts(best) > target || buildWhy(best)) delete u.up; else n++; } }
  return best;
}
// a finished list becomes a fleet: names, squadrons, the commander's ship
function fleetOf(B) {
  const used = new Set(), name = (c) => { const n = (NAMES[c] ?? []).find((x) => !used.has(x)); const v = n ?? `${short(c)} ${used.size + 1}`; used.add(v); return v; };
  const units = B.units.map((u,j) => { const ships = u.ships.map((c) => [c, name(c)]); const kinds = [...new Set(u.ships.map(short))];
    return { name: ships.length > 1 ? `${kinds.length > 1 ? (isEsc(u.ships[0]) ? "Escort" : "Cruiser") : kinds[0]} squadron` : ships[0][1], ships, rankFits111:career111(B)?B.awards111?.filter(a=>a.j===j):null, slot80:j, web138:u.web138, ids:u.ships.map((c,i)=>registerShip(B,j,i)),claim:u.claim,support66:u.support66,yard:u.yard,tk: u.tk, up: u.up }; });
  const cmd = B.cmd && B.adm ? { ...cmdOf(B), clanFee73:clanPrice73(B,B.adm.u,B.units[B.adm.u].up?.find(k=>clans73[k])), aboard: units[B.adm.u].ships[B.adm.s][1] } : null;
  const seen = {}; for (const u of units) if (u.ships.length > 1) { seen[u.name] = (seen[u.name] || 0) + 1; if (seen[u.name] > 1) u.name += ` ${["", "I", "II", "III", "IV"][seen[u.name]] ?? seen[u.name]}`; }
  return { pack:B.list==="crusade"&&B.cmd&&B.pack&&!B.wings,wings:B.list==="crusade"&&B.cmd&&B.wings,service:B.service,ldFirst:B.ldFirst,side: sideOf(B), cmd, units, list: B.list };
}
const SIZES = {falchion:[.17,.1,.44],nhavoc:[.17,.1,.44],viper:[.17,.1,.44],emperor:[.77,.63,1.31],oberon:[.72,.61,1.27],retribution:[.63,.56,1.29],apocalypse:[.69,.64,1.32],despoiler:[.86,.58,1.35],pk102:[.9,.6,1.4],levi96:[1,.85,1.16],rok87:[.51,.45,.51],grunt:[.28,.21,.44],trader62:[.42,.26,.76],defender62:[.26,.17,.44],fiend5:[.32,.32,.8],bleak5:[.32,.32,.8],burn5:[.32,.32,.8],gaze5:[.32,.32,.8],hook5:[.17,.17,.38],fang5:[.17,.17,.38],spike5:[.17,.17,.38],warden5:[.17,.17,.36],duct5:[.18,.18,.36],victory:[.55,.55,1.22],styx:[.4,.4,.96],inferno:[.4,.4,.93],hammer74:[.55,.48,1.12],gorbag:[.68,.6,1.42],slamblasta:[.68,.58,1.4],dethdeala:[.64,.64,1.38],basha:[.38,.38,.82],zzons:[.18,.18,.38], pylon:[.31,.31,.31], charybdis: [.5, .3, 1.12], scylla: [.32, .2, .82], prowler: [.32, .2, .82], carnivore: [.32, .2, .82], guardian: [.32, .2, .82], kraken: [.2, .12, .46], vdrone: [.18, .1, .44], edrone: [.18, .1, .44], voidstalker: [.48, .5, 1.12], supernova: [.36, .42, .92], eclipse: [.32, .38, .82], shadow: [.32, .38, .82], aurora: [.26, .32, .66], solaris: [.26, .32, .66], hellebore: [.18, .22, .44], aconite: [.18, .22, .44], nightshade: [.16, .2, .4], hemlock: [.16, .2, .4], inqcruiser: [.32, .18, .82], blackship: [.46, .26, 1.12], gkbarge: [.46, .24, 1.12], gkstrike: [.3, .17, .78], gknova: [.18, .1, .44], gkgladius: [.18, .1, .44], gkhunter: [.17, .1, .44], rtbrig: [.28, .17, .72], rtgalleon: [.32, .19, .8], rtgcarrier: [.32, .19, .8], rtgrandbay:[.36,.21,.92], rtgrand: [.36, .21, .92], rtline: [.44, .25, 1.1], rtconveyor: [.5, .26, 1.1], rtcarrack: [.3, .17, .7], rtcarrier: [.19, .11, .46], rtmonitor: [.19, .11, .46], rtsloop: [.16, .1, .4], rtcaravel: [.15, .09, .38], rtcutter: [.17, .1, .42], custodian: [.5, .22, 1.08], protector: [.34, .16, .8], emissary: [.3, .14, .7], castellan: [.18, .09, .42], mretribution: [.46, .24, 1.12], mendeavour: [.24, .14, .64], mendurance: [.24, .14, .64], mdefiant: [.24, .14, .64], cairn: [.5, .22, 1.1], reaper:[.48,.18,.94],scythe: [.4, .14, .8], shroud: [.3, .12, .64], jackal: [.2, .08, .42], dirge: [.16, .07, .38], repulsive: [.36, .2, .92], fanatic: [.26, .15, .68], schismatic: [.24, .14, .66], heretic: [.26, .15, .66], havoc: [.18, .1, .42], killkroozer: [.34, .2, .86], terrorship: [.34, .2, .86], kroolboy: [.46, .26, 1.1], savage: [.18, .11, .42], onslaught: [.18, .11, .42], ravager: [.18, .11, .42], brute: [.17, .1, .4], smbarge: [.46, .24, 1.12], smstrike: [.3, .17, .78], vanguard: [.3, .17, .74], gladius: [.18, .1, .44], hunter: [.17, .1, .44], nova: [.18, .1, .44], transport: [.19, .11, .36], silo: [.15, .1, .15], msilo: [.15, .1, .15], abase: [.18, .08, .18], otorp: [.3, .14, .3], wplat: [.3, .14, .3], lplat: [.3, .14, .3], sysesc: [.17, .1, .42], dmon: [.2, .12, .44], endeavour: [.24, .14, .64], dauntless: [.24, .14, .66], sword: [.17, .1, .44], firestorm: [.17, .1, .44], iconoclast: [.17, .1, .4], blackstone: [.62, .34, .62], mars: [.38, .2, .98], desolator: [.46, .24, 1.12], cobra: [.17, .1, .44], idolator: [.18, .1, .44], infidel: [.18, .1, .42] };
const flightDirections=["front","left","right","rear"];
const arcsOf = (w) => w.bays?flightDirections:w.arcs || [w.arc];
const mountOf = (w) => w.mount || ARM[w.arc];
// the nova cannon's template (core s.14): 5cm across, a 1.2cm hole, meters
const NOVA_R = 2.5 * CM, NOVA_HOLE = .6 * CM;

// ---- sounds
const S = {
  klaxon: "cdn/value.7a2324b740ee4c0a3a041c5da9b65b08ddf0998ddd87b5b7afacfe5b03a873e6.mp3",
  rail:'cdn/sfx-electromagnetic-rail-accelerator-humming-then-ultrafast-metallic-zip.mp3',
  whip:'cdn/sfx-alien-particle-whip-electric-crackling-snap-and-fading-buzz.mp3',
  plasma:'cdn/sfx-bubbling-organic-plasma-surge-hot-sizzling-whoosh.mp3',
  pulsar:'cdn/sfx-three-rapid-high-crystalline-laser-pulses.mp3',
  grav:'cdn/sfx-gravitic-missile-launcher-magnetic-whoom-rising-whine.mp3',
  eldar:'cdn/sfx-shimmering-crystalline-high-pitched-laser-harp-slicing-chimes.mp3',
  tau:'cdn/sfx-sleek-futuristic-ion-accelerator-electric-chirping-zip.mp3',
  necrons:'cdn/sfx-eerie-resonant-electric-lightning-surge-sizzling-arc.mp3',
  tyranids:'cdn/sfx-alien-organic-serpent-spitting-corrosive-liquid-sizzling-hiss.mp3',
  gun: "cdn/sfx-heavy-naval-cannon-broadside-volley-rolling-thunder.mp3",
  lance: "cdn/sfx-crackling-energy-lance-beam-discharge.mp3",
  boom: "cdn/sfx-huge-starship-reactor-explosion-deep-rumble.mp3",
  dice: "cdn/sfx-handful-of-dice-rolling-on-wooden-table.mp3",
  clank: "cdn/sfx-heavy-iron-hatch-door-clank.mp3",
  shield: "cdn/sfx-energy-shield-impact-electric-crackle.mp3",
  hit: "cdn/sfx-metal-hull-impact-explosion-clang.mp3",
  engine: "cdn/sfx-deep-starship-engine-thrust-rumble-whoosh.mp3",
  click: "cdn/sfx-brass-switch-click.mp3",
  warp: "cdn/sfx-warp-rift-tearing-open-demonic-roar.mp3",
  win: "cdn/sfx-cathedral-bells-victory-toll.mp3",
  torp: "cdn/sfx-torpedo-tubes-launch-hiss-and-rocket-whoosh.mp3",
  torphit: "cdn/sfx-torpedo-plasma-warhead-detonation-against-hull.mp3",
  turret: "cdn/sfx-rapid-point-defence-turret-autocannon-bursts.mp3",
  lose: "cdn/sfx-low-funeral-organ-chord.mp3",
  nova: "cdn/sfx-nova-cannon-firing-colossal-railgun-crack-and-rolling-thunder.mp3",
  implode: "cdn/sfx-gravitic-implosion-deep-bass-whump-and-shockwave-roar.mp3",
};
const play = (n, gain = 1, rate = 1) => { if (FORK) return; if(n==="klaxon"&&G){if(clock-(G.horn105??-10)<1.85)return;G.horn105=clock;} if(globalThis.bfgBench&&!globalThis.bfgBench.done)return;try { sound(S[n], undefined, { gain, rate }); } catch (e) {} };
function voiceOf(group,fallback){
 for(const s of group){const a=s?.from||s,f=a?.faction==='support'?LISTS[G.fleets?.[a.team]?.list]?.fac:a?.faction;
 if(['eldar','tau','tyranids','necrons'].includes(f))return f;
 if(f==='darkeldar')return 'eldar';}
 return fallback;
}
function batteryVoice(crew,kind,shots){
 const match=shots?.filter(({w})=>kind==='lance'?w.lance:kind==='torp'?w.torp:w.fp);
 for(const {w} of match||[]){const n=w.name.toLowerCase();if(n.includes('railgun'))return 'rail';if(n.includes('particle whip'))return 'whip';if(n.includes('bio-plasma'))return 'plasma';if(n.includes('pulsar'))return 'pulsar';if(n.includes('gravitic'))return 'grav';}
 return voiceOf(crew,kind);
}
function shadowNeed(t){return t.shadow5&&!t.dead&&!t.shieldsGone?G.tracking63?Math.min(6,2+(t.unit.track5?.size||0)):2:0}
function mark5(t,s){(t.unit.track5??=new Set()).add(s.unit);float(t,'SHADOW '+shadowNeed(t)+'+','#cf99ff')}
function evades5(t,origin){if(!shadowNeed(t)||d6()<shadowNeed(t))return false;if(origin)addBlast(t,origin);return true}
function filterField63(t,n,origin){let count=0;for(let i=0;i<n;i++)if(!evades5(t,origin))count++;return count}
function threat48(t,by){if(t.faction!=='necrons'||!G.alert||t.dead||by?.team==null||by.team===t.team)return;
 if(G.pending){const p=aaShadow(t);p.alert48=(p.alert48||0)+1}else G.alert[t.team]=Math.min(5,G.alert[t.team]+1);
}
function raidCrit48(t,v,a){threat48(t,a);return critRoll(t,v,a,true)}
const raidSaved=t=>!t.dead&&(t.braced?d6()>=(t.rh?2:4):t.rh&&d6()>=t.rh);
// XR Xenos 38,45: the veil and pylons are separate systems. Only War trades the veil away.
const powerHull67=s=>s.faction==='necrons'&&!s.escort&&['bb','cr','lc'].includes(s.kind);
const veil67=s=>s.cls==='shroud'&&!s.warShell&&!s.dead;
const hidden67=s=>veil67(s)&&s.sleep;
const pylons=s=>G.ships.some(q=>q.team===s.team&&alive(q)&&(q.cls==='shroud'||q.cls==='reaper')&&!q.noPylons&&q.hp>q.maxHp/2);
let music = null;

// ---- geometry
const fwd = (yaw) => [-Math.sin(yaw), -Math.cos(yaw)];
const right = (yaw) => [Math.cos(yaw), -Math.sin(yaw)];
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// the bearing of a point from a ship, radians: 0 dead ahead, + to starboard
function bearing(s, x, z) { const f = fwd(s.yaw), r = right(s.yaw), dx = x - s.x, dz = z - s.z; return Math.atan2(dx * r[0] + dz * r[1], dx * f[0] + dz * f[1]); }
function facingArmour(t,side){if(side==='rear'&&t.armorRear)return t.armorRear;if(side==='front'&&!t.dead&&!(t.defl&&t.crit?.prow))return t.armorFront??t.armor;return t.armor}
function thinArmour(t){return Math.min(t.armor,facingArmour(t,'front'),facingArmour(t,'rear'))}
function arcOf(rel) { const a = Math.abs(rel); return a <= Math.PI / 4 + 1e-4 ? "front" : a >= 3 * Math.PI / 4 - 1e-4 ? "rear" : rel < 0 ? "left" : "right"; }
// ranges are measured stem to stem (core s.1)
const distCm = (a, b) => Math.hypot(a.x - b.x, a.z - b.z) / CM;
const touching = (a, b) => !a.phase137&&!b.phase137&&Math.hypot(a.x - b.x, a.z - b.z) <= a.base + b.base + .03;
function segDist(ax, az, bx, bz, px, pz) { const dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz || 1; const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / l)); return Math.hypot(ax + dx * t - px, az + dz * t - pz); }
// ---- celestial phenomena (bfgxr core s.39-40). A piece: { kind: planet | moon | rocks | cloud | rift | ring, x, z,
// r (planets), a / b half length / half width and rot (fields, clouds, rifts), rin / rout and type (rings), well }
const terr = () => G?.terrain ?? [];
const isPlanet = (T) => T.kind === "planet" || T.kind === "moon";
const isRocks = (T) => T.kind === "rocks" || (T.kind === "ring" && T.type === "rocks");
const isCloud = (T) => T.kind === "cloud" || (T.kind === "ring" && T.type === "cloud");
const blocksLOS = (T) => isPlanet(T) || isRocks(T) || T.kind === "rift";
function tLocal(T, x, z) { const dx = x - T.x, dz = z - T.z, c = Math.cos(T.rot || 0), s = Math.sin(T.rot || 0); return [dx * c + dz * s, -dx * s + dz * c]; }
function inT(T, x, z, pad = 0) {
  if (isPlanet(T)) return Math.hypot(x - T.x, z - T.z) < T.r + pad;
  if (T.kind === "ring") { const d = Math.hypot(x - T.x, z - T.z); return d > T.rin - pad && d < T.rout + pad; }
  const [u, v] = tLocal(T, x, z); return (u / (T.a + pad)) ** 2 + (v / (T.b + pad)) ** 2 < 1;
}
const touchT = (T, s) => inT(T, s.x, s.z, s.base ?? 0);
// does a straight line cross a piece (exact: an ellipse is a circle in its own stretched space)
function crossT(T, ax, az, bx, bz, pad = 0) {
  if (isPlanet(T)) return segDist(ax, az, bx, bz, T.x, T.z) < T.r + pad;
  if (T.kind === "ring") return segDist(ax, az, bx, bz, T.x, T.z) < T.rout + pad && Math.max(Math.hypot(ax - T.x, az - T.z), Math.hypot(bx - T.x, bz - T.z)) > T.rin - pad;
  const [u1, v1] = tLocal(T, ax, az), [u2, v2] = tLocal(T, bx, bz), A = T.a + pad, B = T.b + pad;
  return segDist(u1 / A, v1 / B, u2 / A, v2 / B, 0, 0) < 1;
}
const pathCross = (pts, T, pad) => { for (let i = 1; i < pts.length; i++) if (crossT(T, pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1], pad)) return true; return false; };
const extent = (T) => isPlanet(T) ? T.r : T.kind === "ring" ? T.rout : Math.max(T.a, T.b);
function hulkWell115(s){return G.hasHulk96&&!s.low&&G.ships.find(q=>q!==s&&q.cls==='levi96'&&alive(q)&&!q.low&&distCm(s,q)<=5+10*(q.base+(s.base||0))+1e-6)}
function carry115(h,x,z,y){
 const a=wrap(h.yaw-y),c=Math.cos(a),b=Math.sin(a);
 for(const q of G.ships)if(q.orbit115===h){
  G.undo=null;
  if(!alive(q)||q.low||!alive(h)){q.orbit115=null;continue}
  const dx=q.x-x,dz=q.z-z;q.x=h.x+c*dx+b*dz;q.z=h.z+c*dz-b*dx;q.yaw=wrap(q.yaw+a);
  if(Math.abs(q.x)>HW||Math.abs(q.z)>HD){q.orbit115=null;q.off=q.disengaged=true;q.order=null;if(q.thing)destroy(q.thing);q.thing=null;q.tag.text='';say(q.name,'Carried off the table')}else float(q,'IN ORBIT','#84dfea');
 }
}
const wellOf = (s) => {const p=terr().find((T) => isPlanet(T) && Math.hypot(s.x-T.x,s.z-T.z)-(s.base??0)<=T.r+T.well);if(p||s.low||!G.hasHulk96)return p;const h=hulkWell115(s);if(h)return {x:h.x,z:h.z,kind:'Space Hulk',well:.5,r:h.base}};
const rockOf = (s) => terr().find((T) => isRocks(T) && touchT(T, s));
const cloudsOn = (s) => terr().filter((T) => isCloud(T) && touchT(T, s)).length;
// planets, asteroid fields, warp rifts and hulks block lines of fire (core s.34, s.39); a planet not to a ship on its
// template; inside one asteroid field, ships may fire at each other within 10cm
const blocked = (a, b) => (!!a.low !== !!b.low) || terr().some((T) => blocksLOS(T) && crossT(T, a.x, a.z, b.x, b.z) && !(isPlanet(T) && (touchT(T, a) || touchT(T, b))) && !(isRocks(T) && touchT(T, a) && touchT(T, b))) ||
  (G?.ships ?? []).some((h) => h.hulk && !h.gone && h !== a && h !== b && h.x !== undefined && segDist(a.x, a.z, b.x, b.z, h.x, h.z) < h.base * .8);
const d6 = () => 1 + Math.floor(Math.random() * 6);

// ---- state
let G = null;           // the battle
let FORK = null, COLLECT = null;   // the search's copy of the battle while it plays a candidate forward (searchPick)
let view = null, hud = null, fx = [], waits = [], clock = 0;
// which table this device is looking at: the main (high orbit) table, or the low orbit table
let tbl = "main", lastSel = -1;
function setTbl(t) { if (!G?.apl && !RP?.film?.low) t = "main"; if (tbl !== t) { tbl = t; cam.x = 0; cam.z = 0; play("click", .4, .7); } }
const TBL_C = () => tbl === "low" ? (LO.x0 + LO.x1) / 2 : 0, TBL_HW = () => tbl === "low" ? (LO.x1 - LO.x0) / 2 + .4 : HW;
let cam = { x: 0, z: 0, d: 1 }, tilt = -1.12, fov = 0.72, yaw = 0;

// leadership (bfgxr Appendix 4, Default column): a D6 per capital ship, one per escort squadron
const LD_TABLE = [6, 7, 7, 8, 8, 9];
// special orders (core s.7, Appendix 6)
const ORDERS = {
  brace: { name: "BRACE FOR IMPACT", tip: "4+ save · half guns and ordnance" },
  aaf: { name: "ALL AHEAD FULL", tip: "+4D6cm straight, no turns, half guns" },
  ctnh: { name: "COME TO NEW HEADING", tip: "a second turn, half guns" },
  retros: { name: "BURN RETROS", tip: "0 to half speed, turn at once, half guns" },
  lock: { name: "LOCK ON", tip: "no turns, re-roll every miss" },
  reload: { name: "RELOAD ORDNANCE", tip: "reload torpedoes, bays and mines" },
};
function orderHint(s,key){return key==='aaf'&&s.faction==='necrons'?'+D6×10 cm · turn every 20 cm · half guns':ORDERS[key].tip}
const HALVES = { aaf: 1, ctnh: 1, retros: 1 };
const ARM = { left: "port", right: "starboard", front: "prow" };

const isAI = (team) => !!FORK || team === 1 || !!G?.auto;
const alive = (s) => !s.dead && !s.off;
const onTable = (s) => !s.off && !s.gone && (!s.dead || s.hulk);
// a ship out of formation (core s.8) counts as no part of its squadron until it moves back within 15cm
const mates = (s) => s.out || s.solo ? [s] : s.unit.ships.filter((m) => alive(m) && !m.out);
const unitName = (s) => mates(s).length > 1 ? s.unit.name : s.name;
function crippled(s) { if(s.cls==='levi96')return false;return !s.escort && (s.hp <= s.maxHp / 2 || !!s.sleep); }
const hurt = (s) => s.scar66||!s.escort && s.hp <= s.maxHp / 2 && (s.entryHp23==null||s.hp<s.entryHp23||!!s.freshDamage23);   // crippled by damage alone: what victory points count
// ---- the xeno factions' own rules, each a branch on s.faction (Necrons, Tau, Eldar, Tyranids)
// Tau tracking systems: a Tau ship within a tracker's reach ignores the long-range right shift
const tracked = (m) => m.faction === "tau" && G.ships.some((o) => (o.track||o.cls==="messenger4") && !!o.low===!!m.low && !o.off && o.team === m.team && !o.dead && alive(o) && distCm(o, m) <= (o.track||10)+1e-6);
// turrets hit ordnance on 4+; Eldar sensors +1 (3+), Eldar ordnance stealthy -2 (6+ at worst)
const turNeed = (t, o) => Math.min(6, (t.faction === "eldar" ? 3 : t.faction === "orks" ? 5 : 4) + ((o?.from?.faction === "eldar"||o?.from?.faction==="darkeldar"||o?.from?.shadow5)&&o?.kind!=="mine" ? 2 : 0));
// a save past shields and brace: the Necron reactive hull (bracing replaces it with 2+)
function facSave(t, bypass) {
  if (t.faction === "necrons" && t.rh && !t.braced) return bypass ? 0 : t.rh;
  if (t.exo) return bypass ? 0 : 4;   // Tyranid bonded exo-plating (Kraken, Carnivore): a 4+ save, always
  return 0;
}
// Necron portals: S attacks, halved (rounded DOWN) by crippling or orders; others teleport once
const portN = (s) => s.faction === "necrons" ? Math.floor((s.portals ?? 0) / 2 ** halves(s)) : 1;
// start of a side's turn: Necron awakening (alert 1, +2 if the foe fields more points; each damaging attack +1, to 5;
// a sleeping capital ship wakes when its command Ld reaches 10/9/8/7/any at alert 1-5)
function instinct(s){
 const f=fwd(s.yaw),d=speedM(s),x=s.x+d*f[0],z=s.z+d*f[1];
 const hazard=!s.low&&terr().find(t=>['rocks','rift','gas','asteroids'].includes(t.kind)&&crossT(t,s.x,s.z,x,z,s.base));
 if(hazard)return ['retros',hazard];
 const nearest=a=>a.sort((a,b)=>distCm(s,a)-distCm(s,b))[0];
 const foes=G.ships.filter(t=>alive(t)&&t.team!==s.team&&!!t.low===!!s.low),t=nearest(foes),front=q=>arcOf(bearing(s,q.x,q.z))==='front';
 if(t&&front(t)&&distCm(s,t)<15&&!s.weapons.some(w=>w.bio))return ['board',t];
 if(t&&front(t)&&distCm(s,t)>60)return ['aaf',t];
 if(t&&s.escort&&arcOf(bearing(s,t.x,t.z))==='rear')return ['ctnh',t];
 const aim=foes.find(q=>front(q)&&s.weapons.some(w=>reach(s,w,q)));
 if(aim)return ['lock',aim];
 if(mates(s).some(needsLoad46))return ['reload',null];
 return ['return',nearest([...G.ships.filter(q=>alive(q)&&q.team===s.team&&q.syn&&!!q.low===!!s.low),...terr().filter(q=>!s.low&&q.kind==='planet')])];
}
function nodeLd47(n){return cmdLd(n,false,true)}
function targets47(n,units){return units.filter(s=>!s.control&&!mates(s).some(m=>m.crit.link)&&mates(s).some(m=>!!m.low===!!n.low&&distCm(m,n)<=n.syn+1e-6))}
function link47(n,s,roll=d6()+d6()){
 const ld=nodeLd47(n),ok=roll<=ld;
 say(n.name+' · '+(ok?'CONTROL':'LINK FAILED'),s.name+' · '+roll+' vs Ld '+ld);
 float(s,ok?'CONTROL '+roll:'FAILED '+roll,ok?'#8aeac7':'#ff9656');
 if(ok)for(const m of mates(s))m.control=true;
 return ok;
}
async function hiveOrders(team){
 const swarm=G.ships.filter(s=>s.team===team&&alive(s)&&s.faction==='tyranids');if(!swarm.length)return;
 const nodes=swarm.filter(s=>s.syn&&!s.crit.link).sort((a,b)=>nodeLd47(b)-nodeLd47(a));
 const units=swarm.filter(s=>mates(s)[0]===s).sort((a,b)=>(a.syn||0)-(b.syn||0));
 for(const m of swarm){m.control=false;m.instinct=null;m.goalBio=null;}
 let auto=isAI(team),last='Choose a unit before movement.';
 for(const s of units)if(s.vanguard4){const sq=mates(s),ld=s.escort?clamp(sq.reduce((a,m)=>a+(m.cls==='kraken'?2:1),0),6,10):Math.min(10,6+sq.length);for(const m of sq)m.ld=ld;const r=await test111(s,'Vanguard',2,()=>cmdLd(s));for(const m of sq)m.control=r.ok;say(s.name+' · Vanguard',r.v+' vs Ld '+r.ld)}
 for(const n of nodes){let i=0;
  for(;;){const picks=targets47(n,units);if(!picks.length)break;
   i%=picks.length+1;
   if(!auto){const s=picks[i];G.sel=G.ships.indexOf(s||n);
    const name=s?(s===n?'Self · ':mates(s).length>1?mates(s).length+' ships · ':'')+s.name:'End this node’s attempts';
    const ans=await ask({title:'Synapse · '+n.name+' · Ld '+nodeLd47(n),body:last+'\n'+name+(s?' · '+Math.round(distCm(n,s))+' cm':'')+'\nFailure ends this node only.',yes:s?'CONTROL':'STOP NODE',no:'NEXT',alt:'AUTO REST'});
    if(ans==='alt'){auto=true;i=0}else if(!ans){i++;continue}else if(!s)break;
   }
   const s=picks[i],ok=link47(n,s);last=s.name+(ok?' controlled.':' · link failed.');i=0;if(!ok)break;
  }
 }
 if(!isAI(team))G.sel=-1;
 for(const s of units){if(s.control||s.syn)continue;
 const [k,t]=instinct(s),bonus=k==='aaf'?thrustDice(s,mates(s)).reduce((a,b)=>a+b,0):0;
 for(const m of mates(s)){m.instinct=k;m.goalBio=t;if(!m.braced&&ORDERS[k]&&!ambushed(m)){m.order=k;m.aaf=bonus;if(k==='reload')reload46(m);}}
 say(s.name+' · INSTINCT',ORDERS[k]?.name??(k==='board'?'Close to board':'Return to hive'));float(s,'INSTINCT · '+k.toUpperCase(),'#ff9656');
 }
}
function hivePath(s,p){
 const t=s.goalBio,k=s.instinct;if(!k||!['return','board','retros'].includes(k)||moveRules(s).held5)return p;
 if(k==='board'&&t&&alive(t)){
 const r=s.base+t.base,dx=t.x-s.x,dz=t.z-s.z,a=Math.atan2(dz,dx);
 for(let i=0;i<32;i++){const theta=a+Math.ceil(i/2)*(i%2?1:-1)*Math.PI/16,q=pathFor(s,t.x-r*Math.cos(theta),t.z-r*Math.sin(theta));if(q.valid&&!q.off&&Math.abs(Math.hypot(q.x-t.x,q.z-t.z)-r)<.025)return q}
 }
 const f=fwd(s.yaw),d=moveRules(s).min;
 if(t){const q=pathFor(s,k==='retros'?2*s.x-t.x:t.x,k==='retros'?2*s.z-t.z:t.z);if(q.valid&&(k!=='return'||Math.hypot(q.x-t.x,q.z-t.z)<Math.hypot(s.x-t.x,s.z-t.z)))return q;}
 const q=pathFor(s,s.x+d*f[0],s.z+d*f[1]);return q.valid?q:p;
}
async function facTurn(team) {
  for(const s of G.ships)if(s.team===team){reset43(s);if(G.strike75)s.ready75=alive(s)&&touch75(s);s.warp43=false}
  await hiveOrders(team);
  if (!G.alert) { const pts = [0, 1].map((k) => G.ships.reduce((a,q)=>a+(q.team===k&&alive(q)?shipPts(q):0),0)); G.alert = [0,1].map(i=>1+Number(pts[1-i]>pts[i])*2+Number(G.ships.some(q=>q.team!==i&&alive(q)&&q.fortress))); }
  const sl = G.ships.filter((s) => s.team === team && s.sleep && powerHull67(s) && alive(s)); if (!sl.length) return;
  const a = G.alert[team], need = [0, 10, 9, 8, 7, 0][a], up = sl.filter((s) => s.reinforced47 || a >= 5 || cmdLd(s,false,true) >= need);
  const risen=[];
  for (const s of up) {
    if(!isAI(team)&&!s.reinforced47&&!await ask({title:'Awaken · '+s.name+'?',body:'Alert '+a+' · Ld '+cmdLd(s,false,true)+'\nRestore normal power. Ship VP doubles for the rest of the battle.',yes:'AWAKEN',no:'CONSERVE'}))continue;
    risen.push(s);s.sleep = false; s.woke = true; float(s, "AWAKENS", "#5dff8a"); }
  say(risen.length ? `Capitals awaken: ${risen.map((s) => s.name).join(", ")}` : "Necron capitals conserve power", `alert level ${a}: Ld ${a >= 5 ? "any" : need + "+"} wakes a ship · ${sl.length - risen.length} still conserve power (as crippled) · awake, a ship is worth double`);
}

function speedM(s) {if(s.cls==='rok87')return 1; return Math.max(crippled(s)&&hasUp(s,"energy")?15:0, s.speed - (s.crit.slow||0)*5 - (crippled(s) ? 5 : 0) - (s.crit.thrusters ? 10 : 0)) * CM; }
// a gas/dust cloud is a blast marker to every ship in contact with it (core s.39)
function clouds47(s){let n=G.wake55&&alive(G.wake55)&&G.wake55.team!==s.team&&distCm(G.wake55,s)<=15?1:0;if(!G.bio47)return n;
 for(const q of G.ships)if(q.team!==s.team&&q.faction==='tyranids'&&q.shields>0&&!q.shieldsGone&&!q.crit.spores&&alive(q)&&!!q.low===!!s.low&&touching(s,q))n++;return n}
const inBlast = (s) => !s.rh && (clouds47(s)>0||G.blasts.some((b) => Math.hypot(b.x - s.x, b.z - s.z) < s.base + BM + .00001) || (!s.spd&&cloudsOn(s)>0));
function shieldsNow(s) { if (s.dead || s.shieldsGone || s.crit.spores) return 0; if((hasUp(s,'kff')||hasUp(s,'kffBig'))&&s.fieldTurn!==G.turn){s.fieldTurn=G.turn;s.fieldRoll=d3()-1}let n = cystPower62(s,s.shields+(s.fieldRoll||0)); for (const b of G.blasts) if (Math.hypot(b.x - s.x, b.z - s.z) < s.base + BM + .00001) n--; return Math.max(0, n - clouds47(s) - (s.spd?0:cloudsOn(s))); }
// a radiation burst takes its interference off every ship's leadership for the turn (core s.40)
function scream62(s){if(!G?.scream62)return 0;let n=0;for(const q of G.ships)if(q.team!==s.team&&alive(q)&&!!q.low===!!s.low&&hasUp(q,'scream62')&&distCm(q,s)<=30&&++n===3)break;return n}
const ldNow = (s) => s.fortress ? 18 : Math.max(0, Math.min(10, s.ld + Number(s.cls==="emperor"||s.cls==="oberon") - Number(!!s.unit?.mixed80&&!s.unit.ships.some(q=>!q.dead&&q.cls.startsWith("gk"))) - aura66(s) - scream62(s) - (s.nightLoss||0) - (s.crit?.ldLoss||0) - (s.crit?.circuit||0) - s.bridge * 3 - (s.rh||s.spd?0:G?.rad ?? 0) - (G?.alertT && G.turn <= G.alertT && s.team === DEF() ? 1 : 0)));
// a squadron uses the best leadership among its ships (core s.8); escorts share one roll anyway
// Tyranid synapse: a ship within a synapse creature's range uses that creature's Ld (APPROX of synaptic control)
const synLd = (s) => s.faction !== "tyranids" || s.crit.link ? 0 : Math.max(0, ...G.ships.filter((o) => o.syn && !o.crit.link && !!o.low===!!s.low && o.team === s.team && alive(o) && (o === s || distCm(o, s) <= o.syn)).map(ldNow));
const unitLd = (s) => Math.max(G.subQuest===3&&!s.team&&G.cmd[0]?.ship&&alive(G.cmd[0].ship)&&distCm(s,G.cmd[0].ship)<=30?G.cmd[0].ld:0,ldNow(s), ...mates(s).map(ldNow), synLd(s));
// a command check: Under Fire -1 (blast markers on any squadron base), Enemy Contacts +1 (any enemy on special orders)
function mob44(s){return s.faction==='orks'&&s.escort&&mates(s).length>1&&!mates(s).some(m=>m.mobFail44===turnKey())}
function cmdLd(s,mob=false,personal=false,bonus=0) { if (s.fortress) return 18; const contacts = G.ships.some((q) => q.team !== s.team && !veil67(q) && !q.unit.ships.some(m=>alive(m)&&hasUp(m,'jam')) && alive(q) && (q.order || q.braced)); return Math.max(0, Math.min(10, (mob?Math.min(8,mates(s).length)+(hasUp(s,'axe73')?2:0):personal?ldNow(s):Math.max(unitLd(s), undivLd(s))) + (contacts ? (G.ships.some(q=>q.boon===5&&q.team===s.team&&alive(q)&&distCm(q,s)<=15)?1:0)+(pylons(s)?1:0)+(mates(s).some((m) => hasUp(m, "sensor")||hasUp(m,"array83")) ? 2 : 1) : 0) - ((mates(s).some(inBlast) || inBlast(s)) && !mates(s).some((m) => hasUp(m, "logic")) ? 1 : 0) - slaNear(s)+bonus)); }
// one order a turn for the whole squadron, before any of it moves; a fleet that failed a check takes none more this turn
const ambushed=s=>G.scen==='ambush'&&s.team===DEF()&&G.turn===1;
const canOrder = (s) => !s.phase137&& !s.standby136&&!s.charging&& !(s.noOrder66>=G.turn)&&s.braceMiss54!==G.turn&&!nightLocked(s)&& !(s.team&&G.turn<=G.surprise)&& (s.faction!=="tyranids"||s.control)&& !ambushed(s)&&!(s.rescue&&G.turn===1)&& !s.fortress && alive(s) && (!G.failed[s.team]||hasUp(s,"analyst")||mob44(s)) && s.jetLock!==G.turn && !grounded(s) && unitLd(s) > 1 && mates(s).every((m) => !m.order && !m.braced && !m.moved && !m.sailLeg && m.run43==null);
const cystPower62=(s,v)=>hasUp(s,'drive62')?v:impaired(s,v);
const impaired=(s,v)=>crippled(s)?Math.ceil(v*(hasUp(s,'energy')?.75:.5)):v;
function output(s,v,h){if(s.flaw===1||s.poor)h++;if(s.weak66!=null&&s.weak66===G.turn)h++;if(crippled(s)&&hasUp(s,'energy')){v=Math.ceil(v*.75);h--}if(HALVES[s.order]&&!s.braced&&hasUp(s,'track')){v=Math.ceil(v*.75);h--}return halve(v,h)}
const halves = (s) => (crippled(s) ? 1 : 0) + (HALVES[s.order]&&!hasUp(s,'tenacity62') || s.braced ? 1 : 0);
const halve = (v, n) => { for (let i = 0; i < n; i++) v = Math.ceil(v / 2); return v; };
const shipPts = (s) => ((s.pts ?? POINTS[s.cls]) + (s.cmd ? s.cmd.pts : 0)) * (s.woke && powerHull67(s) ? 2 : 1);   // an awakened Necron is worth double
function lose79(s){
 s.commandLost79=true;
 // A pending shadow must not touch shared references until the End phase.
 if(!G.ships.includes(s))return;
 if(s.unit?.cryptek&&s===s.unit.ships[0])s.unit.cryptek.rerolls=0;
 if(!s.cmd)return;
 const c=G.cmd?.[s.team];if(c?.ship===s&&!c.lost79){c.lost79=true;c.rerolls=0;c.ld=0;}
 s.cmd={...s.cmd,rerolls:0};
}
const fallen79=s=>s.cmd&&(s.dead||s.commandLost79||s.bridge)?s.cmd.pts:0;
// the fleet commander's re-roll: gone with a smashed bridge or the ship
const rerollOK = (team, s) => { if(s?.team===team&&s.unit?.cryptek?.rerolls&&alive(s))return true; const c = G.cmd[team];if(c&&s&&hasUp(s,'snake73')&&c.ship?.ups?.some(k=>clans73[k]&&k!=='snake73'))return false; return c && !s?.ally66 && !(G.subQuest===7&&!team&&s&&distCm(s,c.ship)>30)&& c.rerolls > 0 && alive(c.ship) && !c.ship.bridge && !c.ship.crit.monument && (c.ship.rh || !G.rad || !s || s === c.ship || mates(s).includes(c.ship)); };

function newGame() {
  for (const t of having("label")) destroy(t);
  fx = []; waits = []; cam.shake = 0; cam.d=1; cam.x = 0; cam.z = 0; tbl = "main";
  G = { deal: DEAL, ships: [], units: [], blasts: [], salvos: [], aim: false, combine: true, failed: [false, false], actor: 0, turn: 1, first: 0, phase: "intro", sel: -1, log: [], dice: [], busy: false, introT: 0, result: "", kills: 0, losses: 0, prompt: null, cmd: [null, null], dep: null, undo: null, riftBorn: clock, riftShut: 0,
    waves: [], craftPick: 0, wsel: null, terrain: [], sun: null, effects: { flares: 0, bursts: 0, flareDone: false }, rad: 0, ter: null, riftPick: null };
  G.aimBar = spawn({ glowbar: 0, label: true, at: [1, 0, SHIP_Y - .05, 0], size: [.001, .001, .001], color: [.8, .2, 55], rotation: [0, 0, 0] });
  for (const t of having("rift")) if (t.label) destroy(t);
  G.rift = spawn({ rift: true, label: true, at: [1, 0.2, 0.5, -4.7], size: [0.01, 0.01, 0.01], rotation: [0.45, 0, 0] });
  say("The warp tears open. Chaos comes.", "");
  play("warp", .9);
}

function muster(fleets) {
  if(fleets[0].service&&!G.auto)allies34(fleets[0],records[fleets[0].list]);G.fleets = fleets; G.alert = null;
  fleets.forEach((F, team) => {
    for (const U of F.units) musterUnit(F, team, U);
  });
 if(!G.auto)G.composition=profile(G.ships.filter(s=>s.team===0),shipPts)
}
// one ship or squadron into the battle (the fleets at muster; the defender's bought planetary defences later)
function convoy75(s,fac){
 if(!['eldar','darkeldar','necrons'].includes(fac))return;
 const n=fac==='necrons',e=fac==='eldar';s.skin79=n?'dirge':e?'hellebore':'hook5';Object.assign(s,{faction:fac,title:n?'Dirge · Convoy':e?'Eldar Transport':'Dark Eldar Transport',turn:90,speed:e?15:25,shields:e?1:0,armor:n?6:e?5:4,armorFront:n?6:e?5:4,turrets:n?1:e?2:0});
 if(n){s.rh=6;s.weapons=CLASSES.dirge.weapons.map(w=>({...w,fired:false}))}
 else {if(e){s.spd=[10,15,15];s.holo=true}else s.shadow5=true;s.weapons=[{name:'Weapons battery',arc:'front',mount:e?'dorsal':'prow',range:30,fp:2,fired:false}]}
}
function capacity75(s){return s.faction==='tyranids'&&(!s.escort||s.cls==='edrone')?(cystLoss(s)?0:cystPower62(s,s.shields)):(s.transport||0)}
function musterUnit(F, team, U) {
  {
    {
      const u = { team, web138:U.web138, name: U.name, ships: [], placed: false, escort: CLASSES[U.ships[0][0]].escort ?? false };
      const inq80=LISTS[U.support66||F.list]?.fac==='inquisition',gk80=inq80&&u.escort&&U.ships.some(([k])=>k.startsWith('gk'));u.mixed80=gk80&&U.ships.some(([k])=>!k.startsWith('gk'));
      const LDT = gk80||F.list==='armageddon'&&marine127(U.ships[0][0])?LISTS.crusade.ld:inq80?LD_TABLE:CLASSES[U.ships[0][0]].ldt ?? LISTS[U.support66||F.list]?.ld ?? LD_TABLE, shared = LDT[d6() - 1];
      for (const [cls, name] of U.ships) {
        const c = CLASSES[cls];if(cls==='levi96')G.hasHulk96=true;
        const s = { team, cls, name, unit: u, ...c, turn: c.turn ?? 45, base: footprint(c), maxHp: c.hp, weapons: c.weapons.map((w) => ({ ...w, fired: false })), moved: false, dead: false, off: true,
          ld: c.ldFix ?? (u.escort ? shared : (c.ldt ?? LDT)[d6() - 1]), order: null, aaf: 0, braced: 0, braceTried: new Set(), bridge: 0, shieldsGone: false, hulk: null, gone: false,
          crit: { port: 0, starboard: 0, prow: 0, dorsal: 0, engine: 0, fire: 0, thrusters: 0 }, x: 0, z: team ? -9 : 9, yaw: team ? Math.PI : 0, bob: Math.random() * 6 };
        s.tag = spawn({ label: true, text: "", at: [1, 0, -5, 0], style: TAG_STYLE(team, s.escort) });
        const LL = LISTS[U.support66||F.list];s.ally66=U.support66; s.faction = s.transport || DEF_SHOP.some(o=>o.cls===cls) ? "support" : c.fac ?? LL?.fac ?? ((LL?.side ?? team) ? "chaos" : "imperial"); install63(s,U.tk); s.boardTorp = ["chaos", "marines", "orks", "inquisition", "tyranids"].includes(s.faction); s.pts = LL?.pts?.[cls] ?? POINTS[cls]; if (LL?.turret?.includes(cls)) s.turrets++;
        if (U.tk) s.pts += torpCost({tk:U.tk,ships:[cls],up:U.up});
        if(F.list==='armageddon'&&marine127(cls)){s.faction='marines';s.ally66='crusade';s.boardTorp=true}
        if(U.ally34){s.faction='marines';s.boardTorp=true;s.ld=[8,8,9,9,10,10][d6()-1]}s.merchant4=s.faction==='tau'&&merchant62(cls);(G.sharpLists??={})[team]??=F.list;s.vanguard4=F.list==='vanguard4';s.hiveLead45=F.list==='hivefleet'&&cls==='charybdis'&&U===F.units.find(u=>u.ships[0][0]==='charybdis');if(F.list==='gestating'&&cls==='scylla')s.ld=8;s.pack=!!F.pack;s.wings=!!F.wings&&s.faction==="marines";enlist(s,F,U);if(s.register&&!s.escort)s.pts+=refitPrice29(LL?.pts?.[cls]??POINTS[cls],s.earned);const rankGifts130=(U.rankFits111||[]).filter(a=>a.i===u.ships.length&&UPS[a.k]?.cat==='gift');applyUps(s,[...(U.up||[]),...(U.rankFits111||[]).filter(a=>a.i===u.ships.length).map(a=>a.k)].filter(k=>!cryp70(k)).filter(k=>k!=='vents4'||s.name===U.ships[U.ships.length-1][1]),U.yard);for(const a of rankGifts130)s.pts-=UPS[a.k].pts;if(hasUp(s,'vents4'))s.pivot=Math.max(0,s.pivot-5);fitProfile(s);profile57(s);if(s.faction==='tyranids'){fit62(s,U.ships.map(x=>x[0]),u.ships.length);if(hasUp(s,'scream62'))G.scream62=true;}if(F.list==='greentide'&&!LL.ships.includes(cls)&&s.faction!=='support')loot(s);if(hasUp(s,"trial"))prototypeRoll(s);
        if(s.faction==='support'&&!s.ldFix)s.ld=7;if(s.defence&&s.maxHp<3)s.escort=true;fitDeck45(s);fitMines46(s);s.slot80=U.slot80;s.crew80=s.ld;if (F.cmd && name === F.cmd.aboard) { s.cmd = F.cmd;s.pts+=F.cmd.clanFee73||0; if(F.pack||F.wings)s.pts+=15;
          if(s.cmd.free79)s.ld=Math.min(10,s.ld+1);if(s.faction==='orks'||s.cmd.title==='Obelisk')s.cmd.ld=s.ld;if(s.cmd.title==='Sepulchre'&&!hasUp(s,'nightField'))s.ups.push('nightField');
          if(s.cmd.career){if(!s.cmd.ld)s.cmd.ld=Math.min(10,s.ld+s.cmd.add);if(s.cmd.syn)s.syn=s.cmd.syn;if(s.cmd.benefits.includes('Nightmare Field')&&!hasUp(s,'nightField'))s.ups.push('nightField');if(s.cmd.benefits.includes('Honour Guard')){s.honour=true;s.guard111=s.cmd.tier===5?3:2}}else if(s.shadow5)s.cmd.ld=Math.min(10,s.ld+2);s.ld=F.cmd.ld;
          if (s.cmd.ord) {
            s.retinue=!!s.cmd.ret; s.sentry=s.cmd.ord==="Xenos";
            s.honour=s.cmd.guard && !s.cmd.sisters; s.sisters=s.cmd.sisters;
            if(s.cmd.cutters && s.faction!=="marines") for(const w of s.weapons) if(w.bays){w.cutters=true; w.bays=Math.ceil(w.bays/2); w.name="Gun-cutters";}
          } G.cmd[team] = { ...F.cmd, ship: s }; }
        if(U.up?.some(cryp70)&&F.list==='dynasty'){
          const key=U.up.find(cryp70);s.ld=Math.min(10,s.ld+1);
          if(!u.ships.length){s.pts+=UPS[key].pts;u.cryptek={title:'Cryptek',rerolls:Number(key==='crypRoll70')}}
        }
        if(cls==='transport'&&['convoy','strike','assault'].includes(G.scen))convoy75(s,LL?.fac);
        if(s.faction==='support'&&!s.looted)s.ld=7;
        if(s.faction==='necrons')s.sleep=powerHull67(s);if(s.faction==='tyranids')G.bio47=true;
        if(s.register){const R=records[F.list],v=R?.hulls[s.register]?.aids34||[];fit55(s,R);s.company34=v.includes(5)||v.includes(6);s.training34=v.includes(10);if(s.cmd&&R?.aids34?.includes(9))s.guard34=true;if(v.includes(8))s.boardTorp=s.torp34=true;if(v.includes(7)&&s.weapons.some(w=>w.bays)){s.hawk34=true;for(const w of s.weapons)if(w.bays){w.bays=Math.ceil(w.bays/2);w.name='Thunderhawks'}}}s.base=footprint(s,hasUp(s,"tractor93"));u.ships.push(s); G.ships.push(s);
      }
      u.pts = u.ships.reduce((a, s) => a + shipPts(s), 0);
      G.units.push(u);
      return u;
    }
  }
}

// the build phase: you pick, the table's mind answers with an even list, then deployment
async function perks111(B){
 const c=career111(B),R=records[B.list];if(!c||!R||!B.adm)return
 B.awards111=[]
 const mechRank=c.benefits.includes('Max Gifts');
 const num=Number(c.benefits.match(/(\d+) (?:Mark|Kustom|Crew Skill|Dracon|Max Gifts)/)?.[1]||0);if(!num)return
 const flag=B.adm.u,marks=c.benefits.includes('Mark'),crew=c.benefits.includes('Crew Skill'),dracon=c.benefits.includes('Dracon'),pool=mechRank?[...gifts,"vault"]:marks?['undiv','khorne','nurgle','slaanesh','tzeentch']:crew?['gunn','host','analyst','ace','disc','elite'].filter(k=>!B.units[flag].up?.includes(k)&&(k!=='ace'||(!B.units[flag].up?.some(x=>['mineSwap','mine5','grav62'].includes(x))&&CLASSES[B.units[flag].ships[B.adm.s]]?.weapons.some(w=>w.bays)))):dracon?['dracon5']:Object.keys(kustom)
 const saved=R.perks111??=[]
 for(let n=0;n<num;n++){
 const choices=pool.filter(k=>UPS[k]&&(dracon||!saved.includes(k))&&(!mechRank||!B.units[flag].up?.includes(k)&&!upWhy(B,flag,k)));if(!saved[n]&&choices.length){let j=0;while(true){const k=choices[j],a=await ask({title:c.title+' · promotion '+(n+1)+'/'+num,body:UPS[k].name+' · permanent choice',yes:'KEEP',no:'NEXT'});if(a){saved[n]=k;break}j=(j+1)%choices.length}}
 }
 // Choose permanent benefits before assigning berths, including newly earned Undivided.
 for(let n=0;n<num;n++){
 const k=saved[n];if(!k||crew&&!pool.includes(k)||mechRank&&upWhy(B,flag,k))continue
 if(dracon&&B.units.reduce((n,u)=>n+(u.up?.includes('dracon5')?u.ships.length:0),0)+B.awards111.filter(a=>a.k==='dracon5').length>=3)continue
 const bossFit=!!kustom[k];
 if(bossFit&&(B.units[flag].up||[]).filter(q=>kustom[q]).length+B.awards111.filter(a=>kustom[a.k]).length>=bossSlots1003(B))continue
 const options=B.units.flatMap((u,j)=>u.ships.map((h,i)=>({h,i,j}))).filter(({h,i,j})=>(!isEsc(h)||(bossFit&&k!=='ks'))&&!B.units[j].up?.includes(k)&&(!(bossFit||mechRank||crew||k==='undiv')||j===flag&&i===B.adm.s)&&(!dracon||j!==flag)&&(!marks||!B.units[j].up?.some(z=>UPS[z]?.cat==='mark'))&&(!marks&&!dracon||!B.awards111.some(a=>a.j===j&&a.i===i)))
 if(marks){
 // Undivided has no substitute berth. Keep its squadron compatible even when chosen last.
 if(B.list==='crusade13'&&B.units.some(u=>u.up?.includes(k)))continue
 const reserveFlag=k!=='undiv'&&saved.slice(0,num).includes('undiv')
 for(let idx=options.length-1;idx>=0;idx--){const o=options[idx];if((reserveFlag&&o.j===flag)||B.awards111.some(a=>a.j===o.j&&a.k!==k))options.splice(idx,1)}
 if(k!=='undiv')options.sort((a,b)=>Number(a.j===flag)-Number(b.j===flag))
 }
 if(!options.length)continue;let j=0;while(true){const v=options[j];if(options.length===1||await ask({title:UPS[k].name,body:short(v.h)+' · formation '+(v.j+1)+' · ship '+(v.i+1),yes:'ASSIGN',no:'NEXT'})){B.awards111.push({...v,k});break}j=(j+1)%options.length}
 }
}
async function buildPhase() {G.iy=G.scen==='iyanden';G.fort138=G.spear138=0;
  G.majorRaid128=false;G.raider91=null;G.phase = "build"; G.build = { side: 0, lists: globalThis.bfgLists?.[LISTKEY()] ? JSON.parse(globalThis.bfgLists[LISTKEY()]) : G.scen==="fleet"?[ownerFleet(0,"gothic"),ownerFleet(1,"crusade13")]:[defaultBuild(0), defaultBuild(1)] };
  say("Muster the fleets", SC().limits ? `attacker (${SIDES[ATK()]}) up to ${LIMIT_(ATK())} points, defender up to ${LIMIT_(DEF())}` : `both default lists are loaded: change either, up to ${LIMIT_()} points`);
  if(G.scen==='fleet')for(const old of G.build.lists){
   if(old.list==='incursion'&&old.owner&&old.units.some(u=>u.ships.includes('inferno'))&&!old.service)old.list='crusade13';
   if(old.list==='crusade'&&old.owner&&old.wings&&old.rank===1&&!old.command45)old.rank=2;
 }
 if(globalThis.bfgBench?.lists)G.build.lists=globalThis.bfgBench.lists.map((id,i)=>typeof id==='string'?defaultBuild(i,id,true):ownerFleet(i,id.list,id.page));
  if (!globalThis.bfgBench) await new Promise((res) => { G.build.done = res; });
  G.appeals=null;G.honours=null;G.service=null;const [mine, theirs] = G.build.lists;if(mine.service&&!G.auto){const rank=career111(mine),record=records[mine.list];if(rank&&listOf(mine).fac==='orks'&&rank.tier>=2&&record&&!record.chief111){const pick=await ask({title:'Ork promotion',body:'Permanent command path',yes:'BIG MEK',no:'WARBOSS',alt:'FREEBOOTER'});record.chief111=pick==='alt'?'Freebooter':pick?'Big Mek':'Warboss'}await initiative66(mine,theirs);await perks111(mine);bind27(mine);G.roster27=JSON.parse(JSON.stringify(mine))} (globalThis.bfgLists ??= {})[LISTKEY()] = JSON.stringify([mine,G.build.primary91||theirs]); G.build = null;
  if(G.scen==='purge'){
   G.defRolls=Array.from({length:Math.ceil(buildPts(DEF()?theirs:mine)/500)},()=>d6());G.defPts=G.defRolls.reduce((n,v)=>n+10*v,0)+strikeBudget75(DEF()?theirs:mine)-200;
   muster([fleetOf(mine),fleetOf(theirs)]);await purge76();
  }else if(G.scen==='strike'){
    const fs=[fleetOf(mine),fleetOf(theirs)],n=Math.ceil(buildPts(ATK()?theirs:mine)/100);
    const ships=Array.from({length:n},(_,i)=>['transport',NAMES.transport[i]||'Pilgrim '+(i+1)]);
    while(ships.length&&LISTS[fs[ATK()].list]?.fac!=='tyranids')fs[ATK()].units.push({name:ships.length>5?'Pilgrim vanguard':'Pilgrim convoy',ships:ships.splice(0,Math.min(5,ships.length))});
    G.defPts=strikeBudget75(DEF()?theirs:mine);G.bp75=0;muster(fs);
  }else if(G.scen==='navigate'){G.convoy98=buildPts(DEF()?theirs:mine);muster(addFreight([fleetOf(mine),fleetOf(theirs)],DEF(),1000,NAMES.transport))}else if(G.scen==='convoy')muster(addFreight([fleetOf(mine),fleetOf(theirs)],DEF(),buildPts(DEF()?theirs:mine),NAMES.transport));
  else muster((G.iy||G.scen === "assault") ? assaultFleets([fleetOf(mine), fleetOf(theirs)]) : [fleetOf(mine), fleetOf(theirs)]);
  say(`${sideOf(mine)} ${buildPts(mine)} against ${sideOf(theirs)} ${buildPts(theirs)}`, buildPts(mine) === buildPts(theirs) ? "an even match" : `a ${Math.abs(buildPts(mine) - buildPts(theirs))}-point gap`);
  await sleep(1.2);
  G.phase='setup';await swapLead73();await flags80(mine);await flags80(theirs);
  if(G.scen==='ambush')for(const s of G.ships)if(s.team===DEF()&&s.mine5)s.mineEmpty46=true;
  if(G.service)for(const q of G.ships)if(q.register)scars23(q,records[G.service]?.hulls?.[q.register]);for(const q of G.ships)if(q.curse55){const c=critRoll(q);q.hp=Math.max(1,q.hp-c.extra);say(q.name+' · Wrath of Chaos',c.name);await sleep(1.2)}plotStart(mine);if(G.brief){say(systems[G.dest]||"Campaign",G.brief);await sleep(3)}await vaults();for(const s of G.ships)if(s.trial){say(s.name+' · Trial',s.trial);await sleep(2)}
  if(G.scen==='docks'){
   await dock.setup(G,{rollSun,addPiece,makePiece,shipPts,musterUnit,layout,placeUnit,aiPlace,isAI,orbitalMine,d6,say,sleep,ask,winName});
   G.riftShut=clock;await approach8();if(G.mode)return aaBattle();await turnStart();if(over())return;return G.first===0?startTurn():enemyTurn();
  }
  if (G.scen === "engage") await formationPhase();
  if(G.scen==='spaceport')await port65(G,{isAI,ask,musterUnit,station:dock.station});
  if(G.scen==='domination'){
    G.relay67=charter67(d6());G.dice=[{v:G.relay67.n,hit:true}];play('dice',.7);
    say('Domination · chart '+G.relay67.n,G.relay67.spots.length+' beacons · hold within 15cm · contested rings score nothing');await sleep(1.1);
  }
  if(G.scen==='snake')await flag963();
  if(invasion()){
   G.terrain=[];G.phase='terrain';G.ter={zone:3,mode:'place',step:'rolling',turn:-1};G.effects={flares:0,bursts:0,flareDone:false};await rollSun();
   if(G.scen==='conquest'){const p=makePiece('planet','medium');p.r=1;addPiece(p,0,0);say('Conquest · gold orbit','End within 20 cm of the rim with intact ships');await sleep(1)}else await placeTerrain();
   G.ter=null;
  }else await terrainPhase();
  if(G.strike75)await defenceShop();
  if (G.exe76||(G.iy||G.scen === "assault")) await assaultPlanet();
  deployPhase();
}
const TAG_STYLE = (team, small) => `font: 600 ${small ? 11 : 13}px Georgia, serif; color: ${team ? "#e9b8f2" : "#ffd9a0"}; white-space: pre; text-align: center; letter-spacing: .04em; text-shadow: 0 1px 3px #000, 0 0 6px #000; pointer-events: none;`;

function say(line, sub) { G.log.unshift({ line, sub, at: clock }); if (G.log.length > 4) G.log.length = 4; recTick(); }
const sleep = (s) => FORK ? (clock += Math.max(s, .02), Promise.resolve()) : globalThis.bfgBench ? (clock += Math.max(s, .02), Promise.resolve()) : new Promise((res) => waits.push({ at: clock + s, res }));   // a bench runs at frame speed
// a question for the player, two buttons
const ask = (q) => new Promise((res) => { G.prompt = { ...q, res: (v) => { G.prompt = null; res(v); } }; });

// ---- deployment (the creator's rule): both roll a D6, the higher chooses to place first or to go second; then
// each places one capital ship or squadron at a time in their own zone, facing the far edge. Then a second roll:
// the higher chooses the first turn (the cruiser clash, bfgxr/rules/14_scenarios.md).
const ZONE = (team) => team ? [-HD + .1, -HD + .1 + ZONE_DEPTH * CM] : [HD - .1 - ZONE_DEPTH * CM, HD - .1];
// a unit stands in a line abreast, bases touching, centred where you click
function layout(u, p) {
  const n = u.ships.length, b = Math.max(...u.ships.map((s) => s.base)), gap = 2 * b + .012, half = (n - 1) * gap / 2;
  // the zone under the hand (or the nearest of yours); a line abreast across its facing
  const Zs = zonesOf(u.team, u), dz = (q) => Math.hypot(Math.max(q.x0 - p[0], 0, p[0] - q.x1), Math.max(q.z0 - p[1], 0, p[1] - q.z1));
  const Z = Zs.slice().sort((a, c) => dz(a) - dz(c))[0], rt = right(Z.yaw);
  const hx = Math.abs(rt[0]) * half + b, hz = Math.abs(rt[1]) * half + b;
  const x = clamp(p[0], Math.min(Z.x0 + hx, (Z.x0 + Z.x1) / 2), Math.max(Z.x1 - hx, (Z.x0 + Z.x1) / 2)), z = clamp(p[1], Math.min(Z.z0 + hz, (Z.z0 + Z.z1) / 2), Math.max(Z.z1 - hz, (Z.z0 + Z.z1) / 2));
  const spots = u.ships.map((s, i) => ({ s, x: x + rt[0] * (i * gap - half), z: z + rt[1] * (i * gap - half) }));
  let ok=!!Z&&(G.scen!=='breaker'||lineOK(G,u,spots,(t,p)=>inT(t,p.x,p.z,p.s.base)))&&(G.scen!=="docks"||dock.valid(G,u,spots));
  if(G.scen==='escalation'&&u.zone71){
    // Test stems, not the corners of the contact's square. Fold long formations into ranks.
    if(spots.some(v=>Math.hypot(v.x-Z.x,v.z-Z.z)>1.00001)){
      const slots=[];
      for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
        const dx=i*gap-(Math.abs(Z.x)===HW?Math.sign(Z.x)*b:0),dz=j*gap-(Math.abs(Z.z)===HD?Math.sign(Z.z)*b:0),px=Z.x+dx,pz=Z.z+dz;
        if(Math.hypot(dx,dz)>1.00001||Math.abs(px)>HW-b||Math.abs(pz)>HD-b)continue;
        if(G.ships.some(q=>!q.off&&Math.hypot(q.x-px,q.z-pz)<q.base+b+.01)||terr().some(t=>(isRocks(t)||t.kind==='rift')&&inT(t,px,pz,b)))continue;
        slots.push({x:px,z:pz,d:Math.hypot(px-x,pz-z)})
      }
      slots.sort((a,b)=>a.d-b.d);if(slots.length<n)ok=false;else spots.forEach((v,i)=>{v.x=slots[i].x;v.z=slots[i].z});
    }
  }
  // divisions (Fleet Engagement): every division gets a ship or squadron, so the last units go where none stands yet
  if (G.scen==="storm"&&!divides63(G,u,Z.div))ok=false;
  if (Z.div&&G.scen!=="storm") { const left = G.units.filter((q) => q.team === u.team && !q.placed && q !== u).length + 1, empty = Zs.filter((q) => q.div && !G.units.some((w) => w.placed && w.team === u.team && w.div === q.div)); if (left <= empty.length && !empty.includes(Z)) ok = false; }
  for (const sp of spots) if (Math.abs(sp.x) > HW - sp.s.base || Math.abs(sp.z) > HD - sp.s.base) ok = false;
  for (const sp of spots) for (const q of G.ships) if (!q.off && Math.hypot(q.x - sp.x, q.z - sp.z) < q.base + sp.s.base + .01) ok = false;
  // the Raiders: each defending ship or squadron at least 13cm (the rulebook's 20, scaled to this table) from the next
  if (["raid","rear","ambush"].includes(G.scen) && u.team === DEF()) for (const sp of spots) for (const q of G.ships) if (!q.off && q.team === u.team && q.unit !== u && Math.hypot(q.x - sp.x, q.z - sp.z) - q.base - sp.s.base < (G.scen==="rear"?6.67:13) * CM) ok = false;
  for (const sp of spots) for (const T of terr()) if ((isRocks(T) || T.kind === "rift") && inT(T, sp.x, sp.z, sp.s.base)) ok = false;
  if(invasion())for(const sp of spots){if(G.ships.some(q=>!q.off&&q.team!==u.team&&Math.hypot(q.x-sp.x,q.z-sp.z)<4.999999)||terr().some(t=>isPlanet(t)&&Math.hypot(sp.x-t.x,sp.z-t.z)<t.r+sp.s.base))ok=false}
  return { spots, ok, yaw: Z.yaw, div: Z.div };
}
function placeUnit(u, L) {
  u.placed = true; u.div = L.div;
  L.spots.forEach(({ s, x, z }, i) => {
    s.x = x; s.z = z; s.yaw = L.yaw; s.off = false;if(u.reserve&&G.turn>1&&s.sleep&&powerHull67(s)){s.sleep=false;s.woke=true;s.reinforced47=true;}
    s.thing = spawn({ ...(s.dockStation?{yards:s.dockRole==='dock'?1:2}:{[s.skin79||s.cls]:true}), label: true, at: [1, x, 6, z], size: s.dockStation?[.57,.5,.57]:SIZES[s.skin79||s.cls] ?? [.32, .17, .8], rotation: [0, s.yaw, 0] });
    s.arrive = { t0: clock + i * .18, dur: u.team ? 2 : 1.5, from: u.team ? [0.2 + (Math.random() - .5) * .6, 1.6, -4.6] : [x * .6, 3.2, z + 6] };
  });
  play(u.team ? "warp" : "engine", u.team ? .45 : .7, u.team ? 1.3 : .8);
  say(`${u.team||G.auto ? winName(u.team)+" deploys" : "You deploy"} ${u.name}`, u.ships.length > 1 ? `${u.ships.length} ships in base contact: ${u.ships.map((s) => s.name).join(", ")}` : `${u.ships[0].title} · Ld ${u.ships[0].ld}${u.ships[0].cmd ? ` · the ${u.ships[0].cmd.title} aboard` : ""}`);
}
function aiPlace(left, team = 1) {
  const u = left.slice().sort((a, b) => b.pts - a.pts)[0];
  let best = null, bv = -1e9;
  for (const Z of zonesOf(team, u)) for (let x = Z.x0 + .2; x <= Z.x1 - .2; x += .3) for (let z = Z.z0 + .2; z <= Z.z1 - .2; z += .3) {
    const L = layout(u, [x, z]); if (!L.ok) continue;
    const cx = L.spots.reduce((a, s) => a + s.x, 0) / L.spots.length, cz = L.spots.reduce((a, s) => a + s.z, 0) / L.spots.length;
    let v = Math.random() * .5;
    for (const q of G.ships) if (!q.off && q.team === team) { const d = Math.hypot(q.x - cx, q.z - cz); if (d < 1.4) v -= (1.4 - d) * 1.5; }
    for (const q of G.ships) if (!G.convoy98&&!q.off && q.team !== team) { const d = Math.abs(q.x - cx); if (d < 1.8 && !u.escort) v += .4; }
    if (u.escort) v += Math.abs(cx) * .25; else v -= Math.abs(cx) * .12;
    for (const T of terr()) if (isPlanet(T) && Math.abs(cx - T.x) < T.r + .3) v -= .8;
    if (mindOf(team)==='sharp') v += sharpDeploy(u, L);
    if (v > bv) { bv = v; best = L; }
  }
  if(!best&&invasion()){
   const Z=zonesOf(team,u)[0];for(const w of left)for(let x=Z.x0;x<=Z.x1+.01;x+=.08)for(let z=Z.z0;z<=Z.z1+.01;z+=.08){const L=layout(w,[x,z]);if(L.ok){placeUnit(w,L);return}}
   return false
  }
  if(!best&&(u.edge76||G.reinf))return false;
  if (!best) { const Z = zonesOf(team, u)[0]; best = layout(u, [(Z.x0 + Z.x1) / 2, (Z.z0 + Z.z1) / 2]); }
  placeUnit(u, best);
}
async function rollOff(what) {
  for (;;) {
    const a = d6(), b = d6(); G.dice = [{ v: a, hit: a > b }, { v: b, hit: b > a }]; play("dice", .7);
    if (a !== b) return [a, b];
    if(G.service&&records[G.service]?.gifts55?.includes(50)){say(what+' · Waaagh!','Orks win tied rolls');return G.scen!=='fleet'&&what==='Deployment roll'?[a-1,b]:[a+1,b]}
    say(`${what}: both roll ${a}`, "a tie: roll again"); await sleep(1);
  }
}
async function swapLead73(){
 for(const b of G.ships.filter(s=>s.faction==='orks'&&['kroolboy','dethdeala','slamblasta','gorbag','hammer74'].includes(s.cls)&&!s.register)){
 const choices=G.ships.filter(q=>q.team===b.team&&kindOf(q.cls)==='cr'&&q.crew80>b.crew80&&!q.register&&!q.ally66).sort((x,y)=>y.ld-x.ld);
 for(const c of choices){if(!isAI(b.team)&&!await ask({title:b.name+' · Ld '+b.crew80,body:'Swap leadership with '+c.name+' (Ld '+c.crew80+')?',yes:'SWAP',no:'KEEP'}))continue;
 const ld=b.crew80;b.crew80=c.crew80;c.crew80=ld;for(const q of [b,c]){q.ld=q.cmd?chief80(q,q.cmd):q.crew80;if(q.cmd){q.cmd.ld=q.ld;G.cmd[q.team].ld=q.ld}}say(b.name+' · Ld '+b.ld,c.name+' · Ld '+c.ld);break}
 }
}
async function flag963(){
 G.flags963=[];
 for(const team of [0,1]){
  const list=G.ships.filter(s=>s.team===team&&!s.fixed).sort((a,b)=>b.ld-a.ld||b.maxHp-a.maxHp);
  let s=G.cmd[team]?.ship;
  if(!s){for(const q of list){s=q;if(isAI(team)||q===list[list.length-1]||await ask({title:'Name your flagship',body:q.name+' · Ld '+q.ld+' · '+q.maxHp+' hull',yes:'FLAGSHIP',no:'NEXT'}))break}}
  if(!s)continue;G.flags963[team]=s;s.flag963=true;s.ld=Math.min(10,s.ld+1);say('★ '+s.name,'Flagship · Leadership '+s.ld);await sleep(.9)
 }
}
function shock963(s){if(!s?.flag963||s.shock963||!(s.dead||s.hp<=0||hurt(s)))return;
 s.shock963=true;for(const q of G.ships)if(q.team===s.team&&q!==s&&!q.dead)q.ld=Math.max(0,q.ld-2);
 say(s.name+' · command broken','Other ships lose 2 Leadership');play('dice',.55)
}
function bonus963(team){const s=G.flags963?.[1-team];return s&&(s.dead||s.disengaged||hurt(s))?200:0}
function orbit963(team){return G.ships.reduce((n,s)=>n+(s.team===team&&alive(s)&&!s.disengaged&&!crippled(s)&&Math.hypot(s.x,s.z)<=3.000001?shipPts(s):0),0)}
async function deployPhase() {

  G.phase = "deploy"; G.dep = { step: "roll", turn: -1, pick: null };
  const lowFirst = G.scen !== "fleet" && G.scen!=="escalation";
  if(invasion())say('Deployment · D6','High roll chooses an edge and deploys first');else if(SC().defFirst||SC().atkDeploy)say(SC().name,SC().atkDeploy?"Attacker deploys first":"Defender deploys first");else say("Deployment: both admirals roll a D6", lowFirst ? "the lower roll places the first ship or squadron (14_scenarios.md)" : "the higher roll chooses to place the first ship or squadron, or to go second");
  await sleep(1.2);
  // the rulebook's asymmetric battles: the defender sets up first (the Bait: only its fleeing unit; the rest wait off the table)
  if(G.scen==='escalation')await divide71(G,{ask,isAI});
  if(G.scen==='parol132'){
   const fleet=G.units.filter(u=>u.team===DEF());let room=500;
   for(const u of fleet){if(u.escort||u.ships[0].cls==='dauntless')u.bait=true;else {u.reserve=true;u.parol132=true;room-=u.pts}}
   let n=Math.max(0,Math.min(6,Math.floor(room/5)));while(n&&!isAI(DEF())&&!await ask({title:'Orbital mines · '+n,body:'Orks earn '+5*n+' VP immediately.',yes:'LAY MINES',no:'ONE LESS'}))n--;
   G.pMines=5*n;for(let j=0;j<n;j++)orbitalMine(DEF(),2+1.5*(j%2),(j%2?-1:1)*(.6+Math.floor(j/2)*1.15),'orbmine');
  }
  if (G.scen === "bait") G.units.filter((u) => u.team === DEF()).forEach((u, i) => { if (i) u.reserve = true; else u.bait = true; });
  if(G.scen==='spaceport'){const s=G.port65;placeUnit(s.unit,{spots:[{s,x:0,z:G.north65?-1:1}],yaw:G.north65?Math.PI:0,div:0});s.moved=true;}
  if(missions[G.scen])prepMission(G,DEF(),placeUnit);
  if(G.scen==='breaker')await barrier(G,{isAI,ask,musterUnit});
  if (G.exe76||G.strike75 || (G.iy||G.scen === "assault")) await assaultSetup();
  if ((G.scen === "blockade"||G.scen==="daemon131")) { if(G.scen==='daemon131'){const ns=[0,0,0];G.daemonVP=0;for(let i=0;i<10;i++){const col=Math.floor((d6()-1)/2),j=ns[col]++;orbitalMine(DEF(),(col-1)*4+((j%5)-2)*.68,(ATK()?1:-1)*(2.3+.46*Math.floor(j/5)),'daemon')}}G.blockCol = new Map(); const nm = ["left", "middle", "right"], said = []; for (const u of G.units.filter((q) => q.team === DEF())) { const v = d6(), c = Math.floor((v - 1) / 2); G.blockCol.set(u, c); said.push(`${u.name} ${v}: ${nm[c]}`); } say("The blockade rolls for its stations", said.join(" · ")); await sleep(1.6); }
  const [a, b] = SC().defFirst || SC().atkDeploy || SC().chance ? [0, 0] : await rollOff("Deployment roll");
  let first;
  if(invasion()){
   first=a>b?0:1;let edge=Math.floor(Math.random()*4);
   if(!isAI(first)){const long=await ask({title:'Choose your edge · '+a+' vs '+b,body:'Deploy within 30 cm. Keep 50 cm from enemies.',yes:'LONG',no:'SHORT'});
    edge=long?(await ask({title:'Long edge',body:'You place first',yes:'BOTTOM',no:'TOP'})?0:2):(await ask({title:'Short edge',body:'You place first',yes:'LEFT',no:'RIGHT'})?1:3)}
   G.edge963=(edge+first*2)%4;say('Deployment · '+a+' vs '+b,winName(first)+' starts at the '+['bottom','left','top','right'][edge]+' edge');await sleep(.9)
  }else if(G.scen==='escalation'){
   const who=a>b?0:1,markerFirst=isAI(who)?1-who:await ask({title:'You won the roll',body:'Last contact placed deploys first.',yes:'PLACE FIRST',no:'SECOND'})?who:1-who;
   await open73(G,markerFirst,{ask,isAI,layout});first=1-markerFirst;
  }else if (SC().chance) {
    const fu = G.units.find((u) => u.team === ATK() && u.ships.some((q) => q.fortress)), zz = ATK() ? -HD + 6.7 * CM + LARGE * .2 : HD - 6.7 * CM - LARGE * .2;
    if (fu) { const L = layout(fu, [0, zz]); L.spots.forEach((sp) => { sp.x = 0; sp.z = zz; }); placeUnit(fu, { ...L, ok: true }); }
    say(`${fu?.name ?? "The flagship"} looms over ${SIDES[ATK()] === "CHAOS" ? "the far" : "your"} long edge`, "the invaders' flagship sets up first · now each side places a ship or squadron in turn, the patrol first"); await sleep(1.8);
    first = DEF();
  } else if(G.strike75){first=ATK();} else if(G.convoy98){first=0;say('Concealed deployment','Opposite quarters · follow EXIT');await sleep(.7)}else if(missions[G.scen]){ first=SC().atkDeploy?ATK():DEF();say(SC().name,SC().sub);await sleep(1.5);
  } else if (SC().defFirst) { first = DEF(); say(`${SIDES[DEF()]} defends and sets up first`, G.scen === "raid" ? "every ship facing the same edge, 20cm clear of the edges" : G.scen === "bait" ? "the fleeing ship in the middle, facing the short edge ahead" : "each ship or squadron in the third it rolled"); await sleep(1.4); }
  else if (lowFirst) { first = a < b ? 0 : 1; say(`You roll ${a}, ${winName(1)} ${b}`, `${first||G.auto?winName(first):"you"} rolled lower and place${first ? "s" : ""} first`); await sleep(1.4); }
  else if (a > b && !G.auto) {
    say(`You roll ${a}, ${winName(1)} ${b}: your choice`, "place first, or make your opponent place first"); G.dep.step = "choose";
    first = (await ask({ title: `You won the deployment roll, ${a} to ${b}`, body: "place the first ship or squadron, or go second\nand see where your opponent sets up before you answer", yes: "PLACE FIRST", no: "GO SECOND" })) ? 0 : 1;
  } else {
    first = a > b ? 1 : 0; say(`${winName(a>b?0:1)} won the roll and go${a > b ? "" : "es"} second`, `${first||G.auto?winName(first):"you"} place the first ship or squadron`); await sleep(1.4);
  }
  G.dep.step = "place"; G.dep.turn = first;
  const waiting=()=>G.units.filter(u=>!u.placed&&!u.reserve);
  while (G.units.some((u) => !u.placed && !u.reserve)) {
    if(missions[G.scen]){
      if(G.convoy98)first=0;const next=waiting().sort((u,v)=>((u.ships[0].transport?2:+(u.team!==first))-(v.ships[0].transport?2:+(v.team!==first))))[0];
      G.dep.turn=G.convoy98&&waiting().some(u=>!u.team)?0:next.team;G.dep.freight=!!next.ships[0].transport;
    }
    const left = waiting().filter(u=>u.team===G.dep.turn && (G.scen!=='convoy'||!!u.ships[0].transport===G.dep.freight));
    if (left.length) {
      if (isAI(G.dep.turn)) { await sleep(.5);
        const platform=left.find(u=>u.barrier58);
        if(platform){const L=[-3,-1.5,0,1.5,3].map(x=>layout(platform,[x,0])).find(q=>q.ok);if(L)placeUnit(platform,L);else aiPlace([platform],G.dep.turn)}else if(aiPlace(left,G.dep.turn)===false&&invasion()){say('No legal formation','Redeploying from opposite edges');for(const u of G.units){u.placed=false;for(const s of u.ships)s.off=true}G.edge963=(G.edge963+1)%4;} await sleep(1.2); }
      else {
        if (!left.includes(G.dep.pick)) G.dep.pick = left[0];
        if(G.scen==='storm')say('Warp Storm · '+G.dep.pick.name,'Split capitals and escort groups evenly. Tap a highlighted corner.');else if(G.dep.pick.barrier58)say('Place a defence platform','Central zone · over 10 cm apart, outside phenomena');else if(invasion())say('Your deployment','Tap orange · stay 50 cm from every enemy');else say("Your deployment", "click in your orange zone to place the unit marked ▶ on the right, or pick another");
        await new Promise((res) => { G.dep.wait = res; }); G.dep.wait = null; await sleep(.6);
      }
    }
    G.dep.turn = G.strike75?(waiting().some(q=>q.team===ATK())?ATK():DEF()):SC().defFirst ? (G.units.some((u) => u.team === DEF() && !u.placed && !u.reserve) ? DEF() : ATK()) : 1 - G.dep.turn;
  }
  G.dep.step = "first"; G.riftShut = clock; play("warp", .5, .7);
  if(G.convoy98)say('Storm initiative','Attacker chooses first or second');else if(SC().atkFirst||SC().defMoves)say(SC().name,SC().atkFirst?"The attacker moves first":"The defender moves first");else say("Both fleets are on the table. Roll for the first turn", "the higher roll chooses to go first or second"); await sleep(1.6);
  if (G.scen === "raid"||G.scen==="rear") { G.alertT = d6(); say(`The defenders are caught at anchor: -1 Ld for ${G.alertT} turn${G.alertT > 1 ? "s" : ""}`, `rolled ${G.alertT} on a D6`); await sleep(1.4); }
  if(G.convoy98){G.first=isAI(ATK())||await ask({title:'Storm initiative',body:'Use the marked exit · save 5 and 25% of escort points',yes:'FIRST',no:'SECOND'})?ATK():DEF();G.dep=null;await approach8();await turnStart();if(G.first)enemyTurn();else startTurn();return}
  if (SC().chance) {   // the defender chooses who goes first
    if (isAI(DEF())) G.first = DEF(); else G.first = (await ask({ title: "The patrol chooses who goes first", body: "move and fire first, or let the invaders commit", yes: "TAKE THE FIRST TURN", no: "GO SECOND" })) ? 0 : 1;
    say(`${winName(G.first)} take${G.first ? "s" : ""} the first turn`, "the patrol's choice"); await sleep(1.2);
    G.dep = null; await approach8();if(!G.mode)await turnStart(); if (over()) return;
    if(G.mode)aaBattle();else if (G.first === 0) startTurn(); else enemyTurn(); return;
  }
  if(G.iy){
   const rate=t=>{const f=G.fleets[t],id=f.list,group=G.ships.filter(s=>s.team===t&&!s.transport&&!s.fixed);
    if(['corsair','harvest','kabal5'].includes(id))return 4;
    if(['craftworld','dynasty','expedition','vanguard4','greentide','crusade'].includes(id)||/pheromone/i.test(f.cmd?.title||''))return 3;
    if(id==='banishergk'||id==='banisher')return group.filter(s=>s.cls.startsWith('gk')).length*2>=group.length?3:2;
    return 2};let a,b;do{a=d6()+rate(0);b=d6()+rate(1)}while(a===b);
   const top=a>b?0:1;G.first=isAI(top)||await ask({title:'Iyanden · '+a+' vs '+b,body:'Attack ratings '+rate(0)+' / '+rate(1)+' · choose initiative',yes:'FIRST',no:'SECOND'})?top:1-top;
   say('Initiative · '+a+' vs '+b,winName(G.first)+' first');G.dep=null;await approach8();await turnStart();if(G.first)enemyTurn();else startTurn();return
  }
  const [c, d] = SC().atkFirst ? (ATK() === 0 ? [2, 1] : [1, 2]) : SC().defMoves ? (DEF() === 0 ? [2, 1] : [1, 2]) : await rollOff("First-turn roll");
  if (c > d && !G.auto && !SC().atkFirst && !SC().defMoves) {
    say(`You roll ${c}, ${winName(1)} ${d}: your choice`, "");
    G.first = (await ask({ title: `You won the roll for the first turn, ${c} to ${d}`, body: `move and fire first, or let ${winName(1)} commit first`, yes: "TAKE THE FIRST TURN", no: "GO SECOND" })) ? 0 : 1;
  } else { G.first = c > d ? 0 : 1; if(!SC().atkFirst&&!SC().defMoves)say(`${winName(G.first)} roll${G.first ? "s" : ""} higher and take${G.first ? "s" : ""} the first turn`, ""); await sleep(1.4); }
  G.dep = null;
  await approach8();if(!G.mode)await turnStart(); if (over()) return;
  if(G.mode)aaBattle();else if (G.first === 0) startTurn(); else enemyTurn();
}

// ---- the scenario, and who commands the Imperials: you, or the table's mind too (AI v AI, to watch)
// XR p95: six capacity, 300pt patrol. Roll contacts only after selecting the raiders' side.
function safeEntry(x,z,base,used,wide=1.4){
 for(let n=0;n<=20;n++)for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){
 if(Math.max(Math.abs(i),Math.abs(j))!==n||Math.abs(i*.18)>wide)continue;
 const p={x:x+i*.18,z:z+j*.18,base};if(Math.abs(p.x)>HW-base||Math.abs(p.z)>HD-base||terr().some(t=>touchT(t,p))||used.some(q=>Math.hypot(q.x-p.x,q.z-p.z)<q.base+base+.01))continue;
 used.push(p);return p}
 const p={x,z,base};used.push(p);return p}
async function machStart(){
 const sides=[];const fleet=(side,list,c)=>({side,list,units:c.map((k,i)=>({name:'Line '+(i+1),ships:[[k,NAMES[k][0]+' '+(i+1)]]}))});
 sides[DEF()]=fleet('IMPERIAL NAVY','gothic',['gothic','dictator','gothic','lunar','lunar','lunar','lunar','gothic','gothic','tyrant','tyrant']);
 sides[ATK()]=fleet('CHAOS','incursion',['desolator','devastation','murder','murder','murder','murder','slaughter','slaughter','pk102']);
 muster(sides);G.phase='enemy';G.first=DEF();G.terrain=[];G.riftShut=clock;G.mach=addPiece(makePiece('planet','medium'),-5,0);G.pk=G.ships.find(s=>s.cls==='pk102');
 for(const t of [0,1])G.units.filter(u=>u.team===t).forEach((u,i)=>{const s=u.ships[0],navy=t===DEF();if(s===G.pk){u.reserve=true;return}const x=navy?(i<2?-.45:-4.02):5.18,z=navy&&i<2?(i?1:-1):(i%2?-1:1)*(.65+.58*Math.floor(i/2));placeUnit(u,{yaw:navy?-Math.PI/2+.55*Math.sign(z):Math.PI/2,spots:[{s,x,z}]})});
 say('Macharia · last stand','Cripple the Planet Killer before the third charge');await sleep(1);await turnStart();if(G.first)enemyTurn();else startTurn()
}
function recharge129(s,what,a,b){
 if(!s.spent129||s.broken129||!/reload/i.test(what)||a!==b)return;
 if(a!==6){s.last129=true;float(s,'ONE SHOT LEFT','#ffc172');return}
 s.broken129=true;const c=critRoll(s);if(c.extra)hullLoss(s,c.extra);say('Double six · Armageddon disabled',c.name);float(s,'MALFUNCTION','#ff8b72');
}
async function regular129(team){
 const s=G.pk;if(team!==s.team||!alive(s)||s.unit.reserve||s.charging||s.cool102||s.spent129||s.broken129||s.braced||s.lockWith||s.aaLock||crippled(s)||['aaf','retros'].includes(s.order)||s.countShot129===G.turn)return;
 const [dx,dz]=fwd(s.yaw),x=s.x+s.base*dx,z=s.z+s.base*dz,terrain=terr().filter(blocksLOS);
 let L=0;for(let i=1;i<=180;i++){if(terrain.some(q=>inT(q,x+dx*i*.05,z+dz*i*.05,0)))break;L=i*.05}
 const X=x+dx*L,Z=z+dz*L,offset=q=>segDist(x,z,X,Z,q.x,q.z),targets=G.ships.filter(q=>q!==s&&alive(q)&&!q.low&&offset(q)<q.base+NOVA_R);
 const friends=targets.filter(q=>q.team===team).length,foes=targets.length-friends;
 if(isAI(team)?(foes<=friends||G.mach&&offset(G.mach)<=G.mach.r+.06):!await ask({title:'Armageddon · regular shot',body:`${Math.round(L*10)}cm ahead · ${foes} enemies · ${friends} friendly\nShields apply. Reload before charging.`,yes:'FIRE',no:'HOLD'}))return;
 s.countShot129=G.turn;s.spent129=true;if(s.last129)s.broken129=true;
 beam(s,{x:X,z:Z},0);play('implode',.8);say('Armageddon · regular shot',foes+' enemies · '+friends+' friendly');await sleep(.45);
 for(const v of [...G.salvos])if(!v.low&&offset(v)<.35)dropSalvo(v,'VAPORISED');
 for(const w of [...G.waves])if(!w.low&&offset(w.cap||w)<.35)dropWave(w,'VAPORISED');
 if(L<9)for(let i=d6();i>0;i--)G.blasts.push(blastAt(X+(i-3)*.08,Z));
 for(const q of targets){const n=offset(q)<q.base+NOVA_HOLE?d6():1,was=crippled(q);await braceChance(q,s,n);const res=await receive76(q,n,{shields:true,from:s});await afterDamage(q,s,res,was)}
}
async function charge102(){const s=G.pk;if(!s||s.count102===G.turn)return;s.count102=G.turn;if(s.unit.reserve){s.unit.reserve=false;placeUnit(s.unit,{yaw:Math.PI/2,spots:[{s,x:5.55,z:0}]});return}
 if(!alive(s)||s.cool102||s.spent129||s.broken129)return;
 if(!s.charging){const begin=isAI(s.team)?true:await ask({title:'Armageddon Gun',body:'Charge for three turns? +2 shields. Straight ahead only, no orders or lances.',yes:'CHARGE',no:'WAIT'});if(!begin)return;s.shields+=2;s.charging=0}
 s.charging++;say('Armageddon Gun · '+s.charging+'/3','60cm straight ahead on charge three');await sleep(.65)
}
async function shot102(t){const s=G.pk;if(!s||t!==s.team||s.charging!==3||!alive(s))return;const f=fwd(s.yaw),x=s.x+s.base*f[0],z=s.z+s.base*f[1],X=x+6*f[0],Z=z+6*f[1],d=q=>segDist(x,z,X,Z,q.x,q.z);s.shields-=2;s.charging=0;beam(s,{x:X,z:Z},0);G.hit102=d(G.mach)<=G.mach.r+.06;
 for(const q of G.ships)if(q!==s&&alive(q)&&d(q)<=q.base+.25)q.swept102=true;
 for(let i=1;i<=16;i++)burst(x+(X-x)*i/16,z+(Z-z)*i/16,[.89,.18,42],.34,6);play('implode',1);if(!G.hit102)s.cool102=2;say('ARMAGEDDON',G.hit102?'Macharia struck':'Miss · reload twice in succession');await sleep(.8)
}

async function surprise136(){
 const a=ATK(),d=DEF();G.phase='enemy';G.first=a;G.terrain=[];G.riftShut=clock;
 muster([0,1].map(t=>fleetOf(defaultBuild(t,t?'incursion':'gothic',true))));
 const P=addPiece(makePiece('planet','medium'),0,0),guards=G.units.filter(u=>u.team===d),count=d3(),pick=[...guards];
 for(let j=0;j<count;j++){let k=0;if(!isAI(d))while(!await ask({title:'Full alert · '+(j+1)+' / '+count,body:pick[k].name,yes:'ALERT',no:'NEXT'}))k=(k+1)%pick.length;pick.splice(k,1)}
 const used=[];for(const [i,u] of guards.entries()){
 const sleep=pick.includes(u),angle=i*Math.PI*2/guards.length,r=P.r+.65;
 const x=sleep?r*Math.cos(angle):[-2.6,0,2.6][i%3],z=sleep?r*Math.sin(angle):-.75;
 for(const q of u.ships)q.standby136=sleep;
 placeUnit(u,{yaw:sleep?-angle:Math.PI,spots:u.ships.map((s,j)=>({s,...safeEntry(x+(j-(u.ships.length-1)/2)*.38,z,s.base,used)}))})}
 G.defRolls=[d6(),d6()];G.defPts=10*(G.defRolls[0]+G.defRolls[1]);let n=Math.floor(G.defPts/30);
 if(!isAI(d))while(n&&!await ask({title:'Pickets · '+G.defPts+' points',body:n+' laser platforms at 30 each',yes:'DEPLOY',no:'ONE LESS'}))n--;
 for(let i=0;i<n;i++){const u=musterUnit({},d,{name:'Picket '+(i+1),ships:[['lplat','Picket '+(i+1)]]});const s=u.ships[0];placeUnit(u,{yaw:0,spots:[{s,...safeEntry(-1.8+i*1.2,2.3,s.base,used)}]})}
 let e=Math.floor(Math.random()*4);if(!isAI(a))while(!await ask({title:'Surprise attack',body:'Enter from the '+['north','east','south','west'][e]+' edge?',yes:'ENTER',no:'NEXT'}))e=(e+1)%4;
 const yaw=[Math.PI,Math.PI/2,0,-Math.PI/2][e];G.units.filter(u=>u.team===a).forEach((u,i)=>placeUnit(u,{yaw,spots:u.ships.map((s,j)=>{const h=(i-2)*1.25+(j-(u.ships.length-1)/2)*.38;return {s,x:e%2?(e===1?5.6:-5.6):h,z:e%2?h:e?3.6:-3.6}})}));
 say('Surprise attack · '+count+' on alert','Standby crews may brace and use turrets');await sleep(1);await turnStart();if(a)enemyTurn();else startTurn()
}
async function wake136(){if(G.wake136===G.turn)return;G.wake136=G.turn;
 for(const u of G.units){const s=u.ships.find(q=>alive(q)&&q.standby136);if(!s)continue;
 const {v:n,ld,ok}=await test111(s,'Standby',2,()=>checkLd111(s));for(const q of u.ships){if(ok){q.standby136=false;q.noOrder66=G.turn}if(alive(q))float(q,ok?'FULL ALERT':'STANDBY',ok?'#82efcd':'#ffbd77')}
 say(u.name+' · '+n+' vs Ld '+ld,ok?'Full alert · no orders this turn':'Still on standby');await sleep(.35)}
}
async function alien135(){
 const a=ATK(),d=DEF(),sides=[];G.phase='enemy';G.terrain=[];G.riftShut=clock;
 sides[a]=fleetOf(defaultBuild(a,'incursion',true));
 sides[d]={list:'gothic',side:'IMPERIAL NAVY',units:['dictator','gothic','lunar','lunar'].map((c,i)=>({name:'Guard '+(i+1),ships:[[c,NAMES[c][0]+' '+(i+1)]]}))};
 muster(sides);addPiece(makePiece('planet','small'),0,-2.15);
 for(const t of [d,a]){
 let flank='split';if(t===a&&!isAI(a)){const q=await ask({title:'Chaos · approach',body:'Choose the short edge for your assault.',yes:'WEST',no:'EAST',alt:'SPLIT'});flank=q==='alt'?'split':q?'west':'east'}
 G.units.filter(u=>u.team===t).forEach((u,i)=>{const west=flank==='west'||flank==='split'&&i%2===0;placeUnit(u,{yaw:t===d?0:west?-Math.PI/2:Math.PI/2,spots:u.ships.map((s,j)=>({s,x:t===d?i*1.4-2.1:(west?-4.85:4.85),z:t===d?.5:(i-2)*1.28+(j-(u.ships.length-1)/2)*.38}))})})}
 const wreck=musterUnit(sides[d],d,{name:'Derelict',ships:[['lunar','Lost Reliquary']]});const h=wreck.ships[0];placeUnit(wreck,{yaw:-Math.PI/2,spots:[{s:h,x:-1.2,z:2}]});h.dead=true;h.hulk='drifting';h.hp=h.pts=wreck.pts=0;
 const u=musterUnit(sides[d],d,{support66:'corsair',name:'Nightshade wing',ships:Array.from({length:5},(_,i)=>['nightshade','Veil '+(i+1)])});u.reserve=true;G.alien135=u;
 let x,y;do{x=d6()+d6();y=d6()}while(x===y);const w=x>y?a:d;
 G.first=isAI(w)||await ask({title:'Initiative · Chaos '+x+' / Navy '+y,body:'Take the first turn?',yes:'FIRST',no:'SECOND'})?w:1-w;
 say('Alien Intervention · '+winName(G.first)+' first','Corsairs may enter from turn two');await sleep(1);await turnStart();if(G.first)enemyTurn();else startTurn()
}
async function allies135(){const u=G.alien135;if(!u?.reserve||G.turn<2||G.roll135===G.turn)return;G.roll135=G.turn;
 const need=G.turn>=6?1:Math.max(2,6-G.turn),r=d6();if(r<need){say('Corsairs delayed · '+r+' / '+need+'+','Roll again next turn');await sleep(.55);return}
 const north=isAI(DEF())?G.ships.filter(s=>alive(s)&&s.team===ATK()).reduce((v,s)=>v+s.z,0)<0:await ask({title:'Corsairs · '+r+' / '+need+'+',body:'Choose a long edge for five Nightshades.',yes:'NORTH',no:'SOUTH'});
 const used=G.ships.filter(alive);u.reserve=false;placeUnit(u,{yaw:north?Math.PI:0,spots:u.ships.map((s,i)=>({s,...safeEntry(2.5+(i-2)*.38,north?-3.7:3.7,s.base,used)}))});await sleep(.65)
}
async function pel83(){
 const fields=isAI(DEF())||await ask({title:'Pelucidar · outer pickets',body:'1,500 pts · seven cruisers and four minefields (160 pts) or eight cruisers without mines?',yes:'FIELDS',no:'EIGHT'});
 const fleet=[];fleet[ATK()]={side:'ORKS',list:'greentide',units:[]};fleet[DEF()]={side:'IMPERIAL NAVY',list:'gothic',units:(fields?['dictator','dominator','gothic','lunar','dictator','dominator','gothic']:['dictator','gothic','lunar','gothic','dictator','lunar','gothic','lunar']).map((c,i)=>({name:'Guard '+(i+1),ships:[[c,NAMES[c][0]+' '+(i+1)]]}))};
 muster(fleet);G.phase='enemy';G.first=ATK();G.riftShut=clock;G.terrain=[];addPiece(makePiece('planet','medium'),0,0);
 if(fields)for(let i=0;i<4;i++)layMinefield(DEF(),i,4);
 G.units.forEach((u,i)=>{placeUnit(u,{yaw:0,spots:[{s:u.ships[0],x:i%4*2-3,z:i<4?-1:1}]})});
 say('Pelucidar · hold the line','Imperial target: 2000 VP ahead');await sleep(2);await turnStart();if(G.first)enemyTurn();else startTurn();
}
async function pelEntry83(){
 if(G.pelTurn===G.turn)return;G.pelTurn=G.turn;const total=d6()+G.turn,edge=d6(),x=edge===1?-5.7:edge===6?5.7:0,z=x?0:edge<4?-3.7:3.7,yaw=Math.atan2(x,z),team=ATK(),cls=total>=15?'levi96':total>=13?'hammer74':total>=11?'killkroozer':'ravager',count=total===12?2:total>=11?1:total>=10?3:total>=7?2:1;
 if(total<5){const t=G.ships.find(q=>q.team===DEF()&&alive(q));if(!t)return;const o={team,x,z,yaw,name:'Fighta-Bommerz',base:0,crit:{},weapons:[{name:'Wave',bays:4,loaded:true}],faction:'support'};const w=launchCraft(o,['O','O','O','O'],{ship:t});if(w){w.x=x;w.z=z}}
 else {const used=G.ships.filter(alive);for(let j=0;j<count;j++){const name='Mob '+G.turn+'-'+(j+1),u=musterUnit(G.fleets[team],team,{name,ships:Array.from({length:cls==='ravager'?d6():1},(_,i)=>[cls,name+' '+(i+1)])});placeUnit(u,{yaw,spots:u.ships.map((s,i)=>({s,...safeEntry(x+(z?1:0)*(i*.36+j*2-2),z+(x?1:0)*(i*.36+j*2-2),s.base,used)}))})}}
 say('Pelucidar · D6 + turn = '+total,total<5?'Four Fighta-Bommerz':count+' × '+CLASSES[cls].title);await sleep(.6)
}
async function hiddenRun(){
 const a=ATK(),d=DEF(),fleet=[{side:'IMPERIAL NAVY',list:'gothic',units:[]},{side:'CHAOS',list:'incursion',units:[]}];
 const unit=(cls,n,title)=>({name:title,ships:Array.from({length:n},(_,i)=>[cls,title+(n>1?' '+(i+1):'')])});
 fleet[d].units=[unit(d?'slaughter':'lunar',1,'Vanguard'),unit(d?'idolator':'cobra',d?3:4,'Shield')];
 muster(addFreight(fleet,d,600,NAMES.transport));G.phase='terrain';await terrainPhase();G.phase='enemy';G.riftShut=clock;G.first=d;
 const start=d6()>3?1:-1,dir=-start;
 G.runDir=dir;G.echo=[];let cells=[];
 for(const x of [-3,0,3])safeEntry(x,Math.random()*2-1,.2,cells);
 for(let i=0;i<5;i++){
 const v=d6();for(let j=0;j<(v<=3?v:1);j++){
 const U=v===6?unit(a?'murder':'lunar',1,'Hunter '+(i+1)):v>=4?unit(a?'iconoclast':'cobra',Math.floor((v===4?100:150)/(a?25:30)),'Pack '+(i+1)):null;
 G.echo.push({U,type:U?U.name:d6()>3?'Deadfall':'Bombers'});
 }}
 for(let i=0;i<G.echo.length;i++){
 if(i%3===0)for(let n=2;n>0;n--){const r=Math.floor(Math.random()*(n+1));[cells[n],cells[r]]=[cells[r],cells[n]];}
 const c=G.echo[i];Object.assign(c,cells[i%3]);c.id=i+1;c.team=a;
 c.tag=spawn({label:true,at:[1,c.x,.28,c.z],text:'',style:`font: bold 11px Georgia; color:#ffdb8c;background:#201532ef;border:1px solid #eaae55;border-radius:12px;padding:3px 6px;white-space:pre;text-align:center;pointer-events:none;`});}
 paintEcho();
 const arrivals=[];G.units.forEach((u,i)=>{for(const s of u.ships)if(s.transport)s.runDir=dir;
 placeUnit(u,{yaw:start*Math.PI/2,spots:u.ships.map((s,j)=>({s,...safeEntry(start*(i<2?5:5.65),(i%2?1:-1)*(.22+j*.35),s.base,arrivals,.85)}))});});
 G.exitTag=spawn({label:true,at:[1,dir*5.85,.1,0],text:'EXIT',style:'font:bold 13px Georgia;color:#63ffd5;background:#082527;padding:4px;'});
 say('Six transports · '+exitHint(),'2 through to win · contacts flip at 30cm');await sleep(2);await turnStart();if(!over()){if(d)enemyTurn();else startTurn();}
}
function exitHint(){return canvas.width<canvas.height*.9?(G.runDir>0?'exit ↓':'exit ↑'):(G.runDir>0?'exit →':'exit ←');}
function paintEcho(){for(const c of G.echo){let group=G.echo.filter(q=>q.x===c.x&&q.z===c.z);c.tag.text=c===group[0]?group.map(q=>q.lit||!ATK()&&!G.auto?q.type:'△ '+q.id).join('\n'):'';c.tag.at.y=c===group[0] ? .28 : -40;}}
function scanEcho(s,x,z){if(!G.echo||s.team!==DEF())return;
 for(const c of G.echo)if(!c.lit&&segDist(x,z,s.x,s.z,c.x,c.z)<=3.00001){c.lit=true;G.undo=null;paintEcho();play('click',.7);say('Contact '+c.id+' · '+c.type,'deploys after movement');}}
async function revealEcho(voluntary){
 const targets=G.ships.filter(s=>alive(s)&&s.team===DEF());if(!targets.length)return;
 const distance=c=>Math.min(...targets.map(t=>distCm(t,c)));
 let left=voluntary?(targets.some(t=>t.order)?2:1):0;
 for(const c of [...G.echo].sort((x,y)=>distance(x)-distance(y))){
 if(voluntary){if(!left)break;if(!isAI(ATK())&&!await ask({title:'Wake contact '+c.id+' · '+c.type+'?',body:left+' activation(s) left · '+Math.round(distance(c))+'cm from nearest target',yes:'ACTIVATE',no:'SKIP'}))continue;left--;}else if(!c.lit)continue;
 const t=targets.slice().sort((p,q)=>distCm(c,p)-distCm(c,q))[0],yaw=Math.atan2(c.x-t.x,c.z-t.z),dir=fwd(yaw);
 destroy(c.tag);G.echo.splice(G.echo.indexOf(c),1);paintEcho();
 if(c.U){const u=musterUnit(G.fleets[ATK()],ATK(),c.U),spots=[];placeUnit(u,{yaw,spots:u.ships.map((s,i)=>({s,...safeEntry(c.x-dir[0]*.34*i,c.z-dir[1]*.34*i,s.base,spots)}))});}
 else {const o={team:ATK(),x:c.x,z:c.z,yaw,name:c.type,base:0,crit:{},weapons:[{name:'Cluster',bays:4,loaded:true}],faction:'support'};
 if(c.type==='Deadfall'){emitSalvo(o,{grp:[o],o,dir,yaw},d6()+2,'');Object.assign(G.salvos[G.salvos.length-1],{x:c.x,z:c.z});}
 else{const w=launchCraft(o,Array(1+Math.ceil(d6()/2)).fill('B'),{ship:t});w.x=c.x;w.z=c.z;}}
 await sleep(.5);
 }}
async function scenarioPhase() {
  G.phase = "scenario"; G.scen = globalThis.bfgScen ?? "fleet"; G.auto = !!globalThis.bfgAuto; G.atk = globalThis.bfgAtk ?? 1;
  say("Choose the battle", "a scenario from the rulebook, and who commands the Imperials");
  if (globalThis.bfgBench) { G.scen = globalThis.bfgBench.scen ?? "fleet"; G.auto = true; } else await new Promise((res) => { G.scenGo = res; }); G.scenGo = null;
  globalThis.bfgScen = G.scen; globalThis.bfgAuto = G.auto; globalThis.bfgAtk = G.atk;
  G.mode=['purge','strike','assault','navigate','iyanden'].includes(G.scen)?0:(globalThis.bfgBench?.mode??G.mode??0);
  if(G.scen==='mach'){G.mode=0;return machStart()}
  if(G.scen==='surprise136'){G.mode=0;return surprise136()}
  if(G.scen==='alien135'){G.mode=0;return alien135()}
  if(G.scen==='pelu'){G.mode=0;return pel83()}
  if(G.scen==='hidden'){G.mode=0;return hiddenRun();}
  buildPhase();
}
// Fleet Engagement (14_scenarios.md): each admiral picks a formation in secret; the table says who attacks and which
// set-up (A to D); where it gives two, both roll a D6 (+1 fastest ship, +1 best commander, +1 most escorts) and the higher picks
const FORM = { sphere: { sphere: [["B", null]], wedge: [["A", "atk"], ["C", "atk"]], cross: [["A", "atk"], ["D", "atk"]] },
  wedge: { sphere: [["A", "def"], ["C", "def"]], wedge: [["D", "atk"], ["D", "def"]], cross: [["B", null]] },
  cross: { sphere: [["A", "def"], ["D", "def"]], wedge: [["B", null]], cross: [["B", null]] } };
const FORMS = ["sphere", "wedge", "cross"];
async function formationPhase() {
  G.phase = "setup";
  const pickAI = () => FORMS[Math.floor(Math.random() * 3)];
  let mine;
  if (G.auto) mine = pickAI();
  else { const v = await ask({ title: "Fleet Engagement: choose your formation in secret", body: "SPHERE envelops, but a wedge breaks through it\nWEDGE storms thin lines, but can't turn on a cross\nCROSS runs abeam, but a sphere engulfs it", yes: "SPHERE", no: "CROSS", alt: "WEDGE" }); mine = v === true ? "sphere" : v === "alt" ? "wedge" : "cross"; }
  const theirs = pickAI();
  say(`Formations: ${winName(0)} ${mine.toUpperCase()}, ${winName(1)} ${theirs.toUpperCase()}`, "revealed together"); play("clank", .8); await sleep(1.6);
  let opts = FORM[mine][theirs], chooser = 0;
  if (opts.length > 1) {
    const ships = (t) => G.units.filter((u) => u.team === t).flatMap((u) => u.ships);
    const fast = [0, 1].map((t) => Math.max(...ships(t).map((q) => q.speed))), ld = [0, 1].map((t) => G.cmd[t]?.ld ?? Math.max(...ships(t).map((q) => q.ld))), esc = [0, 1].map((t) => ships(t).filter((q) => q.escort).length);
    const mod = (t) => (fast[t] > fast[1 - t] ? 1 : 0) + (ld[t] > ld[1 - t] ? 1 : 0) + (esc[t] > esc[1 - t] ? 1 : 0);
    let a, b; do { a = d6() + mod(0); b = d6() + mod(1); } while (a === b);
    G.dice = [{ v: a, hit: a > b }, { v: b, hit: b > a }]; play("dice", .7);
    chooser = a > b ? 0 : 1; say(`Set-up roll: ${winName(0)} ${a}, ${winName(1)} ${b} (with +1s for fastest ship, best commander, most escorts)`, `${chooser||G.auto?winName(chooser):"you"} pick${chooser ? "s" : ""} the set-up`); await sleep(1.4);
    if (chooser) opts = FORM[theirs][mine].map(([k, r]) => [k, r === "atk" ? "def" : r === "def" ? "atk" : r]); // Chaos's row, turned to yours
  }
  let pick = opts[0];
  if (opts.length > 1) {
    const label = ([k, r]) => `SET-UP ${k}${r ? ` · YOU ${r === "atk" ? "ATTACK" : "DEFEND"}` : ""}`;
    if (chooser === 0 && !G.auto) pick = (await ask({ title: "You pick the set-up", body: "A: the defender in the middle of the far edge, attackers in three divisions round it\nC: the defender deep in the middle, attackers up both flanks\nD: the defender in the middle, attackers in three divisions along the near edge", yes: label(opts[0]), no: label(opts[1]) })) ? opts[0] : opts[1];
    else pick = opts[Math.floor(Math.random() * opts.length)];
  }
  const [key, role] = pick;
  // the defender is the diagram's top; in B there's no attacker: the Imperials take the bottom
  G.setup = { key, top: key === "B" ? 1 : role === "def" ? 0 : 1, role };
  say(`Set-up ${key}${role ? `: the Imperials ${role === "atk" ? "attack" : "defend"}` : ": two lines, broadside to broadside"}`, key === "B" ? "both fleets deploy in three divisions, at least one ship or squadron in each" : role ? "the attacker must put a ship or squadron in every division" : "");
  await sleep(2);
}
// ---- setting the battlefield (bfgxr core s.39-40): pick a battlezone, then either roll the phenomena (a D6 for each
// 60 x 40 cm quarter of this 120 x 80 table, 4+ holds something from the zone's table) or take turns putting pieces
// down anywhere. The sunward edge is rolled first; every field and cloud lies with its long side along it.
const ZONES = ["Flare Region", "Mercurial Zone", "Inner Biosphere", "Primary Biosphere", "Outer Reaches", "Deep Space"];
const PHEN = [
  ["flare", "flare", "radiation", "rocks", "clouds3", "planetSM"],
  ["flare", "radiation", "rocks", "clouds3", "clouds3", "planetSM"],
  ["radflare", "rocks", "rocks3", "clouds3", "clouds3", "planetSM"],
  ["rocks", "rocks3", "cloud", "clouds3", "planetSM", "planetSM"],
  ["rocks3p1", "rocks3", "clouds3", "cloud", "planetSL", "planetSL"],
  ["rocks3", "rocks", "clouds3", "cloud", "rift", "moon"],
];
const PHEN_NAME = { flare: "solar flare", radiation: "radiation burst", radflare: "radiation burst or solar flare", rocks: "an asteroid field", rocks3: "D3 asteroid fields", rocks3p1: "D3+1 asteroid fields", cloud: "a gas/dust cloud", clouds3: "D3 gas/dust clouds", planetSM: "a planet (small/medium)", planetSL: "a planet (small/large)", rift: "a warp rift", moon: "a small planet (rogue moon)" };
const d3 = () => 1 + Math.floor(Math.random() * 3);
const SUNWARD = (v) => v === 1 ? { x: -1, z: 0, name: "the left short edge" } : v === 6 ? { x: 1, z: 0, name: "the right short edge" } : v <= 3 ? { x: 0, z: -1, name: "the far long edge" } : { x: 0, z: 1, name: "the near long edge" };
// a piece of each kind, its size rolled (core s.39). sizes in cm, the table's meters by CM
function makePiece(kind, size) {
  const along = G.sun && G.sun.x !== 0 ? Math.PI / 2 : 0; // long side parallel to the sunward edge
  if (kind === "planet") {
    // small 0-15cm across (gravity well 10cm), medium 16-25 (15cm), large 26-50 (30cm); my pick: large up to 40 on this table
    const dia = size === "large" ? 26 + Math.random() * 14 : size === "medium" ? 16 + Math.random() * 9 : 9 + Math.random() * 6;
    return { kind, size, r: dia / 2 * CM, well: (size === "large" ? 30 : size === "medium" ? 15 : 10) * CM, hue: [20, 200, 300, 45, 160][Math.floor(Math.random() * 5)] };
  }
  if (kind === "moon") return { kind, size: "small", r: 2.5 * CM, well: 10 * CM };
  if (kind === "rocks") { let w = d3() * 5, l = d3() * 5; if (w > l) [w, l] = [l, w]; return { kind, a: l / 2 * CM, b: w / 2 * CM, rot: along, dims: `${l} x ${w}cm` }; }
  if (kind === "cloud") { let w = d6() * 2, l = d6() * 5; if (w > l) [w, l] = [l, w]; return { kind, a: l / 2 * CM, b: w / 2 * CM, rot: along, dims: `${l} x ${w}cm` }; }
  if (kind === "rift") { const w = d3() * 5, l = d3() * 10; return { kind, a: l / 2 * CM, b: w / 2 * CM, rot: Math.random() * Math.PI, dims: `${l} x ${w}cm` }; }
}
// where a piece may stand: wholly over the table, its middle out of both deployment zones, touching no other piece
function pieceOK(P, x, z) {if(G.strike75&&isPlanet(P))return false;
  if(G?.scen==="docks"&&G.dockPlanet&&P.kind==="rocks")return dock.fieldOK(G,P,x,z);
  const R = extent(P);if(G.relay67?.spots.some(p=>Math.hypot(p.x-x,p.z-z)<1.5+R))return false;if(G.scen==='spaceport'&&Math.hypot(x,z-(G.north65?-1:1))<R+1.17)return false;
  if(G.scen==='breaker'&&[-3,-1.5,0,1.5,3].some(a=>Math.hypot(a-x,z)<R+.26))return false;
  if (Math.abs(x) > HW - R * .3 || Math.abs(z) > HD - R * .3) return false;
  if ([0, 1].some((tm) => zonesOf(tm, null, true).some((q) => inZone(q, x, z)))) return false;
  for (const T of terr()) if (T.kind !== "ring" && Math.hypot(T.x - x, T.z - z) < extent(T) + R + .05) return false;
  if (isPlanet(P)) for (const T of terr()) if (T.kind !== "ring" && Math.hypot(T.x - x, T.z - z) < R + P.well + extent(T)) return false;
  return true;
}
function addPiece(P, x, z, quiet) {
  const T = { ...P, x, z }; G.terrain.push(T); spawnPiece(T);
  if (!quiet) { play(T.kind === "rift" ? "warp" : isPlanet(T) ? "implode" : "engine", .55, T.kind === "rift" ? 1.2 : .7); burst(x, z, T.kind === "rift" ? [.6, .25, 310] : isCloud(T) ? [.6, .06, 300] : [.75, .12, 50], .4 + extent(T) * .3, 8); }
  return T;
}
function spawnPiece(T) {
  T.things = [];
  const grow = (t) => { const full = [t.size.x, t.size.y, t.size.z]; t.size.x = t.size.y = t.size.z = .001; fx.push({ born: clock, until: clock + 1.1, step: (k) => { if (t.size === undefined) return; const e = 1 - Math.pow(1 - k, 3) + .001; t.size.x = full[0] * e; t.size.y = full[1] * e; t.size.z = full[2] * e; } }); };
  if (isPlanet(T)) {
    const t = spawn({ planet: true, label: true, at: [1, T.x, -T.r * .33, T.z], size: [T.r * 2, T.r * 2, T.r * 2], color: T.kind === "moon" ? [.55, .01, 60] : [.6, .16, T.hue ?? 30] });
    T.things.push(t); grow(t);
  } else if (T.kind === "rocks") {
    const t = spawn({ rocks: true, label: true, at: [1, T.x, .12, T.z], size: [T.a * 2, .5, T.b * 2], rotation: [0, -T.rot, 0] }); T.things.push(t); grow(t);
  } else if (T.kind === "ring" && T.type === "rocks") {
    const mid = (T.rin + T.rout) / 2, w = Math.max(.12, T.rout - T.rin), n = Math.min(120, Math.ceil(6.283 * mid / (w * .9)));
    for (let i = 0; i < n; i++) { const a = i / n * 6.283, x = T.x + Math.cos(a) * mid, z = T.z + Math.sin(a) * mid; if (Math.abs(x) > HW + .2 || Math.abs(z) > HD + .2) continue; T.things.push(spawn({ rocks: true, label: true, at: [1, x, .1, z], size: [w, .35, w], rotation: [0, a * 3, 0] })); }
  }
}
// the moons and rings a planet brings (core s.39): medium D3-1 moons, large D6-2 moons and, on a 5+, D3 rings
function planetExtras(T) {
  const lines = [];
  const nm = T.size === "large" ? Math.max(0, d6() - 2) : T.size === "medium" ? Math.max(0, d3() - 1) : 0;
  for (let i = 0; i < nm; i++) {
    const dist = (d6() + d6()) * 10 * CM, a = Math.random() * 6.283, x = T.x + Math.cos(a) * (T.r + dist), z = T.z + Math.sin(a) * (T.r + dist);
    const M = makePiece("moon");
    if (!G.relay67?.spots.some(p=>Math.hypot(p.x-x,p.z-z)<1.5+M.r)&&(G.scen!=='spaceport'||Math.hypot(x,z-(G.north65?-1:1))>=M.r+1.17)&&Math.abs(x) < HW - M.r && Math.abs(z) < HD - M.r && !terr().some((U) => U.kind !== "ring" && Math.hypot(U.x - x, U.z - z) < extent(U) + M.r)) { addPiece(M, x, z); lines.push(`a moon ${Math.round(dist / CM)}cm out`); }
    else lines.push("a moon lands off the table");
  }
  if (T.size === "large" && d6() >= 5) {
    const nr = d3();
    for (let i = 0; i < nr; i++) { const w = d6() * CM, rin = T.r + d6() * 5 * CM, type = d6() <= 4 ? "cloud" : "rocks"; if(G.relay67?.spots.some(p=>{const d=Math.hypot(p.x-T.x,p.z-T.z);return d<rin+w+1.5&&d>rin-1.5}))continue;if(G.scen==='spaceport'){const d=Math.hypot(T.x,T.z-(G.north65?-1:1));if(d<=rin+w+1.17&&d>=rin-1.17)continue}addPiece({ kind: "ring", type, rin, rout: rin + w }, T.x, T.z, true); lines.push(`a ${type === "cloud" ? "gas/dust" : "asteroid"} ring ${Math.round(w / CM)}cm wide`); }
  }
  return lines;
}
async function rollSun() {
  const v = d6(); G.sun = { ...SUNWARD(v), hot: G.ter.zone <= 2 }; G.dice = [{ v, hit: true }]; play("dice", .7);
  say(`${sunDial45(G.sun)}  Sunward · ${G.sun.x?"short":"long"} edge (D6: ${v})`, G.sun.hot ? "this close to the star, gunnery fired sunward doubles its range shifts" : "Eldar sails still use this edge · normal gunnery shifts");
  await sleep(1.3);
}
async function randomTerrain() {
  const areas = [[-HW, 0, -HD, 0], [0, HW, -HD, 0], [-HW, 0, 0, HD], [0, HW, 0, HD]], names = ["far left", "far right", "near left", "near right"];
  const zone = G.ter.zone; let planet = !!G.strike75;
  for (let i = 0; i < 4; i++) {
    const v = d6(); G.dice = [{ v, hit: v >= 4 }]; play("dice", .6);
    if (v < 4) { say(`The ${names[i]} quarter: ${v}, empty space`, "a 4+ holds celestial phenomena"); await sleep(.9); continue; }
    let r, key;
    for (;;) { r = d6(); key = PHEN[zone][r - 1]; if (!/planet|moon/.test(key) || !planet) break; }
    G.dice = [{ v, hit: true }, { v: r, hit: true }]; play("dice", .6);
    const A = areas[i], found = [];
    const put = (P) => {
      for (let k = 0; k < 400; k++) {
        const x = A[0] + Math.random() * (A[1] - A[0]), z = A[2] + Math.random() * (A[3] - A[2]);
        if (pieceOK(P, x, z)) return addPiece(P, x, z);
      }
      return null;
    };
    if (key === "flare" || (key === "radflare" && d6() >= 4)) { G.effects.flares++; found.push("a solar flare (rolled each turn: on a 6)"); }
    else if (key === "radiation" || key === "radflare") { G.effects.bursts++; found.push("a radiation burst (rolled each turn: on 5+)"); }
    else {
      const n = key === "rocks3" || key === "clouds3" ? d3() : key === "rocks3p1" ? d3() + 1 : 1;
      const kind = key.startsWith("rocks") ? "rocks" : key.startsWith("cloud") ? "cloud" : key === "rift" ? "rift" : "planet";
      for (let k = 0; k < n; k++) {
        const P = kind === "planet" ? makePiece("planet", key === "moon" ? "small" : key === "planetSM" ? (d6() <= 5 ? "small" : "medium") : (d6() <= 3 ? "small" : "large")) : makePiece(kind);
        const T = put(P); if (!T) { found.push(`no room for ${PHEN_NAME[kind === "planet" ? key : kind] ?? kind}`); continue; }
        if (isPlanet(T)) { planet = true; found.push(`a ${T.size} planet, ${Math.round(T.r * 2 / CM)}cm across`, ...planetExtras(T)); }
        else found.push(`${kind === "rocks" ? "an asteroid field" : kind === "cloud" ? "a gas/dust cloud" : "a warp rift"} ${P.dims}`);
        await sleep(.35);
      }
    }
    say(`The ${names[i]} quarter: ${v}, then ${r} on the ${ZONES[zone]} table: ${PHEN_NAME[key]}`, found.join(" · "));
    await sleep(1.4);
  }
  if (!G.terrain.length && !G.effects.flares && !G.effects.bursts) say("Open space: nothing on the table", "every quarter rolled under 4");
}
// place anywhere: a roll-off, the winner picks first or second, then a piece at a time, PIECES each
async function placeTerrain() {
  const [a, b] = await rollOff("Terrain roll");
  let first;
  if(G.scen==='snake'){first=a>b?0:1;say('Terrain · '+a+' vs '+b,winName(first)+' places first');await sleep(1)}
  else if (a > b && !G.auto) first = (await ask({ title: `You won the terrain roll, ${a} to ${b}`, body: `you and Chaos take turns putting down ${PIECES} pieces each,\nanywhere between the deployment zones`, yes: "PLACE FIRST", no: "GO SECOND" })) ? 0 : 1;
  else { first = 0; say(`Chaos rolls ${b}, you ${a}: Chaos goes second`, "you put down the first piece"); await sleep(1.2); }
  const left = [PIECES, PIECES]; let turn = first;
  G.ter.step = "place";
  while (left[0] + left[1] > 0) {
    if (left[turn] > 0) {
      G.ter.turn = turn;
      if (isAI(turn)) { await sleep(.6); aiPiece(); await sleep(1.2); }
      else {
        G.ter.pick = null; G.ter.piece = null; say("Your piece", "pick a piece on the right, then click where it goes");
        const r = await new Promise((res) => { G.ter.wait = res; }); G.ter.wait = null;
        if (r === "done") { left[0] = 0; say("You're done placing", ""); await sleep(.6); turn = 1; continue; }
        await sleep(.5);
      }
      left[turn]--;
    }
    turn = 1 - turn;
  }
  G.ter.turn = -1;
}
// the table's mind: a field, cloud or rift between the fleets, nearer your side
function aiPiece() {
  const opts = ["rocks", "rocks", "cloud", "cloud", "rift"]; if (!terr().some(isPlanet)) opts.push("planet");
  const kind = opts[Math.floor(Math.random() * opts.length)], P = makePiece(kind, kind === "planet" ? ["small", "medium", "large"][Math.floor(Math.random() * 3)] : undefined);
  let best = null, bv = -1e9;
  for (let k = 0; k < 300; k++) { const x = (Math.random() * 2 - 1) * (HW - 1), z = (Math.random() * 2 - 1) * (HD - 1.6); if (!pieceOK(P, x, z)) continue; const v = (kind === "cloud" ? -z : z) * .3 + Math.random(); if (v > bv) { bv = v; best = [x, z]; } }
  if (!best) { say("Chaos finds no room for another piece", ""); return; }
  const T = addPiece(P, best[0], best[1]), extra = isPlanet(T) ? planetExtras(T) : [];
  say(`Chaos places ${kind === "planet" ? `a ${T.size} planet` : kind === "rocks" ? "an asteroid field" : kind === "cloud" ? "a gas/dust cloud" : "a warp rift"}`, [P.dims ?? `${Math.round(T.r * 2 / CM)}cm across`, ...extra].join(" · "));
}
async function field137(){
 G.phase='terrain';G.terrain=[];G.ter={zone:3,step:'rolling'};await rollSun();G.ter=null;
 for(let i=0;i<16;i++){
 const team=i%2?DEF():ATK(),p=field98(G.terrain);
 let spot=p;if(!isAI(team)&&!await ask({title:'Rift '+(i+1)+' of 16',body:'10 × 5cm · leave 10cm clear',yes:'AUTO PLACE',no:'I’LL PLACE'})){
 spot=await new Promise(res=>{G.dockTap=([x,z])=>{if(clear98(G.terrain,x,z)){G.dockTap=null;res([x,z])}else say('Too close','20cm apart · leave space for remaining rifts')}})}
 addPiece({kind:'rift',a:.5,b:.25,rot:0,dims:'10 × 5cm'},...spot);say('Rift '+(i+1)+' / 16','Convoy · follow the green exit');await sleep(.35)}
 for(let i=0;i<9;i++)spawn({label:true,glowbar:0,at:[1,5.99,.06,-.18-i*.45],size:[.09,.04,.31],color:[.92,.19,145],rotation:[0,0,0]});
 spawn({label:true,at:[1,4.15,.34,-1.7],text:canvas.width<canvas.height*.9?'EXIT ↓':'EXIT ▸',style:'font:bold 22px Georgia;color:#91ffc6;text-shadow:0 1px 3px black;'});
}
async function warp137(){for(const s of G.ships)if(s.team===ATK()&&s.lost&&!s.dead){
 const a=G.ships.filter(t=>alive(t)&&!t.escort&&!t.fixed&&!t.phase137);if(!a.length)continue;let j=0;
 if(!isAI(s.team))while(!await ask({title:s.name+' · warp anchor',body:a[j].name+' · return within 20cm on 2+',yes:'ROLL',no:'NEXT'}))j=(j+1)%a.length;
 const T=a[j],v=d6();say(s.name+' · warp '+v,v===1?'Still lost':'Materialising');if(v===1)continue;
 const okAt=(x,z)=>Math.hypot(x-T.x,z-T.z)<=2&&Math.abs(x)<6-s.base&&Math.abs(z)<4-s.base&&!terr().some(r=>inT(r,x,z,s.base))&&!G.ships.some(q=>alive(q)&&Math.hypot(x-q.x,z-q.z)<s.base+q.base);
 let spot;for(let i=0;i<180;i++){let x=T.x+Math.cos(i)*(.6+i*.007),z=T.z+Math.sin(i)*(.6+i*.007);if(okAt(x,z)){spot={x,z,yaw:-Math.PI/2};break}}
 if(!spot)continue;if(!isAI(s.team)){spot=await new Promise(res=>{G.riftPick={s,T,okAt,step:'spot',reach:2,res}});G.riftPick=null}
 s.lost=false;s.phase137=true;placeUnit({...s.unit,ships:[s]},{spots:[{s,...spot}],yaw:spot.yaw});float(s,'MATERIALISING','#96ecff')
 }}
async function solid137(team){for(const s of G.ships)if(s.phase137&&s.team===team&&alive(s)&&!G.ships.some(t=>t.team!==team&&alive(t)&&Math.hypot(t.x-s.x,t.z-s.z)<=t.base+s.base+.03)){s.phase137=false;const fail=!(await test111(s,'Materialise',2,()=>checkLd111(s))).ok;if(fail)s.weak66=G.turn;float(s,fail?'HALF POWER':'SOLID','#96ecff')}}

async function terrainPhase() {if(G.convoy98)return field137();
  G.phase = "terrain"; G.ter = { zone: G.exe76?ZONES.indexOf(G.apZone):(G.relay67||G.scen==='strike'||G.scen==='spaceport')?3:G.scen==='storm'?5:G.scen==='breaker'?4:G.ter0?.zone ?? 3, mode: G.ter0?.mode ?? "random", step: "setup", turn: -1 };
  say("Set the battlefield", "pick a battlezone and how the celestial phenomena go down");
  for (;;) {
    if(G.map109&&G.scen==="fleet")G.ter.mode="custom";else if (globalThis.bfgBench) G.ter.mode = "random"; else await new Promise((res) => { G.ter.go = res; }); G.ter.go = null; G.ter0 = { zone: G.ter.zone, mode: G.ter.mode };
    G.ter.step = "rolling"; G.terrain = []; G.effects = { flares: 0, bursts: 0, flareDone: false };
    say(`Battlezone: ${ZONES[G.ter.zone]}`, G.ter.mode === "random" ? "a D6 for each quarter of the table: 4+ holds phenomena" : `you and Chaos put down ${PIECES} pieces each`);
    await sleep(1);
    await rollSun();if(G.scen==='strike'){const p=makePiece('planet','large');G.strike75=addPiece(p,HW-4.5+p.r,0);}
    if(G.scen==='fleet'&&G.map109){for(let i=0;i<24;i++)if(G.map109&(1<<i))addPiece({kind:'rocks',a:.72,b:.44,rot:0,dims:'14 × 9cm'},(i%8-3.5)*1.42,Math.floor(i/8)*1.45-1.45,true);break}
    if (G.ter.mode === "random") await randomTerrain(); else await placeTerrain();
    if (G.ter.mode !== "random") break;
    G.ter.step = "review"; say("The battlefield is set", `${G.terrain.filter((T) => T.kind !== "ring").length} pieces${G.effects.flares ? ` · ${G.effects.flares} solar flare${G.effects.flares > 1 ? "s" : ""}` : ""}${G.effects.bursts ? ` · ${G.effects.bursts} radiation burst${G.effects.bursts > 1 ? "s" : ""}` : ""}`);
    const again = globalThis.bfgBench ? null : await new Promise((res) => { G.ter.go = res; }); G.ter.go = null;
    if (again !== "reroll") break;
    for (const T of G.terrain) for (const t of T.things ?? []) destroy(t); G.terrain = []; G.ter.step = "setup";
  }
  G.ter = null;
}
// the start of each turn (core s.40): solar flares (one per battle, on a 6) and radiation bursts (on 5+, D6 off every Ld)
function sunDial45(sun){
 if(!sun)return '';
 // Screen right is board -z in upright play, screen up is -x.
 const x=yaw?-sun.z:sun.x,z=yaw?sun.x:sun.z;
 return `☀${x<0?'←':x>0?'→':z<0?'↑':'↓'}${sun.hot?'×2':''}`;
}
function flareOrd45(roll=d6){
 let lost=0;
 for(const sv of [...G.salvos])if(roll()>=4){dropSalvo(sv,'BURNT OUT');lost++}
 for(const w of [...G.waves]){
  for(let i=w.sq.length-1;i>=0;i--)if(roll()>=4){w.sq.splice(i,1);w.saved?.splice(i,1);const piece=w.parts.splice(i,1)[0];if(piece)destroy(piece);lost++}
  trimWave(w);if(!w.sq.length&&G.wsel===w)G.wsel=null;
 }
 for(const m of [...(G.mines||[])])if(roll()>=4){removeMine(m);lost++}
 return lost;
}
async function turnStart(roll=d6) {
 // Standard resolves at contact. Only aaBattle opens a shared damage pool.

  G.rad = 0; G.flareNow=false; const E = G.effects; if (!E) return;
  if (E.flares && !E.flareDone) {
    const r = Array.from({ length: E.flares }, roll); G.dice = r.map((v) => ({ v, hit: v === 6 })); play("dice", .6);
    if (r.includes(6)) {
      E.flareDone = G.flareNow = true; say("SOLAR FLARE!", "sunward blast · reactive hulls immune · unshielded ships take a hit, critical on 4+ · ordnance gone on 4+");
      play("implode", .9, 1.3); fx.push({ until: clock + .8, step: (k) => { cam.shake = (1 - k) * .05; } });
      // Snapshot the shields before neighbouring blast markers depress them.
      const exposed=G.ships.filter(q=>alive(q)&&!q.forge138&&!q.rh).map(s=>[s,shieldsNow(s)===0]);
      for(const [s,bare] of exposed)if(alive(s)&&!s.forge138){
        const offset=s.base+BM*.6;G.blasts.push(blastAt(s.x+G.sun.x*offset,s.z+G.sun.z*offset)); burst(s.x, s.z, [.95, .12, 70], .3, 5);
        if (bare) { const was = crippled(s), res = await receive76(s, 1, { shields: false, from: s, critOn: 4 }); float(s, `FLARE -${res.dmg}${res.names.length ? " · " + res.names.join(", ") : ""}`, "#ffd23f"); await afterDamage(s, s, res, was); if (over()) return; }
      }
      const losses=flareOrd45(roll);if(losses)say('Solar flare · '+losses+' ordnance markers lost','4+ per marker, including patrols');
      await sleep(1.4);
    }
  }
  if (E.bursts) {
    const r = Array.from({ length: E.bursts }, roll);
    if (r.some((v) => v >= 5)) { G.rad = roll(); G.dice = [...r.map((v) => ({ v, hit: v >= 5 })), { v: G.rad, hit: true }]; play("dice", .6); play("shield", .8, .6); say(`RADIATION BURST: interference ${G.rad}`, `-${G.rad} Ld except Eldar sails and reactive hulls · commanders' re-rolls only for their own ship or squadron`); await sleep(1.6); }
  }
}
// asteroid fields (core s.39): an Ld test on 2D6 (3D6 on All Ahead Full) as a ship enters; an escort may re-roll;
// a fail is D6 damage (shields stop it, no blast markers). A squadron tests once: capital ships that touch take D6
// each, escorts share the one D6 in the order they move
async function ownGoal94(group,roll=d6){for(const m of group)if(m.looted&&!m.dead&&roll()<=3){const was=crippled(m);hullLoss(m,1);float(m,'LOOTED · −1 HP','#ff8740');await afterDamage(m,m,{dmg:1},was)}}
async function rockTest(s, T) { if(hasUp(s,"field")||s.spd&&s.escort)return;
  const u = s.unit, key = `${G.turn}:${G.actor}`;
  let R = !s.out && u.rock && u.rock.key === key ? u.rock : null;
  if (!R) {
    const {ld,r,ok}=await test111(s,'Asteroids',s.order==='aaf'?3:2,()=>s.faction==='tyranids'?10:checkLd111(s),s.escort||s.spd);


    G.dice = r.map((v) => ({ v, hit: ok })); play("dice", .7);
    if(!ok)await ownGoal94(s.out?[s]:mates(s));
    R = { key, ok, pool: ok ? 0 : d6() }; R.pool0 = R.pool; if (!s.out) u.rock = R;
    say(`${unitName(s)} enters an asteroid field: ${r.reduce((a, b) => a + b, 0)} vs Ld ${ld}${s.escort ? " (escorts re-roll a fail)" : ""}`, ok ? "it threads the rocks" : `it fails: ${s.escort ? `${R.pool} damage shared by the escorts that touch it` : "D6 damage to each ship that touches it"}, shields stop it`);
    await sleep(.6);
  }
  if (R.ok) { float(s, "THREADS THE ASTEROIDS", "#9fd8ff"); return; }
  if(s.dead)return; s.rockFail = true;
  let n;
  if (s.escort) { n = Math.min(R.pool, Math.max(1, Math.ceil(R.pool0 / Math.max(1, mates(s).length)))); R.pool -= n; if (n <= 0) return; }
  else n = d6();
  const was = crippled(s), res = await receive76(s, n, { shields: true, from: T, noBlast: true });
  play("hit", .8, .7); burst(s.x, s.z, [.55, .05, 50], .35, 8); if (res.absorbed) shieldFlash(s);
  float(s, res.dmg ? `ASTEROIDS -${res.dmg}` : "SHIELDS HOLD", res.dmg ? "#ffd23f" : "#9fd8ff");
  say(`Asteroids strike ${s.name}: ${n} hit${n === 1 ? "" : "s"}, ${res.dmg} damage`, `${res.absorbed} on shields${res.names.length ? " · CRITICAL: " + res.names.join(", ") : ""}`);
  await sleep(.6); await afterDamage(s, T, res, was);
}
// warp rifts (core s.39): 3D6 against Ld as a ship enters; pass and it comes out up to 2D6 x 10cm away, facing any way;
// fail and it is lost in the warp (after the battle a 1 is destroyed, else it counts as disengaged)
async function riftTest(s, T) {
  const {ld,r,v,ok}=await test111(s,'Warp rift',3,()=>s.faction==='tyranids'?10:checkLd111(s)-(s.spd?2:0));
  G.dice = r.map((q) => ({ v: q, hit: ok })); play("dice", .7); play("warp", .6, 1.4);
  if (!ok) {
    await ownGoal94([s]);if(s.dead)return "stop";
    say(`${s.name} is LOST IN THE WARP: ${v} vs Ld ${ld} on 3D6`, s.spd?"Eldar return on 3+":"returns on 2+");
    burst(s.x, s.z, [.6, .25, 310], .8, 16); s.lost = true; s.off = true; s.order = null;
    if (s.thing) { destroy(s.thing); s.thing = null; } put(s.tag, "text", "");
    if (s.team === 0) G.losses++;
    await sleep(1); return "stop";
  }
  const a = d6(), b = d6(), max = (a + b) * 10;
  G.dice = [...r.map((q) => ({ v: q, hit: true })), { v: a, hit: true }, { v: b, hit: true }];
  say(`${s.name} navigates the warp rift: ${v} vs Ld ${ld}`, `it comes out up to ${max}cm away (2D6 x 10: ${a} ${b}), facing any way`);
  if (s.thing) s.thing.at.y = -5;
  const reach = max * CM + Math.max(T.a, T.b);
  const okAt = (x, z) => Math.abs(x) < HW - s.base && Math.abs(z) < HD - s.base && Math.hypot(x - T.x, z - T.z) <= reach && !terr().some((U) => U.kind === "rift" && inT(U, x, z, s.base)) && !G.ships.some((q) => q !== s && onTable(q) && Math.hypot(q.x - x, q.z - z) < q.base + s.base + .01);
  let spot;
  if (!isAI(s.team)) {
    spot = await new Promise((res) => { G.riftPick = { s, T, reach, okAt, step: "spot", res }; });
    G.riftPick = null;
  } else {
    let bv = -1e9;
    for (let k = 0; k < 160; k++) { const ang = Math.random() * 6.283, d = Math.random() * reach, x = T.x + Math.cos(ang) * d, z = T.z + Math.sin(ang) * d; if (!okAt(x, z)) continue;
      const tg = G.ships.filter((q) => q.team !== s.team && alive(q)).sort((p, q) => Math.hypot(p.x - x, p.z - z) - Math.hypot(q.x - x, q.z - z))[0], yaw = tg ? Math.atan2(-(tg.x - x), -(tg.z - z)) + Math.PI / 2 : s.yaw;
      const v2 = score(s, x, z, yaw); if (v2 > bv) { bv = v2; spot = { x, z, yaw }; } }
  }
  if (spot) { s.x = spot.x; s.z = spot.z; s.yaw = spot.yaw; }
  if (s.thing) { s.thing.at.y = SHIP_Y; } burst(s.x, s.z, [.6, .25, 310], .6, 12); play("warp", .5, 1.6); float(s, "OUT OF THE WARP", "#e9b8f2");
  await sleep(.5); return "stop";
}
// what the move under the hand would fly into: said in the hint before it's made
function terrHint(s) {
  const p = G.head ? G.head.path : pathFor(s, hoverP[0], hoverP[1]); if (!p || !p.valid) return "";
  const pts = [[s.x, s.z], ...p.pts.slice(1)];
  if (terr().some((T) => T.kind === "rift" && pathCross(pts, T, s.base))) return `into the warp rift: 3D6 ≤ Ld ${unitLd(s)} or lost in the warp`;
  if (terr().some((T) => isRocks(T) && pathCross(pts, T, s.base))) return `through asteroids: ${s.order === "aaf" ? "3D6" : "2D6"} ≤ Ld ${unitLd(s)} or D6 damage`;
  if (terr().some((T) => isCloud(T) && inT(T, p.x, p.z, s.base))) return "ends in a gas cloud: a blast marker to it (shields, Ld, repairs) · 5cm slower";
  if (blastOn(s) || G.blasts.some((b) => pts.some((q, i) => i && segDist(pts[i - 1][0], pts[i - 1][1], q[0], q[1], b.x, b.z) < s.base + BM))) return "through blast markers: the move is 5cm shorter";
  return "";
}
// high orbit (core s.39): a free turn toward the planet's centre, up to 45°, as a ship starts and as it ends its move
const orbitTurn = (s) => { if(s.charging||s.spd||s.cls==='levi96'||s.cls==='rok87')return 0;const T = wellOf(s); if (!T) return 0; const want = Math.atan2(-(T.x - s.x), -(T.z - s.z)); return clamp(wrap(want - s.yaw), -Math.PI / 4, Math.PI / 4); };
// Keep the real facing (including the undo snapshot) untouched during a preview.
const orbitLabel = d => +(Math.abs(d)*180/Math.PI).toFixed(1)+'°';
async function chooseOrbit(s,limit,begin){
 const game=G, max=Math.abs(limit)*180/Math.PI,sign=Math.sign(limit);
 const dial={s,begin,max,sign,value:max};
 const ok=await ask({orbit:dial});
 if(!ok||G!==game||!alive(s)||G.phase==='over'||dial.value<=0)return 0;
 return sign*Math.min(Math.abs(limit),dial.value*Math.PI/180);
}
async function orbitStart(s,limit){
 const d=await chooseOrbit(s,limit,true);if(!d)return;
 if(G.aaUnit)G.aaCommitted=true;s.yaw=wrap(s.yaw+d);s.orbitA=G.turn;
 float(s,'ORBIT '+orbitLabel(d),'#9fd8ff');play('engine',.3,1.3);
}
async function orbitEnd(s){
 const limit=orbitTurn(s);if(Math.abs(limit)<.00001||G.phase==='over')return;
 const d=isAI(s.team)?(score(s,s.x,s.z,s.yaw+limit)>score(s,s.x,s.z,s.yaw)+.3?limit:0):G.phase==='move'?await chooseOrbit(s,limit,false):0;
 if(!d)return;
 const y0=s.yaw;for(let i=1;i<=12;i++){s.yaw=wrap(y0+d*i/12);await sleep(.02)}
 float(s,'ORBIT '+orbitLabel(d),'#9fd8ff');play('engine',.3,1.3);
}
function drawOrbit(d){
 if(!d&&!hud.bearingKeys)return;
 const buttons=hud.bearingKeys??=Array.from({length:5},()=>{const b=spawn({press:{},style:'display:none;',text:''});globalThis.bfgBoxes.push(b);return b});
 if(!d){for(const b of buttons)put(b,'style','display:none;');return}
 const [ax,ay,aw,ah]=canvas.safeArea,w=Math.min(406,aw-14),x=ax+(aw-w)/2,y=ay+ah-155;
 const plate=(left,top,width,height)=>PLATE+`position:absolute;z-index:26;left:${left}px;top:${top}px;width:${width}px;height:${height}px;text-align:center;white-space:pre;display:flex;align-items:center;justify-content:center;font:bold ${w<310?12:14}px/19px Georgia;`;
 const trim=[-5,-1,0,1,5],labels=['−5°','−1°','MAX','+1°','+5°'];
 for(let j=0;j<5;j++){
  const b=buttons[j];put(b,'text',labels[j]);put(b,'style',plate(x+j*w/5,y+52,w/5-2,44)+'color:#a1e7ff;&:active{filter:brightness(1.5);}');
  if(globalThis.deckPress1046(b)){d.value=j===2?d.max:clamp((trim[j]<0?Math.ceil(d.value-1e-6):Math.floor(d.value+1e-6))+trim[j],0,d.max);play('click',.45)}
 }
 const turn=d.sign*d.value*Math.PI/180;
 put(hud.ask,'text',d.s.name+'  ·  '+(d.begin?'BEFORE MOVE':'AFTER MOVE')+'\n'+(d.sign>0?'↶ PORT':'STARBOARD ↷')+'  '+orbitLabel(turn)+'  /  '+orbitLabel(d.max*Math.PI/180)+'  ·  HIGH ORBIT');
 put(hud.ask,'style',plate(x,y,w-2,50)+'color:#ffe1a1;overflow:hidden;');
 put(hud.yes,'text',d.value?'TURN '+orbitLabel(turn):'HOLD');put(hud.yes,'style',plate(x,y+99,w/2-2,48)+'color:#ffd23f;border-color:#e4ab45;');
 put(hud.no,'text',d.begin?'CANCEL':'HOLD HEADING');put(hud.no,'style',plate(x+w/2,y+99,w/2-2,48)+'color:#a1e7ff;');put(hud.alt,'style','display:none;');
}

// ---- disengaging (core s.37): at the end of its movement phase a ship (or an escort squadron, as one) may test Ld:
// +1 per blast marker within 5cm, +3 with celestial phenomena within 15cm (anywhere during a flare or radiation burst),
// -1 per enemy ship or ordnance marker within 15cm. Pass: it leaves the battle. Fail: no guns, ordnance or orders but
// Brace for the rest of the turn, and a capital ship that tried falls out of its squadron for good. A ship or squadron
// at Ld 1 or less must try.
function disengageLd(s) {
  const grp = s.escort ? mates(s).filter(q=>!grips5(q).length) : [s], base = Math.max(undivLd(s),s.escort ? unitLd(s) : ldNow(s))-slaNear(s), within = (o, cm) => grp.some((m) => Math.hypot(o.x - m.x, o.z - m.z) <= cm * CM + 1e-7);
  const bm = G.blasts.filter((b) => within(b, 5)).length, cel = G.rad || G.flareNow || terr().some((T) => grp.some((m) => inT(T, m.x, m.z, 15 * CM))) ? 3 : 0;
  const foes = G.ships.filter((q) => q.team !== s.team && !q.phase137 && alive(q) && within(q, 15)).length + [...G.waves.filter((w) => w.team !== s.team), ...G.salvos.filter((v) => v.team !== s.team && v.str > 0),...(G.mines||[]).filter(m=>m.team!==s.team)].filter((o) => !!o.low===!!s.low&&within(o, 15)).length;
  return { ld: Math.min(10, base + bm + cel - foes+(hasUp(s,"silent")?2:0)), bm, cel, foes, grp };
}
// Massive claws (Xenos 13) are a tether, not the total lock of a drawn boarding.
function orkGear921(q,k){return alive(q)&&!crippled(q)&&hasUp(q,k)}
function grips5(s){
 if(!s.hooks5||!alive(s))return [];
 return [...s.hooks5].filter(q=>alive(q)&&!!q.low===!!s.low&&(s.grip5===q||q.grip5===s));
}
function release5(s){const t=s.grip5;if(!t)return;s.grip5=null;if(t.grip5!==s){s.hooks5.delete(t);t.hooks5.delete(s)}float(s,'CLAWS RELEASE','#ffbc85')}
function carry5(s){
 for(const t of grips5(s)){
 const hunter=s.grip5===t?s:t;
 if(!alive(s)||t.fixed||t.lockWith||t.aaLock||t.carried5===G.turn){if(!touching(s,t))release5(hunter);continue}
 const radius=s.base+t.base,orig=t.yaw;
 let spot=null;
 for(let i=0;i<=36;i++)for(const sign of [-1,1]){
 const a=(hunter===s?s.yaw:s.yaw+sign*Math.PI/2)+(hunter===s?sign*i:i-18)*Math.PI/72;
 const [fx,fz]=fwd(a),x=s.x+radius*fx,z=s.z+radius*fz;
 if(Math.abs(z)>HD-t.base||(s.low?x<LO.x0+t.base||x>LO.x1-t.base:Math.abs(x)>HW-t.base))continue;
 if(hunter===s&&i>18)continue;
 const desired=hunter===s?a+(wrap(orig-a)<0?-1:1)*Math.PI/2:a+Math.PI;
 const delta=wrap(desired-orig),rot=Math.sign(delta)*Math.max(0,Math.abs(delta)-Math.PI/4+.00001);
 if(!spot||Math.abs(rot)<spot.cost)spot={x,z,yaw:wrap(orig+rot),cost:Math.abs(rot)};
 }
 if(!spot){release5(hunter);continue}
 t.x=spot.x;t.z=spot.z;t.yaw=spot.yaw;t.carried5=G.turn;G.undo=null;
 for(const q of grips5(t))if(!touching(t,q))release5(q.grip5===t?q:t);
 }
}
function canLeave50(s){return !s.fixed&&!s.lockWith&&!s.aaLock&&!s.rescue&&!grips5(s).length&&!ambushed(s)}
function followExit50(s){return !!s.escort&&s.unit.ships.some(m=>m.disengaged)}
async function disengageTests(team) {
  const done = new Set();
  for (const s of G.ships.filter((q) => q.team === team && alive(q))) {
    if (done.has(s) || !alive(s)||!canLeave50(s)) continue;
    const forced = followExit50(s)||disengageLd(s).ld <= 1, want = s.disengage || forced || (isAI(team) && !(G.scen==='docks'&&team===ATK()) && mindOf(team)==='sharp' ? sharpFlee(s) : isAI(team) && !(G.scen==='docks'&&team===ATK()) && !s.escort && s.hp <= 2 && crippled(s) && G.ships.some((q) => q.team !== team && alive(q) && distCm(q, s) < 45));
    if (!want) continue;
    const D = disengageLd(s); D.grp.forEach((m) => done.add(m));
    const res111=s.faction==='necrons'?{r:[0,0],ok:true,ld:D.ld}:await test111(s,'Disengage',2,()=>disengageLd(s).ld);D.ld=res111.ld;let [a,b]=res111.r,ok=res111.ok;
    if(!ok&&!res111.again&&s.faction==='orks'){const roll=await bossTry51(s,'DISENGAGE',D.ld);if(roll){[a,b]=roll;ok=a+b<=D.ld;if(!alive(s))continue;D.grp=D.grp.filter(alive)}}
    G.dice = [{ v: a, hit: ok }, { v: b, hit: ok }]; play("dice", .7);   // Necrons: Without a Trace, no test
    const who = s.escort && D.grp.length > 1 ? s.unit.name : s.name;
    const mods = [D.bm ? `+${D.bm} blast` : "", D.cel ? "+3 phenomena" : "", D.foes ? `-${D.foes} enemies near` : ""].filter(Boolean).join(", ");
    if (ok) {
      say(`${who} disengages: ${a + b} vs Ld ${D.ld}${followExit50(s) ? " (squadron leaving)" : forced ? " (forced: Ld 1)" : ""}`, `cuts power and drifts out of the fight${mods ? ` · ${mods}` : ""} · ${D.grp.some(greed7)?"Insatiable Greed · full loss below 25% VP":D.grp.some(crippled) ? "crippled: a quarter of its points to the enemy" : "a tenth of its points to the enemy (scattered)"}`);
      for (const m of D.grp) { m.off = true; m.disengaged = true; m.order = null; burst(m.x, m.z, [.6, .05, 240], .3, 6); if (m.thing) { destroy(m.thing); m.thing = null; } put(m.tag, "text", ""); }
      play("engine", .6, .6);
    } else {
      await ownGoal94(D.grp);if(s.dead)continue;
      if(hasUp(s,'silent')){const f=fwd(s.yaw);s.x+=f[0];s.z+=f[1];if(Math.abs(s.x)>HW||Math.abs(s.z)>HD){s.off=true;s.disengaged=true;if(s.thing)destroy(s.thing);s.thing=null;}}
      say(`${who} fails to disengage: ${a + b} vs Ld ${D.ld}`, `no guns, ordnance or orders (but Brace) for the rest of the turn${mods ? ` · ${mods}` : ""}${!s.escort && s.unit.ships.length > 1 ? " · it leaves its squadron" : ""}`);
      for (const m of D.grp) { m.noAct = turnKey(); float(m, "DISENGAGE FAILS", "#ff8a7a"); if (!m.escort) { m.solo = true; m.out = true; } }
    }
    s.disengage = false; await sleep(.9); if (over()) return;
  }
}
// ---- ramming (core s.12): on All Ahead Full, before the 4D6, a ship may declare a ram on one enemy. Ld test: 3D6 on a
// smaller target, 1D6 on a larger one, else 2D6. Pass and touch its base: D6 per starting hit of the rammer vs the
// armour of the side struck; the target rolls back its starting hits (half, rounded up, unless front to front) vs the
// rammer's prow armour. No shields; the move goes on.
const sizeOf = (s) => s.escort ? 0 : s.large ? 2 : 1;
function ramTarget(s) {
  const f = fwd(s.yaw), reachM = speedM(s) + 24 * CM; let best = null, bd = 1e9;
  for (const t of G.ships) if (!t.phase137&&!s.phase137&&t.team !== s.team && alive(t)) { const a = (t.x - s.x) * f[0] + (t.z - s.z) * f[1]; if (a <= 0 || a > reachM + t.base) continue; const off = segDist(s.x, s.z, s.x + f[0] * reachM, s.z + f[1] * reachM, t.x, t.z); if (off < s.base + t.base - .01 && a < bd) { bd = a; best = t; } }
  return best;
}
async function maul5(s,t,roll=d6){
 const claws=s.claws5||0,n=claws||s.tendrils5||0;if(!n||crippled(s)||!alive(t)||!alive(s)||t.dead||s.team===t.team||!!s.low!==!!t.low)return;
 const mark=G.turn+':'+s.team;if(s.maulTurn!==mark){s.maulTurn=mark;s.maulTargets=new Set()}if(s.maulTargets.size)return;s.maulTargets.add(t);G.undo=null;
 const need=claws?4:thinArmour(t);let h=0;for(let i=0;i<n;i++)if(roll()>=need||claws&&s.ram?.t===t&&roll()>=need){if(evades5(t))addBlast(t,s);else h++}
 float(t,(claws?'CLAWS ':'TENDRILS ')+h+' / '+n,'#ff92cb');
 if(h){await braceChance(t,s,h);await maulDamage5(s,t,h,claws)}
 if(!claws)return;
 if(h<2||!alive(t)){if(s.grip5===t)release5(s);return}
 if(s.grip5===t)return;
 s.shortGrip5=(s.travel43||0)+1e-5<moveRules(s).min?G.turn:null;
 s.grip5=t;(s.hooks5??=new Set()).add(t);(t.hooks5??=new Set()).add(s);
 s.haltGrip5=G.turn;s.disengage=t.disengage=false;
 say(s.name+' grapples '+t.name,s.shortGrip5===G.turn?'Halted below minimum speed · cannot board':'Claws hold · neither can disengage');float(s,'GRAPPLED','#ffb35a');
}
async function maulDamage5(s,t,h,claws){
 if(!alive(t))return;const was=crippled(t);
 let res={dmg:0,names:[],saved:0,absorbed:0};if(claws)res=await receive76(t,h,{shields:false,from:s});else for(let i=0;i<h;i++){if(!raidSaved(t)){hullLoss(t,1);res.dmg++}for(let j=d3();j>0;j--){if(evades5(t,s))continue;let v=await skull75(t,await raidV(s,t));if(raidSaved(t)||v<(t.escort?4:2))continue;threat48(t,s);const c=t.escort?{name:'RAID',extra:1}:critRoll(t,v,s,true);res.names.push(c.name);if(c.extra){hullLoss(t,c.extra,true);res.dmg+=c.extra}}}
 if(!G.pending){say(s.name+(claws?' · claws':' · tendrils')+' → '+t.name+' · '+res.dmg+' damage',t.hp+'/'+t.maxHp+' hull'+(res.names.length?' · '+res.names.join(', '):''));float(t,res.dmg?'−'+res.dmg+' HULL':'SAVED','#ffac81')}
 await afterDamage(t,s,res,was);
}
async function declareRam(s) {if(s.spd||s.cool102)return;
  const t = ramTarget(s); if (!t) return;
  let want;
  if (isAI(s.team)) want = mindOf(s.team)==='sharp' ? sharpRam(s,t) : sizeOf(t) <= sizeOf(s) && (t.hp <= 3 || crippled(t) || s.hp >= t.hp);
  else want = await ask({ title: `${s.name} is on All Ahead Full: ram ${t.name}?`, body: `${t.name} lies dead ahead. Ld test on ${sizeOf(t) < sizeOf(s) ? "3D6" : sizeOf(t) > sizeOf(s) ? "1D6" : "2D6"}\npass and touch it: ${s.maxHp} dice vs its armour, it hits back`, yes: "RAMMING SPEED!", no: "JUST BURN" });
  if (!want) return;
  const n = (sizeOf(t) < sizeOf(s) ? 3 : sizeOf(t) > sizeOf(s) ? 1 : 2), {r,v,ld} = hasUp(s,'goff73')?{r:[],v:0,ld:10}:await test111(s,'Ram',n,()=>Math.max(ldNow(s),undivLd(s))-slaNear(s)), ok = hasUp(s,'goff73')||v <= ld;
  G.dice = r.map((q) => ({ v: q, hit: ok })); play("dice", .7);
  say(`${s.name} declares a ram on ${t.name}: ${v} vs Ld ${ld} on ${n}D6`, ok ? "it lines up for the strike" : "it misses its line: the burn goes on without a ram");
  float(s, ok ? "RAMMING SPEED!" : "RAM MISSES ITS LINE", ok ? "#ff7a2a" : "#c9b9cf"); await sleep(.7);
  if (ok) s.ram = { t, done: false };
}
async function ramHit(s, t) {
  s.ram.done = true;
  if(attemptSaved61(s,t,'RAM'))return;
  const was0 = G.busy; G.busy = true;
  const side = arcOf(bearing(t, s.x, s.z)), armor = facingArmour(t,side), head = side === "front";
  const krush=hasUp(s,'krush78')||hasUp(s,'ram78')||heavy78.split(' ').slice(1).includes(s.cls);
  const wt=crippled(t),ws=crippled(s),first=krush?await receive76(t,1,{shields:false,from:s}):null;
  const r1 = Array.from({ length: s.cls==='brute'?4:s.maxHp }, d6), h1 = r1.filter((v) => v >= armor).length;
  const n2 = head ? t.maxHp : Math.ceil(t.maxHp / 2), r2 = Array.from({ length: n2 }, d6), h2 = r2.filter((v) => v >= facingArmour(s,"front")).length;
  G.dice = [...r1.map((v) => ({ v, hit: v >= armor })), ...r2.map((v) => ({ v, hit: v >= facingArmour(s,"front"), lance: true }))];
  play("boom", 1, .8); play("hit", 1, .7); burst((s.x + t.x) / 2, (s.z + t.z) / 2, [.9, .15, 50], .8, 20); fx.push({ until: clock + .6, step: (k) => { cam.shake = (1 - k) * .1; } });
  try { if (s.team !== t.team && h1 >= 3) page.moment(`${s.name} rams the ${t.name}`, 6, 3); } catch (e) {}
  const rt = await receive76(t, h1, { shields: false, from: s }), rs = await receive76(s, h2, { shields: false, from: t });
  if(first){rt.dmg+=first.dmg;rt.names.unshift(...first.names)}
  float(t, `RAMMED -${rt.dmg}`, "#ff7a2a"); float(s, `-${rs.dmg}`, "#ffb35a");
  say(`${s.name} RAMS ${t.name}: ${rt.dmg} damage dealt, ${rs.dmg} taken`, `${krush?'Krusha +1 · ':''}${r1.length} dice vs ${armor}+ (${side} armour) · ${t.name} hits back with ${n2}${head ? " (head to head)" : " (half: not head to head)"} vs ${facingArmour(s,"front")}+ · no shields${[...rt.names, ...rs.names].length ? " · CRITICAL: " + [...rt.names, ...rs.names].join(", ") : ""}`);
  await sleep(.9);
  await afterDamage(t, s, rt, wt,5); await afterDamage(s, t, rs, ws);
  G.busy = was0;
}
// ---- boarding (core s.32): a ship in base contact may board instead of firing; resolved in its own end phase. Troop
// rating: hits left (+ turrets defending); +1 higher, +2 double, +3 triple, +4 quadruple; +1 blast markers on the enemy,
// +1 enemy on special orders, +2 enemy crippled, Chaos crews +1. The loser takes the difference; each side checks for a
// critical by the table; 0 hits from boarding makes a drifting hulk; a draw locks the two ships together
const BOARD_CRIT = { 1: [5, 5], 2: [5, 4], 3: [6, 3], 4: [6, 2] };
const canBoard = s => s.forge138|| s.phase137|| s.standby136||s.cool102||s.ghost53||s.shortGrip5===G.turn||s.lockWith||s.aaLock||s.board?[]:G.ships.filter(t=>t.team!==s.team&&alive(t)&&!!t.low===!!s.low&&touching(s,t)&&!t.lockWith&&(!t.aaLock||G.ships.some(q=>q.board===t)));
// Adeptus Mechanicus (02_adeptus-mechanicus.md): an attacker hit-and-running a Mechanicus ship may re-roll; the second stands
const titan=s=>s?.cls?.startsWith('gk');
const elite=s=>s?.company34||['marines','tyranids'].includes(s?.faction)||hasUp(s,'kboss');
async function skull75(t,v,crit=false){
 if(!hasUp(t,'skull73')||v<2)return v;
 if(isAI(t.team)||t.escort)return v-1;
 const choice=await ask({title:'Deathskulls · '+t.name,body:(crit?'Critical ':'Raid result ')+v+' · choose modifier\n1 repels · 2–5 armament · 6 engine\n7 fire · 8 thrusters · 9 bridge\n10 shields · 11 breach · 12+ collapse',yes:'−1 → '+(v-1),no:'KEEP '+v,alt:'+1 → '+(v+1)});
 return v+(choice==='alt'?1:choice?-1:0);
}
const raidMod=(a,t,boat=false)=>-Number(boat&&hasUp(t,'mucous62'))+Number(!!t.ghost53)+Number(!!a?.term55)+Number(hasUp(a,'aspect53'))+Number(!!a?.shadow5)+Number(elite(a))-Number(elite(t))-Number(hasUp(t,"incubi5"));
function prize7(a,n){if(!n)return;(G.captiveVP??=[0,0])[a.team]+=n;float(a,'CAPTIVES +'+n+' VP','#ffe499')}
async function raid7(a,t,boat=false,module=null){
 a.reveal8=true;const imp=!!module,ai=isAI(a.team),lines=[];let dmg=0;
 const hurt=(n,raid=true)=>{hullLoss(t,n,raid,a);dmg+=n};
 const output=()=>({dmg,line:lines.join(' · ')});
 const spared=()=>t.braced&&d6()>=4;
 const weak=crippled(t)||!t.escort&&hasUp(a,'witch5');
 if(imp){
 const die=d6();if(die===1)return {dmg,line:'Impaler missed'};
 const armour=facingArmour(t,arcOf(bearing(t,module.x,module.z)));
 if(die>=armour&&!spared()){hurt(1,false);lines.push('Blades −1');if(!t.hp)return output()}
 }
 const take=!G.echo&&(ai?(!t.escort&&!weak&&t.hp>4&&!hasUp(a,'incubi5')):await ask({title:imp?'Impaler connected':'Dark Eldar raid',body:t.name+' · take '+(imp?'D6 × 5':'5')+' VP instead of attacking? Brace may prevent capture.',yes:'CAPTIVES',no:'ATTACK'}));
 if(take){const n=spared()?0:imp?5*d6():5;prize7(a,n);lines.push(n?'Captives +'+n+' VP':'Braced off');return output()}
 if(imp&&(ai?!t.escort:await ask({title:'Impaler · '+t.name,body:'Choose the effect. Brace applies separately.',yes:'CRITICAL',no:'TWO RAIDS'}))){
 if(raidSaved(t))lines.push('Braced off');else if(t.escort){threat48(t,a);hurt(1);lines.push('Critical −1')}else{threat48(t,a);const c=await pain7(a,t);hurt(c.extra);lines.push(c.name)}return output();}
 for(let j=0;j<(imp?2:1);j++){
 if(!t.hp)break;
 take4(a,t,boat);t.raided4=true;if(!a.team&&G.marked===t)G.spy=true;
 const roll=()=>Math.max(1,d6()+raidMod(a,t,boat));let v=roll(),rs=[v];
 if(hasUp(a,'incubi5')){const b=roll();rs=weak?[v,b]:[ai||b===v?Math.max(v,b):await ask({title:'Incubi',body:t.name+' · choose one raid result',yes:'ROLL '+v,no:'ROLL '+b})?v:b]}
 else if(weak&&(ai?v<5:await ask({title:'Pain frenzy · '+v,body:'Second roll stands',yes:'REROLL',no:'KEEP'})))rs=[roll()];
 for(const raw of rs){const n=await skull75(t,raw);if(n<(t.escort?4:2))lines.push(n+': repelled');else if(raidSaved(t))lines.push(n+': braced');else if(t.escort){threat48(t,a);hurt(1);lines.push(n+': −1')}else{const c=raidCrit48(t,n,a);hurt(c.extra);lines.push(n+': '+c.name)}}
 }return output();
}
async function pain7(a,t){if(hasUp(a,"coven7")){aaShadow(t).crit.fire++;return {name:"COVEN FIRE",extra:0}}let n=d6()+d6();if((crippled(t)||hasUp(a,'witch5')&&!t.escort)&&(isAI(a.team)?n<6:await ask({title:'Pain frenzy · '+n,body:t.name+' · second critical stands',yes:'REROLL',no:'KEEP'})))n=d6()+d6();return critRoll(t,n,a)}
const raidV = async (from,t,boat=false)=>{
 take4(from,t,boat);t.raided4=true;if(from?.team===0&&G.marked===t)G.spy=true;
 const roll=()=>Math.max(1,d6()+raidMod(from,t,boat));let v=roll();
 const wings=boat&&from?.wings, atk=wings||hasUp(from,'incubi5')||hasUp(from,'tzeentch')||t.faction==='mechanicus',def=t.retinue||hasUp(t,'tzeentch'),ok=v>=(t.escort?4:2);
 if(atk!==!!def && (atk?(wings&&!isAI(from.team)?await ask({title:'Wings of Fury · '+v,body:t.name+' · second result stands',yes:'REROLL',no:'KEEP'}):!ok||hasUp(from,'tzeentch')&&v===2):ok)) {v=roll();float(t,'RAID RE-ROLLED · '+v,'#ffb35a')}
 return v;
};
const troop=(s,other,n)=>s.merchant4?Math.ceil(n/2):n*(hasUp(s,"witch5")||s.faction==='tyranids'||s.faction==='orks'&&s.cmd&&!s.cmd.mek&&!s.cmd.free79&&!s.commandLost79||hasUp(s,'khorne')&&!titan(other)?2:1);
const crewRoll=s=>s.fortress?0:s.faction==='tyranids'?Math.max(d6(),d6()):d6()+Number(!!s.shadow5);
function boardStrength(group,d){
 const pack=group.length>1&&group.every(q=>q.pack&&q.unit===group[0].unit&&q.faction==='marines'&&(q.escort?!d.escort:q.cls==='vanguard'&&isBB(d.cls)));
 return group.reduce((v,q)=>v+troop(q,d,q.cls==='grunt'?4:q.hp)+Number(pack)+Number(!!q.cmd?.board79&&!q.commandLost79)+(hasUp(q,'goff73')?Math.min(q.turrets,q.escort?1:99):0),0)}
// Owner: one shadowfield save per new attempt, never on a continuing grapple.
function attemptSaved61(a,d,kind){
 if(!evades5(d))return false;
 addBlast(d,a);float(d,'SHADOWFIELD · '+kind+' MISSES','#cf99ff');say(d.name+' evades '+a.name,'Shadowfield · '+kind+' misses');return true;
}
// the boarding modifiers of each side, dice apart (boardFight rolls them; the sharp mind reads the odds)
function boardMods(a,d,group,ta,td){
  const ratio = (x, y) => x > y ? (x >= 4 * y ? 4 : x >= 3 * y ? 3 : x >= 2 * y ? 2 : 1) : 0;
  const mods = (me, foe, tm, tf) => Number(!!foe.ghost53)+Number(hasUp(me,'aspect53'))+ratio(tm, tf) + (foe.faction!=="tyranids"&&inBlast(foe) ? 1 : 0) + (foe.order || foe.braced ? 1 : 0) + (crippled(foe)||hasUp(me,'witch5')&&!foe.escort ? 2 : 0) + Math.max(((me.faction ?? (me.team ? "chaos" : "imperial")) === "chaos" ? me.veteran55?2:1 : 0), (me.faction === "marines" || me.company34 || me.sisters ? 2 : 0), (me.faction === "orks" ? me.veteran55||hasUp(me,"kboss")?2:1 : 0));
  const ma = Math.max(...group.map(q=>mods(q,d,ta,td))), md = Number(['endeavour','mendeavour','mendurance','mdefiant'].includes(d.cls))+mods(d,{...a,order:group.some(q=>q.order||q.braced)},td,ta) + (group.some(q=>crippled(q))&&!crippled(a)?2:0)+(group.some(q=>q.faction!=='tyranids'&&inBlast(q))&&!(a.faction!=='tyranids'&&inBlast(a))?1:0);
  return {ma,md}}
async function boardFight(a, d, group=[a]) {
  if(!d.grappleGroup&&attemptSaved61(a,d,'BOARDING'))return;
  take4(a,d);d.raided4=true;if(!a.team&&!d.escort){if(G.subQuest===11&&d6()+(d.cmd?1:0)>=4)G.plans=true;if(d===G.marked)G.spy=true;}
  const ta = boardStrength(group,d), td = troop(d,a,d.hp + (d.sentry ? d3()+d3() : 0)) + (d.lockWith ? 0 : (crippled(d)&&!hasUp(d,'drive62') ? Math.ceil(d.turrets / 2) : d.turrets));
  const {ma,md}=boardMods(a,d,group,ta,td); let rd=crewRoll(d),ra=crewRoll(a);
  const reroll=group.some(q=>q.training34)||titan(a)||hasUp(a,'host')||d.faction==='mechanicus';
  if(!a.fortress&&reroll!==!!d.retinue&&(reroll?ra+ma<=rd+md:ra+ma>rd+md)){ra=crewRoll(a);float(a,'BOARDING RE-ROLLED','#ffb35a')}
  if((d.training34||titan(d)||hasUp(d,'host'))&&rd+md<ra+ma){rd=crewRoll(d);float(d,'BOARDING RE-ROLLED','#ffb35a')}
  const A = ra + ma, D = rd + md;   // the Fortress has no crew: its roll is 0
  G.dice = [{ v: ra, hit: A > D }, { v: rd, hit: D > A }]; play("dice", .7); play("hit", .8, .6);
  if (A === D) {
    for(const q of group)q.lockWith=d;d.lockWith=a;d.grappleGroup=group; say(`Boarding: ${a.name} vs ${d.name}, ${A} to ${D}: a DRAW`, "the ships grapple: neither moves, fires or launches until one side wins in a later end phase"); float(a, "GRAPPLED", "#ffb35a"); await sleep(1); return;
  }
  const win = A > D ? a : d, lose = win === a ? d : a, diff = Math.abs(A - D), res = ["", "STALEMATE", "HEAVY FIGHTING", "DRIVEN BACK", "STORMED"][diff] || "OVERWHELMED";
  for(const q of group)q.lockWith=null;d.lockWith=null;d.grappleGroup=null;
  const boardingLive=[...group,d].filter(q=>alive(q)&&q.hp>0);
  const wasL=crippled(lose),losses=new Map();
  for(let i=0;i<diff;i++){
    const opts=(lose===a?group:[d]).filter(q=>q.hp>0).sort((x,y)=>y.hp-x.hp);if(!opts.length)break;
    let victim=opts[0];if(opts.length>1&&!isAI(a.team))for(const q of opts){victim=q;if(q===opts[opts.length-1]||await ask({title:'Boarding · '+(diff-i)+' damage left',body:q.name+' · '+q.hp+' HP. Assign 1 damage?',yes:'TAKE HIT',no:'NEXT SHIP'}))break}
    hullLoss(victim,1,true);losses.set(victim,(losses.get(victim)||0)+1);
  }
  for(const [q,n] of losses){burst(q.x,q.z,[.8,.2,40],.5,12);float(q,'BOARDED −'+n,'#ff7a2a')}
  if(win.shadow5)prize7(win,5*[...losses.values()].reduce((n,k)=>n+k,0));
  const lethalCritical=new Set();
  const [cw, cl] = BOARD_CRIT[diff] ?? [7, 0], crits = [];
  for (const [q, need] of [...group,d].map(q=>[q,(q===d)===(win===d)?cw:cl])) { if (need > 6 || !alive(q) || (q.hp<=0&&q.escort)) continue; const v = d6(); if (v >= need) { if (q.escort) { hullLoss(q,1,true); crits.push(`${q.name} -1`); } else { const source=q===d?a:d,c=source.shadow5?await pain7(source,q):critRoll(q);if(source.shadow5&&c.name==="BRIDGE SMASHED")prize7(source,100); hullLoss(q,c.extra,true);if(c.extra&&q.hp===0)lethalCritical.add(q); crits.push(`${q.name}: ${c.name}`); } } }

  say(`Boarding: ${a.name} ${A} vs ${d.name} ${D}: ${res}`, `${win.name} wins · ${lose===a&&group.length>1?"Boarding group":lose.name} takes ${diff} damage (no shields, no brace) · troops ${ta} vs ${td}${crits.length ? " · CRITICAL: " + crits.join(", ") : ""}`);
  if (win.team === 0 && diff >= 4) { try { page.moment(`${win.name} storms the ${lose.name}`, 6, 3); } catch (e) {} }
  await sleep(1);
  // Boarded hulks bypass afterDamage. Credit direct losses and criticals before any secondary blasts.
  for(const q of boardingLive)if(q.hp===0)creditLoss(q,q===d?a:d,1,2);
  for(const q of [...group,d])if(q.crit.spray)await bleed(q);
  // boarded to 0: a drifting hulk, no catastrophic roll
  for (const q of [...group,d]) if (q.hp === 0 && alive(q)) { if (q.escort) await escortDies(q); else if(lethalCritical.has(q))await catastrophe(q,q===d?a:d);else { orphanPatrol(q,true);q.dead = true; lose79(q); q.hulk = "drifting"; q.order = null; q.braced = 0; if (q.team === 1) G.kills++; else G.losses++; say(`${q.name} is taken: a DRIFTING HULK`, "boarded to nothing: no catastrophic roll"); float(q, "DRIFTING HULK", "#ff9a4a"); await sleep(.5); } }
  const claws=group.filter(q=>orkGear921(q,'grab78'));
  if(alive(d)&&claws.length&&Array.from({length:Math.max(2,claws.length)},()=>d6()).filter(n=>n>=4).length>=2){for(const q of claws)q.lockWith=d;d.grappleGroup=claws;d.lockWith=claws[0];float(d,'GRABBIN’ KLAWS','#ffc063')}
  if (!lose.dead && !wasL && crippled(lose)) { if(lose.hp>0)play("klaxon"); say(`${lose.name} is crippled!`, ""); float(lose, "CRIPPLED", "#ff7a2a"); }
}
async function lockBoard(s){
 if(!G.pending||G.activationPhase!=='move'||s.dead||s.off||s.aaLock||s.lockWith||s.fixed||s.disengage)return;
 const targets=canBoard(s).sort((a,b)=>a.hp-b.hp);
 for(const t of targets){
   const ok=isAI(s.team)?boardStrength([s],t)>=t.hp+t.turrets:await ask({title:s.name+' · Contact',body:'Board '+t.name+'? Both ships lock now.\nNo further move or shooting. Fight at end.',yes:'BOARD',no:'PASS'});
   if(ok){G.undo=null;t.disengage=false;declareBoard(s,t);break;}
 }
}
// A later explosion or fire can kill one participant after the draw. Keep
// surviving attackers together and release or re-anchor before the next move.
function pruneGrapples61(){
 for(const d of G.ships)if(d.grappleGroup){
   const group=[];
   for(const q of d.grappleGroup){
     if(alive(d)&&alive(q)&&!!q.low===!!d.low&&touching(q,d))group.push(q);
     else if(q.lockWith===d)q.lockWith=null;
   }
   d.lockWith=group[0]||null;d.grappleGroup=group.length?group:null;
 }
}
async function settleBoards(team=null){
 const rank=s=>G.roundRanks?.ranks.get(s.unit)?.i??0,valid=(q,d)=>alive(q)&&alive(d)&&!!q.low===!!d.low&&touching(q,d);
 pruneGrapples61();
 const pending=G.ships.filter(q=>q.board&&(team==null||q.team===team));
 const fights=G.ships.filter(d=>d.grappleGroup).map(d=>({d,a:d.grappleGroup[0]}));
 for(const a of pending)fights.push({a});
 if(team==null)fights.sort((x,y)=>rank(y.a)-rank(x.a));
 for(const fight of fights){
   if(fight.d){
     pruneGrapples61();const d=fight.d;
     if(d.grappleGroup)await boardFight(d.lockWith,d,d.grappleGroup);
   }else{
     const a=fight.a,d=a.board;a.board=null;if(!d||!valid(a,d)||d.lockWith)continue;
     const group=[a];for(const q of pending)if(q.board===d&&valid(q,d)&&(isAI(a.team)||await ask({title:'Board '+d.name,body:'Join '+q.name+' to '+a.name+'? Combined troops: '+boardStrength([...group,q],d),yes:'COMBINE',no:'SEPARATE'}))){group.push(q);q.board=null}
     await boardFight(a,d,group);
   }
   if(team!=null&&over())return;
 }
 pruneGrapples61();
}
async function boardings(team){for(const m of G.mauls5?.splice(0)||[])await maulDamage5(...m);await settleBoards(team)}
function declareBoard(s, t) {
  if(!canBoard(s).includes(t))return;
  s.disengage=t.disengage=false;
  if(G.pending){s.aaLock=t.aaLock=true;G.aaCommitted=true;}
  s.board = t; s.noAct = turnKey(); for (const w of s.weapons) w.fired = true;
  say(`${s.name} sends its boarding parties into ${t.name}`, "resolved in the end phase: no guns or ordnance for it this turn"); float(s, "BOARDING!", "#ffb35a"); play("clank", .9, .8);
}
// ---- command checks and special orders
// XR Orks p54. Never pass this raid through the normal brace/retinue save.
function boss51(s){return s.faction==='orks'?mates(s).filter(q=>q.cmd&&alive(q)&&!q.bridge).sort((a,b)=>ldNow(b)-ldNow(a))[0]:null}
async function discipline51(b,t,roll=d6){
 const v=roll()+Number(hasUp(b,'kboss')), was=crippled(t);
 let n=0,line='repelled';
 if(t.escort&&v>=4){n=1;line='−1 hull'}
 else if(!t.escort&&v>=2){const c=critRoll(t,v,b);n=c.extra;line=c.name}
 if(n){hullLoss(t,n);await afterDamage(t,b,{dmg:n},was)}
 say('Da Boss’ Orderz · '+t.name,`Raid ${v}: ${line} · no brace`);float(t,line,'#ffc04c');await sleep(.6);
 return v;
}
async function bossTry51(s,what,ld,three=false){
 const boss=boss51(s);if(!boss||ld<2)return null;
 const options=mates(boss).filter(q=>q===boss||distCm(q,boss)<=15.00001);
 let t=boss;
 if(isAI(s.team)){
   if(boss.hp<3||ld<5||what==='PRIORITY'&&ld<7)return null;
   for(const q of options)if(q.hp>t.hp)t=q;
 }else{
   let i=0;
   for(;;){t=options[i];const a=await ask({title:'DA BOSS’ ORDERZ · '+what,body:`Re-roll vs Ld ${ld} without spending a fleet re-roll?\n${t.name} suffers one raid either way. No brace.`,yes:'RE-ROLL',no:'DECLINE',...(options.length>1?{alt:'NEXT SHIP'}:{})});
    if(a==='alt'){i=(i+1)%options.length;continue}if(!a)return null;break}
 }
 const dice=upDice(three);await discipline51(boss,t);G.boss51=(G.boss51||0)+1;return dice;
}
async function skill111(s,title,what,auto){return isAI(s.team)?auto:await ask({title,body:s.name+' · '+what+' · once per battle',yes:title==='Elite Command Crew'?'PASS NOW':title==='Disciplined Crew'?'RE-ROLL':'USE MARK',no:'SAVE'})}
async function mark111(s,what){const u=G.undiv?.[s.team];if(u&&!u.used&&alive(u.ship)&&await skill111(s,'Chaos Undivided · Ld '+u.ship.ld,what,u.ship.ld>unitLd(s))){u.used=true;u.turn=G.turn;float(u.ship,'CHAOS UNDIVIDED','#e9b8f2')}}
async function test111(s,name,count,base,free=false,roll=d6,crew=mates(s)){
 await mark111(s,name);const ld=Math.min(10,base()),get=k=>crew.find(q=>hasUp(q,k)&&!q.upUsed[k]);let r=[],again=false
 const elite=get('elite');if(elite&&await skill111(s,'Elite Command Crew',name,ld<=7||count>=3)){elite.upUsed.elite=true;float(elite,'AUTO PASS','#9fd8ff');return {r:Array(count).fill(0),ld,ok:true,v:0,again:true}}
 for(;;){r=Array.from({length:count},()=>roll());const v=r.reduce((a,b)=>a+b,0),ok=v<=ld,disc=get('disc');if(ok||again||(!free&&(!disc||!await skill111(s,'Disciplined Crew',name,true))))return {r,v,ld,ok,again};if(!free)disc.upUsed.disc=true;again=true}
}
const checkLd111=s=>Math.max(unitLd(s),undivLd(s))-slaNear(s)
async function command(s, what) {if(s.cls==='rok87'&&/ahead full/i.test(what)){say(s.name,'Automatic thrust');return true}
  if(s.faction==='tyranids'&&what!=='BRACE FOR IMPACT'){say(s.name+' · '+what,'Synaptic control');return !!s.control;}
  await mark111(s,what);
  const mob=mob44(s)&&what!=='BRACE FOR IMPACT'&&(G.failed[s.team]||cmdLd(s,true)>cmdLd(s));
  const uo = upOrder(s, what), ld = s.faction==="tyranids"&&what==="BRACE FOR IMPACT"?braceLd43(s):s.shadow5&&/new heading|ctnh/i.test(what)?20:Math.min(10,cmdLd(s,mob,false,uo.ld)), who = unitName(s);
  { const m = mates(s).find((q) => hasUp(q, "elite") && !q.upUsed.elite); if (m && ld > 1 && await skill111(s,"Elite Command Crew",what,what === "BRACE FOR IMPACT" || ld <= 7)) { m.upUsed.elite = true; say(`${who}: ${what}! Elite Command Crew`, `passed outright, once a battle (Ld ${ld})`); for (const q of mates(s)) float(q, what, "#ffb35a"); play("clank", .9, 1.2); await sleep(.45); return true; } }
  if (what === "ALL AHEAD FULL" && s.faction === "orks") { say(`${who}: 'ERE WE GO! All Ahead Full`, "Orks always pass to go on All Ahead Full"); for (const m of mates(s)) float(m, "'ERE WE GO!", "#9fe86a"); play("clank", .9, 1.1); await sleep(.45); return true; }
  let [a, b] = upDice(uo.three), ok = a + b <= ld && ld > 1;
  recharge129(s,what,a,b);G.dice = [{ v: a, hit: ok }, { v: b, hit: ok }]; play("dice", .7);
  if (uo.three) float(s, "3D6, DROP THE HIGHEST", "#9fd8ff");
  const retryLd=hasUp(s,'axe73')&&!mob?Math.min(10,ld+2):ld;
  let retried51=false;
  { const m = mates(s).find((q) => hasUp(q, "disc") && !q.upUsed.disc); if (!ok && ld > 1 && m && await skill111(s,"Disciplined Crew",what,true)) { retried51=true; m.upUsed.disc = true; [a, b] = upDice(uo.three); ok = a + b <= retryLd; recharge129(s,what,a,b);G.dice = [{ v: a, hit: ok }, { v: b, hit: ok }]; float(s, "DISCIPLINED CREW: RE-ROLL", "#9fd8ff"); } }
  if(!ok&&!retried51&&s.faction==='orks'&&!rerollOK(s.team,s)){
    const toss=await bossTry51(s,what,retryLd,uo.three);if(toss){retried51=true;[a,b]=toss;if(!alive(s))return false;ok=a+b<=retryLd;G.dice=toss.map(v=>({v,hit:ok}))}
  }
  if (!ok && !retried51 && ld > 1 && rerollOK(s.team, s)) {
    const c = s.unit?.cryptek?.rerolls?s.unit.cryptek:G.cmd[s.team];
    say(`${who} fails its command check: ${a + b} vs Ld ${ld}`, `the ${c.title} has ${c.rerolls} re-roll${c.rerolls > 1 ? "s" : ""} left`);
    let use;const bossChoice51=!!boss51(s);
    if (isAI(s.team)) { use = mindOf(s.team)==="sharp"&&what!=="BRACE FOR IMPACT" ? sharpReroll(s,retryLd,c.rerolls) : what === "BRACE FOR IMPACT" || ld>=6; await sleep(.5); }
    else use = await ask({ braceTarget:what==="BRACE FOR IMPACT"?s:null, title: `${who}: ${what} fails, ${a + b} vs Ld ${ld}`, body: `use the ${c.title}'s re-roll? ${c.rerolls} left this battle\nthe second roll stands, even if it's worse`, yes: "RE-ROLL", no: "ACCEPT IT",...(bossChoice51?{alt:"DA BOSS"}:{}) });
    if (use==='alt'){
      const toss=await bossTry51(s,what,retryLd,uo.three);if(toss){[a,b]=toss;if(!alive(s))return false;ok=a+b<=retryLd;G.dice=toss.map(v=>({v,hit:ok}))}
    }else if (use) {
      c.rerolls--; [a,b]=upDice(uo.three); ok = a + b <= retryLd;
      recharge129(s,what,a,b);G.dice = [{ v: a, hit: ok }, { v: b, hit: ok }]; play("dice", .7); play("clank", .6, 1.4);
      say(`The ${c.title}'s re-roll: ${a + b} vs Ld ${retryLd}`, ok ? "passed" : "fails again"); await sleep(.5);
    }
  }
  if (ok) { say(`${who}: ${what}! ${a + b} vs Ld ${ld}`, ""); for (const m of mates(s)) float(m, what, "#ffb35a"); play("clank", .9, 1.2); }
  else {for(const m of mates(s))if(m.ghost53){m.hold53=G.mode||G.actor===m.team?2:1;float(m,'NEXT TURN · MOVE ONLY','#a7efef')}
    await ownGoal94(mates(s));if(what!=="BRACE FOR IMPACT"){G.failed[s.team]=true;for(const m of mates(s))m.mobFail44=turnKey()} say(`${who} fails its command check: ${a + b} vs Ld ${ld}`, what==="BRACE FOR IMPACT"?"Brace failed against this attacker":s.faction==='orks'?"Other mobs may still test":"no more special orders for this fleet this turn"); float(s, "ORDERS FAILED", "#ff8a7a"); }
  await sleep(.45); return ok;
}
async function brace54(s){
 if(!G.mode||!order43(s,'brace')||!canOrder(s))return false;
 if(!await command(s,'BRACE FOR IMPACT')){G.failed[s.team]=true;for(const q of mates(s))q.braceMiss54=G.turn;return false}
 for(const q of mates(s)){q.braced=G.turn;if(q.rh)q.armor=q.armorFront=4;shieldFlash(q)}
 say(unitName(s)+' · BRACED','Until shared End · half guns and ordnance');return true;
}
async function giveOrder(s, key) { if(G.aaUnit)G.aaCommitted=true;
  if(!order43(s,key))return;
  if (G.busy || !canOrder(s) || s.moved) return; G.busy = true;
  if(key==='brace'){await brace54(s);G.busy=false;return;}
  if ((s.shadow5&&key==='ctnh'||await command(s, ORDERS[key].name))) {
    const sq = mates(s);
    for (const m of sq) m.order = key;
    if (key === "reload") { for (const m of sq) reload46(m); G.log[0].sub = "ordnance reloaded · mines launch at end of shooting"; }
    else G.log[0].sub = orderHint(s,key) + (sq.length > 1 ? " · the whole squadron" : "");
    if (key === "aaf") {
      await declareRam(s);
      const r = thrustDice(s,sq), v = r.reduce((a, b) => a + b, 0) * (s.faction === "necrons" ? 10 : 1); for (const m of sq) m.aaf = v;
      if(s.cls==='rok87'){say('Rok · 10cm straight','Tap drift direction · '+v+'cm extra');G.busy=false;return}
      if(s.spd||s.faction==='necrons'){G.dice=r.map(v=>({v,hit:true}));play('dice',.7);say(`${unitName(s)} · +${v}cm`,s.spd?'Bonus on one sail only · straight':'Turn after each 20cm · tap course');G.busy=false;return;}
      G.dice = r.map((v) => ({ v, hit: true })); play("dice", .7); say(`${unitName(s)} burns for ${v}cm more`, `${r.length}D6: ${r.join(" ")} · ${sq.length > 1 ? "every ship" : "it"} must move its full speed + ${v}cm, straight`);
      await sleep(.7);
      for (const m of [s, ...sq.filter((q) => q !== s)]) { const f = fwd(m.yaw); await moveShip(m, pathFor(m, m.x + f[0] * 20, m.z + f[1] * 20)); if (over()) break; }
      G.undo = null; nextShip(s);
    }
  }
  G.busy = false;
}
// Brace for Impact (core s.7): when a ship is about to be attacked, before any roll; a squadron braces as one. The AI
// braces when the blow could gut a ship; the player is asked.
async function braceChance(t, by, threat, line) {
  const sq = mates(t);
  if (t.phase137||t.charging||t.cool102||G.mode||t.noOrder66>=G.turn||quiet53(t)||t.exo||nightLocked(t)||ambushed(t)||t.rescue&&G.turn===1||t.dead || t.fortress || sq.some((m) => m.braced) || t.braceTried.has(by) || threat <= 0 || unitLd(t) <= 1 || G.phase === "over") return;
  let want;
  if (isAI(t.team)) want = mindOf(t.team)==='sharp'&&by?.weapons ? sharpBrace(t, by) : t.escort ? threat >= 3 : threat >= t.hp || (t.hp <= 4 && threat >= 3);
  else {
    play("clank", .6, 1.3);
    const byName = by?.name ?? "Torpedoes";
    want = await ask({ braceTarget:t, title: line ?? `${byName} ${by?.str !== undefined ? "run at" : "opens fire on"} ${unitName(t)}`,
      body: `${line ? "" : `${threat} dice coming · `}brace: pass 2D6 ≤ ${braceLd43(t)} to save each hit on ${t.rh?"2+ (armour drops to 4+)":"4+"},\nbut half guns until the end of your next turn${sq.length > 1 ? "\nthe whole squadron braces together" : ""}`, yes: "BRACE FOR IMPACT", no: "TAKE THE HITS" });
  }
  if (!want) return;
  for (const m of sq) m.braceTried.add(by);
  if (await command(t, "BRACE FOR IMPACT")) {
    // braced until the end of the ship's own next turn
    const until = G.actor === t.team || t.team === G.first ? G.turn + 1 : G.turn;
    for (const m of sq) { m.prevOrder = m.order; m.order = null; m.braced = until; if(m.rh)m.armor=m.armorFront=4; shieldFlash(m); }   // what the old order did stays done (its AAF burn, its reload): repo TASK_LIST 6e
    G.log[0].sub = t.rh?"reactive hull 2+ · armour 4+ · half guns":"a 4+ save on every hit past the shields; half guns until the end of its next turn";
  }
}

// ---- movement (core s.10): straight ahead at least `pivot` cm (escorts: none), then one turn of up to its turn
// (45° or 90°), total between half and full speed; special orders and engine damage change the limits
function moveRules(s) {
 const r=freeMotion5(s);if(!s.hooks5)return r;
 const links=grips5(s);if(!links.length)return r;
 const n=Math.max(...links.map(q=>q.fixed?99:sizeOf(q)))-sizeOf(s);
 if(n>0)return {min:0,max:0,piv:0,turns:0,tm:0,held5:true};
 const cap=d=>n===0?d/2:Math.max(0,d-5*CM);
 if(r.speeds)r.speeds=r.speeds.map(cap);
 if(r.run!=null){if(s.run43==null)r.run=cap(r.run);r.max=Math.min(2,r.run)}else r.max=cap(r.max);
 r.min=n===0?0:Math.min(r.min,r.max);return r;
}
function freeMotion5(s){if(s.charging)return {min:speedM(s)/2,max:speedM(s),piv:0,tm:0,turns:0};if(s.cls==='levi96'){const d=1+(s.order==='aaf'?s.aaf*CM:0);return {min:d,max:d,piv:d,turns:s.order==='lock'||s.order==='aaf'||s.lastTurn96>=G.turn-1?0:1,tm:Math.PI/4}}if(s.cls==='rok87')return {min:1,max:1+(s.order==='aaf'?s.aaf*CM:0),piv:1,turns:0,tm:0};
  const base = speedM(s), piv = s.pivot * CM, tm = s.turn * Math.PI / 180;
  if (s.free) return { min: 0, max: base, piv: 0, turns: 3, tm: 0, free: true };   // the Fortress: any direction, no turning
  if(s.spd&&!s.dead)return sailRules(s);
  if(s.faction==='necrons'&&s.order==='aaf'&&!s.dead)return driveRules(s);
  let r = { min: s.shadow5?0:base / 2, max: base, piv, turns: 1, tm };
  if (s.order === "aaf") r = { min: base + s.aaf * CM, max: base + s.aaf * CM, piv, turns: 0, tm };
  else if (s.order === "retros") r = { min: 0, max: base / 2, piv: 0, turns: 1, tm };
  else if (s.order === "lock") r.turns = 0;
  else if (s.order === "ctnh") r.turns = 2;
  if (s.crit.engine) r.turns = 0;
  // high orbit (core s.39): a ship that starts its move in a planet's gravity well need not move at all
  if (!s.moved && s.order !== "aaf" && wellOf(s)) r.min = 0;
  // low orbit (core s.39): ships need not move, and capital ships need no distance before they turn
  if (s.low) { r.min = 0; r.piv = 0; }
  return r;
}
function turnFrom(qx, qz, yaw0, px, pz, lo, hi, tm) {
  const f = fwd(yaw0), r = right(yaw0), ex = px - qx, ez = pz - qz;
  const a = clamp(Math.atan2(ex * r[0] + ez * r[1], ex * f[0] + ez * f[1]), -tm, tm);
  const L = clamp(Math.hypot(ex, ez), Math.max(lo, 0), Math.max(hi, 0));
  const dir = [f[0] * Math.cos(a) + r[0] * Math.sin(a), f[1] * Math.cos(a) + r[1] * Math.sin(a)];
  return { x: qx + dir[0] * L, z: qz + dir[1] * L, yaw: Math.atan2(-dir[0], -dir[1]), L };
}
// a squadron keeps coherency (core s.8): the first of it to move goes where it likes, each after ends within 15cm of
// one that has already moved, so the moved ships always form one chain
function coherent(s, x, z) {
  if (s.out) return true;
  const others = mates(s).filter((m) => m !== s && m.moved);
  if (!others.length || others.some((m) => Math.hypot(m.x - x, m.z - z) <= COHERE)) return true;
  // forced out: nowhere it can legally reach keeps the chain, so it moves free and breaks formation
  return !canForm(s, others);
}
function canForm(s, others) {
  const key = `${G.turn}:${G.actor}:${others.length}:${s.order}:${s.x.toFixed(3)}`; if (s.formKey === key) return s.formOK;
  const R = moveRules(s), f = fwd(s.yaw), r = right(s.yaw), b = s.base, n = 14; let ok = false;
  for (let i = 0; i <= n && !ok; i++) for (let j = -n; j <= n && !ok; j++) {
    const a = R.max * i / n, sd = R.max * j / n, x = s.x + f[0] * a + r[0] * sd, z = s.z + f[1] * a + r[1] * sd;
    if (!turnSpan(s, R.turns > 1 ? { ...R, turns: 1, tm: Math.min(Math.PI / 2, R.tm * 2) } : R, x, z)) continue;
    if (Math.abs(x) > HW - b || Math.abs(z) > HD - b) continue;
    if (others.some((m) => Math.hypot(m.x - x, m.z - z) <= COHERE)) ok = true;
  }
  s.formKey = key; s.formOK = ok; if (!ok) s.waived = true; return ok;
}
// after a move: a ship that had to leave the chain is out of formation; one that comes back within 15cm rejoins
function formCheck(s) {
  if (s.unit.ships.length < 2 || !alive(s)) { s.waived = false; return; }
  const body = s.unit.ships.filter((m) => m !== s && alive(m) && !m.out), near = body.some((m) => Math.hypot(m.x - s.x, m.z - s.z) <= COHERE + 1e-4);
  if (!s.out && s.waived && !near && body.length) { s.out = true; say(`${s.name} breaks formation`, `nothing it could reach kept it within 15cm of ${s.unit.name}: it acts alone, ${s.escort ? "on the squadron's Ld" : "on its own captain's Ld"}, until it rejoins`); float(s, "OUT OF FORMATION", "#ffb35a"); }
  else if (s.out && near) { s.out = false; say(`${s.name} rejoins ${s.unit.name}`, ""); float(s, "REJOINS SQUADRON", "#9fd8ff"); }
  s.waived = false;
}
// at the start of a fleet's movement: the largest chain of each squadron is its main body, the rest are out of formation
function regroup(team) {
  for (const u of G.units) if (u.team === team && u.ships.length > 1) {
    const ms = u.ships.filter(alive), left = new Set(ms), groups = [];
    while (left.size) { const g = [left.values().next().value]; left.delete(g[0]); for (let i = 0; i < g.length; i++) for (const m of [...left]) if (Math.hypot(m.x - g[i].x, m.z - g[i].z) <= COHERE + 1e-4) { g.push(m); left.delete(m); } groups.push(g); }
    groups.sort((a, b) => b.length - a.length);
    for (const m of ms) m.out = m.solo || (groups.length > 1 && !groups[0].includes(m));
  }
}
function mkPath(pts, yaws, s) {
  let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  const [x, z] = pts[pts.length - 1], yaw = yaws[yaws.length - 1], b = s?.base ?? BASE;
  if (s?.low) {   // the low orbit table: off the planet edge it lands or burns; off any other edge it climbs to high orbit,
    // but not in the turn it came down
    const inL = x > LO.x0 + b && x < LO.x1 - b && Math.abs(z) < HD - b, offL = x < LO.x0 || x > LO.x1 || Math.abs(z) > HD;
    const stuck = offL && s.loT === `${G.turn}:${s.team}`;
    return { pts, yaws, x, z, yaw, len, pivot: pts.length > 2, valid: (inL || offL) && !stuck && (!s || coherent(s, x, z)), formed: true, off: offL, lowOff: offL ? (x > LO.x1 ? "planet" : "climb") : null };
  }
  const inside = Math.abs(x) < HW - b && Math.abs(z) < HD - b;
  // ships may fly over or under a planet (core s.39); asteroid fields and warp rifts are tested as they're entered
  const formed = !s || coherent(s, x, z);
  // a ship that flies off any table edge disengages (core s.37)
  const off = Math.abs(x) > HW || Math.abs(z) > HD;
  return { pts, yaws, x, z, yaw, len, pivot: pts.length > 2, valid: (inside || off) && formed, formed, off };
}
// a single turn may come anywhere once the ship has gone its class's distance straight (core s.10): for the point
// clicked, the headings it may end on form a span; turning at the pivot point is the least turn, later the most
function turnSpan(s, R, px, pz) {
  const f = fwd(s.yaw), r = right(s.yaw), dx = px - s.x, dz = pz - s.z;
  const a = dx * f[0] + dz * f[1], b = dx * r[0] + dz * r[1], B = Math.abs(b);
  if (B < .004) {
    if (a < R.min - 1e-4 || a > R.max + 1e-4 || a <= 0) return null;
    const t = R.turns >= 1 && a >= R.piv - 1e-4 ? R.tm : 0;
    return { a, b: 0, lo: -t, hi: t, line: true };
  }
  if (R.turns < 1) return null;
  const lo = Math.max(Math.atan2(B, a - R.piv), 2 * Math.atan((R.min - a) / B)), hi = Math.min(R.tm, 2 * Math.atan((R.max - a) / B));
  if (lo > hi + 1e-6) return null;
  return b > 0 ? { a, b, lo, hi } : { a, b, lo: -hi, hi: -lo };
}
function turnPath(s, sp, h) {
  if(sp.step43)return stepPath43(s,h,sp.dist);
  const f = fwd(s.yaw), r = right(s.yaw); h = clamp(h, sp.lo, sp.hi);
  const d = [f[0] * Math.cos(h) + r[0] * Math.sin(h), f[1] * Math.cos(h) + r[1] * Math.sin(h)], yaw = Math.atan2(-d[0], -d[1]);
  const S = sp.line || Math.abs(h) < 1e-5 ? sp.a : sp.a - sp.b / Math.tan(h);
  const q = [s.x + f[0] * S, s.z + f[1] * S], e = [s.x + f[0] * sp.a + r[0] * sp.b, s.z + f[1] * sp.a + r[1] * sp.b];
  const p = Math.abs(h) < 1e-5 ? mkPath([[s.x, s.z], e], [s.yaw], s) : mkPath([[s.x, s.z], q, e], [s.yaw, yaw], s);
  p.span = sp; p.h = h; return p;
}
const relHeading = (s, yaw) => -wrap(yaw - s.yaw);
function pathFor(s, px, pz, want) {
  const R = moveRules(s), f = fwd(s.yaw), r = right(s.yaw);
  if(s.cls==='levi96'){const x=s.x+R.max*f[0],z=s.z+R.max*f[1],h=R.turns?clamp(want??wrap(Math.atan2(x-px,z-pz)-s.yaw),-R.tm,R.tm):0;return mkPath([[s.x,s.z],[x,z],[x,z]],[s.yaw,s.yaw+h],s)}
  if(s.cls==='rok87'&&s.order==='aaf'&&!R.held5){const x=s.x+f[0],z=s.z+f[1],h=Math.hypot(px-x,pz-z)<.001?s.yaw:Math.atan2(x-px,z-pz),g=fwd(h),d=s.aaf*CM;return mkPath([[s.x,s.z],[x,z],[x+d*g[0],z+d*g[1]]],[s.yaw,h,s.aaf>=10?h:s.yaw],s)}
  if(R.step43)return stepPath43(s,want??bearing(s,px,pz),Math.hypot(px-s.x,pz-s.z),R);
  if (R.free) { const dx = px - s.x, dz = pz - s.z, L = Math.hypot(dx, dz), k = L > R.max ? R.max / L : 1; return mkPath([[s.x, s.z], [s.x + dx * k, s.z + dz * k]], [s.yaw], s); }
  if (R.turns <= 1) {
    const sp = turnSpan(s, R, px, pz);
    if (sp) { const p = turnPath(s, sp, want ?? (sp.lo <= 0 && sp.hi >= 0 ? 0 : sp.lo > 0 ? sp.lo : sp.hi)); if (p.valid) return p; }
  }
  const along = (px - s.x) * f[0] + (pz - s.z) * f[1];
  const sl = clamp(along, R.min, R.max);
  let best = mkPath([[s.x, s.z], [s.x + f[0] * sl, s.z + f[1] * sl]], [s.yaw], s);
  let bd = Math.hypot(best.x - px, best.z - pz) - .03 + (best.valid ? 0 : 100);
  const consider = (p) => { const d = Math.hypot(p.x - px, p.z - pz) + (p.valid ? 0 : 100); if (d < bd) { bd = d; best = p; } };
  if (R.turns >= 1 && R.max >= R.piv) {
    const q = [s.x + f[0] * R.piv, s.z + f[1] * R.piv], e = turnFrom(q[0], q[1], s.yaw, px, pz, R.min - R.piv, R.max - R.piv, R.tm);
    consider(mkPath(R.piv > 0 ? [[s.x, s.z], q, [e.x, e.z]] : [[s.x, s.z], [e.x, e.z]], R.piv > 0 ? [s.yaw, e.yaw] : [e.yaw], s));
  }
  if (R.turns >= 2 && R.max >= 2 * R.piv) {
    const step = Math.max(.25 * R.piv, R.max / 8, .02), deg = s.turn;
    for (let a = -deg; a <= deg; a += 5) for (let k = Math.max(R.piv, step); k <= R.max - R.piv + 1e-4; k += step) {
      const rad = a * Math.PI / 180, q1 = [s.x + f[0] * R.piv, s.z + f[1] * R.piv];
      const d1 = [f[0] * Math.cos(rad) + r[0] * Math.sin(rad), f[1] * Math.cos(rad) + r[1] * Math.sin(rad)], y1 = Math.atan2(-d1[0], -d1[1]);
      const q2 = [q1[0] + d1[0] * k, q1[1] + d1[1] * k], e = turnFrom(q2[0], q2[1], y1, px, pz, R.min - R.piv - k, R.max - R.piv - k, R.tm);
      consider(mkPath([[s.x, s.z], q1, q2, [e.x, e.z]], [s.yaw, y1, e.yaw], s));
    }
  }
  return best;
}

// moving through blast markers or a gas cloud (or after a failed asteroid test) costs 5cm of the move; one on All
// Ahead Full that touches a marker in its last 5cm stops there; an unshielded ship takes a hit on a 6 (core s.11)
const blastOn = (s, pad = 0) => clouds47(s)>0||G.blasts.some((b) => Math.hypot(b.x - s.x, b.z - s.z) < s.base + BM + pad) || (!s.spd&&cloudsOn(s)>0);
async function pivotGift(s,jets){
 const title=s.name+(jets?' · Evasive Jets':' · Gravity Anchor');let a;
 if(isAI(s.team)){const val=d=>score(s,s.x,s.z,s.yaw+d);a=[0,.785398,-.785398].sort((x,y)=>val(y)-val(x))[0];}
 else {const p=await ask({title,body:jets?'Ld test · turn 45° but skip next orders':'Optional 45° turn',yes:'PORT',no:'HOLD',alt:'STARBOARD'});a=p==='alt'?-Math.PI/4:p?Math.PI/4:0;}
 if(a&&(!jets||(await test111(s,'Evasive jets',2,()=>checkLd111(s))).ok)){s.yaw=wrap(s.yaw+a);if(jets)s.jetLock=G.turn+(G.mode||G.actor!==G.first?1:0);float(s,'PIVOT 45°','#90ffc6')}
}
async function shootGifts(team){await fort138(team);if(G.convoy98)await solid137(team);if(G.pk){if(G.pk.charging===3)await shot102(team);else await regular129(team)}for(const s of G.ships)if(alive(s)&&s.team!==team&&!s.lockWith){if(hasUp(s,'jets'))await pivotGift(s,true);if(hasUp(s,'jink')){s.jink=(await test111(s,'Jink engines',2,()=>checkLd111(s))).ok?G.turn:-1;float(s,s.jink===G.turn?'JINK 6+':'JINK FAILED','#83dfff')}}}
// MMS p3. Each leg is one start turn and one straight run. The 45° boundary is abeam.
function sailAspect(s,yaw){const f=fwd(yaw),d=G.sun?f[0]*G.sun.x+f[1]*G.sun.z:-1;return d>Math.SQRT1_2+1e-6?0:d< -Math.SQRT1_2-1e-6?1:2}
function sailRange(s,i){return Math.max(0,s.spd[i]-(s.crit.slow||0)*5-(crippled(s)?5:0)-(s.sailSlow?5:0)-(s.crit.thrusters?10:0))*CM}
function sailRules(s){
 const burn=s.order==='aaf'&&!s.sailBoost?s.aaf*CM:0,tm=s.order==='aaf'||s.order==='lock'||s.crit.engine?0:s.turn*Math.PI/180;
 const speeds=[0,1,2].map(i=>s.sailLeg===2?0:sailRange(s,i)+burn);
 return {min:0,max:speeds[sailAspect(s,s.yaw)],piv:0,tm,turns:tm?1:0,speeds,step43:true};
}
function driveRules(s){const run=s.run43??(speedM(s)+s.aaf*CM),gap=(s.travel43||0)%2,mid=gap>1e-5&&gap<1.99999,d=Math.min(mid?2-gap:2,run),tm=s.run43==null||mid||s.crit.engine?0:s.turn*Math.PI/180;return {min:d,max:d,piv:0,turns:tm?1:0,tm,step43:true,run}}
function stepPath43(s,h,dist,R=moveRules(s)){
 h=clamp(h,-R.tm,R.tm);const yaw=wrap(s.yaw-h),f=fwd(yaw),i=R.speeds?sailAspect(s,yaw):0,cap=R.speeds?R.speeds[i]:R.max,d=clamp(dist,R.min,cap);
 const p=mkPath([[s.x,s.z],[s.x+f[0]*d,s.z+f[1]*d]],[yaw],s);
 p.h=h;p.span={step43:true,lo:-R.tm,hi:R.tm,dist};p.cap43=cap;p.aspect43=i;
 if((R.speeds&&!s.sailLeg&&!s.crit.sail||R.run>2.0001)&&!p.off&&!s.low&&Math.abs(p.x)<HW-s.base&&Math.abs(p.z)<HD-s.base)p.valid=true;
 return p;
}
function reset43(s){s.sailLeg=0;s.run43=null;s.sailSlow=false;s.sailBoost=false;s.travel43=0}
function stage43(s){return {s,orbit115:s.orbit115,x:s.x,z:s.z,yaw:s.yaw,sailLeg:s.sailLeg,run43:s.run43,sailSlow:s.sailSlow,sailBoost:s.sailBoost,travel43:s.travel43,stationary50:s.stationary50,out:s.out}}
function order43(s,k){if(s.charging||s.cool102&&k!=='reload')return false;if((s.cls==='rok87'||s.cls==='levi96')&&['ctnh','retros'].includes(k))return false;if(k==='brace')return !!G.mode&&!s.exo&&!quiet53(s);return !mates(s).some(m=>k==='retros'&&m.spd||k==='reload'&&m.faction==='necrons'&&!m.tombComplex||k==='ctnh'&&(m.ponderous||m.crit.engine)||k==='aaf'&&m.crit.drive)}
function braceLd43(s){if(s.vanguard4)return Math.max(7,ldNow(s));if(s.faction!=='tyranids')return cmdLd(s);const n=G.ships.filter(q=>q.team===s.team&&q.syn&&!q.crit.link&&alive(q)&&!!q.low===!!s.low&&distCm(q,s)<=q.syn).sort((a,b)=>distCm(a,s)-distCm(b,s))[0];return n?ldNow(n):7}
function label43(s){if(s.spd)return s.sailLeg===2?'FINAL TURN':`SAIL ${(s.sailLeg||0)+1}/${s.crit.sail?1:2}`;return `DRIVE ${Math.round(moveRules(s).run*10)} cm`}
async function moveShip(s,p){
 if(s.cls==='levi96'){const h=moveRules(s).turns?clamp(wrap(p.yaw-s.yaw),-Math.PI/4,Math.PI/4):0,ok=Math.abs(h)>.001&&(!(s.crit.jet96)||d6()>s.crit.jet96);p=pathFor(s,p.x,p.z,ok?h:0);if(ok){s.lastTurn96=G.turn;G.undo=null}}

 if(G.aaUnit)G.aaCommitted=true;
 if(s.grip5){const t=s.grip5;if(!alive(t)||!touching(s,t)||crippled(s))release5(s);else await maul5(s,t);if(!alive(s))return;if(!s.grip5)p=pathFor(s,p.x,p.z)}
 const r=moveRules(s);if(r.held5)p=mkPath([[s.x,s.z],[s.x,s.z]],[s.yaw],s);
 if(!r.step43){await moveShip0(s,hivePath(s,p));await finishMove43(s);return}
 if(s.spd&&s.order==='aaf'&&p.len>sailRange(s,p.aspect43??sailAspect(s,p.yaw))+.00001)s.sailBoost=true;
 await moveShip0(s,p);
 if(!alive(s)||G.phase==='over'||s.warp43||p.lowOff)return;
 if(s.spd){const k=s.sailLeg||0;s.sailLeg=k+1;s.moved=!!s.crit.sail||k>=1&&!(k===1&&s.order==='ctnh'&&!s.crit.engine)}
 else {s.run43=Math.max(0,r.run-r.max);
 // A shortened leg cannot unlock a turn until the ship actually reaches the mark.
 const delta=(s.travel43||0)%2,mark=delta<1e-5||delta>1.99999;
 s.moved=s.run43<.00001&&(!mark||r.max<.00001||!!s.crit.engine)}
 if(s.moved){formCheck(s);await finishMove43(s)}else if(!isAI(s.team)){say(s.name+' · '+label43(s),s.spd?'Turn before sailing · tap destination':'Choose the next bearing');float(s,label43(s),'#85e9ff')}
}
async function finishMove43(s){
if(G.quest4===11&&cargo4(s))for(const q of terr())if(Math.hypot(s.x-q.x,s.z-q.z)<=s.base+(q.r||.3))G.surveys.add(q);if(alive(s)&&hasUp(s,"anchor")&&!wellOf(s))await pivotGift(s,false); if(alive(s)&&(s.claws5||s.tendrils5)&&s.maulTurn!==G.turn+':'+s.team){const t=G.ships.find(q=>alive(q)&&q.team!==s.team&&!!q.low===!!s.low&&touching(s,q));if(t)await maul5(s,t)} if(s.hooks5&&s.travel43>0&&s.haltGrip5!==G.turn)carry5(s); if(s.instinct==='board'&&alive(s)){const targets=canBoard(s).sort((a,b)=>distCm(s,a)-distCm(s,b));if(targets.length){G.undo=null;declareBoard(s,targets.includes(s.goalBio)?s.goalBio:targets[0])}} if(G.pending&&G.aaUnit)await lockBoard(s); if (G.phase === "over") return; if (charging().length) { await mdsDisrupt(s); await mdsSweep(); } }
async function moveShip0(s, p) {
  // Count the actual distance travelled, including partial legs interrupted by contact.
  const prev=s.travel43||0,x115=s.x,z115=s.z,y115=s.yaw;
  try { await travel50(s,p,prev); } finally {
   if(s.cls==='levi96')carry115(s,x115,z115,y115);
   else if(G.hasHulk96&&alive(s)&&!s.fixed&&!s.lockWith&&s.cls!=='rok87'){
    const h=s.travel43<1e-6&&Math.hypot(x115-s.x,z115-s.z)<1e-6&&hulkWell115(s);
    s.orbit115=h||null;if(h)float(s,'ORBIT · '+h.name,'#84dfea');
   }
   if(alive(s))s.stationary50=s.travel43<5*CM-1e-6;}
}
async function travel50(s,p,prev){
  const Rm = s.dead ? null : moveRules(s), wasDead = s.dead, met = new Set();
  s.travel43=prev;s.moved = true; play("engine", .5, .9 + Math.random() * .2);
  for(const w of G.waves)if(w.cap===s)w.fastRide=p.len>waveSpeed(w)+1e-6;
  const beam78=hasUp(s,"beam78")&&!s.ram&&!s.board&&!s.lockWith&&!s.aaLock?new Set():null;
  const T = .9; let trav = 0, limit = p.len, slowed = false;
  let capTested=false;
  const slow = async (why) => {
    if ((s.rh||hasUp(s,"nav"))&&why==="blast markers"&&!(!s.rh&&!s.shields&& !hasUp(s,"field")))return;
    if (slowed || !Rm || s.dead) return; slowed = true;
    if(s.spd){if(s.sailSlow)return;s.sailSlow=true}
    const cap = s.cls==='levi96'?p.len:s.cls==='rok87'&&why==="blast markers"?p.len:(p.cap43??Rm.max) - (hasUp(s,"nav")&&why==="blast markers"?0:5*CM); limit = Math.min(limit, s.order === "aaf" && trav >= cap ? trav : Math.max(trav, cap));
    if (limit < p.len - 1e-3) float(s, `SLOWED 5cm · ${why}`, "#ffb35a");
    if (!s.forge138&&!s.shadow5&&!hasUp(s,"field") && why === "blast markers" && (s.shieldsGone || !s.shields)) { const v = d6(); G.dice = [{ v, hit: v === 6 }]; if (v === 6) { const was = crippled(s); hullLoss(s,1); float(s, "BLAST DAMAGE -1", "#ff7a2a"); say(`${s.name} has no shields and ploughs through blast markers: 1 damage`, "rolled a 6"); await afterDamage(s, s, { dmg: 1 }, was); } }
  };
  if (!s.dead && blastOn(s)) await slow("blast markers");
  travel: for (let i = 0; i + 1 < p.pts.length; i++) {
    const [ax, az] = p.pts[i], [bx, bz] = p.pts[i + 1], ya = i ? p.yaws[i - 1] : s.yaw, yb = p.yaws[i];
    if(!s.phase137&&s.crit.strain&&Math.abs(wrap(yb-ya))>.001&&d6()<=2){const was=crippled(s);hullLoss(s,1);float(s,'STRAIN −1','#ff955a');G.undo=null;await afterDamage(s,s,{dmg:1},was);if(!alive(s))return;}
    const len = Math.hypot(bx - ax, bz - az), dur = T * Math.max(.3, len / Math.max(p.len, .01));
    let t0b = clock,last111=-1;const stops111=[];
    if(len>0&&!s.phase137){const dx=(bx-ax)/len,dz=(bz-az)/len;
      const cross=(b,rad)=>{const x=b.x-ax,z=b.z-az,h=x*dx+z*dz,v=rad*rad-(x*dz-z*dx)**2;if(v<0)return;const d=Math.sqrt(v);if(h+d>=0&&h-d<=len)stops111.push(Math.min(1,Math.max(0,h-d+Math.min(d,.000001))/len))};
      for(const b of G.blasts)cross(b,s.base+BM);for(const m of G.mines||[])if(m.team!==s.team)cross(m,s.base+.1);for(const t of G.salvos)cross(t,s.base);for(const w of G.waves)cross(w,s.base);stops111.sort((a,b)=>a-b)
    }
    while(last111<1){
      const k=Math.min(1,(clock-t0b)/dur),goal111=k*k*(3-2*k);while(stops111.length&&stops111[0]<=last111)stops111.shift();const e=Math.min(goal111,stops111[0]??1);last111=e; s.x = ax + (bx - ax) * e; s.z = az + (bz - az) * e; s.yaw = ya + wrap(yb - ya) * Math.min(1, e * 1.6);
      if(beam78&&orkGear921(s,'beam78')&&len>0){
        const dx=(bx-ax)/len,dz=(bz-az)/len,contacts=[];
        for(const t of G.ships)if(t.team!==s.team&&alive(t)&&!!s.low===!!t.low&&!beam78.has(t)){
          const x=t.x-ax,z=t.z-az,h=x*dx+z*dz,v=(s.base+t.base)**2-(x*dz-z*dx)**2;if(v<0)continue;
          const at=Math.max(0,h-Math.sqrt(v));if(h+Math.sqrt(v)>=0&&at<=Math.min(limit-trav,len*e)+1e-6)contacts.push({at,t});
        }
        for(const {at,t} of contacts.sort((a,b)=>a.at-b.at)){
          beam78.add(t);const x=s.x,z=s.z,before=clock;s.x=ax+dx*at;s.z=az+dz*at;
          if(canBoard(s).includes(t)&&(isAI(s.team)?boardStrength([s],t)>=t.hp+t.turrets:await ask({title:'Magno-tracktor · '+s.name,body:'Stop here and board '+t.name+' at End?',yes:'BOARD',no:'CONTINUE'}))){s.travel43=prev+trav+at;G.undo=null;declareBoard(s,t);formCheck(s);return}
          t0b+=clock-before;s.x=x;s.z=z;
        }
      }
      s.travel43=prev+Math.min(limit,trav+len*e);if (limit<p.len && trav + len * e >= limit - 1e-4) { const q = Math.max(0, (limit - trav) / Math.max(len, 1e-6)); s.x = ax + (bx - ax) * q; s.z = az + (bz - az) * q; s.yaw = ya + wrap(yb - ya) * Math.min(1, q * 1.6); scanEcho(s,ax,az);if(!s.low&&p.off&&(Math.abs(s.x)>HW||Math.abs(s.z)>HD)){p={...p,x:s.x,z:s.z,yaw:s.yaw,pts:p.pts.slice(0,i+2)};break travel;} formCheck(s); if (alive(s)) await orbitEnd(s); return; }
      if((s.claws5||s.tendrils5)&&!crippled(s)&&s.maulTurn!==G.turn+':'+s.team){
        let hit=null,first=Infinity;
        const dx=bx-ax,dz=bz-az;
        for(const q of G.ships)if(q.team!==s.team&&alive(q)&&!!q.low===!!s.low){
          const x=q.x-ax,z=q.z-az,r=s.base+q.base,along=(x*dx+z*dz)/(len||1),miss=x*x+z*z-along*along;
          if(miss>r*r+1e-7)continue;
          const half=Math.sqrt(Math.max(0,r*r-miss)),entry=Math.max(0,along-half);
          if(along+half>=0&&entry<=len*e+1e-6&&entry<first){first=entry;hit=q}
        }
        if(hit){const before=clock;s.x=ax+dx*first/(len||1);s.z=az+dz*first/(len||1);s.travel43=prev+trav+first;
          await maul5(s,hit);t0b+=clock-before;
          if(s.haltGrip5!==G.turn){s.x=ax+dx*e;s.z=az+dz*e;s.travel43=prev+trav+len*e}
        }
      }
      if (s.ram && !s.ram.done && !s.ram.t.aaLock && alive(s.ram.t) && touching(s, s.ram.t)) { const a = clock; if(G.pending){s.ram.done=true;G.rams.push([s,s.ram.t]);s.disengage=s.ram.t.disengage=false;s.aaLock=s.ram.t.aaLock=true;G.undo=null;return;} await ramHit(s, s.ram.t); t0b += clock - a; if (s.gone || s.dead !== wasDead) { s.ram = null; return; } }
      if(s.haltGrip5===G.turn){formCheck(s);return}
      if (!s.phase137&&!slowed && !s.dead && blastOn(s)) { const a = clock; trav += len * e; await slow("blast markers"); trav -= len * e; t0b += clock - a; }
      if(!capTested&&blastOn(s)){
        capTested=true;
        for(const w of [...G.waves])if(w.cap===s){G.undo=null;if(d6()===6)dropWave(w,'CAP LOST');}
      }
      if(!s.phase137&&!s.low&&alive(s)&&G.mines?.length)for(const m of [...G.mines])if(m.team!==s.team&&Math.hypot(m.x-s.x,m.z-s.z)<=s.base+.1+1e-7){
        G.undo=null;m.detonated=true;removeMine(m);const at=clock;await mineStrike(s,'mine contact',m);t0b+=clock-at;if(!alive(s))return;
      }
      // a ship that runs onto a torpedo salvo is attacked by it (core s.15)
      for (const sv of [...G.salvos]) if (!s.phase137&&sv.str > 0 && touches(sv, s)) { const a = clock; if (G.undo && G.undo.s === s) G.undo = null; await torpAttack(sv, s); t0b += clock - a; }
      if (!s.phase137&&!s.dead && G.waves.some((w) => encounter(w,s))) { const a = clock; if (G.undo && G.undo.s === s) G.undo = null; await shipMeetsWaves(s); t0b += clock - a; }
      if (s.gone || s.dead !== wasDead) return;
      // asteroid fields and warp rifts: a test the moment the base touches one
      if (!s.dead&&!s.phase137) for (const Tr of terr()) if ((isRocks(Tr) || Tr.kind === "rift") && !met.has(Tr) && touchT(Tr, s)) {
        met.add(Tr); if (G.undo && G.undo.s === s) G.undo = null;
        const a = clock, r = Tr.kind === "rift" ? await riftTest(s, Tr) : await rockTest(s, Tr); t0b += clock - a;
        if(s.rockFail&&s.spd)s.rockFail=false; if (s.rockFail) { s.rockFail = false; trav += len * e; await slow("asteroids"); trav -= len * e; }
        if (r === "stop") { s.warp43=true; s.waived = true; formCheck(s); return; }
        if (s.gone || s.dead !== wasDead || s.off) return;
      }
      scanEcho(s,ax,az);if(e>=goal111&&e<1)await sleep(0);
    }
    s.x = bx; s.z = bz;scanEcho(s,ax,az); s.yaw = yb; trav += len;s.travel43=prev+trav;
  }
  s.x = p.x; s.z = p.z; s.yaw = p.yaw;
  if (p.lowOff && !s.dead && alive(s)) {
    if (p.lowOff === "planet") await landOrBurn(s, true); else climbOut(s);
    return;
  }
  if (p.off && !s.dead && alive(s)) {
    if(G.convoy98)s.escaped=s.team===DEF()&&exit98(s,p);else if(s.runDir)s.escaped=missionExit(s,p);else if(s.rescue||G.scen==='convoy'&&s.transport)s.escaped=missionExit(s,p);
    // Blockade Run: a runner off the blockade's edge has broken through
    if(G.scen==='breaker'&&s.team===ATK()&&!s.escort&&(s.team?p.z>HD-.01:p.z< -HD+.01)){s.escaped=true;float(s,'BREACH!','#8fe08a')}
    if ((G.scen === "blockade"||G.scen==="daemon131") && s.team === ATK() && (ATK() === 0 ? p.z < -HD + .4 : p.z > HD - .4)) { s.escaped = true; float(s, "BREAKS THROUGH!", "#8fe08a"); }
    s.off = true; s.disengaged = true; s.order = null; s.offDef = DEF() === 0 ? p.z > HD - .05 : p.z < -HD + .05; if (G.undo?.s === s) G.undo = null;
    if (s.thing) { destroy(s.thing); s.thing = null; } put(s.tag, "text", ""); play("engine", .6, .7);
    if(G.convoy98){say(s.name+(s.escaped?' · evacuated':' · withdrew'),count98(G,shipPts,hurt).line);return}if(s.runDir){say(s.name+(s.escaped?' delivered':' lost · wrong edge'),cargoReport(G).saved+'/6 delivered · two to win');await sleep(.6);return;}
    if(G.scen==='convoy'&&s.transport){say(s.escaped?`${s.name} delivers cargo · +100 VP`:`${s.name} lost · +50 VP to raiders`,cargoReport(G).line);await sleep(.6);return;}
    if(s.rescue){say(s.escaped?'Flagship rescued':'Flagship lost · wrong exit',s.name);await sleep(.6);return;}
    say(`${s.name} disengages off the table`, crippled(s) ? "crippled: still a quarter of its points to the enemy" : "unhurt: a tenth of its points to the enemy (scattered)"); await sleep(.6); return;
  }
  if(Rm?.step43)return;
  formCheck(s);
  if (!s.dead && !s.hulk && alive(s)) await orbitEnd(s);
}
// the next of yours to move: the rest of the same squadron first
function nextShip(last) {
  if(G.phase==='move'&&!G.auto&&last&&last.moved&&!last.team&&!(G.aaUnit?aaLive(G.aaUnit,true).length:G.ships.some(q=>!q.team&&alive(q)&&!q.moved))){
    G.sel=-1;G.review102={at:clock,released:false};say('Movement complete',G.undo?'Undo to change the last course, or confirm.':'Confirm to continue.');return;
  }
  if(last&&alive(last)&&!last.moved){G.sel=G.ships.indexOf(last);return;}
  if(G.aaUnit){G.sel=G.ships.indexOf(aaLive(G.aaUnit,true)[0]);return;}
  G.sel = -1;
  const left = G.ships.filter((q) => q.team === 0 && alive(q) && !q.moved);
  const pick = (last && left.find((q) => q.unit === last.unit)) || left[0];
  if (pick) G.sel = G.ships.indexOf(pick);
}
function undoMove() {
  const u = G.undo; if (!u || G.busy) return; G.review102=null;
  const s = u.s;for(const k of ["orbit115","sailLeg","run43","sailSlow","sailBoost","travel43","stationary50","out"])if(k in u)s[k]=u[k];s.formKey=null; s.x = u.x; s.z = u.z; s.yaw = u.yaw; s.moved = false; G.undo = null; G.sel = G.ships.indexOf(s);
  play("click", .7); play("engine", .3, 1.5); say(`${s.name}'s move is taken back`, "click inside its yellow fan to move it again");
}

// ---- hulks (core s.34): wrecks drift 4D6cm in their side's movement phase and leave a blast marker; a blazing one rolls again
async function drift(h) {
  const r = [d6(), d6(), d6(), d6()], cm = r.reduce((a, b) => a + b, 0), f = fwd(h.yaw);
  G.dice = r.map((v) => ({ v, hit: false }));
  say(`The ${h.hulk === "burning" ? "blazing" : "drifting"} hulk of ${h.name} drifts ${cm}cm`, `4D6: ${r.join(" ")}`);
  const ex = h.x + f[0] * cm * CM, ez = h.z + f[1] * cm * CM;
  // a hulk that drifts into a planet, moon or asteroid field is destroyed; into a warp rift, it is gone forever (core s.39)
  const hitT = terr().find((T) => (blocksLOS(T)) && !inT(T, h.x, h.z, 0) && crossT(T, h.x, h.z, ex, ez, h.base * .5));
  if (hitT) {
    await moveShip(h, mkPath([[h.x, h.z], [ex, ez]], [h.yaw]));
    const how = isPlanet(hitT) ? ["falls into the planet's atmosphere", "it burns up"] : hitT.kind === "rift" ? ["drifts into the warp rift", "gone, never to be seen again"] : ["drifts into the asteroid field", "smashed to pieces"];
    say(`${h.name}'s hulk ${how[0]}`, how[1]); h.hulk = null; h.gone = true; play(hitT.kind === "rift" ? "warp" : "boom", .7, .8); burst(h.x, h.z, hitT.kind === "rift" ? [.6, .25, 310] : [.85, .2, 45], .8, 14);
    if (h.thing) { destroy(h.thing); h.thing = null; } h.tag.text = ""; return;
  }
  await moveShip(h, mkPath([[h.x, h.z], [ex, ez]], [h.yaw]));
  if (Math.abs(h.x) > HW || Math.abs(h.z) > HD) { say(`${h.name}'s hulk drifts off the table`, ""); h.hulk = null; h.gone = true; if (h.thing) { destroy(h.thing); h.thing = null; } h.tag.text = ""; return; }
  const a = Math.random() * 6.28; G.blasts.push(blastAt(h.x + Math.cos(a) * (h.base + BM * .5), h.z + Math.sin(a) * (h.base + BM * .5)));
  await sleep(.3);
  if(h.hulk==="burning"){if(G.pending)(G.pending.wrecks??=[]).push([h,h]);else await catastrophe(h,h,true);}
}
// the catastrophic damage table (Appendix 5): at 0 hits, and again when a hulk is hit or a blazing hulk drifts
async function catastrophe(t, by, again) {
  if(t.cls==='rok87'){if(t.dead)return;t.dead=t.gone=true;t.hp=0;t.hulk=null;if(t.thing){destroy(t.thing);t.thing=null}if(t.tag)t.tag.text='';if(t.team)G.kills++;else G.losses++;for(let i=0;i<4;i++){const a=i*Math.PI/2;G.blasts.push(blastAt(t.x+BM*.72*Math.cos(a),t.z+BM*.72*Math.sin(a)))}say(t.name+' breaks apart','Four blast markers');burst(t.x,t.z,[.8,.14,60],.75,12);play('boom',.7);return}

  const a = d6(), b = d6(), v = a + b, first = !t.dead,bio=t.faction==="tyranids",wreck=v<=(bio?9:8);
  t.dead = true; lose79(t); t.hp = 0; t.order = null; t.braced = 0;
  G.dice = [{ v: a, hit: v >= 9 }, { v: b, hit: v >= 9 }]; play("dice", .7);
  if (first) {
    orphanPatrol(t,wreck);
    if (t.team === 1) { G.kills++; try { page.moment(`Broke the ${t.name}`, 6, 3); } catch (e) {} } else G.losses++;
    play("boom", .8, 1.1); burst(t.x, t.z, [.9, .15, 55], .8, 14); fx.push({ until: clock + .4, step: (k) => { cam.shake = (1 - k) * .05; } });
  }
  if(!wreck&&t.cls==='levi96'){t.hulk=null;t.gone=true;if(t.thing)destroy(t.thing);t.thing=null;if(t.tag)t.tag.text='';const field=makePiece(v===12?'rift':'rocks');field.rot=t.yaw;addPiece(field,t.x,t.z);say(t.name+' breaks apart',v===12?'Warp rift':'Asteroid field');return}
  if(wreck&&t.rh&&t.sleep){t.gone=true;t.hulk=null;if(t.thing){destroy(t.thing);t.thing=null;}t.tag.text='';say(t.name+' phases out','Power conservation · no hulk');return;}
  if (wreck) {
    if(t.rh)t.armor=t.armorFront=4; // Without a Trace: stealth lost, even unbraced
    const was = t.hulk; t.hulk = v <= (bio?7:6) ? "drifting" : "burning";
    if (first || was !== t.hulk) {
      say(`${t.name}: ${bio?(t.hulk==="burning"?"DEATH THROES":"DRIFTING CARCASS"):t.hulk === "burning" ? "BLAZING HULK" : "DRIFTING HULK"} (${v})`, t.hulk === "burning" ? "it burns, drifts 4D6cm a turn and rolls again after each drift" : "a dead wreck: it drifts 4D6cm a turn and blocks lines of fire");
      float(t, bio?(t.hulk==="burning"?"DEATH THROES":"DRIFTING CARCASS"):t.hulk === "burning" ? "BLAZING HULK" : "DRIFTING HULK", "#ff9a4a");
    }
    if (first) { const q = Math.random() * 6.28; G.blasts.push(blastAt(t.x + Math.cos(q) * (t.base + BM * .5), t.z + Math.sin(q) * (t.base + BM * .5))); }
    await sleep(.5);
  } else await explode(t, v === 12 ? t.maxHp : t.maxHp / 2, bio?(v===12?"BIO-PLASMA DETONATION":"BIOLOGICAL ERUPTION"):v === 12 ? "WARP DRIVE IMPLOSION" : "PLASMA DRIVE OVERLOAD", v);
}
// an escort at 0 hits is simply gone, a blast marker where it was (core s.34)
function orphanPatrol(t,blast){
  for(const w of [...G.waves])if(w.cap===t){
    w.cap=null;w.goal=null;w.release=false;w.fastRide=false;w.orphanPhase=G.flakPhase||0;
    if(blast&&d6()===6)dropWave(w,'CAP LOST');
  }
}
async function escortDies(t) {
  orphanPatrol(t,true);
  t.dead = true; lose79(t); t.gone = true; t.hp = 0; t.order = null; t.braced = 0;
  if (t.team === 1) G.kills++; else G.losses++;
  play("boom", .6, 1.4); burst(t.x, t.z, [.9, .15, 55], .45, 10);
  G.blasts.push(blastAt(t.x, t.z));
  if (t.thing) { destroy(t.thing); t.thing = null; } t.tag.text = "";
  say(`${t.name} is destroyed`, t.defence?"small defence · blast marker":"escorts leave only a blast marker");
  if (t.team === 1 && t.unit.ships.every((q) => q.dead)) { try { page.moment(`Wiped out the ${t.unit.name}`, 6, 3); } catch (e) {} }
  await sleep(.35);
}
async function explode(t, n, what, v) {t.exploded4=true;
  t.hulk = null; t.gone = true; play("boom", 1, v === 12 ? .7 : .9);
  const R = d6() + d6() + d6(), rad = R * CM;
  burst(t.x, t.z, v === 12 ? [.7, .25, 300] : [.95, .12, 70], 1.4, 26); burst(t.x, t.z, [.7, .25, 40], .9, 14);
  glow("glowball", t.x, SHIP_Y, t.z, [.01, .01, .01], v === 12 ? [.6, .25, 290] : [.8, .2, 50], 3, 1.1, (k, f) => { const q = rad * 2 * Math.min(1, k * 1.6) + .001; f.t.size.x = f.t.size.z = q; f.t.size.y = .04; f.t.glowball = 3 * (1 - k); });
  fx.push({ until: clock + .7, step: (k) => { cam.shake = (1 - k) * .1; } });
  await sleep(.35);
  if (t.thing) { destroy(t.thing); t.thing = null; } t.tag.text = "";
  for (let i = 0; i < n; i++) { const a = i / n * 6.28 + Math.random() * .3, d = i ? BM * 2 + Math.random() * .1 : 0; G.blasts.push(blastAt(t.x + Math.cos(a) * d, t.z + Math.sin(a) * d)); }
  say(`${t.name}: ${what}! (${v})`, `every ship within ${R}cm (3D6) takes ${t.faction==="tyranids"?v===12?"S"+Math.ceil(n/2)+" bio-plasma":"FP"+t.maxHp+" pyro-acid":n+" lance shots"}; ordnance in the blast is gone`);
  for (const sv of [...G.salvos]) if (Math.hypot(sv.x - t.x, sv.z - t.z) <= rad) dropSalvo(sv, "CAUGHT IN THE BLAST");
  for(const w of [...G.waves])if(Math.hypot((w.cap||w).x-t.x,(w.cap||w).z-t.z)<=rad)dropWave(w,'CAUGHT IN THE BLAST');
  for(const m of [...(G.mines||[])])if(Math.hypot(m.x-t.x,m.z-t.z)<=rad)removeMine(m);
  await sleep(.9);
  for (const q of G.ships) if (q !== t && onTable(q) && Math.hypot(q.x - t.x, q.z - t.z) <= rad) await lanceStorm(q,t,n,t.faction==="tyranids"?v:0);
}
async function lanceStorm(q,src,n,bio=0){
  const acid=bio&&bio!==12,need=acid?q.armor:bio&&distCm(src,q)>15?6:4;
  if(acid)n=gunDice(src.maxHp,column50(q,arcOf(bearing(q,src.x,src.z))));else if(bio)n=Math.ceil(n/2);
  if (G.phase === "over" || !onTable(q)) return;
  await braceChance(q, src, n);
  const rolls = []; for (let i = 0; i < n; i++) { const v = d6(); rolls.push({ v, hit: v >= need, lance: !acid }); }
  G.dice = rolls; play("lance", .8, .8);
  const hits = rolls.filter((d) => d.hit).length, was = crippled(q), res = await receive76(q, hits, { shields: bio!==12, from: src });
  if (res.absorbed) { play("shield", .8); shieldFlash(q); } if (res.dmg) { play("hit", 1); burst(q.x, q.z, [.8, .2, 55], .35, 8); }
  float(q, res.dmg ? `-${res.dmg}${res.names.length ? " · " + res.names.join(", ") : ""}` : res.absorbed ? "SHIELDS HOLD" : res.saved ? q.rh&&!q.braced?"REACTIVE HULL":"SAVED" : "MISS", res.dmg ? "#ffd23f" : "#9fd8ff");
  say(`The blast rakes ${q.name}: ${hits} hit${hits === 1 ? "" : "s"}, ${res.dmg} damage`, `${acid?"pyro-acid":n+" lances at "+need+"+"} · ${res.absorbed} on shields${res.saved ? ` · ${res.saved} braced off` : ""}${res.names.length ? " · " + res.names.join(", ") : ""}`);
  await sleep(.7);
  await afterDamage(q, src, res, was);
}

// ---- damage (core s.33, Appendix 5): each hit past the shields is 1 damage; a braced ship saves on 4+; a 6 on a D6 is critical
const alienNames={...dock.repairs,circuit:'infinity circuit',keel:'keel',strain:'superstructure',sail:'mainsail',slow:'drive speed',spores:'spore cysts',link:'synapse',thorax:'thorax',capacit:'capacitors',flow:'power flow',drive:'inertialess drive',monument:'monument'};
function alienCrit(t,v){
 const c=t.crit, bio=t.faction==='tyranids',elf=t.faction==='eldar';
 const hit=(k,name,n=0)=>{if(k)c[k]=(c[k]||0)+1;return mineCrit46(t,k,{name,extra:n})};
 const has=k=>t.mineDeck46?.[k]||t.weapons.some(w=>hasMount45(w,k));
 if(t.faction==='necrons'){
 if(v===9)lose79(t);const loss=[0,0,0,0,0,0,1,1,1,2,3,2,2][v];c.ldLoss=(c.ldLoss||0)+loss;
 return hit([null,null,'port','starboard','capacit','flow','engine','slow','drive','monument'][v],['','','PORT RELAY','STARBOARD RELAY','CAPACITORS','POWER FLOW','MAIN DRIVE','IMPULSE POWER','INERTIALESS DRIVE','MONUMENT','COMMAND CORE','POWER SURGE','CORE RUPTURE'][v]+(loss?' −'+loss+' LD':''),v===12?d6():v===11?d3():0);
 }
 if(t.shadow5){
 if(v===2)return hit('circuit','CONTROL CIRCUIT −1 LD');
 if(v===3&&(has('keel')||t.weapons.some(w=>(/keel/i.test(w.name)||w.bays))))return hit('keel','KEEL DAMAGED');
 if(v<=4)return hit('prow','PROW DAMAGED');
 if(v===5)return hit('engine','GRAVITON HARNESS');
 if(v===6)return hit('slow','BLADEVANES −5cm');
 if(v===7)return hit('strain','SUPERSTRUCTURE');
 if(v===8)return hit('thrusters','THRUSTERS −10cm',1);
 if(v===9&&!c.ldLoss)lose79(t);if(v===9&&!c.ldLoss)return hit('ldLoss','COMMANDERS SLAIN −1 LD');
 if(v<=10&&!t.shieldsGone){t.shieldsGone=true;return hit(null,'SHADOWFIELD GENERATORS DESTROYED')}
 }
 if(elf){
 if(v===2)return hit('circuit','INFINITY CIRCUIT −1 LD');
 if(v===3&&(has('dorsal')||has('keel')||t.weapons.some(w=>/keel/i.test(w.name))))return hit('keel','KEEL DAMAGED');
 if(v<=4&&(has('prow')||has('bays')))return hit('prow','PROW DAMAGED');
 if(v<=5)return hit('engine','MAST LINES SEVERED');
 if(v===6)return hit('slow','MAINSAIL SCARRED');
 if(v===7)return hit('strain','SUPERSTRUCTURE',1);
 if(v===8)return hit('sail','MAINSAIL SHREDDED');
 if(v===9&&!t.bridge){t.bridge=1;lose79(t);return hit(null,'INFINITY CIRCUIT SMASHED',1)}
 if(v<=10&&!t.shieldsGone){t.shieldsGone=true;return hit(null,'FIELD GENERATORS DESTROYED')}
 }
 if(bio){
 if(v===12)c.spray=(c.spray||0)+1;
 if(v===2&&t.turrets&&!t.shieldsGone)return hit('spores','SPORE CYSTS INJURED');
 if(v<=3&&has('starboard'))return hit('starboard','STARBOARD WOUND');
 if(v<=4&&has('port'))return hit('port','PORT WOUND');
 if(v<=5&&has('prow'))return hit('prow','PROW WOUND');
 if(v<=6&&(has('thorax')||t.weapons.some(w=>/thorax/i.test(w.name))))return hit('thorax','THORAX WOUND',1);
 if(v<=7)return hit('fire','DEEP WOUND');
 if(v===8)return hit('engine','VENTS WOUNDED',1);
 if(v===9)lose79(t);if(v===9)return hit('link','SYNAPSE SEVERED');
 if(v===10&&t.turrets&&!t.shieldsGone){t.shieldsGone=true;return hit(null,'SPORE CYSTS RUPTURED')}
 }
 return hit(null,bio?v===12?'MASSIVE HAEMORRHAGE':'SEVERE WOUND':v===12?'BULKHEAD COLLAPSE':'HULL BREACH',v===12?d6():d3());
}
// Remain a single launch order. Damage subtracts only the actual mounts hit.
function fitDeck45(s){
 // A combined thorax + broadside order must spend every gland and count each location once.
 if(s.cls==='charybdis'&&hasUp(s,'glands')&&!s.weapons.some(w=>w.split57)){
   const bays=s.weapons.filter(w=>w.bays);
   if(bays.length===2){s.weapons=s.weapons.filter(w=>!w.bays);s.weapons.push({name:'Launch glands',bays:4,mount:'bays',arc:'front',loaded:true,decks45:{thorax:2,port:1,starboard:1}})}
 }
 for(const w of s.weapons)if(w.bays&&!w.decks45){
 const n=w.bays;
 if(hasUp(s,'karrier72')){w.bays++;w.name='Assault boats only · '+(s.cls==='gorbag'?'D3+6':w.randomBay?'Dorsal D3+2':w.name.replace('Fighta-bommerz · ',''))}
 if(s.cls==='levi96')w.decks45={port:8,starboard:8};else if(s.cls==='gorbag')w.decks45={dorsal:4,port:2,starboard:2};
 else if(w.randomBay)w.decks45={dorsal:n};
 else if(w.split57)w.decks45=w.split57;
 else if(s.cls==='charybdis'&&hasUp(s,'carrier5'))w.decks45={thorax:2,port:3,starboard:3};
 else if(hasUp(s,'wingDeck'))w.decks45={prow:2,port:1,starboard:1};
 else if((s.faction==='tyranids'&&/thorax/i.test(w.name)))w.decks45={thorax:n};
 else if(/port S/i.test(w.name)||['styx','hero4','explorer4','devastation','mars','dictator','mdictator','custodian','rtbrig','scylla','guardian','charybdis'].includes(s.cls))w.decks45={port:n/2,starboard:n/2};
 else if(/prow/i.test(w.name)&&!s.shadow5)w.decks45={prow:n};
}}
function fitMines46(s){
 if(hasUp(s,'mine5')){s.mineDeck46={prow:2};return}
 const ph=hasUp(s,'phage46')||hasUp(s,'spore5');
 if(!ph&&!hasUp(s,'mineSwap')&&!hasUp(s,'helMine'))return;
 const w=s.weapons.find(q=>q.bays);if(!w)return;
 s.mine5=w.bays;s.mineDeck46=w.decks45||(/keel/i.test(w.name)?{keel:w.bays}:{prow:w.bays});
 if(!ph)s.weapons=s.weapons.filter(q=>!q.bays);
 if(s.cls==='burn5')s.title='Succubus · Burning Scale mines';
}
function mineN46(s){
 if(!s.mine5)return 0;let n=0;
 if(s.mineDeck46){for(const k in s.mineDeck46)if(!s.crit[k])n+=s.mineDeck46[k]}
 else n=s.crit.prow?0:s.mine5;
 return halve(impaired(s,n),s.braced?1:0);
}
function mineCrit46(t,k,result){
 if(!t.mineDeck46?.[k])return result;
 const n=d3();return {name:result.name+' · MINES EXPLODE +'+n,extra:result.extra+n};
}
function hasMount45(w,k){return mountOf(w)===k||!!w.decks45?.[k]}
function strength45(s,w){const spec=w.decks45;if(!spec)return w.bays;
 let live=0,total=0;for(const key in spec){total+=spec[key];if(!s.crit[key])live+=spec[key]}
 return Math.ceil(w.bays*live/total);
}
function disabled(s,w,t){if(s.cool102||s.charging&&w.lance)return true;if(w.decks45)return !strength45(s,w);const c=s.crit,k=mountOf(w);if(s.shadow5)return w.bays||/keel/i.test(w.name)?c.keel:c.prow;
 if(s.faction==='necrons'){const a=t?arcOf(bearing(s,t.x,t.z)):'';return c.flow||c.capacit&&w.fp||a==='left'&&c.port||a==='right'&&c.starboard;}
 if(s.faction==='eldar'){if(/keel/i.test(w.name)||k==='dorsal')return c.keel;if(/^(Port|Starboard)/i.test(w.name))return c.prow>=2;return c.prow;}
 return c[k]||c.thorax&&/thorax/i.test(w.name);
}
const cystLoss=s=>s.faction==='tyranids'&&(s.shieldsGone||s.crit.spores);
function critRoll(t, v0,attacker,adjusted75=false) {
  const original=t; t=aaShadow(t);
  let v = v0 ?? d6() + d6();
  if (v0==null&&((hasUp(t, "tzeentch") && (v === 6 || v >= 8))||hasUp(attacker,"tzeentch")&&v<5)) { v = v0==null?d6()+d6():d6(); float(t, "TZEENTCH: CRITICAL RE-ROLLED", "#9fd8ff"); }   // re-rolls the bad ones; the second stands
  if(!adjusted75&&hasUp(t,'skull73')){v--;if(v<2)return {name:'DEATHSKULLS · SHRUGGED OFF',extra:0}}
  if(t.cls==='rok87')return {name:'ROK · FRACTURE',extra:1};
  if(t.cls==='levi96'){
  for(let tries=0;tries<20;tries++){
   const k=d6();if(k>4){if((t.crit.jet96||0)>=6)continue;t.crit.jet96=(t.crit.jet96||0)+1;return {name:'THRUSTER ASSEMBLY',extra:0}}
   if(k<=2){const j=d6();if(j<=4){const key=j<=2?'turrets':'shields';if(!t[key])continue;t[key]--;return {name:key+' −1',extra:0}}const l=t.weapons.find(w=>w.lance);if(!l)continue;l.lance--;return {name:'LANCES −1',extra:0}}
   const w=t.weapons.filter(w=>w.fp||w.bays||w.torp).sort((a,b)=>(b.fp||b.bays||b.torp)-(a.fp||a.bays||a.torp))[0];if(!w)continue;
   for(const key of ['fp','fpNear','bays','torp'])if(w[key])w[key]=Math.max(0,w[key]-2);if(w.fpD)w.fpD=[2,6,w.fpD[2]-2];if(w.torp!=null)w.extra63-=2;if(w.decks45)w.decks45={port:w.bays/2,starboard:w.bays/2};return {name:w.name+' −2',extra:0}
  }return {name:'No vulnerable system',extra:0}
 }
 if(t.dockStation)return dock.crit(t,v,d6);
  if (t.critDown) { v--; if (v < 2) return { name: "SHRUGGED OFF (MASS CONVEYOR)", extra: 0 }; }   // a mass conveyor: every critical roll is 1 less
  if(t.shadow5||['necrons','eldar','tyranids'].includes(t.faction))return alienCrit(t,Math.max(2,Math.min(v,12)));
  for (;;) {
    const has = (arc) => t.mineDeck46?.[ARM[arc]]||t.weapons.some(w=>hasMount45(w,ARM[arc]));
    if (v === 2) { if (t.mineDeck46?.dorsal||t.weapons.some((w) => hasMount45(w,"dorsal"))) { t.crit.dorsal++; return mineCrit46(t,'dorsal',{ name: "DORSAL ARMAMENT DAMAGED", extra: 0 }); } v = 3; continue; }
    if (v === 3) { if (has("right")) { t.crit.starboard++; return mineCrit46(t,'starboard',{ name: "STARBOARD ARMAMENT DAMAGED", extra: 0 }); } v++; continue; }
    if (v === 4) { if (has("left")) { t.crit.port++; return mineCrit46(t,'port',{ name: "PORT ARMAMENT DAMAGED", extra: 0 }); } v++; continue; }
    if (v === 5) { if (has("front")) { t.crit.prow++;
      if((t.torpBuy==='melta'||t.torpBuy==='vortex')&&original.torpBuy===t.torpBuy){
        const k=t.torpBuy,n=Math.ceil(d6()/2);t.torpBuy=null;if(t===original)t.loadPick=0;else t.magLost=true;
        if(k==='melta'){t.crit.fire+=n;return {name:`PROW · MELTA FIRES ×${n}`,extra:0};}
        const c=critRoll(original);return {name:`PROW · VORTEX +${n} · ${c.name}`,extra:n+c.extra};
      }
      return mineCrit46(t,'prow',{ name: "PROW ARMAMENT DAMAGED", extra: 0 }); } v++; continue; }
    if (v === 6) { t.crit.engine++; return { name: "ENGINE ROOM DAMAGED", extra: 1 }; }
    if (v === 7) { t.crit.fire++; return { name: "FIRE!", extra: 0 }; }
    if (v === 8) { t.crit.thrusters++; return { name: "THRUSTERS DAMAGED", extra: 1 }; }
    if (v === 9) { if (!t.bridge) { t.bridge = 1; lose79(t); return { name: "BRIDGE SMASHED", extra: 0 }; } v++; continue; }
    if (v === 10) { if (!t.shieldsGone) { t.shieldsGone = true; return { name: "SHIELDS COLLAPSE", extra: 0 }; } v++; continue; }
    if (v === 11) return { name: "HULL BREACH", extra: 1 + Math.floor(Math.random() * 3) };
    return { name: "BULKHEAD COLLAPSE", extra: d6() };
  }
}
// hits one at a time; `stop`: a squadron's ship takes hits (criticals included) only until it is destroyed, and says
// how many it used, so the rest go on to the next nearest (core s.8)
function applyHits(t,n,o){const it=hitSteps76(t,n,o);let q=it.next();while(!q.done)q=it.next(q.value-1);return q.value}
async function receive76(t,n,o){if(t.phase137)return {used:0,saved:0,absorbed:0,dmg:0,names:[]};if(!hasUp(t,'skull73')||isAI(t.team))return applyHits(t,n,o);
 const it=hitSteps76(t,n,o);let q=it.next();while(!q.done)q=it.next(await skull75(t,q.value,true));return q.value}
function* hitSteps76(t, hits, { shields, from, stop, noBlast, critOn = 6, bypass = false }) {
  let absorbed = 0, saved = 0, dmg = 0, used = 0; const names = [];if(t.phase137)return {used,saved,absorbed,dmg,names};
  if(shields&&from?.team!==undefined&&from.team!==t.team&&hasUp(t,'caps'))for(let i=shieldsNow(t);i&&hits;i--)if(d6()===6){hits--;saved++;used++;}
  if (t.faction === "eldar"&&!t.ghost53) critOn = Math.min(critOn, 5);   // Eldar are fragile (MMS): criticals on 5+
  for (let i = 0; i < hits; i++) {
    used++;
    if (shields && shieldsNow(t) - (noBlast ? absorbed : 0) > 0) { absorbed++; if (!noBlast) addBlast(t, from); continue; }
    if (t.braced && !t.dead && d6() >= (t.faction === "necrons" ? 2 : 4)) { saved++; continue; }
    const fs = t.dead && !(t.hulk&&t.rh) ? 0 : facSave(t, bypass); if (fs && d6() >= fs) { saved++; continue; }
    threat48(t,from?.from||from);
    if(from?.kind==='leech'){
      // Xenos p.5: skip the target's critical table, even for escorts. Never inflict hull damage.
      if(!t.dead){if(G.pending)aaShadow(t).crit.thrusters++;else t.leechDue=(t.leechDue||0)+1;names.push('THRUSTERS')}
      continue;
    }
    if (from?.phage && !t.dead) {aaShadow(t).crit.fire++;names.push("Phage FIRE");continue;}
    if(from?.kind==="melta"){if(!t.dead){aaShadow(t).crit.fire++;names.push("FIRE");}continue;}
    dmg++;
    if(!t.dead&&t.escort&&t.maxHp>1&&d6()>=critOn){dmg++;names.push("Small target −1")}
    if (!t.dead && !t.escort && d6() >= critOn) { const c = hasUp(t,'skull73')&&!isAI(t.team)?critRoll(t,yield d6()+d6(),from?.from??from,true):critRoll(t,undefined,from?.from??from); dmg += c.extra; names.push(c.name); if (shields && from?.faction === "tyranids") { aaShadow(t).crit.fire++; names.push("pyro-acid FIRE"); } }   // pyro-acid: a critical adds a Fire (the shielded path is the batteries')
    if (stop && !t.dead && dmg >= t.hp) break;
  }
  if (!t.dead) hullLoss(t,dmg,false,from);
  return { absorbed, saved, dmg, names, used };
}
async function bleed(src){
 while(src.crit.spray>0){src.crit.spray--;const radius=d6()+d6(),nearby=q=>!!q.low===!!src.low&&distCm(src,q.cap||q)<=radius;
 say(src.name+' · MASSIVE HAEMORRHAGE','S1 bio-plasma · '+radius+'cm · both fleets');play('plasma',.9);burst(src.x,src.z,[.85,.2,325],radius*CM,18);
 for(const w of [...G.waves,...G.salvos,...(G.mines||[])])if(nearby(w)){
 if(w.sq){for(let i=w.sq.length-1;i>=0;i--)if(d6()===6){w.sq.splice(i,1);w.saved?.splice(i,1);const killed=w.parts?.splice(i,1)[0];if(killed)destroy(killed);}trimWave(w);}
 else if(d6()===6){if(G.salvos.includes(w))dropSalvo(w,'BIO-PLASMA');else removeMine(w);}}
 for(const q of G.ships)if(q!==src&&alive(q)&&q.hp>0&&nearby(q)){await braceChance(q,src,1);const was=crippled(q),res=await receive76(q,d6()>=4?1:0,{shields:false,from:src});float(q,res.dmg?'PLASMA −'+res.dmg:'PLASMA · CLEAR','#ffa1d9');if(res.dmg)await afterDamage(q,src,res,was);}
 }
}
function creditLoss(t,by,dmg,weapon){
 if(!G.auto&&!globalThis.bfgBench&&dmg&&!t.dead&&t.team===1&&!t.fixed){const p=G.pending?.get(t);if(p){if(p.loss>=t.hp&&p.loss-dmg<t.hp){p.finisher=by?.team===0?weapon:-1;p.source=by}}else if(t.hp===0&&!t.counted){t.counted=true;if(by?.team===0)sink(weapon)}}
}
async function afterDamage(t, by, res, wasCrippled,weapon=-1) {
 if(G.quest4===9&&cargo4(t)&&!t.team&&res.dmg&&!t.dead&&t.colonyBy==null&&((G.pending?.get(t)?.loss||0)>=t.hp||!t.hp))t.colonyBy=(by?.from||by)?.team;
 creditLoss(t,by,res.dmg,weapon);
if(t.daemon66&&t.hp<=t.maxHp/2)t.scar66=true;if(t.hp<=0)t.cargoKill=cargo4(by?.from||by);
  if(G.subQuest===10&&by===G.hero&&t.team&&t.hp<=t.maxHp/2)(G.tally??=new Set()).add(t);if(!G.pending&&t.crit.spray)await bleed(t);
  if(G.pending){if(res.dmg&&G.pending.has(t))G.pending.get(t).source??=by;if(t.dead&&t.hulk&&res.dmg)(G.pending.wrecks??=[]).push([t,by]);if(res.dmg)float(t,t.dead?"WRECK ROLL PENDING":`PENDING ${G.pending.get(t)?.loss??0}`,"#ffc770");return;}
  if (t.gone) return;
  
  if (t.dead) { if (res.dmg > 0 && t.hulk) await catastrophe(t, by, true); return; }
  if (t.hp === 0) return t.escort ? escortDies(t) : catastrophe(t, by);
  if (!wasCrippled && crippled(t)) { play("klaxon"); say(`${t.name} is crippled!`, hasUp(t,'drive62')?'half guns, full cysts, −5cm speed':'half guns, half shields and turrets, -5cm speed'); float(t, "CRIPPLED", "#ff7a2a"); await sleep(.4); }
}

// ---- shooting (core s.13, s.8): a squadron fires together, every ship whose guns bear on the target; ships that
// can't bear may fire on another enemy later
const turnKey = () => `${G.turn}:${G.actor}`;
function masked8(s){return !!s.mimic8&&!s.reveal8&&G.turn<=1&&alive(s)&&!G.ships.some(q=>q.team!==s.team&&alive(q)&&!!q.low===!!s.low&&distCm(q,s)<=30)}
async function approach8(){
 for(const s of G.ships){if(!s.shadow5||!alive(s)||s.low||s.fixed||G.ships.some(q=>q.team!==s.team&&['tyranids','necrons'].includes(q.faction)))continue;
 s.mimic8=true;
 let lead=0;const clear=yaw=>{const dir=fwd(yaw);let max=0;
 for(let i=1;i<=15;i++){const h=fwd(s.yaw),l=Math.min(i,lead),q={...s,x:s.x+(h[0]*l+dir[0]*(i-l))*CM,z:s.z+(h[1]*l+dir[1]*(i-l))*CM};if(Math.abs(q.x)>HW-s.base||Math.abs(q.z)>HD-s.base||terr().some(r=>touchT(r,q))||G.ships.some(m=>m!==s&&alive(m)&&Math.hypot(q.x-m.x,q.z-m.z)<q.base+m.base-.001))break;max=i}return max};
 let angle=0;
 if(!isAI(s.team)){
 G.sel=G.ships.indexOf(s);if(!await ask({title:'Mimic · '+s.name,body:'Free approach before turn one · up to 15cm',yes:'PLOT',no:'HOLD'}))continue;
 if(await ask({title:s.name+' · heading',body:'Include a pivot in the approach?',yes:'TURN',no:'STRAIGHT'})){
 const sign=await ask({title:'Mimic · direction',body:'Turn relative to the bow',yes:'PORT',no:'STARBOARD'})?1:-1;
 angle=sign*(await ask({title:'Mimic · turn',body:'Choose the angle from the bow',yes:'45°',no:'90°'})?45:90)}
 }else{for(const d of [45,-45,90,-90])if(clear(s.yaw+angle*Math.PI/180)<6&&clear(s.yaw+d*Math.PI/180)>clear(s.yaw+angle*Math.PI/180))angle=d}
 if(angle&&!isAI(s.team)){let lo=0,hi=Math.min(15,clear(s.yaw));while(lo<hi){const m=Math.ceil((lo+hi)/2);if(await ask({title:'Pivot after how far?',body:'Straight run before turning · 0 turns now',yes:m===hi?hi+' CM':m+'–'+hi+' CM',no:m===1?'TURN NOW':'0–'+(m-1)+' CM'}))lo=m;else hi=m-1}lead=lo}
 const yaw=s.yaw+angle*Math.PI/180,f=fwd(yaw),max=clear(yaw);if(!max){float(s,'BLOCKED · HOLD','#ffc770');continue}let n=max;
 if(!isAI(s.team)){let lo=lead,hi=max;while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(await ask({title:s.name+' · '+(angle?Math.abs(angle)+'° '+(angle>0?'port':'starboard'):'straight'),body:'Total distance · '+lead+'cm before pivot',yes:mid===hi?hi+' CM':mid+'–'+hi+' CM',no:mid===1?'HOLD':lo===mid-1?lo+' CM':lo+'–'+(mid-1)+' CM'}))lo=mid;else hi=mid-1}n=lo}
 if(!n)continue;const h=fwd(s.yaw);s.x+=lead*CM*(h[0]-f[0]);s.z+=lead*CM*(h[1]-f[1]);s.yaw=yaw;
 s.x+=n*CM*f[0];s.z+=n*CM*f[1];float(s,'MIMIC +'+n+'cm','#73f3ec');await sleep(.14);
 } }
function quiet53(s){return s.hold53===1&&(G.mode||G.actor===s.team)}
const grounded = (s) => s.gate138===G.turn||!!s.forge138|| s.phase137|| !!s.standby136||quiet53(s)||!!s.aaLock || s.noAct === turnKey() || !!s.lockWith;   // failed a disengage test: no guns, no ordnance, no orders but Brace this turn
const ownWreck67=(s,t)=>t.dead&&t.hulk&&!t.gone&&s.team===t.team&&s.faction===t.faction&&(s.faction==='necrons'||s.faction==='mechanicus');
const reach = (s, w, t) => !t.phase137&&!masked8(t)&& !(w.pulse || w.torp || w.nova || w.bays) && !grounded(s) && !held(s) && onTable(t) && (t.team !== s.team||ownWreck67(s,t)) && alive(s) && !disabled(s,w,t) &&
  arcsOf(w).includes(arcOf(bearing(s, t.x, t.z))) && distCm(s, t)+(hasUp(t,"refract")?10:0) <= w.range && !blocked(s, t) && rockOK(s, t);
// in an asteroid field (core s.39): crippled or braced ships can't fire; at a ship in the same field, 10cm at most
function rockOK(s, t) { const R = rockOf(s); if (!R) return true; if (crippled(s) || s.braced) return false; return !touchT(R, t) || distCm(s, t) <= 10; }
// firing toward the sunward edge in the inner zones doubles the range shifts (core s.40)
function range45(m,t,d,g=m){const shift=sunward(g,t)?2:1;
 if(d<=15+1e-6&&!rockOf(g))return -shift;
 if(d>30+1e-6&&m.cls!=='solaris'&&m.cls!=='idolator'&&!tracked(g)&&!hasUp(m,'turbo'))return shift;return 0;
}
const sunward = (m, t) => G.sun?.hot && (((t.x - m.x) * G.sun.x + (t.z - m.z) * G.sun.z) / (Math.hypot(t.x - m.x, t.z - m.z) || 1)) >= Math.SQRT1_2 - 1e-4;
function link62(m,g=m){return hasUp(m,'link62')&&G.ships.some(q=>q!==m&&q.team===m.team&&alive(q)&&!!q.low===!!m.low&&(q.cls==='prowler'||q.cls==='vdrone')&&distCm(q,g)<=15.00001)}
function marked47(m,t){return G.ships.some(q=>q.team===m.team&&alive(q)&&!!q.low===!!t.low&&['prowler','vdrone'].includes(q.cls)&&distCm(q,t)<=15.00001)}
function bioAim47(m,w,t){if(marked47(m,t))return true;const n=nearestFor(m,w);return !n||distCm(m,t)<=distCm(m,n)+1e-6}
function barrier47(m,t){if(t.faction!=='tyranids'||t.escort||!alive(t))return false;
 const dx=t.x-m.x,dz=t.z-m.z,L=dx*dx+dz*dz;
 return G.ships.some(q=>{if(q===t||q.team!==t.team||!alive(q)||!!q.low!==!!t.low||!['guardian','duct5','edrone'].includes(q.cls)||distCm(t,q)>15.00001)return false;
 const d=(q.x-m.x)*dx+(q.z-m.z)*dz;return d>0&&d<L&&segDist(m.x,m.z,t.x,t.z,q.x,q.z)<=q.base});
}
const tesla67=(m,w)=>w.closing&&hasUp(m,'tesla67');
const arcPower68=(m,w)=>tesla67(m,w)?Math.floor(w.fp*1.5/arcsOf(w).length):w.fp||0;
function spend74(s,w){if(w.dual74)for(const q of s.weapons)if(q.dual74)q.loaded=false}
const bears = (s, w, t) => !t.phase137&&!s.phase137&&(!w.dual74||w.loaded)&& !w.fired && reach(s, w, t)&&(!tesla67(s,w)||free48(s,w,t))&&(s.faction!=='tyranids'||bioAim47(s,w,t));
const crewFor = (s, t) => mates(s).filter((m) => m.weapons.some((w) => bears(m, w, t)));
const canHit = (s, t) => crewFor(s, t).length > 0;
const stationary50=t=>t.defence||t.stationary50;
const column50=(t,asp)=>stationary50(t)?3:colOf(asp)+(t.escort?1:0);
const colOf = (asp) => asp === "front" ? 0 : asp === "rear" ? 1 : 2;
// target priority (core s.13): each weapon fires at the nearest enemy in its arc and range, unless the ship (a squadron:
// once for all) passes a Ld test this turn, with no Under Fire / Contacts modifiers; ordnance markers don't count
function nearestFor(m, w) { let best = null, bd = 1e9; for (const q of G.ships) if (q.team !== m.team && alive(q) && !q.hulk && reach(m, w, q)) { const d = distCm(m, q); if (d < bd) { bd = d; best = q; } } return best; }
async function priorityOK(s, t, shots,markers=null) {if(t===G.exe76)return shots;
  const veil=!markers&&hidden67(t),scuttle=!markers&&ownWreck67(s,t);
  if(s.faction==='tyranids'&&!veil)return shots;
  const screen=markers?[]:shots.filter(({m})=>barrier47(m,t));
  const off = markers?shots.filter(({m,w})=>markers.some(q=>q!==t&&q.team!==m.team&&distCm(m,q)+.0001<distCm(m,t)&&ordReach(m,w,q))):veil||scuttle?shots:shots.filter(({ m, w }) => { if(G.quest4===8&&m.team&&G.cargo4.some(c=>alive(c)&&bears(m,w,c)))return !cargo4(t);if(free48(m,w,t))return false;const n = nearestFor(m, w); return n && n !== t && n.unit !== t.unit; });
  if (!off.length&&!screen.length) return shots;
  const u = s.out || s.solo ? s : s.unit, key = turnKey();
  if (u.tp?.key !== key||u.tp.margin==null) {
    const res111=await test111(s,'Target priority',2,()=>checkLd111(s)-Number(!!screen.length)),ld=res111.ld+Number(!!screen.length);let [a,b]=res111.r;
    if(!res111.again&&s.faction==='orks'&&ld-a-b<Number(!!screen.length)){
      const roll=await bossTry51(s,'PRIORITY',ld-Number(!!screen.length));if(roll){[a,b]=roll;shots=shots.filter(({m,w})=>alive(m)&&!disabled(m,w,t));}
    }
    const margin=ld-a-b,ok=margin>=Number(!!screen.length); G.dice = [{ v: a, hit: ok }, { v: b, hit: ok }]; play('dice', .7);
    u.tp = { key, margin };if(!ok){await ownGoal94(mates(s));shots=shots.filter(q=>!q.m.dead)}
    say(unitName(s)+': priority '+(a+b)+' vs Ld '+(ld-Number(!!screen.length)),(scuttle?'Friendly hulk · ':veil?'Negative Energy Veil · ':screen.length?'Living Barrier −1 · ':'')+(ok?'passed':'failed'));
    await sleep(.6);
  }
  if(scuttle&&u.tp.margin<0)return [];
  const keep = shots.filter(q=>screen.includes(q)?u.tp.margin>=1:!off.includes(q)||u.tp.margin>=0);
  if (!keep.length) float(t,veil?'NEGATIVE ENERGY VEIL · NO LOCK':screen.length?'LIVING BARRIER · −1 LD':'TARGET PRIORITY: fire at the nearest','#ff8a7a');
  return keep;
}
const nightLocked=s=>s.nightUntil!=null&&G.turn<=s.nightUntil;
async function nightmare(s,roll=d6){
 if(!hasUp(s,'nightField')||s.crit.monument||s.nightUsed===G.turn||crippled(s)||s.braced||s.order&&s.order!=='lock')return;
 const inside=q=>q.team!==s.team&&!!s.low===!!q.low&&distCm(s,q.cap||q)<=20;
 const choices=G.ships.filter(q=>alive(q)&&inside(q)).sort((a,b)=>Number(nightLocked(a))-Number(nightLocked(b))||b.hp-a.hp);
 if(!choices.length)return;
 let i=0;
 if(!isAI(s.team))for(;;){const q=choices[i],v=await ask({title:'Nightmare field · '+s.name,body:q.name+' · Ld '+unitLd(q)+' · '+distCm(s,q).toFixed(1)+'cm',yes:'PROJECT',no:'HOLD',alt:choices.length>1?'NEXT':null});if(!v)return;if(v!=='alt')break;i=(i+1)%choices.length}
 s.nightUsed=G.turn;const t=choices[i],{ld,v:test}=await test111(t,'Nightmare field',2,()=>checkLd111(t),false,roll);let swept=0;
 if(test>ld){for(const m of mates(t)){m.nightUntil=G.turn+Number(!!G.aaUnit||t.team===G.first);if(t.escort||m===t)m.nightLoss=(m.nightLoss||0)+1}}
 for(const w of [...G.waves].filter(inside)){for(let j=w.sq.length-1;j>=0;j--)if(roll()>=4){w.sq.splice(j,1);w.saved?.splice(j,1);const killed=w.parts?.splice(j,1)[0];if(killed)destroy(killed);swept++}trimWave(w)}
 for(const w of [...G.salvos].filter(inside))if((w.ammo==='boarding'||w.boarding||w.kind==='boarding')&&roll()>=4){dropSalvo(w,'NIGHTMARE');swept++}
 play('necrons',1);burst(s.x,s.z,[.83,.22,155],2,24);float(t,test>ld?'−1 LD · NO ORDERS':'FIELD RESISTED','#a6ffd6');say('Nightmare field · '+t.name,test+' vs Ld '+ld+(test>ld?' · orders blocked':' · resisted')+' · swept '+swept);
}
function needsLoad46(s){if(s.spent129&&!s.broken129)return true;if(s.cool102)return true;return s.mineEmpty46||s.weapons.some(w=>(w.torp||w.bays)&&!w.loaded)}
function reload46(s){s.spent129=false;if(s.cool102){s.cool102=s.reload102===G.turn-1?0:1;s.reload102=G.turn;}s.mineEmpty46=false;for(const w of s.weapons)if(w.bays||w.torp||w.dual74)w.loaded=true}
async function lay5(s){
 if(!s.mine5||s.mineEmpty46||s.laid5===G.turn||!alive(s)||s.low||s.aaLock||s.lockWith||s.board||grounded(s))return;
 const ph=s.faction==='tyranids',bay=ph?baysReady(s):null;if(ph&&!bay)return;
 let n=ph?bayN(s):mineN46(s);if(!n)return;
 if(!isAI(s.team)&&!await ask({title:s.name+' · '+(ph?'Phage mines':'Mine launchers'),body:(s.cls==='hammer74'?'D3+1':n)+' mines · 10cm toward nearest enemy per phase'+(ph?' · spends gland load':' · reload to rearm'),yes:'LAUNCH',no:'HOLD'}))return;
 if(s.cls==='hammer74')n=halve(impaired(s,1+d3()),s.braced?1:0);
 if(bay)bay.loaded=false;s.reveal8=true;s.mineEmpty46=true;s.laid5=G.turn;for(let i=0;i<n;i++){const a=s.yaw+(i-(n-1)/2)*.55;orbitalMine(s.team,s.x-Math.sin(a)*s.base,s.z-Math.cos(a)*s.base,ph?'phage':'orbmine')}
 float(s,'+'+n+' MINES','#baf8ff');say(s.name,n+' mines launched');play('click',.6)
}
async function starPulse(team,unit=null){
 for(const s of G.ships)if(s.team===team&&(!unit||s.unit===unit))await lay5(s);
 for(const s of G.ships){
  if(s.team!==team||unit&&unit!==s.unit||!alive(s)||s.aaLock||s.lockWith||s.board||s.braced||crippled(s)||s.order&&s.order!=='lock')continue;
  await nightmare(s);
  const weapon=s.weapons.find(w=>w.pulse&&!w.fired);if(!weapon)continue;
  const inside=q=>!!q.low===!!s.low&&distCm(s,q.cap||q)<=20;
  const targets=G.ships.filter(q=>q.faction!=='necrons'&&alive(q)&&inside(q));
  const ord=[...G.waves,...G.salvos,...(G.mines||[])].filter(q=>q.team!==team&&inside(q));
  if(!targets.length&&!ord.length)continue;
  if(!isAI(team)&&!await ask({title:s.name+' · Star pulse',body:targets.length+' non-Necron ships · '+ord.length+' enemy ordnance groups within 20cm',yes:'PULSE',no:'HOLD'}))continue;
  weapon.fired=true;play('necrons',1);burst(s.x,s.z,[.87,.2,148],2,22);
  for(const w of ord){if(w.sq){for(let i=w.sq.length-1;i>=0;i--)if(d6()>=4){w.sq.splice(i,1);w.saved?.splice(i,1);const killed=w.parts?.splice(i,1)[0];if(killed)destroy(killed);}trimWave(w);}else if(d6()>=4){if(G.salvos.includes(w))dropSalvo(w,'STAR PULSE');else removeMine(w);}}
  say(s.name+' · STAR PULSE','20cm · '+targets.length+' ships · enemy ordnance on 4+');
  for(const t of targets){if(!alive(t))continue;await braceChance(t,s,1);const v=d6(),need=facingArmour(t,arcOf(bearing(t,s.x,s.z)));
   const was=crippled(t),res=await receive76(t,v>=need?1:0,{shields:true,from:s});float(t,'PULSE '+v+' / '+need+'+','#98ffaa');await afterDamage(t,s,res,was,0);}
  await sleep(.45);
 }
}
// Allocate effective FP, not printed FP, so cripple/brace cannot round up per target.
function arcs48(m,w){const best={};if(!w.closing||arcsOf(w).length<2)return best;
 for(const q of G.ships){if(!alive(q)||!reach(m,w,q))continue;
 const a=arcOf(bearing(m,q.x,q.z));if(!best[a]||distCm(m,q)<distCm(m,best[a]))best[a]=q}
 return best;
}
function free48(m,w,t){return w.closing&&arcsOf(w).length>1&&arcs48(m,w)[arcOf(bearing(m,t.x,t.z))]===t}
async function split48(shots,t){const more=new Map();
 for(const shot of shots){const {m,w}=shot;if(!free48(m,w,t))continue;
 if(tesla67(m,w)){
   const raw=arcPower68(m,w),portion48=output(m,raw,halves(m)+(rockOf(m)?1:0));
   for(const q of Object.values(arcs48(m,w))){if(q===t)continue;
    if((hidden67(q)||barrier47(m,q))&&!(await priorityOK(m,q,[shot])).length)continue;
    if(!more.has(q))more.set(q,[]);more.get(q).push({m,w:{...w,portion48}});
   }
   w.fired=true;shot.w={...w,portion48};continue;
 }
 const others=Object.entries(arcs48(m,w)).filter(([a,q])=>q!==t&&!barrier47(m,q));if(!others.length)continue;
 const total=output(m,w.fp,halves(m)+(rockOf(m)?1:0));let left=total;
 for(const [arc,q] of others){if(left<2)break;
 let n=Math.floor(left/2);
 if(isAI(m.team)){if(t.hp>2||q.escort||left<6)continue;n=Math.floor(left/3)}else{
 for(;;){const r=await ask({title:m.name+' · Lightning FP'+left,body:arc.toUpperCase()+' · '+q.name+' FP'+n+'\n'+t.name+' keeps FP'+(left-n),yes:'SPLIT',no:'KEEP',alt:left>2?'ADJUST':null});
 if(r==='alt'){n=n%(left-1)+1;continue}if(!r)n=0;break}}
 if(n&&hidden67(q)&&!(await priorityOK(m,q,[shot])).length)n=0;
 if(n){left-=n;if(!more.has(q))more.set(q,[]);more.get(q).push({m,w:{...w,portion48:n}})}
 }
 if(left!==total){w.fired=true;shot.w={...w,portion48:left}}
 }return more;
}
function through921(m,t){return G.blasts.some(b=>segDist(m.x,m.z,t.x,t.z,b.x,b.z)<BM+.02)&&!hasUp(m,"pierce")}
async function fire(s, t, allocated=null) {if(t.phase137||s.phase137)return false; if(G.aaUnit)G.aaCommitted=true;
  const crew0 = allocated?[...new Set(allocated.map(x=>x.m))]:crewFor(s, t); if (!crew0.length){if(s.faction==='tyranids'&&mates(s).some(m=>m.weapons.some(w=>!w.fired&&reach(m,w,t))))float(t,'CLOSEST OR MARKED ONLY','#ff9867');return false;}
  G.busy = true;
  let shots = allocated||[]; if(!allocated)for (const m of crew0) for (const w of m.weapons) if (bears(m, w, t)) shots.push({ m, w });
  if(!allocated)shots = await priorityOK(s, t, shots);
  if(!shots.length&&!allocated&&ownWreck67(s,t)){
    const fallback=new Map();
    for(const m of crew0)for(const w of m.weapons)if(bears(m,w,t)){
      const q=nearestFor(m,w);if(!q||hidden67(q)||barrier47(m,q))continue;
      if(!fallback.has(q))fallback.set(q,[]);fallback.get(q).push({m,w});
    }
    for(const [q,part] of fallback)if(alive(q)&&G.phase!=='over')await fire(s,q,part);
    G.busy=false;return !!fallback.size;
  }
  const split=allocated||t.dead?null:await split48(shots,t);
  if (!shots.length) { G.busy = false; return false; }for(const shot of shots)shot.m.reveal8=true;t.firedAt=true;
  const crew = crew0.filter((m) => shots.some((q) => q.m === m));
  const lead = crew.slice().sort((a, b) => distCm(a, t) - distCm(b, t))[0];
  // who in the target's squadron can take hits: in range and arc of a gun that fires, no harder an aspect than the
  // one aimed at; the nearest takes them first
  const chosen = column50(t,arcOf(bearing(t, lead.x, lead.z)));
  const near = (q) => Math.min(...crew.map((m) => distCm(m, q)));
  const pool = t.dead ? [t] : mates(t).filter((q) => q === t || ((!hidden67(q)||((s.out||s.solo?s:s.unit).tp?.key===turnKey()&&(s.out||s.solo?s:s.unit).tp.margin>=0))&&shots.some(({ m, w }) => reach(m, w, q)) && column50(q,arcOf(bearing(q, lead.x, lead.z))) >= chosen));
  // Claw grapples are one target squadron even when the nearer hull is friendly.
  for(const m of pool)if(m.hooks5)for(const q of grips5(m))if(!pool.includes(q)&&!crew.includes(q)&&shots.some(({m,w})=>reach(m,w,{...q,team:t.team})))pool.push(q);
  if(pool.length>1)pool.sort((a,b)=>near(a)-near(b));
  for (const { m,w } of shots){w.fired=true;spend74(m,w);if(m.cls==='apocalypse'&&w.lance&&distCm(m,t)>30&&m.strain85!==G.turn){m.strain85=G.turn;const [x,z]=fwd(m.yaw);G.blasts.push(blastAt(m.x-x*(m.base+BM*.95),m.z-z*(m.base+BM*.95)));float(m,'LANCE OVERLOAD','#ffad68')}}
  // each ship's gunnery by its own column (aspect, range, blast) and the armour it faces; one pool per column and
  // armour. Escorts add up their firepower before halving, capital ships halve their own
  const groups = new Map(), why = new Set(); const testL=[],fieldRanges=[];const zz=crew.some(q=>q.looted||q.cls==='zzons'||q.weapons.some(w=>w.zz70));let lances = 0, escLances = 0, escHv = 0, warpL = 0, whipL = 0, pulsL = 0;
  for (const m of crew) {
    const ws = shots.filter((q) => q.m === m).map((q) => q.w);
    const asp = arcOf(bearing(t, m.x, m.z)), front = asp === "front", d = distCm(m, t)+(hasUp(t,"refract")?10:0);
    const cls = ws.some((w) => w.closing) && ws.every((w) => w.closing || w.lance);   // Necron lightning arcs: always the closing column
    if (cls && !front && !stationary50(t)) why.add("lightning arcs: closing column");
    let col = column50(t,cls ? "front" : asp); why.add(stationary50(t)?"defences":(front ? "closing" : asp === "rear" ? "moving away" : "abeam") + (t.escort ? " escort" : ""));
    if(t.veil55){col++;why.add('shrouded')}const rk = !!rockOf(m), shift45=range45(m,t,d), sw=Math.abs(shift45);
    if (shift45<0) { col -= sw; why.add(sw > 1 ? "close range, sunward: 2 shifts" : "close range"); } else if (shift45>0) { col += sw; why.add(sw > 1 ? "long range, sunward: 2 shifts" : "long range"); }
    if (m.low && !m.ground) { col++; why.add("low orbit"); }
    if (m.faction === "eldar"||m.shadow5) { col--; why.add("Eldar batteries: left shift"); }
    if(link62(m)&&ws.some(w=>w.fp)){col--;why.add('Vanguard Link')}
    if(hasUp(t,'screen')&&shieldsNow(t)){col++;why.add('advanced shields')}
    if (hasUp(m, "matrix")||hasUp(m,"aimKit")) { col--; why.add("targeting matrix"); }
    if(!cls&&shadowNeed(t)){col++;why.add('shadowfields')}
    if(t.forge138){col++;why.add("forge netherfield")}
    if (!cls && t.holo && !t.shieldsGone && !t.dead && d >= 15 && !t.crit.holo) { col++; why.add("holofields"); }
    if (clouds47(m)&&!hasUp(m,"pierce")){col++;why.add("spore cloud")}
    else if (through921(m,t)) { col++; why.add("through blast"); }
    else if (terr().some((T) => isCloud(T) && crossT(T, m.x, m.z, t.x, t.z) && !touchT(T, t))) { col++; why.add("through a gas cloud"); }
    col = clamp(col, 0, 4);
    const armor = facingArmour(t,asp), hv = halves(m) + (rk ? 1 : 0);
    if (rk) why.add("in an asteroid field: half firepower");
    if (hv) why.add(`firepower halved${hv > 1 ? " twice" : ""}`);
    let fp = 0, ln = 0, bfp = 0,fixed48=0; for (const w of ws) { if(w.portion48){fixed48+=w.portion48;why.add(tesla67(m,w)?'Tesla · equal arcs':'split lightning');continue}const wf=await weapon76(m,w,d,why); if (w.bomb) bfp += wf; else fp += wf; ln += zap70(m,w,why); if (w.warp) warpL += output(m,w.lance, hv); if (w.whip) whipL += output(m,w.lance, hv); if (w.pulsar) pulsL += halve(w.lance, m.escort ? 0 : hv); }
    if (bfp) { const kb = `${col}|4b`, gb = groups.get(kb) ?? { col, armor: 4, fp: 0, esc: 0, hv: 0, bomb: true }; gb.fp += output(m,bfp, hv); groups.set(kb, gb); why.add((m.looted?"Killkannon":"Bombardment cannon")+": hit & crit 4+"); }
    const key = `${col}|${armor}`, g = groups.get(key) ?? { col, armor, fp: 0, esc: 0, hv: 0 };
    if (m.escort) { g.esc += fp; g.hv = hv; escLances += ln; escHv = hv; } else { g.fp += fixed48+output(m,fp, hv); const n=output(m,ln,hv);lances+=n;if(t.holo)for(let i=0;i<n;i++)fieldRanges.push(distCm(m,t));const prow=ws.filter(w=>['dorsal','prow'].includes(mountOf(w))).reduce((a,w)=>a+(w.lance||0),0);for(let i=0;i<n;i++)testL.push(i<output(m,prow,hv)?m:null); }
    groups.set(key, g);
  }
  lances += halve(escLances, escHv);
  let nb = 0; const parts = [];
  for (const g of groups.values()) { g.f = g.fp + halve(g.esc, g.hv); g.n = gunDice(g.f, g.col); nb += g.n; if (g.f) parts.push(`${g.bomb ? "bombardment " : ""}FP${g.f} ${COLS[g.col]} col: ${g.n} dice vs ${g.armor}+`); }
  await braceChance(t, s.unit, nb + lances);if(t.rh&&t.braced)for(const g of groups.values())g.armor=4;
  const rolls = [], lock = crew.some((m) => m.order === "lock");
  for (const g of groups.values()) for (let i = 0; i < g.n; i++) { let v = d6(); if (lock && v < g.armor) v = d6(); rolls.push({ v, hit: v >= g.armor, bomb:!!g.bomb, lance: false }); }
  // Eldar holofields: a 5+ save over 30cm, 6+ at 15-30cm, per lance hit (not through warp cannons or particle whips);
  // pulsar lances (the last pulsL of the lances) attack again on each hit, up to three attacks
  if(G.tracking63&&shadowNeed(t)&&rolls.some(r=>r.hit)&&shots.some(x=>x.w.fp&&!x.w.closing))mark5(t,crew[0]);
  const hd = Math.min(...crew.map((m) => distCm(m, t))); let holoN = 0;
  const bioFar = crew.some((m) => m.faction === "tyranids") && hd > 15;   // Tyranid bio-plasma (their only warp lances): past 15cm only 6s hit
  for (let i = 0; i < lances; i++) {let retried=false;for (let k = 0; k < (i >= lances - Math.min(pulsL, lances) ? 3 : 1); k++) {
    let v = d6(); if (lock && v < (testL[i]?.flaw===6||bioFar&&i<warpL?6:zz?5:4) && !retried){v=d6();retried=true;} const warp = (testL[i]?.boon===6&&v===6)||i < warpL || (i < warpL + whipL && v === 6);
    const rangeH=fieldRanges[i]??hd, hs=shadowNeed(t)||(t.holo&&!t.shieldsGone&&!t.dead?(rangeH>30?5:rangeH>=15?6:0):0);
    let hit = v >= (testL[i]?.flaw===6?6:zz?5:4); if (warp && bioFar && v < 6) hit = false; if (hit && hs && (!warp || crew.some(m=>m.faction==="tyranids")) && d6() >= hs) { hit = false; holoN++;if(shadowNeed(t))addBlast(t,crew[0]); }
    rolls.push({ v, hit, lance: true, warp }); if (v < 4) break; }}
  if (pulsL) why.add("pulsars: each hit strikes again"); if (holoN) why.add(`holofields saved ${holoN} lance hit${holoN > 1 ? "s" : ""}`);
  if (whipL) why.add("particle whip: 6s through the shields");
  if (warpL) why.add(bioFar ? "bio-plasma: through the shields, 6s only past 15cm" : crew.some((m) => m.faction === "tyranids") ? "bio-plasma: through the shields" : "warp cannons: straight through the shields");
  if (lock) why.add("locked on: misses re-rolled");
  G.dice = rolls; play("dice", .7);
  // the volley flies: shells from each broadside, lances as beams
  if (nb) { play(batteryVoice(crew,"gun",shots), .9, .9 + Math.random() * .15); for (let i = 0; i < Math.min(nb, 30); i++) { const m = crew[i % crew.length], f = fwd(m.yaw), r = right(m.yaw), side = bearing(m, t.x, t.z) > 0 ? 1 : -1; shell(m.x + r[0] * .14 * side + f[0] * (Math.random() - .5) * .4, m.z + r[1] * .14 * side + f[1] * (Math.random() - .5) * .4, t, i * .05,m); } }
  if (lances) { play(batteryVoice(crew,"lance",shots), .9); const lc = crew.filter((m) => shots.some((q) => q.m === m && q.w.lance)); for (let i = 0; i < lances; i++) beam(lc[i % lc.length] ?? lead, t, i * .12); }
  await sleep(.75);
  const hits = rolls.filter((d) => d.hit).length, wh = rolls.filter((d) => d.hit && d.warp).length; let bombs=rolls.filter(d=>d.hit&&d.bomb).length,left = hits - wh-bombs, wl = wh; const out = [];
  for (const q of pool) {
    if(q.phase137)continue;if (left + wl + bombs <= 0) break;
    const was = crippled(q), stop = pool.length > 1 && !q.dead, res = { absorbed: 0, saved: 0, dmg: 0, names: [], used: 0 };
    for (const [n, sh, kind] of [[wl,false,0],[left,!q.dead,1],[bombs,!q.dead,2]]) {
      if (n <= 0 || (stop && (q.hp<=0||q.hp <= (G.mode?res.dmg:0)))) continue;
      let evade=0;if(!(kind===0&&whipL)&&q.jink===G.turn&&!q.braced)for(let j=0;j<n;j++)if(d6()===6)evade++;
      const r = await receive76(q, n-evade, { shields: sh, bypass:kind===0&&whipL>0, from: lead, stop,critOn:kind===2?4:6 });r.used+=evade;r.saved+=evade; if(kind===2)bombs-=r.used;else if(kind===1) left -= r.used; else wl -= r.used;
      res.absorbed += r.absorbed; res.saved += r.saved; res.dmg += r.dmg; res.names.push(...r.names); res.used += r.used;
    }
    out.push({ q, res, was });
  }
  let dmgT = 0, absT = 0, savT = 0; const crits = [];
  for (const { q, res } of out) {
    dmgT += res.dmg; absT += res.absorbed; savT += res.saved; crits.push(...res.names);
    if (res.absorbed) shieldFlash(q);
    if (res.dmg) burst(q.x, q.z, [.8, .2, 55], .35, 8);
    float(q, res.dmg ? `-${res.dmg}${res.names.length ? " · " + res.names.join(", ") : ""}` : res.absorbed ? "SHIELDS HOLD" : res.saved ? q.rh&&!q.braced?"REACTIVE HULL":"SAVED" : "MISS", res.dmg ? "#ffd23f" : res.absorbed || res.saved ? "#9fd8ff" : "#c9b9cf");
  }
  if (!out.length) float(t, "MISS", "#c9b9cf");
  if (absT) play("shield", .8); if (dmgT) play("hit", 1);
  const who = crew.length > 1 ? `${s.unit.name} (${crew.length} ships)` : lead.name, tgt = out.length > 1 ? `${t.unit.name}` : `${t.name}${t.dead ? "'s hulk" : ""}`;
  say(`${who} → ${tgt}: ${hits} hit${hits === 1 ? "" : "s"}, ${absT} on shields${savT ? `, ${savT} saved` : ""}, ${dmgT} damage`,
    `${parts.join(" + ")}${parts.length && lances ? " · " : ""}${lances ? `${lances} lance${lances > 1 ? "s" : ""} at ${zz?5:4}+` : ""} · ${[...why].join(", ")}${out.length > 1 ? ` · hits nearest first: ${out.map(({ q, res }) => `${q.name} ${res.dmg}`).join(", ")}` : ""}${crits.length ? " · CRITICAL: " + crits.join(", ") : ""}`);
  if (crits.length) { play("hit", .8, .7); await sleep(.5); }
  for (const { q, res, was } of out) { await afterDamage(q, s, res, was,0); if (G.phase === "over") break; }
  if(split)for(const [q,parts48] of split){if(G.phase==='over')break;if(alive(q))await fire(s,q,parts48)}
  G.busy = false;
  return true;
}

// ---- torpedoes (core s.15, 16, 28): launched at the end of shooting, a straight run of 30cm in every ordnance
// phase, both players'. A salvo that touches a base (friend or foe, hulks too) meets its turrets (4+ takes one torpedo
// off), then rolls a D6 per torpedo against armour: each hit is 1 damage through the shields, and spends a torpedo.
// Ships of one squadron in contiguous base contact may combine their torpedoes into one salvo, measured from the ship
// furthest from the aim point; its first run must end inside every launcher's prow arc, and it passes over them
// (and over any friend in base contact with them: firing through allies).
const touches = (sv, s) => !s.phase137&&!(sv.kind==="seeking"&&s.team===sv.team) && !(sv.kind==="boarding"&&(s.team===sv.team||s.dead)) && !!sv.low===!!s.low && onTable(s) && Math.hypot(sv.x - s.x, sv.z - s.z) < s.base + TR && sv.hitTurn.get(s) !== G.turn &&
  !(sv.fresh && (sv.immune.has(s) || (sv.arcs61||[{x:sv.lx,z:sv.lz,yaw:sv.lyaw}]).some(m=>m.wide120?arcOf(bearing(m,s.x,s.z))==="rear":arcOf(bearing(m,s.x,s.z))!=="front")));
const rareRound=s=>["seeking","melta","vortex"].includes(s.torpBuy);
const loadChoices=s=>s.faction==='tyranids'?['boarding']:s.shadow5?[null,'leech','boarding']:[s.faction==='tau'?'missile':null,...(s.torpBuy?[s.torpBuy]:[]),...(s.boardTorp?['boarding']:[])];
const ammo=s=>s.low&&!s.ground&&s.torpBuy==='barrage'?'barrage':loadChoices(s)[s.loadPick??(s.torpBuy?1:0)]||null;
const bank96=(s,arc)=>s.weapons.find(w=>w.torp&&w.loaded&&w.arc===arc&&!disabled(s,w));
const torpReady = (s) => { const w = s.weapons.find((q) => q.torp && q.loaded && !disabled(s,q) && !(s.low && !s.ground&&ammo(s)!=='barrage')); return w && alive(s) && !disabled(s,w) && !grounded(s) ? w : null; };
const groupKey22=()=>G.aaUnit?'aa:'+G.turn:turnKey();
const assigned22=s=>s.groupTurn22===groupKey22()?s.group22:null;
function bind22(grp){if(grp.length<2)return;const id=assigned22(grp[0])||{};for(const m of grp){m.groupTurn22=groupKey22();m.group22=id}}
function torpGroup(s, combine = G.combine) {
 if(Array.isArray(combine)&&combine[0]!==s)combine=true;
 if(!torpReady(s))return [];
 if(!combine||s.faction==='orks')return [s];
 const pool=mates(s).filter(m=>torpReady(m)&&m.faction!=='orks'&&!!m.low===!!s.low&&assigned22(m)===assigned22(s)&&ammo(m)===ammo(s)&&(!Array.isArray(combine)||combine.includes(m))),grp=[s];
 for(let i=0;i<grp.length;i++)for(const m of pool)if(!grp.includes(m)&&touching(m,grp[i]))grp.push(m);
 return grp;
}
function select22(s){const all=torpGroup(s,true);G.plan=null;G.fork=null;G.plot=null;
 if(all.length<3){G.combine=!G.combine;return}
 const sets=[all,[s]];for(let mask=1;mask<2**(all.length-1)-1;mask++){
 const g=all.filter((m,i)=>!i||(mask&(1<<(i-1))));if(torpGroup(s,g).length===g.length)sets.push(g)}
 const old=torpGroup(s);const n=sets.findIndex(g=>g.length===old.length&&old.every(m=>g.includes(m)));const pick=sets[(n+1)%sets.length];G.combine=pick===all?true:pick.length===1?false:pick;
}
const torpLabel95=grp=>(grp.some(m=>torpReady(m)?.random63)?'MAX ':'')+'S'+torpStr(grp);
const torpStr = (grp) => grp.reduce((a, m) => a + halve(impaired(m,torpReady(m).torp), (m.braced ? 1 : 0)+Number(m.weak66!=null&&m.weak66===G.turn)), 0);
function torpAim(s, p, combine = G.combine) {
  const grp = torpGroup(s, combine); if (!grp.length) return null;
  if(s.cls==='levi96'){const yaw=Math.atan2(s.x-p[0],s.z-p[1]),dir=fwd(yaw),arc=arcOf(bearing(s,p[0],p[1])),bank=bank96(s,arc);return {grp,o:s,dir,yaw,L:3,end:{x:s.x+3*dir[0],z:s.z+3*dir[1]},bank,why:bank?'':'No loaded tubes on this facing'}}
  if(grp.length===1&&torpReady(s)?.wide120){const yaw=Math.atan2(s.x-p[0],s.z-p[1]),dir=fwd(yaw);return {grp,o:s,dir,yaw,L:3,end:{x:s.x+3*dir[0],z:s.z+3*dir[1]},why:arcOf(bearing(s,p[0],p[1]))==='rear'?'Outside L/F/R arc':''}}
  const o = grp.reduce((a, b) => Math.hypot(b.x - p[0], b.z - p[1]) > Math.hypot(a.x - p[0], a.z - p[1]) ? b : a);
  const f = fwd(o.yaw), r = right(o.yaw), dx = p[0] - o.x, dz = p[1] - o.z, all = grp.every((m) => torpReady(m)?.allround);
  const a0 = Math.atan2(dx * r[0] + dz * r[1], dx * f[0] + dz * f[1]), a = all ? a0 : clamp(a0, -Math.PI / 4, Math.PI / 4);   // an all-round launcher aims anywhere
  const dir = [f[0] * Math.cos(a) + r[0] * Math.sin(a), f[1] * Math.cos(a) + r[1] * Math.sin(a)], L = (s.faction==="tau"||ammo(s)==="sb"?40:s.faction==="tyranids"?20:30) * CM;
  const end = { x: o.x + dir[0] * L, z: o.z + dir[1] * L };
  if(G.turn<=1&&G.ships.some(masked8)){
 const contacts=G.ships.filter(q=>q.team!==s.team&&alive(q)&&!!q.low===!!s.low).map(q=>{const x=q.x-o.x,z=q.z-o.z;return {q,d:x*dir[0]+z*dir[1],off:Math.abs(x*dir[1]-z*dir[0])}}).filter(c=>c.d>0&&c.off<=c.q.base+.05).sort((a,b)=>a.d-b.d);
 if(contacts.some(c=>masked8(c.q))&&(masked8(contacts[0].q)||distCm(o,contacts[0].q)>30))return {grp,o,dir,end,L,why:'Mimic engine · choose another line'};
 }
 const bad = all ? null : grp.find((m) => !torpReady(m)?.allround && arcOf(bearing(m, end.x, end.z)) !== "front");
  return { grp, o, dir, yaw: Math.atan2(-dir[0], -dir[1]), end, L, why: bad ? `the run must end in ${bad.name}'s prow arc too` : "" };
}
// XR 17: reserve both headings before spending any ammunition.
async function directLaunch(s,p){
  const a=torpAim(s,p);if(!a||a.why||a.grp.length!==1||torpReady(s).random63||torpStr(a.grp)<7)return launch(s,p);
  const n=torpStr(a.grp), pending=G.fork;
  if(pending?.s===s&&pending.turn===G.turn&&pending.n===n){
    const b=pending.a;
    const overlap=G.ships.some(q=>onTable(q)&&q.team!==s.team&&[a,b].every(r=>segDist(s.x,s.z,r.end.x,r.end.z,q.x,q.z)<q.base+TR));
    if(overlap||Math.cos(a.yaw-b.yaw)>.999999){float(s,'CHOOSE A DIFFERENT LANE','#ff9966');return;}
    G.fork=null;return launch(s,p,false,pending);
  }
  let first=3;
  while(true){
    const v=await ask({title:'Split S'+n+' salvo?',body:'Two different lanes and targets.\nFirst S'+first+' · second S'+(n-first),yes:'SPLIT',no:'ONE SALVO',alt:'CHANGE'});
    if(!v)return launch(s,p);
    if(v===true)break;
    first=first===n-3?3:first+1;
  }
  G.fork={s,a,n,turn:G.turn,first};say('S'+first+' plotted · aim S'+(n-first),'Tap a different lane to launch both');
}
function launch(s, p, combine = G.combine, fork=null) {
  const A=torpAim(s,p,combine);if(!A)return false;
  if(A.why){float(A.o,A.why,'#ff8a7a');return false;}
  if(G.aaUnit)G.aaCommitted=true;
  if(A.bank){const i=s.weapons.indexOf(A.bank);s.weapons.unshift(...s.weapons.splice(i,1));s.arc96=A.bank.arc}
  const grp=A.grp,total=grp.reduce((sum,m)=>sum+salvo63(m),0);bind22(grp);G.combine=true;
  for(const m of grp){m.reveal8=true;const wt=torpReady(m);wt.loaded=false;spend74(m,wt);}
  const kind = isAI(s.team)&&!ammo(s)&&grp.every(m=>m.boardTorp)&&Math.random()<.35?"boarding":grp.every(m=>ammo(m)===ammo(s)) ? ammo(s) : null;
  if(kind)for(const m of grp)if(rareRound(m)&&kind===m.torpBuy){m.torpBuy=null;m.loadPick=0;}
  // Separate mounts leave from one stem. They can intersect later but do not
  // count their own just-created launch point as a collision with a sibling.
  const dual=s.faction==='tyranids'&&s.weapons.filter(w=>w.torp).length>1;
  const twin=dual&&G.salvos.find(v=>v.fresh&&v.from===A.o&&v.dual63===s);
  const pair=fork||dual?(twin?.pair63||{}):null;
  if(fork){emitSalvo(s,fork.a,fork.first,kind);const first=G.salvos.at(-1);first.pair63=pair;launchHazard63(first)}
  emitSalvo(s,A,total-(fork?.first||0),kind);const sv=G.salvos.at(-1);sv.pair63=pair;if(dual)sv.dual63=s;G.lastLaunch63=launchHazard63(sv)?null:sv;return true;
}
function emitSalvo(s,{grp,o,dir,yaw},str,kind){
  const immune = new Set(grp);
  for(const m of (grp.length>1?immune:grp))for(const q of G.ships)if(q.team===s.team&&!!q.low===!!o.low&&onTable(q)&&touching(m,q))immune.add(q);
  const sv = { kind, low: !!o.low, team: s.team, from: o, str, x:o.x,z:o.z,arcs61:s.cls==='pk102'?[{x:s.x,z:s.z,yaw:s.yaw,wide120:true}]:s.cls==='levi96'?[{x:s.x,z:s.z,yaw:s.yaw+(s.arc96==='left'?Math.PI/2:s.arc96==='right'?-Math.PI/2:0)}]:grp.filter(m=>!m.weapons.some(w=>w.torp&&w.allround)).map(m=>({x:m.x,z:m.z,yaw:m.yaw})), yaw, fresh: true, lx: o.x, lz: o.z, lyaw: o.yaw, immune, hitTurn: new Map(), parts: [] };
  for (const m of grp) sv.hitTurn.set(m, G.turn);
  sv.tag = spawn({ label: true, text: "", at: [1, sv.x, .35, sv.z], style: "font: 800 12px Georgia, serif; color: #ffb35a; text-shadow: 0 1px 3px #000, 0 0 6px #000; pointer-events: none;" });
  for (let i = 0; i < str; i++) sv.parts.push(spawn({ glowball: 4, label: true, at: [1, sv.x, SHIP_Y - .06, sv.z], size: [.05, .05, .09], color: [.82, .19, 55], rotation: [0, yaw, 0] }));
  G.salvos.push(sv); G.aim = false;
  play(batteryVoice(grp,"torp",grp.flatMap(m=>m.weapons.map(w=>({w})))), .9); for (const m of grp) burst(m.x + fwd(m.yaw)[0] * (m.base + .02), m.z + fwd(m.yaw)[1] * (m.base + .02), [.8, .18, 50], .18, 5);
  say(`${grp.length>1?s.unit.name:o.name} launches ${kind==='missile'?'Tau missiles':(kind||'standard')+' torpedoes'} · S${str}`,`${grp.length>1?'Combined · ':''}${kind==='missile'?'20–40':s.faction==='tyranids'?20:kind==='sb'?40:30}cm per phase`);
  return true;
}
// ---- the nova cannon (core s.14): the template wholly 30..150cm off in the prow arc, touching no friend, with no planet,
// asteroid field or hulk on the way. The scatter die (two HIT faces in six), else it scatters 1D6 / 2D6 / 3D6 cm by range.
// Every base under the template takes a hit, a base on the hole D6; ordnance under it is gone; nothing hit leaves a blast
// marker. Only Lock On and Reload Ordnance let it fire; a crippled ship can't fire it (core s.35).
const novaReady = (s) => { const w = s.weapons.find((q) => q.nova && !q.fired); return w && alive(s) && !grounded(s) && !s.crit.prow && !crippled(s) && !s.braced && (!s.order || s.order === "lock" || s.order === "reload") ? w : null; };
function novaAim(s, p) {
  const f = fwd(s.yaw), r = right(s.yaw), dx = p[0] - s.x, dz = p[1] - s.z;
  const a = clamp(Math.atan2(dx * r[0] + dz * r[1], dx * f[0] + dz * f[1]), -Math.PI / 4, Math.PI / 4);
  const L = clamp(Math.hypot(dx, dz), 30 * CM + NOVA_R, 150 * CM - NOVA_R);
  const dir = [f[0] * Math.cos(a) + r[0] * Math.sin(a), f[1] * Math.cos(a) + r[1] * Math.sin(a)], x = s.x + dir[0] * L, z = s.z + dir[1] * L;
  let why = "";
  if (G.ships.some((q) => q.team === s.team && alive(q) && Math.hypot(q.x - x, q.z - z) < q.base + NOVA_R)) why = "the template can't touch your own ships";
  else if(G.ships.some(q=>q.team!==s.team&&masked8(q)&&Math.hypot(q.x-x,q.z-z)<q.base+NOVA_R))why="Mimic engine · hidden target";else if (blocked(s, { x, z })) why = "no line of sight: planet, asteroids or a hulk";
  return { x, z, L, dir, why };
}
function novaPick50(s){
 if(!novaReady(s)||s.low)return null;
 let best=null,score=-Infinity;
 for(const t of G.ships){
  if(!alive(t)||t.team===s.team||t.low||masked8(t)||doomed50(t))continue;
  const aim=novaAim(s,[t.x,t.z]);if(aim.why||Math.hypot(t.x-aim.x,t.z-aim.z)>t.base+NOVA_HOLE)continue;
  let n=dockBonus49(s,t)+Math.min(t.hp,4)-shieldsNow(t)-aim.L*.4;
  for(const q of G.ships)if(q!==t&&alive(q)&&!q.low&&Math.hypot(q.x-aim.x,q.z-aim.z)<q.base+.95)n+=q.team===s.team?-4:1;
  if(n>score){score=n;best=[t.x,t.z]}
 }
 return best;
}
async function novaFire(s, p,auto50=false) { if(G.aaUnit)G.aaCommitted=true;
  const w = novaReady(s); if (!w || G.busy&&!auto50) return;const wasBusy50=G.busy;
  const aim = novaAim(s, p); if (aim.why) { float(s, aim.why, "#ff8a7a"); return; }
  G.busy = true; G.aim = false; w.fired = true;
  const rangeCm = Math.round(aim.L / CM), k = (rangeCm <= 45 ? 1 : rangeCm <= 60 ? 2 : 3);
  say(`${s.name} fires its nova cannon: ${rangeCm}cm`, "the scatter die decides where it lands");
  for (const q of G.ships) { const d = Math.hypot(q.x - aim.x, q.z - aim.z); if (alive(q) && d < q.base + NOVA_R + k * 6 * CM) await braceChance(q, s, d < q.base + NOVA_R ? 3 : 1, `${s.name}'s nova cannon may land on ${q.name}`); }
  const f = fwd(s.yaw), mx = s.x + f[0] * .48, mz = s.z + f[1] * .48;
  play(voiceOf([s],"nova"), 1); burst(mx, mz, [.9, .1, 220], .25, 8); fx.push({ until: clock + .3, step: (kk) => { cam.shake = (1 - kk) * .03; } });
  const sc = d6(), onTarget = sc >= 5; let x = aim.x, z = aim.z; const rs = [];
  if (!onTarget) { for (let i = 0; i < (sc>=5?1:k); i++) rs.push(d6()); const n = rs.reduce((a, b) => a + b, 0), a = Math.random() * 6.28; x += Math.cos(a) * n * CM; z += Math.sin(a) * n * CM; }
  const fly = .55;
  glow("glowball", mx, SHIP_Y, mz, [.07, .07, .07], [.95, .08, 215], 9, fly, (kk, g) => { g.t.at.x = mx + (x - mx) * kk; g.t.at.z = mz + (z - mz) * kk; g.t.at.y = SHIP_Y + Math.sin(kk * 3.14) * .1;
    if (Math.random() < .8) glow("glowball", g.t.at.x, g.t.at.y, g.t.at.z, [.04, .04, .04], [.8, .14, 225], 4, .5, (q, h) => { const z2 = .04 * (1 - q) + .001; h.t.size.x = h.t.size.y = h.t.size.z = z2; }); });
  await sleep(fly);
  G.dice = onTarget ? [{ v: sc, hit: true }] : rs.map((v) => ({ v, hit: false })); play("dice", .6);
  play("implode", 1); burst(x, z, [.92, .12, 230], .7, 22);
  glow("glowball", x, SHIP_Y, z, [.01, .01, .01], [.95, .1, 230], 10, 1.1, (kk, g) => { const q = (kk < .35 ? kk / .35 : Math.max(0, 1 - (kk - .35) / .5)) * NOVA_R * 2.6 + .001; g.t.size.x = g.t.size.y = g.t.size.z = q; g.t.glowball = 10 * (1 - kk * .5); });
  glow("glowball", x, .06, z, [.01, .01, .01], [.8, .14, 250], 4, 1.2, (kk, g) => { const q = 2.6 * Math.sqrt(kk) + .001; g.t.size.x = g.t.size.z = q; g.t.size.y = .015; g.t.glowball = 4 * (1 - kk); });
  fx.push({ until: clock + .8, step: (kk) => { cam.shake = (1 - kk) * .09; } });
  for (const sv of [...G.salvos]) if (Math.hypot(sv.x - x, sv.z - z) < NOVA_R + TR) dropSalvo(sv, "VAPORISED");
  await sleep(.45);
  const struck = [];
  for (const q of G.ships) if (!q.phase137&&onTable(q)) { const d = Math.hypot(q.x - x, q.z - z); if (d < q.base + NOVA_HOLE) struck.push({ q, n: d6(), hole: true }); else if (d < q.base + NOVA_R) struck.push({ q, n: 1, hole: false }); }
  const where = onTarget ? "HIT on the scatter die: dead where it was aimed" : `scattered ${rs.reduce((a, b) => a + b, 0)}cm (${k}D6: ${rs.join(" ")})`;
  if (!struck.length) { G.blasts.push(blastAt(x, z)); say("The nova shell implodes on empty space", `${where} · a blast marker where it fell`); float({ x, z }, "NOVA: NOTHING UNDER IT", "#9fd8ff"); await sleep(.6); }
  for (const { q, n, hole } of struck) {
    if (!onTable(q)) continue;
    const through=filterField63(q,n,s),was = crippled(q), res = await receive76(q, through, { shields: !q.dead, from: { x, z } });
    if (res.absorbed) { play("shield", .8); shieldFlash(q); } if (res.dmg) { play("hit", 1); burst(q.x, q.z, [.85, .15, 220], .45, 10); }
    float(q, res.dmg ? `NOVA -${res.dmg}${res.names.length ? " · " + res.names.join(", ") : ""}` : res.absorbed ? "SHIELDS HOLD" : res.saved ? "BRACED" : through<n?"SHADOWFIELD":"NO DAMAGE", res.dmg ? "#bfe6ff" : "#9fd8ff");
    say(`Nova cannon ${hole ? "dead centre on" : "catches"} ${q.name}${q.dead ? "'s hulk" : ""}: ${n} hit${n === 1 ? "" : "s"}, ${res.dmg} damage`,
      `${where}${through<n?` · ${n-through} shadowfield saves`:""} · ${hole ? `the hole: D6 = ${n} hits` : "under the template: 1 hit"} · ${res.absorbed} on shields${res.saved ? ` · ${res.saved} braced off` : ""}${res.names.length ? " · CRITICAL: " + res.names.join(", ") : ""}`);
    if (hole && q.team !== s.team && res.dmg >= 3) { try { page.moment(`Nova cannon dead centre on the ${q.name}`, 6, 3); } catch (e) {} }
    await sleep(.8);
    await afterDamage(q, s, res, was);
    if (G.phase === "over") break;
  }
  G.busy = wasBusy50;
}
// XR §16, marker contact at the same time, not trails of earlier motion.
// The two halves of one split have to clear their common stem first.
function clash63(sv){
 if(G.salvos.length<2)return false;
 for(const other of G.salvos){
  if(other===sv||!other.str||!!other.low!==!!sv.low)continue;
  const overlap=Math.hypot(other.x-sv.x,other.z-sv.z)<=2*TR;
  if(sv.pair63&&sv.pair63===other.pair63){if(!overlap)sv.pair63=other.pair63=null;continue}
  if(!overlap)continue;
  say('Salvos collide · both detonate',(sv.team===other.team?'Friendly crossing':'Opposing fire')+' · S'+sv.str+' / S'+other.str);
  dropSalvo(other);dropSalvo(sv,'COLLISION');return true;
 }
 return false;
}
function launchHazard63(sv){
 if(!sv.low&&terr().some(t=>isRocks(t)&&inT(t,sv.x,sv.z,TR))){say('Launch inside asteroid field','Torpedoes detonate immediately');dropSalvo(sv,'DETONATED');return true}
 return clash63(sv);
}
const passes63=(sv,w)=>sv.team===w.team&&(sv.kind==='boarding'||sv.kind==='seeking');
function dropSalvo(sv, why) {
  sv.str = 0; for (const q of sv.parts) destroy(q); sv.parts = []; if (sv.tag) { destroy(sv.tag); sv.tag = null; }
  const i = G.salvos.indexOf(sv); if (i >= 0) G.salvos.splice(i, 1);
  if (why) { burst(sv.x, sv.z, [.85, .2, 55], .3, 8); play("torphit", .6, 1.2); float(sv, why, "#ffb35a"); }
}
function trimParts(sv) { while (sv.parts.length > sv.str) destroy(sv.parts.pop()); }
// XR 20, 27–29: tracking belongs to each contributing ship, not the attack.
const trackingKey=()=>G.pending&&G.aaUnit?`shared:${G.turn}:${G.flakPhase}:${G.activationPhase}`:`${G.turn}:${G.actor}:${G.flakPhase||0}:${G.phase}`;
function battery(t,type){
  const key=trackingKey(),ready=q=>q.faction==='orks'||q.faction==='tyranids'||q.trackPhase!==key||q.trackType===type;
  const tv=t.dead||cystLoss(t)?0:cystPower62(t,t.turrets);
  const allies=t.dead||!ready(t)?[]:G.ships.filter(q=>q!==t && !q.phase137 && q.team===t.team && !!q.low===!!t.low && alive(q)&&!crippled(q)&&q.turrets&&!cystLoss(q)&&ready(q)&&touching(q,t));
  if(!t.dead&&ready(t))for(const q of G.ships)if(alive(q)&&q.team===t.team&&!!q.low===!!t.low&&ready(q)&&hasUp(q,'aegis')&&distCm(q,t)<=15)allies.push(q);
  return {key,tv,allies,blocked:!ready(t)};
}
async function defend(t,o,type,label){
  const {key,tv,allies,blocked}=battery(t,type);
  if(blocked||t.dead||!tv&&!allies.length)return flak(t,o,type);
  const otherCraft=type!=='craft',same=q=>q.team!==t.team&&!!q.low===!!t.low;
  const waves=G.waves.filter(w=>same(w)&&strikes(w)&&!w.cap);
  const danger=waves.filter(w=>Math.hypot(w.x-t.x,w.z-t.z)<=waveSpeed(w)+WR+t.base);
  const newLock=q=>q.faction!=='orks'&&q.trackPhase!==key;
  const risk=[t,...allies].some(newLock);
  let fire=true,help=allies;
  if(t.faction==='orks'){fire=true;}else if(!isAI(t.team)&& (risk||allies.length)){
    const count=otherCraft?waves.length:G.salvos.filter(same).length+(G.mines||[]).filter(same).length;
    const r=await ask({title:`${t.name} · ${label}`,body:`${tv} turrets${allies.length?' + '+Math.min(3,allies.length)+' massed':''} · hits on ${turNeed(t,o)}+\n${risk?'Fire locks non-Ork participants':'No new tracking lock'}\n${count} enemy ${otherCraft?'strike waves':'salvos / mines'} on this table`,yes:allies.length?'MASS & FIRE':'FIRE',no:'HOLD',alt:tv&&allies.length?'OWN ONLY':undefined});
    fire=!!r;if(r==='alt')help=[];
  }else if(isAI(t.team)&&risk&&otherCraft&&o.str===1&&danger.some(w=>w.sq.filter(k=>k!=='F').length>=2)){
    // Keep uncommitted guns for a nearby strike rather than a lone torpedo.
    fire=!newLock(t)||!tv; help=allies.filter(q=>!newLock(q));
  }
  if(!fire){float(t,'HOLD FIRE','#9fd8ff');return {tv,tur:0,kills:0,massed:0,dice:[],text:'turrets held'};}
  return flak(t,o,type,help);
}
function flak(t,o,type,help,roll=d6){
  const {key,tv,allies,blocked}=battery(t,type);
  const sources=t.dead||blocked?[]:[...Array(tv||0).fill(t),...(help??allies).slice(0,3)];
  const lost44=t.faction==='tyranids'?G.blasts.filter(b=>Math.hypot(b.x-t.x,b.z-t.z)<=t.base+BM+.02).length:0;
  const dice=sources.map((q,i)=>{q.reveal8=true;q.trackPhase=key;q.trackType=type;let v=roll();const need=q===t&&i<lost44?6:turNeed(q,o),retry=v<need&&(q.boon===3||tracked(q)),first=v;if(retry)v=roll();return {first,retry,v,need,hit:v>=need,lance:true}});
  const massed=Math.max(0,sources.length-tv);
  if(massed) float(t,`MASSED TURRETS +${massed}`,'#9fd8ff');
  const text=blocked?`turrets tracking ${t.trackType}`:`turrets ${dice.map(d=>(d.retry?d.first+'→':'')+d.v+(d.hit?'✓':'')).join(' ')||'none'}${massed?' (+'+massed+' massed)':''}`;
  return {tv,massed,dice,text,tur:dice.length,kills:dice.filter(d=>d.hit).length};
}
function bombing(sq,tv,roll=d6,limit=Infinity,eldar=false,pilots=false,mem=0){
  let f=sq.filter(k=>k==='F').length,attacks=0;const steps=[];
  for(const [idx,k] of sq.entries()) if(k==='B'||k==='O'){
    if(k==='B'&&f>0&&limit>0){f--;limit--;const hits=(eldar||(Array.isArray(pilots)?pilots[idx]:pilots)?4:3)-mem;attacks+=hits;steps.push('suppressed: '+hits);continue;}
    const draw79=()=>k==='O'?Math.ceil(roll()/2)+1:roll();let v=draw79();if((eldar||(Array.isArray(pilots)?pilots[idx]:pilots))&&v-tv<Math.max(6-tv,0)*Math.max(7-tv,0)/12)v=draw79();const n=Math.max(0,Math.max(k==='O'?1:0,v-tv)-mem);
    attacks+=n;steps.push(`${v}−${tv}${mem?'−1':''}→${n}`);
  }
  return {attacks,steps};
}
async function torpAttack(sv, t) {if(t.phase137)return;
  sv.hitTurn.set(t, G.turn);
  const cap = G.waves.find((w) => w.cap === t && hasF(w));
  if (cap && !(sv.fresh && sv.team===t.team && (sv.immune?.has(t)||sv.from && touching(sv.from,t)))) { fightersVsTorps(cap, sv); float(t, "CAP INTERCEPTS", "#9fd8ff"); return; }
  const was0 = G.busy; G.busy = true;
  if(sv.kind!=="boarding")await braceChance(t, sv, sv.str);
  const pd=await defend(t,sv,'torps/mines',`S${sv.str} torpedoes`),tur=pd.tur,shot=Math.min(sv.str,pd.kills); sv.str -= shot; trimParts(sv);
  if (tur) { play(voiceOf([t],"turret"), .8); for (let i = 0; i < 6; i++) glow("glowball", t.x + (Math.random() - .5) * .3, SHIP_Y, t.z + (Math.random() - .5) * .3, [.02, .02, .02], [.9, .1, 80], 6, .25 + i * .05, () => {}); await sleep(.5); }
  if (sv.str <= 0) { G.dice=pd.dice; say(`${t.name}'s turrets shoot down every torpedo`,pd.text); dropSalvo(sv, "TURRETS!"); G.busy = was0; return; }
  const front = arcOf(bearing(t, sv.x, sv.z)) === "front", armor = Math.min(6,facingArmour(t,arcOf(bearing(t,sv.x,sv.z)))+Number(hasUp(t,'mucous62'))), rolls = [];
  for (let i = 0; i < sv.str; i++) { const first=d6(),retry=first<armor&&(sv.from?.faction==='eldar'||sv.from?.shadow5&&(!sv.kind||sv.kind==='standard')),v=retry?d6():first; rolls.push({ first,retry,v, hit: v >= armor&&!evades5(t,sv), lance: false }); }
  G.dice = rolls; play("dice", .7);
  const hits = rolls.filter((d) => d.hit).length, was = crippled(t);
  if (sv.kind === "boarding") {if(hits)await braceChance(t,sv,hits,"Boarding raids");
    const raids = []; let dmg = 0;
    for (let i = 0; i < hits && !t.dead; i++) { if(sv.from?.shadow5){const x=await raid7(sv.from,t);raids.push(x.line);dmg+=x.dmg;continue}const v = await skull75(t,await raidV(sv.from?.torp34?{...sv.from,company34:true}:sv.from, t));
      if (v>=(t.escort?4:2)&&raidSaved(t)) raids.push(`${v}: braced off`); else if (t.escort) { if (v >= 4) { threat48(t,sv.from||sv);hullLoss(t,1,true); dmg++; raids.push(`${v}: 1 damage`); } else raids.push(`${v}: repelled`); }
      else if (v <= 1) raids.push(`${v}: repelled`); else { const c = raidCrit48(t, v,sv.from||sv); if (c.extra) { hullLoss(t,c.extra,true); dmg += c.extra; } raids.push(`${v}: ${c.name}`); } }
    float(t, hits ? `BOARDING PARTIES ×${hits}` : "BOARDING TORPEDOES MISS", hits ? "#ff8ad8" : "#c9b9cf"); if (hits) play("torphit", .8, 1.3);
    say(`Boarding torpedoes strike ${t.name}: ${hits} raid${hits === 1 ? "" : "s"}`, `${pd.text} shot down ${shot} · ${sv.str} vs ${armor}+ · a hit-and-run raid per hit${raids.length ? ": " + raids.join(", ") : ""}`);
    sv.str -= hits; trimParts(sv); await sleep(.6); if (dmg) await afterDamage(t, sv.from ?? sv, { dmg }, was,6); if (sv.str <= 0) dropSalvo(sv); G.busy = was0; return;
  }
  if(hits&&sv.team===0&&t.team===0&&!t.dead&&t!==sv.from&&!t.fixed&&!G.auto&&!globalThis.bfgBench&&sv.kind!=='missile')medal('woops');
  const res = await receive76(t, hits, { shields: sv.kind==='barrage', from: sv, critOn:sv.kind==="vortex"?1:6 });
  if(sv.kind==='leech'){
    const n=res.names.length;
    float(t,n?`LEECH · THRUSTERS ×${n}`:res.saved?'SAVED':t.dead?'HULK':'LEECH MISS',n?'#ff8ad8':'#c9b9cf');
    say(`Leech torpedoes · ${t.name} · ${n} thruster criticals`,`${pd.text} · ${shot} down · ${hits} hits vs ${armor}+ · ${res.saved} saved · no damage${n?' · −10 cm until all repaired':''}`);
    sv.str-=hits;trimParts(sv);await sleep(.6);if(!sv.str)dropSalvo(sv);G.busy=was0;return;
  }
  if (res.dmg) { play("torphit", 1); burst(t.x, t.z, [.85, .2, 45], .5, 12); fx.push({ until: clock + .35, step: (k) => { cam.shake = (1 - k) * .05; } }); }
  float(t, sv.kind==="melta"&&res.names.length?`MELTA · ${res.names.length} FIRE`:res.dmg ? `TORPEDOES -${res.dmg}${res.names.length ? " · " + res.names.join(", ") : ""}` : res.saved ? "BRACED" : "TORPEDOES MISS", res.dmg ? "#ffb35a" : "#c9b9cf");
  say(`Torpedoes strike ${t.name}${t.dead ? "'s hulk" : ""}: ${hits} hit${hits === 1 ? "" : "s"}, ${res.dmg} damage${res.saved ? `, ${res.saved} braced off` : ""}`,
    `${pd.text} shot down ${shot} · ${sv.str} torpedoes vs ${armor}+${front ? " prow" : ""} · ${sv.kind==='barrage'?res.absorbed+' on shields':"shields don't stop them"}${res.names.length ? " · CRITICAL: " + res.names.join(", ") : ""}`);
  sv.str -= hits; trimParts(sv);
  await sleep(.6);
  await afterDamage(t, sv, res, was,1);
  if (sv.str <= 0) dropSalvo(sv);
  G.busy = was0;
}
function bombard63(sv){
 if(sv.from?.daemon66||sv.kind!=='barrage'||G.scen!=='assault'||sv.team!==ATK()||!sv.str)return;
 const ap=sv.str>=7?2:1;G.ap=(G.ap||0)+ap;apBox();
 float(sv,'BARRAGE +'+ap+' AP','#ffd071');say('Barrage bombs strike the planet','S'+sv.str+' · +'+ap+' · '+apText());
}
async function moveSalvo(sv, dist) {
  const f = fwd(sv.yaw); let done = 0, t0 = clock, blastTested = false; const T = 1.1;
  while (done < dist && sv.str > 0) {
    await sleep(0);
    const goal = Math.min(dist, (clock - t0) / T * dist);
    while (done < goal && sv.str > 0) {
      const ax=sv.x,az=sv.z,d = Math.min(.02, goal - done); done += d; sv.x += f[0] * d; sv.z += f[1] * d;
      if(G.scen==='daemon131'&&G.mines?.some(m=>m.kind==='daemon'&&m.team!==sv.team&&Math.hypot(sv.x-m.x,sv.z-m.z)<TR+.1)){dropSalvo(sv,'DAEMON MINE');return}
      if ((sv.trailStep=(sv.trailStep||0)+1)%4===0) glow("glowball", sv.x - f[0] * .06, SHIP_Y - .06, sv.z - f[1] * .06, [.025, .025, .025], [.7, .15, 40], 2.5, .6, (k, q) => { const z = .025 * (1 - k) + .001; q.t.size.x = q.t.size.y = q.t.size.z = z; });
      if(clash63(sv))return;
      if(sv.low&&sv.x>LO.x1&&Math.abs(sv.z)<=HD&&sv.kind==='barrage'){bombard63(sv);dropSalvo(sv);return;}
      if (sv.low ? (sv.x < LO.x0 || sv.x > LO.x1 || Math.abs(sv.z) > HD) : (Math.abs(sv.x) > HW || Math.abs(sv.z) > HD)) { dropSalvo(sv); say(sv.low ? "A torpedo salvo leaves the low orbit table" : "A torpedo salvo runs off the table", sv.low ? "ordnance launched in low orbit can't leave it" : ""); return; }
      const hitT = terr().find((T) => blocksLOS(T) && inT(T, sv.x, sv.z, 0) && !(sv.fresh && inT(T, sv.lx, sv.lz, 0)));
      if (hitT) { if(!G.exe76&&hitT===G.apl)bombard63(sv);const nm = isPlanet(hitT) ? `the ${hitT.kind}` : hitT.kind === "rift" ? "the warp rift" : "the asteroid field"; say(`Torpedoes strike ${nm} and detonate`, "planets, moons, asteroids and rifts stop torpedoes"); dropSalvo(sv, "DETONATED"); return; }
      // a gas cloud is a blast marker to ordnance: a 6 and the salvo goes off
      for (const T of terr()) if (isCloud(T) && !sv.clouds?.has(T) && inT(T, sv.x, sv.z, 0)) {
        (sv.clouds ??= new Set()).add(T); const v = d6(); G.dice = [{ v, hit: v === 6 }];
        if (v >= (sv.kind==="seeking"?5:6)) { say("Torpedoes go off in the gas cloud", "rolled a 6"); dropSalvo(sv, "DETONATED"); return; }
      }
      if (!blastTested && G.blasts.some((b) => segDist(ax,az,sv.x,sv.z,b.x,b.z)<=BM+TR*.6+1e-7)) {
        blastTested = true; const v = d6();
        if (v >= (sv.kind==="seeking"?5:6)) { say("Torpedoes run through a blast marker and go off early", `rolled a ${v}`); dropSalvo(sv, "DETONATED"); return; }
      }
      for (const w of [...G.waves]) if (sv.str > 0 && !w.cap && !passes63(sv,w) && leadF(w) && !!w.low===!!sv.low && segDist(ax,az,sv.x,sv.z,w.x,w.z)<=WR+TR*.6+1e-7) { fightersVsTorps(w, sv); if (sv.str <= 0) return; }
      for (const s of G.ships) if (sv.str > 0 && touches(sv, s) && !(sv.kind==="seeking"&&s.team===sv.team) && !(sv.kind === "boarding" && (s.team === sv.team || s.dead))) { const a = clock; await torpAttack(sv, s); t0 += clock - a; }
    }
  }
}
// XR 17 + owner's approach ruling: keep an attainable target. Sample one
// bend ahead, never a free swivel. Lengths in cm, coordinates on the mat.
function runs61(v){
 const lengths=[];
 for(let n=20;n<=40;n++){
  if(v.fresh&&v.arcs61?.some(m=>!m.wide120&&arcOf(bearing(m,v.x-Math.sin(v.yaw)*n*CM,v.z-Math.cos(v.yaw)*n*CM))!=='front'))continue;
  lengths.push(n);
 }
 return lengths;
}
function approach61(v,ships,owner,limit,lengths){
 const here=q=>!!q.low===!!v.low, torp=v.kind!=='boarding', free=v.kind==='seeking';
 const friends=torp&&!free?ships.filter(q=>q.team===owner):[];
 const lineRisk=(a,b,launch)=>friends.some(q=>!(launch&&v.immune?.has(q))&&segDist(a.x,a.z,b.x,b.z,q.x,q.z)<q.base+TR);
 let best=null;
 for(const t of ships){
  if(t.team===owner||v.hitTurn?.get(t)===G.turn||!here(t))continue;
  const dx=v.x-t.x,dz=v.z-t.z,angle=Math.atan2(dx,dz),distance=Math.hypot(dx,dz);
  const yaw=wrap(v.yaw+clamp(wrap(angle-v.yaw),-limit,limit)),[x,z]=fwd(yaw);
  const delta=Math.abs(wrap(angle-yaw));if(delta>Math.PI/4+.001)continue;
  for(const n of lengths){
   const end={x:v.x+n*CM*x,z:v.z+n*CM*z,low:v.low};
   const direct=segDist(v.x,v.z,end.x,end.z,t.x,t.z)<t.base+TR-.005;
   if(!direct){
    if(v.limited||Math.abs(end.z)>HD||!v.low&&Math.abs(end.x)>HW)continue;
    if(Math.hypot(end.x-t.x,end.z-t.z)>lengths.at(-1)*CM+t.base+TR||Math.abs(wrap(Math.atan2(end.x-t.x,end.z-t.z)-yaw))>Math.PI/4)continue;
   }
   const via=direct?t:end;
   if(blocked(v,via)||!direct&&blocked(end,t))continue;
   const risk=lineRisk(v,direct?end:via,v.fresh)||!direct&&lineRisk(end,t,false);
   const armor=facingArmour(t,arcOf(bearing(t,direct?v.x:end.x,direct?v.z:end.z)));
   const score=(t===v.goal61?1000:0)+(direct?20:0)+(7-armor)*Math.min(10,v.str||1)/(1+(t.turrets||0)*.22)+(t.escort?0:2)-distance-Number(risk)*80-Math.abs(n-(direct?distance*10:distance*5))*.01;
   if(!best||score>best.score)best={t,score,yaw,run:n};
  }
 }
 return best;
}
function pickLaunch61(m,targets){
 let best,score=-Infinity;
 const reach=m.faction==='tau'?40:m.faction==='tyranids'?20:30;
 for(const q of targets){
  const distance=distCm(m,q);if(distance>2*reach+q.base*10+1)continue;
  const hazard=m.faction!=='tyranids'&&G.ships.some(o=>o!==m&&o.team===m.team&&alive(o)&&!!o.low===!!m.low&&!touching(o,m)&&segDist(m.x,m.z,q.x,q.z,o.x,o.z)<o.base+TR);
  const worth=dockBonus49(m,q)+(distance<=reach+q.base*10?12:0)-distance*.17+(q.escort?0:4)-(q.turrets||0)*.6-(q.exo?3:0)-(hazard?40:0);
  if(worth>score){score=worth;best=q}
 }
 return best;
}
function ageMissiles(roll=d6){
  for(const v of [...G.salvos])if(v.kind==='missile'&&!v.fresh&&!v.limited){
    const rolls=Array.from({length:v.str},()=>roll());v.str-=rolls.filter(x=>x===1).length;trimParts(v);
    if(v.str<rolls.length)say(`Missile drives · S${rolls.length} → S${v.str}`,`1s fail · ${rolls.join(' ')}`);
    if(!v.str)dropSalvo(v,'DRIVES LOST');
  }
}
async function steerSalvo(sv){
  sv.run=(sv.from?.faction==='tyranids'?20:sv.kind==='sb'?40:30)+(sv.fresh&&hasUp(sv.from,'rail')?10:0);
  if(!['boarding','guided','seeking','missile'].includes(sv.kind)||sv.fresh&&sv.kind==='seeking')return;
  let owner=sv.team;
  const ships=G.ships.filter(q=>alive(q)&&!q.dead&&onTable(q)&&!!q.low===!!sv.low);
  if(sv.kind==='guided'){
    const test=async q=>q&&alive(q)&&(await test111(q,'Guidance',2,()=>checkLd111(q))).ok;
    if(!await test(sv.from)){
      const jam=ships.filter(q=>q.team!==owner).sort((a,b)=>ldNow(b)-ldNow(a))[0];
      if(!await test(jam)){say('No guidance','Both tests failed');return;}
      owner=jam.team;say('False instructions',jam.name+' takes control');
    }
  }
  const dist=q=>Math.hypot(q.x-sv.x,q.z-sv.z);
  const target=ships.filter(q=>q.team!==owner).sort((a,b)=>dist(a)-dist(b)||b.maxHp-a.maxHp)[0];
  const manual=sv.kind!=='seeking'&&!isAI(owner);
  const missile=sv.kind==='missile', limit=missile&&(sv.fresh||sv.limited)?0:Math.PI/4;
  const lengths=missile?runs61(sv):[sv.run];
  const plan=approach61(sv,ships,owner,limit,lengths);
  if(plan){sv.goal61=plan.t;if(!manual){sv.run=plan.run;sv.yaw=plan.yaw;return}}
  else sv.goal61=null;
  if(sv.kind==='missile'){
    sv.run=40;
    if(manual){const a=await navWait(sv,'run',plan?.t||target,limit,plan?.run||40);if(a){sv.yaw=a.yaw;sv.run=a.run;}return;}
    else if(target&&dist(target)>4.3)sv.run=lengths.find(n=>n>=Math.round(dist(target)/CM)-15)||40;
    if(sv.fresh||sv.limited)return;
  }
  if(!target)return;
  let turn=clamp(wrap(Math.atan2(sv.x-target.x,sv.z-target.z)-sv.yaw),-Math.PI/4,Math.PI/4);
  if(manual){const a=await navWait(sv,'run',plan?.t||target,Math.PI/4,sv.run);if(a)sv.yaw=a.yaw;return;}
  sv.yaw=wrap(sv.yaw+turn);
}
// XR 21 + repo RULINGS: immediate contacts include friendly bases. No launch immunity.
async function releaseTB(w){
  const count=w.sq.filter(k=>k==='T').length,tau=w.from?.faction==='tau';if(!count||G.flakPhase<w.readyPhase)return;
  const d=q=>Math.hypot(q.x-w.x,q.z-w.z);
  const options=G.ships.filter(q=>alive(q)&&q.team!==w.team&&!!q.low===!!w.low&&d(q)<=(tau?4:3)+q.base+TR).sort((a,b)=>b.pts-a.pts);
  if(!options.length&&isAI(w.team))return;
  let t=options[0];
  if(!isAI(w.team)){
    if(G.apl)setTbl(w.low?'low':'main');
    for(;;){
      const r=await ask({title:w.from.name+(tau?' · Tiger Sharks':'')+' · S'+2*count,body:(t?'Release at '+t.name+'? '+Math.round(10*d(t))+'cm.':'No target in range.')+'\nFuel lasts this phase only.',yes:t?'RELEASE':'FREE AIM',no:'HOLD',alt:t?'FREE AIM':null});
      if(!r)return;if(r===true&&t)break;
      float(w,'AIM FROM HERE','#ffd071');
      const point=await new Promise(res=>G.tbAim={w,res});G.tbAim=null;
      if(!point)return;
      t=point;
    }
  }
  const yaw=d(t)>.001?Math.atan2(w.x-t.x,w.z-t.z):w.from.yaw;
  emitSalvo(w.from,{grp:[w.from],o:{...w.from,x:w.x,z:w.z,base:-.02,low:w.low},dir:fwd(yaw),yaw},count*2,tau?'missile':null);
  const sv=G.salvos.at(-1);Object.assign(sv,{from:w.from,fresh:false,limited:true,hitTurn:new Map(),immune:new Set()});
  for(let i=w.sq.length-1;i>=0;i--)if(w.sq[i]==='T'){w.sq.splice(i,1);w.saved?.splice(i,1);const piece=w.parts.splice(i,1)[0];if(piece)destroy(piece);}
  trimWave(w);if(launchHazard63(sv))return;
  for(const f of [...G.waves])if(!f.cap&&leadF(f)&&Math.hypot(f.x-sv.x,f.z-sv.z)<WR+TR*.6){fightersVsTorps(f,sv);return;}
  for(const q of G.ships)if(sv.str&&touches(sv,q))await torpAttack(sv,q);
}
async function ordnancePhase() { G.flakPhase=(G.flakPhase||0)+1; await minefields(G.actor); if (G.phase === "over") return; for(const w of [...G.waves])await releaseTB(w); await ordnancePhase0();G.ghosts=[];for(const v of [...G.salvos])if(v.limited)dropSalvo(v,"FUEL SPENT"); if (G.phase !== "over" && charging().length) await mdsSweep(); }
async function ordnancePhase0() {
  ageMissiles();
  for (const w of G.waves) if (w.cap && (!alive(w.cap) || !!w.cap.low!==!!w.low)) { w.cap = null; w.goal = null; }
  if (!G.mines?.length && !G.salvos.length && !G.waves.some((w) => !w.cap||w.release||strikes(w))) return;
  say("Ordnance phase", "salvos run, attack craft fly; the side whose turn it is moves first"); await sleep(.3);
  // the side whose turn it is moves all its ordnance first (core s.15)
  for (const side of [G.actor, 1 - G.actor]) {
    await huntMines(side);
    for(const w of [...G.waves])if(w.team===side&&w.cap&&strikes(w)&&w.sq.length){const t=G.ships.find(q=>alive(q)&&q.team!==side&&!!q.low===!!w.low&&touching(q,w.cap));if(t)await attackRun(w,t);}
    for (const sv of G.salvos.filter((q) => q.team === side)) { if (sv.str > 0 && G.salvos.includes(sv)) { play("engine", .35, 1.6); await steerSalvo(sv); await moveSalvo(sv, sv.run * CM);
      if (sv.kind === "sb" && sv.str > 0 && G.salvos.includes(sv)) { const v = d6(); if (v === 6) { G.blasts.push(blastAt(sv.x, sv.z)); say("Short burn torpedoes run out of fuel", "rolled a 6: a blast marker where they were"); dropSalvo(sv, "BURNT OUT"); } } } sv.fresh = false; if (G.phase === "over" || over()) return; }
    for(const w of [...G.waves])if(w.team===side&&w.orders?.length)splitFlights(w);
    for (const w of G.waves.filter((q) => q.team === side)) { if (w.sq.length && G.waves.includes(w)) { await moveWave(w); } if (G.phase === "over" || over()) return; }
  }
}

// ---- attack craft (bfgxr core s.18-30). A launch bay puts one squadron (a 20mm marker) out a turn; a ship's whole
// launch goes out as one wave, fighters in front. Waves fly up to their speed in every ordnance phase (both players'),
// to a goal: an enemy ship (attack run), a friendly ship (fighters go on its combat air patrol) or a point. Fighters
// intercept enemy craft and torpedoes (both markers removed); bombers make D6 - turrets attacks each at the lowest
// armour, through shields (with a fighter left in the wave, a bomber makes exactly 3); assault boats each make a
// hit-and-run raid (a D6 on the critical table; escorts: 1 damage on 4+). Turrets (+1 per friend in contact, max +3)
// shoot first: 4+ removes the lead squadron. Blast markers and gas clouds: a 6 and the wave is gone; asteroids too.
const CRAFT = { T:{name:"torpedo bomber",speed:20}, O:{name:"fighta-bommer",speed:25}, F: { name: "fighter", speed: 30 }, B: { name: "bomber", speed: 20 }, A: { name: "assault boat", speed: 30 }, G: { name: "gun-cutter", speed: 20 } };   // gun-cutters (04_inquisition): fighter and assault boat both, 4+ resilient
const WR = .1;   // an attack craft marker's reach, meters (a 20mm marker)
// a gun-cutter bay launches nothing else
const PRESETS=(n,s)=>{if(s?.looted)return hasUp(s,"karrier72")?[Array(n).fill("A")]:[n,n,n,Math.ceil(n/2),0,Math.floor(n/2)].map(m=>Array(m).fill("O").concat(Array(n-m).fill("A")));const a=baseMix(n,s);if((s?.cls==="emperor"||s?.cls==="oberon")&&!hasUp(s,"ab85"))a.splice(3);if(hasUp(s,'karrier72'))return [Array(n).fill('A')];if(!s?.looted&&(hasUp(s,"tb85")||hasUp(s,"gorTB73")||hasUp(s,"tbay")||hasUp(s,"orkTB73")||hasUp(s,"terrorTB73")||s?.cls==="burn5")&&!s.weapons.some(w=>w.cutters))a.push(Array(n).fill("T"));return a};
const tiger=s=>hasUp(s,'sharks62')||hasUp(s,'tigerHero')||hasUp(s,'tiger6')||hasUp(s,'tiger1');
const baseMix = (n, s) => {if(s?.faction==='support')return [Math.floor(n/2),0,n].map(m=>Array(m).fill('F').concat(Array(n-m).fill('B')));if(s?.cls==='emissary')return [Array(n).fill('F')];if(['dragon4','wraith4'].includes(s?.cls))return [Math.floor(n/2),0,n].map(m=>Array(m).fill('F').concat(Array(n-m).fill('B')));if(s?.impaler5)return [Array(n).fill('A')]; if(tiger(s))return [Array(n).fill('T'),Array(n).fill('T'),Array(n).fill('F')];if(s?.faction==='tau')return [Math.floor(n/2),0,n].map(m=>Array(m).fill('F').concat(Array(n-m).fill('B')));
  if(s?.faction==='tyranids'||hasUp(s,'karrier72'))return [Array(n).fill('A')];
  if(s?.faction==="orks") return [n,n,n,Math.ceil(n/2),0,Math.floor(n/2)].map(m=>Array(m).fill("O").concat(Array(n-m).fill("A"))); if (s?.weapons?.some((w) => w.cutters)) return Array(6).fill(0).map(() => Array(n).fill("G")); const h = Math.floor(n / 2); return [["F", "B", h], ["B", null, n], ["F", null, n], ["F", "A", h], ["A", null, n], ["B", "A", h]].map(([a, b, k]) => [...Array(b ? k : n).fill(a), ...(b ? Array(n - k).fill(b) : [])]); };
const craftName = (sq) => ["F", "B", "A", "G", "O", "T"].map((k) => { const n = sq.filter((q) => q === k).length; return n ? `${n} ${CRAFT[k].name}${n > 1 ? "s" : ""}` : ""; }).filter(Boolean).join(" + ");
const craftShort = (sq) => ["F", "B", "A", "G", "O", "T"].map((k) => { const n = sq.filter((q) => q === k).length; return n ? `${k}${n}` : ""; }).filter(Boolean).join(" ");
// a crippled ship, or one braced for impact, launches half its bays, rounded up, both together a quarter (repo TASK_LIST 11)
const bayN = (s) => { const w = baysReady(s); return w ? halve(impaired(s,strength45(s,w)), (s.braced ? 1 : 0)+Number(s.weak66!=null&&s.weak66===G.turn)) : 0; };
const baysReady = (s) => { const w = s.weapons.find((q) => q.bays && q.loaded && !disabled(s,q)); return w && alive(s) && !grounded(s) ? w : null; };
const origin18=(w,i)=>w.parts?.[i]?.carrier18||w.from;
const waveSpeed=w=>Math.min(...w.sq.map((k,i)=>flySpeed(k,origin18(w,i))))*CM;
const hasF=w=>w.sq.some((k,i)=>intercepts(k,origin18(w,i)));
const fIdx=(sq,s)=>sq.findIndex(k=>intercepts(k,s));
const leadF=w=>w.sq.length&&intercepts(w.sq[0],origin18(w,0));
function intercept(w,i,roll=d6,foe){
 let need=4,result=0;const removed=interceptLoss(w,i,trackingKey(),target=>{need=target;result=roll();return result},foe);
 if(result)float(w,need+'+ SAVE · '+result+(removed?' LOST':' STOP'),removed?'#ff8a7a':'#9fd8ff');
 if(removed&&w.parts?.length)destroy(w.parts.splice(i,1)[0]);
 return removed;
}
const strikes = (w) => w.sq.some((k,i) => k!=="T"&&(k!=="F"||hawk(origin18(w,i))));
function flightLimit(team){
 let total=0;for(const q of G.ships)if(q.team===team&&alive(q))for(const w of q.weapons)if(w.bays&&!disabled(q,w))total+=impaired(q,strength45(q,w))*(q.faction==='tyranids'?2:1);
 return total;
}
function prepareCraft(s,sq,roll=d3){const w=baysReady(s);if(!w)return [];
 if(s.cls==='levi96')return sq.slice(0,Math.min(bayN(s),Math.max(0,halve(d6()+d6()+4-(16-w.bays),Number(!!s.braced)+Number(s.weak66!=null&&s.weak66===G.turn)))));
 if(!w.randomBay)return sq.slice(0,bayN(s));
 if(hasUp(s,'moon73')&&s.moon73!==G.turn){const raw=roll;roll=()=>{const v=raw();if(v>1)return v;s.moon73=G.turn;return Math.max(v,raw())}}
 const base=s.cls==='gorbag'?(s.crit.dorsal?0:roll()+1)+(s.crit.port?0:2)+(s.crit.starboard?0:2):roll()+1;
 const n=Math.min(sq.length,bayN(s),halve(impaired(s,base+Number(hasUp(s,'karrier72'))),Number(!!s.braced)+Number(s.weak66!=null&&s.weak66===G.turn)));
 const mix=PRESETS(bayN(s),s).findIndex(x=>x.join('')===sq.join(''));
 return PRESETS(n,s)[mix]||sq.slice(0,n);
}
const fleetFlights=s=>G.waves.filter(w=>w.team===s.team&&w.from?.faction!=='support');
const roomFor=s=>flightLimit(s.team)-fleetFlights(s).reduce((n,w)=>n+w.sq.length,0);
function recallFlight(w,n){for(const killed of w.parts.splice(0,n))destroy(killed);w.sq.splice(0,n);w.saved?.splice(0,n);trimWave(w);if(G.wsel===w&&!w.sq.length)G.wsel=null;}
async function launchOrder(s,sq,goal){
 if(!baysReady(s)||G.prompt)return;
 const plan=[];let free=roomFor(s),choices=fleetFlights(s);
 while(free<sq.length&&choices.length){let i=0;for(;;){const w=choices[i],n=Math.min(w.sq.length,sq.length-free);
 const v=await ask({title:'Flight limit · '+flightLimit(s.team),body:'Recall '+n+' from '+w.from.name+' · '+craftShort(w.sq)+(w.cap?' on patrol':'')+'?\nReserve up to '+sq.length+' slots for this launch.',yes:'RECALL',no:'CANCEL',alt:choices.length>1?'NEXT':null});
 if(v==='alt'){i=(i+1)%choices.length;continue}if(!v){G.aim=false;return}plan.push(w);free+=n;choices.splice(i,1);break;}}
 if(free>=sq.length)await combined18(s,sq,goal,plan);
}
// Size against the actual joined wave, after bay rolls and flight limits.
function strike69(w,t){
 if(!w||!t||t.team===w.team||!w.sq.some(k=>k==='B'||k==='O'))return;
 const tv=battery(t,'craft').tv, hard=thinArmour(t)>=6;
 if(!hard&&tv<3)return;
 const n=w.sq.length,raid=hard||n<=tv||w.sq.includes('O');
 const allowed=new Map();
 for(let i=0;i<n;i++){
   const s=origin18(w,i);
   if(!allowed.has(s))allowed.set(s,baseMix(2,s).flat());
   const k=raid?'A':i<Math.max(tv,Math.floor(n/2))?'F':'B';
   if(!allowed.get(s).includes(k)||!['F','B','O'].includes(w.sq[i]))continue;
   w.sq[i]=k;
   w.parts[i].color=k==='F'?[.85,.12,200]:k==='B'?(w.team?[.7,.22,330]:[.82,.17,70]):[.75,.2,20];
 }
}
async function combined18(s,sq,goal,plan=[]){
 const group=[s],waves=[],pool=mates(s).filter(q=>q!==s&&assigned22(q)===assigned22(s)&&q.team===s.team&&q.faction===s.faction&&!!q.low===!!s.low&&alive(q)&&baysReady(q));
 const aim=goal.ship||goal;
 const first=launchCraft(s,sq,goal,plan);if(!first)return null;waves.push(first);
 while(pool.length){const i=pool.findIndex(q=>group.some(m=>touching(q,m)));if(i<0)break;
 const q=pool.splice(i,1)[0];if(!baysReady(q))continue;const n=Math.min(roomFor(q),bayN(q));if(!(n>0))continue;
 const options=PRESETS(n,q).filter((m,i,a)=>a.findIndex(v=>v.join('')===m.join(''))===i);if(!options.length)continue;
 let mix=options.find(x=>x[0]===sq[0])||options[0];
 if(!isAI(s.team)){
 let j=options.indexOf(mix);while(true){const v=await ask({title:'Combine · '+q.name,body:craftShort(mix)+' · add to '+s.name+"’s wave?",yes:'JOIN',no:'SEPARATE',alt:options.length>1?'CHANGE MIX':undefined});if(v==='alt'){j=(j+1)%options.length;mix=options[j];continue}if(!v)mix=null;break}}
 if(!mix)continue;const next=launchCraft(q,mix,goal);if(next){group.push(q);waves.push(next)}
 }
 if(waves.length===1)return first;bind22(group);
 const far=waves.reduce((a,b)=>distCm(a.from,aim)>=distCm(b.from,aim)?a:b);
 const rows=waves.flatMap(w=>w.sq.map((k,i)=>({k,part:w.parts[i],src:w.from}))).sort((a,b)=>flightRank(a.k,a.src)-flightRank(b.k,b.src));
 for(const r of rows)r.part.carrier18=r.src;
 for(const w of waves.slice(1)){w.parts=[];dropWave(w)}
 Object.assign(first,{x:far.x,z:far.z,sq:rows.map(r=>r.k),parts:rows.map(r=>r.part),from:rows[0].src});
 if(goal.ship?.team===s.team&&hasF(first))first.goal={ship:goal.ship,cap:true};
 if(!isAI(s.team))say('Combined wave · '+craftShort(first.sq),group.length+' carriers · measured from '+far.from.name);return first;
}
function launchCraft(s, sq, goal, plan=[]) {
  const bw = baysReady(s); if (!bw || !sq.length) return null;
  if(s.faction!=='support'){
    sq=prepareCraft(s,sq);if(!sq.length)return null;
    for(const w of plan){const n=sq.length-roomFor(s);if(n<=0)break;recallFlight(w,Math.min(n,w.sq.length));}
    sq=sq.slice(0,Math.max(0,roomFor(s)));if(!sq.length)return null;
  }
  if(G.aaUnit)G.aaCommitted=true;
  s.reveal8=true;bw.loaded = false;if(s.mine5&&s.faction==='tyranids')s.mineEmpty46=true;
  sq = [...sq].sort((a,b)=>flightRank(a,s)-flightRank(b,s));
  const gx = goal.ship ? goal.ship.x : goal.x, gz = goal.ship ? goal.ship.z : goal.z, a = Math.atan2(gz - s.z, gx - s.x);
  const w = { team: s.team, low: !!s.low, from: s, sq, x: s.x + Math.cos(a) * (s.base + WR), z: s.z + Math.sin(a) * (s.base + WR), goal, cap: null, parts: [], born: G.turn,readyPhase:(G.flakPhase||0)+2 };
  if (goal.ship && goal.ship.team === s.team && hasF(w)) w.goal = { ship: goal.ship, cap: true };
  w.tag = spawn({ label: true, text: "", at: [1, w.x, .32, w.z], style: `font: 800 11px Georgia, serif; color: ${s.team ? "#e9b8f2" : "#ffd9a0"}; text-shadow: 0 1px 3px #000, 0 0 6px #000; pointer-events: none; white-space: nowrap;` });
  for (let i = 0; i < sq.length; i++) w.parts.push(spawn({ glowball: 3, label: true, at: [1, w.x, SHIP_Y + .02, w.z], size: [.05, .02, .07], color: sq[i] === "F" ? [.85, .12, 200] : sq[i] === "B" ? (s.team ? [.7, .22, 330] : [.82, .17, 70]) : [.75, .2, 20], rotation: [0, 0, 0] }));
  G.waves.push(w); G.aim = false;
  play("engine", .6, 1.7); burst(w.x, w.z, s.team ? [.66, .25, 330] : [.8, .15, 70], .2, 6);
  if(!isAI(s.team)||s.faction==='support')say(`${s.name} launches ${craftName(sq)}`, w.goal.cap ? `combat air patrol for ${w.goal.ship.name}` : w.goal.ship ? `inbound on ${w.goal.ship.name}: they fly in the ordnance phase` : "they fly to their mark in the ordnance phase");
  return w;
}
async function redirectWing(w,t,p){
  const dest=t?{ship:t}:{x:p[0],z:p[1]};
  if(!w.cap&&w.sq.length>1){

    const options=[];
    for(const role of new Set(w.sq))for(let n=1;n<=w.sq.filter(k=>k===role).length&&n<w.sq.length;n++)options.push([role,n]);
    for(let i=0;;i=(i+1)%options.length){
      const [role,n]=options[i];
      const v=await ask({title:'Redirect '+craftShort(w.sq)+'?',body:'Detach '+n+' '+CRAFT[role].name+(n>1?'s':'')+' to new heading.\nRest keep their course.',yes:'DETACH',no:'ALL',alt:options.length>1?'CHANGE':null});
      if(v==='alt')continue;
      if(v){
        w.orders??=[];w.orders.push({role,n,dest});
        float(w,'SPLIT AT MOVEMENT','#ffd9a0');return;
      }
      w.orders=[];break;
    }
  }
  if(w.cap&&t===w.cap){w.release=false;w.goal=null;float(w,'KEEP PATROL','#9fd8ff');return;}
  if(w.cap){if(G.phase==='move'&&!G.ships.some(q=>q.team===w.team&&q.moved&&!q.fixed&&!q.lockWith&&alive(q))){w.cap=null;w.release=false;}else w.release=true;}
  w.goal={...dest,cap:t?.team===w.team&&hasF(w)};
  float(w,w.release?w.fastRide?'FAST ESCORT · RELEASE QUEUED':'LEAVE AFTER ENEMY MOVES':'NEW HEADING','#ffd9a0');
}
function splitFlights(w){
  for(const o of w.orders||[]){
    const child={...w,rid:null,sq:[],parts:[],saved:[],orders:[],goal:o.dest};
    for(let i=w.sq.length-1;i>=0&&child.sq.length<o.n;i--)if(w.sq[i]===o.role){
      child.sq.unshift(...w.sq.splice(i,1));child.parts.unshift(...w.parts.splice(i,1));child.saved.unshift(w.saved?.splice(i,1)[0]||false);
    }
    if(!child.sq.length)continue;
    child.from=origin18(child,0);child.goal.cap=child.goal.ship?.team===w.team&&hasF(child);
    child.tag=spawn({label:true,text:'',at:[1,w.x,.32,w.z],style:'font:bold 11px Georgia;color:#ffd9a0;text-shadow:0 1px 3px black;pointer-events:none;white-space:nowrap'});
    G.waves.push(child);
  }
  w.orders=[];trimWave(w);
}
function joinPatrol(w,t){
  const sq=w.sq.splice(0), parts=w.parts.splice(0), saves=w.saved||[];w.saved=[];let idx=0;w.goal=null;
  for(const k of sq){const piece=parts.shift(),saved=saves[idx++]||false;if(!intercepts(k,piece?.carrier18||w.from)){w.saved.push(saved);w.sq.push(k);w.parts.push(piece);continue;}
    const tag=spawn({label:true,text:k+' CAP',at:[1,t.x,.32,t.z],style:'font:bold 11px Georgia;color:#9fd8ff;text-shadow:0 1px 3px black;pointer-events:none;white-space:nowrap'});
    G.waves.push({...w,from:piece?.carrier18||w.from,rid:null,fastRide:false,release:false,tag,sq:[k],parts:[piece],cap:t,saved:[saved],orders:[]});
  }
  trimWave(w);
}
function dropWave(w, why, color = "#ffb35a") {
  for (const q of w.parts) destroy(q); w.parts = []; if (w.tag) { destroy(w.tag); w.tag = null; }
  const i = G.waves.indexOf(w); if (i >= 0) G.waves.splice(i, 1);
  w.sq = []; if (why) { burst(w.x, w.z, [.8, .15, 55], .2, 5); float(w, why, color); }
}
function trimWave(w) { while (w.parts.length > w.sq.length) destroy(w.parts.pop()); if (!w.sq.length) dropWave(w); else w.from=origin18(w,0); }
// fighters against other ordnance, lead marker first, one at a time (core s.19, 25)
function dogfight(a,b,roll=d6){
  // Eldar and Raptor fighters save once per hostile wave. Preserve the marker order of the bombers behind them.
  function round44(w,foe){
    const elf=mms(w.sq[0],origin18(w,0));
    if(intercept(w,0,roll,foe)||!elf)return;
    let j=1;while(j<w.sq.length&&flightRank(w.sq[j],origin18(w,j))===0)j++;
    while(w.saved.length<w.sq.length)w.saved.push(false);
    if(j>1)for(const list of [w.sq,w.saved,w.parts])if(list?.length)list.splice(j-1,0,list.shift());
  }
  let n=0;
  while(a.sq.length&&b.sq.length&&(leadF(a)||leadF(b))){
    round44(a,b);round44(b,a);n++;
  }
  if (n) { play(voiceOf([a,b],"turret"), .7, 1.3); burst((a.x + b.x) / 2, (a.z + b.z) / 2, [.85, .12, 200], .25, 8); say(`Dogfight: ${n} squadron${n > 1 ? "s" : ""}  intercepted`, `Remaining: ${a.sq.length} vs ${b.sq.length}`); }
  trimWave(a); trimWave(b); return n;
}
function fightersVsTorps(w, sv) {
  if (!leadF(w) || sv.str <= 0) return false;
  intercept(w,0); trimWave(w);
  say(`Fighters intercept a torpedo salvo (S${sv.str})`, "salvo removed"); play(voiceOf([w],"turret"), .7, 1.2);
  dropSalvo(sv, "INTERCEPTED"); return true;
}
// an attack run on a ship (core s.20, 22, 27, 28, 31)
async function attackRun(w, t) {
  if (!w.sq.length || !onTable(t)) return;
  const was0 = G.busy; G.busy = true;
  // combat air patrol meets it first
  for (const c of [...G.waves]) if (c.cap === t && c.team === t.team && hasF(c) && w.sq.length) { dogfight(c, w); await sleep(.4); }
  if (!w.sq.length) { G.busy = was0; return; }
  if (!strikes(w)) { G.busy = was0; return; }
  w.from=origin18(w,0);
  const pd=await defend(t,w,'craft',craftShort(w.sq)),tur=pd.tur,shot=w.sq.splice(0,pd.kills);w.saved?.splice(0,shot.length);
  for(const k of shot){const piece=w.parts.shift();if(piece)destroy(piece);}
  if (tur) { play(voiceOf([t],"turret"), .8); for (let i = 0; i < 6; i++) glow("glowball", t.x + (Math.random() - .5) * .3, SHIP_Y, t.z + (Math.random() - .5) * .3, [.02, .02, .02], [.9, .1, 80], 6, .25 + i * .05, () => {}); await sleep(.5); }
  if(w.sq.length)w.from=origin18(w,0);
  // §24: choose one role for all surviving Thunderhawks, after turret losses.
  if(w.sq.some((k,i)=>k!=='T'&&hawk(origin18(w,i)))){
    const raid=isAI(w.team)?(pd.tv>=3||thinArmour(t)>=6):await ask({title:'Thunderhawks · '+t.name,body:`${craftShort(w.sq)} survived · ${pd.tv} turrets\nChoose one attack for all Thunderhawks.`,yes:'RAID',no:'BOMB'});
    w.sq=w.sq.map((k,i)=>k!=='T'&&hawk(origin18(w,i))?(raid?'A':'B'):k);
  }
  const nB=w.sq.some(k=>k==='B'||k==='O');
  if(w.sq.some(k=>k!=="F"))await braceChance(t,w,w.sq.reduce((n,k)=>n+(k==="F"?0:k==="A"||k==="G"?1:3),0),craftName(w.sq)+" attack run");
  const pairs=Math.min(...['F','B'].map(k=>w.sq.filter(v=>v===k).length));
  let limit=pd.tv?pairs:0;
  if(pairs&&!isAI(w.team)){
    limit=pairs;
    while(true){
      const choice=await ask({title:`Suppress ${t.name}?`,body:`${craftShort(w.sq)} survived · ${pd.tv} turrets\n${limit} pairs: ${hasUp(t,'mucous62')?'2 attacks, 3':'3 attacks, 4'} with re-rolls\nOther bombers roll D6 − ${pd.tv}${hasUp(t,'mucous62')?' − 1 membrane':''}`,yes:'CONFIRM',no:'ROLL ALL',alt:pairs>1?'CHANGE PAIRS':undefined});
      if(choice==='alt'){limit=limit===1?pairs:limit-1;continue;}
      if(!choice)limit=0;break;
    }
  }
  const {attacks,steps}=bombing(w.sq,pd.tv,d6,limit,w.from?.faction==="eldar"||!!w.from?.shadow5,w.sq.map((_,i)=>hasUp(origin18(w,i),"pilots")),Number(hasUp(t,"mucous62"))), rolls=[],armor=thinArmour(t);
  for (let i = 0; i < attacks; i++) { const v = d6(); rolls.push({ v, hit: v >= armor&&!evades5(t,w) }); }
  const hits = rolls.filter((d) => d.hit).length, was = crippled(t);
  const res = await receive76(t, hits, { shields: false, from: w });
  const bombFatal=(G.pending?.get(t)?.loss??0)>=t.hp; // assault boats: a hit-and-run raid each
  const raids = []; let raidDmg = 0;
  for (const [idx,k] of w.sq.entries()) if (k === "A" || k === "G") {const origin=origin18(w,idx);
    if(evades5(t,w)){raids.push('Shadowfield');continue}if(origin?.shadow5){const x=await raid7(origin,t,true,origin.impaler5?w:null);raids.push(x.line);raidDmg+=x.dmg;continue}const v = await skull75(t,await raidV(origin?.hawk34?{...origin,company34:true}:origin, t,true));
    if (v>=(t.escort?4:2)&&raidSaved(t)) { raids.push(`${v}: braced off`); continue; }
    if (t.escort) { if (v >= 4 && !t.dead) { threat48(t,origin);hullLoss(t,1,true); raidDmg++; raids.push(`${v}: 1 damage`); } else raids.push(`${v}: repelled`); }
    else if (v <= 1 || t.dead) raids.push(`${v}: repelled`);
    else { const c = raidCrit48(t, v,origin); if (c.extra) { hullLoss(t,c.extra,true); raidDmg += c.extra; } raids.push(`${v}: ${c.name}`); }
  }
  G.dice = [...pd.dice, ...rolls]; play("dice", .7);
  if (hits || raidDmg) { play("torphit", .9, 1.2); burst(t.x, t.z, [.85, .2, 45], .45, 10); }
  float(t, raids.length&&!hits&&!raidDmg?"RAID RESOLVED":hits + raidDmg ? `ATTACK RUN -${res.dmg + raidDmg}` : "ATTACK RUN FAILS", hits + raidDmg ? "#ffb35a" : "#c9b9cf");
  say(`${craftName([...shot, ...w.sq])} strike ${t.name}: ${res.dmg + raidDmg} damage`, `${pd.text} shot down ${shot.length}${nB ? ` · ${steps.join(', ')} · ${attacks} bomber attacks vs ${armor}+, ${hits} hit${res.saved ? `, ${res.saved} braced off` : ""}` : ""}${raids.length ? ` · raids ${raids.join(", ")}` : ""}${res.names.length ? " · CRITICAL: " + res.names.join(", ") : ""}`);
  dropWave(w);
  await sleep(.7);
  await afterDamage(t, w.from, { ...res, dmg: res.dmg + raidDmg }, was,bombFatal?3:2);
  if (t.hp === 0 && !t.dead && !t.gone) await (t.escort ? escortDies(t) : catastrophe(t, w.from));
  G.busy = was0;
}
// where a wave is headed this phase
function waveGoal(w) {
  const g = w.goal; if (!g) return null;
  if (g.ship) { if (!!g.ship.low !== !!w.low || !onTable(g.ship) || (g.ship.team !== w.team && g.ship.dead && !strikes(w))) { w.goal = null; return null; } return [g.ship.x, g.ship.z]; }
  return [g.x, g.z];
}
// the table's mind sends its waves: bombers and boats at the nearest enemy capital ship it can reach soonest,
// fighters with them, or after enemy ordnance near its ships
function aiGoal(w) {
  const here=q=>!!q.low===!!w.low, dist=q=>Math.hypot(q.x-w.x,q.z-w.z);
  const foes = G.ships.filter(q=>!q.phase137&&q.team!==w.team && alive(q) && here(q));
  if(w.sq.includes("T")){const ship=G.ships.filter(q=>here(q)&&q.team!==w.team&&alive(q)).sort((a,b)=>dist(a)-dist(b))[0];return ship?{ship}:null;}
  if (!strikes(w) || hasF(w)&&doctrine(w.team,!!w.low)==="def") {
    const threat=[...G.waves.filter(q=>!q.cap && strikes(q)),...G.salvos.filter(q=>q.str>0)].filter(q=>here(q)&&q.team!==w.team).sort((a,b)=>dist(a)-dist(b))[0];
    if(threat) return {x:threat.x,z:threat.z};
    const risk=q=>Math.min(99,...foes.map(c=>Math.hypot(c.x-q.x,c.z-q.z)))+dist(q)*.2+(q.escort?3:0)+(G.waves.some(v=>v!==w && (v.cap===q || v.goal?.ship===q && v.goal.cap))?8:0);
    const ward=G.ships.filter(q=>q.team===w.team && alive(q) && here(q)).sort((a,b)=>risk(a)-risk(b))[0];
    return ward ? {ship:ward,cap:true} : null;
  }
  if (!foes.length) return null;
  const scores=foes.map(t=>{
    const {tv,blocked,allies}=battery(t,'craft');
    const needs=blocked?[]:Array(tv).fill(turNeed(t,w)).concat(allies.slice(0,3).map(q=>turNeed(q,w)));
    const cap=G.waves.filter(q=>q.cap===t).length;
    const hits=sortie(w.sq.map((k,i)=>hawk(origin18(w,i))?(tv>=3||thinArmour(t)>=6?'A':'B'):k),cap,needs,tv,thinArmour(t),w.from?.faction==='eldar'||!!w.from?.shadow5);
    return {t,v:(.2+Math.max(0,dockBonus49(w,t))*.027+Math.min(hits,t.hp)*(t.braced?.5:1))/(1+dist(t)**2/4)};
  });
  const t=scores.sort((a,b)=>b.v-a.v)[0].t;
  return { ship: t };
}
async function separateStopped(w){
  if(!stalled(w,trackingKey())||w.cap||w.sq.every((k,i)=>w.saved[i]))return;
  if(!isAI(w.team)&&!await ask({title:'Resilient save · '+craftShort(w.sq),body:'Saved markers stop here. Send the others on?',yes:'SPLIT',no:'STAY'}))return;
  const child={...w,rid:null,orders:[],sq:[],parts:[],saved:[],tag:spawn({label:true,text:'STOP',at:[1,w.x,.32,w.z],style:'font:bold 11px Georgia;color:#9fd8ff;text-shadow:0 1px 3px black'})};
  for(let i=w.sq.length-1;i>=0;i--)if(w.saved[i]){
    child.sq.unshift(...w.sq.splice(i,1));child.parts.unshift(...w.parts.splice(i,1));child.saved.unshift(...w.saved.splice(i,1));
  }
  child.from=origin18(child,0);w.from=origin18(w,0);
  G.waves.push(child);
}
async function flightContacts(w,ax=w.x,az=w.z){
    const swept=(o,r)=>!!o.low===!!w.low&&segDist(ax,az,w.x,w.z,o.x,o.z)<=r+1e-7;
    if(!w.low&&G.mines?.length)for(const m of [...G.mines])if(m.team!==w.team&&(leadF(w)||m.kind==='daemon')&&swept(m,WR+.1)){
      if(m.kind==='daemon'&&!leadF(w)){dropWave(w,'DAEMON MINE');return true}const saved=m.kind==='daemon'&&d6()>=4;if(!saved)removeMine(m);intercept(w,0);trimWave(w);say('Fighter intercepts mine',saved?'4+ · mine survives':'mine removed');if(!w.sq.length)return true;
    }
    // Patrol contact belongs to the escorted base, never the orbiting sprite.
    for(const c of [...G.waves])if(c.cap&&!c.cap.phase137&&alive(c.cap)&&c.cap.team!==w.team&&swept(c.cap,c.cap.base+WR*.6+.001)&&hasF(c)){
      dogfight(c,w);if(!w.sq.length)return true;
    }
    // enemy ordnance: fighters intercept
    for (const o of [...G.waves]) if (!o.cap && o !== w && o.team !== w.team && o.sq.length && swept(o,WR*1.6) && (hasF(w) || hasF(o))) { if (dogfight(w, o)) { await sleep(.4);  } if (!w.sq.length) return true; }
    for (const sv of [...G.salvos]) if (!passes63(sv,w) && sv.str > 0 && swept(sv,WR+TR*.6) && hasF(w)) { fightersVsTorps(w, sv); if (!w.sq.length) return true; }
    // a ship it touches: an enemy gets the attack run; fighters ride a friend they were sent to as its CAP
    for (const t of G.ships) if (!t.phase137&&onTable(t) && swept(t,t.base+WR*.6+.001)) {
      if (t.team !== w.team && strikes(w) && alive(t)) { await attackRun(w, t);  return true; }
      if (t.team === w.team && w.goal?.cap && w.goal.ship === t && hasF(w)) { joinPatrol(w,t); say(`Fighters fly combat air patrol over ${t.name}`, "they intercept the first ordnance that comes at it"); float(t, "CAP", "#9fd8ff"); return true; }
    }
}
async function moveWave(w,ordered=false) {
  if(w.cap&&G.actor!==w.team){
    const locked=w.fastRide;w.fastRide=false;
    if(w.release&&!locked&&!stalled(w,trackingKey())){
      // Release at base contact toward the destination, not at a cosmetic orbit angle.
      const p=waveGoal(w),s=w.cap,a=p?Math.atan2(p[1]-s.z,p[0]-s.x):0;
      w.x=s.x+Math.cos(a)*s.base;w.z=s.z+Math.sin(a)*s.base;
      w.cap=null;w.release=false;
    }
  }
  if(!w.sq.length||w.cap||await flightContacts(w)||w.orphanPhase===(G.flakPhase||0))return;
  await separateStopped(w);
  if(stalled(w,trackingKey()))return;
  if(!ordered&&!isAI(w.team)){
    const dest=await navWait(w,'wing',w.goal);
    if(dest){await redirectWing(w,dest.ship,[dest.x,dest.z]);if(w.orders?.length){const before=new Set(G.waves);splitFlights(w);for(const child of G.waves.filter(v=>!before.has(v)))await moveWave(child,true);if(!w.sq.length)return;}}
  }
  if (isAI(w.team) && !(w.goal && w.goal.cap)) w.goal = aiGoal(w);
  const dist = waveSpeed(w); let done = 0, t0 = clock, tested = new Set(); const T = 1;
  while (done < dist - 1e-6 && w.sq.length) {   // the epsilon: a wave a float short of its distance waited forever
    await sleep(0);
    const goalNow = Math.min(dist, (clock - t0) / T * dist);   // where it should be this frame: every sub-step up to it runs now, so the speed-up speeds craft too
    let arrived = false;
    while (done < goalNow - 1e-6 && w.sq.length) {
    const goalPt = waveGoal(w); if (!goalPt) { arrived = true; break; }
    const left = goalNow - done;
    const dx = goalPt[0] - w.x, dz = goalPt[1] - w.z, L = Math.hypot(dx, dz);
    const gs = w.goal?.ship, stopAt = gs && !w.sq.includes("T") ? gs.base + WR * .6 : 0;
    if (L <= stopAt + 1e-3) { arrived = true; break; }
    const ax=w.x,az=w.z,d = Math.min(.02, left, L - stopAt); done += d; w.x += dx / L * d; w.z += dz / L * d;
    if (w.low ? (w.x < LO.x0 || w.x > LO.x1 || Math.abs(w.z) > HD) : (Math.abs(w.x) > HW || Math.abs(w.z) > HD)) { dropWave(w); say(w.low ? "Attack craft leave the low orbit table" : "Attack craft fly off the table", w.low ? "ordnance launched in low orbit can't leave it" : ""); return; }
    // blast markers, gas clouds, asteroid fields: a 6 and the wave is gone; a rift takes it
    for (const b of G.blasts) if (!tested.has(b) && segDist(ax,az,w.x,w.z,b.x,b.z)<=BM+WR*.5+1e-7) { tested.add(b); const v = d6(); if (v === 6) { say("Attack craft lost in a blast marker", "rolled a 6"); dropWave(w, "LOST"); return; } }
    for (const Tr of terr()) if (!tested.has(Tr) && inT(Tr, w.x, w.z, 0)) {
      tested.add(Tr);
      if (Tr.kind === "rift") { say("Attack craft vanish into the warp rift", ""); dropWave(w, "LOST IN THE WARP", "#e9b8f2"); return; }
      if (isCloud(Tr) || isRocks(Tr)) { const v = d6(); if (v === 6) { say(`Attack craft lost in the ${isRocks(Tr) ? "asteroids" : "gas cloud"}`, "rolled a 6"); dropWave(w, "LOST"); return; } }
    }
    const before=clock;
    if(await flightContacts(w,ax,az))return;
    t0+=clock-before;
    if(stalled(w,trackingKey()))return;
    }
    if (arrived) break;
  }
}
// a ship that flies into an enemy wave is attacked by it (core s.15)
function meetsShip(w,s){return !s.phase137&&alive(s)&&w.team!==s.team&&!!s.low===!!w.low&&w.sq.length&&(w.cap?touching(w.cap,s):Math.hypot(w.x-s.x,w.z-s.z)<s.base+WR*.6+.001);}
function encounter(w,s){return meetsShip(w,s)&&(strikes(w)||G.waves.some(c=>c.cap===s&&hasF(c)));}
async function shipMeetsWaves(s) {
  for (const w of [...G.waves]) if (encounter(w,s)) await attackRun(w, s);
}
// ---- shooting at ordnance (core s.30): the Ordnance column (E), range shifts, every hit on a 6; one hit removes it
function removeMine(m){const i=G.mines.indexOf(m);if(i<0)return;if(m.kind==='daemon'&&!m.detonated)G.daemonVP+=10;destroy(m.body);destroy(m.tag);G.mines.splice(i,1);}
const ordAt = (p, team) => [...(G.mines||[]).filter(m=>m.team!==team),...G.waves.filter((w) => w.team !== team && w.sq.length && !w.cap), ...G.salvos.filter((v) => v.team !== team && v.str > 0)].find((o) => Math.hypot(o.x - p[0], o.z - p[1]) < .16);
const ordReach = (s, w, o) => (!w.dual74||w.loaded)&& (s.faction!=='tyranids'||marked47(s,o))&&!(w.pulse || w.torp || w.nova || w.bays) && !w.fired && !held(s) && alive(s) && !grounded(s) && !disabled(s,w,o) && arcsOf(w).includes(arcOf(bearing(s, o.x, o.z))) && Math.hypot(s.x - o.x, s.z - o.z) / CM <= w.range && !blocked(s, o);
async function fireAtOrd(s, o) { if(s.faction==='tyranids'&&!marked47(s,o)){float(o,'NEEDS PHEROMONES','#ff9867');return}if(G.aaUnit)G.aaCommitted=true;
  const crew = mates(s).filter((m) => m.weapons.some((w) => ordReach(m, w, o))); if (!crew.length) { float(o, "out of arc or range", "#ff8a7a"); return; }
  G.busy = true;
  const markers=[...(G.mines||[]),...G.waves.filter(q=>!q.cap&&q.sq.length),...G.salvos.filter(q=>q.str>0)];
  const allowed=await priorityOK(s,o,crew.flatMap(m=>m.weapons.filter(w=>ordReach(m,w,o)).map(w=>({m,w}))),markers);
  if(!allowed.length){G.busy=false;return}
  let dice = 0, lances = 0, heavy=0;
  for (const m of crew) {
    const ws = allowed.filter(q=>q.m===m).map(q=>q.w);if(!ws.length)continue; const d = Math.hypot(m.x - o.x, m.z - o.z) / CM, hv = halves(m) + (rockOf(m) ? 1 : 0);
    let col = 4+range45(m,o,d,m)-Number(link62(m))+Number(!!(m.low&&!m.ground))-Number(m.faction==="eldar"||!!m.shadow5)-Number(hasUp(m,"matrix")||hasUp(m,"aimKit"))+Number((G.blasts||[]).some(b=>segDist(m.x,m.z,o.x,o.z,b.x,b.z)<=BM)); col = clamp(col, 0, 4);
    let fp = 0, ln = 0,bfp=0; for (const w of ws) { const power=tesla67(m,w)?arcPower68(m,w):await weapon76(m,w,d);if(w.bomb)bfp+=power;else fp+=power; ln += zap70(m,w); m.reveal8=true;w.fired = true;spend74(m,w); }
    if(m.cls==='hunt4'){bfp+=fp;fp=0}const bn=gunDice(output(m,bfp,hv),col);heavy+=bn; dice += bn+gunDice(output(m,fp, hv), col); lances += output(m,ln, hv);
  }
  const rolls = []; for (let i = 0; i < dice + lances; i++) { let v=d6();if(v<(i<heavy?4:6)&&s.order==="lock")v=d6(); rolls.push({ v, hit: v >= (i<heavy?4:6),bomb:i<heavy, lance: i >= dice }); }
  G.dice = rolls; play(voiceOf(crew,"gun"), .7, 1.2); for (let i = 0; i < Math.min(dice, 12); i++) shell(crew[i % crew.length].x, crew[i % crew.length].z, o, i * .04,crew[i%crew.length]);
  await sleep(.6);
  const hit = rolls.some((d) => d.hit), what = o.body?"mine":o.sq ? craftName(o.sq) : `torpedo salvo S${o.str}`;
  say(`${crew.length > 1 ? s.unit.name : s.name} fires on ${what}: ${hit ? "SHOT DOWN" : "no hit"}`, `${dice} gunnery dice in the Ordnance column + ${lances} lance${lances === 1 ? "" : "s"} · ${heavy?heavy+" cannon dice on 4+, rest on 6":"hits only on a 6"}`);
  if (hit) { if(o.body)removeMine(o);else if (o.sq) dropWave(o, "SHOT DOWN"); else dropSalvo(o, "SHOT DOWN"); }
  else float(o, "MISSED", "#c9b9cf");
  G.busy = false;
}
// ---- effects
function glow(kind, x, y, z, size, color, power, life, step) {
  const t = spawn({ [kind]: power, label: true, at: [1, x, y, z], size, color, rotation: [0, 0, 0] });
  fx.push({ t, born: clock, until: clock + life, step });
  return t;
}
const glowHue={necrons:145,eldar:300,tau:213,tyranids:108};
function shell(x, z, t, delay,m) {
  if(m?.faction==='necrons'){beam(m,t,delay);return;}
  const tx = t.x + (Math.random() - .5) * .3, tz = t.z + (Math.random() - .5) * .3;
  glow("glowball", x, SHIP_Y, z, [.035, .035, .035], [.85, .17, glowHue[m?.faction]??60], 0, .45 + delay, (k, f) => {
    const kk = Math.max(0, (clock - f.born - delay) / .45); if (kk <= 0) return;
    f.t.glowball = 5; f.t.at.x = x + (tx - x) * kk; f.t.at.z = z + (tz - z) * kk; f.t.at.y = SHIP_Y + Math.sin(kk * 3.14) * .15;
  });
}
function beam(s, t, delay) {
  const y = SHIP_Y - .02, tx = t.x + (Math.random() - .5) * .12, tz = t.z + (Math.random() - .5) * .12;
  const f = fwd(s.yaw), side = bearing(s, t.x, t.z), off = s.weapons.some((w) => w.arc === "front" && w.lance) && arcOf(side) === "front" ? .3 : 0;
  const ox = s.x + f[0] * off, oz = s.z + f[1] * off, mx = (ox + tx) / 2, mz = (oz + tz) / 2, len = Math.hypot(tx - ox, tz - oz), yaw = Math.atan2(-(tx - ox), -(tz - oz));
  const col = glowHue[s.faction]?[.87,.2,s.faction==="tyranids"?325:glowHue[s.faction]]:s.team === 0 ? [.9, .17, 95] : [.75, .22, 330];
  glow("glowbar", mx, y, mz, [.001, .001, len], col, 0, .5 + delay, (k, f2) => {
    const kk = (clock - f2.born - delay) / .5; if (kk < 0) return;
    const w = .035 * Math.sin(Math.min(1, kk) * 3.14); f2.t.glowbar = 7; f2.t.size.x = w; f2.t.size.y = w; f2.t.rotation.y = yaw;
  });
}
function burst(x, z, color, scale, n) {
  glow("glowball", x, SHIP_Y, z, [.01, .01, .01], color, 6, .7, (k, f) => { const s = scale * Math.sin(Math.min(1, k * 1.4) * 2.2) + .001; f.t.size.x = f.t.size.y = f.t.size.z = s; f.t.glowball = 6 * (1 - k) + .5; });
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.28, sp = (.6 + Math.random()) * scale * 1.3, vy = (Math.random() - .2) * scale;
    glow("glowball", x, SHIP_Y, z, [.03, .03, .03], [.85, .18, 50 + Math.random() * 30], 5, .9 + Math.random() * .5, (k, f) => {
      const e = 1 - (1 - k) * (1 - k); f.t.at.x = x + Math.cos(a) * sp * e; f.t.at.z = z + Math.sin(a) * sp * e; f.t.at.y = SHIP_Y + vy * e; const s = .035 * (1 - k) + .002; f.t.size.x = f.t.size.y = f.t.size.z = s;
    });
  }
}
function shieldFlash(t) { const k0 = t.escort ? .55 : 1; glow("glowball", t.x, SHIP_Y, t.z, [.5, .3, .7], [.7, .1, 230], 1.2, .4, (k, f) => { const s = (1 - k) * k0; f.t.size.x = .55 * s + .001; f.t.size.z = .75 * s + .001; f.t.size.y = .25 * s + .001; f.t.at.x = t.x; f.t.at.z = t.z; }); }
function float(t, text, color) {
  if(FORK)return;
  if(globalThis.bfgBench?.left)return;
  if(canvas.width<700||shallow()){
    for(const f of fx)if(f.callout&&Math.abs(f.t.at.z-t.z)<.65)f.until=clock;
  }
  const b = spawn({ label: true, text, at: [1, t.x, .7, t.z], style: `font: 800 22px Georgia, serif; color: ${color}; text-shadow: 0 2px 4px #000, 0 0 10px #000; pointer-events: none; white-space: nowrap;` });
  fx.push({ callout:true,t: b, born: clock, until: clock + 1.6, step: (k, f) => { f.t.at.y = .7 + k * .5; f.t.style = `font: 800 22px Georgia, serif; color: ${color}; opacity: ${1 - k * k}; text-shadow: 0 2px 4px #000, 0 0 10px #000; pointer-events: none; white-space: nowrap;`; } });
}
function blastAt(x, z) {
  const b = { x, z };
  b.thing = glow("glowball", x, .05, z, [BM * 2, .03, BM * 2], [.75, .19, 45], 2.2, 1e9, (k, f) => { f.t.glowball = 1.8 + .6 * Math.sin(clock * 6 + x * 9); });
  return b;
}
function addBlast(t,from){const start=Math.atan2(from.z-t.z,from.x-t.x),r=t.base+BM-.0001;
 let pick,best=Infinity;for(let i=0;i<48;i++){
 const a=start+(i%2?1:-1)*Math.ceil(i/2)*Math.PI/24,x=t.x+r*Math.cos(a),z=t.z+r*Math.sin(a);
 const cost=Number(G.blasts.some(b=>Math.hypot(x-b.x,z-b.z)<2*BM))+2*Number(G.ships.some(q=>q!==t&&alive(q)&&Math.hypot(q.x-x,q.z-z)<q.base+BM&&!touching(t,q)));
 if(cost<best){pick=[x,z];best=cost;if(!cost)break}}
 G.blasts.push(blastAt(...pick))}
function clearBlasts(team,roll=d6) {
  const before=G.blasts.length,die=roll();let n=die;const free = G.blasts.filter((b) => !G.ships.some((s) => (alive(s)||s.hulk&&!s.gone) && Math.hypot(b.x - s.x, b.z - s.z) <= s.base + BM + .00001));
  const clear=group=>{for (const b of group) { if (n-- <= 0) break; b.thing && (b.thing.size.x = 0.001); G.blasts.splice(G.blasts.indexOf(b), 1); const f = fx.find((q) => q.t === b.thing); if (f) f.until = clock; }};
  clear(free);
  // XR 36: stationary installations may clear markers touching their own base.
  for(const s of G.ships)if(s.team===team&&alive(s)&&s.fixed&&s.defence){
    n=roll();clear(G.blasts.filter(b=>Math.hypot(s.x-b.x,s.z-b.z)<s.base+BM+.00001));
  }
  return {die,removed:before-G.blasts.length,left:G.blasts.length};
}

// ---- the table's mind (Chaos): it moves each squadron's lead to the best spot its guns would bear from, the rest keep
// formation on it; far off it calls All Ahead Full, with a target lined up on a straight run it calls Lock On, it
// reloads, combines torpedoes where its raiders touch, and braces when a blow could gut a ship
function tauLine35(s,g){let best=0;const launcher=torpReady(s);for(const t of G.ships){if(!alive(t)||t.team===s.team||t.off||!!t.low!==!!s.low)continue;const d=distCm(g,t);if(d>45)continue;const front=arcOf(bearing(g,t.x,t.z))==='front';const value=evShot(s,t,g)+(front&&launcher&&d<=40?launcher.torp*.45:0);best=Math.max(best,value*(t.escort?.55:1)+(front?1:0))}return best*2}
// Advantage of exposing this face rather than the beam. No credit against fixed-hit weapons.
function cover41(g,t,d){
 const delta=facingArmour(g,arcOf(bearing(g,t.x,t.z)))-g.armor;if(!delta)return 0;
 const side=arcOf(bearing(t,g.x,g.z));let fp=0;
 for(const w of t.weapons)if(w.fp&&!w.bomb&&d<=w.range&&!t.crit[mountOf(w)]&&arcsOf(w).includes(side))fp+=w.fp;
 return fp&&!blocked(t,g)?delta*Math.min(12,fp)*.1:0;
}
// Trial only: compare battery equivalents just outside their range. No bonus for fleeing without a shot.
function reach42(m,side,d){let power=0;for(const w of m.weapons)if((w.fp||w.lance)&&!m.crit[mountOf(w)]&&arcsOf(w).includes(side)&&w.range>=d)power+=(w.fp||0)+2*(w.lance||0);return crippled(m)?power*.5:power}
function band42(g,t,d){
 const fire=reach42(g,arcOf(bearing(g,t.x,t.z)),d);if(!fire||blocked(g,t))return 0;
 const side=arcOf(bearing(t,g.x,g.z)),reply=reach42(t,side,d),closing=reach42(t,side,Math.max(0,d-10));
 return clamp((fire-reply)*.12+(reply===0&&closing>0?.9:0),-1,2);
}
function score(s,x,z,yaw){const v=normal75(s,x,z,yaw);if(G.scen==='conquest'&&!crippled(s))return v-(G.turn>=maxTurns()-1?80:14)*Math.abs(Math.hypot(x,z)-2.1);if(G.iy&&G.apl&&s.team===ATK()&&!s.low&&(!s.escort||capacity75(s)))return v-20*Math.abs(Math.hypot(x-G.apl.x,z)-G.apl.r-.55);if(G.scen==='pelu'&&s.team===DEF())return v-15*Math.abs(Math.hypot(x,z)-2.25)-24*Math.abs(Math.hypot(x-2*Math.sin(yaw),z-2*Math.cos(yaw))-2.25);if(!G.strike75||s.team!==ATK()||G.bp75>=31)return v;const d=Math.hypot(x-G.strike75.x,z);return v-8*d+(d<=G.strike75.r+s.base?30:0)}
function normal75(s, x, z, yaw) {
  const ghost = { ...s, x, z, yaw }; let v = assaultPull(s, x, z), near = 1e9, edge42=0;
  const siege50=G.scen==='docks'&&s.team===ATK();let yard50=0,intercept52=0;
  if(s.faction==='tau')v+=tauLine35(s,ghost);
  if(s.faction==='eldar'){
    let strike=0;
    for(const t of G.ships){if(!alive(t)||t.off||t.team===s.team||!!t.low!==!!s.low)continue;
      const d=distCm(ghost,t),fore=arcOf(bearing(ghost,t.x,t.z))==='front',aspect=arcOf(bearing(t,x,z));
      if(!fore||d>30)continue;
      const hits=evShot(s,t,ghost)+(torpReady(s)?.torp||0)*.25;
      strike=Math.max(strike,hits*(t.escort?.4:1)+(aspect==='rear'?3:aspect==='front'?-1:1)+(d<15?1:0));
    }v+=strike*2;
  }
  for (const t of G.ships) if (alive(t) && t.team !== s.team && !t.off && !t.hulk && !!s.low===!!t.low) {
    const d = distCm(ghost, t); if(mindOf(s.team)!=="old")v+=cover41(ghost,t,d); if(mindOf(s.team)==="range")edge42=Math.max(edge42,band42(ghost,t,d)); near = Math.min(near, d);
    for (const w of s.weapons) if ((w.fp || w.lance) && !s.crit[mountOf(w)] && arcsOf(w).includes(arcOf(bearing(ghost, t.x, t.z))) && d <= w.range && !blocked(ghost, t)) v += (s.faction==="tau"||s.faction==="eldar")?0:(w.fp ? w.fp * .3 : w.lance * .55) * (t.hp <= 3 ? 1.4 : 1);
    if((G.scen==='spaceport'&&t===G.port65||G.scen==='breaker'&&t.unit.barrier58)&&!blocked(ghost,t))yard50=Math.max(yard50,Math.max(0,40-d)*.22+reach42(s,arcOf(bearing(ghost,t.x,t.z)),d)*.6);
    if(siege50&&!doomed50(t)&&(t.dockTarget||t.dockCost&&t===G.intercept52)){
      const side=arcOf(bearing(ghost,t.x,t.z)),valid=!blocked(ghost,t);
      const power=valid?reach42(s,side,d):0;
      const fish=valid&&side==='front'&&s.weapons.some(w=>w.loaded&&w.torp)?3:0;
      if(t.dockTarget)yard50=Math.max(yard50,Math.max(0,50-d)*.17+Math.min(12,power)*.6+fish+(power&&d<=15?4:0));
      else intercept52=Math.max(0,50-d)*.24+Math.min(12,power)*1.3+fish*2+(power&&d<=15?6:0);
    }
    if (d < 30 && /left|right/.test(arcOf(bearing(t, x, z)))) v -= .6;
  }
  if(siege50){
    // Keep a lane across the reinforcement edge. Don't dive into the mine ring just to see one more target.
    // Avoid courses that leave no room for next turn's straight run before turning.
    const lead=Math.min(s.pivot||0,(s.speed||0)/2)*CM,dir=fwd(yaw);
    v-=18*(Math.max(0,Math.abs(x+lead*dir[0])-HW+.3)+Math.max(0,Math.abs(z+lead*dir[1])-HD+.3));
    // A ship only uses a given battery once. Devalue incidental arcs covering
    // several escorts together when deciding where to bring a broadside to bear.
    v*=.42;
    if(G.turn<3)v-=Math.max(0,z+2)*1.2;
    // After intercepting the reserve wave, concentrate on the next live station.
    if(G.yard56){const t=G.yard56,d=distCm(ghost,t);v+=Math.max(0,55-d)*.18;if(!blocked(ghost,t))v+=reach42(s,arcOf(bearing(ghost,t.x,t.z)),d)*.9;}
    const radius=Math.hypot(x,z);v-=Math.max(0,2.5-radius)*6;
    v+=intercept52*(G.turn<4?.45:1.1);
  }
  if(G.relay67)v+=pull67(G,s,x,z);
  v += yard50+edge42+docScore(s, x, z, near);
  v -= Math.max(0, near - 28) * .06; v -= Math.max(0, Math.abs(x) - HW + 1) * 3 + (runPull(s, z) ? 0 : Math.max(0, Math.abs(z) - HD + 1) * 3); v += runPull(s, z) * 1.2;
  return v + Math.random() * .5;
}
// craft doctrine (the creator's rule): count both sides' launch bays each turn; the side outnumbered in attack craft plays
// defensively, whatever its faction: carriers hang back out of reach, fighters fly CAP and intercept waves, the fleet
// bunches up so turrets mass. The side with more presses the attack with escorted bombers.
// Compare potential bomber launches, not total aircraft or the current reload cycle.
const baysOf = (team, low = false) => G.ships.reduce((a,q) => {
  if (q.team !== team || !alive(q) || !!q.low !== low || q.lockWith) return a;
  return a + q.weapons.reduce((v,w) => v + (w.bays && !w.cutters && q.faction!=="tyranids" && !disabled(q,w) ? halve(strength45(q,w), (crippled(q) ? 1 : 0) + (q.braced ? 1 : 0)) : 0),0);
},0);
function doctrine(team, low=false) {
  const mine = baysOf(team,low), theirs = baysOf(1-team,low), v = theirs > mine ? "def" : "atk";
  (G.doc ??= [])[team] = {mine,theirs,v}; return v;
}
function docScore(s, x, z, near) {
  let v=0;
  if(s.faction==='tau'&&!runner(s)){
    const g={...s,x,z};const reach=Math.max(0,...s.weapons.map(w=>w.range||0));
    if(tracked(g))v+=1.8;
    if(reach>=30)v-=Math.max(0,Math.min(32,reach-3)-near)*(s.escort?.18:.46);
  }
  if (doctrine(s.team) !== "def") return v;
  if (s.weapons.some((w) => w.bays)) v -= Math.max(0, 45 - near) * .08;   // a carrier stays out of the enemy's guns
  let mates = 0; for (const q of G.ships) if (q !== s && q.team === s.team && alive(q) && !q.off && !q.low && Math.hypot(q.x - x, q.z - z) < s.base + q.base + .03) mates++;
  return v + Math.min(3, mates) * .35;   // bases close: massed turrets against bombers (my pick: .35 a mate, up to three)
}
// Blockade Run: the runners steer for the blockade's edge and go off it
const runner = (s) => s.team === ATK() && ((G.scen === "blockade"||G.scen==="daemon131") || (G.scen==='breaker'&&!s.escort&&!G.ships.some(q=>q.team===s.team&&q.escaped)) || (G.scen === "chance" && !s.escort));
const cargoShip=s=>s.runDir||G.scen==='convoy'&&s.transport;
const runs = (s, p) => G.convoy98?s.team===DEF()&&exit98(s,p):s.rescue||cargoShip(s)?missionExit(s,p):runner(s) && (ATK() === 0 ? p.z < 0 : p.z > 0);
const runPull = (s, z) => runner(s) ? (ATK() === 0 ? -z : z) * (G.scen === "chance" ? .5 : 1) : 0;
// My AI weights, not contact rules. Check every actual leg, not the chord across a pivot.
function risk104(s,p){
 if(s.phase137)return 0;
 const sweeps=(b,r)=>{for(let i=1;i<p.pts.length;i++){const a=p.pts[i-1],c=p.pts[i];if(segDist(a[0],a[1],c[0],c[1],b.x,b.z)<s.base+r)return true}return false};
 let cost=0,cross=false,end=false;
 for(const b of G.blasts){if(!sweeps(b,BM))continue;
   if(Math.hypot(b.x-s.x,b.z-s.z)>=s.base+BM)cross=true;
   if(Math.hypot(b.x-p.x,b.z-p.z)<s.base+BM)end=true;
 }
 if(cross&&!s.rh&&!hasUp(s,'nav'))cost+=(!s.shields||s.shieldsGone)&&!s.shadow5&&!s.forge138&&!hasUp(s,'field')?16:7;
 if(end)cost+=9;
 for(const sv of G.salvos){if(sv.str<=0||!!sv.low!==!!s.low||sv.hitTurn.get(s)===G.turn||passes63(sv,s)||sv.fresh&&sv.immune.has(s))continue;
   const weight=18+Math.min(30,sv.str*4);
   if(sweeps(sv,TR)){cost+=weight;continue}
   const f=fwd(sv.yaw),run=(sv.from?.faction==='tyranids'?20:sv.kind==='sb'?40:30)*CM;
   if(segDist(sv.x,sv.z,sv.x+run*f[0],sv.z+run*f[1],p.x,p.z)<s.base+TR+.02)cost+=weight*.8;
 }
 if(!s.low)for(const m of G.mines||[])if(m.team!==s.team&&sweeps(m,.101))cost+=30;
 for(const w of G.waves)if(!w.cap&&w.team!==s.team&&!!w.low===!!s.low&&strikes(w)&&sweeps(w,WR*.6+.001))cost+=22;
 return cost;
}
function unsafeSprint104(m){const f=fwd(m.yaw),d=speedM(m)+(m.faction==='necrons'?24:2.4),x=m.x+d*f[0],z=m.z+d*f[1];return risk104(m,{x,z,pts:[[m.x,m.z],[x,z]]})>0}
// Savi's objective weights. Stage for a broadside while the flagship is still off table.
function intercept105(s,x,z,yaw){
 if(s.low||(G.pk?s.team!==DEF():s.team!==ATK()))return 0;
 let t=G.pk;
 if(t){if(t.unit.reserve)t={x:5.55,z:0};else if(!alive(t)||crippled(t))return 0;}
 else if(G.port65&&alive(G.port65)&&G.port65.team!==s.team)t=G.port65;
 else if(G.scen==='breaker'||G.scen==='convoy'||G.convoy98){let d=Infinity;for(const q of G.ships){if(q.team===s.team||!alive(q)||q.unit.reserve||!(G.scen==='breaker'?q.unit.barrier58:q.transport))continue;const r=distCm(s,q);if(r<d){d=r;t=q}}}
 if(!t)return 0;
 const g={...s,x,z,yaw},range=distCm(g,t),side=arcOf(bearing(g,t.x,t.z)),guns=reach42(g,side,range),bow=side==='front'&&range<=32&&s.weapons.some(w=>w.torp&&w.loaded);
 const urgency=G.pk?1:.52;
 return urgency*((distCm(s,t)-range)*.85+Math.min(14,guns)*2.4+(guns?12:0)+(bow?11:0)+(range<16&&guns?4:0));
}
function bestMoves(s) {if(s===G.pk&&s.x>0){const p=pathFor(s,s.x-1,s.z);return {best:p,st:p,bv:0,sv:0}} 
  const t0 = Date.now(), baseMind = mindOf(s.team) === "ev" ? evScore : mindOf(s.team) === "sharp" ? sharpMove : score; try {
  const B=globalThis.bfgBench, trial=B?.trials&&B.left>0?tactics(B,G,s,baseMind,baseMind===evScore,alive,pathFor,moveRules,evShot,canOrder,cmdLd):null, raw105=trial?.score??baseMind,sc=(m,x,z,h)=>raw105(m,x,z,h)+intercept105(m,x,z,h);
  let best = null, bv = -1e9, st = null, sv = -1e9;
  const f = fwd(s.yaw), r = right(s.yaw), R = moveRules(s), deg = s.turn;
  if(G.strike75&&s.team===ATK()&&!R.min&&touch75(s)&&G.bp75<31){const p=pathFor(s,s.x,s.z);if(p.valid&&!p.len)return {best:p,st:p,bv:500,sv:500}}
  if(R.step43){
    const steps=Math.floor(R.tm*12/Math.PI+.001);
    for(let n=-steps;n<=steps;n++){const h=n*Math.PI/12,cap=R.speeds?R.speeds[sailAspect(s,s.yaw-h)]:R.max;
      for(const frac of cap>0&&R.speeds?[0,.5,1]:[1]){
        const p=stepPath43(s,h,cap*frac,R);if(!p.valid||p.off&&!runs(s,p))continue;
        let v=(sc(s,p.x,p.z,p.yaw)-risk104(s,p))+(G.convoy98&&s.team===DEF()?-95*Math.hypot(6.4-p.x,-1.6-p.z):s.runDir?p.x*s.runDir*100:(s.rescue?p.x:cargoShip(s)?p.z:0)*(s.team?70:-70))+(p.off?1000:0);for(const t of terr())if((t.kind==='rift'||isRocks(t))&&pathCross(p.pts,t,s.base))v-=t.kind==='rift'?40:s.spd&&s.escort?0:2;
        if(v>bv){best=p;bv=v}if(!n&&v>sv){sv=v;st=p}
      }
    }
    return {best:best??stepPath43(s,0,0,R),bv,st,sv};
  }
  if(G.scen==='docks'&&!R.min&&!R.free&&wellOf(s)){
    const p=pathFor(s,s.x,s.z);if(p.valid&&!p.len){st=best=p;bv=sv=sc(s,s.x,s.z,s.yaw)-risk104(s,p)-2;}
  }
  if (R.free) {
    for (let a = 0; a < 360; a += 30) for (const fr of [0, .5, 1]) { const rad = a * Math.PI / 180, p = pathFor(s, s.x + Math.cos(rad) * R.max * fr, s.z + Math.sin(rad) * R.max * fr); if (!p.valid || (p.off && !runs(s, p))) continue;
      let v = (sc(s, p.x, p.z, p.yaw)-risk104(s,p)) + (G.convoy98&&s.team===DEF()?-95*Math.hypot(6.4-p.x,-1.6-p.z):s.runDir?p.x*s.runDir*100:(s.rescue?p.x:cargoShip(s)?p.z:0)*(s.team?70:-70)) + (p.off ? 1000 : 0); for (const T of terr()) if (T.kind === "rift" && pathCross(p.pts, T, s.base)) v -= 40; if (v > bv) { bv = v; best = p; } }
    best ??= pathFor(s, s.x, s.z); return { best, bv, st: null, sv: -1e9 };
  }
  if(s.shadow5&&!s.order){for(let a=-deg;a<=deg;a+=15)for(const fr of [0,.25]){const p=stepPath43(s,a*Math.PI/180,R.max*fr,R);if(!p.valid||p.off)continue;let v=(sc(s,p.x,p.z,p.yaw)-risk104(s,p));if(v>bv){best=p;bv=v}}}
  const late=mindOf(s.team)!=='old'&&R.turns===1&&R.max>=R.piv&&R.max>0;
  for (let a = -deg; a <= deg; a += 15) for (const fr of (late&&a?[.5,.65,.8,1,-.5,-1]:[.5,.65,.8,1])) {
    const len=R.max*Math.abs(fr),rad=a*Math.PI/180;
    if(fr<0&&(len<R.min||len<=R.piv+.001||Math.abs(rad)>R.tm+.00001))continue;
    const first=fr<0?len:R.piv,rest=fr<0?0:Math.max(.05,len-first);
    const tx=s.x+f[0]*first+(f[0]*Math.cos(rad)+r[0]*Math.sin(rad))*rest,tz=s.z+f[1]*first+(f[1]*Math.cos(rad)+r[1]*Math.sin(rad))*rest;
    const p=pathFor(s,a===0?s.x+f[0]*len:tx,a===0?s.z+f[1]*len:tz,fr<0?rad:undefined);if(!p.valid||(p.off&&!runs(s,p))||trial?.duplicate(p))continue;
    let v = (sc(s, p.x, p.z, p.yaw)-risk104(s,p)) + (G.convoy98&&s.team===DEF()?-95*Math.hypot(6.4-p.x,-1.6-p.z):s.runDir?p.x*s.runDir*100:(s.rescue?p.x:cargoShip(s)?p.z:0)*(s.team?70:-70)) + (p.off ? 1000 : 0);
    for (const T of terr()) if (T.kind === "rift" && pathCross(p.pts, T, s.base)) v -= 40; else if (isRocks(T) && pathCross(p.pts, T, s.base)) v -= 2.5 + (crippled(s) ? 3 : 0) + (s.escort ? 2 : 0);
    if (v > bv) { bv = v; best = p; }
    const straight=!p.pivot && Math.abs(wrap(p.yaw - s.yaw)) < .01;
    if(trial)trial.candidates.push({p,v,st:straight});COLLECT?.push({p,v,st:straight});
    if (straight && v > sv) { sv = v; st = p; }
  }
  best ??= pathFor(s, s.x + f[0], s.z + f[1]);
  return trial?trial.finish({best,bv,st,sv}):{ best, bv, st, sv };
  } finally { think(s.team, t0); }
}
// ---- search (bench only for now; learned/DESIGN.md, "Search"): the first stage of the planned search. For one
// squadron's move it takes a short list of candidates that does not depend only on the sharp mind's opinion (its
// top few, a fixed spread of the hardest turns, the shortest and the longest move, the straight move with Lock On, and
// seeded random picks from the rest of the move grid), plays each forward on a copy of the battle (the rest of this
// turn with the sharp mind for both sides, then the enemy's whole reply turn) with K sampled dice sequences shared by
// every candidate, and takes the best average leaf. The leaf is globalThis.bfgLeaf(G, team) when the bench supplies one
// (the learned evaluation), otherwise the VP margin plus partial-hull wear. Real dice are never drawn: the copy
// rolls from its own seeded generator, so a game stays reproducible from its seed. globalThis.bfgSearch = {C, K, top, z}.
// common random numbers: inside a copy the dice restart from a stream keyed by (rollout seed, turn, side, what is
// acting), so the same squadron rolls the same dice whichever candidate is being played; without this a different
// move changes how many dice are drawn before, and every later roll shifts (measured: no correlation between candidates)
function forkSeed(tag){if(!FORK)return;let h=FORK.seed^Math.imul(G.turn+1,0x27d4eb2d);for(const ch of String(tag))h=Math.imul(h^ch.charCodeAt(0),0x01000193);Math.random=rng32(h)}
function rng32(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function leafValue(team){
  const v=globalThis.bfgLeaf?.(G,team);if(v!=null)return v;
  let m=vp(team)-vp(1-team);const w=W('wear',team);
  for(const s of G.ships)if(!s.fixed&&alive(s)&&!crippled(s)&&s.maxHp)m+=(s.team===team?-1:1)*w*(s.pts||0)*(1-Math.max(0,s.hp)/s.maxHp);
  return m;
}
async function forkPlay(team,resume,seed){
  const real=G,realR=Math.random,realC=clock,copy=structuredClone(G);
  FORK={ended:null,seed};G=copy;forkSeed('start'+team);
  try{
    await aiTurn(team,undefined,resume);
    if(G.phase!=='over'&&!over()){
      if(team!==G.first){G.turn++;if(G.turn>maxTurns())finish()}
      if(G.phase!=='over'){forkSeed('ts');await turnStart();if(!over())await aiTurn(1-team);}
    }
    return leafValue(team);
  }finally{G=real;Math.random=realR;clock=realC;FORK=null}
}
async function applyPick(lead,ms,old,pick){
  if(pick.lock&&canOrder(lead)&&await command(lead,"LOCK ON")){for(const m of ms)m.order="lock";G.log[0].sub=`${ms.length>1?"they hold":"it holds"} course and re-roll every miss`}
  await complete43(lead,pick.p,true);await follow(lead,old,ms);await sleep(.25);
}
async function searchPick(team,lead,ms,mv,cands,order){
  const cfg=globalThis.bfgSearch,C=cfg.C??8,K=cfg.K??3,t0=Date.now();
  const salt=(G.turn*7919+G.ships.indexOf(lead)*104729+team*15485863+(cfg.salt||0))|0,r=rng32(salt);
  const key=(p,l)=>p.x.toFixed(3)+','+p.z.toFixed(3)+','+p.yaw.toFixed(2)+(l?'L':'');
  const pool=[...cands].sort((a,b)=>b.v-a.v),list=[],seen=new Set();
  const add=(c,lock)=>{if(!c||list.length>=C)return;const k=key(c.p,lock);if(seen.has(k))return;seen.add(k);list.push({p:c.p,v:c.v,lock:!!lock})};
  // first: what the sharp mind would do here (Lock On on the straight course, or its best move), the baseline
  const lockBase=canOrder(lead)&&mv.st&&sharpLock(ms,mv);if(lockBase)add({p:mv.st,v:mv.sv},true);else add({p:mv.best,v:mv.bv});
  for(const c of pool.slice(0,cfg.top??3))add(c);
  if(canOrder(lead)&&mv.st)add({p:mv.st,v:mv.sv},true);
  const turnOf=c=>wrap(c.p.yaw-lead.yaw),lenOf=c=>Math.hypot(c.p.x-lead.x,c.p.z-lead.z),arg=(f,sgn)=>pool.reduce((b,c)=>!b||sgn*f(c)>sgn*f(b)?c:b,null);
  add(arg(turnOf,-1));add(arg(turnOf,1));add(arg(lenOf,-1));add(arg(lenOf,1));
  const rest=pool.filter(c=>!seen.has(key(c.p)));while(list.length<C&&rest.length)add(rest.splice(Math.floor(r()*rest.length),1)[0]);
  if(list.length<2)return null;
  // successive halving on shared dice: every candidate gets K rollouts, the better half twice as many, and so on down
  // to sharp's own pick and one challenger. The challenger replaces sharp's pick only if
  // it is ahead by more than Z standard errors of the paired difference: noise alone can't make the search worse
  const seeds=[],seedAt=k=>{while(seeds.length<=k)seeds.push((salt^Math.imul(seeds.length+1,0x9E3779B1))|0);return seeds[k]};
  const roll=async(c,n)=>{c.vals??=[];while(c.vals.length<n)c.vals.push(await forkPlay(team,{order,force:{id:G.ships.indexOf(lead),p:c.p,lock:c.lock}},seedAt(c.vals.length)))};
  const base=list[0],diff=(c,n,from=0)=>{const d=[];for(let i=from;i<n;i++)d.push(c.vals[i]-base.vals[i]);const k=d.length,m=d.reduce((a,b)=>a+b,0)/k;return {m,se:Math.sqrt(d.reduce((a,b)=>a+(b-m)**2,0)/Math.max(1,k-1)/k)}};
  let alive2=list.slice(),n=K;
  for(;;){for(const c of alive2)await roll(c,n);
    const rest=alive2.filter(c=>c!==base).sort((a,b)=>diff(b,n).m-diff(a,n).m);
    if(rest.length<=1){alive2=[base,...rest];break}
    alive2=[base,...rest.slice(0,Math.max(1,Math.floor(alive2.length/2)-1))];n*=2}
  // the verdict uses only the last round's dice: the earlier rounds chose the challenger, so on those it looks better
  // than it is (winner's curse)
  const ch=alive2[1],d=ch?diff(ch,n,n>K?n/2:0):null,Z=cfg.z??1;
  const best=d&&d.m>Z*d.se?ch:base;
  const S=globalThis.bfgSearchStats??={picks:0,changed:0,rollouts:0,ms:0};S.picks++;S.rollouts+=list.reduce((a,c)=>a+(c.vals?.length||0),0);S.ms+=Date.now()-t0;if(best!==base)S.changed++;
  if(cfg.log)globalThis.bfgDbg?.('pick turn',G.turn,'ship',G.ships.indexOf(lead),'cands',list.length,'ms',Date.now()-t0,'n',n,'challenger',d?d.m.toFixed(1)+'±'+d.se.toFixed(1):'-',best===base?'keep':'SWITCH');
  return best;
}
// ---- the expected-VP mind, after the repo's ai_player.py ("every AI choice is in expected VP"): a move is worth the
// victory points its guns are expected to take in the coming shooting phase, less the VP the enemy is expected to take
// back from that spot before it moves again. Chosen per side: globalThis.bfgMind = ["heur" | "ev", "heur" | "ev"]
// 'search' flies the sharp mind and chooses its moves by playing candidates forward (searchPick); inside a
// played-forward copy both sides fly sharp: the search doesn't peek at the opponent's real mind
const mindOf = (team) => { const m = (globalThis.bfgMind ?? ["heur", "heur"])[team]; return FORK || m === "search" ? "sharp" : m; };
const think = (team, t0) => { const B = globalThis.bfgThink ??= { ms: [0, 0], n: [0, 0] }; B.ms[team] += Date.now() - t0; B.n[team]++; };
const pHit = (a) => clamp((7 - a) / 6, 0, 1);
const expectedHullValue79 = (t, hp) => { const p = shipPts(t); return hp <= 0 ? p : hp <= t.maxHp / 2 ? p / 4 : 0; };
// VP expected from n hits on t: shields take the first ones, then the hull, interpolated between whole hits, with a
// small credit per hull point (crits, later kills: my pick, 15% of a hit's share of its points)
function evHits(t, n) {
  if (!alive(t) || t.hulk || n <= 0) return 0;
  const through = Math.max(0, n - shieldsNow(t)), lo = Math.floor(through), fr = through - lo, v = (k) => expectedHullValue79(t, t.hp - k) - expectedHullValue79(t, t.hp);
  return (1 - fr) * v(lo) + fr * v(lo + 1) + Math.min(through, t.hp) * shipPts(t) / t.maxHp * .15;
}
// expected hits of m's unfired guns on t, m standing at g: the real column (aspect, escort, range), armour, halving
function evShot(m, t, g = m) {
  const asp = arcOf(bearing(t, g.x, g.z)), d = distCm(g, t), side = arcOf(bearing(g, t.x, t.z));
  if (blocked(g, t)) return 0;
  let col = column50(t,asp) + range45(m,t,d,g)-Number(link62(m,g));
  if(m.faction==='eldar'||m.shadow5)col--;
  if(t.forge138)col++;const holo=t.holo&&!t.shieldsGone&&d>=15;if(holo&&!t.crit.holo)col++;
  col=clamp(col,0,4);
  let bomb41=0,pulse=0,fp = 0, ln = 0; for (const w of m.weapons) if ((w.fp || w.lance) && !w.fired && !(m.crit[mountOf(w)] > 0) && arcsOf(w).includes(side) && d <= w.range) { if(w.bomb)bomb41+=w.fp;else fp += w.fp || 0; ln += w.lance || 0;if(w.pulsar)pulse+=w.lance; }
  const hv = halves(m); fp = output(m,fp, hv); ln = output(m,ln, hv);
  return (bomb41?gunDice(output(m,bomb41,hv),col)*.5:0)+gunDice(fp, col) * pHit(facingArmour(t,asp)) + (ln*.5+(pulse?output(m,pulse,hv)*.375:0))*(holo?(d>30?2/3:5/6):1);
}
// what an enemy ship could throw at a spot next turn: the guns in range after it moves (70% of its speed: my pick),
// one broadside of the two, abeam column, shared among my ships it could reach
function evThreat(t, g) {
  const d = distCm(t, g), mv = speedM(t) / CM * .7, hv = crippled(t) ? 1 : 0; let L = 0, R = 0, o = 0, ln = 0, bomb41=0;
  for (const w of t.weapons) if ((w.fp || w.lance) && !(t.crit[mountOf(w)] > 0) && d <= w.range + mv) {
    if(w.bomb){bomb41+=w.fp;continue;} if (w.lance) { ln += w.lance; continue; }
    const a = arcsOf(w); if (a.length === 1 && a[0] === "left") L += w.fp; else if (a.length === 1 && a[0] === "right") R += w.fp; else o += w.fp;
  }
  return gunDice(halve(o + Math.max(L, R), hv), 2) * pHit(facingArmour(g,arcOf(bearing(g,t.x,t.z)))) + (bomb41?gunDice(halve(bomb41,hv),2)*.5:0)+ output(t,ln, hv) * .5;
}
function evScore(s, x, z, yaw) {
  const g = { ...s, x, z, yaw }, foes = G.ships.filter((t) => alive(t) && t.team !== s.team && !t.hulk && onTable(t));
  let gain = assaultPull(s, x, z) * 40, loss = 0, chase = 1e9;
  const reachS = Math.max(0, ...s.weapons.map((w) => (w.fp || w.lance) ? w.range : 0));
  for (const t of foes) {
    gain = Math.max(gain, evHits(t, evShot(s, t, g)));
    chase = Math.min(chase, distCm(g, t) - reachS);
    const share = 1 + G.ships.filter((q) => q !== s && q.team === s.team && alive(q) && distCm(t, q) <= 45).length;
    loss += evHits(s, evThreat(t, g)) / share;
  }
  let v = gain - .8 * loss - Math.max(0, chase) * .15;   // the enemy answers before you fire again: 0.8 (my pick)
  { let near = 1e9; for (const t of foes) near = Math.min(near, distCm(g, t)); v += docScore(s, x, z, near) * 1.5; }
  for (const sv of G.salvos) if (sv.team !== s.team) { const f = fwd(sv.yaw); if (segDist(sv.x, sv.z, sv.x + f[0] * 60 * CM, sv.z + f[1] * 60 * CM, x, z) < s.base + TR + .05) v -= evHits(s, sv.str * pHit(s.armor)); }
  v -= Math.max(0, Math.abs(x) - HW + 1) * 30 + (runPull(s, z) ? 0 : Math.max(0, Math.abs(z) - HD + 1) * 30); v += runPull(s, z) * shipPts(s) / 16;
  return v + Math.random() * .2;
}
// ---- the sharp mind (Claude, 2026-12-13): Normal's movement, but every volley is valued from its dice. The hits of a
// volley are counted exactly (binomial over the gunnery dice and the lances, mixed over every face of random
// firepower), taken through shields and Brace, and turned into victory points by the real thresholds: a capital ship
// scores 1/4 crippled and all destroyed, a squadron 1/4 at half lost and all when wiped out (victory.js). Damage short of
// a threshold keeps SHARP.wear of a hull point's share of the points. Crippling halves a ship's guns and killing removes
// them: that is worth SHARP.threat x the VP those guns could take from this fleet next turn (its real weapons, after
// it moves, against our most exposed ship), plus the older SHARP.guns x its points if that is set.
// globalThis.bfgMind = ["sharp", ...] picks it; globalThis.bfgSharp overrides the weights. No dice are rolled while it thinks.
const SHARP=Object.assign({wear:.2,guns:0,threat:2,move:0,risk:.5,brace:1,raid:.5,combo:.15,far:.7,cap:1,torp:1,lock:.1,crit:.5,boom:1,bold:.5,edge:1,flee:.5,reroll:.3,board:1,grip:.5,ram:0,dfire:0,dsafe:0,lead:.7,obj:1,run:.5},globalThis.bfgSharp);
// The weights adapt to the fleets: each weight is its base value plus, for every fleet feature k, the weight's own
// slope SHARP[name+'_'+k] x that feature, plus an optional per-faction offset SHARP[name+'@'+faction]; never below 0.
// Features (the fleets as mustered, per side): car / esc = share of points on carriers / escorts, lan = lances' share
// of the guns, spd = (average speed - 20) / 10, rng = (average longest gun - 45) / 30; e-prefixed, the enemy's.
// bold: late caution when ahead (+) or when behind (-); dfire: deploy into (+) or out of (-) first-turn range
const SHARP_SIGNED=['bold','dfire'];
const SHARP_F=['car','esc','lan','spd','rng','tor','prow','ecar','eesc','elan','espd','erng','etor','eprow'];
function sharpFleet(team){const c=(G.sharpF??={})[team];if(c)return c;
  const own=k=>{const ships=G.ships.filter(q=>q.team===k&&!q.hulk&&!q.fixed),pts=ships.reduce((a,q)=>a+shipPts(q),0)||1,n=ships.length||1;
    let fp=0,ln=0;for(const q of ships)for(const w of q.weapons){fp+=w.fp||0;ln+=(w.lance||0)*2}
    return {car:ships.filter(q=>q.weapons.some(w=>w.bays)).reduce((a,q)=>a+shipPts(q),0)/pts,esc:ships.filter(q=>q.escort).reduce((a,q)=>a+shipPts(q),0)/pts,
      lan:ln/((fp+ln)||1),spd:(ships.reduce((a,q)=>a+(q.speed||0),0)/n-20)/10,rng:(ships.reduce((a,q)=>a+Math.max(0,...q.weapons.map(w=>(w.fp||w.lance)?w.range||0:0)),0)/n-45)/30,
      tor:ships.filter(q=>q.weapons.some(w=>w.torp)).reduce((a,q)=>a+shipPts(q),0)/pts,prow:ships.filter(q=>(q.armorFront||q.armor)>q.armor).reduce((a,q)=>a+shipPts(q),0)/pts}};
  const a=own(team),b=own(1-team),f={...a};for(const k in b)f['e'+k]=b[k];return G.sharpF[team]=f}
// each team may fly its own weights (globalThis.bfgSharpT[team], set by the bench to pit tuned weights against a frozen
// copy); otherwise both read SHARP
function W(name,team){const S=globalThis.bfgSharpT?.[team]??SHARP;let v=S[name];if(SHARP_F.some(k=>S[name+'_'+k])){const f=sharpFleet(team);for(const k of SHARP_F)v+=(S[name+'_'+k]||0)*f[k]}
  // scenario (#), own faction (@) and enemy faction (!) factors, each learned from the id alone; see below
  const f=S[name+'@'+sharpFac(team)]||0,e=S[name+'!'+sharpFac(1-team)]||0;
  // the scenario multiplier: SHARP[name+'#'+scenario] = x scales this weight by e^x (0 = unchanged), learned per
  // scenario from its id alone, without reading the scenario's rules. The tuner keeps each weight's x summing to zero
  // over the scenarios it plays, so the weight itself is the common factor (geometric mean) across them all
  // Weights whose sign is a direction the rules don't settle (SHARP_SIGNED) take the scenario's x as an offset and may
  // go negative; every other weight is an amount whose sign the rules fix, scaled by e^x and floored at 0
  // The faction factors work the same way: log W = w + x(scenario) + f(our faction) + e(enemy faction), each factor's
  // offsets constrained by the tuner to sum to zero over the levels it trains on, so w is the common factor of them all.
  // the scenario factor is split by role: attacking a scenario doesn't teach defending it. name#scen:a is the attacker's,
  // name#scen:d the defender's (ATK() names the attacker; in symmetric scenarios the two simply learn alike). A weight
  // set from before the split has one name#scen, which then stands for both roles
  const sk=name+'#'+G.scen,x=(S[sk+(team===ATK()?':a':':d')]??S[sk]??0)+f+e;if(SHARP_SIGNED.includes(name))return v+x;if(x)v*=Math.exp(x);return Math.max(0,v)}
// a side's faction for the sharp weights: the faction of the list it mustered, by musterUnit's own rule (the list's fac,
// else Imperial or Chaos by the list's side), so allies, support ships and looted hulks don't decide it; else by team
function sharpFac(team){const c=(G.sharpFac??={})[team];if(c)return c;const L=LISTS[G.sharpLists?.[team]??G.build?.lists?.[team]?.list];
  const s=G.ships.find(q=>q.team===team&&!q.fixed&&q.faction);const _r=G.sharpFac[team]=L?(L.fac||(L.side?'chaos':'imperial')):s?.faction||(team?'chaos':'imperial');return _r}
function sharpShields(t){if(t.dead||t.shieldsGone||t.crit.spores)return 0;let n=cystPower62(t,t.shields+((hasUp(t,'kff')||hasUp(t,'kffBig'))&&t.fieldTurn!==G.turn?1:(t.fieldRoll||0)));for(const b of G.blasts)if(Math.hypot(b.x-t.x,b.z-t.z)<t.base+BM+.00001)n--;return Math.max(0,n-clouds47(t)-(t.spd?0:cloudsOn(t)))}
function sharpDist(dice,p,out=[1]){out=out.slice();for(let i=0;i<dice;i++){out.push(0);for(let j=out.length-1;j>=0;j--)out[j]=(1-p)*out[j]+(j?p*out[j-1]:0)}return out}
function sharpConv(a,b){const o=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)if(a[i])for(let j=0;j<b.length;j++)o[i+j]+=a[i]*b[j];return o}
function sharpMix(list){const o=[];for(const [w,pool] of list)pool.forEach((v,i)=>o[i]=(o[i]||0)+w*v);return o.map(v=>v||0)}
// firepower of one gun at range d as [fp, chance] pairs: every face of D6 / D3 firepower, heavy gunz close in (gunFP)
function sharpFP(w,d){if(w.fpD){const [n,sd,k]=w.fpD;let o=[[k,1]];for(let i=0;i<n;i++){const q=[];for(const [v,c] of o)for(let f=1;f<=(sd===3?3:6);f++)q.push([v+f,c/(sd===3?3:6)]);o=q}return o.map(([v,c])=>[Math.max(0,v),c])}
  return [[w.fpNear&&d<15?w.fpNear:w.fp||0,1]]}
// the hits one ship's batteries roll at column col and to-hit p, exactly, for guns gs at range d
function sharpGuns(q,gs,d,col,p,hv){let fps=[[0,1]];for(const w of gs){const f=sharpFP(w,d),n=[];for(const [a,c] of fps)for(const [b,e] of f)n.push([a+b,c*e]);fps=n}
  const by=new Map();for(const [v,c] of fps)by.set(v,(by.get(v)||0)+c);
  return sharpMix([...by].map(([v,c])=>{const fp=output(q,v,hv);return [c,fp?sharpDist(gunDice(fp,col),p):[1]]}))}
// the hits of one ship q at t from g (q's own place unless given): guns that bear now (fired=false) or guns in arc and
// within reach cm more than their range (a threat next turn)
function sharpShip(q,t,g,{now=true,reach=0,lock=q.order==='lock'}={}){
  const asp=arcOf(bearing(t,g.x,g.z)),d=distCm(g,t),side=arcOf(bearing(g,t.x,t.z));if(blocked(g,t))return [1];
  let col=column50(t,asp)+(reach?0:range45(q,t,d,g))-Number(link62(q,g));if(q.faction==='eldar'||q.shadow5)col--;if(t.forge138)col++;const holo=t.holo&&!t.shieldsGone&&d>=15;if(holo&&!t.crit.holo)col++;col=clamp(col,0,4);
  const gs=[],bomb=[];let ln=0;
  for(const w of q.weapons){if(!(w.fp||w.fpD||w.lance))continue;
    const ok=now?bears(q,w,t):!(q.crit[mountOf(w)]>0)&&(reach?true:arcsOf(w).includes(side))&&d<=w.range+reach;if(!ok)continue;
    if(w.bomb)bomb.push(w);else if(w.fp||w.fpD)gs.push(w);ln+=w.lance||0}
  const hv=halves(q),re=x=>lock?1-(1-x)*(1-x):x,ap=re(pHit(facingArmour(t,asp)));
  let pool=gs.length?sharpGuns(q,gs,d,col,ap,hv):[1];
  if(bomb.length)pool=sharpConv(pool,sharpGuns(q,bomb,d,col,re(.5*pHit(facingArmour(t,asp))),hv));
  const L=output(q,ln,hv);if(L)pool=sharpDist(L,re(.5)*(holo?(d>30?2/3:5/6):1),pool);
  return pool}
// the dice m's squadron would roll at t if ordered to fire on it now
function sharpVolley(m,t){let pool=[1];for(const q of m.unit||m.out||m.solo?crewFor(m,t):m.weapons.some(w=>bears(m,w,t))?[m]:[])pool=sharpConv(pool,sharpShip(q,t,q));return pool}   // a ship with no squadron (a fortress pulsar) fires alone
// VP (with the wear credit) t is worth standing at hp, or with `lost` of its squadron gone
// whose weights value a loss: the team the sharp mind is deciding for (set at each of its decisions), so its own
// losses and the enemy's are priced with the same weights; outside a decision, the side that would inflict it
function sharpBy(t){return G.sharpBy??1-t.team}
function sharpVP(t,hp,lost){
  if(t.escort){const sq=t.unit.ships,n=sq.length,p=sq.reduce((a,q)=>a+shipPts(q),0);return unitVP(p,n,lost,false)+lost*p/n*W('wear',sharpBy(t))}
  const p=shipPts(t);return (hp<=0?p:hp<=t.maxHp/2?p/4:0)+(t.maxHp-Math.max(0,hp))*p/t.maxHp*W('wear',sharpBy(t))}
// the chance a hit past the shields is saved: Brace 4+ (a Necron reactive hull 2+), else the reactive hull or
// Tyranid exo-plating (facSave)
const sharpSave=(t,braced)=>braced?(t.rh?5/6:.5):t.faction==='necrons'&&t.rh?(7-t.rh)/6:t.exo?.5:0;
// VP lost by t to a pool of hits, through its shields (and Brace), without the threat term
function sharpLoss(t,pool,brace=t.braced,bare=false){if(pool.length<2)return 0;const sh=bare?0:sharpShields(t),keep=1-sharpSave(t,!!brace);
  if(t.escort){const sq=t.unit.ships,up=sq.filter(q=>alive(q)),lost=sq.length-up.length,need=Math.max(1,sh+t.hp),now=sharpVP(t,0,lost);let v=0;for(let n=1;n<pool.length;n++)v+=pool[n]*(sharpVP(t,0,lost+Math.min(up.length,Math.floor(n*keep/need)))-now);return v}
  const now=sharpVP(t,t.hp,0);let v=0;
  for(let n=1;n<pool.length;n++){if(!pool[n])continue;const through=Math.max(0,n-sh);if(!through)continue;
    if(keep<1){const hull=sharpDist(through,keep);for(let k=1;k<hull.length;k++)v+=pool[n]*hull[k]*(sharpVP(t,t.hp-k,0)-now)}else v+=pool[n]*(sharpVP(t,t.hp-through,0)-now)}
  return v}
// what a ship's guns threaten: the most VP they could take from one of the other side's ships next turn, after it
// moves its full speed (any arc, broadsides one side at a time)
function sharpThreat(e){let best=0;const mv=speedM(e)/CM;
  for(const q of G.ships){if(!alive(q)||q.team===e.team||q.hulk||!onTable(q)||!!q.low!==!!e.low)continue;if(distCm(e,q)>mv+80)continue;
    const L=e.weapons.filter(w=>arcsOf(w).length===1&&arcsOf(w)[0]==='left'),R=e.weapons.filter(w=>arcsOf(w).length===1&&arcsOf(w)[0]==='right');
    const side=(L.reduce((a,w)=>a+(w.fp||w.lance||0),0)>=R.reduce((a,w)=>a+(w.fp||w.lance||0),0))?R:L,keep={...e,weapons:e.weapons.filter(w=>!side.includes(w))};
    best=Math.max(best,sharpLoss(q,sharpShip(keep,q,e,{now:false,reach:mv,lock:false}),false))}
  return best}
function sharpThreatOf(t){if(W('threat',sharpBy(t))<=0)return 0;return t.escort?t.unit.ships.filter(q=>alive(q)).reduce((a,q)=>a+sharpThreat(q),0):sharpThreat(t)}
// what t is worth to the side shooting it at hp / with `lost` of its squadron gone: VP, wear, and the guns taken away
function sharpWorth(t,hp,lost,thr){
  if(t.escort){const sq=t.unit.ships,n=sq.length,up=sq.filter(q=>alive(q)).length,gone=Math.max(0,lost-(n-up)),p=sq.reduce((a,q)=>a+shipPts(q),0);return sharpVP(t,0,lost)+gone*(p/n*W('guns',sharpBy(t))+(up?thr/up:0)*W('threat',sharpBy(t)))}
  const f=hp<=0?1:hp<=t.maxHp/2?.5:0,was=t.hp<=t.maxHp/2?.5:0;return sharpVP(t,hp,0)+Math.max(0,f-was)*(shipPts(t)*W('guns',sharpBy(t))+thr*W('threat',sharpBy(t)))}
// expected VP (and lasting value) a volley from m's squadron takes from t
function sharpValue(m,t){
  if(!alive(t)||t.hulk)return -1;
  const pool=sharpVolley(m,t);if(pool.length<2)return -1;
  const thr=sharpThreatOf(t),keep=1-sharpSave(t,!!t.braced);
  if(t.escort){const sq=t.unit.ships,up=sq.filter(q=>alive(q)),lost=sq.length-up.length,need=Math.max(1,sharpShields(t)+t.hp),now=sharpWorth(t,0,lost,thr);let v=0;
    for(let n=1;n<pool.length;n++)if(pool[n])v+=pool[n]*(sharpWorth(t,0,lost+Math.min(up.length,Math.floor(n*keep/need)),thr)-now);
    return v;}
  const sh=sharpShields(t),now=sharpWorth(t,t.hp,0,thr);let v=0,hits=0,kill=0;
  for(let n=1;n<pool.length;n++){if(!pool[n])continue;const through=Math.max(0,n-sh);if(!through)continue;
    const hull=keep<1?sharpDist(through,keep):[...Array(through).fill(0),1];
    for(let k=1;k<hull.length;k++)if(hull[k]){v+=pool[n]*hull[k]*(sharpWorth(t,t.hp-k,0,thr)-now);hits+=pool[n]*hull[k]*Math.min(k,t.hp);if(k>=t.hp)kill+=pool[n]*hull[k]}}
  return v+sharpAfter(t,hits,kill,m.team);
}
// what a volley's hull hits are worth beyond VP: each rolls a critical on a 6 (SHARP.crit x a hull hit's points), and a
// kill rolls 2D6 on the catastrophic table: 9-11 a plasma drive overload (half its starting hits in lance shots), 12 a
// warp drive implosion (all of them), on every ship within 3D6cm; its friends' losses count for us, ours against us
function sharpAfter(t,hits,kill,team){let v=W('crit',team)*hits/6*shipPts(t)/Math.max(1,t.maxHp);if(kill<.01||!W('boom',team))return v;
  const d3=[1];let p=[1];for(let i=0;i<3;i++)p=sharpConv(p,[0,1/6,1/6,1/6,1/6,1/6,1/6]);
  const shots=t.maxHp*(9/36*.5+1/36);let b=0;
  for(const q of G.ships){if(q===t||!alive(q)||q.hulk||!onTable(q)||!!q.low!==!!t.low)continue;const d=Math.max(0,(Math.hypot(q.x-t.x,q.z-t.z)-q.base)/CM);if(d>18)continue;
    let pin=0;for(let r=Math.ceil(d);r<p.length;r++)pin+=p[r]||0;if(!pin)continue;
    const loss=sharpLoss(q,sharpDist(Math.round(shots),.5),false)*pin;b+=q.team===t.team?loss:-loss}
  return v+kill*W('boom',team)*b}
// a move for the sharp mind: Normal's score, plus SHARP.move x (the best volley this ship alone could fire from the
// end position, in the same expected VP, less SHARP.risk x what the enemy could fire back at it there, shared among the
// friends it could also reach)
function sharpHits(s,h){const sh=sharpShields(s),through=Math.max(0,h-sh);if(!through)return 0;
  if(s.escort){const sq=s.unit.ships,up=sq.filter(q=>alive(q)).length,lost=sq.length-up,k=through/Math.max(1,sh+s.hp),lo=Math.floor(k),f=k-lo,w=n=>sharpVP(s,0,lost+Math.min(up,n));return (1-f)*w(lo)+f*w(lo+1)-w(0)}
  const lo=Math.floor(through),f=through-lo,w=n=>sharpVP(s,s.hp-n,0);return (1-f)*w(lo)+f*w(lo+1)-w(0)}
function sharpMove(s,x,z,yaw){G.sharpBy=s.team;const base=score(s,x,z,yaw)+sharpObj(s,x,z),mv=W('move',s.team);if(!mv)return base;
  const g={...s,x,z,yaw},tw=s.weapons.find(q=>q.torp&&q.loaded&&!disabled(s,q)),d0=t=>distCm(g,t);let gain=0,loss=0,tg=0;
  for(const t of G.ships){if(!alive(t)||t.team===s.team||t.hulk||!onTable(t)||!!t.low!==!!s.low)continue;
    gain=Math.max(gain,sharpLoss(t,sharpShip(s,t,g,{now:false})));
    if(tw&&d0(t)<=(s.faction==='tau'?84:60)&&(tw.allround||arcOf(bearing(g,t.x,t.z))==='front'||tw.wide120&&arcOf(bearing(g,t.x,t.z))!=='rear'))tg=Math.max(tg,sharpTorpV(s,g,t,tw));
    const share=1+G.ships.filter(q=>q!==s&&q.team===s.team&&alive(q)&&distCm(t,q)<=45).length;
    loss+=sharpHits(s,evThreat(t,g))/share}
  return base+mv*(gain+W('torp',s.team)*tg-sharpBold(s.team)*loss-sharpForced(s,g))}
// how much the sharp mind fears return fire this turn: SHARP.risk, less SHARP.bold x the share of the game gone when it
// is behind on VP (a side losing on the last turn has nothing to save), more of it when ahead (it plays safe)
function sharpBold(team){const r=W('risk',team),T=maxTurns();if(!isFinite(T))return r;let a=0,b=0;try{a=vp(team);b=vp(1-team)}catch{return r}
  const late=Math.min(1,G.turn/T),lead=Math.max(-1,Math.min(1,(a-b)/Math.max(100,a+b)));return Math.max(0,r*(1+W('bold',team)*late*lead))}
// the next turn this end position forces (every ship moves at least half its speed straight on, before any turn): off the
// table it counts as disengaged (a tenth of its points, a quarter crippled, and its guns gone: SHARP.edge x their value);
// across asteroids, a gas cloud or a rift it takes the hazard (SHARP.edge x about one and a half hits)
function sharpForced(s,g){const e=W('edge',s.team);if(!e||s.fixed)return 0;const f=fwd(g.yaw),d=speedM(s)/2,x=g.x+f[0]*d,z=g.z+f[1]*d;let c=0;
  if(!s.low&&!sharpExits(s)&&(Math.abs(x)>HW-s.base||Math.abs(z)>HD-s.base))c+=(crippled(s)?shipPts(s)/4:shipPts(s)/10)+sharpRank([s]);
  else if(!s.low&&terr().some(T=>['rocks','rift','gas','asteroids'].includes(T.kind)&&crossT(T,g.x,g.z,x,z,s.base)))c+=sharpHits(s,1.5);
  return e*c}
// disengaging, for the sharp mind: only a crippled capital ship, and only when what the enemy could take from it next
// turn (SHARP.flee x the sum of each enemy's best volley at it, from wherever it can move) outweighs what its own guns
// could take this turn. Never an undamaged ship: that is the cowardice that hands the enemy a tenth for nothing.
function sharpFlee(s){G.sharpBy=s.team;if(s.escort||!crippled(s)||s.fixed)return false;let danger=0;
  for(const e of G.ships){if(!alive(e)||e.team===s.team||e.hulk||!onTable(e)||!!e.low!==!!s.low)continue;const mv=speedM(e)/CM;if(distCm(e,s)>mv+90)continue;
    danger+=sharpLoss(s,sharpShip(e,s,e,{now:false,reach:mv,lock:false}),false)}
  return W('flee',s.team)*danger>sharpRank([s])+1}

// Brace for the sharp mind: the VP the 4+ saves keep from this volley, against half the squadron's guns on its next
// turn (SHARP.brace x its best volley from where it stands now)
function sharpBrace(t,by){G.sharpBy=t.team;const sq=mates(t).filter(alive),was=sq.map(q=>q.braced);
  const lose=sharpValue(by,t);sq.forEach(q=>q.braced=true);const keep=lose-sharpValue(by,t);sq.forEach((q,i)=>q.braced=was[i]);
  let guns=0;for(const q of sq){let best=0;for(const e of G.ships)if(alive(e)&&e.team!==t.team&&!e.hulk&&onTable(e)&&!!e.low===!!q.low)best=Math.max(best,sharpLoss(e,sharpShip(q,e,q,{now:false})));guns+=best}
  return keep>W('brace',t.team)*.5*guns}
// torpedoes for the sharp mind: the prey worth most in expected VP. Torpedoes ignore shields; the target's turrets (and
// touching allies') shoot down 1 in 2 unless they already tracked attack craft this phase; hits roll against the armour
// the salvo meets; a run longer than one turn is discounted by SHARP.far, other waves or salvos of ours on the same
// target add SHARP.combo each (not Orks), and a salvo whose line crosses a friend is never fired.
function sharpTorpV(m,g,t,w){G.sharpBy=m.team;const str=w.torp||0,sp=m.faction==='tau'?40:m.faction==='tyranids'?20:30,d=distCm(g,t);
  const {tv,blocked:bl,allies}=battery(t,'torp'),down=bl?0:(tv+Math.min(3,allies.length))*.5,through=Math.max(0,str-down);
  const others=t.faction==='orks'?0:G.waves.filter(q=>q.team===m.team&&q.goal?.ship===t&&strikes(q)).length+G.salvos.filter(q=>q.team===m.team&&q.str>0&&q.goal61===t).length;
  const hits=through*pHit(facingArmour(t,arcOf(bearing(t,g.x,g.z))))*(1-sharpSave(t,!!t.braced))*(1+W('combo',m.team)*others);
  return (ammo(m)==='boarding'?W('raid',m.team)*hits*shipPts(t)/Math.max(1,t.maxHp):sharpStrike(t,hits))*Math.pow(Math.min(1,W('far',m.team)),Math.max(0,Math.ceil(d/sp)-1))}
function sharpTorp(m,choices){const w=torpReady(m);if(!w)return null;let best=null;
  for(const t of choices){if(m.faction!=='tyranids'&&G.ships.some(o=>o!==m&&o.team===m.team&&alive(o)&&!!o.low===!!m.low&&!touching(o,m)&&segDist(m.x,m.z,t.x,t.z,o.x,o.z)<o.base+TR))continue;
    const v=sharpTorpV(m,m,t,w);if(!best||v>best.v)best={v,t}}
  return best&&best.v>0?best.t:null}
// special orders for the sharp mind. Squadrons are ordered by what their guns could take this turn (the biggest
// first), so a failed command check, which ends orders for the fleet, falls on the cheapest. Lock On is worth the VP its
// re-rolls add to the best volley from the straight-ahead position; the squadron gives up turning (Normal's move score,
// mv.bv - mv.sv) for it at SHARP.lock score points per VP.
function sharpRank(ms){let v=0;for(const q of ms){let b=0;for(const t of G.ships)if(alive(t)&&t.team!==q.team&&!t.hulk&&onTable(t)&&!!t.low===!!q.low&&distCm(q,t)<=90)b=Math.max(b,sharpLoss(t,sharpShip(q,t,q,{now:false})));v+=b}return v}
function sharpLock(ms,mv){G.sharpBy=ms[0].team;const st=mv.st;let gain=0;
  for(const t of G.ships){if(!alive(t)||t.team===ms[0].team||t.hulk||!onTable(t)||!!t.low!==!!ms[0].low)continue;let a=0,b=0;
    for(const q of ms){const g={...q,x:q.x+st.x-ms[0].x,z:q.z+st.z-ms[0].z,yaw:st.yaw??q.yaw};a+=sharpLoss(t,sharpShip(q,t,g,{now:false,lock:true}));b+=sharpLoss(t,sharpShip(q,t,g,{now:false,lock:false}))}
    gain=Math.max(gain,a-b)}
  return gain>0&&mv.sv>=mv.bv-W('lock',ms[0].team)*gain}
// the nova cannon for the sharp mind: every enemy it can aim at, in exact expected VP. The scatter die hits dead on with
// 5+; otherwise the shell moves kD6cm (k = 1, 2, 3 by range) in a random direction. Each ship then takes D6 hits if the
// hole lands on its base, 1 hit under the template; friends hit count against it at full value.
function sharpNova(s){if(!novaReady(s)||s.low)return null;let best=null;
  const d6p=[0,1/6,1/6,1/6,1/6,1/6,1/6],one=[0,1];
  for(const t of G.ships){if(!alive(t)||t.team===s.team||t.low||masked8(t)||doomed50(t))continue;
    const aim=novaAim(s,[t.x,t.z]);if(aim.why)continue;const L=aim.L/CM,k=L<=45?1:L<=60?2:3;
    let sc=[1];for(let i=0;i<k;i++)sc=sharpConv(sc,d6p);
    let v=dockBonus49(s,t)*.5;
    for(const q of G.ships){if(!alive(q)||q.low||!onTable(q)||q.phase137)continue;const ox=(q.x-aim.x)/CM,oz=(q.z-aim.z)/CM;if(Math.hypot(ox,oz)>k*6+5)continue;
      const R=(q.base+NOVA_R)/CM,H=(q.base+NOVA_HOLE)/CM;let ph=Math.hypot(ox,oz)<H?1/3:0,pp=Math.hypot(ox,oz)<R&&!ph?1/3:0;
      for(let r=k;r<sc.length;r++)if(sc[r]){let h=0,p=0;for(let a=0;a<24;a++){const d=Math.hypot(ox-r*Math.cos(a*Math.PI/12),oz-r*Math.sin(a*Math.PI/12));if(d<H)h++;else if(d<R)p++}ph+=2/3*sc[r]*h/24;pp+=2/3*sc[r]*p/24}
      if(!ph&&!pp)continue;const val=ph*sharpLoss(q,d6p)+pp*sharpLoss(q,one);v+=q.team===s.team?-val:val}
    if(!best||v>best.v)best={v,xy:[t.x,t.z]}}
  return best&&best.v>0?best.xy:null}
// the share of a squadron's firepower that is lances: the sharp mind fires batteries first, so their blast markers
// strip shields before the lances (which shields stop just the same) choose their targets
function sharpLanceShare(u){let fp=0,ln=0;for(const q of u.ships)if(alive(q))for(const w of q.weapons){fp+=w.fp||0;ln+=(w.lance||0)*2}return ln/((fp+ln)||1)}
// a commander's re-roll for the sharp mind (Brace keeps Normal's rule: always): spent when the chance it passes x what
// this squadron's guns could take this turn beats SHARP.reroll x the fleet's average squadron, scaled by the turns left
// per re-roll left, so a re-roll is saved for a bigger moment early and spent late
function sharpReroll(s,ld,left){G.sharpBy=s.team;let p=0;for(let a=1;a<=6;a++)for(let b=1;b<=6;b++)if(a+b<=ld)p+=1/36;
  const units=G.units.filter(u=>u.team===s.team&&u.ships.some(alive)),avg=units.reduce((a,u)=>a+sharpRank(u.ships.filter(alive)),0)/Math.max(1,units.length);
  const T=maxTurns(),turns=isFinite(T)?Math.max(1,T-G.turn+1):3;
  return p*sharpRank(mates(s).filter(alive))>=W('reroll',s.team)*avg*turns/Math.max(1,left)}
// ---- the sharp mind's close actions and set-up: boarding, ramming, teleport raids, deployment, salvo lead, objectives
// the VP a pool of hits takes from t with no shields (rams, boarding damage)
const sharpBare=(t,pool)=>sharpLoss(t,pool,false,true);
// boarding, exactly: each side rolls a D6 (Tyranids the better of two, Dark Eldar +1, a Fortress 0) plus boardMods; the
// loser takes the difference in hull hits and both check BOARD_CRIT for a critical; a draw grapples both ships (neither
// fires nor moves: SHARP.grip x both ships' guns). Re-rolls are ignored. Worth it when SHARP.board x that beats the guns
// the boarding ship gives up this turn.
function sharpBoardOdds(a,d){const td=troop(d,a,d.hp+(d.sentry?4:0))+(d.lockWith?0:(crippled(d)&&!hasUp(d,'drive62')?Math.ceil(d.turrets/2):d.turrets)),ta=boardStrength([a],d),{ma,md}=boardMods(a,d,[a],ta,td);
  const die=s=>s.fortress?[1]:s.faction==='tyranids'?[0,1,3,5,7,9,11].map(x=>x/36):s.shadow5?[0,0,1,1,1,1,1,1].map(x=>x/6):[0,1,1,1,1,1,1].map(x=>x/6);
  const A=die(a),D=die(d),out=new Map();for(let i=0;i<A.length;i++)if(A[i])for(let j=0;j<D.length;j++)if(D[j]){const k=i+ma-(j+md);out.set(k,(out.get(k)||0)+A[i]*D[j])}return out}
function sharpBoard(m,t){G.sharpBy=m.team;let v=0;const pv=q=>shipPts(q)/Math.max(1,q.maxHp),one=k=>[...Array(k).fill(0),1];
  for(const [k,p] of sharpBoardOdds(m,t)){if(!k){v-=p*W('grip',m.team)*(sharpRank([m])+sharpRank([t]))*.5;continue}
    const n=Math.min(4,Math.abs(k)),[cw,cl]=BOARD_CRIT[n]??[7,0],pc=x=>x>6?0:(7-x)/6;
    if(k>0)v+=p*(sharpBare(t,one(Math.abs(k)))+W('crit',m.team)*(pc(cl)*pv(t)-pc(cw)*pv(m)));
    else v-=p*(sharpBare(m,one(Math.abs(k)))+W('crit',m.team)*(pc(cl)*pv(m)-pc(cw)*pv(t)))}
  return W('board',m.team)*v>sharpRank([m])}
// ramming on All Ahead Full: pass the Ld test on 1-3D6 by size, then the rammer's dice (its starting hits) against the
// armour it meets and the target's back (all its starting hits head on, half otherwise) against the rammer's prow, no
// shields. Worth it when SHARP.ram x the VP taken beats the VP lost (and, to burn for it, half the squadron's guns:
// All Ahead Full halves firepower).
function sharpRam(s,t,burn=false){G.sharpBy=s.team;const n=sizeOf(t)<sizeOf(s)?3:sizeOf(t)>sizeOf(s)?1:2,ld=hasUp(s,'goff73')?99:Math.max(ldNow(s),undivLd(s))-slaNear(s);
  let p=[1];for(let i=0;i<n;i++)p=sharpConv(p,[0,1/6,1/6,1/6,1/6,1/6,1/6]);let pass=0;for(let v=0;v<p.length;v++)if(v<=ld)pass+=p[v]||0;
  const side=arcOf(bearing(t,s.x,s.z)),head=side==='front',dice=s.cls==='brute'?4:s.maxHp,back=head?t.maxHp:Math.ceil(t.maxHp/2);
  const gain=sharpBare(t,sharpDist(dice,pHit(facingArmour(t,side)))),loss=sharpBare(s,sharpDist(back,pHit(facingArmour(s,'front'))));
  return pass*(W('ram',s.team)*gain-loss)-(burn?.5*sharpRank(mates(s).filter(alive)):0)>0}
// All Ahead Full to ram, for the sharp mind: when the ship dead ahead within its burn is worth ramming (sharpRam)
function sharpRamAhead(s){const t=ramTarget(s);return !!t&&t.team!==s.team&&sharpRam(s,t,true)}
// a teleport raid: one roll on the critical table, worth SHARP.raid of a hull hit's points on the target
function sharpPortV(t){return W('raid',sharpBy(t))*shipPts(t)/Math.max(1,t.maxHp)+(t.escort?sharpHits(t,1):0)}
// deployment: Normal's spacing and flank terms, plus SHARP.dfire x the best volley this unit could fire after one
// move at what the enemy has already placed, less SHARP.dsafe x what that enemy could fire back after its move
function sharpDeploy(u,L){G.sharpBy=u.team;const team=u.team;let fire=0,back=0;if(!W('dfire',team)&&!W('dsafe',team))return 0;
  for(const sp of L.spots){const s=sp.s||u.ships[L.spots.indexOf(sp)];if(!s)continue;const g={...s,x:sp.x,z:sp.z,yaw:L.yaw},mv=speedM(s)/CM;
    for(const t of G.ships){if(t.off||t.team===team||!alive(t)||t.hulk||!!t.low!==!!s.low)continue;
      fire=Math.max(fire,sharpLoss(t,sharpShip(s,t,g,{now:false,reach:mv,lock:false})));
      back+=sharpLoss(g,sharpShip(t,g,t,{now:false,reach:speedM(t)/CM,lock:false}),false)}}
  return W('dfire',team)*fire-W('dsafe',team)*back}
// where to aim a torpedo salvo: where the target will be. A salvo that reaches it inside this ordnance phase needs no
// lead; one that won't is aimed SHARP.lead x the target's full move ahead along its heading.
function sharpLead(m,t){G.sharpBy=m.team;const sp=(m.faction==='tau'?40:m.faction==='tyranids'?20:30),d=distCm(m,t);if(d<=sp)return [t.x,t.z];
  const f=fwd(t.yaw),k=Math.min(1.5,W('lead',m.team))*(t.moved?0:speedM(t));return [t.x+f[0]*k,t.z+f[1]*k]}
// objectives: the scenario's own target priorities (dockBonus49) count SHARP.obj times, and an enemy that scores by
// leaving the table (a runner, cargo, a rescue) is worth (1 + SHARP.obj) times its VP to stop; our own runner gains
// SHARP.run x its points x the share of the table it closes toward its exit this move
const sharpExits=s=>runner(s)||cargoShip(s)||!!s.rescue;
function sharpObj(s,x,z){if(!runner(s))return 0;return W('run',s.team)*shipPts(s)*(runPull(s,z)-runPull(s,s.z))/(2*HD)}
// attack craft for the sharp mind: each legal mix of the carrier's bays against each enemy it could reach, in expected
// VP. Bombers' hits go through no shields (sharpHits less the shields), assault boats are raids worth SHARP.raid of a
// hull hit each, a strike that lands a turn later is discounted by SHARP.far per turn, and an enemy that other waves
// or salvos of ours already hit this turn splits its turrets (SHARP.combo; never Orks, whose turrets do not split).
// Fighters held back (Normal's intercept/CAP) are worth SHARP.cap x the hits the enemy's striking waves would land.
function sharpStrike(t,h){if(h<=0)return 0;const sh=sharpShields(t);return sharpHits(t,h+sh)}
function sharpWave(m,sq,t){G.sharpBy=m.team;const w={team:m.team,from:m,low:!!m.low,x:m.x,z:m.z,sq};
  const {tv,blocked:bl,allies}=battery(t,'craft'),needs=bl?[]:Array(tv).fill(turNeed(t,w)).concat(allies.slice(0,3).map(q=>turNeed(q,w)));
  const cap=G.waves.filter(q=>q.cap===t).length,el=m.faction==='eldar'||!!m.shadow5,ar=thinArmour(t);
  const mk=s=>s.map((k,i)=>hawk(m)?(tv>=3||ar>=6?'A':'B'):k);
  const all=sortie(mk(sq),cap,needs,tv,ar,el),bomb=sortie(mk(sq).map(k=>k==='A'?'F':k),cap,needs,tv,ar,el),boats=Math.max(0,all-bomb);
  const others=t.faction==='orks'?0:G.waves.filter(q=>q.team===m.team&&q.goal?.ship===t&&strikes(q)).length+G.salvos.filter(q=>q.team===m.team&&q.str>0&&Math.hypot(q.x-t.x,q.z-t.z)<30).length;
  const keep=1-sharpSave(t,!!t.braced),turns=Math.max(1,Math.ceil(distCm(m,t)/flySpeed(sq.find(k=>k!=='F')||'B',m)));
  return (sharpStrike(t,bomb*keep*(1+W('combo',m.team)*others))+W('raid',m.team)*boats*shipPts(t)/Math.max(1,t.maxHp))*Math.pow(Math.min(1,W('far',m.team)),turns-1)}
function sharpLaunch(m,foe){G.sharpBy=m.team;const presets=PRESETS(bayN(m),m),here=q=>!!q.low===!!m.low;
  const foes=G.ships.filter(t=>!t.phase137&&t.team===foe&&alive(t)&&!t.hulk&&onTable(t)&&here(t)&&distCm(m,t)<=90);
  let best=null;for(const sq of presets){if(!strikes({sq,from:m}))continue;for(const t of foes){const v=sharpWave(m,sq,t);if(!best||v>best.v)best={v,sq,goal:{ship:t}}}}
  const raids=G.waves.filter(w=>w.team===foe&&here(w)&&strikes(w)&&!w.cap);
  if(raids.length&&presets[0]&&!strikes({sq:presets[0],from:m})){let c=0;
    for(const w of raids){const near=G.ships.filter(q=>q.team===m.team&&alive(q)&&here(q)).sort((a,b)=>Math.hypot(a.x-w.x,a.z-w.z)-Math.hypot(b.x-w.x,b.z-w.z))[0];if(near)c+=sharpStrike(near,w.sq.filter(k=>k!=='F').length*(7-thinArmour(near))/6)}
    if(W('cap',m.team)*c>(best?.v||0)){const sq=presets[0],goal=aiGoal({team:m.team,from:m,low:!!m.low,x:m.x,z:m.z,sq});if(goal)return {sq,goal}}}
  return best&&best.v>0?best:null}
// the bench: AI against AI at frame speed, both minds, sides swapped each game; globalThis.bfgBench = { left: 20 }
function benchDone(mine, theirs) { aftermath(mine,theirs);
  if(!globalThis.bfgBench&&!G.auto&&/VICTORY/.test(G.result)){if(mine<theirs)medal("sacrifice");solo(G,LISTS);medal("admiral");if(G.scen==="docks"&&ATK()===0)medal("yards");try{page.moment(SC().name+" · "+G.result,8,3)}catch{}}
  const B = globalThis.bfgBench; if (!B) return;
  (B.results ??= []).push(`${G.scen} ${G.result}: ${G.resultSub} · fortress ${G.ships.filter((q) => q.fortress).map((q) => `${q.hp}hp${q.dead ? " dead" : ""}`).join(",")} · shots ${G.mdsShots ?? 0} charges ${G.mdsCharges ?? 0} disrupts ${G.mdsDis ?? 0}`);
  const m = globalThis.bfgMind ?? ["heur", "heur"], T = globalThis.bfgThink ?? { ms: [0, 0], n: [0, 0] };
  (B.games ??= []).push({ imp: m[0], chaos: m[1], vpImp: mine, vpChaos: theirs, turns: Math.min(G.turn,maxTurns()),novas50:G.novas50||0,boss51:G.boss51||0,atk:G.atk,mode:G.mode,objectives:G.scen==="docks"?{...dock.report(G),arrived:G.ships.filter(q=>q.dockCost&&!q.unit.reserve).length,reserveHull:G.ships.reduce((n,q)=>n+(q.dockCost?q.maxHp-q.hp:0),0),evac:G.ships.filter(q=>q.dockCost&&q.disengaged).length,attackExit:G.ships.filter(q=>q.team===G.atk&&q.disengaged).length,attackDead:G.ships.filter(q=>q.team===G.atk&&q.dead).length}:null, msPerMove: [T.ms[0] / Math.max(1, T.n[0]), T.ms[1] / Math.max(1, T.n[1])] });
  globalThis.bfgThink = null;
  if (--B.left > 0) globalThis.bfgMind = [m[1], m[0]]; else B.done = true;
}
// the rest of a squadron hold their places on the lead, as the lead turned
async function complete43(s,p,ai){
 for(let k=0;k<10;k++){await moveShip(s,p);if(s.moved||!alive(s)||G.phase==='over')break;p=ai?bestMoves(s).best:pathFor(s,s.x,s.z)}
}
async function follow(lead, old, ms) {
  const fo = fwd(old.yaw), ro = right(old.yaw), fn = fwd(lead.yaw), rn = right(lead.yaw);
  for (const m of ms) {
    if (m === lead || m.moved || !alive(m)) continue;
    const dx = m.x - old.x, dz = m.z - old.z, a = dx * fo[0] + dz * fo[1], sd = dx * ro[0] + dz * ro[1];
    const tx = lead.x + fn[0] * a + rn[0] * sd, tz = lead.z + fn[1] * a + rn[1] * sd;
    let p = pathFor(m, tx, tz); if (!p.valid || p.off) p = pathFor(m, lead.x, lead.z);
    const danger=risk104(m,p);
    if(danger){const alt=bestMoves(m).best;if(alt?.valid&&!alt.off&&risk104(m,alt)<danger)p=alt;}
    await complete43(m,p,true); await sleep(.12); if (over()) return;
  }
}
const enemyTurn = () => aiTurn(1);
// the table's mind plays a whole turn for a side: Chaos always, your fleet too in AI v AI
// Shared rounds. Pending casualties never change activation eligibility.
function hullBoxes(hp,max,loss){
 const n=Math.min(hp,Math.max(0,loss||0));
 return '■'.repeat(hp-n)+'☒'.repeat(n)+'□'.repeat(Math.max(0,max-hp));
}
function hullTrack(s){return hullBoxes(s.hp,s.maxHp,G.pending?.get(s)?.loss)}
function aaShadow(t){
  if(!G.pending||t.dead)return t;
  if(!G.pending.has(t))G.pending.set(t,{...t,...(t.cls==='levi96'?{weapons:t.weapons.map(w=>({...w}))}:{}),old54:{...t.crit},crit:{...t.crit},loss:0});
  return G.pending.get(t);
}
function hullLoss(t,n,raid=false,source=null){if(t.phase137)return;const q=aaShadow(t);
 if(G.quest4===9&&cargo4(t)&&!t.team&&!t.dead&&n>0){const left=t.hp-(q===t?0:q.loss);if(left>0&&n>=left){t.colonyRaid=raid;t.colonyBy=(source?.from||source)?.team}}
 if(q===t){if(n>0&&t.entryHp23!=null)t.freshDamage23=true;t.hp=Math.max(0,t.hp-n);shock963(t)}else q.loss+=n;}
async function settleAA(){
 const entries=[...G.pending],wrecks=G.pending.wrecks||[];G.pending=null;
 const results=entries.map(([s,p])=>{const was=crippled(s);
 // Preserve old repairs. A queued hit only adds the change, not the original stack.
 for(const k of Object.keys(p.old54||{}))if(typeof p.old54[k]==='number'&&typeof p.crit[k]==='number')p.crit[k]=Math.max(0,(s.crit[k]||0)+p.crit[k]-p.old54[k]);if(p.alert48&&G.alert)G.alert[s.team]=Math.min(5,G.alert[s.team]+p.alert48);if(p.loss>0&&s.entryHp23!=null)s.freshDamage23=true;if(p.magLost){s.torpBuy=null;s.loadPick=0;}if(s.cls==='levi96')Object.assign(s,{weapons:p.weapons.map((w,i)=>({...w,loaded:s.weapons.find(q=>q.name===w.name&&q.arc===w.arc)?.loaded,fired:s.weapons.find(q=>q.name===w.name&&q.arc===w.arc)?.fired})),shields:p.shields,turrets:p.turrets});Object.assign(s,{crit:p.crit,bridge:p.bridge,shieldsGone:p.shieldsGone,hp:Math.max(0,s.hp-p.loss)});if(p.commandLost79||s.hp<=0)lose79(s);return {s,was,n:p.loss,source:p.source||s,weapon:p.finisher};});
 for(const {s} of results)shock963(s);for(const {s} of results)if(s.crit.spray)await bleed(s);
 for(const {s,was,n,source,weapon} of results)if(n&&!s.dead){say(`${s.name} takes ${n} pending damage`,`${s.hp} hull remaining`);float(s,`−${n} HULL`,'#ff915a');await afterDamage(s,source,{dmg:n},was,weapon);}
 for(const [t,by] of wrecks)if(t.hulk&&!t.gone)await catastrophe(t,by,true);
}
function aaLive(u,moving){return u.ships.filter(s=>alive(s)&&!s.aaLock&&!s.lockWith&&(!moving||!s.moved));}
function roundRanks(){
 const ranks=new Map(),sum=[0,0],counts=[0,0];
 for(const u of G.units){const members=u.ships.filter(alive);if(!members.length)continue;
 const ld=Math.max(...members.map(s=>s.ld-s.bridge)),hp=u.escort?u.ships.reduce((n,s)=>n+s.maxHp,0):Math.max(...members.map(s=>s.maxHp));
 const i=ld+10-hp-members.filter(crippled).length;
 ranks.set(u,{u,ld,i,tie:Math.random(),adm:G.cmd[u.team]?.ld||0});sum[u.team]+=i;counts[u.team]++;
 }
 const avg=sum.map((v,k)=>Math.round(10*v/Math.max(1,counts[k]))),gap=Math.abs(avg[0]-avg[1]),edge=gap<5?-1:avg[0]>avg[1]?0:1;
 return {ranks,edge,gap,extra:gap<15?0:Math.ceil(counts[edge]/(gap<30?3:2))};
}
async function activationPass(moving){
 const phase=moving?'move':'shoot';G.activationPhase=phase;
 let units=G.units.filter(u=>aaLive(u,moving).length);
 const {ranks,edge,gap,extra}=G.roundRanks;
 const initiative=u=>ranks.get(u)?.i??0;
 if(G.mode===2)units=units.map(u=>ranks.get(u)).sort((a,b)=>(moving?1:-1)*(a.i-b.i||a.ld-b.ld||a.adm-b.adm||a.tie-b.tie)).map(r=>r.u);
 let bonus=G.mode===3?extra:0,opening=-1;
 if(G.mode===3&&edge>=0&&units.some(u=>u.team===0)&&units.some(u=>u.team===1)){
 const first=isAI(edge)?!moving:await ask({title:'Initiative edge · '+phase,body:'Gap '+(gap/10).toFixed(1)+' · '+bonus+' extra dice\nChoose the first activation.',yes:'ME FIRST',no:'ENEMY FIRST'});
 opening=first?edge:1-edge;
 }
 while(units.length&&G.phase!=='over'){
   const pool=units.filter(u=>u.team===edge);if(!pool.length)bonus=0;
   const roll=Math.floor(Math.random()*(units.length+bonus));
   const forced=opening>=0;
   const unitPick=G.mode===2?units[0]:forced?units.find(u=>u.team===opening):units[roll]||pool[Math.floor(Math.random()*pool.length)];opening=-1;
   const pick=units.indexOf(unitPick),side=unitPick.team;
   if(!forced&&bonus&&side===edge&&units.length>pool.length){
     const skip=isAI(side)?moving:await ask({title:'Pass this draw?',body:bonus+' spare dice · keep every activation',yes:'PASS',no:'ACT NOW'});
     if(skip){bonus--;continue;}
   }
   G.actor=side;G.aaChoices=G.mode===2?[units[0]]:units.filter(u=>u.team===side);
   let unit=units[pick];
   if(isAI(side)){
     G.aaUnit=unit;G.phase='enemy';G.busy=true;
     say(`${winName(side)} · ${unit.name}`,moving?'Move':'Shoot');await aiTurn(side,phase);
   }else{
     G.aaUnit=unit;G.phase=phase;G.busy=false;G.head=null;G.aim=false;G.undo=null;
     G.sel=G.ships.indexOf(aaLive(unit,moving)[0]);
     say(`${G.mode===2?'Initiative '+initiative(unit):'Your draw'} · ${unit.name}`,G.mode===2?'Activate this unit only':'Tap a ready unit to switch before acting');
     if(!moving&&G.aaUnit.ships.some(f=>f.mds===3)){G.sel=G.ships.findIndex(f=>f.unit===G.aaUnit&&f.mds===3);G.aim='mds';say('Blackstone ready','Tap the bearing or end unit to auto-aim');}
     await new Promise(r=>G.aaDone=r);G.aaDone=null;unit=G.aaUnit;
     if(!moving)for(const f of unit.ships)if(alive(f)&&f.mds===3){G.busy=false;await mdsFire(f,mdsBest(f));}G.busy=true;
     if(moving)for(const s of aaLive(unit,true)){const v=fwd(s.yaw),d=moveRules(s).min;await complete43(s,pathFor(s,s.x+v[0]*d,s.z+v[1]*d),false);}
   }
   if(!moving)await starPulse(side,unit);
   G.sel=-1;G.undo=null;G.aim=false;G.head=null;G.aaUnit=null;G.aaChoices=null;G.aaCommitted=false;
   units=units.filter(u=>u!==unit&&aaLive(u,moving).length);
 }
}
async function aaBattle(){
 const game=G;
 while(G===game&&G.phase!=='over'){
  G.busy=true;G.phase='enemy';G.failed=[false,false];G.pending=new Map();G.rams=[];G.resolving=false;
  await turnStart();
  for(const s of G.ships){s.aaLock=false;s.orbitA=0;s.ram=null;s.braceTried.clear();s.order=null;s.aaf=0;s.prevOrder=null;s.moved=!!s.fixed||!!s.lockWith;}
  for(const team of [G.first,1-G.first]){G.actor=team;await reinforce(team);await mdsStart(team);regroup(team);await facTurn(team);
  for(const q of G.ships)if(q.team===team&&alive(q)&&q.fixed&&!q.lockWith&&!q.fortress&&!ambushed(q)){
    if(q.hp<=2&&G.ships.some(t=>alive(t)&&t.team!==team&&distCm(t,q)<30)&&!G.failed[team]){
      const brace=isAI(team)?q.hp===1:await ask({braceTarget:q,title:q.name+' · Incoming fire',body:'Brace now? Half firepower until shared End.',yes:'BRACE',no:'DECLINE'});
      if(brace){q.moved=false;await brace54(q);q.moved=true;continue}
    }
    if(!isAI(team)&&!G.failed[team]&&needsLoad46(q)&&!await ask({title:q.name+' · Reload?',body:'Failure stops further special orders this round.',yes:'RELOAD',no:'SKIP'}))continue;
    fixedReload(q);
  }
  for(const s of G.ships)if(s.team===team&&s.hulk&&!s.gone)await drift(s);}
  G.roundRanks=roundRanks();G.actor=G.first;G.phase='ordnance';await ordnancePhase();
  await activationPass(true);if(G.daemons66)await daemonMove66();if(G!==game||G.phase==='over')return;
  for(const i of [0,1]){G.actor=i;await disengageTests(i);}
  await shootGifts(0);await shootGifts(1);await activationPass(false);if(G!==game||G.phase==='over')return;
  G.phase='ordnance';G.actor=1-G.first;await ordnancePhase();
  G.phase='end';G.resolving=true;G.busy=true;
  for(const [a,b] of G.rams)await ramHit(a,b);
  for(const i of [0,1]){G.actor=i;await teleports(i);}
  // Existing fires & damage get the first try before this round lands.
  await service54(true);
  await settleAA();
  await settleBoards();
  for(const s of G.ships)s.aaLock=false;
  await service54(false);
  pruneGrapples61();
  for(const team of [G.first,1-G.first])await close54(team);
  G.resolving=false;if(over())return;if(++G.turn>maxTurns())return finish();G.first=1-G.first;
 }
}
const doomed50=t=>(G.pending?.get(t)?.loss||0)>=t.hp;
function focus52(team){
 if(G.scen!=='docks'||team!==ATK())return;
 let need=dock.report(G).need;
 for(const q of G.ships)if(q.dockCost&&(q.dead||doomed50(q)))need-=q.dockCost;
 G.yard56=null;let bestY=-Infinity;
 for(const t of G.ships)if(t.dockTarget&&alive(t)&&!doomed50(t)){
  let n=(t.flag963&&!hurt(t)?6:0)+(t.dockStation?16:0)+Number(t.dockRole==='station')*5-(t.hp-(G.pending?.get(t)?.loss||0))*1.4-shieldsNow(t)*2;
  for(const m of G.ships)if(m.team===team&&alive(m)&&!blocked(m,t))n+=Math.max(0,45-distCm(m,t))*.08;
  if(n>bestY){bestY=n;G.yard56=t}
 }
 G.intercept52=null;if(need<=0)return;
 let best=-Infinity;
 for(const t of G.ships)if(t.dockCost&&alive(t)&&!doomed50(t)){
  let n=(t.dockCost>=need?12:0)+Math.min(need,t.dockCost)*.025-2*(t.hp-(G.pending?.get(t)?.loss||0))-shieldsNow(t);
  for(const m of G.ships)if(m.team===team&&alive(m)&&!blocked(m,t))n+=Math.max(0,45-distCm(m,t))*.06;
  if(n>best){best=n;G.intercept52=t}
 }
}
function dockBonus49(m,t){if(t.phase137)return -999;if(G.convoy98&&m.team===ATK()&&t.transport)return 35;if(G.pk&&t===G.pk&&m.team===DEF())return 100;
 if(G.scen==='spaceport'&&t===G.port65)return doomed50(t)?-90:40;
 if(G.scen==='breaker'&&m.team===ATK()&&t.unit?.barrier58)return doomed50(t)?-90:38;
 if(G.scen!=='docks'||m.team!==ATK())return 0;
 if(doomed50(t))return -90;
 const left=t.hp-(G.pending?.get(t)?.loss||0);
 if(t.dockTarget&&t.escort&&!shieldsNow(t))return 54;
 if(t===G.yard56)return globalThis.bfgBench?.stationFirst&&t.dockStation?85:49;
 if(t.dockTarget)return 30+(!shieldsNow(t)?6:0)+Math.max(0,6-left);
 if(!t.dockCost)return 0;
 if(t===G.intercept52)return G.turn<4?39:62;
 return G.intercept52?Math.min(42,15+t.dockCost*.05+Math.max(0,6-left)*3):0
}
async function aiTurn(team,pass,resume) {
  const foe = 1 - team, NM = winName(team);
  if(!pass&&!resume){
  G.phase = "enemy"; G.actor = team; G.failed = [false, false]; G.undo = null; G.sel = -1;
  if(G.echo&&team===ATK())await revealEcho(true);
  if (isAI(team)) { await reinforce(team); if (over()) return; await mdsStart(team); if (over()) return; }
  if (G.exe76||(G.iy||G.scen === "assault")) { await lowPhase(team); if (over()) return; }
  for (const s of G.ships) { s.braceTried.clear(); if (s.team === team) { s.order = null; s.prevOrder = null; s.aaf = 0; s.moved = !!s.lockWith || held(s) || lowHeld(s) || !!s.fixed; fixedReload(s); s.ram = null; } }
  regroup(team); await facTurn(team);
  say(`Turn ${G.turn}: ${NM} moves.`, doctrine(team) === "def" ? "Outnumbered in bombers · screen the fleet" : "press the attack"); play("clank", .7, .8);
  for (const s of G.ships) if (s.team === team && s.hulk && !s.gone) { await drift(s); if (over()) return; }
  }
  if(pass!=="shoot"){
  const bodies = []; for (const u of G.units) if (u.team === team&&(!pass||u===G.aaUnit)) { const main = u.ships.filter((m) => alive(m) && !m.out); if (main.length) bodies.push(main); for (const m of u.ships) if (alive(m) && m.out) bodies.push([m]); }
  if(mindOf(team)==='sharp'&&!pass)bodies.sort((a,b)=>sharpRank(b)-sharpRank(a));
  // a played-forward copy picks up at the squadron being decided, in the real loop's order
  if(resume){const by=new Map(bodies.map(b=>[G.ships.indexOf(b[0]),b]));bodies.length=0;for(const id of resume.order)if(by.has(id))bodies.push(by.get(id))}
  const order=bodies.map(b=>G.ships.indexOf(b[0]));
  for (const [bi,ms0] of bodies.entries()) {
    const ms = ms0.filter((m) => !m.aaLock&&!m.lockWith && !held(m) && !lowHeld(m) && !m.fixed); if (!ms.length) continue;
    focus52(team);const lead = ms[0]; G.sel = G.ships.indexOf(lead);forkSeed('m'+team+'/'+G.sel);
    if(resume?.force&&resume.force.id===G.ships.indexOf(ms0[0])){const old={x:lead.x,z:lead.z,yaw:lead.yaw};await applyPick(lead,ms,old,resume.force);if(over())return;continue}
    const near = Math.min(...G.ships.filter((t) => t.team === foe && alive(t)).map((t) => distCm(lead, t)));
    if(pass&&G.mode&&canOrder(lead)&&order43(lead,'brace')&&near<=35&&(lead.rh||!lead.escort&&lead.hp<=3||lead.escort&&near<=12&&ms.length<=2))await brace54(lead);
    const f = fwd(lead.yaw), far = speedM(lead) + 24 * CM, ex = lead.x + f[0] * far, ez = lead.z + f[1] * far;
    if (!(G.pk&&team===DEF()) && order43(lead,"aaf") && !(doctrine(team) === "def" && ms.some(m=>m.weapons.some(w=>w.bays))) && canOrder(lead) && !lead.crit.drive && (near > 60 || mindOf(team)==='sharp' && !lead.spd && !lead.cool102 && sharpRamAhead(lead)) && !ms.some(unsafeSprint104) && ms.every((m) => !m.crit.engine) && Math.abs(ex) < HW - .5 && Math.abs(ez) < HD - .5 && !terr().some((T) => (isRocks(T) || T.kind === "rift") && crossT(T, lead.x, lead.z, ex, ez, lead.base + .1))) {
      if (await command(lead, "ALL AHEAD FULL")) {
        await declareRam(lead);
        const nec = lead.faction === "necrons", r = thrustDice(lead,ms), v = r.reduce((a, b) => a + b, 0) * (nec ? 10 : 1); for (const m of ms) { m.order = "aaf"; m.aaf = v; }
        G.log[0].sub = `${r.length}D6: ${r.join(" ")} · ${v}cm more`;
        for (const m of ms) { const g = fwd(m.yaw); await complete43(m,pathFor(m,m.x+g[0]*20,m.z+g[1]*20),true); if (over()) return; }
        await sleep(.25); continue;
      }
    }
    if (canOrder(lead) && order43(lead,"reload") && ms.some(needsLoad46)) {
      if (await command(lead, "RELOAD ORDNANCE")) { for (const m of ms) { m.order = "reload"; reload46(m); } G.log[0].sub = "ordnance reloaded"; }
    }
    for (const m of ms) { const od = orbitTurn(m); if (Math.abs(od) > .03 && (mindOf(team) === "ev" ? evScore : score)(m, m.x, m.z, m.yaw + od) > (mindOf(team) === "ev" ? evScore : score)(m, m.x, m.z, m.yaw) + .3) { m.yaw = wrap(m.yaw + od); float(m, "ORBIT TURN", "#9fd8ff"); } }
    const old = { x: lead.x, z: lead.z, yaw: lead.yaw };
    const searching=!FORK&&!pass&&!G.mode&&globalThis.bfgSearch&&(globalThis.bfgMind??[])[team]==='search';
    if(searching)COLLECT=[];
    const mv = bestMoves(lead);
    const cands=COLLECT;COLLECT=null;
    if(searching&&cands?.length>1){const pick=await searchPick(team,lead,ms,mv,cands,order.slice(bi));if(pick){await applyPick(lead,ms,old,pick);if(over())return;continue}}
    if(lead.shadow5&&canOrder(lead)&&order43(lead,'ctnh')){
      const R=moveRules(lead),foes=G.ships.filter(t=>alive(t)&&t.team!==team&&!!t.low===!!lead.low);
      let alt=null,value=mv.bv;
      for(const t of foes){const h=bearing(lead,t.x,t.z);if(Math.abs(h)<=R.tm+.001||Math.abs(h)>2*R.tm+.001)continue;
        const a=clamp(h,-R.tm,R.tm),f=fwd(lead.yaw-a),q=[lead.x+f[0]*R.max*.25,lead.z+f[1]*R.max*.25],yaw=Math.atan2(q[0]-t.x,q[1]-t.z);if(Math.abs(wrap(yaw-(lead.yaw-a)))>R.tm+.001)continue;
        const p=mkPath([[lead.x,lead.z],q,q],[lead.yaw-a,yaw],lead);if(!p.valid||p.off||terr().some(T=>(isRocks(T)||T.kind==='rift')&&pathCross(p.pts,T,lead.base)))continue;
        const v=score(lead,p.x,p.z,yaw)-risk104(lead,p)-.15*lead.weapons.reduce((n,w)=>n+(w.fp||0)+2*(w.lance||0),0);if(mindOf(team)!=='ev'&&v>value+.2){alt=p;value=v}
      }
      if(alt){for(const m of ms)m.order='ctnh';say(lead.name+' · COME TO NEW HEADING','Automatic · half guns');await moveShip(lead,alt);await follow(lead,old,ms);continue}
    }
    if (canOrder(lead) && mv.st && (mindOf(team) === "sharp" ? sharpLock(ms,mv) : mindOf(team) === "ev" ? mv.sv > 3 && mv.sv >= mv.bv - 2 : mv.sv > 1.5 && mv.sv >= mv.bv - .5)) {
      if (await command(lead, "LOCK ON")) { for (const m of ms) m.order = "lock"; G.log[0].sub = `${ms.length > 1 ? "they hold" : "it holds"} course and re-roll every miss`; await complete43(lead,mv.st,true); await follow(lead, old, ms); await sleep(.25); if (over()) return; continue; }
    }
    await complete43(lead,mv.best,true); await follow(lead, old, ms); await sleep(.25);
    if (over()) return;
  }
  if(pass)return;
  G.sel = -1;if(G.echo&&team===DEF())await revealEcho(false); await disengageTests(team); if (over()) return;
  if(G.exe76)lowArms(G.actor);else if ((G.iy||G.scen === "assault")) { await assaults(team); lowArms(team); if (over()) return; }
  }
  forkSeed('g'+team);if(!pass)await shootGifts(team);
  say(`${NM} fires.`, ""); await sleep(.4);
  for (const F of G.ships.filter((q) => q.team === team && (!pass||q.unit===G.aaUnit)&&alive(q) && q.mds === 3)) { G.sel = G.ships.indexOf(F); await mdsFire(F, mdsBest(F)); await sleep(.6); if (over()) return; }
  for (const m of G.ships.filter((q) => q.team === team && (!pass||q.unit===G.aaUnit)&&alive(q) && !grounded(q))) {
    if(pass)continue;
    const t = mindOf(team)==='sharp'?canBoard(m).filter(q=>!q.hulk).sort((a,b)=>sharpPortV(b)-sharpPortV(a))[0]:canBoard(m).sort((a, b) => a.hp - b.hp)[0];
    if (t && (mindOf(team)==='sharp'?sharpBoard(m,t):boardStrength([m],t) >= t.hp + t.turrets) && !m.weapons.some((w) => w.fired)) { G.sel = G.ships.indexOf(m); declareBoard(m, t); await sleep(.6); }
  }
  for (const u of (mindOf(team)==='sharp'?[...G.units].sort((a,b)=>sharpLanceShare(a)-sharpLanceShare(b)):G.units)) if (u.team === team&&(!pass||u===G.aaUnit)) {forkSeed('s'+team+'/'+G.units.indexOf(u));
    for (const m of u.ships.filter(alive)) if (doctrine(team,!!m.low) === "def"&&!(G.pk&&team===DEF()&&!G.pk.unit.reserve&&m.weapons.some(w=>bears(m,w,G.pk)))) {
      const danger = G.waves.find(w => w.team !== team && !w.cap && strikes(w) && G.ships.some(q=>alive(q) && q.team===team && Math.hypot(q.x-w.x,q.z-w.z)<=waveSpeed(w)+q.base) && m.weapons.some(g=>ordReach(m,g,w)));
      if (danger) { G.sel=G.ships.indexOf(m); await fireAtOrd(m,danger); await sleep(.4); }
    }
    focus52(team);for(const m of u.ships){const xy=mindOf(team)==='sharp'?sharpNova(m):novaPick50(m);if(xy){G.sel=G.ships.indexOf(m);await novaFire(m,xy,true);G.novas50=(G.novas50||0)+1;if(over())return}}
    const rejected47=new Set();for (let tries = 0; tries < 6; tries++) {
      let best = null, bv = -1e9;
      for (const m of u.ships.filter(alive)) for (const t of G.ships) if (!rejected47.has(t)&&alive(t) && t.team === foe && m.weapons.some((w) => bears(m, w, t))) {
        const t0 = Date.now(), v = (mindOf(team) === "sharp" ? (G.sharpBy=team,0)+ W('obj',team)*dockBonus49(m,t)+sharpValue(m, t)*(sharpExits(t)?1+W('obj',team):1) : dockBonus49(m,t))+(mindOf(team) === "sharp" ? 0 : (m.faction==="tau"||m.faction==="eldar") ? crewFor(m,t).reduce((a,q)=>a+evShot(q,t),0)*(t.escort?.45:1)+(t.escort?0:2/(1+t.hp)) : mindOf(team) === "ev" ? evHits(t, crewFor(m, t).reduce((a, q) => a + evShot(q, t), 0)) : crewFor(m, t).length * 3 - t.hp * (t.escort ? 3 : 1) + (t.escort ? 0 : 2)); think(team, t0); if (v > bv) { bv = v; best = { m, t }; }
      }
      if (!best) break;
      G.sel = G.ships.indexOf(best.m); if(!await fire(best.m, best.t))rejected47.add(best.t); await sleep(.6);
      if (over()) return;
    }
    // attack craft, by doctrine: outnumbered, all fighters, sent at the nearest enemy wave or salvo, else as CAP over the
    // friend most at risk; otherwise bombers with a fighter escort when the enemy has ordnance or carriers, else bombers and boats
    for (const m of u.ships) {
      const bw = baysReady(m); if (!bw) continue;
      if(m.mine5&&!m.low&&m.faction==='tyranids'&&G.ships.some(t=>t.team===foe&&alive(t)&&!t.low&&distCm(m,t)<=20)){await lay5(m);continue}
      const foeOrd = G.waves.some((w) => w.team === foe) || G.ships.some((q) => q.team === foe && alive(q) && q.weapons.some((w) => w.bays));
      let sq, goal;
      const screen=doctrine(team,!!m.low)==="def" && !bw.cutters;
      const presets=PRESETS(bayN(m),m);sq=presets[screen ? 2 : foeOrd ? 0 : 1]||presets[0];
      if(!screen&&presets.at(-1)[0]==="T")sq=presets.at(-1);
      goal=aiGoal({team, from:m, low:!!m.low, x:m.x,z:m.z,sq});
      if(mindOf(team)==='sharp'&&!screen&&presets.at(-1)[0]!=="T"){const p=sharpLaunch(m,foe);if(p){sq=p.sq;goal=p.goal}else goal=null}
      if (goal) { G.sel = G.ships.indexOf(m); const wing=await combined18(m, sq, goal); strike69(wing,goal.ship); if(wing&&m.faction!=='support')say(`${m.name} launches ${craftName(wing.sq)}`,goal.ship?.name||"Intercept"); await sleep(.6); }
    }
    // Deny an exposed wreck only if the likely blast catches more foes than friends.
    for(const m of u.ships)if(alive(m)&&(m.faction==='necrons'||m.faction==='mechanicus')){
      const wreck=G.ships.find(q=>ownWreck67(m,q)&&canHit(m,q)&&G.ships.reduce((v,s)=>v+(alive(s)&&!!s.low===!!q.low&&distCm(q,s)<=10?(s.team===team?-1:1):0),0)>0);
      if(wreck){await fire(m,wreck);if(over())return;}
    }
    // guns not yet fired turn on enemy ordnance closing on the fleet
    for (const m of u.ships.filter(alive)) {
      const o = [...G.waves.filter((w) => w.team === foe && w.sq.length && !w.cap && strikes(w)), ...G.salvos.filter((v) => v.team === foe && v.str > 0),...(G.mines||[]).filter(v=>v.team===foe)].find((q) => Math.hypot(q.x - m.x, q.z - m.z) < 3.5 && m.weapons.some((w) => ordReach(m, w, q)));
      if (o) { G.sel = G.ships.indexOf(m); await fireAtOrd(m, o); await sleep(.4); }
    }
    // torpedoes: loaded prows at an Imperial ship in the prow arc within two runs; touching raiders combine
    for (const m of u.ships) {
      if (!torpReady(m)) continue;
      if(m.cls==='levi96'){for(const arc of ['front','left','right'])if(bank96(m,arc)){const t=G.ships.filter(q=>q.team===foe&&alive(q)&&!!q.low===!!m.low&&!masked8(q)&&arcOf(bearing(m,q.x,q.z))===arc&&distCm(m,q)<=60&&!blocked(m,q)).sort((a,b)=>distCm(m,a)-distCm(m,b))[0];if(t&&launch(m,[t.x,t.z],false))await sleep(.45)}continue}
      const choices61 = G.ships.filter((t) => alive(t) && !!t.low===!!m.low && t.team === foe && !masked8(t) && (torpReady(m).wide120&&arcOf(bearing(m,t.x,t.z))!=="rear" || torpReady(m).allround || arcOf(bearing(m, t.x, t.z)) === "front") && distCm(m, t) <= (m.faction==='tau'?84:60) && !blocked(m, t));
      const prey=mindOf(team)==='sharp'?sharpTorp(m,choices61):['missile','guided','boarding'].includes(ammo(m))?pickLaunch61(m,choices61):choices61.sort((a,b)=>distCm(m,a)-distCm(m,b)+dockBonus49(m,b)-dockBonus49(m,a))[0];
      if (!prey) continue;
      G.sel = G.ships.indexOf(m);
      const aimP = mindOf(team)==='sharp' ? sharpLead(m, prey) : [prey.x, prey.z];
      if (launch(m, aimP, true) || launch(m, aimP, false)) {
        if(G.lastLaunch63?.str)G.lastLaunch63.goal61=prey;
        await sleep(.7);
        if(m.faction==='tyranids'&&m.weapons.filter(w=>w.torp).length>1&&torpReady(m)&&launch(m,[prey.x,prey.z],false))await sleep(.7);
      }
    }
  }
  if(pass)return;
  G.sel = -1; forkSeed('o'+team);await starPulse(team);await ordnancePhase(); if (G.phase === "over" || over()) return;
  forkSeed('e'+team);await endPhase(team); if (over()) return;
  afterTurn(team);
}
// the end phase (core s.36): damage control on every ship, then fires burn, then D6 blast markers go
// teleport attacks (core s.31, BFG:XR p.42): in its own end phase, before damage control, a ship may raid one enemy
// within 10cm whose shields are down and that has no more hits left than it does. Not crippled, no special orders but
// Lock On or Reload; escorts under 3 starting hits can't. Resolved as a hit-and-run raid; the target may brace.
// XR 31–32: an ongoing draw bars shooting, not teleport. Keep other action restrictions.
const canPort = s => {
 if(s.forge138||s.phase137||!alive(s)||s.standby136||s.cool102||s.ghost53||s.faction==='tau'||s.aaLock||s.noAct===turnKey()||quiet53(s))return false;
 if(s.faction==='necrons')return portN(s)>0;
 return !s.fortress&&!crippled(s)&&!((s.escort||s.fixed)&&s.maxHp<3)&&(!s.order||s.order==='lock'||s.order==='reload')&&!s.braced;
};
const portTargets = (s) => G.ships.filter((t) => t.team !== s.team && !t.phase137&&alive(t) && !t.dead && onTable(t) && !!t.low===!!s.low && shieldsNow(t) === 0 && (t.hp <= s.hp || s.guard34 || s.honour || s.faction === "marines" || (s.faction === "necrons" && (!s.escort || t.hp <= 6))) && Math.hypot(t.x - s.x, t.z - s.z) <= (hasUp(s,"ks")?30:s.honour?20:10) * CM);
async function teleports(team) {
  for(const q of G.ships)if(q.warp55&&q.team===team&&alive(q))await warp55(q);
  for (const s of G.ships) {
    if (s.team !== team || !canPort(s) || over()) continue;
    const ts = portTargets(s).sort(mindOf(team)==='sharp'?(a,b)=>sharpPortV(b)-sharpPortV(a):(a, b) => (POINTS[b.cls] ?? 0) - (POINTS[a.cls] ?? 0)); if (!ts.length) continue;
    let t = ts[0];
    if (team === 0 && !G.auto) { const yes = await ask({ title: `Teleport attack from ${s.name}?`, body: `${t.name} is in range with its shields down\na hit-and-run raid: a D6 on the critical table`, yes: "⚡ TELEPORT", no: "NOT NOW" }); if (!yes) continue; }
    for (let k = 0, nP = portN(s); k < nP && !over(); k++) {   // Necron portals: one raid per point of strength
      if (k) t = portTargets(s).sort(mindOf(team)==='sharp'?(a,b)=>sharpPortV(b)-sharpPortV(a):(a, b) => (POINTS[b.cls] ?? 0) - (POINTS[a.cls] ?? 0))[0];
      if (!t || t.dead || !alive(t)) break;
      if(attemptSaved61(s,t,'TELEPORT'))continue;
      await braceChance(t,s,1,"Teleport raid · "+s.name);let v;
      if(s.shadow5){const was=crippled(t),x=await raid7(s,t);say(s.name+" teleports",x.line);await afterDamage(t,s,x,was,2);continue}
      if(s.guard111){const dice=Array.from({length:s.guard111},()=>d6()+2);v=Math.max(...dice);if(!isAI(team)){const ans=await ask({title:'Honour Guard',body:'Select result',yes:String(dice[0]),no:String(dice[1]),alt:dice.length>2?String(dice[2]):null});v=dice[ans==='alt'?2:ans?0:1]}}else if(s.sisters || s.honour){
        const add=Number(!!t.ghost53)+(s.honour?2:0)-Number(elite(t))-Number(hasUp(t,"incubi5")), a=Math.max(1,d6()+add), b=Math.max(1,d6()+add);
        v=isAI(team)||a===b?Math.max(a,b):(await ask({title:`${s.cmd.ord} teleport`,body:`Choose the result against ${t.name}`,yes:`ROLL ${a}`,no:`ROLL ${b}`}))?a:b;
      }else v=(await raidV(s,t))+Number(hasUp(s,"bloodNano"));
      v=await skull75(t,v);let line = "", dmg = 0; const was = crippled(t);
      play("warp", .5, 1.6); glow("glowball", t.x, SHIP_Y + .05, t.z, [.12, .12, .12], [.85, .15, 200], 6, .7, (k, f) => { const q = .12 * (1 - k) + .001; f.t.size.x = f.t.size.y = f.t.size.z = q; });
      if (v>=(t.escort?4:2)&&raidSaved(t)) line = `${v}: braced off`;
      else if (t.escort) { if (v >= 4) { threat48(t,s);hullLoss(t,1,true); dmg = 1; line = `${v}: 1 damage`; } else line = `${v}: repelled`; }
      else if (v <= 1) line = `${v}: repelled`;
      else { const c = raidCrit48(t, v,s); if (c.extra) { hullLoss(t,c.extra,true); dmg = c.extra; } line = `${v}: ${c.name}`; }
      G.dice = [{ v, hit: v > 1 }]; play("dice", .6);
      float(t, /repelled|braced/.test(line) ? "TELEPORT REPELLED" : "TELEPORT RAID", /repelled|braced/.test(line) ? "#c9b9cf" : "#9fd8ff");
      say(`${s.name} teleports a raiding party aboard ${t.name}`, line);
      await sleep(.9); if (dmg) await afterDamage(t, s, { dmg }, was,2);
    }
  }
}
async function endPhase(team,upkeep) {if(G.iy)damage138(G,d6);
 // Compatibility: drain an already-open pre-change round, never open a new one.
 if(!G.mode&&G.pending&&!upkeep){
  await teleports(team);
  if(team===G.first){await close54(team);return}
  G.resolving=true;
  for(const [a,b] of G.rams)await ramHit(a,b);
  await service54(true);await settleAA();await boardings(null);if(G.convoy98)await warp137();
  for(const q of G.ships)q.aaLock=false;
  G.resolving=false;upkeep='both';
 }

 if(G.pk){for(const q of G.ships)if(q.swept102){q.swept102=false;if(alive(q)){q.hp=0;q.dead=q.gone=true;if(q.thing)destroy(q.thing);q.thing=null;q.tag.text='';burst(q.x,q.z,[.9,.2,50],.7,12)}}if(G.hit102){G.machDown=true;const P=G.mach;P.broken112=true;for(const q of P.things)q.at.y=-45;
  G.debris112=[];for(let j=0;j<9;j++){const a=j*2.4,d=P.r*(.25+j*.11),x=P.x+Math.sin(a)*d,z=P.z+Math.cos(a)*d;
   const q=spawn({rocks:true,label:true,at:[1,x,.06,z],rotation:[0,a,0],size:[.52,.33,.43]});G.debris112.push(q);burst(x,z,[.85,.2,35],.65,9)}
  play('boom',1);await sleep(.9);finish();return}}
  for(const t of G.ships)if(t.leechDue){if(!t.dead)t.crit.thrusters+=t.leechDue;t.leechDue=0}
 for(const q of G.ships)q.unit?.track5?.clear();
  if(!upkeep){
  await boardings(team); if (over()) return;
  await teleports(team); if (over()) return;
  if(G.convoy98&&team!==G.first)await warp137();
  }
  await service54(false,upkeep==='both'?null:upkeep?team:null);
  await close54(team);
}
async function service54(old,only=null){
  const first111=old?G.first:1-G.first,ordered111=[...G.ships].sort((a,b)=>Number(b.team===first111)-Number(a.team===first111));
  const ORDER = ["fire", "engine", "thrusters", "prow", "dorsal", "port", "starboard",...Object.keys(alienNames)], NAME = { ...alienNames,fire: "a fire", engine: "the engine room", thrusters: "the thrusters", prow: "prow armament", dorsal: "dorsal armament", port: "port armament", starboard: "starboard armament" };
  for (const s of ordered111) {
    if (!alive(s)||only!=null&&s.team!==only) continue;
    const broken = ORDER.reduce((n, k) => n + (s.crit[k]||0), 0); if (!broken){if(s.forge138){s.hp=Math.min(s.maxHp,s.hp+Array.from({length:s.hp+4},()=>d6()).filter(v=>v===6).length);continue}if((hasUp(s,'restore')||s.cmd?.mek)&&s.hp<s.maxHp&&Array.from({length:inBlast(s)?Math.ceil(s.hp/2):s.hp},d6).includes(6)){s.hp++;float(s,'HULL +1','#90ffc6')}continue;}
    // Gifts of the Omnissiah: a Mechanicus ship rolls one more repair die
    const n = (s.forge138?s.hp+4:inBlast(s) ? Math.ceil(s.hp / 2) : s.hp) + (s.faction === "mechanicus"||s.cmd?.mek&&!s.commandLost79 ? 1 : 0) + (hasUp(s, "dmgc") ? 1 : 0)+(hasUp(s,'heal62')?2:0), rolls = []; for (let i = 0; i < n; i++) rolls.push(d6());
    const fixOn = hasUp(s,"km")||s.faction === "necrons" ? 4 : 6; let sixes = rolls.filter((v) => v >= fixOn).length; const fixed = [];
    for (const k of ORDER) while (sixes > 0 && s.crit[k] > 0) { s.crit[k]--; sixes--; fixed.push(NAME[k]); }
    G.dice = rolls.map((v) => ({ v, hit: v >= fixOn })); play("dice", .5);
    say(fixed.length ? `${s.name}'s crews repair ${fixed.join(", ")}` : `${s.name}'s damage control fails`, `${n} dice, a ${s.faction === "necrons" ? "4+" : "6"} repairs one system${inBlast(s) ? " (half dice: blast markers on the base)" : ""}${s.faction === "mechanicus" ? " · +1 die, Gifts of the Omnissiah" : ""}`);
    if (fixed.length) { float(s, "REPAIRED", "#8fe08a"); play("clank", .8, 1.3); }
    await sleep(.8);
  }
  for (const s of ordered111) if (alive(s) && (only==null||s.team===only) && s.crit.fire > 0) {
    // Owner: each burning point checks for a critical. Freeze the count;
    // a newly lit fire cannot feed the tick which started it.
    const was=crippled(s),fires=s.crit.fire;let dmg=fires;const names=[];
    for(let i=0;i<fires;i++)if(d6()>=(s.faction==='eldar'&&!s.ghost53?5:6)){
      if(s.escort){dmg++;names.push('Small target −1')}
      else {const c=critRoll(s);dmg+=c.extra;names.push(c.name)}
    }
    hullLoss(s,dmg); play("hit", .7, .8); burst(s.x, s.z, [.75, .2, 40], .3, 8);
    float(s, `FIRE -${dmg}`, "#ff7a2a"); say(`Fire rages aboard ${s.name}: ${dmg} damage`, names.length?"CRITICAL: "+names.join(", "):"an unrepaired fire burns 1 hull in each end phase");
    await sleep(.6); await afterDamage(s, s, { dmg }, was); if (over()) return;
  }
}
async function close54(team){if(G.iy&&team===DEF())for(const s of G.ships)if(s.forge138&&s.forge138<=G.turn){s.forge138=0;s.undock138=true;reload46(s)}
 if(G.contacts71)await call71(G,team,say,{ask,isAI});
  if(G.relay67&&G.phase!=='over'){
    const count=score67(G,team);
    say(winName(team)+' · '+count+' beacons held',G.relay67.points.join(' : ')+' · first to ten');
    if(count)play('clank',.55,1+count*.12);
  }
  score75(team);
  for(const s of G.ships)if(s.team===team&&s.hold53)s.hold53--;
  const cleared106=clearBlasts(team);
  if(cleared106&&(cleared106.removed||cleared106.left||G.mode))say(`Blast clearance · ${winName(team)} · rolled ${cleared106.die}`,`${cleared106.removed} removed including defences · ${cleared106.left} remain`);
  for (const s of G.ships) for (const w of s.weapons) w.fired = false;
  for (const s of G.ships) if (s.team === team && s.braced && s.braced <= G.turn) {s.braced = 0;if(s.rh){s.armor=CLASSES[s.cls].armor;s.armorFront=CLASSES[s.cls].armorFront;}}
}
// who goes next: the first mover's turn, then the second's, then the turn counts on
function touch75(s){return Math.hypot(s.x-G.strike75.x,s.z-G.strike75.z)<=G.strike75.r+s.base+1e-5}
function score75(team){
 if(!G.strike75||team!==ATK()||G.bpTurn75===G.turn)return;
 G.bpTurn75=G.turn;let gain=0;
 for(const s of G.ships)if(s.team===team&&alive(s)&&s.ready75&&!s.daemon66&&!s.fixed&&touch75(s)&&s.travel43<=.00001){
 const n=s.hp+capacity75(s)+Number(hasUp(s,'snake73'));gain+=n;float(s,'+'+n+' BP','#ffd23f');}
 G.bp75+=gain;if(gain){say('Planet Strike · +'+gain+' bombardment',G.bp75+' points · 31 guarantees victory');play('boom',.55,.7)}
}
function result75(bp,held,roll){const need=7-Math.floor((bp-1)/5),die=held||need>6||need<2?0:roll();return {win:held||need<=1||die>=need,line:held?'Field held':die?'D6 '+die+' · needed '+need+'+':need>6?'Defender holds':'Invasion succeeds'}}
function afterTurn(team) {
  if (FORK) { FORK.ended = team; return; }
  if (G.phase === "over") return;
  // the bench may record the position after each player turn (read only; real games never set it)
  globalThis.bfgSnap?.(team);
  if(team===G.first){G.busy=true;turnStart().then(()=>{if(over())return;if(team===0)enemyTurn();else startTurn()});return;}
  G.turn++;
  if (G.turn > maxTurns()) return finish();
  turnStart().then(() => { if (over()) return; if (G.first === 0) startTurn(); else enemyTurn(); });
}
// the Bait's reinforcements (14_scenarios.md): on any turn, at the start of its own, the fleeing side may bring in
// everything waiting off the table: the short edge ahead, and each turn after the first up to 30cm along the long edges
const reserves = (team) => G.units.filter((u) => u.team === team && u.reserve);
async function gates138(){if(G.turn<=1||G.gateTurn===G.turn)return;G.gateTurn=G.turn;
 let pool=G.units.filter(u=>u.gate138&&u.reserve);if(!pool.length||d6()<5)return;
 let count=d3();while(count--&&pool.length){let j=0;if(!G.auto&&!DEF())while(pool.length>1&&!await ask({title:'Webway arrival',body:pool[j].name,yes:'ENTER',no:'NEXT'}))j=(j+1)%pool.length;
 const u=pool.splice(j,1)[0],P=G.apl,spots=[];
 for(const s of u.ships){for(let i=0;i<96;i++){const a=Math.PI+(i%2?-1:1)*Math.ceil(i/2)*Math.PI/48,r=P.r+s.base,x=P.x+Math.cos(a)*r,z=P.z+Math.sin(a)*r;
 if(x>6-s.base||Math.abs(z)>4-s.base||G.ships.some(t=>alive(t)&&Math.hypot(x-t.x,z-t.z)<s.base+t.base)||spots.some(q=>Math.hypot(x-q.x,z-q.z)<s.base+q.s.base))continue;spots.push({s,x,z});break}}
 if(spots.length!==u.ships.length)continue;u.reserve=false;placeUnit(u,{spots,yaw:Y_RIGHT});for(const s of u.ships)s.gate138=G.turn;say(u.name+' · webway','No movement or fire on arrival');await sleep(.6)
 }}

async function reinforce(team) {if(G.iy&&team===DEF())return gates138();
 if(G.scen==='surprise136'&&team===DEF())return wake136();
 if(G.scen==='alien135'&&team===DEF())return allies135();
 if(G.pk&&team===ATK())return charge102();
 if(G.scen==='pelu'&&team===ATK())return pelEntry83();
  if(G.contacts71)return enter71(G,team,{d6,say,layout,placeUnit,isAI,ask});
  if(G.scen==='docks'||G.scen==='spaceport')return dock.reinforce(G,team,{d6,layout,placeUnit,say,sleep,hullLoss,afterDamage,planets:G.scen==='spaceport'?terr().filter(t=>t.kind==='planet'):null});
  if (!["bait","rear","parol132"].includes(G.scen) || !reserves(team).length) return;
  let go;
  if (isAI(team)) go = G.turn >= 3 || !G.ships.some((s) => s.team === team && alive(s)) || G.ships.some((e) => e.team !== team && alive(e) && G.ships.some((s) => s.team === team && alive(s) && distCm(e, s) < 45));
  else go = await ask({ title: `Reinforcements: ${reserves(team).map((u) => u.name).join(", ")}`, body: G.turn > 1 ? `bring them in now? they arrive on the short edge ahead,\nor up to ${(G.turn - 1) * 30}cm along either long edge` : "bring them in now? they arrive on the short edge ahead\n(wait a turn and they may come 30cm further along the long edges)", yes: "BRING THEM IN", no: "NOT YET" });
  if (!go) return;
  G.reinf = { turn: G.turn };
  for(const u of reserves(team).sort((a,b)=>b.pts-a.pts)) {
    G.reinf.edge=null;
    if(G.turn>1&&!isAI(team)){
     const choice=await ask({title:u.name+' · entry',body:'Short edge ahead or up to '+Math.min(120,(G.turn-1)*30)+'cm along a long edge. Blocked units wait a turn.',yes:'AHEAD',no:'NORTH',alt:'SOUTH'});
     G.reinf.edge=choice==='alt'?2:choice?0:1;
    }
    if(aiPlace([u],team)===false){say(u.name+' · edge blocked','Still in reserve');await sleep(.6);continue}
    u.reserve=false;await sleep(.5);
  }
  G.reinf = null; say(`${winName(team)} reinforcements`, reserves(team).length ? reserves(team).length+" still in reserve" : "the trap is sprung"); play("warp", .6, 1); await sleep(.8);
}
async function startTurn() {
 if((G.iy||G.contacts71||G.pk||G.scen==='surprise136'||G.scen==='alien135'||G.scen==='pelu')&&!G.auto)await reinforce(0);
 if(G.scen==='docks'&&!G.auto&&DEF()===0&&G.dockRolled!==G.turn){G.busy=true;await reinforce(0);if(over())return;}
  if (["bait","rear","parol132"].includes(G.scen) && reserves(0).length && G.reinfAsked !== G.turn && !G.auto) { G.reinfAsked = G.turn; reinforce(0).then(startTurn); return; }
  if (G.auto) return aiTurn(0);
  if(G.echo&&!ATK()&&G.wakeTurn!==G.turn){G.wakeTurn=G.turn;G.actor=0;revealEcho(true).then(startTurn);return;}
  if ((G.exe76||(G.iy||G.scen === "assault")) && G.loDone !== `${G.turn}:0`) { G.actor = 0; lowPhase(0).then(() => { if (!over()) startTurn(); }); return; }
  if (G.mdsAsked !== G.turn && G.ships.some((q) => q.fortress && q.team === 0 && alive(q))) { G.mdsAsked = G.turn; G.actor = 0; mdsStart(0).then(() => { if (!over()) startTurn(); }); return; }
  G.actor = 0; G.failed = [false, false]; G.undo = null;
  for (const s of G.ships) { s.braceTried.clear(); if (s.team === 0) { s.moved = !!s.lockWith || held(s) || lowHeld(s) || !!s.fixed; s.order = null; if(s.fixed&&alive(s)&&!s.braced&&!G.failed[0]&&needsLoad46(s)){
       if(await ask({title:s.name+' · Reload?',body:'Failure stops further special orders this turn.',yes:'RELOAD',no:'SKIP'}))fixedReload(s);
     }s.aaf = 0; s.ram = null; s.orbitA = 0; } }
  regroup(0); G.busy=true; await facTurn(0); G.busy=false;
  G.aim = false; G.phase = "move"; G.sel = -1; play("clank", .8); say(`Turn ${G.turn}${SC().turns ? ` of ${SC().turns}` : ""}: your movement`, "pick a ship, then where it goes. special orders: before a ship or squadron moves");
  G.drifting = G.ships.some((s) => s.team === 0 && s.hulk && !s.gone);
}
// Chance Encounter: the Fortress destroyed, or it and another capital ship off the defender's edge, ends it at once
const chanceFlag = () => G.ships.find((q) => q.team === ATK() && q.fortress);
const chanceBroke = () => { const F = chanceFlag(); return F && F.offDef && !crippled(F) && G.ships.some((q) => q !== F && q.team === ATK() && !q.escort && q.offDef); };
function over() {
  if(G.flags963)for(const s of G.flags963)shock963(s);
  if(G.returning921)return true;
  if(G.pending||G.resolving)return G.phase==="over";
  if (G.phase === "over") return true;
  if (/intro|deploy|build|terrain|scenario|setup/.test(G.phase)) return false;
  if(G.relay67&&Math.max(...G.relay67.points)>=10){finish();return true}
  if(G.scen==='breaker'&&status58(G).won){finish();return true}
  if(G.pk){if(!G.machDown&&!G.pk.broken129&&(G.pk.unit.reserve||alive(G.pk)&&!crippled(G.pk)))return false;finish();return true}
  if(G.scen==='pelu'){if(G.ships.some(q=>q.team===DEF()&&alive(q)))return false;finish();return true}
  if(G.scen==='docks'){if(G.ships.some(s=>s.team===ATK()&&alive(s)))return false;finish();return true;}
  if(G.convoy98){if(!count98(G,shipPts,hurt).done)return false;finish();return true}
  if(G.echo||G.scen==='convoy'){if(cargoReport(G).live)return false;finish();return true;}
  if (G.scen === "chance" && (chanceFlag()?.dead || chanceBroke())) { finish(); return true; }
  if(G.exe76){if(!G.purged76&&alive(G.exe76)&&G.ships.some(q=>q.team===DEF()&&(alive(q)||q.unit.reserve)))return false;finish();return true}
  if (G.strike75 || (G.iy||G.scen === "assault")) {
    if ((G.ap ?? 0) >= AP_NEED) { finish(); return true; }
    const up = (k) => G.ships.some((s) => s.team === k && !s.fixed && alive(s));
    if (up(0) && up(1)) return false; finish(); return true;
  }
  const a = G.ships.some((s) => s.team === 0 && (alive(s) || s.unit.reserve)), b = G.ships.some((s) => s.team === 1 && (alive(s) || s.unit.reserve));
  if (a && b) return false; finish(); return true;
}
// victory points (core s.38): a destroyed capital ship (hulk or gone) is worth its points with its commander, a crippled
// one a quarter; an escort squadron all gone is worth its points, half or more of it gone a quarter; a fleet holding
// the field takes half the points of every hulk on the table
function greed7(s){return !!s.shadow5&&!s.dead&&!s.escaped&&!s.landed&&!hurt(s)&&!G.echo&&vp(s.team,true)*4<G.ships.filter(q=>q.team===s.team).reduce((v,q)=>v+shipPts(q),0)}
function parolVP(){return (G.pMines||0)+Math.floor(G.units.filter(u=>u.parol132&&!u.reserve).reduce((a,u)=>a+u.pts,0)/2)}
function vp(team,baseOnly=false) {
  if(!baseOnly&&G.scen==='conquest')return orbit963(team);
  if(G.echo)return team===DEF()?cargoReport(G).saved*2:3;
  let v = G.boughtMines && team===ATK()?5*(G.boughtMines-(G.mines||[]).filter(m=>m.bought).length):0;
  for (const u of G.units) if (u.team !== team) {
    if(G.quest4===9&&u.team===0&&u.ships.some(cargo4)){
     const rest=u.ships.filter(s=>!cargo4(s));
     if(rest.length&&u.escort)v+=squad79(rest.reduce((a,s)=>a+shipPts(s),0),rest.reduce((a,s)=>a+fallen79(s),0),rest.length,rest.filter(s=>s.dead).length,rest.every(s=>s.dead||s.disengaged));
     else for(const s of rest)v+=officer79(shipPts(s),fallen79(s),s.dead,hurt(s),s.disengaged);
     continue
    }
    const destroyed=s=>s.dead||!baseOnly&&s.disengaged&&greed7(s);
    if(u.escort&&!u.ships.some(s=>s.fixed||s.defence||s.ground))v+=squad79(u.pts,u.ships.reduce((n,s)=>n+fallen79(s),0),u.ships.length,u.ships.filter(destroyed).length,u.ships.every(s=>s.dead||s.disengaged));
    else for(const s of u.ships)v+=officer79(shipPts(s),fallen79(s),destroyed(s),hurt(s),s.disengaged);
  }
  if(!baseOnly&&G.scen==='snake')v+=bonus963(team);
  if(G.scen==='parol132'&&team===ATK())v+=parolVP();
  if(G.scen==='daemon131'&&team===ATK())v+=G.daemonVP||0;
  if(G.scen==='spaceport')v+=portPoints65(G,team);
  v+=G.captiveVP?.[team]||0;
  if(G.quest4===11&&!team)v+=G.surveys.size*50;
  if(G.quest4===12&&treasureOwner()===team)v+=1000;
  if(team&&G.quest4===7)v+=convoyBonus165();
  if(G.quest4===9)for(const s of G.cargo4)if(s.dead){if(s.colonyRaid){if(team===1)v+=shipPts(s)}else if(team===s.colonyBy)v-=shipPts(s)}
  // Blockade Run: the runners score their own ships through the blockade: full points, a quarter if crippled
  if ((G.scen === "blockade"||G.scen==="daemon131") && team === ATK()) for (const u of G.units) if (u.team === team) {
    if(u.escort&&G.scen==="blockade"){if(u.ships.some(s=>s.escaped)&&u.ships.every(s=>s.dead||s.escaped))v+=u.ships.filter(s=>s.dead&&!s.escaped).length*2>=u.ships.length?fractionVP(u.pts,4):u.pts}
    else if (u.escort) v += Math.round(u.pts * u.ships.filter((s) => s.escaped).length / u.ships.length);
    else for (const s of u.ships) if (s.escaped) v += hurt(s) ? fractionVP(shipPts(s),4) : shipPts(s);
  }
  const mine = G.ships.some((s) => s.team === team && alive(s)), theirs = G.ships.some((s) => s.team !== team && alive(s));
  if(G.scen==='convoy'){const c=cargoReport(G);v+=team===DEF()?100*c.saved:50*c.lost;}
  if(G.scen==='rescue'&&team===ATK())for(const s of G.ships)if(s.rescue&&(s.dead||s.off&&!s.escaped))v+=shipPts(s)*(s.dead?1:2)-(s.dead?0:scoreHull79(shipPts(s),false,hurt(s),s.disengaged));
  if (G.scen!=='pelu' && mine && !theirs) for (const s of G.ships) if (s.hulk && !s.gone && !s.off) v += fractionVP(shipPts(s)-fallen79(s),2);
  return v;
}
async function stormReturn921(game){
 const log=game.storm63=[];
 for(const u of game.units){
  const left=u.ships.filter(q=>q.disengaged&&!q.dead);
  if(!left.length)continue;
  for(const group of u.escort?[left]:left.map(s=>[s])){
   const s=group[0],name=u.escort?u.name:s.name;
   const {ld:target,v:roll,ok}=await test111(s,'Warp Storm · '+name,2,()=>Math.max(undivLd(s),...group.map(ldNow)),false,d6,group);
   if(G!==game)return;
   if(!ok)for(const q of group){q.disengaged=false;q.dead=true;q.hp=0;q.warpDeath63=true;lose79(q)}
   log.push({name,roll,target,lost:!ok,count:group.length});
   say(name+(ok?' · escaped the storm':' · LOST IN THE WARP'),(roll?roll+' against Ld '+target:'Elite Command Crew')+(ok?'':' · destroyed'));
  }
 }
}
function finish(surrender) {
 if(FORK){G.phase='over';return}
 if(G.returning921)return;
 if(G.contacts71)for(const c of G.contacts71.flat())if(c.tag){destroy(c.tag);c.tag=null}
  if (G.phase === "over") return;
  // ships lost in the warp: a 1 and they're trapped forever (destroyed), else they find their way home (disengaged)
  const back = [];
  for (const s of G.ships) if (s.lost && !s.dead && !s.disengaged) { const v = d6(); if (v <= (s.spd?2:1)) { s.dead = true; lose79(s); back.push(`${s.name} is trapped in the warp forever (${v})`); } else { s.disengaged = true; back.push(`${s.name} finds its way out of the warp (${v})`); } }
  if (back.length) say("Ships lost in the warp", back.join(" · "));
  if(G.scen==='storm'&&!surrender&&!G.storm63){
   const game=G;G.busy=true;G.returning921=true;G.phase='end';
   stormReturn921(game).then(()=>{if(G===game){G.returning921=false;finish(false)}});return;
  }
  const dmgPts = (team) => G.ships.filter((q) => q.team !== team).reduce((a, q) => a + (q.maxHp - Math.max(0, q.hp)) + (q.dead ? 3 : crippled(q) ? 1 : 0), 0);
  const clash = G.scen === "clash", mine = G.relay67?G.relay67.points[0]:clash ? dmgPts(0) : vp(0), theirs = G.relay67?G.relay67.points[1]:clash ? dmgPts(1) : vp(1);
  G.prompt?.res(false); G.riftPick = null;
  G.aaDone=null;G.phase = "over"; G.result = surrender ? "SURRENDER" : G.auto ? (mine > theirs ? `${winName(0)} WINS` : mine < theirs ? `${winName(1)} WINS` : "STALEMATE") : mine > theirs ? "VICTORY" : mine < theirs ? "DEFEAT" : "STALEMATE";
  if(G.convoy98&&!surrender){const r=count98(G,shipPts,hurt);G.result=G.auto?winName(r.winner)+' WINS':r.winner?'DEFEAT':'VICTORY';G.resultSub=r.line;G.busy=false;play(r.winner?'lose':'win');benchDone(mine,theirs);return}
  if(G.pk&&!surrender){const w=G.machDown?ATK():DEF();G.result=G.auto?winName(w)+' WINS':w?'DEFEAT':'VICTORY';G.resultSub=G.machDown?'Macharia destroyed':'Planet Killer stopped';G.busy=false;play(w?'lose':'win');try{page.moment(G.resultSub,7,3)}catch{}benchDone(mine,theirs);return}
  if(G.scen==='pelu'&&!surrender){const lead=(mine-theirs)*(DEF()?-1:1),winner=lead>=2000?DEF():ATK();G.result=G.auto?winName(winner)+' WINS':winner?'DEFEAT':'VICTORY';G.resultSub='Pelucidar · Navy margin '+lead+' / 2000 VP';G.busy=false;play(winner?'lose':'win');benchDone(mine,theirs);return}
  if(G.exe76&&!surrender){const team=G.purged76||alive(G.exe76)?ATK():DEF();G.result=G.auto?winName(team)+' WINS':team?'DEFEAT':'VICTORY';G.resultSub=G.purged76?'Planet destroyed · D6 '+G.purged76:team===ATK()?'Field held':'Exterminator lost';play(team?'lose':'win',.8);if(G.purged76)try{page.moment('Exterminatus · low orbit',8,3)}catch{}G.busy=false;benchDone(mine,theirs);return}
  if(G.strike75&&!surrender){
    const up=t=>G.ships.some(s=>s.team===t&&alive(s)&&!s.fixed),v=result75(G.bp75,up(ATK())&&!up(DEF()),d6),winner=v.win?ATK():DEF();
    G.result=G.auto?winName(winner)+' WINS':winner?'DEFEAT':'VICTORY';if(!winner&&!G.auto)try{page.moment('Planet Strike · '+G.bp75+' bombardment points',8,3)}catch{}G.resultSub=G.bp75+' bombardment points · '+v.line;play(winner?'lose':'win',.9);G.busy=false;benchDone(mine,theirs);return;
  }
  if ((G.iy||G.scen === "assault") && !surrender) { assaultResult(mine, theirs); play(/VICTORY|IMPERIUM/.test(G.result) ? "win" : "lose", .9); G.busy = false; benchDone(mine, theirs); return; }
  if (G.scen === "chance" && !surrender) {
    const F = chanceFlag(), defWins = F && (F.dead || crippled(F)), atkWins = !defWins && chanceBroke(), mineDef = DEF() === 0;
    const win0 = defWins ? DEF() === 0 : atkWins ? ATK() === 0 : null;
    if (win0 !== null) {
      G.result = G.auto ? `${winName(defWins ? DEF() : ATK())} WINS` : win0 ? (F?.dead && mineDef ? "HEROIC VICTORY" : "VICTORY") : "DEFEAT";
      G.resultSub = `${F?.dead ? `the ${F.name} is destroyed: a heroic victory for the patrol` : defWins ? `the ${F.name} is crippled: the invasion is stalled` : `the ${F.name} breaks through the patrol's edge`}\nVictory points: ${G.auto ? winName(0) : "you"} ${mine} · ${winName(1)} ${theirs}`;
      play(win0 || (G.auto && true) ? "win" : "lose", .9); G.busy = false; benchDone(mine, theirs);
      if (win0 && !G.auto) { try { page.moment(F?.dead ? `Brought down the ${F.name}` : defWins ? `Crippled the ${F.name}` : `The ${F.name} broke through`, 8, 4); } catch (e) {} }
      return;
    }
  }
  G.resultSub = `${surrender ? "You strike your colours and withdraw\n" : ""}${clash ? "Damage points (1 a hit, +1 crippled, +3 destroyed)" : "Victory points"}: ${G.auto ? winName(0) : "you"} ${mine} · ${winName(1)} ${theirs}`;
  if(G.scen==='conquest')G.resultSub=G.resultSub.replace('Victory points','Intact fleet in orbit');
  if(G.scen==='snake')G.resultSub+='\nFlagship bonus · +'+bonus963(0)+' / +'+bonus963(1);
  if(G.scen==='parol132')G.resultSub+='\nOrk trap bonus: '+parolVP()+' VP';
  if(G.scen==='daemon131')G.resultSub+='\nMines cleared: '+((G.daemonVP||0)/10)+' · +'+(G.daemonVP||0)+' VP';
  if(G.relay67){G.resultSub=G.resultSub.replace('Victory points','Beacon points')+'\nDomination · chart '+G.relay67.n;if(!surrender&&Math.max(mine,theirs)>=10)try{page.moment('Held ten beacon points',8,4)}catch{}}
  if(G.scen==='breaker'&&!surrender){const r=status58(G),winner=r.won?ATK():DEF();G.result=G.auto?winName(winner)+' WINS':winner?'DEFEAT':'VICTORY';G.resultSub=(r.won?'Blockade broken':'The line holds')+'\n'+r.line;if(r.won)try{page.moment('Broke through the orbital blockade',8,4)}catch{}}
  if(G.scen==='docks'&&!surrender){dock.finish(G,winName);if(dock.report(G).won)try{page.moment('The orbital yards fall',8,4)}catch{}}
  if(G.scen==='rescue'){const f=G.ships.find(s=>s.rescue);if(f)G.resultSub+='\n'+f.name+(f.dead||f.off&&!f.escaped?' lost · double value':f.escaped?' rescued':' still in action');}
  if(G.scen==='spaceport'&&G.port65){G.resultSub+='\nStation '+(G.port65.dead?'destroyed · attacker':'held · defender')+' +250 VP';if(!surrender)try{page.moment(G.port65.dead?'Vesper Station fell':'Vesper Station held',8,4)}catch{}}
  if(G.storm63){const n=G.storm63.reduce((a,b)=>a+(b.lost?b.count:0),0);G.resultSub+='\nStorm · '+G.storm63.length+' return tests · '+n+(n===1?' ship lost':' ships lost')}
  if(G.scen==='convoy')G.resultSub+='\n'+cargoReport(G).line;
  if(G.echo){const n=cargoReport(G).saved;G.resultSub=`${n}/6 delivered · ${n>=2?'Convoy':'Raiders'} ${n===1||n===2?'marginal ':''}win`;if(surrender)G.resultSub='Convoy run conceded';}
  play(G.result === "VICTORY" ? "win" : "lose", .9); G.busy = false; benchDone(mine, theirs);
  if (!G.relay67&&G.result === "VICTORY"&&G.scen!=="docks"&&G.scen!=="breaker") { try { page.moment("Held the line against the Ruinous Powers", 8, 4); } catch (e) {} }
}

async function endMovement() {
  if (G.busy) return; G.busy = true; G.undo = null;
  for (const s of G.ships) if (s.team === 0 && s.hulk && !s.gone) { await drift(s); if (over()) { G.busy = false; return; } }
  G.drifting = false;
  for (const s of G.ships) if (s.team === 0 && alive(s) && !s.moved) { const f = fwd(s.yaw), R = moveRules(s); await complete43(s,pathFor(s,s.x+f[0]*R.min,s.z+f[1]*R.min),false); if (over()) { G.busy = false; return; } }
  if(G.daemons66)await daemonMove66();if(G.echo&&DEF()===0)await revealEcho(false);await disengageTests(0); if (over()) { G.busy = false; return; }
  if(G.exe76)lowArms(G.actor);else if ((G.iy||G.scen === "assault")) { await assaults(0); lowArms(0); if (over()) { G.busy = false; return; } }
  await shootGifts(0);G.busy = false; G.phase = "shoot"; G.sel = -1; play("clank", .8); say("Your shooting phase", "pick a ship, then an enemy: every ship of its squadron that bears fires with it");
  const F = G.ships.find((q) => q.team === 0 && alive(q) && q.mds === 3); if (F) { G.sel = G.ships.indexOf(F); G.aim = "mds"; say(`${F.name}: the shot is charged`, "tap the way it fires: a 90cm line from its stem, the purple bar shows it"); }
}
async function endTurn() {
  if (G.busy) return;
  for (const F of G.ships.filter((q) => q.team === 0 && alive(q) && q.mds === 3)) { await mdsFire(F, mdsBest(F)); if (over()) return; }   // a charged shot must fire this turn
  G.busy = true; G.aim = false; G.sel = -1;
  await starPulse(0);G.phase = "ordnance"; await ordnancePhase(); if (G.phase === "over" || over()) { G.busy = false; return; }
  await endPhase(0); if (over()) { G.busy = false; return; } await sleep(.4); G.busy = false; if (!over()) afterTurn(0);
}


// ---- the Super Mega-Death Shot (Rulebook p.69, 06_support-assets.md; the repo's src/blackstone.py and its rulings):
// a Fortress not crippled may begin a charge at the start of its turn; it holds still and silent that turn and the next,
// and in the third it stays still and fires in the shooting phase: a 90cm line from its stem, any way, swept with the
// nova template. A stem under the template: 8 lance shots through shields; under its centre: destroyed outright.
// While it charges, the template sits on its base edge ahead: ordnance and escorts touching it are unmade, and a capital
// ship that ends a move on it may disrupt it (8 unbraceable lance shots through its shields; the Fortress takes D6 hits,
// may not move or fire its next turn, and must charge again).
const MDS_RANGE = 90 * CM, MDS_SHOTS = 8;
const held = (s) => s.gate138===G.turn||!!s.forge138|| !!s.standby136||!!s.fortress && (!!s.mds || s.stunT === `${G.turn}`);
const mdsCentre = (F) => { const f = fwd(F.yaw); return [F.x + f[0] * F.base, F.z + f[1] * F.base]; };
const charging = () => G.ships.filter((F) => F.fortress && alive(F) && F.mds && F.mds < 3);
function mdsGlow(F, on) {
  if (!on) { if (F.mdsT) { destroy(F.mdsT); F.mdsT = null; } return; }
  if (F.mdsT) return; const [cx, cz] = mdsCentre(F);
  F.mdsT = spawn({ glowball: 3, label: true, at: [1, cx, SHIP_Y, cz], size: [NOVA_R * 2, .03, NOVA_R * 2], color: [.75, .22, 300], rotation: [0, 0, 0] });
}
async function mdsSweep() {
  for (const F of charging()) {
    const [cx, cz] = mdsCentre(F);
    for (const sv of [...G.salvos]) if (sv.str > 0 && Math.hypot(sv.x - cx, sv.z - cz) <= NOVA_R + TR) dropSalvo(sv, "UNMADE BY THE CHARGE");
    for (const w of [...G.waves]) if (w.sq.length && Math.hypot(w.x - cx, w.z - cz) <= NOVA_R + WR) dropWave(w, "UNMADE BY THE CHARGE", "#d9a0ff");
    for (const e of G.ships) if (e.escort && alive(e) && Math.hypot(e.x - cx, e.z - cz) <= NOVA_R + e.base) {
      float(e, "UNMADE", "#d9a0ff"); say(`${e.name} touches ${F.name}'s charging shot`, "an escort on the template is destroyed outright"); if(G.pending){const q=aaShadow(e);q.loss=Math.max(q.loss,e.hp);q.source=F;}else await escortDies(e); if (over()) return;
    }
  }
}
async function mdsDisrupt(s) {
  if (s.escort || s.fortress || !alive(s)) return;
  for (const F of charging()) {
    const [cx, cz] = mdsCentre(F); if (Math.hypot(s.x - cx, s.z - cz) > NOVA_R + s.base) continue;
    const yes = isAI(s.team) ? F.team !== s.team && s.hp > 5 : await ask({ title: `${s.name} touches ${F.name}'s charging shot`, body: "your ship takes 8 lances through shields\nthe Fortress takes D6 hits, is stunned\nand must charge again", yes: "DISRUPT THE CHARGE", no: "LEAVE IT" });
    if (!yes) continue;
    const r = Array.from({ length: MDS_SHOTS }, d6), n = r.filter((v) => v >= 4).length; G.dice = r.map((v) => ({ v, hit: v >= 4 })); play("lance", 1, .7); play("implode", .8, 1.2);
    for (let i = 0; i < 4; i++) beam(F, s, i * .08);
    burst(cx, cz, [.8, .22, 300], .6, 18); fx.push({ until: clock + .5, step: (k) => { cam.shake = (1 - k) * .05; } });
    await sleep(.5);
    const br = s.braced; s.braced = 0; const was = crippled(s), res = await receive76(s, n, { shields: false, from: F }); s.braced = br;
    float(s, `DISRUPTS THE CHARGE -${res.dmg}`, "#d9a0ff");
    const k = d6(), wasF = crippled(F), rf = await receive76(F, k, { shields: true, from: s });
    F.mds = 0; F.stunNext = true; G.mdsDis = (G.mdsDis ?? 0) + 1; mdsGlow(F, false); if (rf.absorbed) shieldFlash(F);
    float(F, `CHARGE BROKEN · ${k} hits, -${rf.dmg}`, "#ffb35a");
    say(`${s.name} disrupts ${F.name}'s charge`, `${n} of 8 warp lances hit ${s.name}: ${res.dmg} damage · the Fortress takes ${k} hits (${rf.absorbed} on shields, ${rf.dmg} damage), can't move or fire next turn and must charge again`);
    await sleep(1); await afterDamage(s, F, res, was); await afterDamage(F, s, rf, wasF); if (over()) return;
  }
}
const mdsWant = (F) => G.turn <= maxTurns() - 2 && G.ships.some((t) => t.team !== F.team && alive(t) && !t.escort && distCm(F, t) < 80) && Math.random() < .65;
async function mdsStart(team) {
  for (const F of G.ships) {
    if (!F.fortress || F.team !== team || !alive(F)) continue;
    if (F.stunNext) { F.stunNext = false; F.stunT = `${G.turn}`; say(`${F.name} reels from the broken charge`, "no move and no fire this turn"); float(F, "STUNNED", "#ffb35a"); await sleep(.8); continue; }
    if (F.mds) {
      F.mds = Math.min(3, F.mds + 1); play("implode", .5, .5 + F.mds * .15);
      say(`${F.name}: Super Mega-Death Shot ${F.mds === 2 ? "charging, its second turn" : "FIRES THIS TURN"}`, F.mds === 3 ? "it holds still and fires the shot in the shooting phase, and nothing else" : "it holds still: no move, no guns");
      float(F, F.mds === 3 ? "THE SHOT IS READY" : "CHARGING II", "#d9a0ff"); if (F.mds === 3) mdsGlow(F, false); await sleep(.9); continue;
    }
    if (crippled(F)) continue;
    const want = isAI(team) ? mdsWant(F) : await ask({ title: `${F.name}: charge the Super Mega-Death Shot?`, body: "no move, no guns this turn and next\nturn 3: a 90cm line, any way you pick\n8 warp lances on each ship under it\nunder its centre: destroyed outright", yes: "BEGIN THE CHARGE", no: "NOT NOW" });
    if (want) { F.mds = 1; G.mdsCharges = (G.mdsCharges ?? 0) + 1; mdsGlow(F, true); play("implode", .7, .5); float(F, "CHARGING I", "#d9a0ff"); say(`${F.name} begins charging its Super Mega-Death Shot`, "two turns still, then a 90cm line of annihilation in the third"); await sleep(.9); }
  }
  await mdsSweep();
}
function mdsLine(F, p) { const dx = p[0] - F.x, dz = p[1] - F.z, L = Math.hypot(dx, dz) || 1; return [F.x, F.z, F.x + dx / L * MDS_RANGE, F.z + dz / L * MDS_RANGE]; }
function mdsValue(F, seg) {
  let v = 0;
  for (const t of G.ships) if (t !== F && onTable(t) && !t.dead) { const d = segDist(...seg, t.x, t.z), k = d <= NOVA_HOLE ? 1 : d <= NOVA_R ? (t.escort ? 1 : .5) : 0; v += k * shipPts(t) * (t.team === F.team ? -1.5 : 1); }
  return v;
}
function mdsBest(F) { let best = null, bv = -1e9; for (let a = 0; a < 360; a += 5) { const r = a * Math.PI / 180, p = [F.x + Math.cos(r), F.z + Math.sin(r)], v = mdsValue(F, mdsLine(F, p)); if (v > bv) { bv = v; best = p; } } return best; }
async function mdsFire(F, p) {
  if (G.busy && !isAI(F.team)) return; const wasBusy = G.busy; G.busy = true; G.aim = false;
  const seg = mdsLine(F, p), [ax, az, bx, bz] = seg, yaw = Math.atan2(-(bx - ax), -(bz - az));
  F.mds = 0; G.mdsShots = (G.mdsShots ?? 0) + 1; mdsGlow(F, false); for (const w of F.weapons) w.fired = true;
  say(`${F.name} fires the SUPER MEGA-DEATH SHOT`, "90cm of the warp turned to a lance: every stem under it takes 8 lances through shields, its centre unmakes what it touches");
  play("nova", 1, .6); play("implode", 1, .7); play("warp", .8, .6);
  glow("glowball", F.x, SHIP_Y + .1, F.z, [.01, .01, .01], [.92, .18, 300], 12, 1.6, (k, g) => { const q = Math.sin(Math.min(1, k * 1.5) * Math.PI) * .7 + .001; g.t.size.x = g.t.size.y = g.t.size.z = q; });
  glow("glowbar", (ax + bx) / 2, SHIP_Y, (az + bz) / 2, [.001, .001, MDS_RANGE], [.85, .24, 300], 0, 1.8, (k, g) => { const w = NOVA_R * 2.2 * Math.sin(Math.min(1, k * 1.4) * Math.PI) + .002; g.t.size.x = w; g.t.size.y = w * .6; g.t.rotation.y = yaw; g.t.glowbar = 9 * (1 - k * .6); });
  glow("glowbar", (ax + bx) / 2, SHIP_Y, (az + bz) / 2, [.001, .001, MDS_RANGE], [.97, .05, 200], 0, 1.4, (k, g) => { const w = NOVA_R * .7 * Math.sin(Math.min(1, k * 1.6) * Math.PI) + .002; g.t.size.x = w; g.t.size.y = w; g.t.rotation.y = yaw; g.t.glowbar = 14 * (1 - k); });
  for (let i = 0; i <= 12; i++) { const k = i / 12; setTimeoutish(i * .05, () => burst(ax + (bx - ax) * k, az + (bz - az) * k, [.8, .22, 300], .35, 6)); }
  fx.push({ until: clock + 1.2, step: (k) => { cam.shake = (1 - k) * .14; } });
  for (const sv of [...G.salvos]) if (segDist(...seg, sv.x, sv.z) <= NOVA_R + TR) dropSalvo(sv, "UNMADE");
  for (const w of [...G.waves]) if (segDist(...seg, w.x, w.z) <= NOVA_R + WR) dropWave(w, "UNMADE", "#d9a0ff");
  await sleep(.9);
  const struck = G.ships.filter((t) => t !== F && onTable(t) && !t.dead && segDist(...seg, t.x, t.z) <= NOVA_R).sort((a, b) => Math.hypot(a.x - ax, a.z - az) - Math.hypot(b.x - ax, b.z - az));
  if (!struck.length) { say("The shot tears through empty space", "nothing's stem lay under the template"); float({ x: bx, z: bz }, "NOTHING UNDER IT", "#d9a0ff"); await sleep(.6); }
  let foes = 0;
  for (const t of struck) {
    if (!onTable(t) || t.dead) continue;
    const was = crippled(t);
    if (segDist(...seg, t.x, t.z) <= NOVA_HOLE) {
      const res = { absorbed: 0, saved: 0, dmg: t.hp, names: [], used: 0 }; hullLoss(t,t.hp); float(t, G.pending?"UNMADE AT END":"UNMADE", "#d9a0ff"); burst(t.x, t.z, [.9, .2, 300], .8, 20);
      say(`${t.name} lies under the shot's centre`, "destroyed outright"); if (t.team !== F.team) foes++; await sleep(.6); await afterDamage(t, F, res, was);
    } else {
      await braceChance(t, F, MDS_SHOTS, `${F.name}'s shot sweeps over ${t.name}: 8 warp lances through shields`);
      const r = Array.from({ length: MDS_SHOTS }, d6), n = r.filter((v) => v >= 4).length; G.dice = r.map((v) => ({ v, hit: v >= 4 })); play("dice", .6);
      const res = await receive76(t, n, { shields: false, from: F }); if (res.dmg) { play("hit", 1); burst(t.x, t.z, [.85, .2, 300], .5, 12); }
      float(t, `-${res.dmg}${res.names.length ? " · " + res.names.join(", ") : ""}`, "#d9a0ff");
      say(`The shot sweeps over ${t.name}: ${n} of 8 lances hit, ${res.dmg} damage`, `through shields${res.saved ? ` · ${res.saved} braced off` : ""}${res.names.length ? " · CRITICAL: " + res.names.join(", ") : ""}`);
      if (t.team !== F.team && res.dmg) foes++; await sleep(.8); await afterDamage(t, F, res, was);
    }
    if (G.phase === "over") break;
  }
  if (foes && (F.team === 0 || G.auto)) { try { page.moment(`The Blackstone's Super Mega-Death Shot`, 7, 3); } catch (e) {} }
  G.busy = wasBusy && isAI(F.team);
  if (!isAI(F.team)) G.busy = false;
}
function setTimeoutish(delay, fn) { fx.push({ until: clock + delay + .01, step: () => {}, done: fn }); }

// ---- the board under the hand
function pick() {
  const w = canvas.width, h = canvas.height, nx = (pointer.x / w) * 2 - 1, ny = 1 - (pointer.y / h) * 2, th = Math.tan(fov / 2);
  let dx = nx * th * (w / h), dy = ny * th, dz = -1; const c = Math.cos(tilt), s = Math.sin(tilt);
  const y2 = dy * c - dz * s, z2 = dy * s + dz * c; dy = y2; dz = z2;
  const cy = Math.cos(yaw), sy = Math.sin(yaw), x3 = dx * cy + dz * sy, z3 = -dx * sy + dz * cy; dx = x3; dz = z3;
  const o = view.at, k = (SHIP_Y * .6 - o.y) / dy; if (!(k > 0)) return null;
  return [o.x + dx * k, o.z + dz * k];
}
function shipAt(p) { let best = -1, bd = 1e9; G.ships.forEach((s, i) => { if (!onTable(s)) return; const d = Math.hypot(s.x - p[0], s.z - p[1]); if (d < s.base * 1.5 + .08 && d < bd) { bd = d; best = i; } }); return best; }
// XR §7. Compose one continuous route. Only the final endpoint tests coherency;
// both pivots consume straight runs, not a second allowance of movement.
function doubleCourse(s,point){
 if(s.order!=='ctnh')return false;const R=moveRules(s);if(R.turns!==2||!R.tm||R.max+1e-6<R.piv)return false;
 const H=newBearing(s,R,point,mkPath);G.head=H;G.plan=null;play('click',.6);return true;
}
function driveNext(s){
 nextShip(s);
 if(s.faction!=='necrons'||s.order!=='aaf'||s.moved||!alive(s)||G.phase!=='move'||G.ships[G.sel]!==s||G.prompt||G.busy)return;
 const path=stepPath43(s,0,0);G.head={s,sp:path.span,h:0,path,locked:true};
}
function commitCourse(H){
        if(!H)return;
        if(H.double){if(!H.path.valid){float(H.s,H.path.formed?'CHECK TABLE EDGE':'KEEP FORMATION','#ffbc85');return}play('click',.6)}
        G.head=null; const s=H.s;
        const path = H.exact?H.path:turnPath(s, H.sp, H.h);
        if (path.valid) { G.busy = true; G.undo = stage43(s); moveShip(s, path).then(() => { G.busy = false; driveNext(s); }); }
        return;
      }
// Orders are drafts until their owner explicitly confirms. Ghosts are coordinates, never targets for gun dice.
function navWait(o,type,target,limit=0,run=0){
 setTbl(o.low?'low':'main');cam.x=cam.z=0;cam.d=1;
 return new Promise(done=>G.nav={o,type,target,limit,run,done});
}
function navTap(p){
 const a=G.nav, i=shipAt(p),t=G.ships[i];
 if(G.plot){
  if(G.plot===true){if(!t||!alive(t)||!t.team||t.fixed){float({x:p[0],z:p[1]},'PICK A MOBILE ENEMY','#ffca76');return true;}G.plot=t;return true;}
  const s=G.plot,h=pathFor(s,...p);if(!h.valid||h.off){float(s,'NO LEGAL COURSE','#ffca76');return true;}
  const gs=G.ghosts??=[];if(gs.length>=6)gs.shift();gs.push({s,x:h.x,z:h.z,yaw:h.yaw});G.plot=null;float(h,'GHOST '+gs.length,'#83faff');return true;
 }
 const g=G.ghosts?.find(q=>Math.hypot(q.x-p[0],q.z-p[1])<.19);
 if(a){if(a.type!=='wing'&&!a.limit)return true;a.pick=g?{x:g.x,z:g.z}:t&&alive(t)?{ship:t}:{x:p[0],z:p[1]};return true;}
 if(G.plan)return true;
 if(g&&(G.aim||G.tbAim||G.wsel)){p.ghost=true;p[0]=g.x;p[1]=g.z;}
 return false;
}
function navPoint(a){
 const o=a.o,q=a.pick?.ship||a.pick||a.target?.ship||a.target;
 if(a.type==='wing')return q||o;
 const angle=a.pick&&q?wrap(Math.atan2(o.x-q.x,o.z-q.z)-o.yaw):0;
 const yaw=o.yaw+clamp(angle,-a.limit,a.limit),[x,z]=fwd(yaw);
 return {yaw,x:o.x+x*a.run*CM,z:o.z+z*a.run*CM};
}
function advise(s){
 const foes=G.ships.filter(t=>t.team&&alive(t)&&!!t.low===!!s.low);
 let t,path,kind=G.aim;
 if(G.phase==='move'){path=bestMoves(s).best;if(!path?.valid)return float(s,'NO COURSE','#ffd071');}
 else if(kind==='bays'){
 const choices=PRESETS(bayN(s),s),sq=choices[G.craftPick%choices.length],goal=aiGoal({from:s,sq,x:s.x,z:s.z,team:0,low:s.low});t=goal?.ship||goal;
 }else if(kind==='torp')t=foes.filter(q=>{const a=torpAim(s,[q.x,q.z]);return a&&!a.why&&!blocked(s,q)&&Math.abs(wrap(a.yaw-Math.atan2(s.x-q.x,s.z-q.z)))<.03}).sort((a,b)=>distCm(s,a)-distCm(s,b))[0];
 else if(kind==='nova')t=foes.filter(q=>{const h=novaAim(s,[q.x,q.z]);return !h.why&&Math.hypot(h.x-q.x,h.z-q.z)<NOVA_R}).sort((a,b)=>shipPts(b)-shipPts(a))[0];
 else if(kind==='mds'){const p=mdsBest(s);t={x:p[0],z:p[1]};}
 else {let best=-Infinity;for(const q of foes){const team=crewFor(s,q);if(!team.length)continue;const value=mindOf(0)==='ev'?evHits(q,team.reduce((a,m)=>a+evShot(m,q),0)):team.length*3-q.hp*(q.escort?3:1)+(q.escort?0:2);if(value>best){best=value;t=q;}}}
 if(!path&&!t)return float(s,'NO TARGET','#ffd071');
 G.plan={s,t,path,kind,phase:G.phase,mix:G.craftPick,combine:G.combine};
}
function navUI(){
 const boxes=hud.nav??=Array.from({length:6},()=>{const b=spawn({style:'display:none;',text:'',press:{}});globalThis.bfgBoxes.push(b);return b});
 const s=G.ships[G.sel],a=G.nav,m=G.phase==='move',live=!G.auto&&!RP&&!G.prompt&&(a||G.tbAim||(!G.busy&&(m||G.phase==='shoot')));
 let b=G.plan;if(!live||b&&(b.s!==s||b.kind!==G.aim||b.phase!==G.phase||b.mix!==G.craftPick||b.combine!==G.combine)){G.plan=b=null;G.plot=null;}
 const keys=[];let msg='';const add=(title,f)=>keys.push([title,f]);
 if(live){
 if(G.plot){msg=G.plot===true?'Tap an enemy ship':G.plot.name+' · tap predicted destination';add('CANCEL',()=>G.plot=null);add('CLEAR ALL',()=>{G.ghosts=[];G.plot=null});}
 else if(b){const q=b.path||b.t;msg=(b.manual?'':'AI · ')+(b.path?'Course':q.name||'Intercept')+' · '+distCm(s,q).toFixed(1)+' cm';add('CANCEL',()=>G.plan=null);add(b.path?'MOVE':b.kind==='bays'?'LAUNCH':'FIRE',()=>{G.plan=null;if(b.path)commitCourse({s,path:q,exact:true});else if(!b.kind)fire(s,q).then(()=>over());else if(b.kind==='bays'){const choices=PRESETS(bayN(s),s);launchOrder(s,choices[G.craftPick%choices.length],q.unit?{ship:q}:{x:q.x,z:q.z});}else if(b.kind==='torp')directLaunch(s,[q.x,q.z]);else if(b.kind==='nova')novaFire(s,[q.x,q.z]).then(()=>over());else click([q.x,q.z]);});}
 else if(a){const o=a.o,wing=a.type==='wing',p=navPoint(a);
 msg=wing?craftShort(o.sq)+' · '+Math.round(waveSpeed(o)*10)+' cm · '+(a.pick?.ship?.name|| (a.pick?'new course':'tap target or point')):'S'+o.str+' · '+(o.kind||'torpedo')+' · '+a.run+'cm · '+(a.limit?Math.round(wrap(p.yaw-o.yaw)*180/Math.PI)+'°':'straight');
 if(a.pick||wing||a.limit)add(a.pick?'CANCEL':wing?'KEEP':'AHEAD',()=>{if(a.pick)a.pick=null;else{G.nav=null;a.done(wing?null:{yaw:o.yaw,run:a.run})}});
 if(wing||a.limit){add('AI',()=>{a.pick=wing?aiGoal(o):a.target||null});add('+ GHOST',()=>G.plot=true);}
 if(o.kind==='missile'){const lengths=runs61(o);if(lengths.length>1)add('CM +',()=>a.run=lengths.find(n=>n>a.run)||lengths[0]);}
 if(a.pick||!wing)add(wing?'SET':'RUN',()=>{G.nav=null;a.done(wing?a.pick:{...p,run:a.run})});
 }else{
 if(m&&s&&!s.moved&&!G.head&&alive(s)&&!s.team&&moveRules(s).step43){msg=label43(s)+(s.spd?' · '+sunDial45(G.sun)+' into/away/beam '+moveRules(s).speeds.map(x=>Math.round(x*10)).join('/'):'  ·  turn every 20cm');add(s.spd?'PIVOT':moveRules(s).tm?'TURN':'AHEAD',()=>{const path=stepPath43(s,0,0);G.head={s,sp:path.span,h:0,path,locked:true}})}
 if(m&&G.head&&s?.order==='aaf'&&s.faction==='necrons'){
  const r=moveRules(s);msg=(r.tm?'TURN '+Math.round(s.travel43/2)+' · up to '+s.turn+'°':'STRAIGHT')+' · '+Math.round(r.run*10)+' cm left'+(r.run<.00001?' · final pivot':'');
 }
 if(m&&s?.spd&&G.head?.path?.cap43!=null){const p=G.head.path;msg=sunDial45(G.sun)+' · '+label43(s)+' · '+['INTO SUN','AWAY','ABEAM'][p.aspect43]+' · '+(p.len*10).toFixed(1)+' / '+Math.round(p.cap43*10)+' cm'}
 if(m&&!G.head&&!G.tbAim&&s&&!s.team&&!s.moved&&s.order==='ctnh'&&moveRules(s).turns===2){const R=moveRules(s);if(R.max+1e-6>=R.piv)add('PLOT TURNS',()=>doubleCourse(s));msg=R.max+1e-6<2*R.piv?'Need '+(20*R.piv)+' cm for two turns · speed '+(10*R.max)+' cm':R.piv?'Move '+(10*R.piv)+' cm before each turn':'Turn twice within your speed'}
 if(m&&!G.tbAim)add(G.arcs?'ARCS ✓':'ARCS',()=>G.arcs=!G.arcs);
 if(!G.tbAim&&!G.head&&!G.wsel&&s&&alive(s)&&!s.team&&(!m||!s.moved))add(m?'AI MOVE':'AI AIM',()=>advise(s));
 if(!m||G.tbAim)add('+ GHOST',()=>G.plot=true);
 if(G.ghosts?.length&&!m)msg='Tap a cyan ghost while aiming';
 }
 }
 const w=Math.min(370,canvas.width-24),x=(canvas.width-w)/2,n=keys.length;
 boxes.forEach((box,i)=>{const label=i===5?msg:keys[i]?.[0];if(!label){put(box,'style','display:none;');return;}
 put(box,'text',label);put(box,'style',(i===5?'background:#161523ed;':PLATE)+`position:absolute;z-index:6;left:${x+(i===5?0:i*w/n)}px;width:${i===5?w:w/n-2}px;${a||G.tbAim?'bottom:calc(env(safe-area-inset-bottom) + '+(i===5?106:62)+'px)':'top:'+((canvas.width<700?126:80)+(i===5?43:0))+'px'};height:${i===5?24:41}px;line-height:${i===5?24:37}px;font-size:${n>4?11:12}px;font-weight:bold;text-align:center;color:${i===5?'#95f5ff':'#ffdc8e'};white-space:nowrap;overflow:hidden;`);if(i!==5&&(globalThis.deckPress1046(box)||KP("aux"+i))){play('click',.5);keys[i][1]()}});
}

const capitalTrim=spawn({capitalHelm:{snapCm:{min:0,max:3,value:1.6}}});
// Manual helm only. Snap the endpoint, never relax the class's pivot or angle.
function capitalCourse(s,p,raw){
 if(s.escort||s.cls==='levi96'||s.cls==='rok87'||!(pointer.touch||canvas.width<700||shallow()))return null;
 const R=moveRules(s),pad=capitalTrim.capitalHelm.snapCm.value*CM;
 if(!pad||R.step43||R.free||R.turns!==1||!R.tm||R.max<R.piv)return null;
 const f=fwd(s.yaw),dx=p[0]-s.x,dz=p[1]-s.z,a=dx*f[0]+dz*f[1];
 if(a<=0||a<R.piv-pad)return null;
 const d=clamp(a,Math.max(R.min,R.piv),R.max),x=s.x+f[0]*d,z=s.z+f[1]*d;
 if(Math.hypot(p[0]-x,p[1]-z)>pad)return null;
 const sp={a:d,b:0,line:true,lo:-R.tm,hi:R.tm},path=turnPath(s,sp,0);
 if(!path.valid||path.off!==raw.off)return null;
 return {s,sp,path,h:0,locked:true,straight:true,alternate:raw.valid&&Math.hypot(raw.x-x,raw.z-z)>.001?raw:null};
}
function click(p) {
  // This is an inspection, never a selection or an answer. The attack coroutine owns its original target.
  if (p && G.prompt?.braceTarget) {
    const pr=G.prompt, q=G.ships[shipAt(p)];
    if(q && alive(q) && !q.gone && !!q.low===(tbl==='low')){
      pr.peek=q;pr.expanded=true;play('click',.55);
    }else {pr.expanded=false;pr.peek=pr.braceTarget}
    return;
  }
  if (!p || G.prompt) return;
  if(G.dockTap){G.dockTap(p);return}
  if(navTap(p))return;
  if(G.tbAim){const {w,res}=G.tbAim,x=p[0]-w.x,z=p[1]-w.z;if(Math.hypot(x,z)<.08)res(null);else res({x:p[0],z:p[1],name:'bearing '+Math.round((Math.atan2(x,-z)*180/Math.PI+360)%360)+'°'});return;}
  const RP = G.riftPick;
  if (RP) {
    if (RP.step === "spot") { if (!RP.okAt(p[0], p[1])) { float({ x: p[0], z: p[1] }, "out of reach or no room", "#ff8a7a"); return; } RP.spot = { x: p[0], z: p[1] }; RP.step = "face"; play("click", .6); return; }
    const sp = RP.spot; if (Math.hypot(p[0] - sp.x, p[1] - sp.z) < .05) return; play("click", .6); RP.res({ ...sp, yaw: Math.atan2(-(p[0] - sp.x), -(p[1] - sp.z)) }); return;
  }
  if (G.phase === "terrain") {
    const TT = G.ter; if (!TT || TT.step !== "place" || TT.turn !== 0 || !TT.piece || !TT.wait) return;
    if (!pieceOK(TT.piece, p[0], p[1])) { float({ x: p[0], z: p[1] }, "no room: keep clear of other pieces and the zones", "#ff8a7a"); return; }
    const T = addPiece(TT.piece, p[0], p[1]), extra = isPlanet(T) ? planetExtras(T) : [];
    say(`You place ${T.kind === "planet" ? `a ${T.size} planet` : T.kind === "rocks" ? "an asteroid field" : T.kind === "cloud" ? "a gas/dust cloud" : "a warp rift"}`, [T.dims ?? `${Math.round(T.r * 2 / CM)}cm across`, ...extra].join(" · "));
    TT.piece = null; TT.pick = null; TT.wait("placed"); return;
  }
  if (G.busy) return;
  const i = p.ghost?-1:shipAt(p), s = G.ships[G.sel];
  if(G.aaUnit&&i>=0&&G.ships[i].team===0&&!G.aim&&!G.wsel&&G.ships[i].unit!==G.aaUnit){
    if(!G.aaCommitted&&G.aaChoices.includes(G.ships[i].unit)){G.aaUnit=G.ships[i].unit;G.sel=i;G.head=null;}else float(G.ships[i],'NOT ACTIVE','#ffc770');return;
  }
  // your attack craft: click a wave, then where it goes (an enemy ship, a ship of yours for CAP, or a spot)
  if (/move|shoot/.test(G.phase) && !G.aim && !G.auto) {
    const mw = G.waves.find((w) => w.team === 0 && w.sq.length && Math.hypot(w.x - p[0], w.z - p[1]) < .16);
    if (mw && G.wsel !== mw) { G.wsel = mw; play("click", .6); float(mw, "CLICK WHERE THEY GO", "#ffd9a0"); return; }
    if (G.wsel && G.waves.includes(G.wsel)) {
      const w = G.wsel, t = i >= 0 ? G.ships[i] : null; G.wsel = null;
      redirectWing(w,t,p);return;
    }
  }
  if (G.phase === "deploy") {
    const D = G.dep; if (!D || D.step !== "place" || D.turn !== 0 || !D.pick || !D.wait) return;
    const L = layout(D.pick, p); if (!L.ok) { float({ x: p[0], z: p[1] }, invasion()?"Clear terrain · 50 cm from enemies":"no room there", "#ff8a7a"); return; }
    placeUnit(D.pick, L); D.wait();
  } else if (G.phase === "move") {
    if (i >= 0 && G.ships[i].team === 0 && alive(G.ships[i]) && !G.ships[i].moved && i !== G.sel) { G.sel = i; play("click", .6); return; }
    if (s && s.team === 0 && alive(s) && !s.moved) {
      if (G.head) {
        if(G.head.double)return;
        const H = G.head; G.head = null;
        if (!H.sp?.step43&&Math.hypot(p[0] - s.x, p[1] - s.z) < s.base * 1.5) { play("click", .4); return; }
        commitCourse(H); return;
      }
      if(doubleCourse(s,p))return;
      const path = pathFor(s, p[0], p[1]);
      const straight=capitalCourse(s,p,path);
      if(straight){G.head=straight;play('click',.6);return;}
      if(path.span?.step43){G.head={s,sp:path.span,h:path.h,path,locked:true};play('click',.6);return;}
      if(path.valid&&G.arcs&&(!path.span||path.span.hi-path.span.lo<=.03)){G.plan={s,path,manual:true,kind:G.aim,phase:G.phase,mix:G.craftPick,combine:G.combine};return;}
      if (path.valid && path.span && path.span.hi - path.span.lo > .03) { G.head = { s, sp: path.span, h: path.h, path, locked:canvas.width<700||pointer.touch }; play("click", .6); return; }
      if (path.valid) { G.busy = true; G.undo = stage43(s); moveShip(s, path).then(() => { G.busy = false; driveNext(s); }); }
      else float(s, path.formed ? "can't go there" : "keep within 15cm of your squadron", "#ff8a7a");
    }
  } else if (G.phase === "shoot") {
    if (G.aim === "mds" && s && s.mds === 3) { mdsFire(s, p).then(() => over()); return; }
    if (G.aim === "nova" && s) { novaFire(s, p).then(() => over()); return; }
    if (G.aim === "bays" && s) {
      const bw = baysReady(s); if (!bw) { G.aim = false; return; }
      const sq = PRESETS(bayN(s), s)[G.craftPick % PRESETS(bayN(s), s).length], tgt = i >= 0 ? G.ships[i] : null;
      launchOrder(s, sq, tgt && (tgt !== s || fIdx(sq,s)>=0) ? { ship: tgt } : { x: p[0], z: p[1] }); return;
    }
    if (G.aim && s) { directLaunch(s, p); return; }
    const ord = s && ordAt(p, 0); if (ord && i < 0) { fireAtOrd(s, ord); return; }
    if (i >= 0 && G.ships[i].team === 0 && alive(G.ships[i])) { G.sel = i; play("click", .6); return; }
    if (s && i >= 0 && (G.ships[i].team === 1||ownWreck67(s,G.ships[i]))) { const t = G.ships[i]; if (canHit(s, t)) fire(s, t).then(() => over()); else float(t, s.faction==='tyranids'&&mates(s).some(m=>m.weapons.some(w=>!w.fired&&reach(m,w,t)))?'CLOSEST OR MARKED ONLY':"out of arc or range", "#ff8a7a"); }
  }
}

globalThis.spawnBox = spawn;
globalThis.bfgG = () => G;   // the bench and my test plays read the table through this
// ---- the HUD: iron plates with brass edges
const PLATE = "background: linear-gradient(#2a2230, #17121b); border: 2px solid #8a6a32; box-shadow: 0 0 0 1px #000, 0 6px 18px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,220,160,.15); border-radius: 6px; color: #f1e6d0; font-family: Georgia, serif;";
function makeHud() {
  const H = {}, spawn = (o) => { const b = globalThis.spawnBox(o); globalThis.bfgBoxes.push(b); return b; };
  H.banner = spawn({press:{}, text: "", style: "" });
  H.hint = spawn({ text: "", style: "" });
  H.card = spawn({ text: "", style: "",scroll:{} });
  H.fleet = spawn({ text: "", style: "" });
  H.btn = spawn({ text: "", style: "", press: {} });
  H.again = spawn({ text: "", style: "", press: {} });
  H.torp = spawn({ text: "", style: "", press: {} });
  H.combine = spawn({ text: "", style: "", press: {} });
  H.undo = spawn({ text: "", style: "", press: {} });
  H.orders = Object.keys(ORDERS).map((key) => ({ key, b: spawn({ text: "", style: "", press: {} }) }));
  H.roster = []; for (let i = 0; i < 6; i++) H.roster.push(spawn({ text: "", style: "", press: {} }));
  H.ask = spawn({ text: "", style: "" }); H.yes = spawn({ text: "", style: "", press: {} }); H.no = spawn({ text: "", style: "", press: {} });
  H.dial = spawn({ text: "", style: "" });
  H.shadow = spawn({ text: "", style: "" });
  H.gnomon = spawn({ text: "", style: "" });
  H.marks = []; for (let i = 0; i < TURNS; i++) H.marks.push(spawn({ text: "", style: "" }));
  H.log = []; for (let i = 0; i < 3; i++) H.log.push(spawn({ text: "", style: "" }));
  H.dice = [];
  H.result = spawn({ text: "", style: "" });
  H.v=66;H.defs63=UPS;H.rules63=SCENS;H.cmd63=ORDERS;
  // Build the terrain panel separately from the opening frame.
  H.terrain81=()=>{if(H.tZone)return;
  // the battlefield set-up
  H.tHead = spawn({ text: "", style: "" }); H.tText = spawn({ text: "", style: "" });
  H.tZone = ZONES.map(() => spawn({ text: "", style: "", press: {} }));
  H.tRoll = spawn({ text: "", style: "", press: {} });
  H.tMode = [0, 1].map(() => spawn({ text: "", style: "", press: {} }));
  H.tGo = spawn({ text: "", style: "", press: {} });
  H.tAgain = spawn({ text: "", style: "", press: {} });
  H.tPal = ["planet:small", "planet:medium", "planet:large", "rocks", "cloud", "rift", "done"].map((k) => ({ k, b: spawn({ text: "", style: "", press: {} }) }));
  };
  // restart / surrender
  H.menu = spawn({ text: "", style: "", press: {} });
  H.scHead = spawn({ text: "", style: "" }); H.scText = spawn({ text: "", style: "",scroll:{} }); H.craft = spawn({ text: "", style: "", press: {} }); H.dis = spawn({ text: "", style: "", press: {} }); H.board = spawn({ text: "", style: "", press: {} }); H.orbit = spawn({ text: "", style: "", press: {} }); H.scBtn=[]; H.menu119=()=>{if(H.scBtn.length)return; H.scBtn = Object.keys(SCENS).map((k) => ({ k, b: spawn({ text: "", style: "", press: {} }) })); H.missionSheet.children=[H.scHead,H.scText,...H.scBtn.map(q=>q.b),...H.scMode,...H.scRole,H.scGo,H.aa];};
  H.scMode = [0, 1].map(() => spawn({ text: "", style: "", press: {} })); H.scRole = [0, 1].map(() => spawn({ text: "", style: "", press: {} })); H.scGo = spawn({ text: "", style: "", press: {} }); H.speed = spawn({ text: "", style: "", press: {} }); H.tbl = spawn({ text: "", style: "", press: {} });
  H.alt = spawn({ text: "", style: "", press: {} });
  H.keys = spawn({ text: "", style: "" }); H.keyTip = spawn({ text: "", style: "" });
  H.aa=spawn({text:'',style:'display:none',press:{}});
  H.missionSheet=spawn({style:'position:absolute;inset:0;z-index:2;pointer-events:none;',children:[H.scHead,H.scText,...H.scBtn.map(q=>q.b),...H.scMode,...H.scRole,H.scGo,H.aa]});
  H.ap=Array.from({length:3},()=>spawn({text:'',style:'display:none',press:{}}));  return H;
}
function shipyard63(H){
  const spawn=o=>{const b=globalThis.spawnBox(o);globalThis.bfgBoxes.push(b);return b};
  H.bHead = spawn({ text: "", style: "" });
  H.bAdd = Array.from({ length: 20 }, () => ({ b: spawn({ text: "", style: "", press: {} }) })); H.bList = spawn({ text: "", style: "", press: {} }); H.pkBg = spawn({ text: "", style: "" }); H.pk = Array.from({ length: 26 }, () => spawn({ text: "", style: "", press: {} }));
  H.bTab = [0, 1].map(() => spawn({ text: "", style: "", press: {} }));
  H.bReset = spawn({ text: "", style: "", press: {} });
  H.bRoll99=spawn({text:"",style:"display:none",press:{}});
  H.bCmd = spawn({ text: "", style: "", press: {} });
  H.bRows = []; for (let i = 0; i < 10; i++) H.bRows.push({ t: spawn({ text: "", style: "",press:{} }), bs: ["join", "split", "plus", "minus", "star", "torp", "up"].map((k) => ({ k, b: spawn({ text: "", style: "", press: {} }) })) });
  H.uBg = spawn({ text: "", style: "" }); H.uOpts = Object.keys(UPS).map(k=>({k}));
  const n=Math.max(18,...[...new Set(Object.values(UPS).map(u=>u.cat))].map(c=>H.uOpts.filter(q=>UPS[q.k].cat===c).length));
  H.fitSlots=Array.from({length:n},()=>spawn({text:'',style:'display:none',press:{}})); H.uDone = spawn({ text: "", style: "", press: {} });
  H.bReady = spawn({ text: "", style: "", press: {} });
H.sectorPanel=Array.from({length:24},()=>spawn({text:'',style:'display:none',press:{}}));H.reg=Array.from({length:3},()=>spawn({text:'',style:'display:none',press:{}}));H.uTabs=Array.from({length:13},()=>spawn({text:"",style:"",press:{}})); 
  H.naval1002=Array.from({length:4},()=>spawn({text:'',style:'display:none',press:{}}));
  H.read1002=Array.from({length:6},(_,i)=>spawn({text:'',style:'display:none',...(i<3?{press:{}}:{})}));
  const parts=[...H.naval1002,...H.read1002,H.bHead,...H.bAdd.map(q=>q.b),H.bList,...H.bTab,H.bReset,H.bCmd,H.bRoll99,...H.bRows.flatMap(r=>[r.t,...r.bs.map(q=>q.b)]),H.pkBg,...H.pk,H.uBg,...H.uTabs,...H.fitSlots,H.uDone,...H.reg,...H.sectorPanel];
  H.tray=spawn({style:'display:none',scroll:{},children:parts});
 }
const put = (b, k, v) => { if (b[k] !== v) b[k] = v; };
// ---- the fleet builder: rows of your ships and squadrons, buttons to add, join, split and seat the commander
// the fleet picker: a pop-up tree. Top groups (IMPERIUM, CHAOS, XENOS) open one at a time; under each its factions,
// under each faction its fleet lists. Any list may be taken on either side (mirror matches included).
const owners101=[["gothic", "The Wrath of Mars"], ["bakka", "Victory’s Honour"], ["crusade13", "The Styx Coven"], ["crusade", "Wings of Fury"], ["explorator", "Tyrants of the Forge"], ["explorator", "Four Suns of Mars", 2], ["greentide", "Da Looted Armada"], ["corsair", "Eclipse of the Stars"], ["dynasty", "The Shrouded Court"], ["dynasty", "War of the Ancients", 2], ["merchantfleet", "The Silk Convoy"], ["kororvesh", "The Eternal Watch"], ["kabal5", "Six Blades of Midnight", 4], ["kabal5", "The Four Talons"], ["kabal5", "Court of the Succubi", 2], ["kabal5", "Symphony of Torment", 3], ["hivefleet", "The Twin Devourers"], ["gestating", "Brood of Scylla"], ["vanguard4", "The Prowling Shadow"]];
function drawPicker(phone, B, BB, L, top, W) {
  const rows = [], keys = Object.keys(LISTS), tops = ["IMPERIUM", "CHAOS", "XENOS"];
  const current=B.list ?? (B.team ? 'incursion' : 'gothic');
  if(BB.pick.options && B.inq) inqOptions(rows,B); else for (const g of tops) {
    rows.push({ t: `${BB.pick.exp === g ? "▾" : "▸"} ${g}`, top: g });
    if (BB.pick.exp !== g) continue;
    const facs = [...new Set(keys.filter(k=>treeOf(k)[0]===g).map(k=>treeOf(k)[1]))];
    for (const f of facs) {
      const open=facs.length===1 || (BB.pick.branch ?? treeOf(current)[1])===f;
      rows.push({t:(facs.length===1?'':open?'▾  ':'▸  ')+f,head:true,branch:facs.length>1?f:null,open});
      if(!open)continue;
      for (const k of keys.filter(k=>treeOf(k)[0]===g && treeOf(k)[1]===f)) {
        rows.push({t:LISTS[k].name,k,on:current===k&&!B.owner});
        for(const [list,label,page=1] of owners101)if(list===k){
          const fleet=ownerFleet(B.team,list,page);
          fleet.fleetTitle1002=label;
          rows.push({t:'★  '+label+'  ·  '+buildPts(fleet),fleet,on:current===list&&Number(B.owner)===page});
        }
      }
      if(f==="INQUISITION") for(const ord of ordos) rows.push({t:`${B.inq?.ord===ord?"Edit":"Attach"} Ordo ${ord} · ${hostOK(B)?listOf(B).name:"Gothic"}`,ord,on:B.inq?.ord===ord});
    }
  }
  const rh = phone?40:38, x0 = `calc(env(safe-area-inset-left) + ${phone ? 8 : 14}px)`, y0 = top + (phone ? 28 : 34), h = Math.min(rows.length, hud.pk.length) * rh + 16;
  put(hud.pkBg, "style", `${PLATE} position: absolute; left: ${x0}; top: ${y0}px; width: ${W}px; height: ${h}px; z-index: 6; pointer-events: none;`);
  hud.pk.forEach((b, i) => {
    if(!BB.pick)return;const r = rows[i]; if (!r) { put(b, "style", "display: none;"); return; }
    put(b, "text", r.t);
    const ind = r.top ? 8 : r.head ? 18 : r.fleet ? 38 : 28, col = r.top ? '#ffd23f' : r.head ? '#e9c88a' : r.on ? '#9fe8a0' : r.fleet ? '#9fd8ff' : '#f1e6d0';
    put(b,'style',`position:absolute;left:${x0};top:${y0+8+i*rh}px;width:${W}px;height:${rh}px;padding:0 8px 0 ${ind}px;display:flex;align-items:center;z-index:7;font:${r.top||r.head?700:400} ${phone?(W<280?12:13):14}px Georgia,serif;letter-spacing:${r.top||r.head?'.08em':'normal'};color:${col};${r.on?'background:rgba(159,232,160,.1);':r.top?'background:#ffffff08;':''} &:hover{background:rgba(255,210,63,.12);}`);
    if (!globalThis.deckPress1046(b)) return;
    if(r.branch){BB.pick.branch=r.open?'':r.branch;play('click',.5);return}
    if(r.fleet){BB.lists[BB.side]=r.fleet;BB.pick=null;play('clank',.6);hud.tray.scroll.y=0;return}
    if (r.ord) {
      const d=hostOK(B)?B:defaultBuild(B.team,"gothic"); BB.lists[BB.side]=d;
      if(d.inq?.ord!==r.ord) d.inq={ord:r.ord,rr:0,guard:true}; d.cmd=true; fixAdm(d); BB.pick.options=true; play("clank",.6);return;
    }
    if(r.option){const k=r.option;play("click",.6);
      if(k==="remove"){ delete B.inq; BB.pick=null; }
      else if(k==="done") BB.pick=null;
      else if(k==="back") BB.pick.options=false;
      else if(k==="rr") B.inq.rr=(B.inq.rr+1)%3;
      else B.inq[k]=!B.inq[k]; return;
    }
    if (r.top) { play("click", .5); BB.pick.exp = BB.pick.exp === r.top ? null : r.top; }
    else if (r.k) { play("clank", .6); const d = defaultBuild(B.team, r.k,G.scen==='fleet'||G.scen==='purge'||G.scen==='strike'||G.scen==='escalation'||G.scen==='domination'); d.list = r.k; d.units = d.units.filter((u) => u.ships.every((c) => LISTS[r.k].ships.includes(c))); BB.lists[BB.side] = d; BB.pick = null; say(`${sideOf(d)}: ${LISTS[r.k].name}`, LISTS[r.k].note); }
  });
  return true;
}
const systems=['Anchor','Geth','Morrow','Bastion','Cinder','Vesper','Crown'],routes=[[1,2],[0,3],[0,3],[1,2,4,5],[3,6],[3,6],[4,5]];
const objectives=['Gunnery practice · damage every capital','Extended duty · break more points','Blood bond · save over half your capitals','Fleet experience · flagship retains 75%','No quarter · break half their points','Vendetta · cripple','Meteor storm · win','Signal loss · save half your escorts','Unexpected help','Navigation hazards','Fresh captain · earn your cost','Enemy plans · board a capital','Surprise attack · win','Intelligence · raid or board','Experimental · protect','Desperate mission · protect','Decoy','Hit and run · win by turn'];
function front(B){const own=records[B.list]?.own||[0];return systems.map((_,i)=>i).filter(i=>!own.includes(i)&&routes[i].some(x=>own.includes(x)))}
function chart(phone){const bb=G.build,boxes=hud.sectorPanel;for(const b of boxes)put(b,'style','display:none');if(!bb||G.phase!=='build'||bb.pick||bb.up!=null||G.prompt)return false;
 const B=bb.lists[bb.side],W=Math.min(420,canvas.width-72),scale68=Math.min(1,(canvas.safeArea[3]-6)/480),T=scale68<1?canvas.safeArea[1]+3:Math.min(74,canvas.height-480);function card(i,x,y,w,h,t,on=false){const b=boxes[i];put(b,'text',t);put(b,'style',`${PLATE}position:absolute;z-index:${61+i};left:${10+x}px;top:${T+(y-T)*scale68}px;width:${w}px;height:${h*scale68}px;background:${on?'#503318':'#100f1d'};color:${on?'#ffd96c':'#ead6b2'};display:flex;align-items:center;justify-content:center;text-align:center;white-space:pre-line;font-size:${scale68<.8?10:12}px;`);return globalThis.deckPress1046(b)}
 if(!bb.chart){if(card(0,0,43,W,29,'SECTOR   /   RESERVES   /   SUB-PLOTS',true))bb.chart=1;return false}
 card(0,0,T,W,480,'');for(let i=0;i<3;i++)if(card(1+i,i*W/3,T+5,W/3,35,['SECTOR','RESERVES','PLOTS'][i],bb.chart===i+1))bb.chart=i+1;
 if(card(23,8,T+430,W-16,40,'RETURN TO MUSTER',true))bb.chart=null;
 if(bb.chart===90){
  const R=records[B.list],prior=R?.war91,live=prior&&!prior.verdict,foe=bb.lists[1],enemy=live?prior.enemy:foe.list
  const ids=Object.keys(factions91).filter(k=>k!==side91(enemy)&&k!==side91(B.list)),picks=bb.picks91
  card(4,5,T+44,W-10,64,(prior?status91(R)+' · ':'')+(live?'':'NEW WAR · ') +factions91[side91(enemy)]+'\nTake their last system. Protect yours.\nOPTIONAL RAIDERS · rotate on raid missions')
  ids.forEach((k,i)=>{const on=picks.includes(k);if(card(5+i,5+i%2*(W-10)/2,T+112+Math.floor(i/2)*36,(W-14)/2,34,(on?'✓ ':'')+factions91[k],on)){if(on)picks.splice(picks.indexOf(k),1);else picks.push(k);bb.err91=''}})
  const raider=raid91()&&picks.length?picks[(live?prior.cursor:0)%picks.length]:null
  const next=raider?factions91[raider]+' · RAID':factions91[side91(enemy)]+(raid91()?' · RAID':' · CONQUEST')
  card(17,5,T+296,W-10,67,bb.err91||('NEXT · '+next+'\n'+(raid91()?'Raids never change control.':('You → '+systems[live&&front(B).includes(B.goal)?B.goal:live?front(B)[0]:[1,2].includes(B.goal)?B.goal:1]))+'\n'+(live?'Enemy: '+R.rivals66.map(k=>systems[k]).join(', '):'Start: Anchor vs Crown · register kept')))
  if(card(18,5,T+367,W-10,54,readFailure?'SAVE UNAVAILABLE':!readyLog?'READING REGISTER':(prior&&!live?'START NEW WAR':'MUSTER')+'  ▸',true)&&readyLog&&!readFailure&&bb.done){
   let opp=foe
   if(raider||side91(foe.list)!==side91(enemy)){
    const candidates=raider?Object.keys(LISTS).filter(id=>side91(id)===raider):[enemy]
    opp=null
    for(const id of candidates){const q=muster91(id);if(q){opp=q;break}}
    if(!opp){bb.err91='No legal preset for this mission.\n'+(raider?'Deselect '+factions91[raider]+' or choose another raid.':'Muster '+factions91[side91(enemy)]+' or choose another mission.');return}
   }
   const rec=records[B.list]??={renown:1,hulls:{},turn:0}
   if(!live){rec.own=[0];rec.rivals66=[6];rec.war91={enemy,player:1,rival:1,games:0,cursor:0,bases:{}};delete B.second66}
   rec.war91.picks=picks.slice();for(const k of picks)rec.war91.bases[k]??=Math.floor(Math.random()*systems.length)
   G.raider91=raider;bb.lists[1]=opp;bb.primary91=foe;saveService();bb.chart=null;play('clank',.8);const d=bb.done;bb.done=null;d()}
  return true}
 if(bb.chart===2&&B.list==='expedition'){
  const k=support66(B),pool=reservePool(B),cycle=d=>{const i=partners66.indexOf(k);B.support66=partners66[(i+d+partners66.length)%partners66.length]};
  if(card(4,4,T+48,42,45,'◀'))cycle(-1);
  if(card(5,48,T+48,W-96,45,'SUPPORT · 3:1\n'+LISTS[k].name,true))cycle(1);
  if(card(6,W-46,T+48,42,45,'▶'))cycle(1);
  pool.slice(0,14).forEach((c,i)=>{const n=isEsc(c)?2:1;if(card(7+i,5+i%2*(W-10)/2,T+96+Math.floor(i/2)*39,(W-10)/2-2,37,short(c)+(n===2?' ×2':'')+' · '+costOf(B,c)*n))B.units.push({ships:Array(n).fill(c),support66:k,escort66:n===2})});
  const m=ledger111(B,UPS);card(21,5,T+373,W-10,50,checkReserve(B)||('Fortune '+m.spent+'/'+m.rating+' · '+buildPts(B)+' pts\n'+(k==='crusade'?'No xenos allies':'Tap to add · standard fits')));return true
 }
 if(bb.chart===2){const pool=reservePool(B),p=pool.slice(bb.more?18:0,bb.more?36:18);if(card(4,6,T+44,W-12,65,(B.list==='greentide'?'LOOTED CRUISERS':p.length?'NAVY RESERVES':'No reserve pool here')+' · '+(B.list==='bakka'?4:3)+':1\n'+(checkReserve(B)||buildPts(B)+' pts · tap to add')+(pool.length>18?" · MORE ▸":"")))bb.more=!bb.more;p.forEach((c,i)=>{if(i<18&&card(5+i,i%2*W/2,T+110+Math.floor(i/2)*34,W/2,33,short(c)+' '+costOf(B,c)))B.units.push({ships:[c]})})}
 if(bb.chart===3){const tab=bb.pg||0;if(card(4,6,T+50,W-12,40,['LEGACIES OF WAR','CHANCE CIRCUMSTANCES','SECRET PLOYS'][tab]+'  ▸',true))bb.pg=(tab+1)%3;for(let i=0;i<6;i++){const n=tab*6+i;card(5+i,5,T+100+i*45,W-10,43,(i+1)+' · '+objectives[n]+([2,8,9,16].includes(n)?' · reroll':''))}card(11,5,T+375,W-10,45,'Campaign rolls table then row at muster.\nTargets automatically assigned.')}
 if(bb.chart===5){const R=records[B.list];if(!R||B.team||!B.service||G.auto){bb.chart=1;return true}const pool=listOf(B).ships.filter(c=>CLASSES[c]&&POINTS[c]>0&&(!R.trades61||isEsc(c)||['killkroozer','terrorship','basha'].includes(c))),n=bb.qty25||1;
 const fleet=R.extra25||[],view=bb.register25||!R.grants25,items=view?fleet:pool,pg=bb.pg25||0;
 if(card(4,6,T+50,W-12,50,(view?'REGISTER · tap to add to muster':'CLAIM ×'+R.grants25+(R.trades61?' · cruiser or ':' · one capital or ')+n+' escort'+(n===1?'':'s'))+'\n'+(view?'View available grants':'Change escort count'),true)){if(view)bb.register25=false;else bb.qty25=n%5+1;bb.pg25=0}
 items.slice(pg*10,pg*10+10).forEach((v,i)=>{const c=view?v.c:v,count=view?v.count:isEsc(c)?n:1;if(card(5+i,5+i%2*(W-10)/2,T+105+Math.floor(i/2)*48,(W-10)/2,46,short(c)+' ×'+count+'\n'+costOf(B,c)*count+' pts')){if(view){if(!B.units.some(u=>u.extra25===v.id)){B.units.push({ships:Array(count).fill(c),extra25:v.id});bb.chart=null}}else if(R.grants25){R.grants25--;if(R.trades61)R.trades61--;R.extra25??=[];R.extra25.push({c,count,id:R.extra25.length+1});saveService();bb.register25=true;bb.pg25=0}}});
 if(card(16,6,T+352,W/2-8,55,'PAGE '+(pg+1)))bb.pg25=(pg+1)%Math.max(1,Math.ceil(items.length/10));if(card(17,W/2,T+352,W/2-6,55,'REGISTER')){bb.register25=true;bb.pg25=0}return true}
 if(bb.chart===4){if(B.team||G.auto){bb.chart=1;return true}const R=records[B.list],rows=Object.entries(R?.hulls||{}).filter(([id,r])=>r.damage||r.back24);card(4,5,T+48,W-10,55,'MAJOR DOCK · withdraw for one battle\n★ first repairs · tap star to change');const pg=bb.page24||0;for(const [i,[id,r]] of rows.slice(pg*5,pg*5+5).entries()){if(card(5+i,6,T+105+i*40,W-61,39,(r.label24?r.label24+' · ':'')+id+'\n'+(r.back24?'WITHDRAWN · tap to recall':(r.types26?(r.loss27?.length??Math.ceil(r.damage/(r.hit24||1)))+' missing':'−'+r.damage+' HP')+' · WITHDRAW'),!!r.back24)){if(r.back24)delete r.back24;else{withdraw24(r,R.turn);if(R.priority26===id)delete R.priority26}saveService()}if(!r.back24&&card(14+i,W-52,T+105+i*40,46,39,R.priority26===id?'★':'☆',R.priority26===id)){R.priority26=R.priority26===id?null:id;saveService()}}if(!rows.length)card(10,6,T+140,W-12,50,'No damaged ships');if(B.service&&card(11,6,T+310,W-12,45,bb.info26||'RESTORE REPAIRED ESCORTS',true))bb.info26=restore26(B)+' restored · within points cap';if(R&&!B.team&&!G.auto&&B.service&&card(12,6,T+365,W*.68,50,'REINFORCEMENTS ×'+(R.grants25||0),true)){bb.chart=5;bb.pg25=0;bb.register25=false}if(card(13,W*.71,T+365,W*.27,50,'PAGE '+(pg+1)))bb.page24=(pg+1)%Math.max(1,Math.ceil(rows.length/5));return true}
 if(bb.chart===1){const R=records[B.list],own=R?.own||[0],f=front(B);if(!f.includes(B.goal))B.goal=f[0];if(!B.team&&!G.auto&&R?.pending33){if(!G.appeals||G.service!==B.list)resume33(B.list);const a=G.appeals;if(a){card(4,6,T+60,W-12,110,'PENDING APPEALS\n'+(a.queue34?.length?name55(a.queue34[0])+' · choose':a.rolls?a.left+' granted · choose a ship':'Declare your requests before rolling'));const labels=labels34(a);labels.forEach((txt,i)=>{if(card(5+i,6,T+180+i*52,W-12,48,txt,true)){appealStep(['go','next','pass'][i]);if(!G.appeals){bb.notice33=G.honours;G.honours=null;G.service=null}}});return true}}
 if(bb.notice33){if(card(4,6,T+55,W-12,350,bb.notice33+'\n\nCONTINUE',true))bb.notice33=null;return true}
 const resume=!B.team&&!G.auto&&recover32(R,B.list);if(resume&&card(21,W*.63,T+47,W*.36,47,R.rebuild32?'REBUILD':'REGISTER',true)){bb.lists[0]=JSON.parse(JSON.stringify(R.origin31||R.roster27||R.draft32));bb.chart=null;return true}if(resume&&R.roster27&&card(20,W*.34,T+47,W*.28,48,'RESUME\nFLEET',true)){bb.lists[0]=readyFleet66(R);bb.chart=null;return true}const toggle=card(4,6,T+47,resume?W*.31:W-12,48,B.team||G.auto?'Solo fleet only':(B.service?(R?.war91?status91(R):'✓ ENLISTED'):'TAP TO ENLIST')+' · '+(R?.renown||1)+' renown',B.service);if(toggle&&!B.team&&!G.auto)B.service=!B.service;
 const invade=!B.team&&!G.auto&&G.scen==='fleet'&&R?.gifts55?.includes(52)&&f.length>1;if(invade&&card(22,2,T+300,W*.32,45,double66(B)?'CANCEL\n1500':'DOUBLE\nINVASION',true)){B.service=true;B.second66=double66(B)?null:f.find(i=>i!==B.goal)}const layout=[[1,0],[0,1],[2,1],[1,2],[0,3],[2,3],[1,4]];layout.forEach(([x,y],i)=>{const a=f.includes(i);if(card(5+i,x*W/3,T+100+y*49,W/3,44,(own.includes(i)?'★ ':B.goal===i?(R?.rivals66?.includes(i)?'✕⚑ ':'⚑ '):double66(B)&&B.second66===i?'⚑₂ ':R?.rivals66?.includes(i)?'✕ ':a?'◇ ':'· ')+systems[i]+'\n'+grade61(R,i),a)&&a){if(invade&&double66(B)&&B.goal!==i)B.second66=i;else B.goal=i;if(!B.team&&!G.auto)B.service=true}});if(card(13,6,T+350,W-12,70,(f.length?'★ yours   ✕ enemy   ⚑ attack':'SECTOR SECURED')+'\nMAJOR DOCK · WITHDRAW SHIPS',true)){bb.chart=4;bb.page24=0;bb.info26=null}}
 return true}
const quest4=['','Extended Duty','Xenos Logic Engine','Mimic Drive','Sacred Vessel','The Prize','Experimental Ship','Trooping the Colour','Punitive Strike','Colony Settlement','Reclamation Crusade','Expeditionary Group','Treasure Haul'];
const cargo4=s=>['rtsloop','rtcaravel','rtcarrack'].includes(s?.cls);
function mission4(B,n=d6()){
 const mine=G.ships.filter(s=>!s.team),caps=mine.filter(s=>!s.escort&&s.faction==='mechanicus'),cargo=mine.filter(cargo4);
 if(B.list==='explorator'&&caps.length){if(n===6&&!caps.some(s=>kindOf(s.cls)==='cr'&&!s.trial))n=4;
 if(n===1)for(const s of caps){const v=d6();if(v===1)s.hp=Math.max(1,s.hp-d3());if(v===2)s.duty=true}
 if(n===2)for(const s of caps)if(d6()<4)s.hp=Math.max(1,s.hp-critRoll(s).extra);
 if(n===3){const u=musterUnit({list:B.list},0,{name:'Mimic Drive',ships:[['transport','False Signal']]});const s=u.ships[0];s.transport=0;s.mimic=true;s.pts=0;u.pts=0;s.cls='mlunar';s.name='Iron Testament';G.specialShip=s}
 if(n===4)G.specialShip=caps[0];if(n===5)G.specialShip=G.ships.find(s=>s.team&&!s.escort);
 if(n===6){G.specialShip=caps.find(s=>kindOf(s.cls)==='cr'&&!s.trial);prototypeRoll(G.specialShip)}
 }else if(cargo.length&&!(['convoy','hidden'].includes(G.scen)&&DEF()===0||G.scen==='assault'&&ATK()===0)){n+=6;G.cargo4=cargo;G.surveys=new Set();if(n===10)for(const s of cargo)for(const w of s.weapons)if(w.fp||w.lance)w.range=Math.max(30,w.range);if(n===12)G.treasure=cargo[Math.floor(Math.random()*cargo.length)]}else return;
 G.quest4=n;G.brief=(G.brief||'')+' · '+quest4[n]+(G.specialShip?' · '+G.specialShip.name:'');}
function field4(){const occupied=i=>G.ships.some(s=>s.team===i&&alive(s));return occupied(0)===occupied(1)?-1:occupied(0)?0:1}
function treasureOwner(){const s=G.treasure;return !s?-1:!s.dead?s.team:s.hulk&&!s.gone?field4():-1}
function take4(a,t,boat=false){if(!a||!G.treasure)return;if(G.treasure!==t){if(cargo4(t))say('Hold searched',t.name+' · no treasure');return}
 G.revealed167=true;
 if(boat)a=G.ships.filter(s=>s.team!==t.team&&alive(s)&&s.weapons.some(w=>w.bays)).sort((x,y)=>distCm(x,t)-distCm(y,t))[0];
 if(a){G.treasure=a;say('Treasure taken',a.name)}else say('Treasure revealed',t.name)}
function haul167(){
 const s=G.treasure;
 if(!G.revealed167||!s)return '';
 const name=s.name+' · #'+(1+G.ships.indexOf(s));
 if(s.dead)return s.hulk&&!s.gone?'Treasure · hulk '+name+' · hold the field':'Treasure lost';
 return 'Treasure · '+name+' · '+winName(s.team)+(s.disengaged?' · withdrawn':s.off?' · off table':'');
}
// XR 05:39 and 00:969. Double only the cargo share of ordinary destruction/crippling VP.
function convoyBonus165(){
 let bonus=0;const seen=new Set();
 for(const s of G.cargo4||[]){
  if(!s.escort){bonus+=s.dead?shipPts(s):hurt(s)?fractionVP(shipPts(s),4):0;continue}
  const u=s.unit;if(seen.has(u))continue;seen.add(u);
  const lost=u.ships.filter(m=>m.dead).length;
  const pts=u.ships.filter(cargo4).reduce((n,m)=>n+shipPts(m),0);
  bonus+=unitVP(pts,u.ships.length,lost,false);
 }
 return bonus
}
function score4(){const n=G.quest4;if(!n)return 0;const bad=s=>s.dead||crippled(s),num=i=>G.ships.filter(s=>s.team===i&&bad(s)).length,c=G.cargo4||[],live=c.filter(s=>!bad(s)),cap=l=>l.reduce((v,s)=>v+s.tcap,0),a=G.specialShip;
 const ok=[false,num(0)<num(1),/VICTORY/.test(G.result),a?.firedAt,a&&!bad(a),a&&bad(a),a&&!bad(a),live.length&&2*convoyBonus165()<=LIMIT_(1)/10,cap(c.filter(s=>!s.dead))*2>=cap(c),c.some(s=>!s.dead)&&field4()!==1,G.ships.filter(s=>s.team&&s.dead&&s.cargoKill).reduce((v,s)=>v+(s.escort?1:6),0)>=6,(G.surveys?.size||0)*2>=terr().length,treasureOwner()===0][n];const v=n===5&&a?.exploded4?0:ok?[2,7].includes(n)?2:n===9?0:1:[1,10].includes(n)?0:[5,12].includes(n)?-2:-1;G.subQuestText+=' · '+quest4[n]+' '+(v>0?'+':'')+v;return v}
// Spectral ships stay outside alive/onTable queries. Their model and aura
// remain, but no shot, ordnance, repair or special order can select them.
function aura66(s){return s.team===1&&G.daemons66?.some(q=>q.spectral66&&!q.dead&&!s.low&&distCm(q,s)<=15)?1:0}
async function daemonMove66(roll=d6){
 for(const s of G.daemons66||[]){if(s.dead||s.disengaged&&!s.haunting66||G.phase==='over')continue;
 const auto=isAI(0)||!!globalThis.bfgBench;
 const spot=async(T,r,phase)=>{
  const okAt=(x,z)=>Math.abs(x)<=HW-s.base&&Math.abs(z)<=HD-s.base&&Math.hypot(x-T.x,z-T.z)<=r+.0001&&!G.ships.some(q=>q!==s&&onTable(q)&&Math.hypot(q.x-x,q.z-z)<q.base+s.base-.0001);
  if(auto){for(let i=0;i<24;i++){let x=T.x+Math.cos(i*.7)*r*.6,z=T.z+Math.sin(i*.7)*r*.6;if(okAt(x,z))return {x,z,yaw:s.yaw}}return null}
  const p=await new Promise(res=>{G.riftPick={s,T,reach:r,okAt,step:'spot',res}});G.riftPick=null;return p
 };
 if(s.thing){
   if(s.lockWith||s.low)continue;
   const spectral=s.spectral66;
   const action=auto?true:await ask({title:s.name+' · '+(spectral?'Spectral':'Daemonship'),body:spectral?'Materialise now or move as a phantom. Enemies within 15 cm suffer −1 Ld.':'Return to the warp instead of firing?',yes:spectral?'MATERIALISE':'STAY',no:spectral?'MOVE':'HAUNT',...(spectral?{alt:'HAUNT'}:{})});
   if(!spectral&&action===true)continue;
   if(action==='alt'||!spectral){s.haunting66=G.turn;s.off=true;s.disengaged=true;s.spectral66=false;destroy(s.thing);s.thing=null;s.tag.text='';say(s.name,'Returns to the Warp');continue}
   if(!action){const p=await spot(s,speedM(s));if(p){const path=pathFor(s,p.x,p.z);if(path.valid&&!path.off){s.x=path.x;s.z=path.z;s.yaw=path.yaw}else say(s.name,'Spectral · course not legal')}continue}
   if(G.ships.some(q=>q.team&&alive(q)&&touching(s,q))){say(s.name,'Cannot materialise in contact');continue}
   s.spectral66=false;s.off=false;s.moved=true;
   if(G.mode&&G.roundRanks&&!G.roundRanks.ranks.has(s.unit)){
    const ld=s.ld-s.bridge;G.roundRanks.ranks.set(s.unit,{u:s.unit,ld,i:ld+10-s.maxHp-Number(crippled(s)),adm:G.cmd[0]?.ld||0,tie:Math.random()})
   }
   s.noOrder66=G.turn+1;s.weak66=(await test111(s,'Materialise',2,()=>checkLd111(s),false,roll)).ok?-1:G.turn;
   say(s.name+' materialises',s.weak66===G.turn?'Half armament':'Full armament');for(const t of terr())if(isRocks(t)&&touchT(t,s))await rockTest(s,t);continue
 }
 const candidates=G.ships.filter(q=>!q.escort&&alive(q)&&!q.low&&!q.fixed);if(!candidates.length)continue;
 if(s.haunting66){for(const k of ['fire','engine','thrusters','port','starboard','prow','dorsal'])if(s.crit[k]&&roll()>=4)s.crit[k]--;if(s.crit.fire){hullLoss(s,s.crit.fire);if(!G.pending&&s.hp<=0){s.dead=true;s.disengaged=false;continue}}}
 let i=0;if(!auto)for(;;){const a=await ask({title:s.name+' · Warp translation',body:'Within 20 cm of '+candidates[i].name+' on 2+',yes:'TRANSLATE',no:'WAIT',alt:'NEXT ANCHOR'});if(a==='alt'){i=(i+1)%candidates.length;continue}if(!a)i=-1;break}
 if(i<0)continue;if(roll()===1){say(s.name,'Translation failed · remains in warp');continue}
 const p=await spot(candidates[i],2);if(!p)continue;
 if(s.haunting66&&s.hp<s.maxHp){const v=roll()+Number(!!s.large)+Math.max(0,G.turn-s.haunting66-1);s.hp=Math.min(s.maxHp,s.hp+(v>=6?2:v>=4?1:0))}
 s.haunting66=0;s.disengaged=false;s.spectral66=true;placeUnit(s.unit,{spots:[{s,...p}],yaw:p.yaw});s.off=true;s.moved=true;say(s.name,'Spectral · −1 enemy Ld within 15 cm');
 }
}
function plotStart(B){if(!G.service)return;G.dest=front(B).includes(B.goal)?B.goal:front(B)[0];if(G.raider91)G.dest=records[B.list].war91.bases[G.raider91];const caps=G.ships.filter(s=>!s.escort&&!s.team),foe=G.ships.filter(s=>!s.escort&&s.team);if(!caps.length||!foe.length)return;
 let n;do{n=Math.floor((d6()-1)/2)*6+d6()-1}while([2,8,9,16].includes(n)||n===10&&caps.every(s=>s.cmd));G.subQuest=n;const a=G.hero=caps.filter(s=>n!==10||!s.cmd).sort(()=>0)[0],t=G.marked=foe[0];
 for(const s of caps){if(!n)s.practice=d6()>3;if(n===1){const v=d6();if(v===1)s.hp-=d3();if(v===2)s.duty=true}if(n===6&&d6()<=3)s.hp=Math.max(1,s.hp-critRoll(s).extra)}
 if(n===10)a.ld--;if(n===12)G.surprise=d3();if(n===13&&G.cmd[0])G.cmd[0].rerolls++;if(n===17)G.deadline=d6()+d6();if(n===14){let x=d6(),y=d6();while([0,2,1,4,3,0,5][x]===y)y=d6();for(const w of a.weapons)if(w.fp||w.lance)w.range*=x===1?1.5:y===2?.5:1;a.shields+=(x===2)-(y===1);a.speed+=5*((x===3)-(y===4));a.hp+=2*((x===4)-(y===3));a.maxHp+=2*((x===4)-(y===3));if(x===5)a.turn=90;a.ld+=(x===6)-(y===5);a.poor=y===6}
 G.brief=objectives[n]+' '+([5,13].includes(n)?t.name:[10,14,15].includes(n)?a.name:G.deadline||'');mission4(B)}
function world76(R,i,roll=d6){const grade=roll()<4?'Uninhabited':roll()<4?'Agri':'Mining';(R.grades61??={})[i]=grade;return grade}
function plotEnd(R){if(G.purged76&&G.dest!=null){const grade=world76(R,G.dest);G.resultSub+=' · '+systems[G.dest]+' → '+grade}const win=/VICTORY/.test(G.result);const n=G.subQuest;if(n==null)return 0;const me=G.ships.filter(s=>!s.team),them=G.ships.filter(s=>s.team),bad=s=>s.dead||crippled(s),sum=l=>l.reduce((a,s)=>a+s.pts,0),flag=G.cmd[0]?.ship||G.hero;
 const ok=[them.every(s=>s.escort||s.dead||s.hp<s.maxHp),sum(them.filter(bad))>sum(me.filter(bad)),false,!flag.dead&&flag.hp>=flag.maxHp*.75,sum(them.filter(bad))*2>=sum(them),bad(G.marked),win,me.filter(s=>s.escort&&!s.dead).length*2>=me.filter(s=>s.escort).length,false,false,sum([...(G.tally||[])])>=G.hero.pts,G.plans,win,G.spy,!bad(G.hero),!bad(G.hero),false,win&&G.turn<=G.deadline][n];G.subQuestText=(ok?'✓ ':'✕ ')+objectives[n].split(' ·')[0];return ok?n===6?3:n===12?2:n===13?0:1:[1,3].includes(n)?0:[5,6,12].includes(n)?-2:-1}

function topUp103(B,roster){
 const cap=LIMIT_(B.team),start=buildPts(B);let best=null,score=start;
 function tryFit(units){const b={...B,adm:B.adm&&{...B.adm},units};fixAdm(b);const n=buildPts(b);if(n>score&&n<=cap&&!buildWhy(b)){best=b;score=n}}
 for(const [i,u] of B.units.entries())if(!u.extra25&&!u.support66&&!u.yard&&isEsc(u.ships[0]))for(let n=1;u.ships.length+n<=6;n++)tryFit(B.units.map((v,k)=>k===i?{...v,ships:[...v.ships,...Array(n).fill(v.ships.at(-1))]}:v));
 if(B.units.length<hud.bRows.length)for(const cls of roster){const esc=isEsc(cls)&&cls!=='messenger4';for(let n=esc?2:1;n<=(esc?6:1);n++)tryFit([...B.units,{ships:Array(n).fill(cls)}])}
 return best
}
// The ship register uses disposable hulls. No leadership, prototype, vault or ordnance rolls in the editor.
function fitted1002(B,u,i){
 const cls=u.ships[i],c=CLASSES[cls],L=LISTS[u.support66||B.list]||listOf(B)
 const s={...c,team:B.team,cls,name:c.title,turn:c.turn??45,maxHp:c.hp,pts:L.pts?.[cls]??POINTS[cls],weapons:JSON.parse(JSON.stringify(c.weapons)),ld:c.ldFix??0}
 s.faction=u.ally34||B.list==='armageddon'&&marine127(cls)?'marines':c.fac??L.fac??(L.side?'chaos':'imperial');s.merchant4=s.faction==='tau'&&merchant62(cls)
 if(L.turret?.includes(cls))s.turrets++
 if(tube63(u.tk))install63(s,u.tk==='doubleLoot'?'double':u.tk==='loot'?'tube':u.tk)
 const fits=[...(u.up||[]),...(u.rankFits111||[]).filter(a=>a.i===i).map(a=>a.k)].filter(k=>!cryp70(k)&&(k!=='vents4'||i===u.ships.length-1))
 applyUps(s,fits,u.yard,true);if(hasUp(s,'vents4'))s.pivot=Math.max(0,s.pivot-5)
 fitProfile(s);profile57(s);if(s.faction==='tyranids')fit62(s,u.ships,i)
 if(B.list==='greentide'&&!L.ships.includes(cls))loot(s)
 fitDeck45(s);fitMines46(s);return s
}
function armament1002(w){
 const dice=(n,d,b)=>`${n===1?'':n}D${d}${b>0?'+'+b:b||''}`
 const a=arcsOf(w).filter(Boolean).map(k=>({left:'port',right:'starboard',front:'prow',rear:'aft'})[k]||k)
 const power=w.bays?(w.randomBay?'up to ':'')+w.bays+' squadrons':w.torp?'S'+(w.random63?dice(w.random63,6,w.extra63):w.torp):w.fp?'FP '+(w.fpD?dice(...w.fpD):w.fp)+(w.fpNear?' / '+w.fpNear+' under 15 cm':''):w.lance?'S'+(w.zz70?'D3+'+(w.zzBase73||1):w.lance):''
 const range=w.torp?(w.speed?'speed '+w.speed+' cm':''):w.range?(w.min?w.min+'–':'')+w.range+' cm':''
 return (w.name||'Mount')+'\n'+[power,range,w.bays?'360° launch':a.length===4?'all arcs':a.join('/')].filter(Boolean).join('  ·  ')
}
function show1002(phone,bb){
 const B=bb.lists[bb.side],q=bb.inspect1002,u=B.units[q.j];if(!u){bb.inspect1002=null;return}
 const s=q.ship||(q.ship=fitted1002(B,u,q.i)),L=listOf(B),items=hud.read1002
 const W=phone?Math.min(360,canvas.width-70):560,x=phone?8:14,y=phone?53:62,w=(W-12)/3
 const plate=(i,t,dx,dy,bw,css)=>{const b=items[i];put(b,'text',t);put(b,'style',PLATE+`position:absolute;left:calc(env(safe-area-inset-left) + ${x+dx}px);top:${dy}px;width:${bw}px;white-space:pre-wrap;font:${phone?13:15}px/19px Georgia,serif;${css}`);return globalThis.deckPress1046(b)}
 const button='height:40px;padding:8px 0;text-align:center;color:#ffd683;font-weight:bold;&:active{filter:brightness(1.45);}'
 if(plate(0,'◂  Roster',0,y,w,button)){bb.inspect1002=null;bb.restore1002=q.y;play('click',.5);return}
 for(const d of [-1,1])if(plate(d<0?1:2,d<0?'‹  Previous':'Next  ›',(w+6)*(d<0?1:2),y,w,button)){
  q.i+=d;if(q.i<0||q.i>=u.ships.length){q.j=(q.j+d+B.units.length)%B.units.length;q.i=d<0?B.units[q.j].ships.length-1:0}q.ship=null;hud.tray.scroll.y=0;play('click',.45);return
 }
 const count=u.ships.length,tag='Unit '+(q.j+1)+' / '+B.units.length+(count>1?'   ·   Ship '+(q.i+1)+' / '+count:'')
 const shield=s.shields??0,arm=k=>facingArmour(s,k)+'+',move=(s.spd?s.spd.join('/'):s.speed??0)+' cm'
 const head=[s.title,tag+'   ·   '+gatePrice(B,u,s.cls)+' pts base',L.name].join('\n')
 plate(3,head,0,y+46,W,'padding:9px;text-align:center;color:#ffdc92;background:linear-gradient(#453042,#201626);&::first-line{font-weight:bold;}')
 const top=y+46+84+(phone&&s.title.length>Math.floor((W-18)/7.5)?20:0)+(W<290?20:0)
 const info=['Hull  '+s.hp+'     Shields  '+shield+'     Turrets  '+(s.turrets??0),'Armour   '+arm('front')+' prow  /  '+arm('left')+' side  /  '+arm('rear')+' aft','Speed  '+move+'    ·    Turn  '+s.turn+'°'+(s.pivot?' after '+s.pivot+' cm':'')]
 if(L.turret?.includes(s.cls))info.push('Bakka’s extra turret included')
 plate(4,info.join('\n'),0,top,W,'text-align:center;padding:10px 2px;color:#b4e2fa;background:#121927;border-color:#5b7992;')
 const guns=s.weapons.map(armament1002);if(s.mine5)guns.push('Mines  ·  '+s.mine5);if(s.claws5)guns.push('Claws  ·  '+s.claws5);if(s.tendrils5)guns.push('Tendrils  ·  '+s.tendrils5)
 const notes=(s.ups||[]).map(k=>UPS[k]?.name).filter(Boolean);if(u.tk)notes.push(({sb:'Short burn',barrage:'Barrage bombs',guided:'Guided',rare:'Anointed · D3',refit:'Refitted · D6',tube:'Launcha',loot:'Looted · D6',double:'Twin launcha',doubleLoot:'Twin + looted · D6'})[u.tk]);
 const extra=[notes.length?'Fitted: '+notes.join(', '):'',s.looted?'Looted hull':'',B.service?'Before campaign effects':'',hasUp(s,'vault')||hasUp(s,'trial')?'Before random rolls':''].filter(Boolean)
 plate(5,['ARMAMENT',...guns,...extra].join('\n\n'),0,top+33+19*info.length+(W<295?36:0),W,'padding:12px 16px;background:linear-gradient(#261e2c,#100e18);color:#f4e5c9;&::first-line{color:#ffd476;font-weight:bold;letter-spacing:.12em;}')
}
function drawBuilder(phone) {
 if(hud.fill103)put(hud.fill103,'style','display:none;');
  const BB = G.build, on = !!BB && G.phase === "build" && !G.prompt, B = BB?.lists[BB.side];
  const hide = (b) => put(b, "style", "display: none;");
  if(!on||BB.pick||BB.up!=null||B.service||!navy.includes(B.list)||SC().roster||['clash','chance'].includes(G.scen))hud.naval1002.forEach(hide);
  if(on&&B.units.length>hud.bRows.length){
    const more=[];function cell(){const v=globalThis.spawnBox({text:'',style:'display:none;',press:{}});globalThis.bfgBoxes.push(v);more.push(v);return v}
    while(hud.bRows.length<B.units.length)hud.bRows.push({t:cell(),bs:hud.bRows[0].bs.map(({k})=>({k,b:cell()}))});hud.tray.children=[...hud.tray.children,...more]
  }
  if (!on) { hide(hud.bList); hide(hud.pkBg); hud.pk.forEach(hide); if (BB) BB.pick = null; hide(hud.bHead); hide(hud.bCmd); hide(hud.bRoll99); hide(hud.bReady); hide(hud.bReset); hud.bTab.forEach(hide); hud.bAdd.forEach(({ b }) => hide(b)); hud.bRows.forEach((r) => { hide(r.t); r.bs.forEach(({ b }) => hide(b)); }); drawUps(phone, null); return; }
  if(BB.up!=null&&B.units[BB.up]){drawUps(phone,{BB,B,j:BB.up});return;}
  fixAdm(B);
  const pts = buildPts(B), whyOf = (b) => buildWhy(b), why = whyOf(B), other = BB.lists[1 - BB.side], why2 = whyOf(other), L = `calc(env(safe-area-inset-left) + ${phone ? 8 : 14}px)`, top = phone ? 76 : 84, fs = phone ? 11 : 14;
  const W = phone ? Math.min(canvas.width - 70, 360) : 560, rowH = phone ? 72 : 44;
  const gap = pts - buildPts(other);
  const report1002=`${sideOf(B)}${SC().limits ? (B.team === ATK() ? " (ATTACKER)" : " (DEFENDER)") : ""} · ${pts} / ${LIMIT_(B.team)} pts\n${why ? "⚠ " + why : why2 ? `⚠ ${sideOf(other)}: ${why2}` : G.scen==='spaceport'?`Station 150 · ${850-buildPts(B.team===DEF()?B:other)} spare · 30 per platform`:G.scen==='breaker'?`5 platforms · 150 pts reserved · ${buildPts(B.team===DEF()?B:other)+150} total defence` : G.scen==='docks'?`Pincer ${buildPts(BB.lists[ATK()])}/1500 · reserves ${buildPts(BB.lists[DEF()])}/750` : SC().limits && LIMIT_(B.team)!==LIMIT_(other.team) ? `${sideOf(other)} · ${buildPts(other)} / ${LIMIT_(other.team)} pts · ready` : gap ? `⚠ ${Math.abs(gap)} points ${gap > 0 ? "more" : "fewer"} than ${sideOf(other)} (${buildPts(other)})` : `even with ${sideOf(other)} (${buildPts(other)}) · ready`}`;
  // tabs: which list you're editing
  const tabW = phone ? Math.floor((W-139)/2)-7 : 130;
  hud.bTab.forEach((b, i) => {
    put(b, "text", (BB.lists[i] ? sideOf(BB.lists[i]) : (i ? "CHAOS" : "IMPERIAL")).replace("IMPERIAL NAVY", "IMPERIAL").replace("ADEPTUS ASTARTES", "ASTARTES").replace("ADEPTUS MECHANICUS", "MECHANICUS").replace("IMPERIAL",phone&&W<300?"NAVY":"IMPERIAL"));
    put(b, "style", `${PLATE} position: absolute; left: calc(env(safe-area-inset-left) + ${(phone ? 8 : 14) + i * (tabW + 6)}px); top: ${top - (phone ? 0 : 2)}px; width: ${tabW}px; padding: ${phone ? 4 : 5}px 0; text-align: center; font-size: ${phone ? 11 : 13}px; font-weight: 700; letter-spacing: .1em; color: ${i ? "#e9b8f2" : "#ffd9a0"}; ${BB.side === i ? `border-color: ${i ? "#c97ae0" : "#ffd23f"}; box-shadow: 0 0 10px ${i ? "rgba(200,120,230,.5)" : "rgba(255,210,63,.45)"};` : "opacity: .55;"} &:hover { opacity: 1; }`);
    if (globalThis.deckPress1046(b) && BB.side !== i) { play("click", .6); BB.side = i;hud.tray.scroll.y=0;return }
  });
  const ownerOffer=B.list==='kabal5'&&G.scen==='fleet'&&!(B.owner>=3)?ownerFleet(B.team,B.list,(B.owner||0)+1):['greentide','merchantfleet','corsair','gothic','explorator','crusade13','crusade','bakka','dynasty','vanguard4','kororvesh','hivefleet','gestating'].includes(B.list)&&(B.full||B.list==='explorator'&&B.owner===1)&&G.scen==='fleet'?ownerFleet(B.team,B.list,B.full&&B.list!=='dynasty'?1:2):null;const offerFull=!B.owner&&B.list && LIMIT_(B.team)===1000 && !SC().roster && !['chance','clash'].includes(G?.scen) && !B.full && B.list!=='banishergk';
  const siege60=G.scen==='docks'&&B.team===ATK()&&B.list==='gothic'&&!B.service;
  put(hud.bReset, "text", siege60?(B.siege60?'↺ CLASSIC':'↺ SIEGE 1500'):ownerOffer?(B.list==='kabal5'?['','RAIDERS ','SUCCUBI ','TORTURE '][ownerOffer.owner]:ownerOffer.owner===2?(B.list==="dynasty"?"↺ WAR ":"↺ NOVAS "):"↺ ★ ")+buildPts(ownerOffer):offerFull?"↺ 1,000 PTS":B.full||B.owner?"↺ CLASSIC":"↺ DEFAULT FLEET");
  put(hud.bReset, "style", `${PLATE} position: absolute; left: calc(env(safe-area-inset-left) + ${(phone ? 8 : 14) + W - (phone ? 82 : 140)}px); top: ${top - (phone ? 0 : 2)}px; width: ${phone ? 82 : 140}px; padding: ${phone ? 4 : 5}px 0; text-align: center; font-size: ${phone ? 9 : 12}px; font-weight: 700; color: #9fd8ff; background: linear-gradient(#1f3a5a, #0e1a2e); border-color: #5a9ac9; &:hover { filter: brightness(1.25); }`);
  if (globalThis.deckPress1046(hud.bReset)) { play("click", .6); const keep = B.list;
    if(['parol132','daemon131'].includes(G.scen)){BB.lists[BB.side]=defaultBuild(B.team);return}
    if(siege60){BB.lists[BB.side]=B.siege60?{...dock.fleet(0,0),team:B.team}:{team:B.team,list:'gothic',cmd:true,adm:{u:0,s:0},siege60:true,units:['gothic','gothic','gothic','gothic','gothic','gothic','lunar','dominator'].map(c=>({ships:[c]}))};return}
    if(G.scen==='docks'&&keep===(B.team?'incursion':'gothic')){BB.lists[BB.side]=dock.fleet(B.team,ATK());return}
    if(['breaker','spaceport'].includes(G.scen)&&B.team===DEF()&&keep===(B.team?'incursion':'gothic')){BB.lists[BB.side]=defaultBuild(B.team);return}
    BB.lists[BB.side] = ownerOffer?ownerOffer:defaultBuild(BB.side, keep,offerFull); if (keep && LISTS[keep]) BB.lists[BB.side].list = keep; if(ownerOffer)say((owners101.find(([id,name,n=1])=>id===keep&&n===Number(ownerOffer.owner))?.[1]||'Flag fleet')+' · '+buildPts(ownerOffer)+' pts',keep==='explorator'&&ownerOffer.owner===1?'Tap NOVAS for four Lunar cruisers':keep==='merchantfleet'?'Submitted hulls and command total 990. Choose 1,000 for Tiger Sharks.':'Editable · choose Classic to reset'); return; }
  // the fleet list: press to change it; ships it doesn't have are flagged in the warning line
  const canL = !SC().roster && G?.scen !== "clash" && G?.scen !== "chance";
  put(hud.bList, "text", canL ? phone ? "FLEETS ▾" : `FLEET: ${listOf(B).name} ▾` : "");
  put(hud.bList, "style", canL ? `${PLATE} position: absolute; left: calc(env(safe-area-inset-left) + ${(phone ? 8 : 14) + 2 * (tabW + 6)}px); top: ${top - (phone ? 0 : 2)}px; width: ${W - 2 * (tabW + 6) - (phone ? 88 : 146)}px; padding: ${phone ? 4 : 5}px 0; text-align: center; font-size: ${phone ? 9 : 12}px; font-weight: 700; color: #ffd9a0; white-space: nowrap; overflow: hidden; &:hover { filter: brightness(1.25); }` : "display: none;");
  if(canL&&globalThis.deckPress1046(hud.bList)&&G.scen==="fleet"){G.library109=true;return}
  else if (canL && globalThis.deckPress1046(hud.bList)) { play("click", .6); BB.pick = BB.pick ? null : { exp: treeOf(B.list ?? (B.team ? "incursion" : "gothic"))[0] }; }
  if (canL && BB.pick && drawPicker(phone, B, BB, L, top, W)) return;
  if (!BB.pick) { put(hud.pkBg, "style", "display: none;"); hud.pk.forEach((b) => put(b, "style", "display: none;")); }
  const nav=canL&&navy.includes(B.list)&&!B.service&&!BB.pick
  const rowTop=top+(phone?28:34),line=rowTop+(nav?(phone?40:45):0)
  const reserve=nav?B.units.flatMap(u=>u.ships).filter(c=>!listOf(B).ships.includes(c)&&!isFort(c)):[]
  const alert=why||(!G.edit109&&why2?sideOf(other)+': '+why2:'')
  const hint=nav&&reserve.length?'Outside list: '+[...new Set(reserve.map(short))].join(', '):''
  const status=alert?'⚠ '+alert:G.edit109?'Fleet ready':report1002.split('\n')[1]
  const tall=phone?Math.ceil((status?.length||1)/Math.max(25,Math.floor((W-22)/6.3))):Math.ceil((status?.length||1)/73)
  const summary=phone?48+(tall-1)*16+(hint?30:0):57+(tall-1)*20+(hint?22:0)
  const roster=ROSTER[B.team],cols=roster.length>4?3:4,arows=Math.ceil(roster.length/cols),aw=(W-24-(cols-1)*6)/cols,ay=line+summary
  put(hud.bHead,'text',[report1002.split('\n')[0],status,hint].filter(Boolean).join('\n'))
  put(hud.bHead,'style',PLATE+`position:absolute;left:${L};top:${line}px;width:${W}px;height:${summary+arows*(phone?30:36)+55+B.units.length*rowH}px;padding:7px 10px;font-size:${fs}px;line-height:${phone?16:20}px;white-space:pre-wrap;pointer-events:none;color:${alert?'#ffac8c':'#9fe8b1'};&::first-line{color:#ffd579;font-weight:bold;}`)
  if(nav){
   const order=['gothic','bakka','bastion','armageddon'],labels=['Gothic','Bakka','Bastion','Armageddon'],widths=[.23,.21,.23,.33];let offset=0
   order.forEach((id,i)=>{
    const b=hud.naval1002[i],w=widths[i]*W,active=B.list===id
    put(b,'text',(active&&W>=310?'✓ ':'')+labels[i]);put(b,'style',PLATE+`position:absolute;left:calc(env(safe-area-inset-left) + ${(phone?8:14)+offset}px);top:${rowTop}px;width:${w-3}px;height:${phone?35:39}px;font:bold ${phone?W<300?10:11:14}px Georgia;text-align:center;display:flex;align-items:center;justify-content:center;color:${active?'#261508':'#ffdc9e'};background:${active?'linear-gradient(#fbe0a1,#c69752)':'#221a28'};border-color:${active?'#ffe393':'#845f40'};&:hover{filter:brightness(1.18);}`);offset+=w
    if(globalThis.deckPress1046(b)&&!active){B.list=id;BB.none103=null;BB.fill103=null;play('click',.6)}
   })
  }
  const btn = (x, y, w, col = "#ffb35a") => `${PLATE} position: absolute; left: calc(env(safe-area-inset-left) + ${(phone ? 8 : 14) + x}px); top: ${y}px; width: ${w}px; padding: ${phone ? 5 : 6}px 0; text-align: center; font-size: ${phone ? 9 : 12}px; font-weight: 700; letter-spacing: ${phone?0:".04em"}; overflow:hidden; color: ${col}; white-space: nowrap; background: linear-gradient(#5a3a1a, #2e1c0c); border-color: #c98a2e; &:hover { filter: brightness(1.3); } &:active { transform: scale(.95); }`;
  hud.bAdd.forEach(({ b }, i) => {
    const cls = roster[i]; if (!cls) { hide(b); return; }
    const esc = isEsc(cls)&&cls!=='messenger4', cost = costOf(B, cls) * (esc ? 2 : 1), can = pts + cost <= LIMIT_(B.team) && (cls!=='levi96'||LIMIT_(B.team)>=1500&&!B.units.some(u=>u.ships.includes(cls)));
    put(b, "text", phone ? `${cls==='levi96'?'Hulk':short(cls).slice(0,Math.max(5,Math.min(12,Math.floor(aw/5.2)-(esc?7:4))))}${esc?" ×2":""} ${cost}` : esc ? `+ ${short(cls).toUpperCase()} ×2 ${cost}` : `+ ${short(cls).toUpperCase()} ${cost}`);
    put(b, "style", btn(12 + (i % cols) * (aw + 6), ay + Math.floor(i / cols) * (phone ? 30 : 36), aw) + (can ? "" : " opacity: .63;"));
    if (globalThis.deckPress1046(b) && can) { play("click", .6); B.units.push({ ships: esc ? [cls, cls] : [cls] }); }
  });
  if(G.scen==='fleet'&&!BB.pick&&!B.service&&!B.inq){
    if(!hud.fill103){hud.fill103=spawn({text:'',style:'display:none;',press:{}});hud.tray.children=[...hud.tray.children,hud.fill103]}
    const sig=JSON.stringify(B),undo=BB.fill103?.after===sig&&BB.fill103.team===B.team;
    if(undo||pts<LIMIT_(B.team)){
      const w=phone?78:105;
      put(hud.fill103,'text',undo?'↶ UNDO FILL':BB.none103===sig?'NO FIT':'FILL '+(LIMIT_(B.team)-pts));
      put(hud.fill103,'style',btn(W-w-5,line+1,w,'#9ce7ce'));
      if(globalThis.deckPress1046(hud.fill103)){if(undo){BB.lists[BB.side]=BB.fill103.before;BB.fill103=null;play('click',.6);return}
       const b=topUp103(B,roster);if(!b)BB.none103=sig;else{BB.fill103={before:B,after:JSON.stringify(b),team:B.team};BB.lists[BB.side]=b;play('click',.7);return}}
    }
  }
  const cy = ay + arows * (phone ? 30 : 36), need = !!B.inq || needCmd(B);
  const ranks=commandMenu(B);
  if(!hud.bRoll99){hud.bRoll99=spawn({text:'',style:'display:none',press:{}});hud.tray.children=[...hud.tray.children,hud.bRoll99]}
  if(need||career111(B)){B.cmd=true;fixAdm(B)}
  const c=cmdOf(B), {groups:groups99,active:active99,base:cost99,free,max,paid,fee}=rollPackages100(B,ranks,c);
  const w99=Math.floor((W-30)*.6),can99=B.cmd&&(B.inq||active99.length>1);
  const style99='height:43px;white-space:pre-line;line-height:15px;font-size:'+(phone?10:12)+'px;';
  put(hud.bCmd,'text',B.cmd?`★ ${c.title}${B.inq?' ▾':groups99.length>1||!need?' ↻':''}\n${B.list==='greentide'?'roll':B.list==='kabal5'?'+2 Ld':'Ld '+(c.ld??'roll')} · ${cost99} pts`:'☆ NO COMMANDER\nTap to add');
  put(hud.bCmd,'style',btn(12,cy,w99,'#ffd23f')+style99);
  const rollLabel=B.list==='hivefleet'?'1/1 REROLL\n25 pts':!max?'NO FLEET\nREROLLS':`${c.rerolls} REROLL${c.rerolls===1?'':'S'}${can99?' ↻':''}\n${free?free+' free · ':''}${paid}/${max} bought\n+${fee} pts`;
  put(hud.bRoll99,'text',B.cmd?rollLabel:'REROLLS\nNo commander');
  put(hud.bRoll99,'style',btn(18+w99,cy,W-30-w99,can99?'#a6ddff':'#b7a999')+style99+'padding:2px 0;line-height:12px;');
  function select99(q){delete B.extra5;delete B.mek;B.cmd=!!q;B.rank=q?ranks.indexOf(q):0;B.command45=true}
  if(c.career){put(hud.bCmd,'text',c.title+'\n'+(c.ld?'Ld '+c.ld:'Crew Ld +'+c.add)+' · FREE');put(hud.bRoll99,'text',c.rerolls+(c.rerolls===1?' REROLL':' REROLLS')+'\nRENOWN '+(records[B.list]?.renown||1))}
  if(!c.career&&globalThis.deckPress1046(hud.bCmd)){play('click',.6);if(B.inq)BB.pick={exp:'IMPERIUM',options:true};else{
   const g=B.cmd?groups99[groups99.indexOf(active99)+1]||(need?groups99[0]:null):groups99[0];
   select99(g&&(B.cmd?g.reduce((a,b)=>Math.abs(b.rerolls-c.rerolls)<Math.abs(a.rerolls-c.rerolls)?b:a):g[0]))
  }}
  if(!c.career&&can99&&globalThis.deckPress1046(hud.bRoll99)){play('click',.6);if(B.inq)B.inq.rr=(B.inq.rr+1)%3;else select99(active99[(active99.findIndex(q=>q.rerolls===c.rerolls)+1)%active99.length])}
  const ry0 = cy + 49, bw = phone ? 30 : 46, tw = phone?W-24:W - 24 - 7 * (bw + 4);
  hud.bRows.forEach((r, j) => {
    const u = B.units[j];
    if (!u) { hide(r.t); r.bs.forEach(({ b }) => hide(b)); return; }
    const esc = isEsc(u.ships[0]), bb = isBB(u.ships[0]), y = ry0 + j * rowH, cap = bb ? 3 : 4;
    const kinds = [...new Set(u.ships.map(short))].map((k) => { const n = u.ships.filter((c) => short(c) === k).length; return `${n > 1 ? n + "× " : ""}${k}`; }).join(" + ");
    const star = B.cmd && B.adm?.u === j ? " ★" : "", upts = premium29(B,j)+u.ships.reduce((a, c) => a + gatePrice(B,u,c), 0) + torpCost(u) + upCost(u)+clanPrice73(B,j,u.up?.find(k=>clans73[k]));
    const external=nav&&u.ships.some(c=>!listOf(B).ships.includes(c))
    put(r.t,'text',`Stats  ›   ${external?'◇ ':''}${kinds}${star}   ·   ${upts} pts`)
    put(r.t,'style',`position:absolute;left:calc(env(safe-area-inset-left) + ${(phone?8:14)+12}px);top:${y}px;width:${tw}px;height:${phone?36:34}px;padding:0 8px;font:bold ${phone?12:13}px/${phone?34:32}px Georgia,serif;color:${external?'#ffaf87':'#b7e2ff'};background:linear-gradient(90deg,#21354b,#201d2b);border:1px solid ${external?'#b17648':'#47617d'};border-radius:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;&:hover{filter:brightness(1.32);}`)
    if(globalThis.deckPress1046(r.t)){BB.inspect1002={j,i:0,y:hud.tray.scroll.y};play('click',.6);return}
    // join: with the capital unit above it of the same kind (cruisers with cruisers, battleships with battleships)
    let prev = -1; for (let k = j - 1; k >= 0; k--) if (!isEsc(B.units[k].ships[0]) && isBB(B.units[k].ships[0]) === bb) { prev = k; break; }
    if (esc) { prev = -1; for (let k = j - 1; k >= 0; k--) if (isEsc(B.units[k].ships[0])) { prev = k; break; } }
    const lim = esc ? (G?.scen === "clash" ? 6 : listOf(B).esc?.[1] ?? 6) : cap;
    const choices63=stores63(B,u),tOK=choices63.length||u.tk;
    const acts = {
      join: prev >= 0 && !u.support66&&!B.units[prev].support66&&u.tk===B.units[prev].tk && JSON.stringify(u.up||[])===JSON.stringify(B.units[prev].up||[]) && !u.yard&&!B.units[prev].yard&& !u.extra25&&!B.units[prev].extra25&& B.units[prev].ships.length + u.ships.length <= lim ? "⛓ JOIN" : "",
      split: u.ships.length > (esc ? 3 : 1) || (!esc && u.ships.length > 1) ? "SPLIT" : "",
      plus: !u.extra25&&u.ships.length < lim && pts + costOf(B, u.ships[u.ships.length - 1]) <= LIMIT_(B.team) ? "+1" : "",
      minus: "−1",
      star: (!esc||escortFlag80(B)) && B.cmd ? "★" : "",
      torp: tOK ? ({ sb: "SB",barrage:"BB", guided: "GD", rare:"D3",refit:"D6",tube:"T1",loot:"L1",double:"T2",doubleLoot:"L2" })[u.tk] ?? "T" : "",
      up: B.list==='expedition'||u.up?.length||Object.keys(UPS).some((k) => !upWhy(B, j, k)) ? `⚙${u.up?.length || ""}` : "",
    };
    if(['levi96','rok87'].includes(u.ships[0]))acts.plus=acts.join='';if(prev>=0&&['levi96','rok87'].includes(B.units[prev].ships[0]))acts.join='';
    if (esc && u.ships.length >= 4) acts.split = "SPLIT"; else if (esc) acts.split = "";
    if(u.extra25||u.support66)acts.split="";if(u.support66){acts.up="";acts.torp="";acts.star="";}r.bs.forEach(({ k, b }, i) => {
      const gate=G.iy&&B.team===DEF()&&B.list==='craftworld'&&k==='torp'&&!tOK;const t = gate?(u.web138?'½ ✓':'GATE'):acts[k]; put(b, "text", phone&&t&&k==="join"?"JOIN":t);
      put(b, "style", t ? btn(phone?12+i*(W-24)/7:12 + tw + 4 + i * (bw + 4), phone?y+38:y, phone?(W-24)/7-3:bw, k === "star" ? "#ffd23f" : k === "minus" ? "#ff9a7a" : "#ffb35a") : "display: none;");
      if (!t || !globalThis.deckPress1046(b)) return;
      play("click", .6);
      if(gate){u.web138=!u.web138;return}
      if(B.service&&!B.team){bind27(B);if(k==='join'&&!u.extra25&&!B.units[prev].extra25)B.units[prev].ids27.push(...u.ids27)}
      if (k === "join") { B.units[prev].ships.push(...u.ships); if (B.adm?.u === j) B.adm = { u: prev, s: B.units[prev].ships.length - u.ships.length + B.adm.s }; else if(B.adm?.u>j)B.adm.u--; B.units.splice(j, 1); }
      else if (k === "split") { const n = esc ? Math.floor(u.ships.length / 2) : 1, out = u.ships.splice(u.ships.length - n, n); B.units.splice(j + 1, 0, { ships: out, web138:u.web138, tk:u.tk,up:u.up?.slice(),yard:u.yard?.slice(), ids27:u.ids27?.splice(u.ships.length) }); if (B.adm?.u === j && B.adm.s >= u.ships.length) B.adm = { u: j + 1, s: B.adm.s - u.ships.length }; else if(B.adm?.u>j)B.adm.u++; }
      else if (k === "plus") u.ships.push(u.ships[u.ships.length - 1]);
      else if (k === "minus") { trim27(B,j); if (!u.ships.length) B.units.splice(j, 1); B.adm = B.adm?.u === j && B.adm.s>=u.ships.length ? null : B.adm && B.adm.u > j && !u.ships.length ? { u: B.adm.u - 1, s: B.adm.s } : B.adm; }
      else if(k==='torp'){
       u.tk=u.tk&&!choices63.includes(u.tk)?undefined:choices63[choices63.indexOf(u.tk)+1];
       const label={sb:'Short burn · 40cm',barrage:'Barrage bombs · shields apply',guided:'Guided · 45° after Ld',rare:'Anointed · D3 one salvo',refit:'Refitted · roll D6',tube:'Prow launcha',loot:'Launcha + looted D6',double:'2D6+2 · drop side heavies',doubleLoot:'2D6+2 + looted D6 · drop side heavies'};
       say(label[u.tk]||'Standard armament',u.tk?'+'+torpCost(u)+' pts for unit · tap again to cycle':'');
      }
      else if (k === "up") BB.up = BB.up === j ? null : j;
      else if (k === "star") B.adm = B.adm?.u === j ? { u: j, s: (B.adm.s + 1) % u.ships.length } : { u: j, s: 0 };
    });
  });
  drawUps(phone, BB.up != null && B.units[BB.up] ? { B, BB, j: BB.up, L, top, W } : null);
  const blocked = G.edit109?false:BB.up!=null||why || why2;
  put(hud.bReady, "text", G.edit109?"SAVE FLEET / BACK":blocked ? "" : "MUSTER BOTH FLEETS ▸" + kb("SPACE"));
  put(hud.bReady, "style", `${PLATE} position: absolute; right: calc(env(safe-area-inset-right) + 12px); bottom: calc(env(safe-area-inset-bottom) + 14px); padding: ${phone ? "14px 16px" : "14px 26px"}; font-size: ${phone ? 15 : 18}px; font-weight: 700; letter-spacing: .1em; color: #ffd23f; background: linear-gradient(#4a2a5a, #2a1634); display: ${blocked ? "none" : "block"}; &:hover { filter: brightness(1.25); } &:active { transform: scale(.96); }`);
  if(G.edit109&&globalThis.deckPress1046(hud.bReady)){G.library109=true;return}
  if (!blocked && (globalThis.deckPress1046(hud.bReady) || KP("go")) && BB.done) {
   const fleet=BB.lists[0],a=records[fleet.list]?.war91
   if(fleet.service&&!G.auto){BB.side=0;BB.chart=90;BB.err91='';BB.picks91=a&&!a.verdict?a.picks.slice():[];return}
   play("clank", .8); const d = BB.done; BB.done = null; d(); }
}
// the refit / crew skill / Mark menu for one builder row: press an option to buy it (it replaces another of its kind)
function drawUps(phone,o){
 if(o&&globalThis.deckPress1046(hud.uDone)){o.BB.up=null;o.BB.category=null;play("click",.6);o=null;}
 const hide=b=>put(b,'style','display:none;');
 hud.reg.forEach(hide);if(!o){[hud.uBg,hud.uDone,...hud.uTabs,...hud.fitSlots].forEach(hide);return}
 const {B,BB,j}=o,u=B.units[j],cats=['clan','cryp','retinue','bio','hide62','mine','prow','sides','pair2','pair3','thorax','boss','quest','gift','engine','ship','weapon','crew','mark','bay'],names=['CLAN','CRYPTEK','RETINUE','DRIVE','SHELL','MINES','PROW','FLANKS','PAIR 2','PAIR 3','THORAX','KUSTOM','QUEST','GIFTS','ENGINE','SHIP','WEAPON','CREW','MARKS','BAYS'];
 const ok=hud.uOpts.filter(q=>u.up?.includes(q.k)||!upWhy(B,j,q.k)),tabs=cats.filter(c=>ok.some(q=>UPS[q.k].cat===c));
 const rogue=B.list==='expedition';if(rogue){tabs.unshift('yard');cats.push('yard');names.push('WARRANT')}
 if(!tabs.includes(BB.category))BB.category=tabs[0];
 const yard=rogue&&BB.category==='yard'?yardMenu(B,u,UPS):null;
 const W=phone?Math.min(canvas.width-65,390):490,top=phone?65:85,N=yard?yard.length:Math.max(6,...tabs.map(c=>ok.filter(q=>UPS[q.k].cat===c).length)),base=top+114+Math.max(0,Math.ceil(tabs.length/3)-2)*31,step=Math.min(46,Math.max(25,(canvas.height-base-190)/N));
 function box(b,x,y,w,h,txt,lit=false,extra=''){
 put(b,'text',txt);put(b,'style',`${PLATE}position:absolute;z-index:42;left:calc(env(safe-area-inset-left) + ${x+8}px);top:${y}px;width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;text-align:center;white-space:pre-wrap;line-height:1.25;font-size:${phone?11:14}px;color:${lit?'#ffe593':'#e9d5af'};background:${lit?'#513112':'#19141f'};border-color:${lit?'#ffc85e':'#785434'};${extra}`)}
 const arr=ok.filter(q=>UPS[q.k].cat===BB.category);
 const fitTotal73=upCost(u)+clanPrice73(B,j,u.up?.find(k=>clans73[k]));
 box(hud.uBg,0,top,W,base-top+N*step+(!B.team&&!G.auto?164:86),`${short(u.ships[0])}  ·  ${fitTotal73<0?"":"+"}${fitTotal73} pts  ·  ${buildPts(B)}/${LIMIT_(B.team)}\n${LISTS[B.list].fac==='tyranids'?`BIOMORPHS  ·  ${(u.up||[]).filter(k=>morph62[k]||k==='carrier5'||k==='vents4').length}/${isEsc(u.ships[0])?1:u.ships.every(c=>c==='scylla'||c==='charybdis')?3:2}   /   DRIVE + SHELL`:rogue?'WARRANT  /  SHIPYARD':BB.category==='boss'&&B.list==='greentide'?`KUSTOM · UP TO ${bossSlots1003(B)}`:'SANDBOX   /   one per table'}`,false,'align-items:flex-start;padding:10px;z-index:40;background:#0e0b13;');
 hud.uTabs.forEach((b,i)=>{const c=tabs[i];if(!c)return hide(b);let w=(W-20)/3;box(b,9+w*(i%3),top+46+Math.floor(i/3)*31,w-2,29,(B.list==='greentide'&&c==='hide62'?'FIELDS':B.list==='greentide'&&c==='pair2'?'KLAWS':B.list==='greentide'&&c==='pair3'?'BEAM':c==='boss'&&B.list==='dynasty'?'TESLA':names[cats.indexOf(c)])+(u.up?.some(k=>UPS[k].cat===c)?' ✓':''),BB.category===c);if(globalThis.deckPress1046(b)){BB.category=c;play('click',.5)}});
 hud.fitSlots.forEach((slot,idx)=>{const q=arr[idx];if(yard){const row=yard[idx];if(!row)return hide(slot);box(slot,10,base+idx*step,W-20,step-3,row[0],idx===0||idx===2);if(globalThis.deckPress1046(slot)){row[1]();play('click',.6)}return}if(!q)return hide(slot);const i=idx,k=q.k,b=slot;const U=UPS[k],has=u.up?.includes(k);box(b,10,base+i*step,W-20,step-3,`${has?'✓ ':''}${U.name}   ·   ${clans73[k]?clanPrice73(B,j,k):mob78[k]||options46[k]||(morph62[k]||k==='sharks62')?price46(u,k):U.pts} pts${mob78[k]||options46[k]||morph62[k]?' total':''}`,has);if(globalThis.deckPress1046(b)){const keep=(u.up??[]).filter(z=>U.t==='boss'&&bossSlots1003(B)>1||morph62[k]||rogue&&u.ships.every(man)&&['ship','weapon','engine'].includes(U.cat)?z!==k:UPS[z].cat!==U.cat);u.up=has?keep:[...keep,k];if(!u.up.length)delete u.up;play('click',.6)}});
 if(!B.team&&!G.auto&&readyLog){const y=base+N*step+75,R=records[B.list],v=R?.hulls[registerShip(B,j,0)];const [a,b,c]=hud.reg;
 box(a,10,y,W-20,34,readFailure?'CAMPAIGN · session only, read failed':B.service?(R?.war91?status91(R):'CAMPAIGN · briefing at muster')+' · '+(v?'Ld '+v.ld+(v.damage?' · −'+v.damage+' HP':' '+v.note):'new crew'):'CAMPAIGN OFF · tap to enlist fleet',B.service);if(globalThis.deckPress1046(a)){B.service=!B.service;if(B.service){B.cmd=true;fixAdm(B)}else delete B.awards111}
 if(B.service){box(b,10,y+36,W/2-12,35,B.ldFirst?'XP: LEADERSHIP':'XP: SKILL AT 8+',true);if(globalThis.deckPress1046(b))B.ldFirst=!B.ldFirst}
 if(B.list==='crusade'&&B.cmd){box(c,W/2,y+36,W/2-10,35,B.wings?'✓ WINGS OF FURY +15':B.pack?'✓ PACK HUNTER +15':'TACTIC ▸ WINGS / PACK',B.wings||B.pack);if(globalThis.deckPress1046(c)){const prev=B.wings;B.wings=!B.pack&&!B.wings;B.pack=!!prev;play('click',.6)}}}
 const picked=u.up?.find(k=>UPS[k].cat===BB.category);
 const warning46=limit46(B)||(rogue&&ledger111(B,UPS).error)||u.up?.map(k=>upWhy(B,j,k)).find(Boolean);
 box(hud.uDone,10,base+N*step,W-20,72,(warning46||(yard?'Tap to cycle · legal options only':picked==='tesla67'?'Split equally before reductions. Empty arcs lose their share.':picked?UPS[picked].tip:'Tap to equip · tap again to remove'))+'\nDONE  ▸',true);
}
function drawTerrain(phone) {
  const TT = G.ter, on = !!TT && G.phase === "terrain" && !G.prompt, hide = (b) => put(b, "style", "display: none;");
  if(!hud.tZone||!on&&!hud.terrainVisible135)return;
  hud.terrainVisible135=on;
  const all = [hud.tHead, hud.tText, ...hud.tZone, hud.tRoll, ...hud.tMode, hud.tGo, hud.tAgain];
  if (!on) { all.forEach(hide); hud.tPal.forEach(({ b }) => hide(b)); return; }
  const L0 = phone ? 8 : 14, top = shallow()?48:phone ? 76 : 84, W = phone ? Math.min(canvas.width - 70, 370) : 560, fs = phone ? 11 : 14;
  const btn = (x, y, w, col, lit) => `${PLATE} position: absolute; left: calc(env(safe-area-inset-left) + ${L0 + x}px); top: ${y}px; width: ${w}px; padding: ${phone ? 6 : 7}px 0; text-align: center; font-size: ${phone ? 10 : 12}px; font-weight: 700; letter-spacing: .04em; color: ${col}; white-space: nowrap; background: linear-gradient(#5a3a1a, #2e1c0c); border-color: ${lit ? "#ffd23f" : "#c98a2e"}; ${lit ? "box-shadow: 0 0 10px rgba(255,210,63,.5);" : "opacity: .7;"} &:hover { filter: brightness(1.3); opacity: 1; } &:active { transform: scale(.95); }`;
  if (TT.step === "setup") {
    const z = TT.zone, tbl = PHEN[z].map((k, i) => `${i + 1} ${PHEN_NAME[k]}`).join("\n");
    const zh = phone ? 28 : 32, cols = phone ? 2 : 3, zw = (W - 24 - (cols - 1) * 6) / cols, y0 = top + (phone ? 34 : 38);
    const zr = Math.ceil(6 / cols), modeY = y0 + zr * zh + 8 + (phone ? 30 : 34), txtY = modeY + (phone ? 40 : 46);
    const desc = G.scen==='strike'?'Large planet · fixed at 45cm. No other planets.\n'+(TT.mode==='random'?'Roll each quarter. Re-roll planet results.\n1–2 asteroid fields · 3–4 dust clouds':'Take turns placing phenomena around it.') : TT.mode === "random" ? `a D6 per quarter of the table; on 4+, roll:\n${tbl}` : `a roll-off, then you and Chaos take turns:\n${PIECES} pieces each, anywhere clear of the\ndeployment zones and each other.\na planet brings its moons and rings`;
    put(hud.tHead, "text", `BATTLEZONE · ${ZONES[z].toUpperCase()}`);
    put(hud.tHead, "style", `${PLATE} position: absolute; left: calc(env(safe-area-inset-left) + ${L0}px); top: ${top}px; width: ${W}px; height: ${txtY - top + (TT.mode === "random" ? 6 : 4) * (phone ? 16 : 20) + 30}px; padding: 8px 12px; font-size: ${fs + 2}px; font-weight: 700; color: #ffd23f; white-space: pre; pointer-events: none;`);
    put(hud.tText, "text", `SET-UP\n${desc}${z <= 2 ? "\nnear the star: gunnery fired sunward\ndoubles its range shifts" : ""}`);
    put(hud.tText, "style", `position: absolute; left: calc(env(safe-area-inset-left) + ${L0 + 12}px); top: ${txtY}px; width: ${W - 24}px; font: ${fs}px Georgia, serif; line-height: ${phone ? 1.35 : 1.45}; color: #f1e6d0; white-space: pre; pointer-events: none;`);
    if(shallow()){put(hud.tHead,'style',hud.tHead.style+'height:200px;');put(hud.tText,'style',`position:absolute;left:calc(env(safe-area-inset-left) + 395px);top:48px;font:11px Georgia;white-space:pre;line-height:1.3;`)}
    hud.tZone.forEach((b, i) => {
      put(b, "text", `${i + 1} · ${ZONES[i].toUpperCase()}`);
      put(b, "style", btn(12 + (i % cols) * (zw + 6), y0 + Math.floor(i / cols) * zh, zw, i <= 2 ? "#ffb35a" : "#cfe3ff", i === z));
      if(G.exe76&&i!==ZONES.indexOf(G.apZone)||(G.relay67||G.scen==='strike'||G.scen==='spaceport')&&i!==3||G.scen==='storm'&&i!==5||G.scen==='breaker'&&i!==4){hide(b);return}if (globalThis.deckPress1046(b)) { play("click", .6); TT.zone = i; }
    });
    put(hud.tRoll, "text", "⚂ ROLL THE BATTLEZONE");
    put(hud.tRoll, "style", btn(12, y0 + zr * zh + 4, W - 24, "#9fd8ff", false));
    if(['purge','strike','storm','breaker','spaceport'].includes(G.scen))hide(hud.tRoll);else if (globalThis.deckPress1046(hud.tRoll)) { const v = d6(); TT.zone = v - 1; G.dice = [{ v, hit: true }]; play("dice", .7); say(`Battlezone roll: ${v}, the ${ZONES[v - 1]}`, ""); }
    hud.tMode.forEach((b, i) => {
      const k = i ? "place" : "random"; put(b, "text", i ? (phone ? "PLACE ANYWHERE" : "PLACE ANYWHERE · ALTERNATE") : "RANDOM GENERATION");
      put(b, "style", btn(12 + i * ((W - 30) / 2 + 6), modeY, (W - 30) / 2, "#ffd9a0", TT.mode === k));
      if (globalThis.deckPress1046(b)) { play("click", .6); TT.mode = k; }
    });
    put(hud.tGo, "text", "SET THE TABLE ▸" + kb("SPACE"));
    put(hud.tGo, "style", `${PLATE} position: absolute; right: calc(env(safe-area-inset-right) + 12px); bottom: calc(env(safe-area-inset-bottom) + 14px); padding: ${phone ? "14px 16px" : "14px 26px"}; font-size: ${phone ? 15 : 18}px; font-weight: 700; letter-spacing: .1em; color: #ffd23f; background: linear-gradient(#4a2a5a, #2a1634); &:hover { filter: brightness(1.25); } &:active { transform: scale(.96); }`);
    if ((globalThis.deckPress1046(hud.tGo) || KP("go")) && TT.go) { play("clank", .8); TT.go("go"); }
    hide(hud.tAgain); hud.tPal.forEach(({ b }) => hide(b)); return;
  }
  hud.tZone.forEach(hide); hide(hud.tRoll); hud.tMode.forEach(hide); hide(hud.tText);
  if (TT.step === "review") {
    const n = terr().filter((T) => T.kind !== "ring");
    put(hud.tHead, "text", `THE BATTLEFIELD · ${ZONES[TT.zone].toUpperCase()}\n${sunDial45(G.sun)}  SUNWARD${G.effects.flares?' · FLARE ×'+G.effects.flares:''}${G.effects.bursts?' · BURST ×'+G.effects.bursts:''}\n${n.map((T) => isPlanet(T) ? `● ${T.kind === "moon" ? "moon" : `${T.size} planet`} · ${Math.round(T.r * 2 / CM)}cm, well ${Math.round(T.well / CM)}cm` : `● ${T.kind === "rocks" ? "asteroid field" : T.kind === "cloud" ? "gas/dust cloud" : "warp rift"} · ${T.dims}`).join("\n") || "open space"}${terr().some((T) => T.kind === "ring") ? `\n● ${terr().filter((T) => T.kind === "ring").length} planetary ring(s)` : ""}${G.effects.flares ? `\n☀ solar flare ×${G.effects.flares}: each turn, a 6 and it strikes (once)` : ""}${G.effects.bursts ? `\n☢ radiation burst ×${G.effects.bursts}: each turn on 5+, D6 off every Ld` : ""}`);
    put(hud.tHead, "style", `${PLATE} position: absolute; left: calc(env(safe-area-inset-left) + ${L0}px); top: ${top}px; padding: 8px 14px; font-size: ${fs}px; line-height: 1.5; white-space: pre; pointer-events: none; opacity: .93;`);
    put(hud.tGo, "text", "DEPLOY ▸" + kb("SPACE"));
    put(hud.tGo, "style", `${PLATE} position: absolute; right: calc(env(safe-area-inset-right) + 12px); bottom: calc(env(safe-area-inset-bottom) + 14px); padding: ${phone ? "14px 16px" : "14px 26px"}; font-size: ${phone ? 15 : 18}px; font-weight: 700; letter-spacing: .1em; color: #ffd23f; background: linear-gradient(#4a2a5a, #2a1634); &:hover { filter: brightness(1.25); }`);
    put(hud.tAgain, "text", "↺ SET IT AGAIN" + kb("X"));
    put(hud.tAgain, "style", `${BTN(phone)} bottom: calc(env(safe-area-inset-bottom) + ${phone ? 69 : 84}px);`);
    if ((globalThis.deckPress1046(hud.tGo) || KP("go")) && TT.go) { play("clank", .8); TT.go("go"); }
    if ((globalThis.deckPress1046(hud.tAgain) || KP("alt")) && TT.go) { play("click", .7); TT.go("reroll"); }
    hud.tPal.forEach(({ b }) => hide(b)); return;
  }
  hide(hud.tGo); hide(hud.tAgain); hide(hud.tHead);
  // placing: the palette, yours to pick from on your turn
  const mineT = TT.step === "place" && TT.turn === 0 && TT.wait, hasPlanet = terr().some((T) => T.kind === "planet");
  const NAMES2 = { "planet:small": "SMALL PLANET", "planet:medium": "MEDIUM PLANET", "planet:large": "LARGE PLANET", rocks: "ASTEROID FIELD", cloud: "GAS/DUST CLOUD", rift: "WARP RIFT", done: "✓ I'M DONE PLACING" };
  const shown = hud.tPal.filter(({ k }) => mineT && !(k.startsWith("planet") && hasPlanet));
  hud.tPal.forEach(({ k, b }) => {
    const j = shown.findIndex((q) => q.k === k), show = j >= 0, lit = TT.pick === k;
    put(b, "text", show ? (lit && TT.piece ? `▶ ${NAMES2[k]}\n${TT.piece.dims ?? `${Math.round(TT.piece.r * 2 / CM)}cm across`}` : NAMES2[k]) : "");
    put(b, "style", `${BTN(phone)} bottom: calc(env(safe-area-inset-bottom) + ${(phone ? 20 : 20) + (shown.length - 1 - j) * (phone ? 42 : 50)}px); display: ${show ? "block" : "none"}; ${lit ? "border-color: #ffd23f; box-shadow: 0 0 12px rgba(255,210,63,.5);" : ""}`);
    if (!show || !globalThis.deckPress1046(b)) return;
    play("click", .7);
    if (k === "done") { TT.wait("done"); return; }
    const [kind, size] = k.split(":"); TT.pick = k; TT.piece = makePiece(kind, size);
  });
}
// ---- choose the battle: a scenario, and who commands the Imperials
function drawScenario(phone) {
  // Cache idle scenario layout, not input. Presses and viewport changes always redraw.
  const key=[canvas.width,canvas.height,pointer.touch,G.phase,!!G.prompt,G.scen,G.mode,G.atk,G.auto].join(':');
  if(!pointer.down&&!pointer.buttons&&hud.scRoll97&&hud.sheetKeyC===key&&G.phase==='scenario'&&!G.prompt&&!KP('go')&&!hud.cap112?.some(b=>globalThis.deckPress1046(b))&&!hud.aa?.press.pressed&&!hud.scGo?.press.pressed&&!hud.scBtn.some(q=>globalThis.deckPress1046(q.b))&&!hud.scMode.some(b=>globalThis.deckPress1046(b))&&!hud.scRole.some(b=>globalThis.deckPress1046(b))&&!hud.missionSheet.style.includes('display:none')&&!hud.missionSheet.style.includes('display: none'))return;
  hud.sheetKeyC=key;
  if(!hud.scBtn.length&&G.phase!=="scenario"){hide119();return}
  function hide119(){put(hud.missionSheet,"style","display:none;")}
  hud.menu119?.();
  for(const name of ['purge','pelu','mach','daemon131','parol132','surprise136','alien135','navigate','iyanden'])if(!hud.scBtn.some(q=>q.k===name)){
    const b=spawn({text:'',style:'display:none;',press:{}});hud.scBtn.splice(Object.keys(SCENS).indexOf(name),0,{k:name,b});
    hud.missionSheet.children=[hud.scHead,hud.scText,...hud.scBtn.map(q=>q.b),...hud.scMode,...hud.scRole,hud.scGo,hud.aa];
  }
  if(!hud.aa){hud.aa=spawn({text:'',style:'',press:{}});globalThis.bfgBoxes.push(hud.aa);}
  put(hud.missionSheet,'style','position:absolute;inset:0;z-index:2;');
  const showAA=G.phase==='scenario'&&!G.prompt&&!['purge','strike','assault','navigate','iyanden','hidden','pelu','mach','alien135','surprise136'].includes(G.scen);
  put(hud.aa,'style',showAA&&shallow()?PLATE+'position:absolute;right:calc(env(safe-area-inset-right) + 12px);top:10px;padding:6px;color:#9fd8ff;font-size:12px;':showAA?PLATE+`position:absolute;${phone?'left:20px;top:76px;padding:4px 8px;':'right:calc(env(safe-area-inset-right) + 12px);bottom:calc(env(safe-area-inset-bottom) + 72px);padding:10px 8px;'}font:bold 12px Georgia;color:#9fd8ff;z-index:5;`:'display:none;');
  if(showAA&&globalThis.deckPress1046(hud.aa)){G.mode=((G.mode||0)+1)%4;G.limit112=undefined}
  if(!hud.cap112){hud.cap112=Array.from({length:3},()=>spawn({style:'display:none;',press:{}}));globalThis.bfgBoxes.push(...hud.cap112)}
  const def112=invasion()?8:showAA&&G.mode?5:10;
  hud.cap112.forEach((b,i)=>{
   if(G.phase!=='scenario'||G.prompt){put(b,'style','display:none;');return}
   const n=G.limit112??def112;
   if(globalThis.deckPress1046(b)){G.limit112=i===1?(n?0:undefined):Math.max(1,Math.min(99,(n||def112)+i-1));play('click',.6);hud.sheetKeyC=null}
   const left=shallow()?canvas.width*.58:phone?53:66,top=shallow()?49:phone?43:10;
   put(b,'text',i===1?(n?n+' TURN'+(n===1?'':'S'):'NO LIMIT'):i?'＋':'−');put(b,'style',PLATE+`position:absolute;z-index:25;left:${left+[0,34,122][i]}px;top:${top}px;width:${i===1?86:32}px;height:30px;padding:5px 0;text-align:center;font:bold 12px Georgia;color:#ffdc94;`)
  });
  put(hud.aa,'text',['STANDARD ↻','DICE BAG ↻','INITIATIVE ↻','ADJUSTED BAG ↻'][G.mode||0]);
  const on = G.phase === "scenario" && !G.prompt, hide = (b) => put(b, "style", "display: none;");
  if (!on) { hide(hud.missionSheet);hide(hud.scHead); hide(hud.scText); hud.scBtn.forEach(({ b }) => hide(b)); hud.scMode.forEach(hide); hud.scRole.forEach(hide); hide(hud.scGo); return; }
  const L0 = phone ? 8 : 14, top = shallow()?17:phone ? 76 : 84, W = shallow()?Math.floor(canvas.width*.57):phone ? Math.min(canvas.width - 70, 370) : 620, fs = phone ? 11 : 14, bh = phone ? 30 : 36;
  const btn = (x, y, w, col, lit) => `${PLATE} position: absolute; left: calc(env(safe-area-inset-left) + ${L0 + x}px); top: ${y}px; width: ${w}px; padding: ${tight63?2:phone ? 3 : 8}px 0; text-align: center; font-size: ${phone ? canvas.width<355?9:10 : 13}px; font-weight: 700; letter-spacing: ${phone?0:".06em"}; color: ${col}; white-space: nowrap; background: linear-gradient(#5a3a1a, #2e1c0c); border-color: ${lit ? "#ffd23f" : "#c98a2e"}; ${lit ? "box-shadow: 0 0 10px rgba(255,210,63,.5);" : "opacity: .7;"} &:hover { filter: brightness(1.3); opacity: 1; }`;
  const y0 = top + (phone ? 30 : 36);
  const cols=2, cell=(W-24+6)/cols;
  const tight63=shallow()||phone&&canvas.height<646,step63=phone?46:42;
  if(!hud.scRoll97){
    hud.scRoll97=spawn({style:'display:none;',scroll:{},children:hud.scBtn.map(q=>q.b)});
    hud.missionSheet.children=[hud.scHead,hud.scText,hud.scRoll97,...hud.scMode,...hud.scRole,hud.scGo,hud.aa];
  }
  const rows97=Math.ceil(hud.scBtn.length/cols),height97=Math.max(64,Math.min(rows97*step63+8,canvas.height-y0-(shallow()?139:phone?268:275)));
  put(hud.scRoll97,'style',`position:absolute;left:calc(env(safe-area-inset-left) + ${L0+6}px);top:${y0}px;width:${W-12}px;height:${height97}px;overflow-y:auto;overflow-x:hidden;background:rgba(12,9,19,.83);border-top:1px solid #956332;border-bottom:1px solid #956332;`);
  hud.scBtn.forEach(({k,b},i)=>{
    put(b,'text',phone?({fleet:'FLEET BATTLE',docks:'DESTROY DOCKS',assault:'PLANET ASSAULT'}[k]||SCENS[k].name.replace('FLEET ENGAGEMENT','ENGAGEMENT').replace('CHANCE ENCOUNTER','ENCOUNTER')):SCENS[k].name);
    put(b,'style',btn(0,5+Math.floor(i/cols)*step63,cell-6,'#ffd9a0',G.scen===k)+`left:${6+i%cols*cell}px;height:${step63-6}px;display:flex;align-items:center;justify-content:center;white-space:normal;font-size:${phone?11:12}px;line-height:1.12;padding:0 3px;`);
    if(globalThis.deckPress1046(b)){play('click',.6);G.scen=k}
  });
  const my=y0+height97+9;
  hud.scMode.forEach((b, i) => { put(b, "text", i ? "AI v AI · WATCH" : "YOU v AI"); put(b, "style", btn(12 + i * ((W - 30) / 2 + 6), my, (W - 30) / 2, "#9fd8ff", !!G.auto === !!i)); if (globalThis.deckPress1046(b)) { play("click", .6); G.auto = !!i; } });
  const asym = !!SC().limits, ry = my + (shallow()?30:bh + 6);
  hud.scRole.forEach((b, i) => { if (!asym) return hide(b); put(b, "text", G.auto&&G.scen==='parol132'?(i?'ORKS · 2':'ORKS · 1'):G.auto&&G.scen==='daemon131'?(i?'RUNNERS · 2':'RUNNERS · 1'):G.auto&&['mach','alien135'].includes(G.scen)?(i?'CHAOS · 2':'CHAOS · 1'):G.auto&&G.scen==="pelu"?(i?"ORKS · 2":"ORKS · 1"):G.auto ? (i ? "CHAOS ATTACKS" : "IMPERIUM ATTACKS") : (i ? "YOU DEFEND" : "YOU ATTACK")); put(b, "style", btn(12 + i * ((W - 30) / 2 + 6), ry, (W - 30) / 2, "#ffb35a", ATK() === i)); if (globalThis.deckPress1046(b)) { play("click", .6); G.atk = i; } });
  const desc112=SCENS[G.scen].sub.replace(/\b(8|eight|10|ten) turns\b/gi,(G.limit112??def112)?(G.limit112??def112)+" turns":"no turn limit");const sub = (phone ? desc112.replace(/ · /g, "\n") : desc112) + (G.auto&&!phone&&G.scen!=="pelu"&&G.scen!=="mach" ? "\nAI v AI: you build both fleets, the table's mind fights both" : ""), nl = sub.split("\n").length, ty = (asym ? ry : my) + bh + 12;
  put(hud.scHead, "text", phone ? "" : "THE BATTLE");
  put(hud.scHead, "style", phone?"display:none;":`${PLATE} position: absolute; left: calc(env(safe-area-inset-left) + ${L0}px); top: ${top+(phone?30:0)}px; width: ${W}px; height: ${ty - top - (phone?30:0) + nl * (phone ? 15 : 21) + 14}px; padding: 8px 12px; font-size: ${fs}px; font-weight: 700; color: #ffd23f; pointer-events: none;`);
  put(hud.scText, "text", sub);
  put(hud.scText, "style", shallow()?`position:absolute;right:calc(env(safe-area-inset-right) + 10px);top:94px;width:${Math.max(115,canvas.width*.43-125)}px;font:11px Georgia;line-height:1.3;white-space:pre-line;max-height:${canvas.height-192}px;overflow-y:auto;`:`position: absolute; left: calc(env(safe-area-inset-left) + ${L0 + 12}px); top: ${ty}px; width: ${W - 24}px; font: ${phone ? 10 : 14}px Georgia, serif; line-height: ${phone ? 1.4 : 1.5}; color: #f1e6d0; white-space: pre-wrap; max-height:${Math.max(42,canvas.height-ty-78)}px;overflow-y:auto;`);
  put(hud.scGo, "text", (G.scen==="surprise136"?"RAID ▸":G.scen==="alien135"?"INTERVENE ▸":G.scen==="mach"?"MACHARIA ▸":G.scen==="pelu"?"PELUCIDAR ▸":G.scen==="hidden"?"RUN CONVOY ▸":canvas.width<380?"FLEETS ▸":"TO THE FLEETS ▸") + kb("SPACE"));
  put(hud.scGo, "style", `${PLATE} position: absolute; right: calc(env(safe-area-inset-right) + 12px); bottom: calc(env(safe-area-inset-bottom) + 14px); padding: ${phone ? "14px 16px" : "14px 26px"}; font-size: ${phone ? 15 : 18}px; font-weight: 700; letter-spacing: .1em; color: #ffd23f; background: linear-gradient(#4a2a5a, #2a1634); &:hover { filter: brightness(1.25); }`);

  if ((globalThis.deckPress1046(hud.scGo) || KP("go")) && G.scenGo) { play("clank", .8); G.scenGo(); }
}
const BTN = (phone) => `${PLATE} position: absolute; right: calc(env(safe-area-inset-right) + 12px); padding: ${phone ? "8px 10px" : "7px 16px"}; font-size: ${phone ? 12 : 14}px; font-weight: 700; letter-spacing: .06em; color: #ffb35a; text-align: right; white-space: pre; line-height: 1.25; background: linear-gradient(#5a3a1a, #2e1c0c); border-color: #c98a2e; &::first-line { color: #ffd23f; } &:hover { filter: brightness(1.25); } &:active { transform: scale(.96); }`;
function fleetText(team) {
  const F = G.fleets?.[team]; if (!F) return "";
  const us = G.units.filter((u) => u.team === team), tot = us.reduce((a, u) => a + u.pts, 0);
  return [`${F.side} · ${tot} pts`, F.cmd ? `${F.cmd.title} (Ld ${F.cmd.ld}, ${F.cmd.rerolls} re-roll) ${F.cmd.pts} · aboard ${F.cmd.aboard}` : "no fleet commander",
    ...us.map((u) => `${u.placed ? "✓" : "·"} ${u.name}: ${[...new Set(u.ships.map((s) => s.title.split("-")[0]))].map((c) => { const k = u.ships.filter((s) => s.title.startsWith(c + "-")).length; return `${k > 1 ? `${k}× ` : ""}${c}`; }).join(" + ")} · ${u.pts - (u.ships.some((s) => s.cmd) ? F.cmd.pts : 0)}`)].join("\n");
}
let pinchGap=0,touchGuide=false;
function chartTouch(){
  if(!hud.chart&&(!pointer.touch&&canvas.width>=700||!/^(deploy|move|shoot|enemy|ordnance|end)$/.test(G.phase)))return;
  const boxes=hud.chart??=Array.from({length:6},()=>spawn({text:'',style:'display:none;',press:{}}));
  const live=(pointer.touch||canvas.width<700)&&!G.head&&!G.prompt&&!RP&&/^(deploy|move|shoot|enemy|ordnance|end)$/.test(G.phase);
  const active=!G.auto&&!G.busy&&/^(move|shoot)$/.test(G.phase);
  if(!live)touchGuide=false;
  boxes.forEach((b,i)=>{
    if(!live||i===0&&!active||i===5&&!touchGuide){put(b,'style','display:none;');return;}
    const x=[0,0,43,86,135][i];
    put(b,'text',['NEXT SHIP','−','+','FIT','?',`CHART CONTROLS\nDrag to pan · pinch to zoom\nTap a ship, then a destination or target.\nChoose orders before moving.\nTap an aim button again to cancel.\nNEXT SHIP centres an available vessel.\nTap here to close`][i]);
    put(b,'style',PLATE+`position:absolute;left:calc(env(safe-area-inset-left) + ${i===5?12:x+8}px);bottom:calc(env(safe-area-inset-bottom) + ${i===5?116:i===0?14:canvas.width<700?canvas.height-122:61}px);font:bold ${i===5?13:i===1||i===2?20:12}px Georgia;line-height:1.5;text-align:center;white-space:pre;color:#a4e2ff;`+(i===5?'padding:14px;':`width:${[canvas.width<700?canvas.width*.25:102,40,40,46,40][i]}px;height:41px;line-height:37px;`));
    if(!globalThis.deckPress1046(b))return;
    if(i===0)keyNext();else if(i===3){cam.x=cam.z=0;cam.d=1;}else if(i>=4)touchGuide=!touchGuide;else cam.d=Math.min(2,Math.max(.3,cam.d*(i===1?1.25:.8)));
  });
}
function shallow(){return canvas.height<540&&canvas.width>=600}
function setupPanels(phone){
 const p=G.prompt?'':G.phase,old=hud.lastSetup;hud.lastSetup=p;
 if(p==='build'||old==='build'){
 if(!hud.tray)shipyard63(hud);
 const B=G.build;const page=p!=='build'?'':B?.inspect1002?'stats':B?.pick?'pick':B?.chart?'sector':B?.up!=null?'up':'list';
 put(hud.tray,'style',p==='build'?`position:absolute;top:0;left:0;width:${shallow()?455:Math.min(canvas.width-48,600)}px;bottom:${phone&&!shallow()?72:0}px;overflow-y:auto;overflow-x:hidden;padding-bottom:28px;`:'display:none');
 if(page!==hud.page){hud.page=page;hud.tray.scroll.y=0;for(const b of hud.tray.children)put(b,'style','display:none');put(hud.bReady,'style','display:none')}
 if(B?.resetScroll1002){hud.tray.scroll.y=0;B.resetScroll1002=false}
 if(page==='stats'){show1002(phone,B);return}
 if(!chart(phone))drawBuilder(phone);
 if(B?.restore1002!=null){hud.tray.scroll.y=B.restore1002;B.restore1002=null}
 if(shallow()&&page){
 put(hud.banner,'style',PLATE+'position:absolute;top:14px;right:calc(env(safe-area-inset-right) + 14px);font:bold 13px Georgia;color:#ffd071;padding:9px;');
 put(hud.menu,'style',PLATE+'position:absolute;top:14px;right:calc(env(safe-area-inset-right) + 210px);padding:7px 10px;');
 put(hud.hint,'text',page==='list'?'Tap Stats on any ship.\nJOIN groups ships · ★ seats command\n⚙ opens upgrades':page==='up'?'Swipe up for Done and campaign options':'Swipe to see more');
 put(hud.hint,'style','position:absolute;top:76px;right:calc(env(safe-area-inset-right) + 14px);width:220px;font:13px Georgia;line-height:1.6;color:#ead6b2;white-space:pre-line;');
 if(page==='list')put(hud.bReady,'style',hud.bReady.style+'max-width:225px;font-size:12px;text-align:center;');
 }
 if(page!=='list')put(hud.bReady,'style','display:none');
 }
 if(p==='terrain'||old==='terrain'||old==null)drawTerrain(phone);
 if(p==='scenario'||old==='scenario'||old==null)drawScenario(phone);
}
function drawHud() {
  if(!hud.inspect){
    for(const key of ['inspect','defender','reaction']){
      hud[key]=spawn({text:'',style:'display:none',...(key==='reaction'?{scroll:{}}:{press:{}})});
      globalThis.bfgBoxes.push(hud[key]);
    }
  }
  if(!G.prompt?.braceTarget)for(const key of ['inspect','defender','reaction'])put(hud[key],'style','display:none;');
  const phone = canvas.width < 700 || shallow(), R = "env(safe-area-inset-right)";
  const phaseName0 = { end: "END PHASE", scenario: "CHOOSE THE BATTLE", setup: "FORMATIONS", terrain: "THE BATTLEFIELD", build: "MUSTER YOUR FLEET", intro: "THE WARP OPENS", deploy: "DEPLOYMENT", move: "MOVEMENT", shoot: "SHOOTING", enemy: "CHAOS TURN", ordnance: "ORDNANCE · END PHASE", over: G.result||"BATTLE OVER" }[G.phase], phaseName = G.phase === "enemy" ? (winName(G.actor)+" TURN") : phaseName0;
  const dial45=G.sun&&!RP&&!['intro','build','scenario','over','terrain'].includes(G.phase)?sunDial45(G.sun)+(G.rad?' RAD '+G.rad:'')+(G.flareNow?' FLARE':'')+'  ':'';
  put(hud.banner, "text", G.phase==='over'&&!RP?`${G.result.slice(0,15)} · ${G.appeals?'APPEALS':'↻ AGAIN'}`:dial45+(G.tbAim?"Tap a bearing · tap wave to hold":G.strike75&&!RP&&!/deploy|terrain|over/.test(G.phase)?`T${G.turn} · ${G.phase.toUpperCase()} · ${G.bp75} BP`:G.exe76&&!RP&&!/over|deploy|terrain|build/.test(G.phase)?`T${G.turn} · ✦ ${G.exe76.low?'LOW · '+(G.exe76.purgeNeed80||4)+'+':G.exe76.name.slice(2,15)}`:phone&&G.apl&&!G.exe76&&!RP ? `T${G.turn} · ${G.phase.toUpperCase()} · AP ${G.ap??0}/${AP_NEED}` : RP ? RP.banner : /deploy|intro|build|terrain|scenario|setup/.test(G.phase) ? phaseName : G.aaDone?`R${G.turn} · ${G.phase.toUpperCase()} · ${(G.aaUnit?.name??" ").slice(0,13)}`:`TURN ${SC().turns ? Math.min(G.turn, SC().turns) : G.turn} · ${phaseName}`));
  put(hud.banner, "style", `${PLATE} position: absolute; z-index:4; top: 10px; left: 50%; transform: translateX(-50%); padding: 6px 10px; max-width:${canvas.width-108}px; text-overflow:ellipsis; font-size: ${phone ? 13 : 17}px; font-weight: 700; letter-spacing: .09em; color: #ffd23f; white-space: nowrap; pointer-events: ${G.phase==='over'&&!G.appeals?'auto':'none'};`);
  const s = G.ships[G.sel], D = G.dep;
  const torpA = G.aim === "torp" && s && hoverP ? torpAim(s, hoverP) : null;
  const RPk = G.riftPick, TTk = G.ter;
  const hint = G.prompt ? "" : G.dockTap?(G.convoy98?'Tap to place rift · centres 20cm apart':G.ter?'Tap a gold star for your asteroid field':'Place mines in the gravity well · '+(G.mines?.length||0)+'/8'):G.scen==='docks'&&G.phase==='deploy'&&D?.wait?D.pick.name+' · '+(D.pick.team===ATK()?'highlighted short edge':D.pick.dockRole==='outer'?'anywhere clear':'inside the well'):RPk ? (RPk.step === "spot" ? `click where ${RPk.s.name} comes out of the warp: inside the blue ring` : "click the way it faces") : G.phase === "terrain" ? (TTk?.step === "place" ? (TTk.turn === 0 ? (TTk.piece ? "click where it goes: green fits, red doesn't" : "pick a piece on the right") : "Chaos is placing a piece") : TTk?.step === "setup" ? "choose the battlezone and the set-up, then set the table" : TTk?.step === "review" ? "the table is set: deploy, or set it again" : "rolling the battlefield") : G.phase === "build" ? "edit either fleet: ⛓ JOIN makes a squadron with the row above · ★ seats the commander" : G.phase === "deploy" ? (D?.step === "place" ? (D.turn === 0 && D.pick ? `click in your orange zone to place ${D.pick.name}` : "Chaos is deploying") : D?.step === "first" ? SC().atkFirst?"attacker moves first":SC().defMoves?"defender moves first":"rolling for the first turn" : "") :
    G.wsel ? "click where the wave goes: an enemy ship, one of yours (fighters fly CAP), or a spot" : G.aim === "bays" ? "360° · tap any ship or point · ring shows first flight" : G.aim === "nova" ? "click where the nova cannon lands: 30-150cm off, in the prow's 90° arc" : G.aim ? (torpA?.why ? torpA.why : torpA && torpA.grp.length > 1 ? `aim combined salvo: ${torpLabel95(torpA.grp)} from ${torpA.grp.length} ships` : "aim torpedoes: anywhere in the prow's 90° arc") :
    G.phase === "move" ? (G.review102 ? (G.undo?"Last move · undo or confirm":"Movement complete · confirm to continue") : G.drifting ? "your hulks drift when you end movement" : s && !s.moved && hoverP && !G.head && terrHint(s) ? terrHint(s) : s ? (G.head ? G.head.double?"Come to New Heading · choose each turn, then set course":course(G.head)+(phone?" · adjust, then set course":" · wheel to trim · click to confirm or click ship to cancel") : s.braced ? "BRACED · move normally, fire at half strength" : s.order ? `${ORDERS[s.order]?.name ?? ""}: click inside the yellow fan` : mates(s).length > 1 ? `${s.unit.name}: click in the fan; each ship ends within 15cm of one already moved` : "click inside the yellow fan to move, or give a special order first") : (G.echo?exitHint()+" · "+cargoReport(G).saved+"/2 delivered · tap a ship":"tap one of your orange-ringed ships")) :
    G.phase === "shoot" ? (s ? (mates(s).length > 1 ? "click a red-ringed enemy: every ship of the squadron that bears fires together" : "click a red-ringed enemy to fire everything that bears") : "click a ship to see its fire arcs") : G.phase === "enemy" ? "the enemy acts" : "";
  let text49=(phone?hint.replace(/click/gi,'tap'):hint).replace('Chaos is deploying',winName(1)+' is deploying').replace('Chaos is placing a piece',winName(1)+' is placing a piece');
  if(G.relay67&&!G.prompt&&!RP&&!G.head&&/^(move|shoot|enemy|ordnance|end)$/.test(G.phase)&&(G.auto||G.sel<0))text49='Beacons   '+G.relay67.points.join(' : ')+'   ·  hold alone within 15cm  ·  goal 10';
  if(G.scen==='docks'&&!G.prompt&&!RP&&G.dockPlanet&&!G.head&&G.sel<0&&/^(move|shoot|enemy|ordnance|end)$/.test(G.phase)){
   const r=dock.report(G);text49='Targets '+(r.stations+r.dock+r.inner)+'/7 · Reserves '+r.lost+'/'+r.need+' pts';
  }
  if(G.scen==='spaceport'&&G.port65&&!G.prompt&&!RP&&!G.head&&G.sel<0&&/^(move|shoot|enemy|ordnance|end)$/.test(G.phase))text49=G.port65.dead?'Station destroyed · attacker +250 VP':'Station · '+G.port65.hp+'/8 hull · defender +250 VP';
  if(G.scen==='breaker'&&!G.prompt&&!RP&&!G.head&&G.sel<0&&/^(move|shoot|enemy|ordnance|end)$/.test(G.phase))text49=status58(G).line;
  put(hud.hint, "text", text49); put(hud.hint, "style", G.phase==="build"&&!shallow()||shallow()&&["scenario","terrain"].includes(G.phase)?"display:none":`position: absolute; top: ${phone ? 46 : 52}px; left: 50%; transform: translateX(-50%); font: italic ${phone ? 11 : 14}px Georgia, serif; color: #e8dcc6; text-shadow: 0 1px 3px #000; ${phone ? "width: 86%; white-space: normal; text-align: center;" : "white-space: nowrap;"} pointer-events: none; opacity: ${text49 ? 1 : 0};`);
  // restart / surrender: a flag, top left
  put(hud.menu, "text", phone || G.phase==='scenario' ? "⚑" : "⚑ RESTART · SURRENDER" + kb("ESC"));
  if(phone&&G.phase==='over'&&!RP&&!G.appeals){
    put(hud.banner,'text',G.result+' · ↻ AGAIN\n'+G.resultSub);
    put(hud.banner,'style',PLATE+'position:absolute;top:10px;left:12%;width:74%;z-index:9;text-align:center;white-space:pre-line;padding:9px 6px;font:bold 13px Georgia;color:#ffe095;pointer-events:auto;');
  }
  put(hud.menu, "style", `${PLATE} position: absolute; left: calc(env(safe-area-inset-left) + 10px); top: 10px; padding: ${phone ? "5px 10px" : "6px 12px"}; font-size: ${phone ? 15 : 11}px; font-weight: 700; letter-spacing: .08em; color: #c9b9cf; display: ${G.prompt || G.phase === "intro" || G.phase === "over" ? "none" : "block"}; &:hover { color: #ffd23f; }`);
  if(phone&&G.phase==='over'&&!RP&&!opened()&&!G.appeals&&REC?.g===G&&REC.snaps.length>1){
    put(hud.menu,'text','▶ REPLAY');put(hud.menu,'style',PLATE+'position:absolute;bottom:14px;right:12%;padding:13px 22px;z-index:22;color:#9fd8ff;font:bold 14px Georgia;');
    if(globalThis.deckPress1046(hud.menu))startReplay();
  }else if ((globalThis.deckPress1046(hud.menu) || KP("menu")) && !G.prompt&&G.phase!=='over') {
    play("click", .7);
    const battle = /move|shoot|enemy|ordnance/.test(G.phase);
    ask({ title: battle ? "Strike your colours?" : "Start over?", body: battle ? "SURRENDER ends the battle now and counts the victory points\nRESTART goes back to mustering the fleets (your lists are kept)" : "RESTART goes back to mustering the fleets (your lists are kept)", yes: battle ? "⚑ SURRENDER" : "↺ RESTART", no: "KEEP PLAYING", alt: battle ? "↺ RESTART" : null })
      .then((v) => { if (v === "alt" || (v === true && !battle)) { newGame(); } else if (v === true) { finish(true); } });
  }
  // the fleet lists, while they deploy
  if ((G.phase === "deploy" || G.phase === "intro") && G.fleets && G.scen!=="docks" && !(phone && (G.prompt || D?.step === "place"))) {
    put(hud.fleet, "text", phone&&G.auto?`${winName(0)} vs ${winName(1)} · ${G.units.filter(q=>q.placed).length}/${G.units.length} deployed`:`${fleetText(0)}\n\n${fleetText(1)}`);
    put(hud.fleet, "style", `${PLATE} position: absolute; left: calc(env(safe-area-inset-left) + 10px); top: ${phone ? 120 : 90}px; padding: 10px 14px; font-size: ${phone ? 10 : 13}px; line-height: 1.5; white-space: pre; pointer-events: none; opacity: .92;`);
  } else put(hud.fleet, "style", "display: none;");
  // Combat selection must not change while consulting someone else's record.
  const watch=G.prompt?.braceTarget?G.prompt:null;
  const hasCard=!RP&&s && !s.dead && !s.off && G.phase !== "deploy";
  if (watch || (hasCard && (!phone || helm.show&&!G.prompt&&!G.head))) {
    const s=watch?.peek||watch?.braceTarget||G.ships[G.sel];
    const pips = hullTrack(s), sq = mates(s), c = G.cmd[s.team];
    const CRIT = { ...alienNames,ldLoss:"permanent −Ld", port: "port guns", starboard: "starboard guns", prow: "prow", dorsal: "dorsal guns", engine: "engine room", fire: "FIRE", thrusters: "thrusters" };
    const dmg = Object.keys(CRIT).filter((k) => s.crit[k]).map((k) => CRIT[k] + (s.crit[k] > 1 ? ` ×${s.crit[k]}` : "")).concat(s.instinct?["INSTINCT: "+s.instinct]:s.control?["SYNAPTIC CONTROL"]:[],s.bridge ? ["bridge smashed"] : [], s.shieldsGone ? ["shields collapsed"] : []);
    const lines = [`${s.name}`, `${s.title}${!s.escort&&s.hp<=s.maxHp/2 ? " · CRIPPLED" : ""}`,
      ...(s.faction==='necrons'?[s.escort?'Escort · always active · normal VP':s.sleep?'Conserving power · reduced output · normal VP':s.woke?'Awakened · double VP':'Active',...(veil67(s)?['EW · Negative Energy Veil','No Enemy Contacts · mines: contact only',...(hidden67(s)?['Direct fire needs a priority test']:[])]:s.warShell?['War configuration · no veil']:[])]:[]),
      ...(s.out ? [`OUT OF FORMATION from ${s.unit.name}: acts alone till it rejoins`] : sq.length > 1 ? [`Squadron: ${s.unit.name} · ${sq.length} ships${s.escort ? " · one shared Ld" : " · uses its best Ld"}`] : []),
      ...(s.hiveLead45&&!s.cmd?["Primary hive ship · flagship"]:[]),
      ...(s.unit?.cryptek?[`Cryptek · +1 Ld · ${s.unit.cryptek.rerolls} private re-rolls`]:[]),
      ...(s.cmd ? [s.commandLost79?`${s.cmd.title} slain · ${s.cmd.pts} VP · rerolls lost`:`${s.cmd.title} aboard · ${c?.rerolls ?? 0} re-roll${c?.rerolls === 1 ? "" : "s"} left${rerollOK(s.team) ? "" : " (lost)"}`] : []),
      ...(s.trial?[s.trial]:[]),...(s.ups?.length ? [`Refits: ${s.ups.map((k) => (UPS[k]?.name||k) + (s.upUsed?.[k] ? " (used)" : "")).join(", ")}`] : []),
      `Hull ${pips}  ${s.hp}/${s.maxHp}`, `Shields ${shieldsNow(s)}/${s.shields} · Armour ${facingArmour(s,"front") === s.armor ? `${s.armor}+` : `${facingArmour(s,"front")}+ prow / ${s.armor}+`}${s.armorRear?` / ${s.armorRear}+ aft`:""} · Speed ${Math.round(speedM(s) / CM)}cm · ${s.free ? "any direction, never turns" : `Turn ${s.turn}°`}`,
      s.fortress ? `Passes every Ld test · takes no special orders · no crew to board${s.mds ? ` · SHOT ${s.mds === 3 ? "READY: fires this turn" : `CHARGING ${s.mds}/2`}` : s.stunT === `${G.turn}` ? " · STUNNED" : ""}` : `Leadership ${unitLd(s)} · orders pass on 2D6 ≤ ${cmdLd(s)}`, `Orders: ${s.braced ? `BRACED FOR IMPACT${s.prevOrder ? ` (was ${ORDERS[s.prevOrder]?.name ?? s.prevOrder})` : ""}` : s.order ? ORDERS[s.order].name : "none"}${halves(s) && !crippled(s) ? " · guns halved" : ""}`,
      ...(s.mine5?[`${s.mineEmpty46?'✕':'▸'} ${s.faction==='tyranids'?'Phage mines':s.cls==='hammer74'?'Mines D3+1 · max':'Mines'} S${mineN46(s)}/${s.mine5} · ${s.mineEmpty46?'needs reload':s.low?'no low orbit':!mineN46(s)?'damaged':'end of shooting'} · ${Object.keys(s.mineDeck46||{}).join('/')}`]:[]),
      ...(dmg.length ? [`Damaged: ${dmg.join(", ")}`] : []),
      ...s.weapons.map((w) => w.bays ? `${w.loaded ? "▸" : "✕"} ${w.name}: ${w.randomBay?"max ":""}${strength45(s,w)} squadrons · 360° · ${tiger(s)?"Barracuda 25 · Tiger Shark 20 (4+)":s.faction==="tau"?"Barracuda 25 · Manta 20 (4+)":s.faction==="marines"?(s.wings?"Thunderhawk 30 (4+)":"Thunderhawk 20 (4+)"):s.faction==="tyranids"?"Antibodies 15":hasUp(s,"karrier72")?"boats 30cm":s.faction==="orks"?"fighta-bommerz 25cm · boats 30":"fighters 30 · bombers 20 · boats 30"}${w.loaded ? "" : " · needs reload"}` : w.torp ? `${w.loaded && !s.crit.prow ? "▸" : "✕"} ${w.name}: S${w.torp} · ${s.faction==="tau"?"20–40":ammo(s)==="sb"?40:w.speed}cm · ${ammo(s)||"front"}${s.crit.prow ? " · DAMAGED" : w.loaded ? "" : " · needs reload"}` :
        w.nova ? `${novaReady(s) ? "▸" : "✕"} ${w.name}: ${w.min}-${w.range}cm front · template, D6 on the hole${s.crit.prow ? " · DAMAGED" : crippled(s) ? " · not while crippled" : !w.fired && !novaReady(s) ? " · not under these orders" : ""}` :
        w.pulse?"Star pulse · 20cm at shooting close":`${w.fired || w.dual74&&!w.loaded || disabled(s,w) ? "✕" : "▸"} ${w.name}: ${w.fp ? `FP${w.fp}` : `lance ${w.zz70?'D3+'+(w.zzBase73||1)+' at 5+':w.lance}${w.warp ? " through shields" : ""}`} · ${w.range}cm ${w.arcs?.length === 4 ? "all round" : arcsOf(w).join("/")}${s.crit[mountOf(w)] ? " · DAMAGED" : ""}`),
      ...(s.note && !phone ? [s.note] : [])];
    if(G.quest4===12){const info=haul167();if(info)lines.splice(2,0,info)}
    if(G.brief)lines.push(G.brief);if(G.pending?.get(s)?.loss)lines.push(`END PHASE · ${G.pending.get(s).loss} pending damage`);
    if(helm.last67!==s){helm.last67=s;if(hud.card.scroll)hud.card.scroll.y=0}
    if(watch){
      const t=watch.braceTarget, shown=watch.expanded;
      const [ax,ay,aw,ah]=canvas.safeArea, wide=aw>=680||shallow();
      const x=ax+8,y=ay+6,w=Math.min(wide?Math.floor(aw*.42):aw-16,400);
      const role=s===t?'UNDER FIRE':s.team===t.team?'FRIENDLY':'ENEMY';
      const color=s.team?'#edb6ff':'#ffda91';
      const inspect=hud.inspect;
      const hurt=!s.escort&&crippled(s)?' · CRIPPLED':'';
      const armour=facingArmour(s,'front')===s.armor?s.armor+'+':facingArmour(s,'front')+'+ / '+s.armor+'+';
      const pending=G.pending?.get(s)?.loss;
      const caption=role+'   ·   '+s.name+hurt;
      put(inspect,'text',caption+'\nHull '+(pending?hullTrack(s)+'  ':'')+s.hp+'/'+s.maxHp+'   ·   Shields '+shieldsNow(s)+'/'+s.shields+'   ·   Armour '+armour+'\n'+(pending?'−'+pending+' pending   ·   ':'')+(shown?'▴  Close record':'▾  Ship record')+(s!==t?'   ·   Inspecting':''));
      put(inspect,'style',PLATE+`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:78px;padding:7px 6px;white-space:pre;text-overflow:ellipsis;overflow:hidden;text-align:center;font:bold ${w<310?12:14}px/20px Georgia;color:${color};border-color:${s.team?'#a24bb8':'#c98a2e'};z-index:21;&:active{filter:brightness(1.3);}`);
      if(globalThis.deckPress1046(inspect)){watch.expanded=!shown;if(shown)watch.peek=t;play('click',.55)}
      put(hud.card,'text',lines.slice(1).join('\n'));
      put(hud.card,'style',shown?PLATE+`position:absolute;left:${x}px;top:${y+80}px;width:${w}px;max-width:calc(100% - env(safe-area-inset-right) - 16px);max-height:${Math.max(54,Math.min(430,wide?ah-100:Math.min(ah*.39-86,ah-(watch.alt?394:340))))}px;padding:9px 12px;white-space:pre-wrap;overflow-y:auto;font:14px/20px Georgia;color:#f2e5cd;z-index:20;`:'display:none;');
    }else{
    put(hud.card, "text", lines.join("\n"));
    put(hud.card, "style", `${PLATE} position: absolute; left: calc(env(safe-area-inset-left) + 10px); ${phone ? shallow()?"top:58px;left:30%;width:41%;max-height:calc(100% - 125px);overflow-y:auto;z-index:5;":"top:172px;width:calc(100% - 70px);max-height:calc(100% - 294px);overflow-y:auto;z-index:4;" : "bottom: 12px"}; padding: 10px 14px; font-size: ${phone ? 11 : 14}px; line-height: 1.45; white-space: pre-wrap; pointer-events: ${phone?"auto":"none"}; border-color: ${s.team ? "#a24bb8" : "#c98a2e"};`);
    }
  } else put(hud.card, "style", "display: none;");
  setupPanels(phone);
  // AI v AI: how fast the battle runs
  const sp = G.auto && !(shallow()&&G.ter?.step==="setup"&&G.phase==="terrain") && /enemy|ordnance|deploy|terrain|setup|end|move|shoot/.test(G.phase);
  put(hud.speed, "text", sp&&phone ? `×${G.speed??1}`:sp ? `▶▶ SPEED ×${G.speed ?? 1}${kb("F")}` : "");
  put(hud.speed, "style", sp&&phone ? PLATE+`position:absolute;right:calc(env(safe-area-inset-right) + 8px);top:9px;width:48px;height:38px;font:bold 16px Georgia;line-height:34px;text-align:center;color:#ffcf74;z-index:12;`:sp ? `${BTN(phone)} bottom: calc(env(safe-area-inset-bottom) + ${G.phase === "terrain" ? (phone ? 130 : 140) : 14}px);z-index:8;` : "display: none;");
  if(phone&&G.phase==='over'&&!RP&&!opened()&&!G.appeals){put(hud.speed,'text','SAVE / SHARE');put(hud.speed,'style',PLATE+'position:absolute;bottom:14px;left:4%;padding:13px 10px;z-index:22;color:#9fd8ff;font:bold 14px Georgia;')}
  if(phone&&G.phase==='terrain'&&G.ter?.step==='review'&&G.ter.go&&!G.prompt){
    put(hud.banner,'text','DEPLOY ▸');put(hud.banner,'style',PLATE+'position:absolute;top:4px;left:50%;transform:translateX(-50%);z-index:13;font:bold 14px Georgia;padding:7px 20px;color:#ffd071;pointer-events:auto;');
    if(globalThis.deckPress1046(hud.banner)){play('clank',.8);G.ter.go('go')}
  }
  const watch128=sp&&G.phase!=='terrain'&&phone&&!RP&&!G.prompt&&!opened();
  if(watch128){put(hud.banner,'text',`T${G.turn} · ${winName(G.actor??G.first??0)} · ×${G.speed??1} ↻`);put(hud.banner,'style',PLATE+'position:absolute;top:9px;left:50%;transform:translateX(-50%);z-index:13;font:bold 13px Georgia;padding:10px;color:#ffd071;white-space:nowrap;pointer-events:auto;');}
  if (sp && (globalThis.deckPress1046(hud.speed) || watch128&&globalThis.deckPress1046(hud.banner) || KP("speed"))) { play("click", .6); G.speed = { 1: 2, 2: 4, 4: 8, 8: 1 }[G.speed ?? 1]; }
  // planetary assault: two tables, one in view; this button (or V) switches, and the view follows the selected ship
  const tb = !!G.apl && G.phase !== "over" && G.phase !== "build" && !G.prompt;
  if (tb) {
    const nLow = G.ships.filter((q) => q.low && alive(q) && !q.fixed).length;
    put(hud.tbl, "text", phone ? (tbl==="low"?"◂ HIGH ORBIT":"LOW ORBIT ▸") : tbl === "low" ? `◂ MAIN TABLE · HIGH ORBIT${kb("V")}` : `LOW ORBIT TABLE ▸${nLow ? ` · ${nLow} ship${nLow > 1 ? "s" : ""}` : ""}${kb("V")}`);
    put(hud.tbl, "style", phone ? `${BTN(true)} top:81px;right:12px;font-size:12px;` : `${BTN(phone)} bottom: calc(env(safe-area-inset-bottom) + ${phone ? 62 : 64}px); color: ${tbl === "low" ? "#9fd0ff" : "#ffd9a0"};`);
    if (globalThis.deckPress1046(hud.tbl) || KP("tbl")) { G.head=null; G.aim=false; setTbl(tbl === "low" ? "main" : "low"); }
  } else put(hud.tbl, "style", "display: none;");
  // the main button
  if(G.phase!=='move')G.review102=null;
  const review102=G.review102;
  if(review102&&!hud.btn.press.held&&!pointer.down&&!KP('go')&&clock>review102.at+.15)review102.released=true;
  const label = G.prompt || (phone||G.head?.double)&&G.head ? "" : review102 ? (G.aaDone?"CONFIRM UNIT":"CONFIRM MOVE") : G.aaDone ? "END UNIT ▸" : G.phase === "move" ? "END MOVEMENT ▸" : G.phase === "shoot" ? "END TURN ▸" : "";
  put(hud.btn, "text", label ? label + kb("SPACE") : "");
  put(hud.btn, "style", `${PLATE} position: absolute; right: calc(${R} + 12px); bottom: calc(env(safe-area-inset-bottom) + 14px); padding: ${phone ? "14px 9px" : "14px 26px"}; font-size: ${phone ? 12 : 18}px; font-weight: 700; letter-spacing: .1em; color: #ffd23f; background: linear-gradient(#4a2a5a, #2a1634); display: ${label && !G.busy ? "block" : "none"}; &:hover { filter: brightness(1.25); } &:active { transform: scale(.96); }`);
  if ((globalThis.deckPress1046(hud.btn) || (label && KP("go"))) && label && !G.busy && (!review102||review102.released)) { G.review102=null;play("click", .7); if(G.aaDone){G.busy=true;G.aaDone();}else if (G.phase === "move") endMovement(); else if (G.phase === "shoot") endTurn(); }
  // undo: the last move, while nothing has hit it and movement isn't over
  const canUndo = G.phase === "move" && !G.busy && !G.prompt && G.undo && !G.head;
  put(hud.undo, "text", canUndo ? phone ? "↶ UNDO" : `↶ UNDO MOVE: ${G.undo.s.name}${kb("Z")}` : "");
  put(hud.undo, "style", `${PLATE} position: absolute; ${phone?"left:30%; height:45px;z-index:9;":"left:50%;transform: translateX(-50%);"} bottom: calc(env(safe-area-inset-bottom) + ${phone ? 14 : 196}px); padding: ${phone ? "8px 12px" : "8px 18px"}; font-size: ${phone ? 12 : 14}px; font-weight: 700; letter-spacing: .08em; color: #9fd8ff; background: linear-gradient(#1f3a5a, #0e1a2e); border-color: #5a9ac9; white-space: nowrap; display: ${canUndo ? "block" : "none"}; &:hover { filter: brightness(1.25); } &:active { transform: scale(.96); }`);
  if (canUndo && (globalThis.deckPress1046(hud.undo) || KP("undo"))) undoMove();
  // the second button: launch torpedoes / fire the nova cannon in shooting
  const own = s && !s.dead && s.team === 0 && G.phase === "shoot" && !G.busy && !G.prompt && !G.auto;
  // one ship can have torpedoes, a nova cannon and launch bays: the button offers what's ready, the aim picks
  const kinds = own ? [torpReady(s) && "torp", novaReady(s) && "nova", baysReady(s) && "bays"].filter(Boolean) : [];
  const kind = kinds.includes(G.aim) ? G.aim : kinds[0] ?? null;
  const tLabel = !kind ? "" : G.aim === kind ? ({ torp: "CANCEL TORPEDOES", nova: "CANCEL NOVA CANNON", bays: "CANCEL LAUNCH" })[kind] : ({ torp: "LAUNCH TORPEDOES ▲", nova: "FIRE NOVA CANNON ◉", bays: "LAUNCH ATTACK CRAFT ✈" })[kind];
  // the launch mix: press to cycle; and the other ordnance this ship has ready
  const presets = kind === "bays" ? PRESETS(bayN(s), s) : null, other = kinds.filter((k) => k !== kind), bt0 = kind === "torp" && G.aim === "torp" && s && !s.low && loadChoices(s).length>1;
  put(hud.craft, "text", bt0 ? `${(ammo(s)||(s.shadow5?'plasma':'standard')).toUpperCase()+" TORPEDOES"}${kb("L")}\n${ammo(s)==='leech'?'−10 cm · no damage':'press to switch'}` : presets ? `${craftName(presets[G.craftPick % presets.length]).toUpperCase()}\n${baysReady(s)?.randomBay?"D3+1 · ":""}${roomFor(s)}/${flightLimit(s.team)} free · change mix` : !G.aim && other.length ? `ALSO: ${other.map((k) => ({ torp: "TORPEDOES", nova: "NOVA CANNON", bays: "ATTACK CRAFT" })[k]).join(" · ")}\npress to switch` : "");
  put(hud.craft, "style", (bt0 || presets || (!G.aim && other.length)) ? `${BTN(phone)} bottom: calc(env(safe-area-inset-bottom) + ${phone ? 175 : 196}px);` : "display: none;");
  if (bt0 && (globalThis.deckPress1046(hud.craft) || KP("craft"))) { play("click", .6); const pick=(loadChoices(s).indexOf(ammo(s))+1)%loadChoices(s).length; if(s.shadow5){for(const m of torpGroup(s))m.loadPick=pick;G.plan=G.fork=G.plot=null;}s.loadPick=pick; }
  else if (globalThis.deckPress1046(hud.craft) || ((presets || (!G.aim && other.length)) && KP("craft"))) { play("click", .6); if (presets && G.aim === "bays") G.craftPick++; else if (presets) G.craftPick++; else if (other.length) G.aim = other[0]; }
  put(hud.torp, "text", tLabel ? tLabel + kb("T") : "");
  put(hud.torp, "style", `${PLATE} position: absolute; right: calc(${R} + 12px); bottom: calc(env(safe-area-inset-bottom) + ${phone ? 69 : 84}px); padding: ${phone ? "10px 7px" : "11px 20px"}; font-size: ${phone ? 13 : 15}px; font-weight: 700; letter-spacing: .08em; color: ${kind === "nova" ? "#bfe6ff" : "#ffb35a"}; background: ${kind === "nova" ? "linear-gradient(#1f3a5a, #0e1a2e)" : "linear-gradient(#5a3a1a, #2e1c0c)"}; border-color: ${kind === "nova" ? "#5a9ac9" : "#c98a2e"}; display: ${tLabel ? "block" : "none"}; &:hover { filter: brightness(1.25); } &:active { transform: scale(.96); }`);
  if ((globalThis.deckPress1046(hud.torp) || (tLabel && KP("torp"))) && tLabel) { play("click", .7); G.aim = G.aim === kind ? false : kind; }
  if (G.aim && !kinds.includes(G.aim) && G.phase === "shoot") G.aim = false;
  if(G.fork && (G.aim!=="torp"||s!==G.fork.s||G.phase!=="shoot"))G.fork=null;
  // combine: squadron ships in base contact, one salvo
  const touchingN = kind === "torp" ? torpGroup(s, true).length : 0, showC = touchingN > 1;
  const firing22=showC?torpGroup(s):[];
  put(hud.combine,'text',showC?`${torpLabel95(firing22)} · ${firing22.length}/${touchingN} SHIPS · CHANGE\n${firing22.length===1?'This ship alone':firing22.length===touchingN?'All touching launchers':'Squadron positions '+firing22.map(m=>s.unit.ships.indexOf(m)+1).join(' + ')}`:'');
  put(hud.combine, "style", `${BTN(phone)} bottom: calc(env(safe-area-inset-bottom) + ${phone ? 118 : 138}px); display: ${showC ? "block" : "none"};`);
  if (showC && (globalThis.deckPress1046(hud.combine) || KP("combine"))) { play("click", .7); select22(s); }
  // disengage: flag a ship (or escort squadron) to test at the end of movement
  const canD = s&&canLeave50(s)&&!followExit50(s)&&!G.head && G.phase === "move" && !G.busy && !G.prompt && s && s.team === 0 && alive(s) && !G.auto;
  const dz = canD ? disengageLd(s) : null;
  put(hud.dis, "text", canD ? phone ? `${s.disengage?"STAY":"DISENGAGE"} · Ld ${dz.ld}` : (s.disengage ? `⇱ DISENGAGING · 2D6 ≤ ${dz.ld}\npress to stay in the fight` : `⇱ DISENGAGE AT END OF MOVEMENT\n2D6 ≤ ${dz.ld} now (+blast, +phenomena, -enemies)`) : "");
  put(hud.dis, "style", canD ? `${BTN(phone)} ${phone?"bottom:66px;height:46px;":"top:120px;"} ${s.disengage ? "border-color: #ffd23f;" : "opacity: .8;"}` : "display: none;");
  if (canD && (globalThis.deckPress1046(hud.dis) || KP("dis"))) { if(G.aaUnit)G.aaCommitted=true; play("click", .6); const v = !s.disengage; for (const m of s.escort ? mates(s) : [s]) m.disengage = v; }
  // boarding: a ship in base contact with an enemy that hasn't fired this turn
  const bt = !G.mode && G.phase === "shoot" && !G.busy && !G.prompt && !G.auto && s && s.team === 0 && alive(s) && !grounded(s) && !s.weapons.some((w) => w.fired) ? canBoard(s)[0] : null;
  put(hud.board, "text", bt ? `⚔ BOARD ${bt.name.toUpperCase()}\ninstead of firing · fought in the end phase` : "");
  put(hud.board, "style", bt ? `${BTN(phone)} top: ${phone ? 194 : 128}px;` : "display: none;");
  if (bt && (globalThis.deckPress1046(hud.board) || KP("board"))) { play("click", .7); declareBoard(s, bt); }
  // high orbit: a free turn toward the planet as the move begins (core s.39)
  const od = !G.plan && !G.head && G.phase === "move" && !G.busy && !G.prompt && !G.auto && s && s.team === 0 && alive(s) && !s.moved && !s.orbitA && wellOf(s) ? orbitTurn(s) : 0;
  const freeOrbit=Math.abs(od)>.00001&&!(phone&&helm.orders);
  put(hud.orbit,'text',freeOrbit?'ORBIT TURN · UP TO '+orbitLabel(od):'');
  put(hud.orbit,'style',freeOrbit?`${BTN(phone)} ${phone?'bottom:calc(env(safe-area-inset-bottom) + 120px);min-height:42px;':'top:178px;'}`:'display:none;');
  if(freeOrbit&&(globalThis.deckPress1046(hud.orbit)||KP('orbit'))){play('click',.7);orbitStart(s,od)}
  // special orders: before the selected ship or squadron moves
  const canO = !G.plan && !G.head && G.phase === "move" && !G.busy && !G.prompt && s && s.team === 0 && !s.moved && canOrder(s) && !G.drifting;
  const sqT = canO && mates(s).some(needsLoad46);
  const shown = hud.orders.filter(({ key }) => canO && order43(s,key)&&!(key==="aaf"&&s.crit.drive)&& (key !== "reload" || sqT) && !(key === "ctnh" && (s.crit.engine || mates(s).some((m) => m.ponderous))));
  hud.orders.forEach(({ key, b }) => {
    const j = shown.findIndex((o) => o.key === key), show = j >= 0 && (!phone||helm.orders);
    put(b, "text", show ? (phone ? ORDERS[key].name : `${j + 1} · ${ORDERS[key].name}${mates(s).length > 1 ? " · SQUADRON" : ""}\n${orderHint(s,key)}`) : "");
    put(b, "style", `${BTN(phone)} bottom: calc(env(safe-area-inset-bottom) + ${(phone ? 118 : 84) + j * (phone ? 47 : 54)}px); display: ${show ? "block" : "none"};`);
    if (show && (globalThis.deckPress1046(b) || KP("o" + (j + 1)))) { play("click", .7); helm.orders=false;giveOrder(s, key); }
  });
  // deployment roster: which of your units goes down next
  const placing = G.phase === "deploy" && D?.step === "place" && D.turn === 0 && D.wait && !G.prompt;
  const mine = placing ? G.units.filter((u) => u.team === 0 && !u.placed && !u.reserve && (G.scen!=="convoy"||!!u.ships[0].transport===D.freight)) : [];
  hud.roster.forEach((b, j) => {
    const u = mine[phone?j+helm.page*4:j], show = !!u&&(!phone||j<4), on = u && u === D.pick;
    put(b, "text", show ? `${on ? "▶ " : ""}${u.name}\n${u.ships.length > 1 ? `${u.ships.length} ships · ` : ""}${u.pts} pts` : "");
    put(b, "style", `${BTN(phone)} bottom: calc(env(safe-area-inset-bottom) + ${14 + j * (phone ? 51 : 56)}px); display: ${show ? "block" : "none"}; ${on ? "border-color: #ffd23f; box-shadow: 0 0 12px rgba(255,210,63,.5);" : "opacity: .85;"}`);
    if (show && globalThis.deckPress1046(b)) { play("click", .7); D.pick = u; }
  });
  panel(G,hud,put,PLATE,turnPath,()=>commitCourse(G.head),hasCard,shown.length,RP?0:mine.length);
  doubleDial(G,hud,put,PLATE,commitCourse,play);
  // a question: brace, re-roll, deployment, first turn
  const pr = G.prompt;
  drawOrbit(pr?.orbit);
  if(pr?.orbit){put(hud.banner,"style","display:none;")}else if(pr?.braceTarget){
    const [ax,ay,aw,ah]=canvas.safeArea, wide=aw>=680||shallow();
    const room=Math.min(aw,canvas.width-ax-54),w=Math.min(wide?Math.floor(room*.50):room-12,480), x=Math.floor(wide?ax+room-w-6:ax+(room-w)/2);
    const t=pr.braceTarget,bottom=ay+ah-8, y=bottom-(pr.alt?104:50);
    const plate=(x,y,w,h)=>PLATE+`position:absolute;z-index:22;left:${x}px;top:${y}px;width:${w}px;height:${h}px;text-align:center;white-space:pre-wrap;display:flex;align-items:center;justify-content:center;`;
    const btn=(i)=>plate(x+Math.floor((w+6)/2)*i,y,Math.floor((w-6)/2),50)+`font:bold ${w<360?13:15}px Georgia;letter-spacing:.025em;&:active{filter:brightness(1.32);}`;
    const tip=(!pr.alt&&pr.yes==="BRACE FOR IMPACT"&&pr.title.endsWith(" on "+unitName(t))?pr.title.slice(0,-unitName(t).length-4):pr.title)+"\n"+pr.body;
    const n=tip.split('\n').reduce((sum,l)=>sum+Math.max(1,Math.ceil(l.length/Math.max(18,Math.floor((w-22)/7.6)))),0);
    const h=Math.min(Math.max(56,n*18+15),Math.max(48,y-ay-(wide?58:ah<555?205:242)),146);
    if(hud.watch!==pr){hud.watch=pr;hud.reaction.scroll.y=0;hud.card.scroll.y=0}
    put(hud.banner,'style','display:none;');put(hud.ask,'style','display:none;');
    put(hud.defender,'text',(pr.peek&&pr.peek!==t?'↩  ':'')+'Defending  ·  '+t.name+'   '+t.hp+'/'+t.maxHp);
    put(hud.defender,'style',plate(x,y-h-54,w,48)+`font:bold 15px Georgia;color:#ffda91;&:active{filter:brightness(1.3);}`);
    if(globalThis.deckPress1046(hud.defender)){pr.peek=t;pr.expanded=true;play('click',.6)}
    put(hud.reaction,'text',tip);
    put(hud.reaction,'style',plate(x,y-h-5,w,h)+'display:block;overflow-y:auto;font:14px/18px Georgia;padding:5px 8px;');
    put(hud.yes,'text',pr.yes+kb('Y'));put(hud.yes,'style',btn(0)+'color:#a9e0ff;border-color:#78acc9;');
    put(hud.no,'text',pr.no+kb('N'));put(hud.no,'style',btn(1)+'color:#ffc482;');
    put(hud.alt,'text',pr.alt?pr.alt+kb('X'):'');put(hud.alt,'style',pr.alt?plate(x,y+54,w,50)+'font:bold 14px Georgia;color:#edbcff;':'display:none;');
  }else{
  const msg=pr?`${pr.title}\n${pr.body}`:"";
  const wrapped=phone?msg.split("\n").map(line=>line.split(" ").reduce((a,w)=>{if((a.at(-1)+" "+w).length>Math.floor((canvas.width-100)/6.2))a.push(w);else a[a.length-1]+=(a.at(-1)?" ":"")+w;return a},[""]).join("\n")).join("\n"):msg;
  put(hud.ask, "text", wrapped);
  put(hud.ask, "style", `${PLATE} position: absolute; top: ${shallow()?54:phone ? 134 : 96}px; left: ${phone?44:50}%; transform: translateX(-50%); padding: 12px 20px; text-align: center; white-space: pre; font-size: ${phone ? 11 : 14}px; line-height: 1.5; pointer-events: none; display: ${pr ? "block" : "none"};`);
  const lines = pr ? wrapped.split("\n").length : 0;
  const bs = (x) => `${PLATE} position: absolute; top: ${shallow()?Math.min(canvas.height-108,94+lines*17):(phone ? 172 : 124) + lines * (phone ? 17 : 21)}px; ${x}; padding: 10px ${phone?6:18}px;${phone?"width:38%;text-align:center;min-height:45px;margin-left:-6%;margin-right:6%;":""} font-weight: 700; letter-spacing: .08em; font-size: ${phone ? 13 : 15}px; white-space: nowrap; display: ${pr ? "block" : "none"}; &:hover { filter: brightness(1.25); } &:active { transform: scale(.96); }`;
  put(hud.yes, "text", pr ? (pr.yes ?? "") + kb("Y") : ""); put(hud.yes, "style", bs("right: calc(50% + 8px)") + " color: #9fd8ff;");
  put(hud.no, "text", pr ? (pr.no ?? "") + kb("N") : ""); put(hud.no, "style", bs("left: calc(50% + 8px)") + " color: #ffb35a;");
  put(hud.alt, "text", pr?.alt ? pr.alt + kb("X") : ""); put(hud.alt, "style", pr?.alt ? bs("left: 50%; transform: translate(-50%, 54px)") + " color: #e9b8f2;" : "display: none;");
  }
  if (pr && (globalThis.deckPress1046(hud.yes) || KP("yes"))) { play("click", .7); pr.res(true); } else if (pr && (globalThis.deckPress1046(hud.no) || KP("no"))) { play("click", .7); pr.res(false); } else if (pr?.alt && (globalThis.deckPress1046(hud.alt) || KP("alt"))) { play("click", .7); pr.res("alt"); }
  // the keyboard: a key list on H, a small tip
  const desk = !phone && !pointer.touch && !watch;
  put(hud.keys, "text", desk && showKeys ? KEYS_TEXT : "");
  put(hud.keys, "style", desk && showKeys ? `${PLATE} position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); padding: 14px 22px; font-size: 14px; line-height: 1.6; white-space: pre; pointer-events: none; z-index: 5; &::first-line { color: #ffd23f; font-weight: 700; letter-spacing: .1em; }` : "display: none;");
  put(hud.keyTip, "text", desk && !showKeys ? "H · keys   K · actions" : "");
  put(hud.keyTip, "style", desk && !showKeys && G.phase !== "intro" ? `position: absolute; left: calc(env(safe-area-inset-left) + 14px); top: 44px; font: 11px Georgia, serif; color: #8f8296; pointer-events: none; letter-spacing: .08em;` : "display: none;");
  // sundial: a stone dial, a shadow creeping round as the turns pass
  const DD = phone ? 70 : 96, top = phone ? 78 : 12, rx = `calc(${R} + ${phone ? 10 : 70}px)`;
  const noDial = phone || !!watch;
  put(hud.dial, "style", noDial ? "display: none;" : `position: absolute; top: ${top}px; right: ${rx}; width: ${DD}px; height: ${DD}px; border-radius: 50%; background: radial-gradient(circle at 40% 35%, #b7ab95, #7b705f 60%, #4a4237); border: 3px solid #3a3229; box-shadow: 0 4px 14px rgba(0,0,0,.7), inset 0 0 12px rgba(0,0,0,.5); pointer-events: none;`);
  const TT8 = SC().turns || 8, left = SC().turns ? Math.max(0, TT8 - G.turn + (G.phase === "over" ? 0 : 1)) : G.turn, ang = SC().turns ? -90 + (1 - left / TT8) * 300 + 30 : -90 + ((G.turn % 8) / 8) * 300 + 30;
  put(hud.shadow, "style", noDial ? "display: none;" : `position: absolute; top: ${top + DD / 2 - 3}px; right: calc(${rx} + ${DD / 2}px); width: ${DD * .42}px; height: 6px; background: linear-gradient(90deg, rgba(20,14,10,.85), rgba(20,14,10,0)); transform-origin: 100% 50%; transform: rotate(${ang + 180}deg); border-radius: 3px; pointer-events: none; transition: transform 1.2s;`);
  put(hud.gnomon, "text", String(left));
  put(hud.gnomon, "style", noDial ? "display: none;" : `position: absolute; top: ${top + DD / 2 - 12}px; right: calc(${rx} + ${DD / 2 - 12}px); width: 24px; height: 24px; border-radius: 50%; background: #ffd23f; color: #2a1634; font: 800 14px Georgia, serif; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 4px #000; pointer-events: none;`);
  hud.marks.forEach((m, i) => { const TURNS = SC().turns || 8, a = (-90 + 30 + (i / TURNS) * 300) * Math.PI / 180, r = DD / 2 - 9, cx = DD / 2 + Math.cos(a) * r, cy = DD / 2 + Math.sin(a) * r, past = !SC().turns || i < TURNS - left; put(m, "style", noDial || i >= TURNS ? "display: none;" : `position: absolute; top: ${top + cy - 3}px; right: calc(${rx} + ${DD - cx - 3}px); width: 6px; height: 6px; border-radius: 50%; background: ${past ? "#3a3229" : "#ffd23f"}; pointer-events: none;`); });
  // the log
  let logY = (phone ? (!RP&&/^(deploy|move|shoot|enemy|ordnance|end)$/.test(G.phase)?108:70) : 16) + (RP ? (phone ? 92 : 84) : 0);
  hud.log.forEach((b, i) => { const l = (watch||G.phase==="over"||G.appeals||G.phase==="scenario"||phone&&(G.phase==="build"||G.phase==="terrain"&&["setup","review"].includes(G.ter?.step))||phone&&!G.auto&&(G.prompt||/move|shoot|deploy/.test(G.phase)&&!G.busy))&&!RP?null:(RP ? RP.log : G.log)[i]; if(!l){put(b,"style","display:none;");return;} const musterLog=!RP&&!phone&&G.phase==='build';if(musterLog&&(i||canvas.width<960)){put(b,'style','display:none;');return;} const bottom = musterLog?100:logY; if (l) logY += (Math.ceil((l.line.length + 4) / (phone ? 48 : 90)) + (l.sub ? Math.ceil(l.sub.length / (phone ? 52 : 100)) : 0)) * (i ? 17 : 19) + 8; put(b, "text", l ? `${l.line}${l.sub ? `\n${l.sub}` : ""}` : ""); put(b, "style", `position: absolute; left: ${phone ? "10px" : "50%"}; ${phone ? (RP ? "right: calc(env(safe-area-inset-right) + 56px);" : "right: 10px;") : "transform: translateX(-50%);"} bottom: ${bottom}px; max-width: ${phone ? "none" : "760px"}; width: ${phone ? "auto" : "760px"}; ${musterLog?'left:600px;right:calc(env(safe-area-inset-right) + 30px);transform:none;width:auto;':''} font: ${i ? "13px" : "bold 15px"} Georgia, serif; color: ${i ? "#b8aa98" : "#f6ead2"}; text-align: center; white-space: pre-wrap; text-shadow: 0 1px 3px #000, 0 0 8px #000; pointer-events: none; opacity: ${l ? 1 - i * .3 : 0}; display: ${(phone && i) || i > 1 ? "none" : "block"};`); });
  // the dice tray: the last roll, hits in sulfur yellow
  const n = G.dice.length, size = phone ? (n > 14 ? 13 : 18) : (n > 24 ? 18 : 26), age = clock - (G.log[0]?.at ?? 0);
  while(hud.dice.length<Math.min(40,G.dice?.length||0)){
    const die=spawn({text:'',style:'display:none'});hud.dice.push(die);globalThis.bfgBoxes.push(die);
  }
  hud.dice.forEach((b, i) => {
    const d = G.dice[i]; if (watch || G.phase==="over" || !d || age > 7 || phone&&(!G.busy||G.prompt)) { put(b, "style", "display: none;"); return; }
    put(b, "text", String(d.v));
    put(b, "style", `position: absolute; bottom: ${(phone ? 112 : 150)}px; left: calc(50% + ${(i - n / 2) * (size + 4)}px); width: ${size}px; height: ${size}px; border-radius: 5px; display: flex; align-items: center; justify-content: center; font: 800 ${size * .6}px Georgia, serif; background: ${d.hit ? "#ffd23f" : "#3b2f42"}; color: ${d.hit ? "#2a1634" : "#a899b0"}; border: 2px solid ${d.lance ? "#ff7a2a" : "#1a1220"}; box-shadow: 0 2px 4px #000; pointer-events: none;`);
  });
  hud.ap??=Array.from({length:3},()=>spawn({text:'',style:'display:none',press:{}}));for(const b of hud.ap)put(b,'style','display:none');
  // keep results on one independent screen layer, even with many battle labels
  if(G.phase==='over'&&!RP&&!hud.endSheet){
   const style='display:none';put(hud.result,'style',style);put(hud.again,'style',style);
   hud.result=spawn({text:'',style,press:{}});hud.again=spawn({text:'',style,press:{}});
   hud.endSheet=spawn({style,children:[hud.result,hud.again]});globalThis.bfgBoxes.push(hud.endSheet);
  }
  if(hud.endSheet)put(hud.endSheet,'style',G.phase==='over'&&!RP&&(!phone||G.appeals||G.honours)?'position:absolute;inset:0;z-index:7;pointer-events:none;':'display:none');
  if (G.phase === "over" && !RP) {
    put(hud.result, "text", `${G.result}\n${G.resultSub}${G.honours?"\n"+G.honours:""}${G.appeals?"":"\n\n↻  FIGHT AGAIN"}`);
    put(hud.result, "style", `${PLATE} position: absolute; top: 38%; left: ${phone?44:50}%; transform: translate(-50%, -50%); padding: ${phone?"10px 8px":"20px 34px"}; text-align: center; ${phone?"width:82%;white-space:pre-line;":"white-space:pre;"} font-size: ${phone ? 14 : 18}px; line-height: 1.6; color: #f1e6d0; pointer-events: auto; font-weight:bold;`);
    put(hud.again,"style","display:none");
    if(G.appeals){const a=G.appeals;put(hud.again,'style','display:none');const labels=labels34(a);
      labels.forEach((txt,i)=>{if(!txt)return;const b=hud.ap[i];put(b,'text',txt);put(b,'style',`${PLATE}position:absolute;left:8%;width:74%;top:calc(66% + ${i*43}px);padding:11px;text-align:center;color:#ffd383;font-size:13px;z-index:35;`);if(globalThis.deckPress1046(b)){play('click');appealStep(['go','next','pass'][i])}})
    }else if (globalThis.deckPress1046(hud.result) || globalThis.deckPress1046(hud.banner) || KP("go")) { play("click"); newGame(); }
  } else { put(hud.result, "style", "display: none;"); put(hud.again, "style", "display: none;"); }
}

// ---- marks for the board's shader
function writeMarks() {
  marks.fill(0); const s = G.ships[G.sel];
  marks[16] = HW; marks[17] = HD; marks[18] = s?.base ?? BASE; marks[19] = clock;
  // the sunward edge and the celestial phenomena, two rows each from row 64
  const skySun=RP?.film?RP.film.sun:G.sun; if (skySun) marks.set([skySun.x, skySun.z, skySun.hot ? 1 : 0, 1], 252);
  const KIND = { planet: 1, rocks: 2, cloud: 5, rift: 6, moon: 9 }, row = (T, extra) => [[T.x, T.z, isPlanet(T) ? T.r : T.kind === "ring" ? T.rout : T.a, (T.kind === "ring" ? (T.type === "cloud" ? 7 : 8) : KIND[T.kind]) + extra], [isPlanet(T) ? T.r : T.b ?? 0, T.rot ?? 0, T.well ?? 0, T.rin ?? 0]];
  let tr = 0; const rows = (RP?.film?.terrain??terr()).filter(t=>!t.broken112||RP&&RP.banner!=='REPLAY · RESULT').map((T) => row(T, 0));
  const ghost = G.ter?.piece && G.ter.turn === 0 && hoverP && !G.prompt ? G.ter.piece : null;
  if (ghost) rows.push(row({ ...ghost, x: hoverP[0], z: hoverP[1] }, pieceOK(ghost, hoverP[0], hoverP[1]) ? 20 : 40));
  tmarks.fill(0); for (const [A, B] of rows) { if (tr >= 24) break; tmarks.set(A, tr * 8); tmarks.set(B, 4 + tr * 8); tr++; }
  // deployment zones: rows 48..59, two each: [x0, z0, x1, z1] [team, shown, filled, 0]
  const Dz = G.dep; let zi = 0;
  if ((G.phase === "deploy" && Dz?.step === "place" && Dz.turn >= 0) || G.phase === "setup") for (const tm of G.phase === "setup" ? [0, 1] : [Dz.turn]) for (const q of zonesOf(tm, tm === 0 && !G.auto && G.dep?.pick ? G.dep.pick : null)) { if(G.scen==='storm'&&!tm&&!G.auto&&G.dep?.pick&&!divides63(G,G.dep.pick,q.div))continue; if (zi >= 6) break; tmarks.set([q.x0, q.z0, q.x1, q.z1], 192 + zi * 8); tmarks.set([tm, 1, q.div && G.units.some((w) => w.placed && w.team === tm && w.div === q.div) ? 1 : 0, 0], 196 + zi * 8); zi++; }
  const chart67=RP?.prior?RP.relay67:G.relay67;
  if(chart67){const frame=RP?REC.snaps[RP.i]?.ships:null;
   chart67.spots.forEach((p,i)=>tmarks.set([p.x,p.z,claim67(p,RP?REC.meta:G.ships,frame),1],240+4*i));
  }
  if(G.scen==='conquest'&&!RP)tmarks.set([0,0,3,9],252);
  gpu.writeBuffer(tmarks);
  for (let i = 50; i < 56; i++) marks[i * 4 + 3] = -1;
  // a ship coming out of a warp rift: how far it may go, and where it would stand
  const pickRift = G.riftPick;
  if (pickRift) { marks.set([pickRift.T.x, pickRift.T.z, pickRift.reach, 3], 28); const at = pickRift.step === "face" ? pickRift.spot : hoverP && { x: hoverP[0], z: hoverP[1] }; if (at) marks.set([at.x, at.z, pickRift.s.base, pickRift.step === "face" || pickRift.okAt(at.x, at.z) ? 1 : 0], 200); }
  if (s && alive(s) && !G.busy && s.team === 0 && !G.prompt) {
    if (G.phase === "move" && !s.moved) {
      const R = moveRules(s); marks.set([s.x, s.z, s.yaw, 1], 0); marks.set([R.min, Math.max(R.max, .001), R.piv, R.turns * R.tm], 4);
      marks.set([R.turns, R.tm, R.speeds?1:0, 0], 8);if(R.speeds)marks.set([...R.speeds,1],248);
      const p = G.head ? G.head.path : hoverP && pathFor(s, hoverP[0], hoverP[1]); if (p) marks.set([p.x, p.z, p.valid ? 1 : 0, 1], 12);
    } else if(G.phase==='shoot'&&G.aim==='bays'&&baysReady(s)){
      const mixes=PRESETS(bayN(s),s),sq=mixes[G.craftPick%mixes.length];
      if(sq?.length)marks.set([s.x,s.z,s.base+WR+CM*Math.min(...sq.map(k=>flySpeed(k,s))),1],196);
    } else if (G.phase === "shoot") {
      const r = { front: 0, left: 0, right: 0, rear: 0 }; for (const w of s.weapons) if (!w.fired && !w.torp && !w.bays && !w.nova) for (const a of arcsOf(w)) r[a] = Math.max(r[a], w.range * CM);
      if (G.aim === "nova" && hoverP) { const a = novaAim(s, hoverP); marks.set([a.x, a.z, NOVA_R, a.why ? 4 : 3], 28); }
      marks.set([s.x, s.z, s.yaw, 2], 0); marks.set([r.front, r.left, r.right, r.rear], 8);
    }
  }
  // deployment: the zone being placed in, and where the unit under the hand would stand
  const D = G.dep;
  if (G.phase === "deploy" && D?.step === "place" && D.turn >= 0) {
    // the zones being placed in: rows 48.. of tmarks (written in the terrain block below)
    if (D.turn === 0 && D.pick && hoverP && !G.prompt) { const L = layout(D.pick, hoverP); L.spots.slice(0, 6).forEach((sp, k) => marks.set([sp.x, sp.z, sp.s.base, L.ok ? 1 : 0], 200 + k * 4)); }
  }
  for (let i = 0; i < 40; i++) {
    const q = G.ships[i], o = 32 + i * 4;
    if (!q || !onTable(q) || q.arrive) { marks[o + 2] = -1; continue; }
    let st = 0; if (G.prompt?.braceTarget ? q===G.prompt.braceTarget : i === G.sel) st = 1;
    else if (G.phase === "shoot" && s && s.team === 0 && (q.team === 1||ownWreck67(s,q)) && (G.aim==="bays"||canHit(s, q))) st = 2;
    else if (q.dead || (G.phase === "move" && q.team === 0 && q.moved)) st = 3;
    marks.set([q.x, q.z, q.team + q.base, st], o);
  }
  if(!RP&&!G.auto){
    const b=G.plan,a=G.nav,o=a?.o||s,q=a?navPoint(a):b?.path||b?.t;
    const dial=G.prompt?.orbit, ship=dial?.s||s;
    if(dial||(G.phase==='move'&&s&&!s.moved&&!G.busy&&!s.team&&!G.prompt&&(G.arcs||G.head?.double||b))){
      const H=G.head?.s===ship?G.head:null;
      const h=dial?{x:ship.x,z:ship.z,yaw:ship.yaw+dial.sign*dial.value*Math.PI/180}:H?.path||b?.path||(!pointer.touch&&hoverP?pathFor(ship,...hoverP):null)||ship;
      const m={...ship,x:h.x,z:h.z,yaw:h.yaw};marks.set([h.x,h.z,h.yaw,dial||H||b?2:1],20);
      if(H||dial)marks[3]=0; // hide the fixed gold movement cone while trimming the blue firing arcs
      if(!grounded(ship)&&(!(dial||H?.double)||G.arcs))for(const w of ship.weapons)if(!w.torp&&!w.bays&&!w.nova&&!ship.crit[mountOf(w)]&&w.range>0)for(const arc of arcsOf(w)){const j=24+['front','left','right','rear'].indexOf(arc);if(j>=24)marks[j]=Math.max(marks[j],w.range*CM);}
      if(!(dial||H?.double)||G.arcs)G.ships.slice(0,40).forEach((t,i)=>{if(t.team&&m.weapons.some(w=>reach(m,w,t)))marks[35+i*4]=2;});
    }
    if(o&&q)marks.set([o.x,o.z,q.x,q.z],192);
    if(a?.type==='wing')marks.set([o.x,o.z,waveSpeed(o),1],196);
    if(a||G.tbAim||G.phase==='shoot') (G.ghosts||[]).forEach((g,i)=>marks.set([g.x,g.z,g.yaw,g.s.base],224+4*i));
    if(G.head?.double){const H=G.head;marks[3]=0;
      for(let j=0;j<3;j++){const [x,z]=H.points[j];marks.set([x,z,H.bearings[j],-(H.lengths[j]+(H.edit===j?11:1))],224+j*4)}
    }
    if(G.plot&&G.plot!==true){const t=G.plot,R=moveRules(t);marks.set([t.x,t.z,t.yaw,1],0);marks.set([R.min,Math.max(R.max,.001),R.piv,R.turns*R.tm],4);marks.set([R.turns,R.tm,0,0],8);}
  }
  gpu.writeBuffer(marks);
}

import {archive,capture,project,scenery,opened,cover} from "./chronicle.js";
// ---- match replay: compact snapshots as the battle runs (this device's memory only), played back on ghost hulls after it ends
// a snapshot at each new log line and phase/side change, and every half second something moved; the real battle is never touched
let REC = null, RP = null;
let flightId=0;
function recordFlight(){
  const ord=[];
  function add(v,title){
    if(v.rid==null)v.rid=++flightId;
    ord.push({id:v.rid,x:v.cap?.x??v.x,z:v.cap?.z??v.z,title,team:v.team});
  }
  for(const w of G.waves)if(w.sq.length)add(w,(w.cap?'CAP ':'')+craftShort(w.sq));
  for(const sv of G.salvos)if(sv.str)add(sv,'◆ S'+sv.str);
  for(const c of G.echo??[])if(c.tag.text)add(c,c.tag.text);
  if(G.exitTag)add(G.exitRecord??={x:G.runDir*5.85,z:0,team:DEF()},'EXIT');
  for(const m of G.mines??[])add(m,'✦ MINE');
  return ord;
}
function replayFlight(A,B,k){
  const src=A.ord??[],dest=B.ord??[];
  if(RP.flightDest70!==B){RP.flightDest70=B;const index=new Map();for(const q of dest)if(!index.has(q.id))index.set(q.id,q);RP.flightIndex70=index}
  while(RP.ord.length<src.length)RP.ord.push(spawn({label:true,text:'',style:'',at:[1,0,-40,0]}));
  RP.ord.forEach((tag,i)=>{
    const a=src[i];if(!a){tag.at.y=-40;return;}
    const b=RP.flightIndex70.get(a.id)??a;
    tag.at.x=a.x+(b.x-a.x)*k;tag.at.z=a.z+(b.z-a.z)*k;tag.at.y=.37;
    put(tag,'text',a.title);
    put(tag,'style',`font: bold 13px monospace; color:${a.team?'#ff9cac':'#9cedff'};border:1px solid currentColor; border-radius:8px; padding:2px 5px; background:#080920ed; white-space:pre;pointer-events:none;`);
  });
}
const RP_SPEEDS = [1, 2, 4, 8];
globalThis.bfgReplay = () => ({ rec: REC && { same: REC.g === G, snaps: REC.snaps.length, meta: REC.meta.filter(Boolean).length, final: REC.final, turns: [...new Set(REC.snaps.map((q) => q.turn))] }, rp: RP && { markers: RP.ord?.map(t=>t.text), i: RP.i, k: RP.k, sp: RP.sp, paused: RP.paused }, start: () => startReplay() });
function recTick() {
  if (!G || FORK) return;
  if (REC?.g !== G) { if (RP) endReplay(); REC = { g: G, meta: [], snaps: [], key: "", logObj: null, lastT: 0, final: false }; }
  if (REC.final || !/deploy|move|shoot|enemy|ordnance|end|over/.test(G.phase)) return;
  const n = G.ships.length; if (!G.ships.some((s) => s.thing)) return;
  const key = `${G.turn}|${G.phase}|${G.actor}`, lg = G.log[0], last = REC.snaps[REC.snaps.length - 1];
  let minor = false;
  if (key === REC.key && lg === REC.logObj && G.phase !== "over") {
    if (clock - REC.lastT < .5 || !last) return;
    let moved = false; for (let i = 0; i < n && !moved; i++) { const s = G.ships[i], o = i * 5; if (o >= last.ships.length) { moved = true; break; } if (Math.abs(s.x - last.ships[o]) + Math.abs(s.z - last.ships[o + 1]) > .03 || Math.abs(s.yaw - last.ships[o + 2]) > .06) moved = true; }
    if(!moved){const old=last.ord??[],now=recordFlight();moved=old.length!==now.length||now.some((v,i)=>v.id!==old[i].id||v.title!==old[i].title||Math.abs(v.x-old[i].x)+Math.abs(v.z-old[i].z)>.005);}
    if (!moved) { REC.lastT = clock; return; } minor = true;
  }
  if (REC.snaps.length > 6000) return;   // a cap: a few MB at most
  REC.key = key; REC.logObj = lg; REC.lastT = clock;
  const ships = new Float32Array(n * 5);
  for (let i = 0; i < n; i++) {
    const s = G.ships[i], o = i * 5;
    if (!REC.meta[i] && s.thing) REC.meta[i] = { cls: s.skin79||s.cls, yard:s.dockStation?(s.dockRole==='dock'?1:2):undefined, size: [s.thing.size.x, s.thing.size.y, s.thing.size.z], team: s.team, escort: !!s.escort, name: s.name, maxHp: s.maxHp, base: s.base };
    const on = !!s.thing && onTable(s);
    ships[o] = s.x ?? 0; ships[o + 1] = s.z ?? 0; ships[o + 2] = s.yaw ?? 0; ships[o + 3] = Math.max(0, s.hp ?? 0);
    ships[o + 4] = (on ? 1 : 0) | (s.hulk ? 2 : 0) | (s.low ? 4 : 0) | (alive(s) ? 8 : 0) | (s.hulk === "burning" ? 16 : 0);
  }
  const blasts = new Float32Array(G.blasts.length * 2); G.blasts.forEach((b, i) => { blasts[i * 2] = b.x; blasts[i * 2 + 1] = b.z; });
  const who = G.phase === "deploy" ? "DEPLOYMENT" : G.phase === "over" ? "THE END" : `${winName(G.phase === "enemy" ? G.actor ?? 1 : 0)} · ${({ enemy: "TURN", move: "MOVEMENT", shoot: "SHOOTING", ordnance: "ORDNANCE", end: "END PHASE" })[G.phase] ?? G.phase.toUpperCase()}`;
  const pending=G.pending?[...G.pending.values()].reduce((n,s)=>n+s.loss,0):0; REC.snaps.push({ pending,losses:pending?G.ships.map(q=>Math.min(q.hp,G.pending.get(q)?.loss||0)):undefined,ord:recordFlight(),turn: G.turn ?? 0, who, ships, blasts, log: G.log.slice(0, 2).map((l) => ({ line: l.line, sub: l.sub })), minor });
  if (G.phase === "over") REC.final = true;
}
function watchFilm(f){
 const prior=REC;REC=project(f,G,CLASSES);startReplay();RP.prior=prior;RP.film=f;RP.relay67=f.layout67?charter67(f.layout67):null;RP.objects=scenery(f,spawnPiece,LO,HD);
 for(const t of G.terrain??[])for(const o of t.things??[])rpHide(o);rpHide(G.rift);
}
function clearFlash36(){for(let i=fx.length-1;i>=0;i--){const f=fx[i];if(f.t&&f.until-f.born<1000){destroy(f.t);fx.splice(i,1)}else if(!f.t&&!f.done&&f.born===undefined){cam.shake=0;fx.splice(i,1)}}}
function machReplay112(show){if(!G?.machDown)return;for(const t of G.mach.things)t.at.y=show?-G.mach.r*.33:-45;for(const t of G.debris112||[])t.at.y=show?-45:.06}
function startReplay() {
  if (!REC || REC.g !== G || REC.snaps.length < 2) return;
  clearFlash36();
  let lastTurn36=0;
  for(const q of REC.snaps){if(q.who==='DEPLOYMENT')q.turn=0;else if(q.who==='THE END')q.turn=lastTurn36;else lastTurn36=Math.max(lastTurn36,q.turn)}
  const ghosts = REC.meta.map((m) => m ? spawn({ ...(m.yard===1||m.yard===2?{yards:m.yard}:{[m.cls]:true}), label: true, at: [1, 0, -40, 0], size: m.size, rotation: [0, 0, 0] }) : null);
  const tags = REC.meta.map((m) => m && !m.escort ? spawn({ label: true, text: "", at: [1, 0, -40, 0], style: TAG_STYLE(m.team, false) }) : null);
  RP = { i: 0, k: 0, sp: 0, paused: false, ghosts, tags, ord:[], bl: [], hid: new Map(), log: [], banner: "", endAt: 0, tbl };
  setTbl("main"); play("click", .7);
}
function endReplay() {machReplay112(false);
  if (!RP) return;
  clearFlash36();
  for (const t of RP.ghosts) if (t) destroy(t); for (const t of RP.tags) if (t) destroy(t); for (const t of RP.bl) destroy(t); for(const t of RP.ord??[])destroy(t);
  for (const [t, y] of RP.hid) if (t.at) t.at.y = y;
  if(RP.prior){REC=RP.prior;for(const o of RP.objects)destroy(o);} const back=RP.tbl; RP=null;setTbl(back);
}
function rpHide(t) { if (!t?.at) return; if (!RP.hid.has(t)) RP.hid.set(t, t.at.y); t.at.y = -40; }
function rpTurnStart(dir) {   // forward: the next turn's first moment; back: this turn's start, or the turn before if already there
  const S = REC.snaps, first = (t) => S.findIndex((q) => q.turn >= t), cur = S[RP.i].turn;
  let j = dir > 0 ? first(cur + 1) : first(cur);
  if (dir > 0 && j < 0) j = S.length - 1;
  if (dir < 0 && RP.i + RP.k - j < 1.5) { let t = cur - 1; while (t >= 0 && first(t) >= j) t--; j = t >= 0 ? Math.max(0, first(t)) : 0; }
  clearFlash36();RP.i = Math.max(0, j); RP.k = 0; RP.endAt = 0;
}
function rpArrive(i) {   // the moment a snapshot is reached playing forward: hits, kills
  const S = REC.snaps, A = S[i - 1], B = S[i]; if (!A) return;
  for (let j = 0; j * 5 < B.ships.length; j++) {
    const o = j * 5, m = REC.meta[j]; if (!m || o >= A.ships.length) continue;
    const x = B.ships[o], z = B.ships[o + 1], d = A.ships[o + 3] - B.ships[o + 3], wasAlive = A.ships[o + 4] & 8, isAlive = B.ships[o + 4] & 8;
    if (wasAlive && !isAlive) { burst(x, z, m.team ? [.66, .25, 330] : [.85, .15, 60], m.escort ? .35 : .7, m.escort ? 6 : 12); float({ x, z }, B.ships[o + 4] & 2 ? `${m.name}: HULKED` : `${m.name}: DESTROYED`, "#ff7a50"); play("boom", .4, .9); }
    else if (d > 0 && isAlive) {if(!m.escort&&m.cls!=="levi96"&&A.ships[o+3]>m.maxHp/2&&B.ships[o+3]<=m.maxHp/2)play("klaxon");float({ x, z }, `-${d}`, "#ffb35a");}
  }
}
function replayFrame(dt0) {
  if(!RP&&G?.phase!=='over'){
    if(globalThis.rpBox?.owner73===globalThis.bfgBoxes)put(globalThis.rpBox.start,'style','display:none');
    if(globalThis.rpBox?.owner73===globalThis.bfgBoxes)put(globalThis.rpBox.sheet,'style','display:none');
    else if(globalThis.rpBox?.sheet&&globalThis.bfgBoxes?.includes(globalThis.rpBox.sheet)){globalThis.rpBox.owner73=globalThis.bfgBoxes;put(globalThis.rpBox.sheet,'style','display:none')}
    return;
  }
  const low=RP?.film?RP.film.low:G.apl;
  const phone = canvas.width < 700 || shallow(), R = "env(safe-area-inset-right)";
  if (!globalThis.rpBox || globalThis.rpBox.owner73!==globalThis.bfgBoxes) {
    const mk = (o) => { const b = globalThis.spawnBox(o); globalThis.bfgBoxes.push(b); return b; };
    const B = { start: mk({ text: "", style: "display: none;", press: {} }), bar: mk({ text: "", style: "display: none;" }) };
    B.back = mk({ text: "", style: "", press: {} }); B.play = mk({ text: "", style: "", press: {} }); B.fwd = mk({ text: "", style: "", press: {} });
    B.sp = RP_SPEEDS.map(() => mk({ text: "", style: "", press: {} })); B.tbl = mk({ text: "", style: "", press: {} }); B.exit = mk({ text: "", style: "", press: {} }); B.info = mk({ text: "", style: "" });
    B.sheet=mk({style:'position:absolute;inset:0;z-index:9;',children:[B.bar,B.back,B.play,B.fwd,...B.sp,B.tbl,B.exit,B.info]});
    B.owner73=globalThis.bfgBoxes;globalThis.rpBox = B;
  }
  const B = globalThis.rpBox, has = G?.phase === "over" && REC?.g === G && REC.snaps.length > 1;
  put(B.sheet,'style',RP?'position:absolute;inset:0;z-index:9;':'display:none');
  if (RP && !has && !RP.prior) endReplay();
  // the REPLAY button under FIGHT AGAIN on the result screen
  if (has && !RP && !opened() && !G.appeals && !phone) {
    put(B.start, "text", (phone?"▶ REPLAY":"▶ REPLAY THE BATTLE") + kb("P"));
    put(B.start, "style", `${PLATE} position: absolute; z-index:25;bottom:calc(env(safe-area-inset-bottom) + 14px); left: ${phone?72:55}%;font-size:${phone?14:16}px; transform: translateX(-50%); padding: ${phone ? "12px 10px" : "10px 22px"}; min-height: 44px; font-weight: 700; letter-spacing: .12em; color: #9fd8ff; white-space: nowrap; &:hover { filter: brightness(1.25); }`);
    if (globalThis.deckPress1046(B.start) || KP("rp")) startReplay();
  } else put(B.start, "style", "display: none;");
  const btns = [B.bar, B.back, B.play, B.fwd, ...B.sp, B.tbl, B.exit, B.info];
  if (!RP) { for (const b of btns) put(b, "style", "display: none;"); return; }
  // play: each snapshot eases to the next; a log line holds longer than a moment of motion
  const S = REC.snaps, last = S.length - 1, sp = RP_SPEEDS[RP.sp], dt = dt0 / (G.auto ? (G.speed ?? 1) : 1);
  if (!RP.paused && RP.i < last) { RP.k += dt * sp / (S[RP.i + 1].minor ? .35 : 1.1); while (RP.k >= 1 && RP.i < last) { RP.k -= 1; RP.i++; rpArrive(RP.i); } if (RP.i >= last) RP.k = 0; }
  if (RP.i >= last && !RP.paused) { RP.endAt ||= clock + 2.5 / Math.sqrt(sp); if (clock > RP.endAt) { endReplay(); return; } }
  const A = S[RP.i], Bn = S[Math.min(last, RP.i + 1)], e = RP.k * RP.k * (3 - 2 * RP.k);
  RP.ord??=[]; replayFlight(A,Bn,e);
  for(const c of G.echo??[])rpHide(c.tag);rpHide(G.exitTag);
  for(const m of G.mines??[]){rpHide(m.body);rpHide(m.tag);}
  // the real table hides; ghosts stand in
  for (const s of G.ships) { rpHide(s.thing); rpHide(s.tag); }
  for (const w of G.waves ?? []) { for (const q of w.parts ?? []) rpHide(q); rpHide(w.tag); }
  for (const sv of G.salvos ?? []) { for (const q of sv.parts ?? []) rpHide(q); rpHide(sv.tag); }
  for (const b of G.blasts ?? []) rpHide(b.thing);
  for (let i = 0; i < 40; i++) marks[(8 + i) * 4 + 2] = -1;   // ship rows 8–47 only; keep chart layers clear
  RP.ghosts.forEach((t, j) => {
    if (!t) return; const m = REC.meta[j], o = j * 5, tg = RP.tags[j];
    const fa = o < A.ships.length ? A.ships[o + 4] : 0, fb = o < Bn.ships.length ? Bn.ships[o + 4] : fa, F = e > .5 ? fb : fa;
    if (!(F & 1)) { t.at.y = -40; if (tg) tg.at.y = -40; return; }
    const pa = fa & 1 ? A.ships : Bn.ships, pb = fb & 1 ? Bn.ships : A.ships;
    const x = pa[o] + (pb[o] - pa[o]) * e, z = pa[o + 1] + (pb[o + 1] - pa[o + 1]) * e;
    let dy = pb[o + 2] - pa[o + 2]; dy = Math.atan2(Math.sin(dy), Math.cos(dy)); const yw = pa[o + 2] + dy * e;
    const hp = (e > .5 ? pb : pa)[o + 3], bob = Math.sin(clock * 1.3 + j) * .015;
    t.at.x = x; t.at.z = z; t.rotation.y = yw;
    if (F & 2) { t.at.y = SHIP_Y - .08 + bob * .5; t.rotation.z = .55; t.rotation.x = .12; } else { t.at.y = SHIP_Y + bob; t.rotation.z = Math.sin(clock * .9 + j) * .03; t.rotation.x = 0; }
    if (F & 16 && Math.random() < dt * 10) glow("glowball", x + (Math.random() - .5) * .25, SHIP_Y, z + (Math.random() - .5) * .5, [.04, .04, .04], [.75, .22, 40], 5, .9, (k, f) => { f.t.at.y += .004; const q = .04 * (1 - k) + .001; f.t.size.x = f.t.size.y = f.t.size.z = q; });
    if (tg) { tg.at.x = x; tg.at.z = z + .62; tg.at.y = .45; put(tg, "text", F & 2 ? `${m.name}\nHULK` : `${m.name}\n${hullBoxes(Math.max(0,Math.round(hp)),m.maxHp,(e>.5?Bn:A).losses?.[j])}`); }
    if (j < 40) marks.set([x, z, m.team + (m.base ?? BASE), F & 8 ? 0 : 3], (8 + j) * 4);
  });
  gpu.writeBuffer(marks);
  const nb = A.blasts.length / 2; while (RP.bl.length < nb) RP.bl.push(spawn({ glowball: 2.2, label: true, at: [1, 0, -40, 0], size: [BM * 2, .03, BM * 2], color: [.75, .19, 45], rotation: [0, 0, 0] }));
  RP.bl.forEach((t, i) => { if (i < nb) { t.at.x = A.blasts[i * 2]; t.at.z = A.blasts[i * 2 + 1]; t.at.y = .05; t.glowball = 1.8 + .6 * Math.sin(clock * 6 + i); } else t.at.y = -40; });
  RP.log = A.who==='THE END'?[{line:RP.film?.result||(!RP.film&&G.result)||'Battle over',sub:RP.film?(RP.film.score36||RP.film.match||''):(G.resultSub||'')}]:A.log; const lastTurn = S[last].turn;
  if(!RP.film&&G.machDown)machReplay112(A.who!=='THE END');
  RP.banner = A.who==="THE END"?"REPLAY · RESULT":`REPLAY · ${A.turn ? `TURN ${A.turn} OF ${lastTurn}` : "DEPLOYMENT"}`;
  // the controls: one row along the bottom, thumb-size on a phone, clear of the rail on the right
  const compact50=phone&&canvas.width<475,H = compact50?40:phone ? 48 : 38, F2 = compact50?13:phone ? 15 : 13;
  const btn = (b, text, x, w, col, on) => { put(b, "text", text); put(b, "style", `${PLATE} position: absolute; bottom: calc(env(safe-area-inset-bottom) + ${phone ? 14 : 12}px); left: calc(50% + ${x}px); width: ${w}px; height: ${H}px; display: flex; align-items: center; justify-content: center; font-size: ${F2}px; font-weight: 700; letter-spacing: .06em; white-space: nowrap; color: ${col}; ${on ? "border-color: #ffd23f; background: linear-gradient(#4a3a24, #241a10);" : ""} &:hover { filter: brightness(1.3); }`); };
  const g = phone ? 4 : 6, wB = phone ? 54 : 126, wP = phone ? 54 : 150, wS = phone ? 40 : 46, wT = low ? (phone ? 50 : 84) : 0, wX = phone ? 50 : 124;
  const total = wB * 2 + wP + wS * 4 + wT + wX + g * (7 + (low ? 1 : 0)) + (phone ? 0 : 12);
  const avail = canvas.width - 24, sc = phone ? Math.min(1, avail / total) : 1;
  let x = -total * sc / 2; const step = (w) => { const at = x; x += (w + g) * sc; return at; };
  btn(B.back, phone ? "◀◀" : "◀◀ TURN" + kb("Z"), step(wB), wB * sc, "#f1e6d0");
  btn(B.play, RP.paused ? (phone ? "▶" : "▶ PLAY" + kb("SPACE")) : (phone ? "❚❚" : "❚❚ PAUSE" + kb("SPACE")), step(wP), wP * sc, "#ffd23f");
  btn(B.fwd, phone ? "▶▶" : "TURN ▶▶" + kb("R"), step(wB), wB * sc, "#f1e6d0"); if (!phone) x += 12;
  RP_SPEEDS.forEach((v, i) => btn(B.sp[i], `×${v}`, step(wS), wS * sc, RP.sp === i ? "#ffd23f" : "#a899b0", RP.sp === i));
  if (low) btn(B.tbl, tbl === "low" ? "MAIN" : "LOW", step(wT), wT * sc, "#9fd0ff"); else put(B.tbl, "style", "display: none;");
  btn(B.exit, phone ? "✕" : (RP.prior?"✕ ARCHIVE":"✕ RESULT") + kb("P"), step(wX), wX * sc, "#ff9a7a");
  if(compact50){
    const row=(bs,y)=>{const width=Math.min(66,(canvas.width-20)/bs.length);bs.forEach((b,i)=>{const offset=(i-bs.length/2)*width;put(b,'style',`${PLATE}position:absolute;bottom:calc(env(safe-area-inset-bottom) + ${y}px);left:calc(50% + ${offset}px);width:${width-3}px;height:40px;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:bold;color:${b===B.exit?'#ff9576':b===B.play||b===B.sp[RP.sp]?'#ffd23f':'#b0dfff'};${b===B.sp[RP.sp]?'border-color:#ffd23f;':''}`)})};
    row([B.back,B.play,B.fwd,...(low?[B.tbl]:[]),B.exit],12);row(B.sp,56);
  }
  // the progress line over the buttons
  const pct = (RP.i + RP.k) / Math.max(1, last) * 100;
  put(B.bar, "style", `position: absolute; bottom: calc(env(safe-area-inset-bottom) + ${(compact50?56:phone ? 14 : 12) + H + 8}px); left: calc(50% - ${total * sc / 2}px); width: ${total * sc}px; height: 5px; border-radius: 3px; background: linear-gradient(90deg, #ffd23f ${pct}%, rgba(40,30,50,.85) ${pct}%); box-shadow: 0 0 0 1px #000; pointer-events: none;`);
  put(B.info, "text", `${A.who}${A.pending?` · ${A.pending} PENDING`:""}${RP.paused ? " · PAUSED" : ""}`);
  put(B.info, "style", `position: absolute; bottom: calc(env(safe-area-inset-bottom) + ${(compact50?56:phone ? 14 : 12) + H + 18}px); left: 50%; transform: translateX(-50%); font: 700 ${phone ? 12 : 13}px Georgia, serif; letter-spacing: .14em; color: #9fd8ff; white-space: nowrap; text-shadow: 0 1px 3px #000, 0 0 8px #000; pointer-events: none; max-width: calc(100vw - 20px - ${R});`);
  if (globalThis.deckPress1046(B.play) || KP("go")) { RP.paused = !RP.paused; if (!RP.paused && RP.i >= last) { clearFlash36();RP.i = 0; RP.k = 0; } RP.endAt = 0; play("click", .5); }
  if (globalThis.deckPress1046(B.back) || KP("undo")) { rpTurnStart(-1); play("click", .5); }
  if (globalThis.deckPress1046(B.fwd) || KP("next")) { rpTurnStart(1); play("click", .5); }
  B.sp.forEach((b, i) => { if (globalThis.deckPress1046(b) || KP("o" + (i + 1))) { RP.sp = i; play("click", .5); } });
  if (low && globalThis.deckPress1046(B.tbl)) setTbl(tbl === "low" ? "main" : "low");
  if (globalThis.deckPress1046(B.exit) || KP("rp")) { play("click", .5); endReplay(); }
}

// ---- the keyboard
let deckOpen1046=false,deckBlock1046=false,deckPage1046=0,deckUI1046=null,deckPick1046=null;
let deckSeen1046=new Set();
// Collect only controls whose handlers were actually checked on this screen.
globalThis.deckPress1046=b=>{
 if(!b?.press)return false;
 if(deckOpen1046)deckSeen1046.add(b);
 if(b.press.pressed){deckOpen1046=false;deckPick1046=null;return true}
 if(deckPick1046===b){deckPick1046=null;return true}
 return false;
};
function deckFrame1046(keys){
 deckBlock1046=deckOpen1046;deckPick1046=null;
 if(keys?.deck.pressed){deckOpen1046=!deckOpen1046;deckPage1046=0;showKeys=false}
 if(keys?.menu.pressed||pointer.touch)deckOpen1046=false;
 if(deckOpen1046){
  deckBlock1046=true;
  const options=[...deckSeen1046].filter(b=>b.text?.trim()&&!/display:\s*none/.test(b.style));
  const pages=Math.max(1,Math.ceil(options.length/10));
  deckPage1046=(deckPage1046+Number(keys?.more.pressed||false)-Number(keys?.prior.pressed||false)+pages)%pages;
  const rows=options.slice(deckPage1046*10,deckPage1046*10+10);
  if(!deckUI1046)deckUI1046=spawn({text:'',style:'display:none'});
  const narrow1046=canvas.width<600;
  const labels=rows.map((b,i)=>`${(i+1)%10}   ${b.text.trim().replace(/\s+/g,' ').slice(0,narrow1046?Math.max(16,Math.floor((canvas.width-100)/7.4)-4):49)}`);
  const text=`ORDERS ${deckPage1046+1}/${pages}  PgUp/PgDn  K close\n`+labels.join('\n');
  const n=['o1','o2','o3','o4','o5','o6','aux0','aux1','aux2','aux3'].findIndex(k=>keys?.[k]?.pressed);
  if(rows[n]&&text===deckUI1046.text){deckPick1046=rows[n];deckOpen1046=false}
  put(deckUI1046,'text',text);put(deckUI1046,'style',PLATE+'position:absolute;top:50%;left:0;right:env(safe-area-inset-right);width:max-content;margin:auto;transform:translateY(-50%);background:#100e19fa;color:#ffda98;padding:10px;font:'+(narrow1046?12:14)+'px monospace;line-height:1.6;white-space:pre;z-index:120;pointer-events:none;');
 }
 if(!deckOpen1046&&deckUI1046)put(deckUI1046,'style','display:none');
 deckSeen1046.clear();
}
let K = null, kUsed = {}, showKeys = false, keyThing = null;
const KP = (n) => { if (deckBlock1046 || !K || !K[n]?.pressed || kUsed[n]) return false; kUsed[n] = true; return true; };
const kb = (k) => (shallow() || canvas.width < 700 || pointer.touch) ? "" : `  [${k}]`;
// R: the next of your ships that can still act this phase
function keyNext() {
  if(G.aaUnit){const a=(G.aaCommitted?[G.aaUnit]:G.aaChoices).flatMap(u=>aaLive(u,G.phase==="move"));if(a.length){const s=a[(a.indexOf(G.ships[G.sel])+1)%a.length];G.sel=G.ships.indexOf(s);G.aaUnit=s.unit;G.aim=false;G.head=null;}return;}
  const ok = (q) => q && q.team === 0 && alive(q) && onTable(q) && !q.arrive && (G.phase !== "move" || !q.moved);
  const n = G.ships.length; let start = G.sel ?? -1;
  for (let k = 1; k <= n; k++) { const i = ((start + k) % n + n) % n, q = G.ships[i]; if (ok(q)) { G.sel = i; G.aim = false; G.head = null; setTbl(q.low ? "low" : "main"); cam.x = Math.max(-TBL_HW(), Math.min(TBL_HW(), q.x - TBL_C())); cam.z = Math.max(-HD - 1, Math.min(HD + 1, q.z)); play("click", .5); return; } }
}
const KEYS_TEXT = "K  all actions · PgUp/PgDn pages · 1–9,0 choose\nMOUSE · click ship / target · drag table · wheel zoom\n[ / ]  trim heading    7 8 9 0 I  context actions left to right\nP  replay · Space pause · Z/R turns · digits speed\nSPACE / ENTER  end movement · end turn · continue\nZ  undo move\n1-6  special orders, as listed\nT  torpedoes · nova cannon · launch craft\nL  change the craft mix\nC  combine salvo\nG  disengage\nB  board\nO  orbit turn\nR  next ship that can act\nV  switch to / from the low orbit table\nY / N / X  answer a question\nClick destination · wheel adjusts heading · click to commit\nWASD  pan · Q / E  zoom\nF  AI v AI speed\nESC  restart · surrender\nH  hide this";

// ---- each frame
let hoverP = null, downAt = null, dragged = false, wasDown = false, board = null;
const BUILD = 9; // a new number makes every open page set the table again
const frame = (now, dt) => {

  if (globalThis.bfgLive !== frame) return;
  for(const shot of having("cinematic")){if(shot.cinematic){for(const b of having("style"))b.style="display:none";for(const b of having("rift"))b.at.y=-50;return}}
  dt = Math.min(dt, .1) * (G?.auto ? (G.speed ?? 1) : 1); clock += dt;
  if (globalThis.bfgBuild !== BUILD) { globalThis.bfgBuild = BUILD; view = null; }
  if (!view) {
    for (const k of ["board", "label", "style"]) for (const t of having(k)) destroy(t);
    for (const b of globalThis.bfgBoxes ?? []) destroy(b); globalThis.bfgBoxes = []; G = null;
    view = [...having("view")].find(t=>t.camera!=null) || spawn({ view: true, camera: fov, at: [1, 0, 10, 10], rotation: [tilt, 0, 0] });
    board = spawn({ board: true, at: [1, 0, 0, 0], size: [80, .01, 80] });
  }
  for (const t of having("view")) if (t !== view) destroy(t);
  for (const t of having("board")) if (t !== board) destroy(t);
  if (!G) { newGame(); hud = makeHud(); }
  else if (G.deal !== DEAL) newGame();
  if (hud?.v !== 66 || hud.defs63!==UPS || hud.rules63!==SCENS || hud.cmd63!==ORDERS) { for (const b of globalThis.bfgBoxes ?? []) destroy(b); globalThis.bfgBoxes = []; hud = makeHud(); }
  if (!music) { try { music = sound("cdn/music-grim-gothic-cathedral-organ-and-choir-war-drums-loop.mp3", undefined, { loop: true, group: "music", gain: .35 }); } catch (e) { music = 1; } }
  // timers
  for (let i = waits.length - 1; i >= 0; i--) if (clock >= waits[i].at) { const w = waits[i]; waits.splice(i, 1); w.res(); }
  for (let i = fx.length - 1; i >= 0; i--) { const f = fx[i]; const k = f.born !== undefined ? Math.min(1, (clock - f.born) / (f.until - f.born)) : 0; if (clock >= f.until) { if (f.t) destroy(f.t); else f.step(1, f); f.done?.(); fx.splice(i, 1); } else f.step(k, f); }
  // the rift tears open over the far edge, stays open while Chaos deploys out of it, and shuts after
  const BN = globalThis.bfgBench; if (BN && !BN.done && G.phase === "over") newGame(); if (BN && G.phase === "scenario" && G.scenGo) { G.scen = BN.scen ?? "fleet"; G.auto = true; G.atk = globalThis.bfgAtk ?? 1; G.scenGo(); }
  if(G.phase==="intro"&&G.introT>.75&&!hud.scBtn.length)hud.menu119?.();
  if(!hud.tZone&&(G.phase!=="intro"||G.introT>.35))hud.terrain81?.();
  if (G.phase === "intro") { G.introT += dt; if (G.introT >= 0 || globalThis.bfgBench) scenarioPhase(); }
  if (G.rift) {
    const age = clock - G.riftBorn, ring = clamp((age - .5) / 1.5, 0, 1), shut = G.riftShut ? clamp((clock - G.riftShut) / 1.2, 0, 1) : 0;
    const sz = 2.4 * (1 - Math.pow(1 - ring, 3)) * (1 - shut) + .001; G.rift.size.x = G.rift.size.z = sz; G.rift.size.y = sz; G.rift.rotation.y = yaw;
    if (shut >= 1) { destroy(G.rift); G.rift = null; }
  }
  // ships ride their stands, bobbing; a ship just deployed flies in to its place
  for (const s of G.ships) {
    if (!s.thing) { if (s.tag && (s.gone || s.off)) put(s.tag, "text", ""); continue; }
    if (s.arrive) {
      const A = s.arrive, k = clamp((clock - A.t0) / A.dur, 0, 1), e = 1 - Math.pow(1 - k, 3);
      s.thing.at.x = A.from[0] + (s.x - A.from[0]) * e; s.thing.at.y = A.from[1] + (SHIP_Y - A.from[1]) * e; s.thing.at.z = A.from[2] + (s.z - A.from[2]) * e; s.thing.rotation.y = s.yaw;
      if (k > 0 && k < 1 && Math.random() < .6) glow("glowball", s.thing.at.x + (Math.random() - .5) * .15, s.thing.at.y, s.thing.at.z + (s.team ? -.35 : .35), [.07, .07, .07], s.team ? [.66, .25, 330] : [.8, .18, 50], 5, .5, (kk, f) => { const q = .07 * (1 - kk) + .001; f.t.size.x = f.t.size.y = f.t.size.z = q; });
      if (k >= 1) { s.arrive = null; burst(s.x, s.z, s.team ? [.66, .25, 330] : [.85, .15, 60], s.escort ? .35 : .6, s.escort ? 6 : 10); play("boom", .35, 1.5); }
      put(s.tag, "text", ""); continue;
    }
    const bob = Math.sin(clock * 1.3 + s.bob) * .015;
    s.thing.at.x = s.x; s.thing.at.z = s.z; s.thing.at.y = SHIP_Y + bob; const dial=G.prompt?.orbit;s.thing.rotation.y = dial?.s===s?s.yaw+dial.sign*dial.value*Math.PI/180:s.yaw; s.thing.rotation.z = Math.sin(clock * .9 + s.bob) * .03;
    if (s.escort) { const ms2 = mates(s); if(!ms2.length||ms2[0]!==s){put(s.tag,'text','');continue} s.tag.at.x = ms2.reduce((a, q) => a + q.x, 0) / ms2.length; s.tag.at.z = Math.max(...ms2.map((q) => q.z)) + .4; } else { const ms2 = mates(s); s.tag.at.x = s.x; s.tag.at.z = s.z + .62 + (ms2.indexOf(s) % 2) * .34; } s.tag.at.y = .45;
    if(s.spectral66){s.thing.at.y+=.12;put(s.tag,'text',s.name+' · SPECTRAL');continue}
    if (s.hulk) {
      s.thing.at.y = SHIP_Y - .08 + bob * .5; s.thing.rotation.z = .55 + Math.sin(clock * .4 + s.bob) * .05; s.thing.rotation.x = .12;
      if (s.hulk === "burning" && Math.random() < dt * 14) glow("glowball", s.x + (Math.random() - .5) * .25, SHIP_Y, s.z + (Math.random() - .5) * .5, [.04, .04, .04], [.75, .22, 30 + Math.random() * 30], 5, .9, (k, f) => { f.t.at.y += .004; const q = .04 * (1 - k) + .001; f.t.size.x = f.t.size.y = f.t.size.z = q; });
      put(s.tag, "text", `${s.name}\n${s.hulk === "burning" ? "BLAZING HULK" : "DRIFTING HULK"}`); continue;
    }
    const sh = shieldsNow(s), ord = quiet53(s)?"MOVE ONLY":s.braced ? "BRACED" : s.order ? ORDERS[s.order].name : "", hurt = s.crit.fire ? " 🔥" : "";
    const ms = s.escort ? mates(s) : null;
    put(s.tag, "text", s.escort ? (ms[0] === s ? `${ms.length > 1 ? `${s.unit.name} ×${ms.length}` : s.name}${ms.some(q=>G.pending?.get(q)?.loss)?"\n"+ms.map(hullTrack).join(" "):""}  ${"◆".repeat(sh)}${ord ? `\n${ord}` : ""}` : "") : `${s.name}${s.cmd||s.flag963 ? " ★" : ""}\n${hullTrack(s)}  ${"◆".repeat(sh)}${hurt}${ord ? `\n${ord}` : ""}`);
    if (s.crit.fire && Math.random() < dt * 8) glow("glowball", s.x + (Math.random() - .5) * .2, SHIP_Y + .05, s.z + (Math.random() - .5) * .4, [.03, .03, .03], [.75, .22, 35], 5, .7, (k, f) => { f.t.at.y += .003; const q = .03 * (1 - k) + .001; f.t.size.x = f.t.size.y = f.t.size.z = q; });
  }
  // attack craft: a wave's markers in a block behind its lead; CAP rides its ship
  for (const w of G.waves) {
    if (w.cap && !!w.cap.low===!!w.low) { const k = G.waves.filter((q) => q.cap === w.cap).indexOf(w); w.x = w.cap.x + Math.cos(clock * 1.5 + k * 2) * (w.cap.base + .06); w.z = w.cap.z + Math.sin(clock * 1.5 + k * 2) * (w.cap.base + .06); }
    const gp = w.goal ? waveGoal(w) : null, hd = gp ? Math.atan2(-(gp[0] - w.x), -(gp[1] - w.z)) : 0, f = fwd(hd), r = right(hd);
    w.parts.forEach((q, i) => { const row = Math.floor(i / 2), col = i % 2 - .5; q.at.x = w.x + r[0] * col * .06 - f[0] * row * .07; q.at.z = w.z + r[1] * col * .06 - f[1] * row * .07; q.at.y = SHIP_Y + .03 + Math.sin(clock * 6 + i) * .01; q.rotation.y = hd; q.glowball = 2.5 + Math.sin(clock * 10 + i) * .8 + (G.wsel === w ? 2 : 0); });
    if (w.tag) { w.tag.at.x = w.x; w.tag.at.z = w.z + .2; put(w.tag, "text", `${G.tbAim?.w===w?"AIM · ":""}${craftShort(w.sq)}${w.cap ? " CAP" : ""}${G.wsel === w ? " ◀" : ""}`); }
  }
  // torpedo salvos ride their markers; the aim line shows the run
  for (const sv of G.salvos) {
    const f = fwd(sv.yaw), r = right(sv.yaw);
    sv.parts.forEach((q, i) => { const row = Math.floor(i / 3), col = (i % 3) - 1, w = Math.sin(clock * 9 + i) * .004; q.at.x = sv.x + r[0] * col * .065 - f[0] * row * .1 + w; q.at.z = sv.z + r[1] * col * .065 - f[1] * row * .1; q.rotation.y = sv.yaw; q.glowball = 3.5 + Math.sin(clock * 14 + i * 2) * 1.2; });
    if (sv.tag) { sv.tag.at.x = sv.x; sv.tag.at.z = sv.z + .2; put(sv.tag, "text", `S${sv.str}${({ boarding: " BOARDING", sb: " SHORT BURN", guided: " GUIDED", seeking:" SEEK",melta:" MELTA",vortex:" VORTEX",missile:" MISSILES" })[sv.kind] ?? ""}`); }
  }
  {
    const s = G.ships[G.sel], b = G.aimBar;
    if (G.aim === "mds" && s && alive(s) && hoverP) {
      const [ax, az, bx, bz] = mdsLine(s, hoverP); b.at.x = (ax + bx) / 2; b.at.z = (az + bz) / 2; b.size.x = NOVA_R * 2; b.size.y = .01; b.size.z = MDS_RANGE; b.rotation.y = Math.atan2(-(bx - ax), -(bz - az)); b.glowbar = 1.5 + Math.sin(clock * 8) * .5;
    } else if (G.aim === "nova" && s && alive(s) && hoverP) {
      const a = novaAim(s, hoverP), f = fwd(s.yaw), mx = s.x + f[0] * .48, mz = s.z + f[1] * .48, L = Math.hypot(a.x - mx, a.z - mz);
      b.at.x = (mx + a.x) / 2; b.at.z = (mz + a.z) / 2; b.size.x = .015; b.size.y = .015; b.size.z = L; b.rotation.y = Math.atan2(-(a.x - mx), -(a.z - mz)); b.glowbar = a.why ? .6 : 1.5 + Math.sin(clock * 8) * .5;
    } else if (G.aim === "bays" && s && alive(s) && hoverP) {
      const [x,z]=hoverP; b.at.x=(s.x+x)/2;b.at.z=(s.z+z)/2;b.rotation.y=Math.atan2(s.x-x,s.z-z);b.size.x=b.size.y=.012;b.size.z=Math.max(.001,Math.hypot(x-s.x,z-s.z));b.glowbar=1.35;
    } else if (G.aim && s && alive(s) && hoverP) {
      const A = torpAim(s, hoverP);
      if (A) { b.at.x = A.o.x + A.dir[0] * A.L / 2; b.at.z = A.o.z + A.dir[1] * A.L / 2; b.size.x = .02 * Math.sqrt(A.grp.length); b.size.y = .02; b.size.z = A.L; b.rotation.y = A.yaw; b.glowbar = A.why ? .5 : 2 + Math.sin(clock * 8); }
    } else if (G.phase === "move" && s && alive(s) && s.team === 0 && !s.moved && !G.busy && !G.prompt && (G.head || hoverP)) {
      // the heading it will end on: an arrow from where it stops; with a span to pick, the hand turns it
      const H = G.head && G.head.s === s ? G.head : null;
      if (H && hoverP && !H.locked && !pointer.touch && !pointer.wheel) { const e = H.path, vx = hoverP[0] - e.x, vz = hoverP[1] - e.z; if (Math.hypot(vx, vz) > .05) { const f = fwd(s.yaw), r = right(s.yaw); H.h = clamp(Math.atan2(vx * r[0] + vz * r[1], vx * f[0] + vz * f[1]), H.sp.lo, H.sp.hi); H.path = turnPath(s, H.sp, H.h); } }
      const P = H ? H.path : pathFor(s, hoverP[0], hoverP[1]);
      if (P && P.valid) { const g = fwd(P.yaw), L = H&&!s.escort?.68:.3; b.at.x = P.x + g[0] * L / 2; b.at.z = P.z + g[1] * L / 2; b.size.x = b.size.y = .018; b.size.z = L; b.rotation.y = P.yaw; b.glowbar = H ? 2 + Math.sin(clock * 8) : .8; }
      else { b.size.x = b.size.y = b.size.z = .001; b.glowbar = 0; }
    } else { b.size.x = b.size.y = b.size.z = .001; b.glowbar = 0; }
    if (G.head && (G.phase !== "move" || G.head.s.moved || G.ships[G.sel] !== G.head.s)) G.head = null;
  }
  // the keyboard: the player's own keys (keys.js), each press used once a frame
  kUsed = {}; K = null;
  if (me && (!keyThing || keyThing.keys === undefined)) { for (const t of having("keys")) destroy(t); keyThing = spawn({ keys: {}, player: me }); }
  else if (keyThing?.keys) K = keyThing.keys;
  deckFrame1046(K);
  if (K) {
    const kr = (K.pr?.held ? 1 : 0) - (K.pl?.held ? 1 : 0), kf = (K.pf?.held ? 1 : 0) - (K.pb?.held ? 1 : 0);
    if (kr || kf) { const m = view.at.y * .9 * dt, rx = Math.cos(yaw), rz = -Math.sin(yaw), ux = Math.sin(yaw), uz = Math.cos(yaw); cam.x += (rx * kr - ux * kf) * m; cam.z += (rz * kr - uz * kf) * m; cam.x = Math.max(-TBL_HW(), Math.min(TBL_HW(), cam.x)); cam.z = Math.max(-HD - 1, Math.min(HD + 1, cam.z)); }
    if (K.zin?.held) cam.d = Math.max(.3, cam.d * (1 - dt * 1.2)); if (K.zout?.held) cam.d = Math.min(2, cam.d * (1 + dt * 1.2));
    if (KP("help")) showKeys = !showKeys;
    if (KP("next") && /move|shoot/.test(G.phase) && !G.prompt && !G.busy) keyNext();
  }
  // the hand: a click picks, a drag pans, the wheel zooms
  const p = pick(); hoverP = p;
  if (pointer.down && !wasDown) { downAt = [pointer.x, pointer.y]; dragged = false; }
  if (pointer.down && downAt && (Math.abs(pointer.x - downAt[0]) + Math.abs(pointer.y - downAt[1]) > 8 || pointer.buttons === 2)) dragged = true;
  const second=pointers[1];
  if(pointer.touch&&pointer.down&&second?.down){
    const gap=Math.max(15,Math.hypot(pointer.x-second.x,pointer.y-second.y));
    if(pinchGap)cam.d=Math.min(2,Math.max(.3,cam.d*pinchGap/gap));
    pinchGap=gap;dragged=true;
  }else pinchGap=0;
  if (pointer.down && dragged&&!pinchGap) { const m = view.at.y * 1.0 / canvas.height, rx = Math.cos(yaw), rz = -Math.sin(yaw), ux = Math.sin(yaw), uz = Math.cos(yaw), ddx = pointer.dx || 0, ddy = (pointer.dy || 0) * 1.6; cam.x -= (rx * ddx + ux * ddy) * m; cam.z -= (rz * ddx + uz * ddy) * m; cam.x = Math.max(-TBL_HW(), Math.min(TBL_HW(), cam.x)); cam.z = Math.max(-HD - 1, Math.min(HD + 1, cam.z)); }
  if (!pointer.down && wasDown && downAt && !dragged && (G.prompt?.braceTarget || /deploy|move|shoot|terrain/.test(G.phase) || G.riftPick || G.tbAim || G.nav)) click(p);
  if (!pointer.down) downAt = null;
  wasDown = pointer.down;
  if(G.head&&!G.busy&&!G.prompt){if(KP("port"))trimHeading(G.head,-5,turnPath);if(KP("star"))trimHeading(G.head,5,turnPath)}
  if (pointer.wheel && G.head && !G.busy && !G.prompt) trimHeading(G.head,pointer.wheel/20,turnPath);
  else if (pointer.wheel) cam.d = Math.max(.3, Math.min(2, cam.d * (1 + pointer.wheel / 1000)));
  // the eye: fit the table to the glass, then the hand's zoom and pan
  const aspect = canvas.width / canvas.height, upright = aspect < .9; yaw = upright ? Math.PI / 2 : 0;
  const lw = tbl === "low" ? (LO.x1 - LO.x0) + .8 : 12.6;   // planetary assault: the low orbit table is framed on its own
  const th = Math.tan(fov / 2), across = upright ? 8.6 : lw, deep = upright ? lw : 8.6;
  const Dd = cam.d * 1.12 * Math.max(across / (2 * th * aspect), deep * .95 / (2 * th)), sh = cam.shake || 0; cam.shake = Math.max(0, sh - dt * .2);
  if(Math.abs(view.camera-fov)>.00001)view.camera = fov; view.rotation.x = tilt; view.rotation.y = yaw;
  const ox = TBL_C() + cam.x + Math.sin(yaw) * Math.cos(tilt) * Dd, oz = cam.z + Math.cos(yaw) * Math.cos(tilt) * Dd;
  view.at.x = ox + Math.sin(now*151)*.5*sh; view.at.y = -Math.sin(tilt) * Dd; view.at.z = oz + Math.sin(now*207)*.5*sh;
  // planetary assault: the view goes to the table the selected ship is on
  if (G.apl && G.sel !== lastSel) { lastSel = G.sel; const q = G.ships[G.sel]; if (q && onTable(q) && !q.arrive) setTbl(q.low ? "low" : "main"); }
  if (duel({g:G,refresh109(){hud.sheetKeyC=null},owners:owners101,ownerFleet,treeOf,buildPts,defaults:(id)=>defaultBuild(0,id,true),lists:LISTS,editor(){G.edit109=true;G.phase='build';G.build={side:0,lists:[ownerFleet(0,'gothic'),ownerFleet(1,'crusade13')]};G.old109=G.scen;G.scen='fleet'},menu:G.phase==="scenario" && !G.prompt&&!opened()&&!RP,build(team){const sc=G.scen;G.scen="fleet";const b=defaultBuild(team);G.scen=sc;return b},fleet:fleetOf,quota:B=>{const n={cls:{},cr:0,lc:0,bc:0,hc:0,gc:0,bb:0,esc:0};for(const u of B.units)for(const c of u.ships){n[kindOf(c)]++;n.cls[c]=(n.cls[c]||0)+1}return LISTS[B.list].rule(n,1000,B)},classes:CLASSES,sizes:SIZES,points:POINTS,arc:arcOf,bearing,arcs:arcsOf,dice:gunDice,play,beam,marks,pick,clear(){if(hud.aa)hud.aa.style="display:none;";for(const b of globalThis.bfgBoxes)put(b,"style","display:none;");tmarks.fill(0);gpu.writeBuffer(tmarks)}},dt))return;
  recTick();
  if(!opened()&&!RP?.prior){drawHud();navUI();}else {
    cover(hud,put,RP);
    if(RP?.prior){put(hud.banner,'text',RP.banner);put(hud.banner,'style','position:absolute;top:38px;left:50%;transform:translateX(-50%);font:bold 15px Georgia;color:#ffd071;white-space:nowrap;');const l=RP.log[0];put(hud.log[0],'text',l?[l.line,l.sub].filter(Boolean).join('\n'):'');put(hud.log[0],'style',`position:absolute;bottom:calc(env(safe-area-inset-bottom) + ${canvas.width<475?151:110}px);`+'left:5%;width:85%;font:bold 14px Georgia;text-align:center;color:#ffeecb;white-space:pre-line;text-shadow:0 2px 4px black;pointer-events:none;');}
  }
  writeMarks();
  if(!RP&&REC?.final&&!REC.film&&G.phase==='over'&&!globalThis.bfgBench?.left)capture(REC,G,SC().name,winName(0)+' vs '+winName(1));
  replayFrame(dt); chartTouch();archive(G,REC,!!RP,watchFilm,put,KP,(canvas.width<700||shallow())&&!G.appeals?hud.speed:null);
  if(globalThis.bfgTest?.G!==G||globalThis.bfgTest?.fit55!==fit55)globalThis.bfgTest = {braceChance,addBlast,nextShip,rerollOK,daemonMove66,contest66,initiative66,double66,readyFleet66,port65,portPoints65,clash63,launchHazard63,passes63,stores63,install63,torpCost,salvo63,bombard63,filterField63,return63,divides63,commandMenu,runs61,approach61,status58,torpReady,fitDeck45,fitMines46,profile57,fit55,warp55,petition55,brace54,service54,close54,quiet53,canBoard,grounded,fixedReload,focus52,command,boss51,discipline51,bossTry51,novaPick50,dockBonus49,clearBlasts,column50,gunDice,canLeave50,followExit50,disengageTests,dock,reinforce,finish,raidCrit48,split48,arcs48,free48,eligible34,registry31,barrier47,clouds47,marked47,ordReach,priorityOK,facTurn,nodeLd47,targets47,link47,mineN46,huntMines,needsLoad46,range45,flareOrd45,disengageLd,SUNWARD,sunward,sunDial45,shipPts,cmdOf,fitProfile,ammo,mob44,stage43,complete43,reset43,braceLd43,order43,stepPath43,sailAspect,band42,cover41,bestMoves,evThreat,evShot,thinArmour,facingArmour,tracked,flak,allies34,labels34,stash33,resume33,escortSkill30,premium29,saveService,loadLog,trim27,bind27,ready27,fleetLoss27,registerShip,restore26,appeals25,withdraw24,return24,hullLoss,hurt,docks23,repairs23,scars23,select22,assigned22,origin18,combined18,recallFlight,masked8,approach8,pain7,greed7,raid7,mdsFire,shadowNeed,mark5,voiceOf,maul5,lay5,nightmare,nightLocked,ownerFleet,launchOrder,flightLimit,bayN,prepareCraft,ownerOrks,boardStrength,take4,treasureOwner,mission4,score4,appealStep,raidMod,raidV,crewRoll,troop,loot,flySpeed,reservePool,checkReserve,plotStart,plotEnd,thrustDice,records,fleetOf,aftermath,prototypeRoll,upOrder,output,impaired,battery,speedM,cmdLd,canOrder,scanEcho,revealEcho,batteryVoice,starPulse,voiceOf,pylons,inBlast,raidSaved,instinct,hiveOrders,hivePath,disabled,shieldsNow,ldNow,applyUps,UPS,LISTS,startReplay,recTick,afterDamage,explode,advise,navWait,settleBoards,lockBoard,ageMissiles,redirectWing,recordFlight,flightContacts,shipMeetsWaves,orphanPatrol,dogfight,intercept,trackingKey,separateStopped,roundRanks,activationPass,releaseTB,upWhy, splitFlights, settleAA,aaBattle, defenceOptions,defend,musterUnit,bombing,flak,mineStrike,joinPatrol,torpAttack, setTbl, climbOut, mkPath, LO, landOrBurn, doctrine, baysOf, defenceShop, steerSalvo, moveSalvo, ordnancePhase, teleports, canPort, portTargets, buildWhy, defaultBuild, aiBuild, buildPts, ramHit, boardFight, declareBoard, declareRam, launchCraft, moveWave, attackRun, fireAtOrd, PRESETS, G, pieceOK, addPiece, makePiece, terr, riftTest, rockTest, turnStart, blocked, click, novaFire, novaAim, novaReady, endTurn, endMovement, giveOrder, pathFor, moveShip, fire, catastrophe, critRoll, applyHits, endPhase, drift, vp, moveRules, layout, placeUnit, launch, torpAim, torpGroup, undoMove, canHit, crewFor, mates, unitLd, cmdLd };
};
globalThis.bfgLive = frame;
on("frame", frame);

// ---- PLANETARY ASSAULT (14_scenarios.md) and LOW ORBIT (00_core s.39, "Low Orbit" / "Fighting in Low Orbit")
// The low-orbit table is a strip beside the main one, past its +x short edge (the planet's side): 45cm from its entry
// edge (LO.x0) to the planet edge (LO.x1), 80cm long. Ships there carry s.low; nothing fires between the two tables.
const LO = { x0: HW + 7, x1: HW + 7 + 4.5 };   // far off the main table: the camera shows one table at a time
const XMAX = () => TBL_HW();
const AP_NEED = 10, ASSAULT_R = 30;   // XR 14_scenarios.md: assault from within 30cm of the planet edge
const lowHeld = (s) => (!!s.low && isAI(s.team)) || (!!s.upT && s.upT === `${G.turn}:${s.team}`);
const apText = () => `ASSAULT POINTS ${G.ap ?? 0} / ${AP_NEED}`;
function apBox() {
  if (!G.apBox) { G.apBox = spawn({ label: true, text: "", style: "position: absolute; left: 50%; top: calc(env(safe-area-inset-top) + 64px); transform: translateX(-50%); padding: 4px 12px; border-radius: 8px; background: rgba(20,12,6,.85); border: 1px solid #c8913a; color: #ffd23f; font: 700 13px Georgia, serif; letter-spacing: 1px; white-space: nowrap; pointer-events: none;" }); }
  G.apBox.text = canvas.width<700 ? "" : apText();
  if(canvas.width<700)G.apBox.style="display:none;";
}
function assaultFleets(fleets) {
  return fleets.map((F, team) => {
    const units = [...F.units];
    // the attacker: 2 transport capacity of convoy ships per 500 points; Conventional Transports, free (06_support-assets.md)
    if(team===ATK()&&LISTS[F.list]?.fac==='tyranids')return F;
    if (team === ATK()) units.push({ name: "Convoy", ships: NAMES.transport.slice(0, Math.max(1, Math.floor(SC().limits.atk / 500) * 2)).map((n) => ["transport", n]) });
    else { // the defender: D6x10 extra points per 500 (or part), for planetary defences only; spent once the planet is down
      G.defPts = 0; G.defRolls = []; for (let i = 0; i < Math.ceil(SC().limits.def / 500); i++) { const v = d6(); G.defRolls.push(v); G.defPts += v * 10; }if(team===1&&!G.auto&&fleets[0].service)G.defPts=Math.max(0,G.defPts-(records[fleets[0].list]?.cut12||0));
    }
    return { ...F, units };
  });
}
// the defender's planetary defence points (14_scenarios.md: D6x10 per 500, defences only; 06_support-assets.md):
// they buy nothing else, and what's unspent is lost. Limits: 0-8 silos; squadrons of up to six 1-hit / four 2-hit ships.
const DEF_SHOP = [
  genericMine,
  { cls: "silo", max: 8, where: "LOW ORBIT · ground facility on the planet edge", what: "1 hit · 6+ · lances 60cm FP3 (front), ignores low orbit's 4+" },
  { cls: "mines", title: "Minefield", max: 2, where: "HIGH ORBIT · a field between the planet and the attacker, outside the gravity well", what: "an asteroid field that strikes: enemies within 30cm detected on a 5+, inside on a 5+" },
  { cls: "abase", max: 4, where: "LOW ORBIT · ground facility on the planet edge", what: "1 hit · 6+ · turrets 2 · launch bays S4, launched even in low orbit" },
  { cls: "msilo", max: 8, where: "LOW ORBIT · ground facility on the planet edge", what: "1 hit · 6+ · torpedoes S6 30cm (front), launched even in low orbit" },
  { cls: "otorp", max: 4, where: "HIGH ORBIT · fixed in the gravity well", what: "2 hits · shields 1 · 6+ · turrets 2 · torpedoes S6 30cm all round" },
  { cls: "lplat", max: 4, where: "HIGH ORBIT · fixed in the gravity well", what: "2 hits · shields 1 · 6+ · turrets 2 · lance 60cm FP1 all round" },
  { cls: "wplat", max: 4, where: "HIGH ORBIT · fixed in the gravity well", what: "2 hits · shields 1 · 6+ · turrets 2 · batteries 60cm FP6 all round" },
  { cls: "sysesc", max: 6, where: "SYSTEM SHIP · moves, set up like your fleet", what: "1 hit · 15cm · shields 1 · 5+ · batteries 30cm FP3 L/F/R" },
  { cls: "dmon", max: 4, where: "SYSTEM SHIP · moves, set up like your fleet", what: "2 hits · 10cm · shields 2 · 6+ · batteries 30cm FP8, lance 30cm FP1" },
];
function defenceOptions(list){
  const fac=LISTS[list]?.fac;
  if(fac==='orks')return [{cls:'rok87',max:4,where:'SYSTEM SHIP · 10cm straight',what:'8 hits · all-round gunz and torps · thrust 2D6 in any direction'},...DEF_SHOP];
  if(planetary[fac]) return planetary[fac];
  return DEF_SHOP.filter(o=>fac!=='tau'||!['lplat','wplat','otorp'].includes(o.cls));
}
function strikeBudget75(f){return 200+Math.min(333,Math.max(0,1000-buildPts(f)))}
async function defenceShop() {
  const D = DEF(), buy = {}; let left = G.defPts ?? 0, i = 0;
  const allowed=defenceOptions(G.fleets[D].list).filter(o=>!G.strike75||!o.where.includes('LOW ORBIT')&&!['seeds','spores','mines'].includes(o.cls));
  const n = (c) => buy[c] ?? 0, ttl = (q) => q.title ?? CLASSES[q.cls].title, can = (o) => allowed.includes(o) && n(o.cls) < o.max && POINTS[o.cls] <= left;
  say(G.strike75?'Defences · 200 + '+Math.max(0,left-200)+' unspent':`The defender rolls for planetary defences: ${(G.defRolls ?? []).join(" + ")}`, `${left} extra points, for defences only`); await sleep(1);
  if(!allowed.length){
    const line=`${LISTS[G.fleets[D].list].faction} · no generic defences`;
    say(line,'Faction-specific replacements not available yet');
    if(!isAI(D))await ask({title:line,body:'Own defences not available yet.\nBonus points cannot buy ships.',yes:'CONTINUE',no:'OK'});
    return;
  }
  if (isAI(D)) {
    // the table's pick: a pair of laser platforms first, then silos, then pickets with what's left
    const pref = LISTS[G.fleets[D].list]?.fac==='orks'?['rok87','lplat','wplat','silo','orbmine','msilo']:planetary[LISTS[G.fleets[D].list]?.fac] ? allowed.map(q=>q.cls) : ["lplat", "mines", "wplat", "abase", "silo", "msilo", "silo", "otorp", "sysesc", "msilo", "orbmine"];
    for (let k = 0; k < 40; k++) { const o = allowed.find((q) => q.cls === pref[k % pref.length]); if (o && can(o)) { buy[o.cls] = n(o.cls) + 1; left -= POINTS[o.cls]; } if (!allowed.some(can)) break; }
  } else {
    while (allowed.some(can)) {
      const o = allowed[i % allowed.length];
      const got = allowed.filter((q) => n(q.cls)).map((q) => `${n(q.cls)}× ${ttl(q)}`).join(", ") || "nothing yet";
      const r = await ask({ title: `Planetary defences: ${left} pts left`, body: `${ttl(o)} · ${POINTS[o.cls]} pts (${n(o.cls)} / ${o.max})\n${o.where}\n${o.what}\nbought: ${got}`, yes: can(o) ? `BUY ${POINTS[o.cls]}` : "CAN'T", no: "NEXT ▸", alt: "DONE" });
      if (r === "alt") break;
      if (r === true && can(o)) { buy[o.cls] = n(o.cls) + 1; left -= POINTS[o.cls]; play("clank", .6); continue; }
      i++;
    }
  }
  const F = G.fleets[D];
  const mk = (cls, k, name) => musterUnit(F, D, { name, ships: NAMES[cls].slice(0, k).map((q) => [cls, q]) });
  for(let k=0;k<n('pylon');k++)musterUnit(F,D,{name:NAMES.pylon[k],ships:[['pylon',NAMES.pylon[k]]]});
  for(const cls of ['seeds','spores']) for(let k=0;k<n(cls);k++) layMinefield(D,k,n(cls),cls);
  for(const cls of ['seed','phage','orbmine']) for(let k=0;k<n(cls);k++){
    const P=G.strike75||G.apl, a=Math.PI+((k%12+.5)/Math.min(n(cls),12)-.5)*2.5, R=P.r+P.well*(k<12?.75:.4);
    orbitalMine(D,P.x+R*Math.cos(a),P.z+R*Math.sin(a),cls,true);
  }
  if (n("silo")) mk("silo", n("silo"), "Defence silos");
  if (n("msilo")) mk("msilo", n("msilo"), "Missile silos");
  for (let k = 0; k < n("abase"); k++) musterUnit(F, D, { name: NAMES.abase[k], ships: [["abase", NAMES.abase[k]]] });
  for (const c of ["otorp", "lplat", "wplat"]) for (let k = 0; k < n(c); k++) musterUnit(F, D, { name: NAMES[c][k], ships: [[c, NAMES[c][k]]] });
  for(let j=0;j<n('rok87');j++)musterUnit(F,D,{name:NAMES.rok87[j],ships:[['rok87',NAMES.rok87[j]]]});
  if(n('dirge')){const u=mk('dirge',n('dirge'),'Dirge system pickets');for(const s of u.ships){s.speed=25;s.transport=1;s.ld=7;s.title='Dirge · system picket';s.name='Picket '+s.name}}
  if (n("sysesc")) mk("sysesc", n("sysesc"), "System pickets");
  for (let k = 0; k < n("mines"); k++) layMinefield(D, k, n("mines"));
  if (n("dmon")) mk("dmon", n("dmon"), "Defence monitors");
  const spent = (G.defPts ?? 0) - left;
  say(`Planetary defences: ${spent} of ${G.defPts ?? 0} pts`, allowed.filter((q) => n(q.cls)).map((q) => `${n(q.cls)}× ${ttl(q)}`).join(" · ") || "none bought"); await sleep(1.2);
}
function virus80(s){return ['smbarge','gkbarge'].includes(s.cls)||s.cls==='inqcruiser'&&s.weapons.some(w=>w.torp)}
async function purge76(){
 const pick=async(team,title,options,text)=>{let i=0;if(!isAI(team))while(options.length>1&&!await ask({title,body:text(options[i]),yes:'SELECT',no:'NEXT'}))i=(i+1)%options.length;return options[i]};
 const s=await pick(ATK(),'Exterminator',G.ships.filter(q=>q.team===ATK()&&!q.escort).sort((a,b)=>b.hp-a.hp),q=>q.name+(virus80(q)?' · keep prow · virus bombs 3+':q.fortress?' · fortress 4+':' · replace prow with Armageddon 4+'));G.exe76=s;s.name='✦ '+s.name;s.purgeNeed80=virus80(s)?3:4;if(!s.fortress&&s.purgeNeed80===4){s.weapons=s.weapons.filter(w=>mountOf(w)!=='prow'&&!/^prow /i.test(w.name));if(s.mineDeck46?.prow){delete s.mineDeck46.prow;s.mine5=Object.values(s.mineDeck46).reduce((a,b)=>a+b,0)}}
 const units=G.units.filter(u=>u.team===DEF()).sort((a,b)=>a.pts-b.pts);
 for(let i=0;i<G.defRolls.length&&units.length>1;i++){const u=await pick(DEF(),'Patrol '+(i+1),units,q=>q.name+' · arrives later');u.reserve=true;units.splice(units.indexOf(u),1)}
 G.apZone=isAI(DEF())||await ask({title:'Defend which biosphere?',body:'Additional defences · '+G.defPts,yes:'PRIMARY',no:'INNER'})?'Primary Biosphere':'Inner Biosphere';
}
async function patrol76(team){if(team!==DEF())return;for(const u of reserves(team)){
 const speed=Math.min(...u.ships.map(q=>q.speed)),v=d6(),need=speed<=20?5:speed<30?4:3;say('Patrol · '+u.name,'D6 '+v+' · needs '+need+'+');if(v<need)continue;
 const e=d6();u.edge76=e===1?{x0:-6,x1:-5,z0:-4,z1:4,yaw:Y_RIGHT}:e===6?{x0:5,x1:6,z0:-4,z1:4,yaw:Y_LEFT}:e<=3?{x0:-6,x1:6,z0:-4,z1:-3,yaw:Math.PI}:{x0:-6,x1:6,z0:3,z1:4,yaw:0};
 if(aiPlace([u],team)===false){say(u.name+' · edge blocked','Remain on patrol');continue}u.reserve=false;await sleep(.4)
}}
function ap138(n){const gain=G.iy?stop138(G.fort138,n,d6):n;G.ap=(G.ap||0)+gain;return gain}
async function fort138(team){if(!G.iy||team!==DEF())return;
 for(const u of G.units)if(u.team===ATK())for(const t of u.ships){if(!alive(t)||!t.low||LO.x1-t.x>4.5+t.base)continue;
 const n=pulse138(G.fort138,d6);if(n){const source={x:LO.x1,z:t.z,team,name:'Fortress pulsars',ups:[]};await braceChance(t,source,n,'Fortress pulsars');const was=crippled(t),res=await receive76(t,n,{shields:true,from:source});await afterDamage(t,t,res,was);say('Fortress pulsars · '+t.name,n+' hits');await sleep(.6)}if(t.escort)break}
 if(G.spear138>=2||G.spear138&&G.spent138&&d6()+d6()>8)return;
 const s={name:'Spear of Light',team,faction:'eldar',x:G.apl.x-G.apl.r-.01,z:0,base:.1,yaw:Y_LEFT,hp:12,maxHp:12,crit:{},weapons:[{nova:true,arc:'front'}],ups:[]};const p=novaPick50(s);if(p&&(isAI(team)||await ask({title:'Spear of Light',body:'Fire on the leading threat?',yes:'FIRE',no:'HOLD'}))){G.spent138=true;await novaFire(s,p,true)}
}

async function assaultPlanet() {if(G.iy)G.apZone='Primary Biosphere';
  if (!G.apZone) {
    if (isAI(DEF())) G.apZone = "Primary Biosphere";
    else G.apZone = (await ask({ title: "You defend: pick the battlezone", body: "the world you hold sits in\nthe primary or inner biosphere", yes: "PRIMARY", no: "INNER" })) ? "Primary Biosphere" : "Inner Biosphere";
    if (G.ter) G.ter.zone = ZONES.indexOf(G.apZone);
  }
  const v = d6(), size = v === 1 ? "small" : v === 6 ? "large" : "medium", P = makePiece("planet", size);
  for (const T of [...G.terrain]) if (T.x > HW - 2 * P.r - 1.4 || (isPlanet(T) && Math.hypot(T.x - (HW - P.r - .25), T.z) < T.r + P.r + 1)) { for (const t of T.things ?? []) destroy(t); G.terrain.splice(G.terrain.indexOf(T), 1); }
  const T = addPiece(P, HW - P.r - .25, 0); T.assault = true; G.apl = T; G.ap = 0;
  const lt = spawn({ lowtable: true, label: true, at: [1, (LO.x0 + LO.x1 + .8) / 2, -.02, 0], size: [LO.x1 - LO.x0 + .8, .01, HD * 2] });
  (T.things ??= []).push(lt);
  (T.things ??= []).push(spawn({ label: true, text: "LOW ORBIT TABLE", at: [1, (LO.x0 + LO.x1) / 2, .02, -HD - .3], style: "font: 800 26px Georgia, serif; color: #ffd9a0; letter-spacing: .2em; text-shadow: 0 2px 6px #000; pointer-events: none; white-space: nowrap;" }));
  say(`The world under siege: a ${size} planet (D6 ${v})`, `low orbit: the strip past its edge · fall ${size === "small" ? 5 : size === "large" ? 10 : 8}cm a turn`);
  await sleep(1.2);
  if(!G.iy)await defenceShop();else {say('Iyanden','Two fortresses · Spear of Light');spawn({label:true,at:[1,T.x,T.r+.2,T.z],text:'IYANDEN',style:TAG_STYLE(0,false)})}
}
async function assaultSetup() {
 if(G.iy)for(const u of G.units)if(u.team===DEF()&&u.web138)u.reserve=u.gate138=true;

  const D = DEF(), A = ATK();
  if(!G.strike75&&!G.exe76)apBox();
  // ground facilities (silos, missile silos, air bases): spread together along the planet edge of the low orbit table
  const gus = G.units.filter((q) => q.team === D && q.ships[0].ground), all = gus.flatMap((u) => u.ships);
  if (all.length) {
    setTbl("low");
    for (const u of gus) {
      placeUnit(u, { spots: u.ships.map((s) => ({ s, x: LO.x1 - s.base - .05, z: -HD + (all.indexOf(s) + .5) * 2 * HD / all.length })), yaw: Y_LEFT, div: 0 });
      for (const s of u.ships) { s.low = true; s.moved = true; }
    }
    say(`${all.length} ground facilit${all.length > 1 ? "ies" : "y"} on the planet edge`, gus.map((u) => `${u.ships.length}× ${u.ships[0].title}`).join(" · ")); await sleep(1.6); setTbl("main");
  }
  // high orbit platforms: in the planet's gravity well, spread across its face toward the attacker's edge
  const plats = G.units.filter((q) => q.team === D && q.ships[0].defence && !q.placed), P = G.strike75||G.apl;
  plats.forEach((u, i) => {
    const s = u.ships[0], a = Math.PI + (plats.length > 1 ? (i / (plats.length - 1) - .5) * 1.6 : 0), R = P.r + Math.min(P.well * .55, s.base + .12);
    // Preserve the preferred orbital arc where possible. Search other bearings before stacking platforms.
    let spot;
    for(let ring=0;ring<6&&!spot;ring++)for(let j=0;j<96;j++){
      const h=a+Math.ceil(j/2)*(j%2?1:-1)*Math.PI/48,r=R+ring*(P.r+P.well-R-s.base)/5;
      const x=P.x+Math.cos(h)*r,z=P.z+Math.sin(h)*r;
      if(Math.abs(x)>HW-s.base||Math.abs(z)>HD-s.base||G.ships.some(q=>!q.off&&Math.hypot(x-q.x,z-q.z)<s.base+q.base+.01))continue;
      if(terr().some(t=>t.kind==='rift'?inT(t,x,z,s.base+3):isRocks(t)&&inT(t,x,z,s.base)))continue;
      spot={s,x,z};break;
    }
    placeUnit(u,{spots:[spot||{s,x:P.x+Math.cos(a)*R,z:P.z+Math.sin(a)*R}],yaw:Y_LEFT,div:0});s.moved=true;
  });
  if (plats.length) { say(`${plats.length} orbital platform${plats.length > 1 ? "s" : ""} in the gravity well`, "fixed defences: they never move, and fire all round"); await sleep(1.2); }
  for (const u of G.units.filter((q) => q.team === D && !q.placed&&!q.gate138)) {
    if(G.exe76||G.strike75)return;
    let alert;
    if (isAI(D)) alert = !u.escort || Math.random() < .5;
    else alert = await ask({ title: `${u.name}: alert or patrol?`, body: "alert: set up in the gravity well\npatrol: D6, 1-3 the attacker places it\n20cm clear of edges and phenomena", yes: "ON ALERT", no: "ON PATROL" });
    if(G.iy&&u.ships.every(s=>s.cls==='hunt4')){u.patrol=true;continue}
    if (alert) { u.alert = true; continue; }
    const v = d6(); u.patrol = true;
    if (v <= 3) { aiPlace([u], A); say(`${u.name} on patrol: ${v}`, `the attacker places it${isAI(A) ? "" : " (the table picks for you)"}`); await sleep(1); }
    else say(`${u.name} on patrol: ${v}`, "the defender places it, 20cm clear of the edges");
  }
}
const capOf = (s) => s.faction==='tyranids'?capacity75(s):s.transport ?? (s.escort ? 0 : .5);
function lowSpot(s, z) {
  let x = LO.x0 + s.base + .05;
  for (let k = 0; k < 12 && G.ships.some((q) => q !== s && q.low && onTable(q) && Math.hypot(q.x - x, q.z - z) < q.base + s.base + .02); k++) x += .36;
  return x;
}
function lowMove(s, x, z) {
  s.x = x; s.z = clamp(z, -HD + s.base, HD - s.base);
}
const faceTo = (s, t) => Math.atan2(-(t.x - s.x), -(t.z - s.z));
async function landOrBurn(s, voluntary) {
 if(G.iy&&voluntary&&s.team===DEF()&&!s.escort){s.forge138=G.turn+1;s.x=LO.x1-s.base;reload46(s);s.moved=true;say(s.name+' · docked','Iyanden forges · +4 repair dice');return}

  if (voluntary && (s.escort || s.transport)) {
    s.off = true; s.disengaged = true; s.landed = true; s.order = null; if (s.thing) { destroy(s.thing); s.thing = null; } s.tag.text = "";
    if (s.team === ATK() && s.transport) { const added=ap138(2*s.transport); apBox(); say(`${s.name} LANDS its troops`, `+${added} assault points · ${apText()}`); }
    else say(`${s.name} lands on the planet`, "out of the battle (disengaged)");
  } else {
    burst(s.x, s.z, [.85, .2, 45], .5, 10); play("boom", .8, .8);
    s.dead = true; lose79(s); s.hp = 0; s.hulk = null; s.gone = true; s.order = null; if (s.thing) { destroy(s.thing); s.thing = null; } s.tag.text = "";
    say(`${s.name} falls burning into the atmosphere`, "off the planet edge: destroyed");
  }
  await sleep(.9);
}
// back to high orbit: touching the planet template's edge, facing away; it can't move again this turn
function climbOut(s) {
  const P = G.apl, key = `${G.turn}:${s.team}`;
  const a = clamp(s.z / (HD * .9), -1, 1) * 1.2, R = P.r + s.base + .03, dx = -Math.cos(a), dz = Math.sin(a);
  const from = [s.x, 2, s.z]; s.low = false; s.upT = key; s.moved = true; s.x = P.x + dx * R; s.z = P.z + dz * R; s.yaw = Math.atan2(-dx, -dz);
  s.arrive = { t0: clock, dur: 1.2, from }; float(s, "BACK TO HIGH ORBIT", "#9fd0ff"); setTbl("main");
  say(`${s.name} climbs back to high orbit`, "beside the planet: it moves again next turn");
}
// the start of a side's turn: gravity, then ships may climb, dive or drop into low orbit
async function lowPhase(team) {
  const P = G.apl; if (!P) return;
  const key = `${G.turn}:${team}`; if (G.loDone === key) return; G.loDone = key;if(G.exe76){await patrol76(team);if(team===ATK()&&G.exe76.low&&alive(G.exe76)&&LO.x1-G.exe76.x<=4.5){const n=d6(),need=G.exe76.purgeNeed80||4;say((need===3?'Virus bombs':'Armageddon')+' · '+n,n>=need?'Planet destroyed':'Failed · hold low orbit');play('dice',.8);if(n>=need){G.purged76=n;burst(P.x,P.z,[.85,.2,50],2,36);play('boom',1);await sleep(1);return}}}else apBox();
  const anyLow = G.ships.some((s) => s.team === team && s.low && alive(s) && !s.fixed);
  if (anyLow) { setTbl("low"); await sleep(.6); }
  const fall = (P.size === "small" ? 5 : P.size === "large" ? 10 : 8) * CM, foe = 1 - team;
  // gravity: within 45cm of the planet edge (the whole strip) a ship falls; past the edge it burns
  for (const s of G.ships) if (s.low && alive(s) && !s.undock138&&!s.forge138&&!s.fixed && LO.x1 - s.x <= 45 * CM) {
    s.x += fall; if (s.x + s.base > LO.x1) { await landOrBurn(s, false); if (over()) return; }
  }
  if(G.iy)for(const s of G.ships)if(s.team===team&&s.undock138)s.undock138=false;
  // low-orbit ships (not just arrived) move: dive toward the planet, hold, or climb back out
  const lowUnits = !isAI(team) ? [] : G.units.filter((u) => u.team === team && u.ships.some((s) => alive(s) && s.low && !s.fixed && !s.forge138&&s.loT !== key));   // yours steer in the movement phase
  const foesLow = G.ships.filter((t) => t.team === foe && alive(t) && t.low && !t.fixed);
  for (const u of lowUnits) {
    const ms = u.ships.filter((s) => alive(s) && s.low && !s.fixed && !s.forge138&&s.loT !== key); if (!ms.length) continue;
    let act; // +1 dive, 0 hold, -1 climb
    if (isAI(team)) {
      if(G.iy&&team===DEF()&&!ms[0].escort&&ms[0].hp<ms[0].maxHp&&LO.x1-ms[0].x<speedM(ms[0]))act=1;else if (team === ATK()) act = ms[0].transport ? 1 : (LO.x1 - ms[0].x > ASSAULT_R * CM + ms[0].base ? 1 : (LO.x1 - ms[0].x - ms[0].base < 2 * fall ? -1 : 0));
      else act = !foesLow.length ? -1 : 0;
    } else {
      act = (await ask({ title: `${u.name} in low orbit`, body: `dive toward the planet (${ms[0].transport || ms[0].escort ? "off the edge: it lands" : "off the edge: it burns"})\nor hold / climb out`, yes: "DIVE", no: "HOLD OR CLIMB" })) ? 1 : -1;
      if (act < 0) act = (await ask({ title: `${u.name}: climb out?`, body: "climb at full speed: off the far edge\nit returns to high orbit by the planet", yes: "CLIMB", no: "HOLD" })) ? -1 : 0;
    }
    for (const s of ms) {
      let d = act * speedM(s);
      if (team === ATK() && act > 0 && !s.transport && !s.escort) d = Math.min(d, Math.max(0, LO.x1 - s.x - s.base - 2 * fall - .05));   // the AI's capitals stop short
      if (act === 0 && team !== ATK() && foesLow.length) { const t = foesLow.slice().sort((a, b) => Math.hypot(a.x - s.x, a.z - s.z) - Math.hypot(b.x - s.x, b.z - s.z))[0]; d = clamp(t.x - s.x, -speedM(s), Math.max(0, LO.x1 - s.x - s.base - 2 * fall - .05)); lowMove(s, s.x, s.z + clamp(t.z - s.z, -speedM(s) * .6, speedM(s) * .6)); }
      s.x += d;
      if (s.x + s.base > LO.x1) { await landOrBurn(s, true); if (over()) return; continue; }
      if (s.x - s.base < LO.x0) climbOut(s);
    }
  }
  // the table's capitals turn freely in low orbit: broadside to the nearest foe; escorts point at it
  for (const s of G.ships) if (s.team === team && isAI(team) && s.low && alive(s) && !s.fixed) {
    const t = G.ships.filter((q) => q.team === foe && q.low && alive(q)).sort((a, b) => Math.hypot(a.x - s.x, a.z - s.z) - Math.hypot(b.x - s.x, b.z - s.z))[0];
    if (t) s.yaw = wrap(faceTo(s, t) + (s.escort ? 0 : Math.PI / 2));
  }
  // entering low orbit: a ship or squadron all in a gravity well at the start of its turn
  for (const u of G.units.filter((q) => q.team === team)) {
    const ms = u.ships.filter((s) => alive(s) && !s.low && !s.fixed&&s.gate138!==G.turn); if (!ms.length || ms.some((s) => wellOf(s) !== P)) continue;
    if (ms.some((s) => s.upT === key)) continue;
    let go;
    if (isAI(team)) go = team === ATK() ? (capacity75(ms[0]) || !ms[0].escort || G.ships.some((q) => q.team === foe && q.low && alive(q) && !q.fixed)) : G.ships.some((q) => q.team === foe && q.low && alive(q));
    else go = await ask({ title: `${u.name}: enter low orbit?`, body: "it leaves the main table for the strip\nbeside it, and can't climb out this turn", yes: "ENTER LOW ORBIT", no: "STAY" });
    if (!go) continue;
    for (const s of ms) {
      const z = clamp((s.z - P.z) / (P.r + P.well) * HD * .9, -HD + .3, HD - .3), from = [s.x, 2, s.z];
      s.low = true; s.loT = key; s.z = z; s.x = lowSpot(s, z); s.yaw = Y_RIGHT; s.arrive = { t0: clock, dur: 1.2, from };
    }
    setTbl("low"); play("engine", .6, .6); say(`${u.name} drops into low orbit`, "the planet's pull takes hold"); await sleep(1.4);
  }
  if (tbl === "low") { await sleep(.6); setTbl("main"); }
}
// the attacker's shooting phase opens with assaults: capital and convoy ships in low orbit within 20cm of the planet edge
async function assaults(team) {
  if (team !== ATK() || !G.apl) return;
  const key = turnKey();
  for (const s of G.ships.filter((q) => q.team === team && q.low && alive(q) && !q.fixed && !q.daemon66 && (q.faction==='tyranids'?capacity75(q)>0:q.transport || !q.escort) && LO.x1 - q.x - q.base <= ASSAULT_R * CM)) {
    const pts = 2 * Math.max(capOf(s), .5)+Number(hasUp(s,'snake73'));
    const go = isAI(team) ? true : await ask({ title: `${s.name}: assault the planet?`, body: `+${pts} assault point${pts > 1 ? "s" : ""} · instead of fighting:\nno guns, ordnance or boarding this turn`, yes: "ASSAULT", no: "FIGHT" });
    if (!go) continue;
    setTbl("low"); s.noAct = key; const added=ap138(pts); apBox(); float(s, `ASSAULT +${added}`, "#ffd23f"); burst(LO.x1, s.z, [.85, .18, 60], .3, 6);
    say(`${s.name} assaults the planet`, apText()); play("boom", .5, .6); await sleep(.6);
    if ((G.ap ?? 0) >= AP_NEED) return;
  }
}
// low orbit: lances fire only on a 4+ (ground facilities ignore the restrictions)
function lowGate(shots) {
  const out = [], said = new Set();
  for (const q of shots) {
    if (q.m.low && !q.m.ground && q.w.lance) { if (d6() < 4) { q.w.fired = true; if (!said.has(q.m)) { said.add(q.m); float(q.m, "LANCES: NO SOLUTION (low orbit, 4+)", "#ff9a7a"); } continue; } }
    out.push(q);
  }
  return out;
}
// the AI: attackers steer for the planet (convoy hardest); defenders stay near it
function assaultPull(s, x, z) {
  const P = G?.apl; if ((!G.exe76&&!G?.iy&&G?.scen !== "assault") || !P || s.low) return 0;
  const d = Math.max(0, Math.hypot(x - P.x, z - P.z) - P.r - P.well * .5);
  if(s===G.exe76)return -10*d;return s.team === ATK() ? -d * (s.transport ? 3 : 1.6) : -d * .25;
}
// Planetary Assault's victory table: assault points, +1 per full 500 VP the attacker earned, -1 per 500 VP (or part) the
// defender earned; holding the field, each uncrippled attacking capital and convoy ship on the table scores once more
function assaultResult(mine, theirs) {
  const A = ATK(), D = DEF(), va = A ? theirs : mine, vd = A ? mine : theirs;
  const heldF = G.ships.some((s) => s.team === A && alive(s)) && !G.ships.some((s) => s.team === D && alive(s) && !s.fixed);
  const last = G.iy&&heldF?G.ships.filter(s=>s.team===A&&alive(s)&&!crippled(s)&&(!s.escort||s.transport)).reduce((n,s)=>n+stop138(G.fort138,2*Math.max(.5,capOf(s)),d6),0):heldF ? G.ships.filter((s) => s.team === A && alive(s) && !crippled(s) && (!s.escort || s.transport)).length : 0;
  const tot = (G.ap ?? 0) + Math.floor(va / 500) - Math.ceil(vd / 500) + last;
  const winner = tot >= 6 ? A : D, marg = tot >= 2 && tot <= 9;
  G.result = G.auto ? `${winName(winner)} WINS${marg ? " (MARGINAL)" : ""}` : winner === 0 ? (marg ? "MARGINAL VICTORY" : "VICTORY") : (marg ? "MARGINAL DEFEAT" : "DEFEAT");
  G.resultSub = `Assault total ${tot}: ${G.ap ?? 0} assault pts ${Math.floor(va / 500) ? `+${Math.floor(va / 500)}` : "+0"} attacker VP -${Math.ceil(vd / 500)} defender VP${last ? ` +${last} held field` : ""}\n0-1 defender · 2-5 defender marginal · 6-9 attacker marginal · 10+ attacker\nVictory points: ${G.auto ? winName(0) : "you"} ${mine} · ${winName(1)} ${theirs}`;
}

// low orbit's arms (00_core s.39): no torpedoes, mines or launches; lances and nova cannon fire on a 4+ only
// fixed defences take no moves, but may reload ordnance on a passed Ld test at the start of their turn (they can't use
// AAF, Burn Retros or Come to New Heading: 06_support-assets.md); my pick: no order is asked, the table rolls it
function fixedReload(s) {
  if (!s.fixed || s.braced || G.failed?.[s.team] || unitLd(s)<=1 || !alive(s) || !s.weapons.some((w) => (w.torp || w.bays) && !w.loaded)) return;
  const a = d6(), b = d6();
  if (a + b <= cmdLd(s)) { for (const w of s.weapons) if (w.torp || w.bays) w.loaded = true; s.order = "reload"; float(s, "RELOADED", "#9fd8ff"); }
  else {G.failed[s.team]=true;say(s.name+' · reload failed',`${a+b} · no further special orders`);}
}
// MINEFIELDS (06_support-assets.md, Rulebook p.67), a planetary defence at 40 pts: a D3x5 by D3x5cm field, an
// asteroid field in every other way. In its owner's ordnance phase each enemy ship within 30cm of its edge (outside it)
// is detected on a 5+ (+1 on All Ahead Full, -1 an escort, -1 Burn Retros, -1 with a blast marker on the field), and
// each enemy ship inside it is struck on a 5+. My picks: placed by the table outside the gravity well, between the
// planet and the attacker; a detected ship is struck at once rather than by a moving mine marker. A strike is one mine:
// each turret of the ship shoots at it on a 4+, else it hits on the ship's armour, one damage.
function orbitalMine(team,x,z,kind,bought=false){
  const phage=kind==='phage'||kind==='spores', seed=kind==='seeds'||kind==='seed';
  const name=kind==='daemon'?'DAEMON':phage?'PHAGE':seed?'DEATHSEED':'MINE';
  (G.mines??=[]).push({team,x,z,kind,phage,bought,body:spawn({label:true,glowball:3,at:[1,x,SHIP_Y,z],size:[.1,.1,.1],color:[.8,.23,phage?315:seed?145:30]}),tag:spawn({label:true,text:'✦ '+name,at:[1,x,.3,z],style:`color:${phage?'#ffa5ff':seed?'#8affb0':'#ff9966'};font:bold 11px Georgia;pointer-events:none`})});
  if(bought)G.boughtMines=(G.boughtMines||0)+1;
}
function layMinefield(team, k, of,kind='mines') {
  const P = G.apl||{x:0,r:1,well:1}, M = makePiece("rocks");
  const x = P.x - P.r - P.well - extent(M) - .35, z = of > 1 ? (k ? 1 : -1) * (extent(M) + .5) : 0;
  const T = G.scen==='pelu'?addPiece(M,k<2?-4:4,k%2?-2:2):addPiece(M, x, z); T.mines = team; T.mineKind=kind; T.phage=kind==="spores";
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .3, rr = .6 + (i % 2) * .3; T.things.push(spawn({ glowball: 3, label: true, at: [1, T.x + Math.cos(a) * T.a * rr, SHIP_Y, T.z + Math.sin(a) * T.b * rr], size: [.035, .035, .035], color: [.6, .24, 25] })); }
  T.things.push(spawn({ label: true, text: T.phage?"SPORE FIELD":kind==="seeds"?"DEATHSEEDS":"MINEFIELD", at: [1, T.x, .25, T.z - T.b - .12], style: "font: 800 12px Georgia, serif; color: #ff9a7a; letter-spacing: .15em; text-shadow: 0 1px 3px #000; pointer-events: none; white-space: nowrap;" }));
  return T;
}
async function mineStrike(t,why,source){
  const c=G.waves.find(w=>w.cap===t&&hasF(w));
  if(c){intercept(c,fIdx(c.sq,c.from));trimWave(c);play(voiceOf([c],'turret'),.7);float(t,'CAP INTERCEPTS','#9fd8ff');say(`Patrol saves ${t.name}`,why+' · mine removed');return;}
  const src=source||{x:t.x+.2,z:t.z};await braceChance(t,src,4,'Mine closing on '+t.name);
  const pd=await defend(t,src,'torps/mines','Mine'),n=pd.kills?4:8,arm=facingArmour(t,arcOf(bearing(t,src.x,src.z)));
  const rolls=Array.from({length:n},()=>{const v=d6();return {v,hit:v>=arm}}),hits=rolls.filter(q=>q.hit).length,was=crippled(t);
  const res=await receive76(t,hits,{shields:false,from:src});G.dice=[...pd.dice,...rolls];
  burst(t.x,t.z,[.8,.2,30],.25,6);play(src.phage?'tyranids':'hit',.6,1.2);float(t,src.phage?`PHAGE · ${res.names.length} FIRE`:`MINE ${n}D6 · −${res.dmg}`,'#ff875a');
  say(src.phage?`Phage vs ${t.name}: ${res.names.length} fires`:`Mine vs ${t.name}: ${res.dmg} damage`,`${why} · ${pd.text} · ${n}D6 vs ${arm}+ · ${hits} hits`);await sleep(.7);await afterDamage(t,src,res,was,4);
}
async function minefields(team) {
  for (const T of terr().filter((q) => q.mines === team)) {
    const marked = G.blasts.some((b) => inT(T, b.x, b.z, BM)) ? -1 : 0;
    for (const t of G.ships.filter((q) => q.team !== team && alive(q) && onTable(q) && !q.low)) {
      const inside = inT(T, t.x, t.z, 0), edge = Math.max(0, Math.hypot(t.x - T.x, t.z - T.z) - extent(T) - t.base) / CM;
      if(veil67(t))continue;
      if (!inside && edge > 30) continue;
      const mod = inside ? marked : (t.order === "aaf" ? 1 : 0) - (t.escort ? 1 : 0) - (t.order === "retros" ? 1 : 0) + marked, v = d6();
      if (v + mod < 5) continue;
      if(inside) await mineStrike(t,`inside field (${v})`,T);
      else {
        let f=0,h=1;for(let j=0;j<14;j++){const m=(f+h)/2;if(inT(T,T.x+(t.x-T.x)*m,T.z+(t.z-T.z)*m)) f=m;else h=m;}
        const x=T.x+(t.x-T.x)*f,z=T.z+(t.z-T.z)*f;
        orbitalMine(team,x,z,T.mineKind);
      }
      if (over()) return;
    }
  }
}
async function huntMines(side){
  for(const m of [...(G.mines||[])])if(m.team===side){
    const dist=q=>Math.hypot(q.x-m.x,q.z-m.z);
    // A veiled hull cannot draw a mine, but contact still detonates it, even en route to another hull.
    const candidates=G.ships.filter(q=>alive(q)&&!q.low&&q.team!==side);
    const t=candidates.filter(q=>!veil67(q)).sort((a,b)=>dist(a)-dist(b))[0];
    const a=t?Math.atan2(t.z-m.z,t.x-m.x):0;
    const steps=t?20+(m.kind==='daemon'?2*d6():0):0;
    for(let j=0;j<=steps;j++){
      if(j){m.x+=CM*.5*Math.cos(a);m.z+=CM*.5*Math.sin(a);m.body.at.x=m.tag.at.x=m.x;m.body.at.z=m.tag.at.z=m.z;}
      const c=G.waves.find(w=>!w.cap&&!w.low&&w.team!==side&&leadF(w)&&dist(w)<WR+.1);
      const hit=candidates.find(q=>dist(q)<=q.base+.1+1e-7);
      if(m.kind==='daemon'){
       for(const sv of [...G.salvos])if(!sv.low&&sv.team!==side&&dist(sv)<TR+.1)dropSalvo(sv,'DAEMON MINE');
       for(const w of [...G.waves])if(!w.cap&&!w.low&&w.team!==side&&!leadF(w)&&dist(w)<WR+.1)dropWave(w,'DAEMON MINE');
       if(c&&d6()>=4){intercept(c,fIdx(c.sq,c.from));trimWave(c);continue}
       m.detonated=!!hit&&!c;
      }
      if(c||hit){removeMine(m);
        if(c){intercept(c,fIdx(c.sq,c.from));trimWave(c);say('Fighter intercepts mine','mine removed');}else await mineStrike(hit,veil67(hit)?'mine contact':'homing mine',m);break;}
      if(j%5===0)await sleep(.07);
    }
  }
}
function lowArms(team) {
  for (const s of G.ships) if (s.team === team && s.low && alive(s) && !s.ground) for (const w of s.weapons) {
    if (w.torp) w.fired = ammo(s)!=='barrage';
    else if ((w.lance || w.nova) && d6() < 4) { w.fired = true; float(s, `${w.nova ? "NOVA" : "LANCES"}: NO SOLUTION (4+)`, "#ff9a7a"); }
  }
}
