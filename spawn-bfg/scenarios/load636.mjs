import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
// Isolated command line rehearsal only. No runtime change, no recording or tuning.
export async function load636(table=[180,120]){
 if(!table.every(v=>Number.isFinite(v)&&v>0))throw Error("board")
 const dir=mkdtempSync('/tmp/draft636-'),root=pathToFileURL(process.cwd()+'/').href
 Object.assign(globalThis,{canvas:{width:1280,height:720},on(){},spawn:t=>t,having:()=>[],destroy(){},opened:()=>false,scenery(){},capture(){},project(){},me:{name:'review'}})
 let src=readFileSync('game.js','utf8').replace('=>typeof id===','=>id.units?id:typeof id===').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`)
 const patch=(a,b)=>{if(!src.includes(a))throw Error(a);src=src.replace(a,b)}
 patch('const HW = 9, HD = 6;',`const HW = ${table[0]/20}, HD = ${table[1]/20};`)
 patch('const winName = (team) => {','const winName = (team) => { if(globalThis.bfgBench)return "SEAT"+team;')
 patch('if (p.off && !s.dead && alive(s)) {', `if (p.off && !s.dead && alive(s)) {
 const dx=HW-Math.abs(p.x),dz=HD-Math.abs(p.z);s.exit676=dx<dz?(p.x<0?'left':'right'):(p.z<0?'top':'bottom');`)
 patch('function newGame() {','function newGame() { clock=0;')
 patch('lists: globalThis.bfgLists?.[LISTKEY()] ?', 'lists: globalThis.bfgBench?.lists ? globalThis.bfgBench.lists : globalThis.bfgLists?.[LISTKEY()] ?')
 patch('return { spots, ok, yaw: Z.yaw, div: Z.div };',`if(globalThis.bfgBench.review635 && spots.some(v=>!globalThis.bfgBench.inside(u.team,10*(v.x+HW),10*(v.z+HD))))ok=false;
 return { spots, ok, yaw: Z.yaw, div: Z.div };`)
 patch('  placeUnit(u, best);',`  if(globalThis.bfgBench.review635 && globalThis.bfgBench.restricted && !best.ok){
 for(const q of zonesOf(team,u))for(let x=q.x0;x<=q.x1;x+=.05)for(let z=q.z0;z<=q.z1;z+=.05){const fit=layout(u,[x,z]);if(fit.ok){globalThis.bfgBench.placed?.(u.team,fit.spots.map(v=>({x:10*(v.x+HW),y:10*(v.z+HD)})));placeUnit(u,fit);return}}
 throw Error('no legal deployment in supplied region');}
 globalThis.bfgBench.placed?.(u.team,best.spots.map(v=>({x:10*(v.x+HW),y:10*(v.z+HD)})));placeUnit(u, best);`)
 patch('const inZone = (q, x, z, pad = 0) =>','const inZone = (q, x, z, pad = 0) => (q.team==null || globalThis.bfgBench.inside(q.team,10*(x+HW),10*(z+HD))) &&')
 patch('function zonesOf(team, u, std) {','function zonesOf(team, u, std) {if(globalThis.bfgBench?.review635)return globalThis.bfgBench.zones.filter(z=>z.team===team);')
 patch('const maxTurns = () =>','const maxTurns = () => globalThis.bfgBench?.review635 ? (globalThis.bfgBench.turnLimit||Infinity) :')
 patch('G.first = c > d ? 0 : 1;', 'G.first = globalThis.bfgBench.first;')
 patch('async function turnStart(roll=d6) {','async function turnStart(roll=d6) {globalThis.bfgBench.onTurn?.(G);if(G.turn>200)throw Error("unresolved review after 200 turns");')
 patch('const LIMIT_ = (team = G?.build?.side ?? 0) =>','const LIMIT_ = (team = G?.build?.side ?? 0) => globalThis.bfgBench?.caps?.[team]??(')
 src=src.replace(/(const LIMIT_ = [^;]+);/, '$1);')
 try{writeFileSync(dir+'/a.mjs',src+'\nexport {newGame,scenarioPhase,G,defaultBuild,buildWhy,buildPts,crippled};export function setup(g){G=g}')
 return await import(dir+'/a.mjs')}finally{rmSync(dir,{recursive:true,force:true})}
}
