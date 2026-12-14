import fs from 'node:fs'
const n=Number(process.argv[2]), ledger='sharp-mix.ndjson', f=n?ledger+'.checks':ledger
const watch=fs.watch('.',(_,file)=>{if(file===f||file==='mix.exit'||!file)check()});let done=false
function check(){if(done)return;const rows=fs.existsSync(f)?fs.readFileSync(f,'utf8').split('\n').slice(0,-1).map(JSON.parse):[];if(rows.length<Math.max(n,1)){if(!fs.existsSync('mix.exit'))return;throw Error('ended before '+n)}
 done=true;watch.close()
 if(!n){const r=rows[0];if(r.k0!==293||r.trainingGames!==2200||Object.keys(r.counts).length!==30||Object.values(r.counts).reduce((a,b)=>a+b)!==2200)throw Error('step mismatch');console.log('step one verified',r.trainingGames,'games;',Object.values(r.counts).filter(Boolean).length,'scenarios sampled');return}
 const rs=rows.slice(0,n);console.log(rs.at(-1).games,...['sharp','stock','normal'].map(k=>[k,rs.at(-1)[k],rs.reduce((s,r)=>s+parseInt(r[k]),0)]));fs.writeFileSync('mix'+n+'.md',`# Sharp · Normal and frozen Sharp · Gothic checks\n\nTraining starts from 586,000. Rows show new games only. Every 20k, test the first completed update at or above the mark (2,200 games per update). 20 new matched Gothic games per pilot vs Normal, alternating seats. W–D–L. These tests do not train Sharp. Stock is not the frozen opponent. The 30-scenario holdout decides adoption.\n\n|New battles|Tuned|Stock|Normal|\n|---:|---:|---:|---:|\n`+rs.map(r=>`|${r.games}|${r.sharp}|${r.stock}|${r.normal}|`).join('\n')+'\n')}
check()
