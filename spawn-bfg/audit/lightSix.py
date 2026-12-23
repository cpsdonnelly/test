import trimesh as t,numpy as np,re,subprocess,concurrent.futures
from pathlib import Path
base=t.load('/workspace/raisedtyrant.glb');mats={m.visual.material.name:m.visual.material for m in base.geometry.values()};red=next(m for m in t.load('/workspace/retrotyrant.glb').geometry.values() if m.visual.material.name=='crimson');red.merge_vertices(merge_tex=True,merge_norm=True)
keys='siluria dauntless dauntfish235 endeavour endurance defiant mendeavour mendurance mdefiant mendeavourStep251 menduranceStep251 mdefiantStep251'.split()
nav,iron,gold,white,lit,cold='midnight iron brass porcelain lantern cold'.split()
def build(k):
 forge=k.startswith('m');step='Step' in k;bay='defiant' in k;lance='endurance' in k;daunt=k.startswith('daunt');parts={}
 def put(c,u):parts.setdefault(c,[]).append(u)
 def box(c,x,y,z,w,h,d):
  pts=np.array([[i,j,l] for i in [-1,1] for j in [-1,1] for l in [-1,1]]);put(c,t.convex.convex_hull(np.vstack([pts*([w/2,h/2,d/2]-q) for q in np.eye(3)*min(.028,min(w,h,d)*.22)])).apply_translation([x,y,z]))
 def tube(c,x,y,z,r,d,axis=2):put(c,t.creation.cylinder(r,d,sections=24).apply_transform(t.geometry.align_vectors([0,0,1],np.eye(3)[axis])).apply_translation([x,y,z]))
 def select(m,mask):
  u=t.Trimesh(m.vertices.copy(),m.faces[mask],process=False);u.remove_unreferenced_vertices();return u
 count=0
 for m in base.geometry.values():
  c=m.visual.material.name
  if c in ['crimson','bore']:continue
  # Bow trim is replaced by courses following the new skin.
  if c==gold:
   m=select(m,m.triangles[:,:,2].min(1)<3.43)
  x,y,z=m.triangles_center.T;short=np.ptp(m.triangles[:,:,2],axis=1)<1.01
  slot=short&(z> -3.33)&(z<2.91)
  drop=slot&(z>-.99)&(z<.57)
  drop|=slot&(abs(x)>.69)&(abs(y)<.54)
  u=select(m,~drop);v=u.vertices;v[:,2]+=np.clip((-v[:,2]+2.91)*.5,0,3.12)+np.clip((-v[:,2]+.57),0,1.56)*.5
  # Replace the conical finials in full before resizing the chapel.
  if c==nav:
   a=u.triangles
   caps=(abs(a[:,:,0]).min(1)>.69)&(a[:,:,1].min(1)>1.07)&(a[:,:,1].max(1)<1.81)&(a[:,:,2].max(1)<-.34)&(a[:,:,2].min(1)>-2.5)
   if caps.any():u=select(u,~caps);v=u.vertices
  # Compact the chapel above the engine plinth, retaining its windows and paired towers.
  xx,yy,zz=v.copy().T
  chapel=(zz> -2.68)&(zz<.4)&(yy>1.59)&(abs(xx)<1.02)
  # Deck runs into the original bridge plinth. Leave the plinth and its cap full size.
  chapel &= ~np.isclose(yy,1.705,atol=.001)
  if c==white:chapel[:]=False
  v[chapel,0]*=.72
  v[chapel,2]=-1.13+(zz[chapel]+1.13)*.63
  v[chapel,1]=1.75+(yy[chapel]-1.75)*.60
  if c==gold:
   mast=(zz<-3.98)&(zz>-4.11)&(yy>1.54);v[mast,1]=1.54+(yy[mast]-1.54)*.64
  # Remove the three complete inherited step solids, not the deck beneath.
  a=u.triangles
  if c in (nav,gold):
   mask=(a[:,:,2].min(1)>.455)&(a[:,:,2].max(1)<1.38)&(a[:,:,1].min(1)>1.155)&(abs(a[:,:,0]).max(1)<.505)
   if mask.any():u=select(u,~mask);v=u.vertices
  if c==nav:count+=((v[:,0]>1.25)&(v[:,2]>-1.77)&(v[:,2]<2.91)).sum()
  put('crimson' if forge and c==white else c,u)
 for sign in [-1,1]:
  for j in range(4):
   mid=-.577-j*.5616
   pts=[]
   for y,lo,hi,w in [(1.085,.687,1.118,.202),(1.175,.687,1.118,.202),(1.63,.641,.761,.151),(1.68,.641,.745,.151)]:
    for x,d in [(lo,-w),(hi-.035,-w),(hi,-w+.035),(hi,w-.035),(hi-.035,w),(lo,w)]:pts.append([sign*x,y,mid+d])
   put(nav,t.convex.convex_hull(np.array(pts)))
 # XR Navy, plates 6967-70 and 6959. Trace a solid of changing cross-section
 # from the keel upwards, lofting the cheeks into a curved cutwater.
 fast=daunt or k=='siluria'
 def point(y,x,back):
  u=(y+.842)/1.76
  if fast:
   tip=5.663-1.315*(1-(1-u)**1.85)
  else:
   tip=5.633-.856*(1-(1-u)**2.8)+.52*u**7
  w=.96-.127*u
  return [x*w,y,3.525+(tip-3.525)*back]
 def course(c,a,b,lip=1):
  xx=[(0,1),(.25,.986),(.51,.935),(.76,.85),(.944,.723),(1,.535),(1,.031),(.925,-.037),(0,-.037)]
  xx+= [(-x,f) for x,f in xx[-2:0:-1]]
  levels=np.linspace(a,b,1+max(1,int(np.ceil((b-a)*22))))
  verts=[];faces=[];n=len(xx)
  for j,y in enumerate(levels):
   for i,(x,f) in enumerate(xx):
    verts.append(point(y,x*lip,f*lip))
    if j:
     p=j*n+i;q=j*n+(i+1)%n;faces.extend([[p-n,q-n,p],[p,q-n,q]])
  for i in range(1,n-1):
   end=n*(len(levels)-1);faces.extend([[0,i+1,i],[end,end+i,end+i+1]])
  m=t.Trimesh(verts,faces,process=False);m.fix_normals()
  if c=='crimson' and not step and k not in ['siluria','dauntless']:
   torps=[(x,y,.107) for y in [-.43,-.128,.174] for x in [-.204,.204]] if daunt else [(x,-.246,.138) for x in [-.531,.531]]
   holes=[t.creation.cylinder(r,2.58,sections=32).apply_translation([x,y,5.26]) for x,y,r in torps]
   m=m.difference(holes,engine='manifold');X,Y,Z=m.triangles_center.T
   mask=(Z>3.965)&(abs(m.face_normals[:,2])<.003)|np.isclose(Z,3.97,atol=.001)
   mask&=np.logical_or.reduce([np.hypot(X-x,Y-y)<r+.0005 for x,y,r in torps])
   assert mask.sum()>100
   put('bore',select(m,mask));m=select(m,~mask)
  put(c,m)
 course(gold,-.842,-.764,1.018);course('crimson',-.764,.821);course(gold,.821,.918,1.019)
 # Swept fin on the cathedral prow, otherwise a squared overhanging eagle's beak.
 if fast:
  for sign in [-1,1]:
   pts=[]
   for y in np.linspace(-.767,.826,15):
    for x,f in [(.749,.86),(.803,.836)]:
     pts.append(np.array(point(y,x*sign,f)))
   for a,b in zip(pts[:-2],pts[2:]):
    put(gold,t.creation.cylinder(.019,segment=[a,b],sections=8))
 else:
  box(gold,0,.871,5.103,.426,.115,.49)
  put(gold,t.convex.convex_hull(np.array([[x,y,z] for x in [-.092,.092] for y,z in [(.946,5.21),(.88,5.37),(.72,5.435),(.783,5.186)]])))
 # Side panel sits below the bridge supports and finishes aft of the gun run.
 for side in [-1,1]:
  if not daunt:
   box(nav,side*1.025,.035,-1.361,.27,1.447,3.052)
   box(iron,side*1.155,.035,-1.361,.041,1.27,2.92)
   box(nav,side*1.179,.035,-1.361,.02,1.084,2.73)
   trim='crimson' if forge else white
   for y in [-.64,.704]:box(gold,side*1.171,y,-1.361,.062,.052,3.004)
   for z in [-2.834,.105]:box(trim,side*1.173,.035,z,.063,1.341,.107)
   def stripe(y,h,z1,z2,c):
    pts=[[x*side,t,z-(t-.035)*.47] for x in [1.176,1.222] for t in [y-h/2,y+h/2] for z in [z1,z2]]
    put(c,t.convex.convex_hull(np.array(pts)))
   for y in [-.313,.035,.383]:stripe(y,.233,-2.207,-.572,trim)
   stripe(.035,.945,-.497,-.35,gold)
  else:
   for z in [-.226,-.704,-1.182,-1.66,-2.138,-2.616]:
    box(iron,side*.976,.02,z,.217,1.11,.389)
    box(nav,side*1.071,.02,z,.06,.882,.3)
    tube(gold,side*1.102,.02,z,.081,.039,0)
   box(gold,side*1.046,-.521,-1.416,.048,.048,2.87)
 if not bay and not lance:
  for side in [-1,1]:
   for j in range(6):
    z=2.715-j*.39
    box(nav,side*.8475,0,z,.245,1.032,.355);box(gold,side*.966,.033,z,.056,.614,.28);box(iron,side*1,.033,z,.072,.526,.24);box(gold,side*1,.46,z,.044,.055,.33);box(lit,side*.983,-.395,z,.034,.032,.12)
    tube(nav,side*1.104,.033,z,.093,.39,0);tube(iron,side*1.268,.033,z,.102,.066,0);tube(cold,side*1.303,.033,z,.068,.01,0)
 if bay or lance:
  for s in [-1,1]:
   for j in range(6):
    z=2.715-j*.39;box(nav,s*.85,0,z,.3,1.03,.355);box(gold,s*1.01,.43,z,.06,.064,.325)
    if bay:
     box(iron,s*1.01,-.035,z,.085,.68,.335);box(cold,s*1.057,-.035,z,.04,.54,.28);box(white,s*1.12,-.315,z,.25,.047,.32);box(lit,s*1.09,.185,z,.042,.039,.215)
    elif j in [1,4]:
     for x,r,d,c in [(1,.33,.19,iron),(1.12,.242,.12,gold),(1.31,.135,.34,nav),(1.46,.156,.1,white),(1.52,.09,.04,cold)]:tube(c,s*x,0,z,r,d,0)
    else:
     for i in range(3):box(iron,s*1.012,-.24+i*.21,z,.057,.086,.23)
 if daunt:
  if k=='dauntless':
   # Fit Lunar's nova silhouette below the ram; preserve existing hull scale.
   ref=t.load('/workspace/raisedlunarNova244.glb');scale=.7*.419/ref.extents[1]
   for m in ref.geometry.values():
    a=m.triangles
    take=(abs(a[:,:,0]).max(1)<.49)&(a[:,:,1].max(1)<-.65)&(a[:,:,2].min(1)>3.20)
    if not take.any():continue
    u=select(m,take);u.apply_translation([0,.95,-5.505]);u.apply_scale(scale/np.array([.27051/5.12,.058,.33639071/5.854]));u.apply_translation([0,-1.032,5.59]);put(m.visual.material.name,u)
   tube(cold,0,-1.032,5.59+2.02*scale/(.33639071/5.854),.094,.019)
 else:
  # Seat on the broad flat foredeck, not out over the sloping prow.
  def mount(z,deck,lance):
   r=.309 if lance else .36
   tube(iron,0,deck+.031,z,r,.078,1)
   tube(gold,0,deck+.077,z,r*.94,.033,1)
   tube(nav,0,deck+.104,z,r*.89,.05,1)
   y=deck+.222
   box(nav,0,y,z,1.9*r,.235,1.55*r)
   box(iron,0,y+.104,z-.026,1.69*r,.06,1.23*r)
   for i in ([0] if lance else [-1,1]):
    x=i*.15;f=z+r*.69
    for offset,radius,depth,c in [(.04,.105,.16,iron),(.115,.102,.04,gold),(.292,.068,.33,white if lance else iron),(.35,.079,.04,gold if lance else nav),(.494,.084,.1,nav),(.535,.086,.03,gold),(.551,.06,.009,cold if lance else 'bore')]:
     if not lance and offset==.35:continue
     tube(c,x,y,f+offset,radius,depth)
  mount(2.36,1.174,False)
  if step:
   tube(nav,0,1.381,.918,.225,.44,1)
   mount(.918,1.59,True)
 if not daunt and k!='siluria':
  # Only whole main drive parts extend past the wing tips. Keep every z coordinate.
  for c,ms in parts.items():
   for m in ms:
    v=m.vertices;pick=(v[:,2]<-5.94)|((v[:,2]>-4.54)&(v[:,2]<-4.50)&(abs(v[:,0])<1.22)&(c==nav))
    if not pick.any():continue
    while True:
     hit=pick[m.faces].any(axis=1);n=pick.sum();pick[m.faces[hit]]=True
     if n==pick.sum():break
    assert v[pick,2].max()<-4.49 and abs(v[pick,0]).max()<1.23
    before=v.copy();x,y,z=before[pick].T
    v[pick,0]=np.sign(x)*.461+(x-np.sign(x)*.6245)*.716
    top=y>.262
    v[pick,1]=np.where(top,.921,-.295)+(y-np.where(top,1.0595,-.5345))*.716
    assert np.array_equal(v[~pick],before[~pick]) and np.array_equal(v[:,2],before[:,2])
    assert abs(v[pick,0]).max()<.9 and v[pick,1].min()>-.76 and v[pick,1].max()<1.41
 else:
  # Five 25cm drives. Keep the original outer tangents, including at the collars.
  bank=[]
  for c,ms in parts.items():
   for m in ms:
    v=m.vertices;pick=(v[:,2]<-5.94)|((v[:,2]>-4.54)&(v[:,2]<-4.50)&(abs(v[:,0])<1.22)&(c==nav))
    if not pick.any():continue
    while True:
     hit=pick[m.faces].any(axis=1);n=pick.sum();pick[m.faces[hit]]=True
     if n==pick.sum():break
    assert v[pick,2].max()<-4.49 and abs(v[pick,0]).max()<1.23
    bank.append((c,m,pick,hit))
  old=np.vstack([m.vertices[pick] for c,m,pick,hit in bank]);lo=old.min(0);hi=old.max(0);center=(lo+hi)/2
  shrink=.84
  for c,m,pick,hit in bank:
   v=m.vertices;before=v.copy()
   clone=select(m,hit&(m.triangles_center[:,0]>0)&(m.triangles_center[:,1]>center[1]))
   assert clone.bounds[0,0]>0 and clone.bounds[0,1]>center[1]
   # Transform from the original upper starboard axis, not its inboard edge.
   clone.vertices[:,:2]=center[:2]+(clone.vertices[:,:2]-[.6245,1.0595])*shrink
   put(c,clone)
   wall=np.where(v[pick,:2]>center[:2],hi[:2],lo[:2]);v[pick,:2]=wall+(v[pick,:2]-wall)*shrink
   assert np.array_equal(before[~pick],v[~pick]) and np.array_equal(before[:,2],v[:,2])
   assert np.linalg.norm(v[pick,:2]-center[:2],axis=1).min()>np.linalg.norm(clone.vertices[:,:2]-center[:2],axis=1).max()+.035
  new=np.vstack([m.vertices[pick] for c,m,pick,hit in bank]);assert np.allclose([lo,hi],[new.min(0),new.max(0)])
 sc=t.Scene()
 for c,ms in parts.items():
  m=t.util.concatenate(ms);m.visual=t.visual.TextureVisuals(material=mats[c]);sc.add_geometry(m,geom_name=c)
 if k=='dauntless':
  sc.apply_scale([.27051/5.12,.058,.33639071/5.854]);assert np.allclose(sc.extents[:2],[.27051,.2819467]);assert abs(sc.bounds[1,2]-5.59*.33639071/5.854-2.02*scale)<.001
 else:sc.apply_scale([.75*.36068/sc.extents[0],.058,.63*1.15421/sc.extents[2]]);assert abs(sc.extents[2]-.7271523)<1e-6
 path='/workspace/six'+k+'.glb';sc.export(path);print(k,sc.extents,count,flush=True);return path,sc.extents

import sys
if 'five' in sys.argv:keys=keys[:3]
if 'inboard' in sys.argv:keys=keys[3:]
if 'prow' in sys.argv:keys=['dauntless']
with concurrent.futures.ProcessPoolExecutor(4) as pool:res=dict(zip(keys,pool.map(build,keys)))
def upload(k):return re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',res[k][0]],text=True))[0]
with concurrent.futures.ThreadPoolExecutor(4) as pool:urls=dict(zip(keys,pool.map(upload,keys)))
p=Path('game.js');src=p.read_text()
for k in keys:
 Path(k+'.js').write_text("export const schema='bool',local=true,model='"+urls[k]+"'\n")
 if 'Step' not in k:src=re.sub(r'\b'+k+r':\s*\[[.0-9, ]+\]',k+':['+','.join(str(round(v,7)) for v in res[k][1])+']',src)
p.write_text(src)
