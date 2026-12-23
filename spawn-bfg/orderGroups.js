// Keep the original five-column books byte compatible. Wider rosters use the
// same linear slots with the width of the deployed side, including casualties.
export const width=f=>Math.max(5,f.length)
export const groupPick=j=>j<5?j+1:j+3
export const groupId=v=>v>=8?v-3:v>=1&&v<=5?v-1:-1
export function writeGroup(o,i,pick,cover,rank){
 if(!(rank||pick>=8||cover>=8||o.groups?.[i]))return
 const a=Array.from(o.groups||[]);while(a.length<=i)a.push(0)
 a[i]=(pick>=8?pick:0)|((cover>=8?cover:0)<<8)|(rank<<16);o.groups=a
}
export const airAim=j=>j<5?j+1:32+j
export const escortAim=j=>j<5?j+8:96+j
