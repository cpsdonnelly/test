# Support plates, 20 December. +z = fore. y up. Hull dimensions taken from each elevation.
from porcelain import P,put,tile,pad,disc,lathe,tube,tr,np,Polygon,pi,cos,sin,Path,re,subprocess,concurrent
from contextlib import contextmanager
import json,sys
swatches=dict(keel='27313D',iron='495563',blue='627991',plate='8796A0',rib='ABB4B7',ivory='E6DBBE',gold='D2A050',bronze='996537',rust='964438',red='B53123',ink='0E1725',lamp='FFCC74',plasma='FF802F',coals='FF4214',glass='69DDE6',rock='282637',onyx='403952',violet='75508E',amethyst='D96FF8',jade='376C6F')
emit=dict(glass=[.08,.52,.67],lamp=[.9,.43,.11],plasma=[1.,.21,.02],coals=[.88,.045,.004],amethyst=[.69,.12,.91])
M={c:tr.visual.material.PBRMaterial(name=c,baseColorFactor=[*bytes.fromhex(hexval),255],metallicFactor=.6 if c in ['rib','gold','bronze','plate'] else .22,roughnessFactor=.24 if c in ['rock','onyx','violet'] else .45,emissiveFactor=emit.get(c,[0.,0.,0.])) for c,hexval in swatches.items()}
@contextmanager
def at(x=0,y=0,z=0,turn=0,scale=1,flip=False):
 before={c:len(v) for c,v in P.items()};t=tr.transformations.rotation_matrix(turn,[0,1,0]);t[:3,:3]*=np.array([1,-1 if flip else 1,1])*scale;t[:3,3]=[x,y,z]
 yield
 for c,v in P.items():
  for m in v[before.get(c,0):]:m.apply_transform(t)
def box(c,x,y,z,w,h,d,b=.65):
 b=min(b,.28*min(w,h,d));pts=[]
 for i in range(3):
  for a in [-1,1]:
   for u in [-1,1]:
    for v in [-1,1]:
     pts.append(np.array([x,y,z])+np.array([a,u,v])*(np.array([w,h,d])/2-b*(1-np.eye(3)[i])))
 put(c,tr.convex.convex_hull(np.array(pts)))
def beam(c,p,q,r,n=10):put(c,tr.creation.cylinder(r,segment=[p,q],sections=n))
def drum(c,y,h,r,t=None,n=16):lathe(c,0,y,0,[(0,r),(h,t if t is not None else r)],False,n)
def crown(h=19,r=5):
 drum('iron',0,h*.42,r,r*.84,8);drum('gold',h*.38,h*.08,r*1.09,n=8);drum('keel',h*.46,h*.16,r*.8,n=8);drum('lamp',h*.52,h*.055,r*.82,n=8);drum('rib',h*.62,h*.1,r,n=8);drum('bronze',h*.72,h*.28,r*.68,.18,8)
def gun(n=2):
 drum('bronze',0,1.2,4.5);box('iron',0,3,0,9,4,7,1);box('rib',0,5,0,8,1.35,6);box('gold',0,5.7,-1.5,7,.45,.9)
 for i in range(n):
  x=(i-(n-1)/2)*3.9;tube('keel',x,3,3,1.42,6,1.08,12);tube('plate',x,3,8,1.38,1.7,n=12);tube('ink',x,3,9.68,.91,.1,n=12)
def bay(x,y,z,w,h):
 box('bronze',x,y,z,w,h,3);box('ink',x,y,z+1.36,w-2,h-2,1);box('glass',x,y-h*.33,z+2,w-3,.7,.6);box('plate',x,y-h*.5,z+1,w+1,1,5)
