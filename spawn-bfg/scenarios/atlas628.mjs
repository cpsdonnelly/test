import {svg} from '../atlas/draw.mjs'
// A sector, lineage tree or a source-only plate is not a deployment zone.
export function atlas628(r,plates){
 const source=plates?.[r.sheet]?.plates||[]
 let grid=r.map?.length?svg({sheet:r.sheet,frame:r.table,drawing:r.map},r.title,r.stated||[]):null
 if(grid&&r.entryCentre){const [x,y]=r.entryCentre.map((v,i)=>v*4+(i?64:36));grid=grid.replace('</svg>',`<path d="M${x-12},${y} a12,12 0 0 1 24,0" fill="none" stroke="#777" stroke-dasharray="3 2"/><text x="${x+18}" y="${y-14}" font-size="12">TAU ENTRY · SYMBOL ONLY</text></svg>`)}
 if(grid&&r.diagonals)grid=grid.replace('</svg>',r.diagonals.map(([x,y,u,v])=>`<line x1="${36+4*x}" y1="${64+4*y}" x2="${36+4*u}" y2="${64+4*v}" stroke="#999" stroke-width="2" stroke-dasharray="6 4"/>`).join('')+'</svg>')
 return {grid,originals:source.map(p=>({scan:p.crop,redraw:p.archive,comparison:p.comparison})),caption:r.notes,diagram:r.diagram,source:r.text,abstract:!grid&&!source.length}
}
