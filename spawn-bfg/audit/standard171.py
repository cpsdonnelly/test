"""Offline only. Never alter the active trainer or launch before final adoption."""
import json,os,pathlib,subprocess,shutil
if not __debug__:raise RuntimeError("gates require assertions")
P=pathlib.Path
run=P('../sharpRoles1001'); ledger='sharp-mix.ndjson'
rows=list(map(json.loads,(run/ledger).read_text().splitlines()))
assert len(rows)==1000 and len((run/(ledger+'.checks')).read_text().splitlines())==100,'waiting for complete run'
h=json.loads((run/'mix.holdout').read_text().splitlines()[-1]);assert h['baseline']=='frozen copy' and h['adopt'] is True
assert h['weights']==rows[-1]['weights']==json.loads((run/'adoptedMix.json').read_text())
assert json.loads((run/(ledger+'.opp')).read_text())==json.loads((run/'sharp922.ndjson').read_text().splitlines()[-1])['weights']
# Reuse the validated role-aware harness for muster, paired seats and scoring,
# but take every gameplay file from the then-current build and use untouched seeds.
folder=run/'standard171'
folder.mkdir(exist_ok=False)
for src in P('.').glob('*.js'):shutil.copy2(src,folder/src.name)
for suffix in ('','.opp','.checks'):shutil.copy2(run/(ledger+suffix),folder/(ledger+suffix))
src=(run/'trainerRandom.mjs').read_text()
for old,new in [('blindRoles1001','blindStandard171'),('a.newGame();await a.scenarioPhase();','a.newGame();a.G.mode=0;await a.scenarioPhase();if(a.G.mode)throw Error("not Standard");')]:
 assert src.count(old)==1
 src=src.replace(old,new)
(folder/'standard.mjs').write_text(src)
env={**os.environ,'OPP':'mix','MATCHES':'random:100','SHARP922':'1','VARIED':'1','SCENS':'all','WINW':'3','WORKERS':'4','SNAP':''}
with (folder/'retest.txt').open('x') as out:subprocess.run(['node','standard.mjs','holdout','20',ledger],cwd=folder,env=env,stdout=out,check=True)
result=json.loads((folder/'retest.txt').read_text().splitlines()[-1]);assert result.pop('weights')==h['weights'] and result['baseline']=='frozen copy';print(result)
