// Build booklet diagrams from review geometry only. Never draw a deployment rule from an archive caption.
import {records626} from './records626.mjs'
import {svg} from '../atlas/draw.mjs'
import {writeFileSync,mkdirSync} from 'node:fs'
const dir=process.argv[2];mkdirSync(dir,{recursive:true});const deck=records626(),index=[]
for(const r of [...deck.ids.values()].sort((a,b)=>a.sheet-b.sheet)){
 const a=deck.atlas(r),name=String(r.sheet).padStart(3,'0');const drawings=[]
 if(a.grid){drawings.push(name+'.svg');writeFileSync(dir+'/'+name+'.svg',a.grid)}
 if(r.alternateMap){drawings.push(name+'-B.svg');writeFileSync(dir+'/'+name+'-B.svg',svg({sheet:r.sheet,drawing:r.alternateMap,frame:r.alternateTable},r.title+' B',r.stated))}
 index.push({sheet:r.sheet,title:r.title,drawings,originals:a.originals,reference:r.text,note:a.caption,illustrationOnly:!!r.illustrationOnly})
}
writeFileSync(dir+'/index.json',JSON.stringify(index,null,1))
