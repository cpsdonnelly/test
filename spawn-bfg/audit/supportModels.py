from voidFoundry import *
import highOrbitPlates as orbit, convoyPlates as convoy
ships=dict(bulk500=.77,clip500=.5,armed500=.48,transport=.36,sysesc=.42,fire503=.47,escort501=.59)
widths=dict(**ships,dormant490=1,blackstone=.62,station504=.57,dock504=.57,wplat=.30,lplat=.30,otorp=.30)
def craft(k):
 P.clear();(convoy if k in ships else orbit).make(k);scene=tr.Scene()
 for c,parts in P.items():
  m=tr.util.concatenate(parts);m.remove_unreferenced_vertices();m.unmerge_vertices();m.visual=tr.visual.TextureVisuals(material=M[c]);scene.add_geometry(m,geom_name=c)
 scene.apply_translation(-scene.bounds.mean(axis=0));scene.apply_scale(widths[k]/(scene.extents[2] if k in ships else max(scene.extents[0],scene.extents[2])))
 path='/workspace/'+k+'.glb';scene.export(path,include_normals=True)
 size=[round(float(v),7) for v in scene.extents]
 url=re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',path],text=True))[0]
 print(k,size,url,flush=True);return url,size
if __name__=='__main__':
 with concurrent.futures.ProcessPoolExecutor(5) as workers:results=dict(zip(widths,workers.map(craft,widths)))
 Path('/tmp/supportValues.json').write_text(json.dumps(results))
 p=Path('game.js');s=p.read_text()
 for k,(url,size) in results.items():
  if k in ['dock504','station504']:s=s.replace('const SIZES = {','const SIZES = {'+k+':'+str(size)+',')
  else:
   s,n=re.subn(r'\b'+k+r': *\[[0-9.]+, *[0-9.]+, *[0-9.]+\]',k+':'+str(size),s);assert n==1,(n,k)
 s=s.replace('const skin=yard253(s),size=',"const skin=s.dockStation?(s.dockRole==='dock'?'dock504':'station504'):yard253(s),size=")
 s=s.replace("s.dockStation?{yards:s.dockRole==='dock'?1:2}","s.dockStation?draw253(s.dockRole==='dock'?'dock504':'station504')").replace('s.dockStation?[.57,.5,.57]',"s.dockStation?SIZES[s.dockRole==='dock'?'dock504':'station504']")
 s=s.replace('m.yard===1||m.yard===2?{yards:m.yard}',"m.yard===1||m.yard===2?draw253(m.yard===1?'dock504':'station504')").replace('size: m.size, rotation: [0, 0, 0]','size: m.yard===1||m.yard===2?SIZES[m.yard===1?\'dock504\':\'station504\']:supportArtSize(m.cls)||m.size, rotation: [0, 0, 0]')
 cats=json.dumps(list(widths));s=s.replace('const SIZES = {','function supportArtSize(k){return '+cats+'.includes(k)?SIZES[k]:null}\nconst SIZES = {')
 for k,(url,size) in results.items():Path(k+'.js').write_text("export const schema='bool',local=true,model='"+url+"'\n")
 p.write_text(s)
