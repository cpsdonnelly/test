// Independent blind test extension for Claude's Sharp build command. Run in the same frozen Tactica copy as selection.
// node muster933.mjs gothic.ndjson [seeds per held-out fleet]. Does not write to the tactical tuning ledger.
import {readFileSync,writeFileSync} from 'node:fs'
const [ledger,n='24']=process.argv.slice(2),last=JSON.parse(readFileSync(ledger,'utf8').trim().split('\n').at(-1));if(last.final!==true)throw Error('incomplete search')
let src=readFileSync('sharpbench.mjs','utf8');function swap(a,b){if(src.split(a).length!==2)throw Error('bench changed: '+a);src=src.replace(a,()=>b)}
swap('defaultBuild,buildWhy,buildPts','defaultBuild,ownerFleet,buildWhy,buildPts')
swap('seat0,only,seat922','seat0,only,seat922,blind,foe,arm,price')
swap('if(gen){',`if(gen==='verify'){
      a.SCENS.fleet.limit=1000;a.setup({scen:'fleet',atk:0,auto:true});const b=build(0,'gothic',seed('cand/gothic/'+key));if(a.buildWhy(b))throw Error('illegal winner');return {b,pts:a.buildPts(b)}
    }
    if(gen){`)
swap('if(fixed)lists[0]=copy(fixed);',`if(blind){
        const r=seed('independent933/'+key);function exact(id,pts){for(let i=0;i<600;i++){const b=build(0,id,r);if(a.buildPts(b)===pts&&!a.buildWhy(b))return b}throw Error('no equal cost '+id+' '+pts)}
        const test=arm==='selected'?copy(fixed):arm==='owner'?a.ownerFleet(side,'gothic'):arm==='default'?a.defaultBuild(side,'gothic',true):exact('gothic',price);
        const other=copy(foe);lists[side]=test;lists[1-side]=other;
        if(a.buildPts(test)!==(['selected','random'].includes(arm)?price:1000)||a.buildPts(other)!==1000)throw Error('budget mismatch');
      }else if(fixed)lists[0]=copy(fixed);`)
swap("if(gen==='verify'){",`if(gen==='foe'){
      a.SCENS.fleet.limit=1000;a.setup({scen:'fleet',atk:0,auto:true});const r=seed('foe933/'+key);for(let i=0;i<600;i++){let b=build(1,match,r);if(a.buildPts(b)===1000&&!a.buildWhy(b))return b}throw Error('no legal opponent '+match)
    }
    if(gen==='verify'){`)
swap("if(mode==='pools'){",`if(mode==='blind933'){
    const [out,idx,count,units]=args;const [{b,pts}]=await run([{gen:'verify',key:idx}]);if(JSON.stringify(b.units.map(u=>u.ships.join('+')))!==units)throw Error('not the finalist');
    console.log('selected',idx,pts,JSON.stringify(b));const arms=['selected','random','default','owner'];
    const fx=['bastion','armageddon','crusade13','greentide'].flatMap(match=>Array.from({length:+count},(_,i)=>({match,key:'blind933/'+match+'/'+i})))
    const foes=await run(fx.map(f=>({...f,gen:'foe'})));console.log('fresh 1000-point enemies',new Set(foes.map(o=>JSON.stringify(o.units))).size,'unique formations in',fx.length,'fixtures');
    const pilotResults={};for(const pilot of ['sharp','heur']){
      const batches=[];for(let i=0;i<fx.length;i+=8){const jobs=fx.slice(i,i+8).flatMap(({match,key},j)=>arms.flatMap(arm=>[0,1].map(side=>({match:side?match+',gothic':'gothic,'+match,key,minds:[pilot,pilot],only:'fleet',varied:false,seat922:side,blind:true,foe:foes[i+j],arm,price:pts,fixed:b}))));
        const res=await run(jobs);const entries=jobs.map((x,j)=>({pilot,arm:x.arm,side:x.seat922,key:x.key,...res[j]}));appendFileSync(out+'.games',entries.map(e=>JSON.stringify(e)).join('\\n')+'\\n');batches.push(...entries)}
      const values=arm=>batches.filter(x=>x.arm===arm);const results={};for(const arm of arms){const games=values(arm);const gains=(field)=>{const diff=values('selected').map((g,i)=>g[field]-games[i][field]);const s=stat(fx.map((_,i)=>(diff[i*2]+diff[i*2+1])/2));return {mean:s.m,half95:s.se*1.96}};results[arm]={wdl:[1,.5,0].map(s=>games.filter(g=>g.score===s).length),meanVP:stat(games.map(g=>g.margin)).m,selectedMinusScore:gains('score'),selectedMinusVP:gains('margin')}}
      console.log(pilot,JSON.stringify(results));pilotResults[pilot]=results;writeFileSync(out,JSON.stringify({b,pts,fx,foes,pilotResults}))
    }
  }
  if(mode==='pools'){`)
const out=ledger+'.test';writeFileSync(out+'.games','');writeFileSync('verify933.mjs',src);process.env.SHARP922='1';process.env.WORKERS='1';process.env.SCENS='fleet';process.argv=[process.argv[0],'verify933.mjs','blind933',out,String(last.i),n,JSON.stringify(last.units)];await import('./verify933.mjs')
