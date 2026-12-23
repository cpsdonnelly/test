from twinRaids import *
from nightHooks import keys
import concurrent.futures as cf
# side elevation: paired erect crescents around stepped central structure
# left is the prow, right aft. refit assignment inferred, uncaptioned.
def fit(m):
 P.clear();war=m&4;long=m&2;k=keys[m+17]
 tile('gun',0,7,115,91,-10,10,9,1.5)
 for j,w in enumerate([68,47,26]):tile('sun',0,4,w,w,10+j*8,18+j*8,2,1)
 for s in S:
  def pt(y,z,d=0):return [s*(62+.225*y+d),y,z]
  def p(t,u,d):
   a=t*2.14;r=47+u*(62-34*t*t);return pt(r*sin(a),r*cos(a)-47,d)
  v=[];faces=[]
  for j in range(65):
   t=j/32-1
   for u,d in [(0,-5),(.05,-8),(.95,-8),(1,-5),(1,5),(.95,8),(.05,8),(0,5)]:v.append(p(t,u,d))
   if j:
    for i in range(8):
     a=(j-1)*8+i;b=(j-1)*8+(i+1)%8;faces.extend([[a,b,a+8],[b,b+8,a+8]])
  for i in range(1,7):faces.extend([[0,i+1,i],[512,512+i,513+i]])
  mesh=tr.Trimesh(v,faces);mesh.fix_normals();put('nickel',mesh)
  box('iron',s*49,0,24,19,23,44,3)
 # forward lightning housing
 tile('iron',0,82,34,74,-14,14,4,1.8)
 for s in S:
  tube('carbon',s*9,0,120,8,14);tube('lit',s*9,0,127,5,2)
  if war:
   hull('gun',[[x,y,z] for x in [-17,17] for y,z in [(0,108),(s*27,137),(s*27,156),(0,156)]])
   box('nickel',0,s*17,142,38,6,27)
 # paired stepped stern booms
 for s in S:
  x=32*s;end=202 if long else 181
  box('carbon',x,0,-92,22,14,124);box('nickel',x,3,-71,26,15,63)
  if long:box('iron',x,0,-98,35,36,33,4)
  box('gun',x,-6,-139,29,19,69)
  box('carbon',x,-6,-(end+150)/2,21,12,end-150,2)
  if war:
   hull('nickel',[[x+i*w,y,z] for y,w in [(-11,8),(-65,13)] for z in [-154-w,-124+w] for i in S])
   for y in [-66]:box('gun',x,y,-139,30,6,67)
   box('gold',x,-64,-139,31,2,62)
 # combined dorsal emitter if both conversions
 if m&3:
  r=9 if m&3==3 else 6
  box('gun',0,13,59,2*r+7,22,35);tube('iron',0,22,78,r+2,47);tube('gold',0,22,100,r+3,5);tube('opal',0,22,104,r,6)
 sc=tr.Scene()
 for c,v in P.items():
  mesh=tr.util.concatenate(v);mesh.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(mesh,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(.64/max(sc.extents));path='/workspace/hook'+k+'.glb';sc.export(path);return k,sc.extents.round(7).tolist(),path
if __name__=='__main__':
 with cf.ProcessPoolExecutor(4) as pool:install(list(pool.map(fit,range(1,8))))
