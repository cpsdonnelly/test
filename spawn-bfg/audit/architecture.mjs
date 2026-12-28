/* Single end-of-batch gate. No recording of changed battle results here. */
import {spawnSync} from 'node:child_process'
import {readFileSync} from 'node:fs'
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
const root=new URL('..',import.meta.url)
process.chdir(fileURLToPath(root))
const {parse}=createRequire(import.meta.url)('acorn')
const lower=process.argv.includes('--save')?['--save']:[]
const failures=[]
function check(name,args=[],env={}){
 const run=spawnSync(process.execPath,[name,...args],{stdio:'inherit',env:{...process.env,...env}})
 if(run.status!==0)failures.push(name+': '+(run.error||run.signal||run.status))
}
for(const name of ['game.js','sharpbench.mjs','audit/loadgame.mjs','audit/missionContracts.mjs']){
 parse(readFileSync(name,'utf8'),{sourceType:'module',ecmaVersion:'latest'})
}
check('audit/arch-ratchet.mjs',lower)
check('audit/boundaries.mjs',lower)
check('scenarios/referenceIndex.mjs',['--check'])
for(const name of ['duelClock','clockRecovery','clockRating'])check(`audit/${name}.mjs`)
check('audit/referenceContracts.mjs')
check('audit/public22.mjs')
check('audit/oneWorld.mjs')
check('audit/turnSteps.mjs')
check('audit/printedTurns.mjs')
check('audit/missionSteps.mjs')
check('audit/placementChoices.mjs')
check('audit/markerContracts.mjs')
check('audit/commandLoss.mjs')
check('audit/duelCommand.mjs')
check('audit/colonyContracts.mjs')
check('audit/turn947.mjs')
for(const name of ['dive1395','alarm1394','dock1396','mantis1393','strike1384'])check(`audit/${name}.mjs`)
check('audit/campaignHandoff.mjs')
for(const name of ['launchClash','goalFill','poolSaves','launchWave','computerAims','raiders','dominationEnd','minesTogether','mixedSquadron','shipByShip','typeSetting','runBuilder'])check(`audit/${name}.mjs`)
check('audit/search1075.mjs')
for(const name of ['cold1344','link1050','hunt1067','raid1060','missionContracts','positionContracts','boardingContracts','prize1159','musterContracts','turnContracts','shoal479','relief1063','crown1051','belis1069'])check(`audit/${name}.mjs`)
check('sharpbench.mjs',['compare','sharp','heur','1','hiveTrace'],{
 SCENS:'fan90026',WORKERS:'1',MATCHES:'gothic,incursion',SHARP922:'1',TRACE1187:'1',GOALS940:'1',GAMEDUMP:'1'
})
if(process.env.POSITION_PRIOR){
 for(const name of ['markers1065','editor1222','restore1077','contacts1212','guidus1046','last1120','escort1093','guard1228'])check(`audit/${name}.mjs`)
}
if(process.env.POSITION_PRIOR||process.env.BOARD_PRIOR)check('audit/boardingCompare.mjs')
check('audit/archiveIsolation.mjs')
check('audit/golden.mjs',['check'],{GOLDEN_SCENS:'',GOLDEN_MATCHES:'',GOLDEN_PAIRS:''})
if(failures.length)throw Error(failures.join('; '))
console.log('Architecture batch passed')
