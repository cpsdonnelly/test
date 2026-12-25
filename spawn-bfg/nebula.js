/* Cerberus Scenario 1: Into the Nebula, BFG Magazine 13 p.28-30. A Blockade Run with four printed subplots. Data and sums only. */
export const nebula={gap:20,swift:25,signal:30,captain:{title:'Captain Lysander',ld:9,pts:0,rerolls:2}}
/* "No Imperial ship can be set up within 20cm of the Venturer unless its Speed is 25cm or greater." */
export const crowds=(ship,d)=>ship.speed<nebula.swift&&d<nebula.gap
/* Extended Duty, XR p.81: 1 loses D3 hits, 2 is worse at Lock On and Reload. */
export function dutyRoll(roll,d3){const v=roll();return {hits:v===1?d3():0,duty:v===2}}
const sum=list=>list.reduce((n,s)=>n+s.pts,0)
export function subplots(ships,atk,crippled){
 const bad=s=>s.dead||crippled(s),mine=ships.filter(s=>s.team===atk&&!s.breaksFree),foes=ships.filter(s=>s.team===1-atk),craft=mine.filter(s=>s.escort)
 const runner=ships.find(s=>s.breaksFree),flag=ships.find(s=>s.vendetta)
 return {
  through:!!runner?.escaped&&!runner.dead,
  spied:!!runner?.raided4,
  duty:sum(foes.filter(bad))>sum(mine.filter(bad)),
  signals:craft.filter(s=>!s.dead).length*2>=craft.length,
  vendetta:!!flag&&bad(flag)
 }
}
/* Magazine 13 p.30, in its own order. Anything else is a tie. */
export function nebulaVerdict(p,atk){
 if(p.through&&!p.spied)return {side:atk,text:'Attacker · '+(p.duty&&p.signals?'heroic':'marginal')+' victory'}
 if(!p.through&&!p.spied)return {side:1-atk,text:'Defender · marginal victory'}
 if(!p.through&&p.vendetta)return {side:1-atk,text:'Defender · heroic victory'}
 return {side:null,text:'Tie'}
}
export function nebulaLine(p){
 const mark=(ok,name)=>(ok?'✓ ':'✕ ')+name
 return [mark(p.through,'Venturer through'),mark(p.duty,'Extended Duty'),mark(p.signals,'Signalling Problems'),mark(p.spied,'Secret Intelligence'),mark(p.vendetta,'Vendetta')].join(' · ')
}
