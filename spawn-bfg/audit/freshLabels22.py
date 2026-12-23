# Read actual exported labels rather than trusting the exporter's counters.
import gzip,json,struct,pathlib,subprocess,tempfile,os
raw=pathlib.Path('../learnFresh22/raw')
with tempfile.TemporaryDirectory() as d:
 out=pathlib.Path(d)
 subprocess.run(['node','learned/export.mjs',str(raw),d],env=dict(os.environ,PILOT_RUN='freshSearch22',PER_GAME='0',HOLD='fleet'),check=True)
 meta=json.loads((out/'meta.json').read_text()); assert meta['pilotSource']=='freshSearch22'
 labels=list(map(json.loads,(out/meta['pilotFile']).read_text().splitlines()))
 games=[json.loads(l) for f in sorted(raw.glob('*.gz')) for l in gzip.open(f)]
 assert len(labels)==len(games)==8
 counts={};seen=set()
 for name in meta['splits']:
  path=out/name; results=(path/'result.u8').read_bytes();glob=(path/'glob.f32').read_bytes()
  ids=list(struct.iter_unpack('<I',(path/'game.u32').read_bytes()));assert len(ids)==len(results)
  for row,(i,) in enumerate(ids):
   g=games[i];p=labels[i];k=counts.get(i,0);counts[i]=k+1
   assert p['game']==i and p['key']==g['key'] and p['teams']==g['minds'] and p['side']==g['side']
   assert p['positions'][k]==k and p['after'][k]==g['snaps'][k]['after']
   assert name==('holdout' if g['scen']=='fleet' else 'train')
   a=1-p['after'][k];actor=g['minds'][a];seen.add(actor)
   expected=[float(m==g['minds'][s]) for s in [a,1-a] for m in ['sharp','heur','search']]
   assert list(struct.unpack_from('<6f',glob,4*(row*meta['GLOB_N']+7)))==expected
   assert results[row]==(1 if 'STALEMATE' in g['result'] else 0 if g['result'].startswith('SEAT'+str(a)+' WINS') else 2)
 assert all(counts[i]==len(g['snaps']) for i,g in enumerate(games))
 print(seen,sum(counts.values()))
