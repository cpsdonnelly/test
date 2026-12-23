# Independent small position-collection run. Keep all related seats and both arms in one split.
import gzip,os,json,subprocess,pathlib,sys
root=pathlib.Path(sys.argv[1]);root.mkdir(exist_ok=False)
raw=root/'raw'; raw.mkdir(); games=[]
for scen in ['clash','fleet']:
 for mind in ['sharp','search']:
  env=dict(os.environ,MODES='std',SCENS=scen,MATCHES='gothic,incursion',WORKERS='1',SNAP=str(raw),SNAPRATE='1',SEARCH='8,4,3,1')
  subprocess.run(['nice','-n','10','node','sharpbench.mjs','compare',mind,'heur','1','freshEval22-'+scen],env=env,check=True,timeout=600)
for f in raw.glob('*.gz'):
 for l in gzip.open(f):games.append(json.loads(l))
assert len(games)==8 and all(g['snaps'] and g['scen'] in ['clash','fleet'] for g in games)
for g in games:
 if 'search' in g['minds']:
  assert g['lookahead']['picks']>0
  h,=[x for x in games if x['key']==g['key'] and x['side']==g['side'] and 'sharp' in x['minds']];assert all(g[k]==h[k] for k in ['lists','rules','ruleset','muster','caps','scen','code'])
subprocess.run(['node','learned/export.mjs',str(raw),str(root/'examples')],env=dict(os.environ,PILOT_RUN='freshSearch22',PER_GAME='0',HOLD='fleet'),check=True)
print('fresh games',len(games),'positions',sum(len(g['snaps']) for g in games))
