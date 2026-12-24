/* Which orbital defences a defender may field when a scenario hands them out (XR Rulebook p.75; Ships of the Xenos p.90, p.116).
   Tau use only their own stations. Tyranids have the Infested Space Station and no platforms. Necrons have nothing in orbit.
   mine and field are the faction's own orbital mine and minefield. */
const human={station:'station504',dock:'dock504',platforms:['wplat','lplat','otorp'],mine:'orbmine',field:'mines',fireShips:true}
const own={
 tau:{...human,station:'city496',dock:'civYard',platforms:['wayRail','wayIon','wayBay']},
 tyranids:{station:'nest494',dock:'',platforms:[],mine:'phage',field:'spores',fireShips:false},
 necrons:{station:'',dock:'',platforms:[],mine:'seed',field:'seeds',fireShips:false}}
export const orbitals=fac=>own[fac]||human
/* Tau civilian orbitals: a 20-point core (4 hits, 1 shield, 5+, 2 turrets) plus modules. A waystation is a core and one
   defence module, with tracking systems. The yard is two launch bays and two manufacturing modules. */
const arcs=['front','left','right','rear'],bay=n=>({name:'Launch bay',bays:n,mount:'bay48',arc:'front',loaded:true,decks45:{bay48:n}})
const core=(title,extra)=>({title,fixed:true,defence:true,hp:4,speed:0,pivot:0,turn:0,shields:1,armorFront:5,armor:5,turrets:3,track:10,...extra})
export const tauOrbitals={
 wayRail:core('Tau Waystation · railguns',{weapons:[{name:'Railguns',fp:3,range:45,mount:'battery48',arcs}]}),
 wayIon:core('Tau Waystation · ion cannon',{weapons:[{name:'Ion cannon',lance:1,range:30,mount:'lance48',arcs}]}),
 wayBay:core('Tau Waystation · launch bay',{weapons:[bay(1)]}),
 civYard:core('Tau Civilian Orbital · yard',{shields:3,turrets:4,track:15,weapons:[bay(2)]})}
export const tauOrbitalPoints={wayRail:35,wayIon:35,wayBay:30,civYard:60}
/* Station criticals: a result for a system the station lacks moves on to the next one. */
export function stationResult(s,v){
 const has=m=>s.weapons.some(w=>w.mount===m)
 let r=v
 if(r<=3&&!has('lance48'))r=4
 if(r===4&&!has('battery48'))r=5
 return r===5&&!has('bay48')?6:r
}
