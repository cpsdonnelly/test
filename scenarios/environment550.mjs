// Review only. Explicit cm and unit IDs. Never turn an illustration into a gravity well or roll an unspecified table.
export function environment(r,terrain){
 const [W,H]=r.table,need=x=>{if(!x)throw Error('invalid environment '+r.id)}
 function point(x,y){need(Number.isFinite(x)&&Number.isFinite(y)&&x>=0&&x<=W&&y>=0&&y<=H)}
 const pieces=r.pieces||[]
 function validate(p){point(p.x,p.y);need(['planet','belt','field','station'].includes(p.kind));need(Number.isFinite(p.radius)&&p.radius>0)
 if(p.kind==='belt')need(Number.isFinite(p.inner)&&p.inner>=0&&p.inner<p.radius)
 if(p.kind==='planet')need(Number.isFinite(p.well)&&p.well>=0)
 return {...p}}
 const fixed=pieces.map(p=>{const t=terrain[p.marker];need(t&&['p','o','c'].includes(t.op));if(t.op==='c')need(t.w===p.radius);return validate({...p,x:t.x,y:t.y})})
 function layout(roll){const out=fixed.map(p=>({...p}));if(r.terrain==='roll'){need(typeof roll==='function');out.push(...roll(W,H,terrain.filter(t=>t.op==='r')).map(validate))}return out}
 function at(p,x,y){point(x,y);const d=Math.hypot(x-p.x,y-p.y);if(p.kind==='planet'&&d>p.radius&&d<=p.radius+p.well)return 'well';return d<=p.radius&&(p.kind!=='belt'||d>=p.inner)?p.kind:null}
 function contacts(){const groups=new Map,units=new Set
 for(const c of r.contacts||[]){point(c.x,c.y);need(c.id&&!groups.has(c.id)&&['a','d'].includes(c.side)&&Array.isArray(c.units));for(const id of c.units){need(id&&!units.has(id));units.add(id)}groups.set(c.id,{...c,units:c.units.slice()})}
 return {visible:()=>Array.from(groups.values(),({id,x,y,side})=>({id,x,y,side})),move(id,x,y){point(x,y);const c=groups.get(id);need(c);Object.assign(c,{x,y})},reveal(id){const c=groups.get(id);need(c);groups.delete(id);return c}}}
 contacts();return {layout,at,contacts}
}
