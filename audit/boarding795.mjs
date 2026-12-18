// Only called by batch773. Exercise actual pure rule helpers with small deterministic hull fixtures.
export function boarding795(src,fail){
 const names='boardMods boardStrength defence788 sharpBoardOdds chance790 joinOdds791 hitChoice792 exposure794 cargoValue784 stack784 loot785 manifest784'.split(' ')
 const fixtures={G:{ships:[],cmd:[{},{}],caches774:[],plan774:3},hasUp:(s,k)=>!!s[k],titan:()=>false,crippled:s=>!s.escort&&s.hp<=s.maxHp/2,inBlast:s=>!!s.blast,troop:(s,t,n)=>n,isBB:()=>false,shipPts:s=>s.pts,search705:()=>false,salvage780:()=>false}
 fixtures.cargo774=s=>fixtures.G.caches774.some(q=>q.owner===s)
 const code=names.map(n=>{const i=src.indexOf('function '+n+'(');if(i<0)throw Error('missing '+n);const b=src.indexOf('{',i);let depth=1,j=b+1;while(j<src.length&&depth){if(src[j]==='{')depth++;if(src[j]==='}')depth--;j++}if(depth)throw Error('unbalanced '+n);return src.slice(i,j)}).join('\n')
 const h=Function(...Object.keys(fixtures),code+'\nreturn {'+names.join(',')+'}')( ...Object.values(fixtures))
 const hull=(extra={})=>({name:'ship',cls:'lunar',team:0,faction:'imperial',hp:8,maxHp:8,turrets:0,pts:180,...extra})
 const a=hull(),d=hull({team:1}),q=hull({training34:true}),eps=1e-9
 let count=0
 function test(k,f){try{if(!f())throw Error('unexpected result');count++}catch(e){fail('boarding795/'+k,String(e))}}
 const sum=(m,fn=()=>true)=>[...m].reduce((n,[k,p])=>n+(fn(k)?p:0),0)
 const win=m=>sum(m,k=>k>0),eq=(x,y)=>Math.abs(x-y)<eps
 for(const [tag,x,y] of [['plain',a,d],['crew',q,d],['retinue',a,hull({retinue:true})],['both',q,q],['nest',hull({cls:'nest494'}),d],['sentry',q,hull({sentry:true,training34:true})],['fort',hull({fortress:true}),d]])test('mass '+tag,()=>eq(sum(h.sharpBoardOdds(x,y)),1))
 test('fair',()=>eq(win(h.sharpBoardOdds(a,d)),15/36))
 test('draw',()=>eq(h.sharpBoardOdds(a,d).get(0),1/6))
 test('forced retry',()=>eq(win(h.sharpBoardOdds(a,hull({retinue:true}))),55/216))
 test('cancel',()=>eq(win(h.sharpBoardOdds(q,hull({retinue:true}))),15/36))
 test('win retry',()=>eq(win(h.sharpBoardOdds(q,d)),125/216))
 test('sentry',()=>eq(win(h.sharpBoardOdds(a,hull({sentry:true}))),10/36))
 test('surprise',()=>eq(win(h.sharpBoardOdds(a,hull({blind733:true,turrets:4}))),15/36))
 test('group',()=>win(h.sharpBoardOdds(a,d,[a,q]))>win(h.sharpBoardOdds(q,d)))
 test('preview',()=>h.joinOdds791(a,d,[a],q).includes('Joined'))
 test('trace',()=>{const trace={d:[]};return h.boardMods(a,d,[a,q],16,8,trace).ma===2&&trace.a.includes('numbers +2')})
 test('cripple',()=>h.hitChoice792(hull({hp:5})).includes('CRIPPLES'))
 test('fatal',()=>h.hitChoice792(hull({hp:1})).includes('FATAL'))
 test('risk',()=>h.exposure794(hull({hp:5}))>h.exposure794(hull({hp:6})))
 const pile=fixtures.G.caches774=[{id:1,x:1,z:1},{id:3,x:1,z:1},{id:4,x:2,z:2}]
 test('stack',()=>h.cargoValue784(h.stack784(pile[0]))===350)
 pile[0].owner=pile[1].owner=a
 test('plans',()=>h.loot785(a)===350&&h.manifest784(a).join(' ').includes('350 VP'))
 test('transfer',()=>{pile[0].owner=pile[1].owner=d;return h.loot785(d)===350&&!h.loot785(a)})
 return count
}
