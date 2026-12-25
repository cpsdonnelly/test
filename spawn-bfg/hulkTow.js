/* Space Hulk Convoy, Planet Killer 1 p.48. Numbers and sums only. */
export const hulkTow={hull:'levi96',hits:20,limit:15,crewLd:6,wake:4,fields:4}
/* Ambush bands 45cm deep along both long edges; the convoy's box 20cm deep on a short edge.
   Its width is not printed: the drawing shows about 65cm, centred. */
export const ambushBands=[{x0:-9,x1:9,z0:-6,z1:-1.5,yaw:Math.PI,div:0},{x0:-9,x1:9,z0:1.5,z1:6,yaw:0,div:0}]
/* Yaw -90 degrees looks right. dir 1 leaves by the right edge, so it starts on the left. */
export const convoyBox=dir=>({x0:dir>0?-9:7,x1:dir>0?-7:9,z0:-3.3,z1:3.3,yaw:-dir*Math.PI/2,div:0})
export const towDirection=roll=>roll<=3?1:-1
/* A field of reach r sits wholly in an ambush band, off the convoy's boxes and other fields [x,z,r]. */
export const fieldFits=(x,z,r,fields)=>Math.abs(z)-r>=1.5&&Math.abs(z)+r<=6&&Math.abs(x)+r<=9&&
 !(Math.abs(x)+r>7&&Math.abs(z)-r<3.3)&&fields.every(([a,b,c])=>Math.hypot(a-x,b-z)>=r+c+.05)
const arms=[
 ['Prow Gunz Battery',w=>w.fpD&&w.arc==='front'],['Prow Torpedoes',w=>w.torp&&w.arc==='front'],
 ['Prow Heavy Gunz Battery',w=>w.fpNear],['Dorsal Lances',w=>w.lance],
 ['Starboard Gunz Battery',w=>w.fpD&&w.arc==='right'],['Starboard Torpedoes',w=>w.torp&&w.arc==='right'],
 ['Port Gunz Battery',w=>w.fpD&&w.arc==='left'],['Port Torpedoes',w=>w.torp&&w.arc==='left'],
 ['Aft Gunz',w=>w.arc==='rear']]
/* The hulk's guns in store, by D10 result. Its bays are on no line of the table, so they never wake; the table's
   Aft Gunz is on no XR profile, so it copies a broadside. */
export function storedArms(weapons){
 const all=[...weapons,{...weapons.find(arms[6][1]),arc:'rear'}]
 return arms.map(([name,is])=>({name,weapon:all.find(is)}))
}
/* roll is the D10, 10 standing for 0. null: that system already works, roll again. */
export const wakes=(store,roll)=>roll===10?{orks:true}:store[roll-1].awake?null:store[roll-1]
export const towedHulk=ships=>ships.find(s=>s.towedHulk)
export const towDamage=s=>hulkTow.hits-Math.max(0,s.hp)
/* 'd' the convoy, 'a' the ambushers, null still open. here(team) says whether a side has ships left. */
export function towWinner(ships,here){
 const s=towedHulk(ships);if(!s)return null
 if(s.dead||towDamage(s)>hulkTow.limit)return 'a'
 if(s.off)return s.escaped?'d':'a'
 return here('a')?null:'d'
}
export function towProgress(ships){
 const s=towedHulk(ships);if(!s)return 0
 if(s.escaped)return -1
 return Math.min(1,towDamage(s)/(hulkTow.limit+1))-.4*(s.x*s.quest+9)/18
}
export const towLine=s=>s?'Hulk '+towDamage(s)+' damage · more than '+hulkTow.limit+' ruins it':''
