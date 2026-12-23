// One wall second for the entire room. No device clock fallback, even
// during recovery: a captain's local date cannot expire a rival's clock.
export const server=true
export const schema={second:'u32'}
export function step(){
 for(const t of having('duelTime')){
  const now=Math.floor(Date.now()/1000)
  if(now>t.duelTime.second)t.duelTime.second=now
 }
}
