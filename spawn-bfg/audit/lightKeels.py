from forgeKeels import f,np,tr,Path,pool,re,seal
keys='siluria dauntless dauntfish235 endeavour endurance defiant'.split()
def make(k):
 p=Path('/workspace/six'+k+'.glb');assert f.sha(p) in Path(k+'.js').read_text(),k
 sc=tr.load(p,process=False);ext=sc.extents.copy();mats={m.visual.material.name:m.visual.material for m in sc.geometry.values()}
 for c,v in f.parts.items():
  pts=np.array(v)*[.038,.041,.04]+[0,-.001,.024];m=tr.Trimesh(vertices=pts,faces=np.arange(len(pts)).reshape(-1,3),process=False);m.visual=tr.visual.TextureVisuals(material=mats[c]);sc.add_geometry(m)
 assert np.allclose(ext[[0,2]],sc.extents[[0,2]]) and sc.extents[1]>ext[1],k
 sc.apply_translation(-sc.bounds.mean(0));path='/workspace/lightKeel'+k+'.glb';sc.export(path);return k,sc.extents.round(7).tolist(),path
entries=list(map(make,keys));game=Path('game.js');g=game.read_text();a=g.index('const SIZES = {');s=g[a:]
for k,size,path in entries:
 s,n=re.subn(r'\b'+k+r':\s*\[[.0-9, ]+\]',k+':'+str(size),s);assert n==(2 if k=='dauntless' else 1),(k,n)
with pool.ThreadPoolExecutor(4) as p:urls=list(p.map(seal.store,entries))
for k,url in zip(keys,urls):Path(k+'.js').write_text("export const schema='bool',local=true,model='"+url+"'\n")
game.write_text(g[:a]+s)
