// Exercise the actual locked phase resolver, including re-simulation for a returning captain.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const src=fs.readFileSync('online.js','utf8').replace(/^import .*?(?:chronicle|honours).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${pathToFileURL(process.cwd()+'/').href}`)
const dir=fs.mkdtempSync('/tmp/reg-')
fs.writeFileSync(dir+'/online.mjs',src+`\nexport {wave98};export function orders(h,B,k,side){turn=k;seat=B.books[side];resolve(h,B);}`)
const a=await import(dir+'/online.mjs');fs.rmSync(dir,{recursive:true});
const h={play(){},bearing(){return 0},arc:()=> 'front',arcs:()=>['front']};
function run(side,low){
 const ships=[0,1].map(team=>({x:team?3:0,z:team?-2:1,yaw:team?Math.PI:0,team,j:0,hp:low&&!team?1:8,max:8,weapons:[{lance:1,arc:'front',range:60}],turrets:0,armor:5,shields:0,points:180,ld:4,speed:10,pivot:10,t:{size:{x:1,y:1,z:1}},cls:'lunar',name:'trial'}));
 const B={ships,side,books:[0,1].map(()=>({online:{count:1,orders:new Uint16Array(80)}})),units:ships.map(s=>[[s]]),terrain:[{x:0,z:.5,a:.2,b:.2}],waves:[],mines:[],shots:[],dice:()=>3,score:[0,0],names:['A','B']};
 a.orders(h,B,0,side);assert.equal(ships[0].hp,low?0:5);assert.equal(ships[0].pending,0);assert.equal(B.log.includes('pending'),false);
 if(low){assert.equal(B.end,side?'Victory':'Defeat');return B.score}
 B.terrain=[];B.dice=()=>4;a.orders(h,B,1,side);assert.deepEqual(ships.map(s=>s.hp),[4,7]);return B.score
}
for(const low of [false,true])assert.deepEqual(run(0,low),run(1,low));console.log('Duel: movement loss, both shots, no repeat damage, early defeat, score agreement OK')
let total=0
for(const type of ['mine','wave'])for(const ld of [5,7,10])for(let d=1;d<=6;d++)for(let e=1;e<=6;e++)for(const r of [5,6]){
 const s={team:0,j:0,x:0,z:0,ld,hp:8,max:8},n={team:1,x:0,z:1,n:2},t={team:1,x:0,z:2,n:2},u=[s],B={waves:[n],mines:[],terrain:[],shots:[],units:[[u]],dice:()=>rolls.shift()},rolls=[d,e,r],checks=new Map();(type==='mine'?B.mines:B.waves).push(t);const old=[n,t];assert(a.wave98(h,B,s,{lance:1,range:30},old,true,checks,t));assert.equal(B.shots[0].t.z,d+e<=ld?2:1);assert.equal(B.waves.length+B.mines.length,r===6?1:2);assert.equal(rolls.length,0);total++
}console.log(total,'wave priority outcomes')
