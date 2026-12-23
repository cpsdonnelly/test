# Check data once across files, retaining both sides and both methods.
import gzip,json,os,pathlib,tempfile,subprocess
raw=pathlib.Path('../learnFresh22/raw')
games=[json.loads(l) for f in sorted(raw.glob('*.gz')) for l in gzip.open(f)]
with tempfile.TemporaryDirectory() as d:
 root=pathlib.Path(d); src=root/'in';src.mkdir()
 def put(name,rs):
  with gzip.open(src/(name+'.ndjson.gz'),'wt') as f:
   for r in rs:print(json.dumps(r),file=f)
 def run(name):
  return subprocess.run(['node','learned/export.mjs',str(src),str(root/name)],env=dict(os.environ,PILOT_RUN='freshSearch22',PER_GAME='0',HOLD='fleet'),capture_output=True,text=True)
 put('a',games);put('b',games[::-1]);p=run('unique');assert not p.returncode,p.stderr
 m=json.loads((root/'unique/meta.json').read_text());assert m['duplicates']==8 and m['games']==8 and m['positions']==158
 assert len((root/'unique/pilots.ndjson').read_text().splitlines())==8
 put('c',[dict(games[0],vp=[1001,1002])]);p=run('conflict');assert p.returncode and 'conflicting recording' in p.stderr and not (root/'conflict/meta.json').exists(),p.stderr
 print('8 duplicates ignored, 8 distinct retained, inconsistent copy rejected')
