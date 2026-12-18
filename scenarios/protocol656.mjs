// Turn a printed setup into a draft battle plan. Nonrectangular entries require their own controller.
export function protocol656(r,choices){
 const limit=choices.limit,setup=choices.setup||{},dims=r.table
 const bands=r.map.filter(x=>/^[ab] /.test(x))
 if(!bands.length||r.illustrationOnly&&!choices.confirmLayout)return null
 if(![0,1].includes(choices.first))return null
 const zones=bands.map(row=>{const [side,x,y,w,h]=row.split(' ');return {team:side==='a'?0:1,x0:(Number(x)-dims[0]/2)/10,x1:(Number(x)+Number(w)-dims[0]/2)/10,z0:(Number(y)-dims[1]/2)/10,z1:(Number(y)+Number(h)-dims[1]/2)/10}})
 return {zones,limit,setup,first:choices.first}
}
