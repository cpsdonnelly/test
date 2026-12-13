// XR pp113–115
export function stop138(f,n,roll){let through=0;for(let i=0;i<n;i++)if(f>=6||roll()<(f>=4?6:f>=2?5:4))through++;return through}
export function damage138(g,roll){for(const key of ['fort138','spear138'])if(g[key]<(key==='fort138'?6:2))for(let i=0;i<g.ap;i++)if(roll()===6){g[key]++;break}}
export function pulse138(f,roll){let hits=0;for(let i=0;i<(f>=6?0:f===5?1:2);i++)for(let j=0;j<3&&roll()>=4;j++)hits++;return hits}
