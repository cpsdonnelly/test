import {loadGame} from './loadgame.mjs'
import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const root=pathToFileURL(process.cwd()+'/').href
await loadGame(['newGame']);const dir=mkdtempSync('/tmp/deploy525-');let src=readFileSync('game.js','utf8').replace(/^import .*?(?:lib\/sound|online.js|chronicle.js|board.js).*$/gm,'').replaceAll(/from (['"])\.\//g,`from $1${root}`).replace('let n=6;\n while(!G.auto)','let n=globalThis.cap;\n while(!G.auto)').replace("say('The Gauntlet · Orks first'","return;say('The Gauntlet · Orks first'")
writeFileSync(dir+'/run.mjs',src+'\nexport {newGame,G,gauntlet521,vp}');const a=await import(dir+'/run.mjs');rmSync(dir,{recursive:true});globalThis.bfgBench={};for(let atk of [0,1])for(let n=3;n<=10;n++){globalThis.cap=n;a.newGame();const g=a.G;Object.assign(g,{scen:'gauntlet',atk,auto:true,units:[],ships:[]});await a.gauntlet521();assert.equal(g.holds517,n);assert.equal(g.first,atk);for(const s of g.ships){if(s.team===atk)assert(Math.abs(s.z)>3.4&&s.escort,JSON.stringify([n,s.cls,s.x,s.z]));else assert(s.x<=-1.5);assert(!s.off)}const c=g.ships.filter(s=>s.transport);for(let j=0;j<=n;j++){c.forEach((s,i)=>s.escaped=i<j);assert.equal(a.vp(1-atk)>a.vp(atk),j>=3)}}console.log('16 starts, 120 outcomes')
