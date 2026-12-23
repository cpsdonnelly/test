import {loadGame} from './loadgame.mjs'
import fs from 'node:fs'
const a=await loadGame('newGame G allowed236 LISTS catalogue1399 card678'.split(' '));a.newGame();const lists=Object.keys(a.LISTS)
const md=['# Faction lookup · 19 Dec','[Points and rotation](rotationQuick.md) · [Evidence register](scenarioBearings.md)','Current selector restrictions only (allowed236, attack then defence). Open means no filter there, NOT proof of free choice: compulsory presets, overrides, alternative lists and shared validation may differ. Fan force notes are existing transcriptions, not rulings. Verify against the linked scenario before changing either mode.','', '| Code and scenario | Attacker | Defender | Force evidence / brief |','|---|---|---|---|']
for(const k of a.catalogue1399(true)){
 Object.assign(a.G,{scen:k,atk:0,build:null});const c=a.card678(k)
 const sides=[0,1].map(t=>{const ok=lists.filter(l=>a.allowed236(t,l));if(ok.length===lists.length)return 'open';const fac=[...new Set(ok.map(l=>a.LISTS[l].fac))];return ok.length>lists.length/2?'except '+lists.filter(l=>!ok.includes(l)).join(', '):fac.join(', ')+' ('+ok.join(', ')+')'})
 const text=String(c.fan?.forces680||c.sub||'check source').replaceAll('|','/').replaceAll('\n',' ')
 md.push(`| ${k} ${c.name} | ${sides.join(' | ')} | ${text} |`)
}
fs.writeFileSync('audit/roleIndex.md',md.join('\n')+'\n');console.log(md.length-6,md.filter(q=>q.startsWith('| ')&&!q.includes('open | open')).slice(0,13).map(q=>q.slice(0,100)))
