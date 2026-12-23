# Offline diagnostic, copied epoch only. No changes to gameplay or training.
import tempfile,shutil,subprocess,os,json,pathlib,collections
P=pathlib.Path
with tempfile.TemporaryDirectory() as d:
 shutil.copytree('/workspace/sharp210/src',d,dirs_exist_ok=True)
 f=P(d)/'game.js';t=f.read_text();assert t.count('G.gen1150=3;')==1
 f.write_text(t.replace('G.gen1150=3;', 'G.gen1150=Number(process.env.GROUND);').replace('G.last1150=G.turn;','G.testShots=(G.testShots||0)+1;G.last1150=G.turn;'))
 f=P(d)/'sharpbench.mjs';f.write_text(f.read_text().replace('key,side,scen,balance1338,','key,side,scen,atk:a.ATK(),shots:a.G.testShots||0,balance1338,'))
 data={}
 for n in [3,2,1,0]:
  r=subprocess.run(['node','sharpbench.mjs','compare','sharp','heur','8','DeadlineIndependent20'],cwd=d,env=dict(os.environ,NO_CHECKS='1',WORKERS='2',MATCHES='gothic,gothic incursion,incursion gothic,incursion incursion,gothic',SCENS='fan10416',GAMEDUMP='1',GROUND=str(n)),capture_output=True,text=True)
  assert not r.returncode,r.stderr[-1600:];rows={}
  for l in r.stderr.splitlines():
   if not l.startswith('GAME '):continue
   a=json.loads(l[5:]);assert a['scen']=='fan10416';i=a['atk'];res=a['result'];assert res.startswith(('SEAT','STALEMATE')),res
   rows[a['key'],a['side']]=(0 if res.startswith('STALEMATE') else 1 if int(res[4])==i else -1,a['vp'][i]-a['vp'][1-i],a['shots'],i,a['ships'])
  assert len(rows)==64;data[n]=rows;b=data[3];assert all(b[k][3]==v[3] for k,v in rows.items());print(n,collections.Counter(v[0] for v in rows.values()),'avg VP diff',sum(v[1] for v in rows.values())/64,'shots',sum(v[2] for v in rows.values()),'loss to win',sum(b[k][0]<0<v[0] for k,v in rows.items()),'win to loss',sum(b[k][0]>0>v[0] for k,v in rows.items()),flush=True)
