/* One declaration per module, including every dependency reachable from a checked module.
   A write-enabled hook may change the passed context, not read the engine behind its back. */
import fs from 'node:fs'
import {createRequire} from 'node:module'
import {posix} from 'node:path'
const require=createRequire(import.meta.url)
const {parse}=require('acorn')
const {analyze}=require('eslint-scope')
const root = new URL('..',import.meta.url)
const pure = (...imports)=>({imports,writes:false})
const action = (...imports)=>({imports,writes:true})
const MODULES = {
 'rules.js':pure(),
 'colonyFleet.js':pure('./rules.js'),
 'warpDrive.js':action('./rules.js'),
 'xrInfo.js':pure(),
 'sheetInfo.js':pure(),
 'menuSteps.js':pure(),
 'advancedPack.js':pure(),
 'scenarioInfo.js':action('./xrInfo.js','./sheetInfo.js'),
 'bases.js':pure(),
 'victory.js':pure(),
 'mineFits.js':pure(),
 'flights.js':action('./rules.js'),
 'iyanden.js':action(),
 'musterRules.js':action(),
 'missionMuster.js':action('./rules.js'),
 'station272.js':action(),
 'biofit.js':action(),
 'eligibility249.js':action(),
 'promotion111.js':pure(),
 'sheetSetup.js':pure('./rules.js','./advancedPack.js'),
 'missionState.js':pure('./rules.js'),
 'positionPolicy.js':pure('./rules.js'),
 'boardingPolicy.js':pure('./rules.js'),
 'withdrawal.js':pure(),
 'sheetPoints.js':pure('./rules.js'),
 'draftTally.js':pure(),
 'haven.js':pure(),
 'mobeel.js':pure(),
 'rockLairs.js':pure(),
 'lytan.js':pure(),
 'raiders.js':pure(),
 'hammer.js':pure(),
 'kravertus.js':pure(),
 'choir.js':pure(),
 'gift.js':pure(),
 'perimeter.js':pure(),
 'cometCover.js':pure(),
 'treasure.js':pure(),
 'lachlon.js':pure(),
 'executionHour.js':pure(),
 'arcianr.js':pure(),
 'fularis.js':pure(),
 'mawBlockade.js':pure(),
 'norduun.js':pure(),
 'hulkTow.js':pure(),
 'counterStrike.js':pure(),
 'hulkLoot.js':pure(),
 'booty.js':pure(),
 'abhorrence.js':pure(),
 'shatteredGate.js':pure(),
 'resvar.js':pure(),
 'apotheosis.js':pure(),
 'nebula.js':pure(),
 'warpSpace.js':pure(),
 'holdLine.js':pure(),
 'marked.js':pure(),
 'siege.js':pure(),
 'splitFort.js':pure(),
 'wolfHunt.js':pure(),
 'wayStation.js':pure(),
 'evacuation.js':pure(),
 'ahriman.js':action(),
 'stalemate.js':action(),
 'portMaw.js':pure(),
 'academyCoach.js':pure(),
 'fireAtWill.js':pure(),
 'squadrons.js':pure(),
 'stations.js':pure(),
 'sheetGoals.js':pure('./hammer.js','./kravertus.js','./choir.js','./lytan.js','./rockLairs.js','./mobeel.js','./haven.js','./shatteredGate.js','./booty.js','./abhorrence.js','./hulkLoot.js','./counterStrike.js','./norduun.js','./hulkTow.js','./arcianr.js','./mawBlockade.js','./fularis.js','./nebula.js','./resvar.js','./wolfHunt.js','./executionHour.js','./wayStation.js','./lachlon.js','./marked.js','./rules.js','./draftTally.js','./perimeter.js','./cometCover.js','./treasure.js'),
 'objectiveAI.js':pure('./hammer.js','./arcianr.js','./haven.js','./shatteredGate.js','./mawBlockade.js','./resvar.js','./wolfHunt.js','./wayStation.js','./lachlon.js','./rules.js','./boardingPolicy.js','./cometCover.js','./treasure.js'),
 'missions.js':action('./rules.js'),
 'breaker.js':action('./rules.js'),
 'freight500.js':action(),
 'docks.js':action('./rules.js'),
 'turnRules.js':pure('./rules.js'),
 'contacts.js':action('./rules.js','./ahriman.js'),
 'reserveEntry.js':action('./rules.js'),
 'scenarioHooks.js':action('./rules.js','./docks.js','./breaker.js','./missions.js','./freight500.js')
}
function walk(node,fn){
 if(!node?.type)return
 fn(node)
 for(const value of Object.values(node)){
  if(Array.isArray(value))for(const child of value)walk(child,fn)
  else if(value?.type)walk(value,fn)
 }
}
/* A checked policy may narrow, not loosen just by changing its entry.
   Derive immutability from the recorded 'changes objects' counter too. */
const key=node=>node.computed?node.property.value:node.property.name
const mutators=new Set('push pop splice shift unshift sort reverse fill copyWithin set add delete clear'.split(' '))
/* A logic module has no ambient game, platform, I/O or clock. */
const globals=new Set(`undefined NaN Infinity Math Number String Object Array Boolean BigInt JSON
 RegExp Error TypeError RangeError Map Set WeakMap WeakSet Symbol Promise parseInt parseFloat
 isFinite isNaN Float32Array Float64Array Uint8Array Uint16Array Uint32Array Int32Array`.split(/\s+/))
const copies=new Set('filter map flat flatMap slice concat toSorted toSpliced toReversed with'.split(' '))
function inspect(file,src,rule){
 const tree=parse(src,{ecmaVersion:'latest',sourceType:'module',locations:true,ranges:true})
 const issues=[],own=new Set(),imports=[]
 const note=(node,kind)=>issues.push({kind,line:node.loc.start.line})
 /* Distinguish an explicit argument, even one called G, from an engine global.
    Resolve owned literals per binding, not by matching names across functions. */
 if(rule){
  const scopes=analyze(tree,{ecmaVersion:2024,sourceType:'module'})
  for(const ref of scopes.globalScope.through){
   const name=ref.identifier.name
   if(!globals.has(name)||ref.isWrite())note(ref.identifier,`undeclared global: ${name}`)
  }
  for(const scope of scopes.scopes)for(const v of scope.variables){
   if(v.defs.length!==1||v.defs[0].type!=='Variable')continue
   const decl=v.defs[0].node
   if(decl.id.type!=='Identifier'||!['ObjectExpression','ArrayExpression','NewExpression'].includes(decl.init?.type))continue
   if(v.references.some(r=>r.isWrite()&&!r.init))continue
   for(const ref of v.references)own.add(ref.identifier)
  }
 }
 function write(node,target){
  if(!target)return
  if(target.type==='ArrayPattern')return target.elements.forEach(e=>write(node,e))
  if(target.type==='ObjectPattern')return target.properties.forEach(e=>write(node,e.value))
  const parent=target.type==='MemberExpression'?target.object:target
  if(parent.type==='Identifier'&&own.has(parent))return
  if(parent.type==='CallExpression'&&parent.callee.type==='MemberExpression'&&copies.has(key(parent.callee)))return
  note(node,'changes objects')
 }
 walk(tree,n=>{
  if(['ImportDeclaration','ExportAllDeclaration','ExportNamedDeclaration','ImportExpression'].includes(n.type)&&n.source){
   const name=n.source.value
   if(typeof name!=='string')note(n,'dynamic dependency')
   else {
    imports.push(name)
    if(posix.basename(name.split(/[?#]/)[0])==='game.js')note(n,'imports game.js')
   }
  }
  if(!rule)return
  if(n.type==='MemberExpression'&&n.object.name==='Math'&&key(n)==='random')note(n,'rolls Math.random')
  if(rule.writes)return
  if(n.type==='AssignmentExpression'&&n.left.type!=='Identifier')write(n,n.left)
  if(n.type==='UpdateExpression'&&n.argument.type==='MemberExpression'||n.type==='UnaryExpression'&&n.operator==='delete')write(n,n.argument)
  if(n.type==='CallExpression'&&n.callee.type==='MemberExpression'){
   const method=key(n.callee),obj=n.callee.object
   if(obj.name==='Object'&&['assign','defineProperty','defineProperties','setPrototypeOf'].includes(method)){
    if(n.arguments[0]?.type!=='ObjectExpression')write(n,n.arguments[0])
   }else if(mutators.has(method)){
    if(obj.type==='CallExpression'&&obj.callee.type==='MemberExpression'&&copies.has(key(obj.callee)))return
    if(obj.type==='ArrayExpression')return
    if(obj.type!=='Identifier'||!own.has(obj))note(n,'changes objects')
   }
  }
 })
 if(rule)for(const name of imports){
  if(!rule.imports.includes(name))note(tree,'imports outside its list')
  const dep=MODULES[name.slice(2)]
  if(!dep)note(tree,'unchecked dependency')
  else if(!rule.writes&&dep.writes)note(tree,'pure module depends on mutable module')
 }
 return issues
}
for(const [file,rule] of Object.entries(MODULES)){
 for(const name of rule.imports){
  const target=MODULES[name.slice(2)]
  if(!target||!rule.writes&&target.writes)throw Error(`${file}: invalid dependency ${name}`)
 }
}
/* Negative controls: this audit must reject the bypasses even after refactoring. */
for(const snippet of [
 'function f(){return me.name}', 'const x=time.now', 'const y=Date.now()',
 'function f(){return currentBattle}', 'function f(){return Math.random()}', 
 'const x=`${G.ships.length}`','const y=globalThis.x',"Math['random']()",
 'function apply(g){g.ships[0].hp--}', 'function apply(g){g.ships[0]=0}',
 'const tmp={};function apply(tmp){tmp.n=4}', 'function apply(g){const t=g; t.ships.push(0)}',
 'function apply(g){Object.assign(g,{n:2})}', 'function apply(g){delete g.n}',
 "export * from './game.js'", "import('./game.js')"
])if(!inspect('probe',snippet,pure()).length)throw Error('Boundary check missed: '+snippet)
if(!inspect('probe',"import {commands} from './musterRules.js'",pure('./musterRules.js')).length){
 throw Error('Pure module could import mutable module')
}
if(inspect('probe','function f(G){return G.ships.length}',pure()).length)throw Error('Explicit context rejected')
const found={}
for(const file of Object.keys(MODULES)){
 const policy=MODULES[file]
 if(!fs.existsSync(new URL(file,root)))throw Error('Missing guarded module: '+file)
 for(const kind of ['imports outside its list','imports game.js','rolls Math.random'])found[`${file} ${kind}`]=0
 if(!policy.writes)found[`${file} changes objects`]=0
}
for(const file of fs.readdirSync(root).filter(f=>f.endsWith('.js')&&f!=='game.js')){
 const src=fs.readFileSync(new URL(file,root),'utf8')
 if(!MODULES[file]&&!/\b(?:import|export)\b/.test(src))continue
 for(const {line,kind} of inspect(file,src,MODULES[file])){
  const k=`${file} ${kind}`
  console.error(`${file}:${line} ${kind}`)
  found[k]=(found[k]??0)+1
 }
}
const file = new URL('./boundaries-baseline.json', import.meta.url)
const base = JSON.parse(fs.readFileSync(file,'utf8'))
for(const k of Object.keys(base)){
 if(k.endsWith(' changes objects')&&MODULES[k.split(' ')[0]]?.writes)throw Error('Pure policy weakened: '+k)
 if(!(k.split(' ')[0] in MODULES)&&!found[k])throw Error('Guard removed: '+k)
}
if (process.argv.includes('--save')) {
  for (const k in found) if (found[k] > (base[k] ?? 0)) { console.error(`refusing --save: ${k} went up ${base[k] ?? 0} -> ${found[k]}`); process.exit(1) }
  fs.writeFileSync(file, JSON.stringify(found, null, 1) + '\n'); console.log('baseline saved'); for (const k in found) if (found[k]) console.log(`  ${found[k]} ${k}`); process.exit(0)
}
let bad = 0
for (const k in found) { const was = base[k] ?? 0, d = found[k] - was
  if (d > 0) { bad++; console.log(`UP   ${k}: ${was} -> ${found[k]}`) } else if (d < 0) console.log(`down ${k}: ${was} -> ${found[k]}`) }
if (bad) { console.error(`\n${bad} boundary count(s) went up. See the rules at the top of audit/boundaries.mjs.`); process.exit(1) }
console.log(`boundaries: ${Object.keys(MODULES).length} guarded modules; no new violations (${Object.values(found).reduce((a, b) => a + b, 0)} known, in boundaries-baseline.json)`)
