/* Planetary Disease, Warp Rift 49 p.38: a ship that fails its test in low orbit rolls here.
   Our reading: "the next turn" and "the next phase" are the turn now starting, and leaving low orbit
   puts the ship beside the planet before the printed move. */
const names=['','Listless crew','Pleasure cruise','Mutiny','Terror','Bloodlust','Paranoia']
export async function goMad(s,g,{roll,msg,climb,run,critical,volley,nearest}){
 const n=roll(),quiet=()=>{s.madQuiet=g.turn},sluggish=()=>{s.madSlow=g.turn}
 msg(s,'Madness '+n+' · '+names[n])
 if(n===1){sluggish();quiet()}
 else if(n===2){climb(s);run(s,null);quiet()}
 else if(n===3){sluggish();await critical(s)}
 else if(n===4){climb(s);run(s,null,roll()+roll())}
 else if(n===5){
  const foe=nearest(s,false);if(!foe)return n
  if(!foe.low)climb(s)
  run(s,foe,roll()+roll());await volley(s,foe)
 }else{
  const friend=nearest(s,true)
  if(!friend||!await volley(s,friend)){await critical(s);await critical(s)}
 }
 return n
}
