# Use the approved Avenger as a rib kit. Geometry coordinates: +Z bow, +Y up.
import trimesh as t,numpy as np,subprocess,re,concurrent.futures,copy
from pathlib import Path
cache={}
def load(key):
 if key not in cache:cache[key]=t.load('/workspace/'+key+'.glb')
 return cache[key]
base=load('retroavenger396');mats={m.visual.material.name:m.visual.material for m in base.geometry.values()}
nav,iron,gold,white,red,lit,cold='midnight iron brass porcelain crimson lantern cold'.split()
# centre seam between stations 4 and 5
seam=-.21
fits={'retribution':('G'*6,'G'*6,9,'L'),'emperor':('GGHHHH','GGHHHH',0,'C'),'oberon':('GGLLHH','GGLLHH',0,'C'),'victoryHull247':('L'*6,'L'*6,-1,'M'),'victoryFish250':('L'*6,'L'*6,9,'M'),'apocalypse':('L'*6,'L'*6,-1,'M'),'victis353':('L'*6,'G'*6,6,''),'ark473':('GGGGLL','GGGGLL',-1,'L'),'forgeNova250':('G'*6,'G'*6,-1,'L')}
alias={'astra354':'emperor','memperor472':'emperor','moberon472':'oberon','mretribution':'retribution'}
def build(k,fit):
 upper,lower,prow,top=fit;parts={};source=load('boresavenger396Fish280') if prow==6 else base
 def put(c,m):parts.setdefault(c,[]).append(m)
 def box(c,x,y,z,w,h,d,b=.024):
  b=min(b,w*.22,h*.22,d*.22);a=np.eye(3)*b;pts=np.array([[i,j,l] for i in [-1,1] for j in [-1,1] for l in [-1,1]])
  vs=np.vstack([pts*([w/2,h/2,d/2]-q) for q in a]);put(c,t.convex.convex_hull(vs).apply_translation([x,y,z]))
 def tube(c,x,y,z,r,length,axis=2,r2=None):
  o=t.creation.cylinder(r,length,sections=20)
  if r2 is not None:o.vertices[o.vertices[:,2]>0,:2]*=r2/r
  if axis!=2:o.apply_transform(t.geometry.align_vectors([0,0,1],np.eye(3)[axis]))
  put(c,o.apply_translation([x,y,z]))
 def select(m,mask):
  u=t.Trimesh(m.vertices.copy(),m.faces[mask],process=False);u.remove_unreferenced_vertices();return u
 for m in source.geometry.values():
  c=m.visual.material.name
  if c=='bore':mats[c]=m.visual.material
  if c==red and prow==9:
   hull=m.copy();hull.merge_vertices(merge_tex=True,merge_norm=True);holes=[]
   for x in [-.62,0,.62]:
    for y in [-.66,-.33,0]:holes.append(t.creation.cylinder(.132,2,sections=28).apply_translation([x,y,5.5]))
   u=hull.difference(holes,engine='manifold');assert u.is_volume and u.volume<hull.volume-.25
   inside=(abs(u.face_normals[:,2])<.005)&(u.triangles_center[:,2]>4.49)&(u.triangles_center[:,1]<.14)
   put(cold,select(u,inside));put(red,select(u,~inside));continue
  ctr=m.triangles_center;x,y,z=ctr.T;tri=m.triangles[:,:,2];short=np.ptp(tri,axis=1)<1.02
  slot=np.clip(np.rint((2.52-z)/.78).astype(int),0,7);mid=(z> -3.33)&(z<2.91)&short
  # Ignore continuous backbone, move its rear vertices rather than duplicating.
  gun=mid&(abs(x)>.87)&(abs(y)<.995)&(c in [nav,iron,gold,lit])
  if c==nav:gun&=(abs(y)<.98)
  # classify complete components by centre to include the chamfered box edges
  gun=mid&(abs(x)>.88)&(abs(y)<1.02)&(c in [nav,iron,gold,lit])
  # every station keeps its original detail except the specified weapon envelope
  for j in range(12):
   old=j if j<4 else 3 if j<8 else j-4
   mask=mid&(slot==old)
   if upper[j//2]!='G':mask&=~(gun&(y>-.05))
   if lower[j//2]!='G':mask&=~(gun&(y<=-.05))
   if mask.any():put(c,select(m,mask).apply_translation([0,0,-.78*(j-old)]))
  oldbridge=(z< -4.26)&(m.triangles[:,:,1].max(1)>1.862)&(abs(x)<1.54)
  oldbridge |= (c==gold)&(z<-4.26)&(y>3.5)&(y<3.8)&(abs(x)>1.54)
  mid|=oldbridge
  if (~mid).any():
   # Reuse the entire central nozzle (including hot core and collar) in a point-up hexagon.
   drives=np.zeros_like(mid)
   core=np.zeros_like(mid)
   if (z<-9.99).any():
    weld=m.copy();weld.merge_vertices(merge_tex=True,merge_norm=True)
    for ids in t.graph.connected_components(weld.face_adjacency,nodes=np.arange(len(m.faces)),min_len=1):
     ids=np.asarray(ids);pts=m.triangles[ids].reshape(-1,3);lo=pts.min(0);hi=pts.max(0)
     if hi[2]<-9.03 and lo[2]<-9.99 and max(abs(lo[0]),abs(hi[0]))<1.63:
      drives[ids]=True
      if abs(hi[0]+lo[0])<.02:core[ids]=True
   if core.any():
    bell=select(m,core);bell.vertices[:,1]-=.216;bell.apply_scale([.985,1.02,1])
    for i in range(7):
     five=k in ("apocalypse","oberon","emperor")
     if five and i in (0,3):continue
     angle=i*np.pi/3;radius=1.296 if i<6 else 0
     put(c,bell.copy().apply_translation([radius*np.sin(angle)*.085/.087,.586+radius*np.cos(angle)*(1.72 if five else 1),-3.12]))
   # Original foil spans the inner mounting root too. Move the whole welded wing, including disconnected nozzle caps.
   u=select(m,~(mid|drives))
   w=u.copy();w.merge_vertices(merge_tex=True,merge_norm=True)
   wing=np.zeros(len(u.vertices),dtype=bool)
   for ids in t.graph.connected_components(w.face_adjacency,nodes=np.arange(len(w.faces)),min_len=1):
    vi=u.faces[np.asarray(ids)].ravel();pts=u.vertices[vi]
    if pts[:,2].max()<-6.55 and abs(pts[:,0]).max()>1.65:
     wing[vi]=True
   if wing.any():u.vertices[wing,1]+=.586-.216
   u.vertices[u.vertices[:,2]<seam,2]-=3.12;put(c,u)
 if prow==9:
  # trim centre keel stripe at the S9 array
  for u in parts[gold]:
   x,y,z=u.triangles_center.T;cut=(abs(x)<.09)&(z>5.25)&(y<.145)
   if cut.any():u.update_faces(~cut);u.remove_unreferenced_vertices()
 if prow==-1:
  for m in load('retromercury').geometry.values():
   x,y,z=m.triangles_center.T;c=m.visual.material.name
   a=(z>3.18)&(abs(x)<.56)&(y<-.65)&(c!=red)&~((c==gold)&(z<5.36)&(abs(x)<.26)&(y>-.99))
   if a.any():put(c,select(m,a).apply_translation([0,-.22,0]))
 for side in [-1,1]:
  for row,Y in [(upper,.465),(lower,-.54)]:
   for i,typ in enumerate(row):
    if typ=='G':continue
    Z=2.13-1.56*i
    box(nav,side*1.108,Y,Z,.32,.976,1.516,.048);box(iron,side*1.28,Y,Z,.055,.732,1.38)
    if typ=='H':
     box(white,side*1.36,Y+.39,Z,.36,.125,1.51);box(nav,side*1.38,Y-.38,Z,.47,.124,1.51);box(gold,side*1.62,Y-.38,Z,.026,.065,1.47);box(lit,side*1.315,Y+.246,Z,.025,.052,1.19)
     for a in [-1,1]:
      box(nav,side*1.39,Y,Z+a*.69,.25,.71,.108)
      for j in range(3):box(lit,side*(1.37+j*.09),Y-.31,Z+a*.49,.042,.028,.041)
    else:
     box(gold,side*1.294,Y+.39,Z,.08,.067,1.3)
     for X,R,L,C in [(1.45,.216,.39,nav),(1.635,.178,.085,gold),(1.68,.126,.025,iron),(1.697,.086,.012,cold)]:tube(C,side*X,Y,Z,R,L,0)
  # Reinforced joints between groups of four batteries
  for Z in [-.21,-3.33]:
   box(nav,side*1.17,0,Z,.19,2.22,.063);box(gold,side*1.269,0,Z,.019,2.22,.033)
 # Raised drive casing with a continuous crown at the upper barbette datum.
 deck=1.38+.562*2+.026
 box(nav,0,(deck+1.468)/2,-11.956,3.05,deck-1.468,1.483,.082)
 assert abs(parts[nav][-1].bounds[1,1]-deck)<1e-6
 # stepped dorsal barbettes, line of fire clears previous mount
 def turret(z,y,lance):
  tube(gold,0,y+.054,z,.53,.108,1);tube(nav,0,y+.3,z,.51,.4,1,.402);tube(iron,0,y+.505,z,.38,.031,1)
  for x in ([0] if lance else [-.261,0,.261]):
   if lance:
    for d,r,l,c in [(.76,.137,.84,nav),(.54,.159,.146,iron),(.61,.16,.034,gold),(.89,.152,.038,gold),(.98,.152,.038,gold),(1.07,.152,.038,gold),(1.19,.147,.143,nav),(1.277,.145,.045,white),(1.305,.108,.022,cold)]:tube(c,x,y+.32,z+d,r,l)
   else:
    for d,r,l,c in [(.59,.097,.52,iron),(.812,.115,.104,gold),(.89,.112,.061,nav),(.924,.075,.013,cold)]:tube(c,x,y+.302,z+d,r,l)
 if top:
  for j in range(3):
   z=1.9-3.15*j;h=.562*j
   if j:
    cut=1.64 if j==1 else 0
    center=z-.82-cut/2
    # Extend only the aft end, through the bevel of the bridge foot at -7.755.
    join=1.08 if j==2 else 0
    box(nav,0,1.36+h/2,center-join/2,1.29,h+.119,3.16-cut+join,.048)
    box(gold,0,1.38+h,center-join/2,1.31,.052,3.13-cut+join)
    if j==2:assert center-3.13/2-join < -7.755
   # Keep the moved mount centred on the shortened step.
   if j==1:
    z-=1.64
    assert abs(z-center)<1e-6 and z-.53 > -3.635 and 1.415+h+.521 < 1.415+1.124
   elif j==2:z-=.82  # rear step centre
   turret(z,1.415+h,top=='L')
  if top=='C':
   # Low three-gun prow battery. The first dorsal gun needs to fire
   # straight ahead above its roof; leave a gap even below the muzzle rings.
   z=4.22
   tube(nav,0,1.103,z,.62,.114,1,.579)
   tube(gold,0,1.18,z,.529,.048,1)
   tube(nav,0,1.322,z,.51,.251,1,.413)
   tube(iron,0,1.457,z,.403,.03,1,.365)
   for x in [-.265,0,.265]:
    for d,r,l,c in [(.628,.089,.61,iron),(.866,.105,.126,gold),(.96,.102,.07,nav),(1,.069,.014,cold)]:
     tube(c,x,1.331,z+d,r,l)
   for side in [-1,1]:tube(gold,side*.794,1.212,3.64,.081,.414,1,.023)
   assert 1.415+.302-.115 - max(1.472,1.331+.105,1.419) > .12
   assert 1.331-.105 > 1.16+.06 and z-3.64 > .265+.105+.081
 # Prow auspex (Emperor / Oberon): outer cheek receivers, staggered
 # horizontal waveguides and a long ventral interferometer below the ram.
 if top=='C':
  # Lift the five relief pieces along the rake, and keep the side vanes above
  # the two pickup insulators. Move whole solids, not clipped vertex ranges.
  feathers=emblems=0
  for piece in parts[gold]:
   if piece.bounds[1,2]<4:continue
   weld=piece.copy();weld.merge_vertices(merge_tex=True,merge_norm=True)
   for ids in t.graph.connected_components(weld.face_adjacency,nodes=np.arange(len(piece.faces)),min_len=1):
    if len(ids)!=44:continue
    idx=np.unique(piece.faces[np.asarray(ids)]);pts=piece.vertices[idx];lo=pts.min(0);hi=pts.max(0)
    if lo[2]>4.95 and hi[2]<5.48 and lo[1]>-.12 and hi[1]<.51:
     piece.vertices[idx]+=[0,.393,-.087]
     assert piece.vertices[idx,1].min()>.27 and piece.vertices[idx,1].max()<.91
     emblems+=1
    elif max(abs(lo[0]),abs(hi[0]))<1.15 and min(abs(lo[0]),abs(hi[0]))>1.03 and abs(lo[1]+.15)<.002 and abs(hi[1]-.557)<.002:
     piece.vertices[idx]+=[-.021*np.sign(lo[0]),.314,-.071]
     feathers+=1
  assert (emblems,feathers)==(5,12),(k,emblems,feathers)
  def pod(c,rings):
   # axial chamfered octagons, each end cut to its own station
   vs=[]
   for x,y,z,w,h in rings:
    for i,j in [(-1,-.61),(-.72,-1),(.72,-1),(1,-.61),(1,.61),(.72,1),(-.72,1),(-1,.61)]:vs.append([x+w*i,y+h*j,z])
   put(c,t.convex.convex_hull(np.array(vs)))
  def boom(x,y,z,end,r):
   # Long receiver wand with pearl dielectric sleeve, split gold contacts and a solid tip.
   def seg(c,a,b,p,q=None):tube(c,x,y,z+(end-z)*(a+b)/2,r*p,(end-z)*(b-a),2,r*(q if q!=None else p))
   seg(nav,0,.33,1.2,.99);seg(gold,.249,.305,1.13);seg(iron,.306,.53,.85,.73)
   seg(white,.426,.514,.84);seg(gold,.521,.547,.79);seg(nav,.543,.803,.44,.315)
   seg(gold,.687,.724,.464);seg(gold,.8,.837,.365);seg(iron,.832,.996,.245,.104);seg(lit,.988,1,.12)
  # Keel has the leading probe, shoulders terminate well behind it.
  pod(nav,[(0,-.794,4.04,.758,.31),(0,-.885,5.396,.49,.303),(0,-.952,6.126,.276,.195)])
  pod(gold,[(0,-1.084,4.164,.607,.035),(0,-1.18,5.366,.379,.033),(0,-1.143,6.087,.232,.023)])
  boom(0,-.945,5.847,7.862,.177)
  pod(iron,[(0,-.31,5.147,.454,.363),(0,-.371,5.709,.359,.291),(0,-.457,6.291,.206,.161)])
  pod(nav,[(0,-.31,5.561,.381,.213),(0,-.441,6.353,.202,.145)])
  # Recessed optical telescope with flanking ranging whiskers, no gun bores.
  for c,z,r,d in [(gold,6.332,.148,.076),(cold,6.373,.119,.022),(lit,6.389,.079,.015)]:tube(c,0,-.448,z,r,d)
  for side in [-1,1]:
   def cheek(c,*profile):pod(c,[(side*x,y,z,w,h) for x,y,z,w,h in profile])
   cheek(nav,(1.061,-.31,3.942,.195,.414),(1.034,-.329,4.77,.243,.36),(.639,-.431,5.777,.184,.24))
   cheek(gold,(1.208,.033,3.985,.068,.037),(1.213,-.006,4.753,.065,.035),(.726,-.217,5.736,.035,.029))
   cheek(iron,(1.096,-.125,4.137,.157,.158),(1.096,-.142,4.8,.173,.139),(.885,-.161,5.45,.156,.127))
   cheek(iron,(1.113,-.584,4.073,.131,.136),(1.088,-.602,4.741,.146,.112),(.632,-.634,5.877,.129,.089))
   box(cold,side*1.269,-.359,4.432,.045,.195,.736)
   for j in range(5):
    box(gold,side*1.291,-.36,4.158+.136*j,.044,.143,.088)
    box(lit,side*1.316,-.355,4.158+.136*j,.018,.083,.05)
   boom(.89*side,-.151,5.249,6.753,.119)
   boom(.639*side,-.635,5.739,7.031,.096)
   boom(.295*side,-.378,5.83,7.221,.077)
   tube(iron,side*.24,-1.066,6.195,.072,.524);tube(gold,side*.24,-1.066,6.451,.075,.053)
   tube(iron,side*.24,-1.066,6.634,.029,.335,2,.012)
   # Secondary high-frequency pickup on a shoulder insulator
   tube(gold,side*1.185,.101,4.343,.087,.146,1,.055)
   tube(white,side*1.185,.21,4.343,.049,.093,1)
   tube(iron,side*1.185,.383,4.343,.029,.273,1,.009)
 if k=='ark473':
  for side in [-1,1]:
   for i in range(5):box(red,side*1.23,1.65,-8.76-.38*i,.24,.35,.23)
   tube(gold,side*1.24,2.38,-9.39,.072,1.3,1,.022)
 # Imperial cathedral above the blast line. Mercury's pointed nave, twin belfries and square roofs.
 def arch(c,x,y,z,w,h,d,side=False):
  pts=[]
  for u in [-d/2,d/2]:
   for a,b in [(-.5,0),(.5,0),(.5,.68),(.34,.85),(0,1),(-.34,.85),(-.5,.68)]:pts.append([x+(u if side else a*w),y+b*h,z+(a*w if side else u)])
  put(c,t.convex.convex_hull(np.array(pts)))
 def spire(x,y,z,w,h):
  put(nav,t.convex.convex_hull(np.array([[x+a*d,y+b,z+c*d] for a in [-1,1] for c in [-1,1] for d,b in [(w*.5,0),(.018,h)]])))
  tube(gold,x,y+h+.045,z,.027,.128,1,.012)
 # Keep the horizontal view even from the sill clear of the aftermost turret.
 high=max(np.max(m.vertices[m.vertices[:,2]>-7.67,1],initial=0.) for group in parts.values() for m in group)
 print(k,high);assert high<3.305,(k,high)
 box(nav,0,2.29,-9.57,2.08,1.38,3.63,.085)
 box(iron,0,2.936,-9.57,2.21,.135,3.68)
 box(white,0,3.044,-9.57,2.25,.144,3.74)
 box(gold,0,3.135,-9.57,2.24,.052,3.72)
 arch(nav,0,3.147,-9.51,1.76,1.678,3.56)
 box(gold,0,4.817,-9.51,.097,.082,3.58)
 for i in range(-2,3):
  X=i*.29;H=.69-.095*abs(i)
  for Y,h in [(3.305,.316),(3.72,H)]:
   arch(iron,X,Y,-7.711,.214,h,.062);arch(lit,X,Y+.039,-7.67,.116,h-.081,.027)
 for sign in [-1,1]:
  for i in range(6):
   z=-7.99-i*.573
   box(nav,sign*1.036,2.425,z,.183,1.055,.136)
   box(gold,sign*1.128,2.698,z,.034,.49,.067)
  # Only place complete paired lights in the clear spans between towers.
  for z in [-7.99,-8.563,-9.136,-10.595]:
   assert z-.144 > -9.458 or (-10.865 < z-.144 and z+.144 < -10.312)
   for y in [3.3,3.77]:
    arch(iron,sign*.887,y,z,.288,.394,.057,True);arch(lit,sign*.926,y+.039,z,.158,.314,.029,True)
  x=sign*.973
  box(nav,x,3.795,-9.885,.693,2.223,.823,.042)
  for Y in [3.18,4.852]:box(gold,x,Y,-9.885,.735,.077,.854)
  for Y in [3.348,4.089]:
   for side in [False,True]:
    for C,D,W,H in [(iron,0,.36,.635),(lit,.048,.185,.515)]:
     arch(C,x+(sign*(.35+D) if side else 0),Y+D,-9.885+(0 if side else .416+D),W,H,.049,side)
  spire(x,4.9,-9.885,.795,1.213)
  box(nav,sign*.68,3.885,-11.104,.416,1.58,.421)
  box(gold,sign*.68,4.672,-11.104,.469,.061,.479)
  spire(sign*.68,4.7,-11.104,.518,.696)
 sc=t.Scene()
 for c,group in parts.items():
  a=t.util.concatenate(group);a.remove_unreferenced_vertices();a.visual=t.visual.TextureVisuals(material=mats[c]);sc.add_geometry(a,geom_name=c)
 for c in [nav,cold]:
  v=sc.geometry[c].vertices
  for side in [-1,1]:
   ys=v[(side*v[:,0]>2)&(v[:,2]<-9),1];assert abs((ys.max()+ys.min())/2-.586)<.001
 # 150% stem-to-stern at Lunar scale; protruding nova matches Mercury ratio.
 assert abs(sc.bounds[0,2]+13.86455)<.001 and abs(sc.geometry[cold].bounds[0,2]+10.865)<.001,(k,sc.bounds,sc.geometry[cold].bounds)
 target=1.5*(1.28334 if prow==-1 else 1.15421);if_sensor=top=='C'
 if if_sensor:
  # same physical shell and keel as before. Only the aerials add to overall length.
  scale=.0883068473488021
  target=sc.extents[2]*scale
  assert abs(sc.bounds[1,2]-7.862)<.001 and abs(target-1.9185)<.002
 else:scale=target/sc.extents[2]
 sc.apply_scale([.087,.085,scale]);assert abs(sc.extents[2]-target)<1e-5
 out='/workspace/line12'+k+'.glb';sc.export(out);print(k,sc.extents,flush=True);return out,sc.extents
single=next((k for k in ('emperor','oberon') if k in __import__('sys').argv),None)
if single:
 fits={single:fits[single]};alias={k:v for k,v in alias.items() if v in fits}
elif 'sensors' in __import__('sys').argv:
 fits={k:v for k,v in fits.items() if v[3]=='C'};alias={k:v for k,v in alias.items() if v in fits}
res={k:build(k,v) for k,v in fits.items()}
def upload(k):return re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',res[k][0]],text=True))[0]
with concurrent.futures.ThreadPoolExecutor(4) as pool:urls=dict(zip(res,pool.map(upload,res)))
p=Path('game.js');src=p.read_text()
for k in [*fits,*alias]:
 a=alias.get(k,k);Path(k+'.js').write_text("export const schema='bool',local=true,model='"+urls[a]+"'\n")
 if k in ['victoryFish250','forgeNova250']:continue
 key='victory' if k=='victoryHull247' else k
 size=res[a][1].copy()
 if k=='mretribution':size[2]=res['forgeNova250'][1][2]
 src,n=re.subn(r'\b'+key+r':\s*\[[.0-9, ]+\]',key+':['+','.join(str(round(v,6)) for v in size)+']',src);print(key,n)
p.write_text(src)
