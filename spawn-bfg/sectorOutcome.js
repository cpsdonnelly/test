// XR 15, Spoils of War. An ordinary win never redirects the battle to another system.
export function spoils({attack,win,loss,site,front,second,own,rival,double,claim=true,sites}){
 if(double&&attack===0&&loss){
  // XR appendix 1: defender of a failed double invasion gets one neutral system.
  const neutral=i=>!own.includes(i)&&!rival.includes(i)
  const dest=front.find(neutral)??sites.find(neutral)
  return {neutral:true,gains:dest==null?[]:[dest]}
 }
 if(!claim||!(attack===0?win:loss)||!front.includes(site))return {gains:[]}
 if(double&&attack===0&&second!==site&&front.includes(second))return {gains:[site,second]}
 return {gains:[site]}
}
// Regular attackers choose a front. Raider AI has no holdings; prefer raiding
// a player's holdings and vary the site by this raider's visits. Never read a base for this.
export function raidSite(owned,sites,visits){const pool=owned.length?owned:sites;return pool[visits%pool.length]}
export function holdingLead(record,raider){
 const live=record?.war91&&!record.war91.verdict
 return (live?record.own?.length??1:1)-(raider?0:live?record.rivals66?.length??1:1)
}
