# Bilateral sculpted skull and cog. Forge-red lacquer, white half and bionic monocle.
from blackChoir import *
from copy import deepcopy
import hashlib
from shapely.geometry import Point
from shapely.affinity import scale
cruisers=[k+v for k in ('mlunar','mgothic','mdictator','mtyrant') for v in ('','Nova244')]
lights=[k+v for k in ('mendeavour','mdefiant','mendurance') for v in ('','Step251')]
bigs=dict(ark473='ark473',mretribution='retribution',forgeNova250='forgeNova250',moberon472='oberon',memperor472='emperor')
heavy='forgeNova forgeGladius forgeHunter'.split()
for c,v in dict(boneCog='F3E8CF',ironCog='515D68',blackCog='10131B',goldCog='DFA44F',redCog='A32A21').items():M[c]=tr.visual.material.PBRMaterial(name=c,baseColorFactor=[*bytes.fromhex(v),255],metallicFactor=.28,roughnessFactor=.46)
def stamp(x,y,z,r):
 for s in [-1,1]:
  with at(s*x,y,z,s*pi/2,scale=r/20):
   tube('blackCog',0,0,-6,19.5,7,n=40);tube('goldCog',0,0,.8,19.2,1.6,n=40);tube('blackCog',0,0,2.2,17.7,1,n=40)
   # A true cog silhouette with flat tooth tips and roots, split around the vertical.
   for a,c in [(0,'boneCog'),(pi,'ironCog')]:
    edge=[]
    for j in range(7):
     for t,q in [(0,15),(.23,15),(.26,19.8),(.74,19.8),(.77,15)]:
      u=a+(j+t)*pi/7;edge.append([sin(u)*q,cos(u)*q])
    edge.append([0,-15*cos(a)])
    for u in np.linspace(a+pi,a,23):edge.append([sin(u)*12,cos(u)*12])
    def emboss(c,poly,l,h,b=.27):
     pad(c,poly,l,h,b);P[c][-1].apply_transform(np.array([[1,0,0,0],[0,0,1,0],[0,1,0,0],[0,0,0,1]]))
    emboss(c,Polygon(edge),3,4.6)
   skull=Polygon([(-8,1),(-8,5),(-6,8),(-3,9.6),(3,9.6),(6,8),(8,5),(8,1),(7,-2),(5,-3),(4,-5),(4,-8),(-4,-8),(-4,-5),(-5,-3),(-7,-2)])
   emboss('boneCog',skull,3,5.2,.55)
   for d in [-1,1]:
    tube('blackCog',d*3.93,1.3,5.1,2.91,.8,n=12)
   tube('goldCog',4,1.3,5.8,2.3,.7,n=12);tube('redCog',4,1.3,6.4,1.6,.4,n=12)
   emboss('blackCog',Polygon([(0,-.5),(-1.68,-4.4),(1.68,-4.4)]),5.1,5.9,.13)
   for d in [-2,0,2]:block('blackCog',d,-7,5.3,.85,2.8,.65,.15)

def lance():
 with at(0,1.16,-.24,scale=.033):
  drum('ironCog',-14,17,15,14);drum('goldCog',3,2.5,14);block('blackCog',0,11,0,25,13,23,3);block('redCog',0,17,-1,24,4,21);block('boneCog',0,18,0,3,2,22)
  lathe('ironCog',0,11,9,[(0,6.4),(9,5.5),(14,4.3),(27,3.9)],True,20)
  for z,r in [(11,6.5),(16,6),(29,4.8),(34,4.7)]:tube('goldCog',0,11,z,r,2,n=20)
  tube('blackCog',0,11,36,3.45,.5,n=20)

def importbody(path):
 sc=tr.load('/workspace/'+path+'.glb',force='scene',process=False);return list(sc.dump())
def split(m,cut):
 # select entire connected rigid pieces; never shear a face on the cut
 m=m.copy();m.merge_vertices(merge_tex=True,merge_norm=True)
 for v in m.split(only_watertight=False):
  if cut(v):yield v

def keel(k):
 b=k.split('Nova244')[0][1:];nova='Nova244' in k
 if not nova or b in ['lunar','tyrant']:return importbody('ventral'+k[1:])
 # Reuse the complete original nova bow. A rigid part belongs forward of the collar by its far endpoint.
 bodies=[]
 for fore,key in [(False,b),(True,'lunarNova244')]:
  for m in importbody('ventral'+key):
   take=m.vertices[:,2]>3.48
   if take.all()==fore and take.any()==fore:bodies.append(m);continue
   if take.all() or not take.any():continue
   vv=list(split(m,lambda v:(v.bounds[1,2]>3.48)==fore))
   if vv:
    q=tr.util.concatenate(vv);q.visual=m.visual.copy();bodies.append(q)
 return bodies

def fit(k):
 P.clear()
 if k in heavy:
  import redEscort as escort
  escort.cog=lambda x,y,z,r:stamp(x,y,z,r*1.09)
  # never overwrite the three originals
  import inspect
  g=vars(escort).copy();exec(inspect.getsource(escort.base).replace("'/workspace/'+k","'/workspace/seal'+k"),g);return g['base'](k)
 if k in cruisers:
  bodies=keel(k);lance();stamp(1.18,.26,-5.33,.89);scaleFactor=.419/5.94795
 elif k in lights:
  bodies=importbody('six'+k);stamp(.063,.001,-.192,.0325);scaleFactor=1
 else:
  bodies=importbody('line12'+bigs[k]);scaleFactor=1
  stamp(.126,.027,-.635,.074)
 sc=tr.Scene();seen={}
 for m in bodies:
  mat=m.visual.material;c=mat.name
  if c not in seen:
   mat=deepcopy(mat)
   if c=='midnight':mat.baseColorFactor=[103,31,35,255]
   if c=='porcelain':mat.baseColorFactor=[213,199,171,255]
   if c=='iron':mat.baseColorFactor=[57,62,71,255]
   seen[c]=mat
  put(c,m)
 for c,v in P.items():
  if not v:continue
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=seen[c] if c in seen else M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(scaleFactor);path='/workspace/seal'+k+'.glb';sc.export(path);return (k,sc.extents.round(7).tolist(),path)
allSeals=cruisers+lights+list(bigs)+heavy
if __name__=='__main__':
 with cf.ProcessPoolExecutor(6) as pool:entries=list(pool.map(fit,allSeals))
 install(entries)
