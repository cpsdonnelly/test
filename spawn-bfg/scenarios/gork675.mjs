// Gork's Pay, separate from the Planet Killer campaign also named Corribra.
export function gork675(){
 let sheet=154,thebes=null,ending=null;const log=[]
 function next(){if(!sheet)return null
 const first=log[0]?.winner
 return {sheet,setup:{teams:['imperial','ork'],limits:sheet===154?[300,300]:sheet===155?[first==='imperial'?500:400,first==='ork'?500:400]:sheet===156?[250,250]:[250,null],escortsOnly:sheet!==157,transports:sheet===154?6:0,first:sheet===154?null:'imperial',thebes:sheet===156?{damage:1,crits:['thrusters','port','starboard']}:sheet===157?thebes:null,hiddenKroozer:sheet===157},prior:log.at(-1)} }
 function finish(n,winner,x={}){
 if(!sheet||sheet!==n)throw Error('wrong mission')
 if(n===154&&['a','d'].includes(winner)){if(!['imperial','ork'].includes(x.sideA))throw Error('identify side A');winner=winner==='a'?x.sideA:x.sideA==='ork'?'imperial':'ork'}
 if(!['imperial','ork','draw'].includes(winner))throw Error('winner')
 if(n===154){if(winner==='draw')throw Error('first blood tie not printed');sheet=155}
 if(n===155){if(typeof x.orkBoarded!=='boolean'||x.orkBoarded!==(winner==='imperial'))throw Error('boarding result');if(x.orkBoarded&&x.confirmThird!==true)throw Error('confirm inferred mission III');sheet=x.orkBoarded?156:157}
 if(n===156){if(winner==='ork'){ending={winner};sheet=null}else{
 if(winner!=='imperial'||typeof x.thebesSurvived!=='boolean'||x.thebesSurvived&&(!Number.isInteger(x.damage)||x.damage<0))throw Error('Thebes status')
 thebes=x.thebesSurvived?{optional:true,damage:x.damage,crits:[]}:null;sheet=157}}
 if(n===157){if(winner==='draw'&&!x.gutztoofDisengaged)throw Error('unresolved');ending=x.gutztoofDisengaged?{imperial:'draw',ork:'loss'}:{winner};sheet=null}
 log.push({sheet:n,winner,effect:ending??{next:sheet}});return next()
 }
 return {next,finish,history:()=>structuredClone(log)}
}
