from ruinPlates import *
from archTraitors import traitor,killer
import concurrent.futures as cf
keys='despoiler despoilerFish249 desecrator desolator relictor repulsive retaliator retaliatorFish280 nephilim nephilimFish280 executor executorFish280 styx pk102'.split()
def buildShip(k):
 P.clear();b=k.split('Fish')[0]
 if b=='pk102':killer()
 elif b in ('retaliator','nephilim','executor'):traitor(k)
 else:swept(k)
 sc=tr.Scene()
 for c,v in P.items():
  if not v:continue
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(dict(despoiler=1.35,pk102=1.4,styx=.96,repulsive=.92,desolator=1.12,desecrator=1.13,relictor=1.13).get(b,1.03)/sc.extents[2]);path='/workspace/choir'+k+'.glb';sc.export(path)
 return (k,sc.extents.round(7).tolist(),path)
def store(e):return re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',e[2]],text=True))[0]
def install(entries):
 with cf.ThreadPoolExecutor(5) as pool:urls=list(pool.map(store,entries))
 game=Path('game.js');g=game.read_text();a=g.index('const SIZES = {')+len('const SIZES = {');b=g.index('const flightDirections',a);s=g[a:b]
 for (k,size,path),url in zip(entries,urls):
  s=re.sub('(?<![a-zA-Z0-9_])"?'+k+'"?:\\s*\\[[^]]+\\],?','',s);s=k+':'+str(size)+','+s;print(k,size)
  Path(k+'.js').write_text("export const schema='bool',local=true,model='"+url+"'\n")
 g=g[:a]+s+g[b:];game.write_text(g.replace('function supportArtSize(k){return [','function supportArtSize(k){return '+json.dumps([e[0] for e in entries])[:-1]+','))
if __name__=='__main__':
 with cf.ProcessPoolExecutor(5) as pool:entries=list(pool.map(buildShip,keys))
 install(entries)
