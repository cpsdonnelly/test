import {lartFate,lartLine,lartWinner} from './hammer.js'
import {kravertusGrade,kravertusScore,kravertusWinner} from './kravertus.js'
import {choirLine,choirWinner} from './choir.js'
import {baitWinner,lytanLine,standOver,standWinner} from './lytan.js'
import {dataOut} from './cometCover.js'
import {lachlonWinner,runnerOf} from './lachlon.js'
import {marksFallen,markedOut} from './marked.js'
import {inPlay,treasureTally} from './treasure.js'
import {huntWinner} from './wolfHunt.js'
import {resvarBonus,running,safeTraders,traders} from './resvar.js'
import {nebulaLine,nebulaVerdict,subplots} from './nebula.js'
import {evacuationTally,executionResult} from './executionHour.js'
import {siegeWinner} from './fularis.js'
import {cargoTally} from './counterStrike.js'
import {lootReport} from './hulkLoot.js'
import {bootyReport} from './booty.js'
import {abhorReport} from './abhorrence.js'
import {gateReport} from './shatteredGate.js'
import {portReport,portWinner} from './mobeel.js'
import {asleep,heapFate,heapReport} from './rockLairs.js'
import {fieldLine,fieldVerdict,haven,searched} from './haven.js'
import {towLine,towWinner,towedHulk} from './hulkTow.js'
import {convoyLeft,norduunResult} from './norduun.js'
import {mawLine,mawSide,mawTally} from './mawBlockade.js'
import {arcianrFinal,arcianrLine,arcianrWinner,objectives,settled} from './arcianr.js'
import {postFallen} from './wayStation.js'
import {passed,holding921,tally,draftWin} from './draftTally.js'

import {perimeterScore,perimeterReport} from './perimeter.js'

import {edgeSlack,crossingSlack,deliveryGoals,sheetLimits as limits} from './rules.js'

/* A stop condition is separate from the verdict: a draw is null, ordinary VP is undefined.
   Only data goes on the catalogue record. The sole position state lives on the battle. */
export const goals={
 31:{result:'drill',report:'drill'},
 35:{result:'objectives',report:'eggs'},37:{result:'objectives',report:'orbit'},38:{result:'objectives',report:'contacts'},49:{result:'objectives',report:'harvest'},
 26:{stop:'counter',win:'vp',report:'booty'},
 74:{stop:'patrol',report:'patrol'},114:{stop:'heap',win:'heap',report:'heap'},
 75:{stop:'port',result:'port',report:'port'},
 177:{stop:'fields',result:'fields',report:'fields'},181:{stop:'haven',result:'haven',report:'haven'},
 6:{stop:'webGate',win:'vp',report:'webGate'},
 107:{stop:'abhor',win:'vp',report:'abhor'},
 32:{stop:'counter',win:'vp',report:'salvage'},
 33:{stop:'counter',result:'perimeter',report:'perimeter'},
 205:{win:'artefact',report:'artefact'},
 44:{win:'artefact',report:'artefact'},
 3:{stop:'infiltrate'},7:{stop:'treasure',win:'treasure',report:'treasure'},5:{def:2},9:{stop:'raid',win:'vp',report:'raid'},
 11:{stop:'reserve'},40:{entryExit:edgeSlack,stop:'fog'},41:{entryExit:crossingSlack,def:1,stop:'defenders'},
 48:{def:1},56:{stop:'relic',win:'relic',report:'relic'},59:{win:'mouse'},
 63:{stop:'scout',win:'scout',report:'scout'},64:{report:'generators'},67:{stop:'metis',win:'metis'},
 77:{atk:3,stop:'pursuit',win:'pursuit',report:'pursuit'},
 79:{stop:'colony',win:'colony',report:'colony',tauDefeat:true},80:{stop:'hostages',report:'hostages'},
 85:{def:3,warships:true,stop:'air'},86:{win:'hold',survival:true},93:{win:'depots',report:'depots'},
 102:{stop:'runner',win:'escape',marker:'runner882',riftFatal:true},105:{def:-1},113:{stop:'hunt',win:'hunt'},
 115:{stop:'hive',win:'hive',report:'hive'},116:{win:'landing'},118:{stop:'attackers'},
 120:{stop:'defenders'},122:{result:'breaches'},123:{stop:'attackers'},124:{stop:'dock'},
 136:{packet:true,stop:'transfer',result:'transfer',report:'transfer'},
 137:{stop:'reinforce',win:'intact',report:'tyranids'},139:{stop:'battle',win:'intact',report:'orkHunt'},
 140:{stop:'prizes',result:'prizes',report:'prizes'},141:{stop:'belt',result:'belt',pilot:'Garit'},
 142:{stop:'battle',noLoss:true,win:'intact',report:'protectors'},
 143:{stop:'battle',commanders:true,win:'heroes',report:'heroes'},
 108:{stop:'hammer',result:'hammer',report:'hammer'},
 78:{stop:'kravertus',result:'kravertus',report:'kravertus'},
 60:{stop:'choir',win:'choir',report:'choir'},
 54:{stop:'fleets',win:'lytanBait',report:'lytan'},149:{stop:'lytanStand',win:'lytanStand',report:'lytan'},
 144:{stop:'rescue',win:'rescue',report:'Captains rescued',spare:3},
 145:{stop:'noLoss',win:'intact',minimum:limits.wing,report:'necrons'},
 146:{stop:'belt',result:'belt',pilot:'Ly’tan'},147:{stop:'rescue',win:'rescue',report:'Mines deployed'},
 148:{atk:1,stop:'wing',win:'wing',report:'wing'},150:{stop:'mantis',win:'mantis',report:'mantis'},
 151:{stop:'battle',noLoss:true,win:'intact'},152:{atk:3,escorts:true,stop:'castellans',win:'escape',marker:'escort',report:'castellans'},
 153:{stop:'medicine',win:'medicine',report:'medicine'},154:{win:'survival',survival:true},
 155:{stop:'boarded',win:'boarded'},156:{stop:'battle',win:'thebes',report:'thebes'},159:{win:'landedValue'},163:{win:'savedValue'},
 168:{atk:1,stop:'arina',win:'survivors',required:'voidDragon4'},170:{stop:'spy',win:'spy'},
 171:{stop:'flagship',win:'escape',marker:'flag871'},172:{stop:'flags',win:'flags'},
 173:{win:'dragon'},174:{stop:'captive',win:'escape',marker:'captive877'},175:{stop:'survivors',win:'survivors'},
 176:{stop:'daemons',win:'daemons',report:'daemons'},183:{win:'landing'},185:{atk:2},
 84:{stop:'battle',win:'fall',report:'fall'},96:{stop:'prize',win:'prize'},157:{stop:'lair',win:'lair',report:'lair'},
 87:{stop:'quest',win:'concubine',report:'concubine'},98:{stop:'haven',win:'haven',report:'haven'},109:{stop:'quest',win:'quest',crippled:'lost',report:'quest'},112:{stop:'quest',win:'quest',crippled:'won',report:'quest'},
 2:{stop:'targets',win:'targets',report:'targets'},55:{stop:'targets',win:'targets',report:'targets'},65:{stop:'battle',win:'rout'},
 158:{stop:'governor',win:'governor',report:'governor'},62:{stop:'holds',win:'holds',report:'holds'},
 161:{stop:'bastion',win:'bastion'},167:{stop:'data',win:'data'},164:{stop:'hulk',win:'hulk'},
 95:{stop:'wolves',win:'wolves'},
 162:{stop:'counter',win:'vp',report:'counter'},94:{stop:'tow',result:'tow',report:'tow'},104:{stop:'norduun',result:'norduun',report:'norduun'},110:{result:'maw',report:'maw'},92:{stop:'fularis',result:'fularis',report:'fularis'},72:{stop:'arcianr',result:'arcianr',report:'arcianr'},71:{stop:'evacuated',win:'evacuated',report:'evacuated'},90:{stop:'resvar',report:'resvar'},
 166:{stop:'wayPost'},131:{result:'nebula',report:'nebula'},133:{result:'holdLine',report:'holdLine'},
 191:{stop:'hidden',win:'lead',report:'lead'},199:{stop:'reserve'}
}
// The map gives the centre of the marked square and the half-width of the board.
export function cornerExit(map,x,z,pts){
 const [cx,cz]=map.escape,h=map.half
 // Only the first boundary crossing counts, even for a long diagonal order.
 for(let i=1;i<(pts?.length??0);i++){
  const [a,b]=pts[i-1],[u,v]=pts[i]
  if(Math.abs(u)<=h&&Math.abs(v)<=h)continue
  const dx=u-a,dz=v-b
  const k=Math.min(dx?(Math.sign(dx)*h-a)/dx:Infinity,dz?(Math.sign(dz)*h-b)/dz:Infinity)
  x=a+k*dx;z=b+k*dz;break
 }
 return x>=2*cx-h-1e-6&&z<=2*cz+h+1e-6&&(x>=h-edgeSlack||z<=-h+edgeSlack)
}
export function pursuitRaid(sheet,atk,source,target){
 if(sheet?.goal?.win!=='pursuit'||source?.team!==1-atk||target.team!==atk||target.pursuitRaid)return false
 return true
}
function pursuitVerdict(a,d,atk){
 const tau=a.some(clear)||d.some(s=>s.dead),marine=a.some(s=>s.dead||s.pursuitRaid)
 return tau===marine?null:tau?atk:1-atk
}
export function directionForShip(rule,s,attacking){
 if(!rule||attacking&&rule.escorts&&!s.escort||!attacking&&rule.warships&&(s.transport||s.air922))return 0
 return (attacking?rule.atk:rule.def)??0
}
export function edgeForSide(n,attacking,x,z,w,h){
 const rule=goals[n],dir=attacking?rule?.atk:rule?.def
 return dir===3||dir===2&&z<=-h+edgeSlack||dir===1&&x>=w-edgeSlack||dir===-1&&x<=-w+edgeSlack
}
const clear=s=>s.escaped&&!s.dead,lostShip=s=>s.dead||s.disengaged&&!s.escaped
export function cargoReport(r,ships,atk,running=0){
 const rule=r.delivery??deliveryGoals[r.n]??{},cargo=ships.filter(s=>s.freight683)
 const saved=cargo.filter(clear).length,lost=cargo.filter(lostShip).length,total=cargo.length,left=total-saved-lost
 const escaped=saved+'/'+total+' escaped · ',remaining=lost+' lost'
 if(r.setup?.commerce){
  const destroyed=cargo.filter(s=>s.dead).length,missed=lost-destroyed
  return {saved,lost,done:!!total&&!left,line:escaped+destroyed+' destroyed'+(missed?' · '+missed+' withdrew':'')}
 }
 if(rule.transports){
  /* Q-ships and escort carriers carry nothing, so they neither score by leaving nor keep the game going. */
  const holds=cargo.filter(s=>!s.noCredit501),out=holds.filter(clear),gone=holds.filter(lostShip).length
  const delivery1046=out.reduce((v,s)=>v+s.pts,0)
  return {saved:out.length,lost:gone,delivery1046,done:!!holds.length&&out.length+gone===holds.length,
   line:out.length+'/'+holds.length+' transports escaped · +'+delivery1046+' VP · '+gone+' lost'}
 }
 if(rule.ledger){
  const delivery1046=cargo.reduce((v,s)=>v+(clear(s)?s.pts:0),0)
  return {saved,lost,delivery1046,line:escaped+'+'+delivery1046+' VP · '+remaining,done:!!total&&!left}
 }
 if(rule.running&&running){
  const aboard=cargo.filter(s=>!s.dead&&!s.off&&!s.disengaged).length
  return {winner:aboard>=rule.need?1-atk:atk,saved:aboard,lost:total-aboard,
   line:aboard+'/'+total+' on table · need '+rule.need+' after turn 10',done:aboard<rule.need}
 }
 if(rule.goods){
  const goods=cargo.find(s=>s.goods705)
  return {saved,lost,winner:goods?.found705?atk:goods?.escaped?1-atk:null,
   done:!!goods&&(goods.found705||goods.escaped||goods.dead||goods.disengaged||!left),
   line:goods?.found705?'Goods recovered · '+goods.name:goods?.escaped?'Goods escaped · '+goods.name:goods?.dead||goods?.disengaged?'Goods lost':'Goods hidden · '+saved+' escaped'}
 }
 let winner,grade=''
 if(rule.need)winner=saved>=rule.need?1-atk:rule.draw!=null&&saved>=rule.draw?null:atk
 if(rule.graded)grade=saved===rule.need-1||saved===rule.need?'marginal':'full'
 if(rule.secret){
  const a=cargo.reduce((v,s)=>v+(lostShip(s)?s.cargo690:0),0),d=cargo.reduce((v,s)=>v+(clear(s)?s.cargo690:0),0)
  winner=a===d?null:a>d?atk:1-atk;grade='Raiders '+a+' · Convoy '+d+' VP'
 }
 if(rule.percent){
  winner=saved*100>=total*rule.percent?1-atk:atk
  grade=saved*100>=total*rule.full||saved*100<total*rule.loss?'full':'marginal'
 }
 const done=!!total&&(!left&&(!!rule.wait||!!rule.need)||!!rule.decided&&(saved>=rule.need||left+saved<rule.need))
 return {saved,lost,winner,line:escaped+remaining+(grade?' · '+grade:''),done}
}

const protectedLoss=(s,rule)=>s.key1388&&s.key1388!==rule.spare&&(s.dead||s.disengaged)
/* False: keep playing. Undefined: fall through. True or a settlement: finish.
   Return the facts to record, never write into the board being evaluated. */
export function sheetStop(r,g,atk,api){
 const {alive,reserves}=api,ships=g.ships,def=1-atk,rule=r.goal
 const attack=s=>s.team===atk,defend=s=>s.team===def
 const present=team=>ships.some(s=>s.team===team&&alive(s))
 switch(rule?.stop){
  case 'quest':{const q=ships.find(s=>s.quest);return !!q&&(q.dead||q.off||!!q.escaped)||!present(1-(q?.team??atk))&&!reserves(1-(q?.team??atk)).length}
  case 'choir':return choirWinner(ships,atk)!==null
  case 'hammer':return !!lartFate(g,r.table[0]/20)
  case 'kravertus':return !ships.some(s=>attack(s)&&alive(s))||!present(def)&&!reserves(def).length
  case 'haven':return lachlonWinner(ships,atk,present(atk)||!!reserves(atk).length)!==undefined
  case 'wolves':return huntWinner(ships,atk,present(atk))!==undefined
  case 'counter':return !present(atk)||!present(1-atk)
  case 'port':return portWinner(ships,atk,alive,r.table[1]/20)!==undefined
  case 'patrol':return !present(atk)||!present(def)&&!asleep(g.lairs).length
  case 'heap':return heapFate(ships)!=='intact'||!present(atk)
  case 'fields':return searched(g.fields)===haven.fields||!present(atk)||!present(1-atk)
  case 'haven':return !ships.some(s=>s.havenBase&&alive(s))||!present(atk)
  case 'webGate':return [0,1].some(t=>!ships.some(s=>s.team===t&&!s.webGate&&alive(s))&&!reserves(t).length)
  case 'abhor':return ['towed','lost','fallen'].includes(g.abhor?.end)||[0,1].some(t=>!present(t)&&!reserves(t).length)
  case 'tow':return !!towWinner(ships,t=>present(t==='a'?atk:1-atk))
  case 'norduun':return !convoyLeft(ships,alive)||!present(atk)||!present(1-atk)
  case 'fularis':return siegeWinner(g,atk,{crippled:api.crippled,present:t=>present(t)||t!==atk&&!!reserves(t).length})!==undefined
  case 'arcianr':return settled(objectives(ships,atk,g.ap||0))
  case 'evacuated':return !evacuationTally(ships).left
  case 'resvar':return !running(ships).length||!present(atk)
  case 'wayPost':return postFallen(ships,present(atk))
  case 'targets':return marksFallen(ships)||!present(atk)
  case 'prize':return ships.some(s=>s.captured&&clear(s))||[0,1].some(t=>!present(t))
  case 'data':{const hub=g.relayPost;return dataOut(ships,atk)||!present(atk)||!!hub&&!alive(hub)&&hub.boardedBy!==atk}
  case 'bastion':return !present(atk)||ships.some(s=>s.bastion&&s.dead)
  case 'treasure':return [0,1].some(t=>!inPlay(ships,t))
  case 'hulk':{const q=ships.find(s=>s.doomHulk);return !!q&&(q.dead||q.low||q.off||!!q.disengaged||!present(def))}
  case 'lair':return !present(atk)||!!g.lair?.done&&!present(def)
  case 'governor':return ships.some(s=>s.slewGovernor)||!present(atk)&&!reserves(atk).length
  case 'holds':return !present(atk)||!ships.some(s=>s.freight683&&alive(s))
  case 'commerce':return !present(atk)||!ships.some(s=>s.freight683&&alive(s))
  case 'pursuit':return ships.some(s=>s.dead||s.leftHunt||s.escaped)
  case 'mantis':return ships.some(s=>attack(s)&&(s.dead||s.disengaged))||!ships.some(s=>s.cls==='city496'&&alive(s))
  case 'fleets':return [0,1].some(t=>!present(t)&&!reserves(t).length)
  case 'lytanStand':return standOver(ships)||!present(def)
  case 'rescue':if(ships.some(s=>s.win1388||protectedLoss(s,rule)))return true;break
  case 'relic':return ships.some(s=>isReliquary(s)&&s.dead)||[0,1].some(t=>!ships.some(s=>s.team===t&&!s.fixed&&alive(s)))
  case 'raid':return !!api.raidOver()
  case 'dock':if(g.dock1051&&api.dockWinner()!==undefined)return true;break
  case 'attackers':return !present(atk)
  case 'defenders':return !present(def)
  case 'hive':return ships.some(s=>s.attempt971||s.hive971&&!alive(s))||!ships.some(s=>s.sol971&&alive(s))
  case 'infiltrate':return !ships.some(s=>s.infiltrate1071&&alive(s))
  case 'scout':{
   const q=ships.find(s=>s.taska967);return !!(q&&(q.seen967||q.dead||q.off||q.escaped))
  }
  case 'hunt':return ships.some(s=>s.won959)||!present(atk)||!present(def)&&!ships.some(s=>s.prize959&&alive(s))
  case 'air':if(!ships.some(s=>defend(s)&&!s.air922&&alive(s)))return true;break
  case 'metis':if(g.metis908&&(g.metis908.captured908||!alive(g.metis908)||!ships.some(s=>s.crowe908&&alive(s))))return true;break
  case 'colony':if(g.nua895){
   if(g.safe895||!g.city895||!alive(g.nua895)||g.mantis895.dead||g.mantis895.disengaged){
    return {rescued:g.safe895&&g.city895>0&&!g.mantis895.dead&&!g.nua895.dead}
   }
   return false
  }break
  case 'runner':if(g.soul882)return !!(g.soul882.dead||g.soul882.escaped||g.soul882.off||g.soul882.out1093);break /* a rift can lose her in the warp: off the table, neither destroyed nor through the gate */
  case 'captive':if(g.trader877)return !alive(g.holder877||g.trader877)||!present(atk);break
  case 'daemons':{
   const gone=ships.some(s=>s.daemon66&&!s.dead&&s.disengaged&&!s.haunting66)
   const stranded=ships.some(s=>s.daemon66&&!s.dead&&s.off&&!s.spectral66)&&
    !ships.some(s=>!s.dead&&(s.spectral66||alive(s)&&!s.escort&&!s.low&&!s.fixed))
   return gone||stranded||!present(atk)||ships.filter(defend).every(s=>s.dead)
  }
  case 'survivors':{
   const a=ships.filter(attack);return a.some(s=>!s.dead&&s.off&&!s.escaped&&!s.back874)||a.every(s=>s.dead||s.escaped)
  }
  case 'flags':return ships.some(s=>s.flag873&&!alive(s))
  case 'flagship':if(g.arina871)return !present(def)||!reserves(atk).length&&!present(atk);break
  case 'spy':if(g.arina868)return !alive(g.arina868)||!g.arina868.spy868&&!alive(g.station868);break
  case 'reinforce':return !present(def)||!reserves(atk).some(u=>u.ships.some(s=>!s.dead&&!s.disengaged))&&!present(atk)
  case 'arina':return ships.some(s=>attack(s)&&s.cls===rule.required&&s.dead)||!present(atk)
  case 'reserve':if([0,1].every(t=>api.hasReserves(t)||present(t)))return false;break
  case 'hidden':if(g.hidden733?.some(c=>c.ss.length)&&ships.some(s=>s.team!==g.hidden733[0].team&&alive(s)))return false;break
  case 'transfer':return !!api.transfer().done
  case 'medicine':return ships.some(s=>attack(s)&&(s.dead||s.med724&&s.disengaged))||!present(atk)||!present(def)
  case 'wing':{
   const wing=ships.filter(s=>!s.team)
   return wing.some(s=>s.dead||s.disengaged&&!s.escaped)||wing.every(s=>s.escaped)
  }
  case 'boarded':return ships.some(s=>defend(s)&&s.boardedBy===atk)||!present(atk)||!present(def)
  case 'battle':return !!((rule.noLoss||rule.commanders)&&ships.some(s=>attack(s)&&(!rule.commanders||!s.escort)&&s.dead))||
    !present(atk)||!present(def)
  case 'castellans':return ships.some(s=>attack(s)&&clear(s))||!present(atk)
  case 'noLoss':if(ships.some(s=>attack(s)&&s.dead))return true;break
  case 'prizes':{const p=api.prizes();return !!(p.win||p.lost)}
  case 'belt':return !ships.some(s=>s.jinxSave&&alive(s)&&!s.disengaged)||!!g.safe709
  case 'hostages':
   if(g.host703&&!ships.some(s=>s.freight683&&s.escaped||defend(s)&&!s.freight683&&alive(s))&&present(atk)){
    return {captured:ships.filter(s=>s.freight683&&alive(s)).length}
   }
   break
  case 'fog':return !(ships.some(s=>defend(s)&&(alive(s)||s.unit.late687))&&(g.fog685?.length||present(atk)))
 }
 if(r.cargo){
  if(cargoReport(r,ships,atk,g.run698).done)return true
  if(g.run698||r.delivery?.wait)return false
 }
}

export function sheetResult(r,g,atk,diff,freight,api){
 if(r.code==='50116'&&g.ringHub)return g.ringHub.dead?atk:1-atk
 switch(r.goal?.result){
  case 'drill':return passed(g)?0:1
  case 'port':return portWinner(g.ships,atk,api.alive,r.table[1]/20)??null
  case 'hammer':return lartWinner(lartFate(g,r.table[0]/20),atk)
  case 'kravertus':return kravertusWinner(kravertusScore(g.ships,atk,r.table[0]/20,api.crippled??(s=>s.hp<=s.maxHp/2)).points,atk)
  case 'fields':{const up=t=>g.ships.some(s=>s.team===t&&api.alive(s));return fieldVerdict(g.fields,up(atk),up(1-atk))==='hunters'?atk:1-atk}
  case 'haven':return g.ships.some(s=>s.havenBase&&api.alive(s))?1-atk:atk
  case 'objectives':return draftWin(g,atk)
  case 'tow':return towWinner(g.ships,t=>g.ships.some(s=>s.team===(t==='a'?atk:1-atk)&&api.alive(s)))==='a'?atk:1-atk
  case 'norduun':return norduunResult(g.ships,api.vp[atk]).side==='a'?atk:1-atk
  case 'maw':return mawSide(mawTally(g.ships,g.mawMines),atk)
  case 'fularis':return siegeWinner(g,atk,{crippled:api.crippled,present:t=>g.ships.some(s=>s.team===t&&api.alive(s))})??1-atk
  case 'arcianr':return arcianrWinner(arcianrFinal(g.ships,atk,g.ap||0),atk)
  case 'nebula':return nebulaVerdict(subplots(g.ships,atk,api.crippled??(s=>s.hp<=s.maxHp/2)),atk).side
  case 'holdLine':return (atk?diff:-diff)>=2000?1-atk:atk
  case 'perimeter':return perimeterScore(g,atk,api.crippled??(s=>s.hp<=s.maxHp/2)).winner
  case 'breaches':return g.past1048<limits.breachesDraw?atk:g.past1048>=limits.breachesWin?1-atk:null
  case 'transfer':return api.transfer().win?atk:1-atk
  case 'prizes':return api.prizes().win?atk:1-atk
  case 'belt':return g.safe709?1-atk:atk
 }
 if(freight&&freight.winner!==undefined)return freight.winner
 return sheetOutcome(r,g.ships,atk,g.turn,diff,api.alive)
}
/* Capacity left in a convoy. A crippled hull keeps half, rounded down; one that ran while sound is not safe. */
export function convoyHolds(ships){
 let kept=0,total=0
 for(const s of ships)if(s.freight683){
  total+=s.holds
  const hurt=!s.escort&&s.hp<=s.maxHp/2
  if(!s.dead&&!s.hulk)kept+=hurt?Math.floor(s.holds/2):s.off||s.disengaged?0:s.holds
 }
 return {kept,total,share:total?kept/total:0}
}
/* A lone ship that must cross. It wins by leaving over the marked edge, or by outlasting its hunters. */
/* With every hunter gone nothing is left to stop her reaching the edge. */
const concubineFree=(q,hunted)=>clear(q)||!hunted&&!q.dead&&!q.disengaged&&!q.off
const questGrade=(q,rule)=>{
 const hurt=q.hp<=q.maxHp/2,safe=clear(q)||!q.dead&&!q.disengaged&&!q.off
 return safe?hurt?{won:rule.crippled==='won',marginal:true}:{won:true}:{won:false}
}
export function questReport(ships,rule){
 const q=ships.find(s=>s.quest);if(!q)return ''
 const g=questGrade(q,rule),foes=ships.filter(s=>s.team!==q.team),lost=foes.filter(s=>s.dead).reduce((n,s)=>n+s.pts,0)
 /* Warp Storm p.59: a hunter who lost over half the force only wins marginally. */
 const costly=!g.won&&!g.marginal&&rule.crippled==='won'&&lost*2>foes.reduce((n,s)=>n+s.pts,0)
 const fate=q.dead?'destroyed':q.escaped?g.marginal?'escaped crippled':'escaped':q.disengaged||q.off?'left by the wrong edge':g.marginal?'survives crippled':'holds the table'
 return q.name+' '+fate+' · '+(g.marginal||costly?'marginal':'decisive')+' victory'
}
/* Medusa V: landings and kills against hulls still fit to fight. Orbital defences are not vessels. */
export function fallTally(ships,atk){
 const hurt=s=>s.dead||s.hp<=s.maxHp/2,own=ships.filter(s=>s.team===atk),navy=ships.filter(s=>s.team!==atk&&!s.fixed)
 return [own.reduce((n,s)=>n+(s.fallPts||0),0)+navy.filter(hurt).length,
  navy.filter(s=>!s.dead&&!s.disengaged&&s.hp>=s.maxHp/2).length+own.filter(hurt).length]
}
export function sheetOutcome(r,ships,atk,turn,diff,alive){
 const rule=r.goal??goals[r.n]
 if(!rule?.win)return undefined
 const a=ships.filter(s=>s.team===atk),d=ships.filter(s=>s.team!==atk),def=1-atk
 const live=s=>alive(s)&&!s.off,dead=s=>s.dead,win=ok=>ok?atk:def
 switch(rule.win){
  case 'evacuated':{const v=executionResult(evacuationTally(ships).out,ships.some(s=>s.worldKiller&&s.spent129),ships.some(s=>s.worldKiller&&s.dead));return v.side?v.side>0?def:atk:null}
  case 'artefact':return holding921({ships})?.team??null
  case 'pursuit':return pursuitVerdict(a,d,atk)
  case 'mantis':return win(a.some(s=>s.depart1396&&!s.dead)&&d.some(s=>s.cls==='city496'&&live(s)))
  case 'rescue':return win(a.some(s=>s.win1388)&&!a.some(s=>protectedLoss(s,rule)))
  case 'relic':return d.some(s=>isReliquary(s)&&s.dead)?a.some(s=>!s.escort&&live(s))?atk:null:def
  case 'depots':return win(d.filter(s=>s.depot1384&&s.dead).length>=limits.depots)
  case 'concubine':{const q=ships.find(s=>s.quest);return q?.dead?def:q&&concubineFree(q,d.some(live))?atk:null}
  case 'quest':{
   const q=ships.find(s=>s.quest);if(!q)return undefined
   return questGrade(q,rule).won?q.team:1-q.team
  }
  case 'choir':return choirWinner(ships,atk)
  case 'haven':return lachlonWinner(ships,atk,a.some(live))
  case 'targets':return win(marksFallen(ships))
  case 'wolves':return huntWinner(ships,atk,a.some(live))??null
  case 'rout':return a.some(live)!==d.some(live)?win(a.some(live)):diff===0?null:diff>0?0:1
  case 'fall':{const [x,y]=fallTally(ships,atk);return x===y?null:win(x>y)}
  case 'prize':return a.some(s=>s.captured&&clear(s))?atk:undefined
  case 'governor':return win(a.some(s=>s.slewGovernor))
  case 'holds':return win(convoyHolds(ships).share<.6)
  case 'data':return win(dataOut(ships,atk))
  case 'treasure':{const [x,y]=treasureTally(ships,atk);return x===y?null:win(x>y)}
  case 'lytanBait':return baitWinner([...a,...d],atk)
  case 'lytanStand':return standWinner([...a,...d],atk)
  case 'bastion':return win(d.some(s=>s.bastion&&s.dead))
  case 'hulk':return win(a.some(s=>s.doomHulk&&!s.dead&&(s.low||live(s)&&!d.some(live))))
  case 'heap':return win(heapFate(a.concat(d))==='destroyed')
  case 'lair':return win(d.every(s=>s.dead||s.disengaged))
  case 'vp':return diff===0?null:diff>0?0:1
  case 'scout':return a.some(s=>s.taska967&&s.escaped&&!s.seen967&&!s.dead)||d.length&&d.every(dead)?atk:
    a.some(s=>s.ecf967)&&a.filter(s=>s.ecf967).every(dead)?def:null
  case 'landing':return a.some(s=>s.landed1044)?atk:a.some(live)?null:def
  case 'landedValue':{
   const score=d.reduce((v,s)=>v+(s.landed1044?s.pts:0),0)
   return score<limits.landedDraw?atk:score<limits.landedWin?null:def
  }
  case 'savedValue':return d.reduce((v,s)=>v+(clear(s)?s.pts:0),0)>=limits.safe?def:atk
  case 'hive':return d.some(s=>s.breach971||s.kill971)?atk:a.length&&a.every(s=>s.dead||s.out1093)?def:null
  case 'hunt':return a.some(s=>s.won959)?atk:a.length&&a.every(dead)&&turn<=limits.hunt?def:null
  case 'metis':return d.some(s=>s.captured908)?atk:d.some(dead)?null:def
  case 'colony':return a.some(s=>s.rescue895)?atk:a.every(s=>s.dead||s.disengaged)&&d.some(live)?def:null
  case 'escape':return win(a.some(s=>s[rule.marker]&&clear(s)))
  case 'dragon':return a.some(s=>s.cls==='voidDragon4'&&s.dead)?def:undefined
  case 'flags':{
   const x=a.find(s=>s.flag873),y=d.find(s=>s.flag873)
   return x?.dead&&y?.dead?null:y?.dead?atk:x&&!live(x)?def:null
  }
  case 'daemons':return win(d.length===limits.daemonships&&d.every(dead))
  case 'survivors':{
   const lead=rule.required&&a.find(s=>s.cls===rule.required)
   return win((rule.required?!!lead&&clear(lead):a.some(clear))&&a.every(s=>s.dead||clear(s)))
  }
  case 'spy':return win(a.some(s=>s.spy868&&!s.dead&&(s.escaped||s.disengaged)))
  case 'boarded':return d.some(s=>s.boardedBy===atk)?atk:!a.some(live)&&d.some(live)?def:null
  case 'thebes':return d.every(dead)?atk:!a.some(live)&&d.some(live)?def:null
  case 'lead':return Math.abs(diff)<=r.a*limits.lead?null:diff>0?0:1
  case 'hold':return a.every(dead)?def:turn>=limits.turn&&a.some(live)?atk:null
  case 'survival':return a.some(live)===d.some(live)?null:win(a.some(live))
  case 'mouse':{
   const won=d.find(s=>s.mouse904!=null)?.mouse904
   return won===true?def:won===false?(d.some(live)?null:atk):!d.some(live)?atk:null
  }
  case 'heroes':return win(a.filter(s=>!s.escort&&!dead(s)).length===limits.heroes&&d.length===limits.heroes&&d.every(dead))
  case 'medicine':return win(!a.some(dead)&&a.some(s=>s.med724&&s.disengaged))
  case 'wing':return win(a.length>=limits.wing&&a.every(clear))
  case 'intact':return a.some(dead)?def:d.every(dead)&&(!rule.minimum||a.length>=rule.minimum)?atk:rule.minimum?def:null
 }
}

/* Preserve the sheet's own result wording, including its test/draft and award notices. */
export function sheetSummary(r,g,atk,w,mine,theirs,freight,api){
 const {alive}=api,ships=g.ships,def=1-atk,rule=r.goal
 if(rule?.report==='drill')return 'Drill · '+(g.drillKills||0)+' shattered · '+(g.ships[0]?.hp||0)+' hull · no awards'
 if(rule?.result==='objectives')return 'Draft · '+rule.report+' '+tally(g,atk).join(' : ')+(rule.report==='contacts'?'':' · total '+mine+' : '+theirs+' VP')+' · no awards'
 const a=ships.filter(s=>s.team===atk),d=ships.filter(s=>s.team===def)
 const destroyed=d.filter(s=>s.dead).length,points=mine+' : '+theirs+' VP · ',none=' · no awards'
 switch(rule?.report){
  case 'holdLine':return 'Defender '+(atk?mine:theirs)+' of 2,000 VP'+none
  case 'nebula':{const p=subplots(ships,atk,api.crippled);return nebulaVerdict(p,atk).text+' · '+nebulaLine(p)+none}
  case 'resvar':{const all=traders(ships),v=resvarBonus(ships,atk,api.crippled)
   return points+safeTraders(ships).length+'/'+all.length+' Demiurg safe'+(v?' · '+v.text+' · +'+v.renown+' renown':'')+none}
  case 'counter':return cargoTally(ships,atk)+none
  case 'booty':return bootyReport(ships,atk)+none
  case 'port':return portReport(ships,atk)+none
  case 'hammer':return lartLine(lartFate(g,r.table[0]/20))+none
  case 'kravertus':{const v=kravertusScore(ships,atk,r.table[0]/20,api.crippled??(s=>s.hp<=s.maxHp/2));return kravertusGrade(v.points)+' · '+v.points+' points'+v.rows.map(q=>'\n'+(q[0]>0?'+':'')+q[0]+' '+q[1]).join('')+none}
  case 'heap':return heapReport(ships)+none
  case 'patrol':return 'Escaped ships count for neither side'+none
  case 'fields':return fieldLine(g.fields)+(searched(g.fields)===haven.fields?' · the Haven is found':'')+none
  case 'haven':{const s=ships.find(q=>q.havenBase);return (s?.dead?'The Haven is destroyed':s&&alive(s)?'The Haven stands · '+s.hp+'/'+s.maxHp:'The Haven disengaged')+none}
  case 'webGate':return points+gateReport(g.webGate,ships,alive,api.name??(t=>'Side '+(t+1)))+none
  case 'abhor':return points+abhorReport(g.abhor)+none
  case 'salvage':return lootReport(ships,g.perimeter33,atk)+none
  case 'tow':return towLine(towedHulk(ships))+none
  case 'norduun':{const p=atk?theirs:mine;return norduunResult(ships,p).text+' · Imperial '+p+' of 230 VP'+none}
  case 'maw':return mawLine(mawTally(ships,g.mawMines))+none
  case 'fularis':return (g.fularisDead?'The planet is dead':'The planet stands')+none
  case 'arcianr':{const o=arcianrFinal(ships,atk,g.ap||0);return arcianrLine(o)+none}
  case 'evacuated':{const out=evacuationTally(ships).out,k=a.find(s=>s.worldKiller),v=executionResult(out,!!k?.spent129,!!k?.dead)
   return v.text+' · '+out+'/15 transports escaped · Belatis '+(k?.spent129?'destroyed':'stands')+(k?.dead?' · Planet Killer destroyed':'')+none}
  case 'perimeter':return perimeterReport(g,atk,api.crippled)
  case 'artefact':return (holding921(g)?'Artefact · '+holding921(g).name:'Unclaimed artefact · draw')+none
  case 'pursuit':{
   const m=a[0],n=d[0]
   return [m.dead?'Mantis destroyed':m.escaped?'Mantis escaped':m.leftHunt?'Missed escape zone':'',n.dead?'Daedalus destroyed':n.leftHunt?'Daedalus withdrew':'',m.pursuitRaid?'Daedalus · '+m.pursuitRaid:'',w===null?'Draw':'','Trial'].filter(Boolean).join(' · ')
  }
  case 'mantis':return (w===atk?'Mantis escaped · dockyard intact':!ships.some(s=>s.cls==='city496'&&alive(s))?
    'Dockyard lost':'Mantis failed to complete extraction')
  case 'choir':return choirLine(ships)+none
  case 'lytan':return lytanLine(ships,atk)+none
  case 'Mines deployed':case 'Captains rescued':return (ships.some(s=>s.win1388)?rule.report:'Objective not completed')
  case 'relic':return (ships.some(s=>isReliquary(s)&&s.dead)?'Reliquary destroyed':'Reliquary held')+
    ' · Tau capitals left: '+a.filter(s=>!s.escort&&alive(s)).length
  case 'depots':return ships.filter(s=>s.depot1384&&s.dead).length+'/'+limits.depots+' depots destroyed · '+
    (a.some(s=>s.hulk&&!s.off&&!s.gone)?'Tau uncovered':'No surviving Tau hulks')
  case 'governor':return (a.some(s=>s.slewGovernor)?'The Governor is dead':'The Governor lives')+none
  case 'holds':{const h=convoyHolds(ships);return h.kept+'/'+h.total+' holds survive · '+Math.floor(h.share*100)+'%'+none}
  case 'fall':{const [x,y]=fallTally(ships,atk);return 'Invaders '+x+' · Medusa V '+y+' points'+none}
  case 'treasure':return 'Transports · raiders '+treasureTally(ships,atk).join(' : ')+' defenders'+none
  case 'lair':return (d.some(s=>s.dead)?'Gork’s Pay destroyed':d.some(s=>s.disengaged)?'Gork’s Pay withdrew':'Leigh’s fleet driven off')+none
  case 'concubine':{const q=ships.find(s=>s.quest),out=concubineFree(q,d.some(alive));return q.name+(q.dead?' destroyed':out?' escaped':' neither escaped nor destroyed')+(q.dead||out?' · '+(!!q.stormed===!!q.dead?'major':'minor')+' victory':'')+none}
  case 'haven':{const q=runnerOf(ships);return points+q.name+(q.dead?' destroyed':q.savedAt!=null?' safe in dock':q.off?' left the table':' still at large')+none}
  case 'targets':{const m=ships.filter(s=>s.marked);return 'Targets out of the battle '+m.filter(markedOut).length+'/'+m.length+none}
  case 'quest':return questReport(ships,rule)+none
  case 'raid':return api.raid(mine,theirs)
  case 'generators':return points+g.gen1150+'/3 generators'+none
  case 'hive':return api.verdict()+none
  case 'scout':return (ships.some(s=>s.seen967)?'Tas’ka detected':ships.some(s=>s.taska967&&s.escaped)?'Tas’ka escaped':'Tas’ka lost')+
    ' · ECF '+(d.every(s=>s.dead)?'won':'unfinished')+' · Orks '+(ships.every(s=>!s.ecf967||s.dead)?'won':'unfinished')
  case 'tyranids':return 'Protectors lost '+a.filter(s=>s.dead).length+'/3 · Tyranids destroyed '+destroyed+'/9'+none
  case 'daemons':return 'Daemonships destroyed '+destroyed+'/'+limits.daemonships+none
  case 'colony':return 'Colony '+g.city895+'/4 · '+(g.safe895?'Nua’ta stood down':!g.city895?'Colony destroyed':
    w===def?'Corsairs hold the field':'Rescue failed')+none
  case 'thebes':return 'Test · Orks destroyed '+destroyed+'/'+d.length+' · Thebes '+
    (ships.some(s=>s.thebes816&&!s.dead)?'survived':'lost')
 }
 const special=api.special()
 if(special!==undefined)return special
 const prefix='Test · '+(w===undefined||rule?.report==='lead'?points:'')
 let text
 switch(rule?.report){
  case 'artefact':return (holding921(g)?'Artefact · '+holding921(g).name:'Unclaimed artefact · draw')+none
  case 'lead':{
   const gap=Math.abs(mine-theirs),threshold=r.a/10
   text='Lead '+gap+' VP · '+(gap>threshold?'over ':'at or below ')+threshold+' VP (10%)';break
  }
  case 'transfer':text=(g.link731?'Packet transferred':'No transfer')+' · '+a.filter(s=>s.escaped).length+'/2 escaped';break
  case 'medicine':text=w===atk?'Medical supplies evacuated':a.some(s=>s.dead)?'Hunter lost':'Supplies not evacuated';break
  case 'wing':text=ships.filter(s=>!s.team&&clear(s)).length+'/'+limits.wing+' escaped right · '+g.count721+' drones released';break
  case 'protectors':text=api.protectors(w);break
  case 'orkHunt':text=(w===atk?'Major Tau victory':w===def?'Nua’ta destroyed':'Contact lost')+' · '+destroyed+'/5 Orks destroyed';break
  case 'heroes':text=a.filter(s=>!s.escort&&!s.dead).length+'/'+limits.heroes+' commanders survived · '+destroyed+'/'+limits.heroes+' Heroes destroyed';break
  case 'necrons':text=a.filter(s=>alive(s)).length+'/'+limits.wing+' Protectors · '+destroyed+'/10 Necrons destroyed';break
  case 'castellans':text=a.filter(clear).length+' Castellans escaped';break
  case 'prizes':text=api.prizes().text;break
  case 'hostages':if(freight)text=api.hostages(freight);break
 }
 if(rule?.pilot)text=g.safe709?rule.pilot+' reached the belt':api.shuttleLoss()
 return prefix+(text??freight?.line??r.rule680??(rule?.survival?'Fleet survival':''))+none
}

// A failed navigation test is not entry through the objective gate.
export function riftDestroys(sheet,ship){
 const goal=sheet?.goal
 return !!(goal?.riftFatal&&ship[goal.marker])
}

export function isReliquary(ship){return !!ship.relic1385}
