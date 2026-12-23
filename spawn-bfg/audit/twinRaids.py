from harvest import *
for c,v in dict(silver='AFBABD',nickel='78888A',carbon='232A30',gun='465259',lit='71FF99').items():M[c]=tr.visual.material.PBRMaterial(name=c,baseColorFactor=[*bytes.fromhex(v),255],metallicFactor=.48,roughnessFactor=.35,emissiveFactor=[.08,.87,.16] if c=='lit' else [0.,0.,0.])
def raider(j):
 P.clear();name='jackal' if j else 'dirge';a=32 if j else 3;b=117 if j else 95
 # coordinates from aft. Hollow the bow between two convergent horns.
 def crown(x,z,w,h,up=1):
  def section(r,y):return [[x+i*r,up*y,z+k*r] for i in S for k in S]
  for i in range(5):
   f=i/5;g=(i+1)/5
   hull('gun' if i%2 else 'nickel',section(w*(1-f),9+h*f)+section(w*(1-g)+.18,9+h*g))
  rod('lit',[x,up*(8+h),z],[x,up*(11+h),z],1,.48)
  rod('silver',[x,up*(10+h),z],[x,up*(11+h+w*.99),z],.68,.06)
 tile('carbon',0,23,57,45,-10,10,10,1.4)
 for s in S:
  def beam(c,z,t,x,X,w,W,h,H):hull(c,[[s*(l+r*u),i*y,k] for k,l,r,y in [(z,x,w,h),(t,X,W,H)] for u in S for i in S])
  beam('nickel',1,39,8,31,8,14,10.5,10.5)
  beam('carbon',37,b+46,29,32,13,9,9,7)
  # raised round aft shields against dark rings
  for z in [14,28]:
   x=16+(z-1)*29/38
   for c,d,r in [('carbon',1.2,7.5),('silver',2.1,6.5),('gun',2.7,5),('lit',3.1,2.75)]:
    rod(c,[s*(x+d-1),0,z-.76*(d-1)],[s*(x+d),0,z-.76*d],r,r*.91,16)
  if j:
   beam('nickel',38,94,31,41,14,12,11,11)
   for z in [52,76]:
    for c,w,d in [('carbon',7,.9),('silver',5.7,2)]:hull(c,[[s*(45+(k-38)/7+v),y,k] for v in [d-1.3,d] for k,y in [(z-w-2,6),(z+w-3,6),(z+w+2,-6),(z-w+3,-6)]])
  start=94 if j else 39;x=41 if j else 31
  beam('gun',start,b+45,x,30,12,9,9,9)
  beam('carbon',b+42,b+73,30,24,8,6,7,6)
  beam('nickel',b+43,b+47,30,29,10,10,9.4,9.4)
  for z in [b+53,b+65]:rod('carbon',[s*(38-(z-b-47)*.25),0,z],[s*(39-(z-b-47)*.25),0,z],2.2)
  rod('lit',[s*24,0,b+72],[s*24,0,b+73.4],3.3)
  def line(u,y,d):return [s*((x+12)*(1-u)+39*u+d),y,start+4+u*(b+37-start)]
  path=[(0,0),(.18,0),(.22,-2.7),(.34,-2.7),(.39,2),(.59,2),(.64,-1),(.84,-1),(.89,2),(1,2)]
  for c,r,d in [('carbon',3.6,0),('silver',2.68,1.3),('lit',.81,3.56)]:bow(c,[line(u,y,d) for u,y in path],r,n=8)
  for u in [.09,.49,.77]:
   X,Y,Z=line(u,0,-10);tile('carbon',X,Z,9,8,8.8,10,1,.4);tile('lit',X,Z,6,2,9.9,10.3,1,.1)
  crown(s*24,34,10,12);crown(s*22,34,10,9,-1)
  crown(s*31,b+14,6,5)
  if j:
   crown(s*36,70,12,15);crown(s*36,70,10,10,-1);crown(s*40,89,6,7)
 crown(0,18,14,16 if j else 11)
 if j:
  tile('gun',0,53,47,46,-8,9,8,1);crown(0,50,17,17)
  for c,r,h in [('silver',10,-8),('carbon',8,-9),('lit',6,-10),('carbon',4,-11)]:rod(c,[0,h+1,52],[0,h-1,52],r,n=20)
 sc=tr.Scene()
 for c,v in P.items():
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale((.42 if j else .38)/sc.extents[2]);path='/workspace/'+name+'.glb';sc.export(path);return name,sc.extents.round(7).tolist(),path
if __name__=='__main__':install([raider(True),raider(False)])
