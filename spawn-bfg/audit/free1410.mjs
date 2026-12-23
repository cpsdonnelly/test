import fs from 'node:fs'
import assert from 'node:assert/strict'
const s=fs.readFileSync('online.js','utf8');const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)))
const run=Function('assert',part('function standard1397','function schedule391')+`
let turn; for(const first of [0,1])for(turn=0;turn<4;turn++)for(let side=0;side<2;side++){
 const B={sheet:{first},books:[{online:{rules391:5}}]},seat={online:{count:turn}},grace=0,h={play(){}},record=()=>{};let chosen=0,retreat=false,patrol=false;
 ${part(' const standard=standard1397(B),ready1410',' const own=units[side]')}
 const active=side===(first^(turn>>1));assert.equal(locked,!active);assert.equal(seat.online.count,turn+Number(!active));
 const own=Array(5),columns=a=>a.length,draft=[],held=[],coverPick=[],air276=[],aim107=[],all107=[],saved=[],put1407=(o,f,i,v)=>{if(f==='orders')saved[i%5]=v};
 for(const j of [4,1,3,0,2,4]){select1410(j);assert.equal(chosen,active?j:0);draft[chosen]=chosen+1}
 if(active){draft[4]=2;${part(" for(let j=0;j<columns(own);j++)if(!draw||j===chosen)put1407(seat.online,'orders'",'\n')}
 assert.deepEqual(saved,[1,2,3,4,2])}
}`);run(assert);console.log('16 captain/phase cases: selection, edits, lock data and rival wait passed')
