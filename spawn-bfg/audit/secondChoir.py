# Export all 16 class plates and Murder's refit together. Lengths are existing SIZES or old .8 fallback.
from carrion import *
from blackChoir import install,cf
keys='iconoclast infidel idolator havoc fanatic schismatic heretic inferno slaughter murder murderLance249 carnage devastation acheron hades hecate chulk96'.split()
lengths=[.4,.42,.44,.42,.68,.66,.66,.93,.8,.8,.8,.8,.8,.8,.8,.96,1.16]
def ship(k):
 P.clear()
 if k=='chulk96':hulk()
 elif k in fits:scythe(k)
 else:raider(k)
 sc=tr.Scene()
 for c,v in P.items():
  if not v:continue
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(lengths[keys.index(k)]/sc.extents[2]);path='/workspace/psalm'+k+'.glb';sc.export(path)
 return (k,sc.extents.round(7).tolist(),path)
if __name__=='__main__':
 with cf.ProcessPoolExecutor(5) as pool:entries=list(pool.map(ship,keys))
 install(entries)
