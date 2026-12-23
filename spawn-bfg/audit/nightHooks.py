from corsairGlass import *
from blackChoir import install,cf
keys='fiend5 bleak5 claw5 flayed5 burn5 scale349 gaze5 lotus5 mirror5 hook5 blade5 thorn5 shade5 fang5 spike5 thornCargo253 tormentor290 shroud'.split()+['shroud%dFit255'%j for j in range(1,8)]
def edge(c,rows,trim='sun'):
 # lozenge sections along a curved edge, rows centre / half width / thickness
 for a,b in zip(rows,rows[1:]):
  v=[]
  for x,y,z,w,h in [a,b]:
   v.extend([[x+w,y,z],[x-w,y,z],[x,y+h,z],[x,y-h,z]])
  put(c,tr.convex.convex_hull(np.array(v)))
 if trim:bow(trim,[[x,y+h,z] for x,y,z,w,h in rows],1.1,.32)
def shroud(m):
 if not m:
  box('iron',0,0,0,101,16,98,4);box('plate',0,8,0,92,3,90)
  for i,w in enumerate([70,48,26]):box('sun',0,13+8*i,0,w,8,w,1.4)
  for s in S:
   box('iron',s*70,0,0,49,13,40,3)
   # continuous crescent with bevelled edges, no overlapping bands
   v=[];faces=[]
   for j,t in enumerate(np.linspace(-1,1,49)):
    a=t*1.24
    for u,d in [(-1,-5),(-.86,-8),(.86,-8),(1,-5),(1,5),(.86,8),(-.86,8),(-1,5)]:
     r=76+u*(19-7*t*t);v.append([s*(91+.37*r*sin(a)+d),r*sin(a),55-r*cos(a)])
    if j:
     for i in range(8):
      h=(j-1)*8+i;k=(j-1)*8+(i+1)%8;faces.extend([[h,k,h+8],[k,k+8,h+8]])
   for i in range(1,7):faces.extend([[0,i+1,i],[384,384+i,385+i]])
   mesh=tr.Trimesh(v,faces);mesh.fix_normals();put('plate',mesh)
   for end in S:
    with at(turn=pi if end<0 else 0):
     if s==1:box('iron',0,0,63,25,11,39,2)
     edge('plate',[(s*x,0,z,w,h) for x,z,w,h in [(0,80,5,6),(19,83,5,6),(36,90,5,6),(44,96,3,4)]],None)
  return
 box('keel',0,0,0,101,10,98,3);box('plate',0,5,0,91,4,91);box('iron',0,-6,0,86,6,87)
 for j in range(7):
  r=72-j*10
  box('bronze',0,8+j*4,0,r,4,r);box('sun',0,10+j*4,0,r+1,2.6,r+1)
  box('sea',0,10.5+j*4,r/2,4,4,3)
 for s in S:
  box('iron',s*64,0,1,47,11,39,2);box('plate',s*73,4,1,23,7,43)
  for i in range(4):box('rib',s*(65+i*6),1,0,3,14,41)
  # knife vanes, upright outward tilt, concentric recessed panels
  def f(t,u,d=0):
   a=t*1.24;r=76+u*(19-7*t*t);return [s*(91+.37*r*sin(a)+d),r*sin(a),55-r*cos(a)]
  for a,b,d,c,w in [(-1,1,0,'keel',1),(-1,1,1,'plate',.98),(-.91,.91,2,'iron',.74),(-.83,.83,3,'keel',.49),(-.76,.76,4,'plate',.28)]:
   for j in range(24):
    pts=[f(t,u,h) for t in (a+(b-a)*j/24,a+(b-a)*(j+1)/24) for u in [-w,w] for h in [-4-d,4+d]]
    put(c,tr.convex.convex_hull(np.array(pts)))
  for t in [-.69,-.36,-.15,.15,.36,.69]:
   put('rib' if abs(t)<.2 else 'blue',tr.convex.convex_hull(np.array([f(i,u,d) for i in [t-.026,t+.026] for u in S for d in [-9,9]])))
  for u in [-.42,.42]:bow('gold',[f(t,u,7.6) for t in np.linspace(.42,.82,10)],1.4)
  for end in S:
   with at(turn=pi if end<0 else 0):
    box('iron',0,0,61,25,9,37);box('blue',0,4,70,20,4,27)
    edge('plate',[(s*x,0,z,w,h) for x,z,w,h in [(0,80,5,6),(19,83,5,6),(36,90,5,6),(44,96,3,4)]],None)
    gem('sun',s*36,5,89,4,5,5)
  if not m:rod('aqua',[s*35,6,35],[s*29,23,30],4,.5)
  if m&4:box('gold',s*49,5,0,10,10,86);box('iron',s*50,8,0,8,7,72)
  if m&(1 if s==1 else 2):
   x=56*s;box('blue',x,0,36,13,13,53);tube('gold',x,0,61,5,11);gem('opal',x,0,68,4,4,5)
def port(x,y,z,r,kind):
 tube('sea',x,y,z-9,r,11);tube('sun',x,y,z+1,r*.92,3);tube('ink',x,y,z+3,r*.72,2)
 if kind=='imp':rod('rib',[x,y,z+3],[x,y,z+36],r*.64,.08);rod('rose',[x,y,z+20],[x,y+6,z+11],2,.2)
 if kind=='beam':tube('opal',x,y,z+6,r*.44,9);rod('rib',[x,y,z+8],[x,y,z+44],2,.4)
 if kind=='gun':tube('amethyst',x,y,z+4,r*.41,2)
def spire():
 rod('sea',[0,-54,0],[0,107,0],16,1,16);gem('moss',0,-36,0,38,32,38)
 for i in range(8):
  with at(turn=i*pi/4):
   edge('sea',[(0,y,z,w,h) for z,y,w,h in [(19,-40,12,17),(41,-51,15,22),(56,-39,12,24),(54,-10,10,22),(42,18,8,18),(32,53,5,14),(28,78,.25,.3)]])
   rod('aqua',[0,-44,53],[0,-88,43],6,.3);gem('amethyst',0,-40,62,4,8,5)
   port(0,-26,60,4,'beam' if i%3==0 else 'gun');port(0,-52,60,5,'imp' if i in [1,5] else 'bay' if i%2==0 else 'gun')
   if i%2:port(0,-39,65,3,'fish')
 for y in [81,89,97]:rod('sun',[0,y,0],[0,y+5,0],6,7)
 gem('amethyst',0,105,0,6,9,6)
def dark(i):
 cargo=i==15;big=i<4;hook=big or 9<=i<=12 or cargo;small=i in (13,14)
 rings('sea',[(-93,1,10,10,8),(-80,0,19,17,12),(-53,0,17,10,10),(-20,0,13,10,9),(20,1,18,12,11),(72,0,12,9,7),(104,-2,1,1,1)])
 for s in S:
  x=s*10;tube('iron',x,1,-88,8,15);tube('sun',x,1,-96,7,3);tube('amethyst',x,1,-98,5,2)
  edge('moss',[(s*x,y,z,w,h) for x,y,z,w,h in [(10,0,-58,4,6),(19,-2,-79,6,9),(30,-4,-93,4,5),(42,-6,-115,.1,.1)]])
  edge('aqua',[(s*x,y,z,w,h) for x,y,z,w,h in [(11,-6,-58,5,4),(21,-16,-37,6,5),(28,-21,-7,3,2),(28,-19,22,.1,.1)]])
  edge('moss',[(s*x,y,z,w,h) for x,y,z,w,h in [(10,0,14,6,8),(18,0,44,7,8),(15,-1,81,4,4),(10,-6,121,.1,.1)]])
  if not hook and not small:edge('sea',[(s*x,y,z,w,h) for x,y,z,w,h in [(13,0,-4,6,6),(26,4,-21,9,10),(48,8,-41,6,5),(57,9,-72,.1,.1)]])
 if hook:
  rod('sea',[0,8,-73],[0,57,-73],9,4);rod('sun',[0,27,-73],[0,32,-73],9)
  for j,(z,y,r) in enumerate([(-116,53,0.72),(-87,72,1),(-71,40,.62)]):
   if j==2 and not big:continue
   if j==0:rod('moss',[0,34,-73],[0,y,-111],5,2)
   with at(z=z,y=y,scale=r*(1 if big else .81)):
    edge('moss',[(0,h,d,w,t) for d,h,w,t in [(-13,5,1,1),(1,0,6,9),(22,-3,7,10),(47,-9,6,8),(71,-17,4,6),(100,-31,.15,.15)]])
    for d in [8,28,48]:rod('sun',[0,-d*.23,d],[0,-d*.23-17,d-9],3,.15)
  rod('sea',[0,51,-72],[0,65,-84],5,4)
 else:
  edge('moss',[(0,8,-36,7,6),(0,22,-54,6,10),(0,31,-75,4,6),(0,33,-91,.1,.1)])
 gem('wine',0,11,-24,12,10,21);gem('rose',0,16,-24,9,6,15);gem('amethyst',0,16,-9,4,3,5)
 for j in range(5 if cargo else 4 if small else 3):
  z=(-33 if cargo else -6 if small else 16)+j*21;r=(24 if cargo else 17)-j*1.5
  with at(z=z):rings('moss' if j%2 else 'aqua',[(-15,1,r,1.02*r,.78*r),(0,1,r*.97,.89*r,.68*r),(14,0,r*.8,.6*r,.55*r)])
  for s in S:rod('sea',[s*r*.7,6,z],[s*r*1.36,10,z-25],3,.1)
 if cargo:return
 for j in range(6 if big else 2 if small else 4):port((j-2.5 if big else j-.5 if small else j-1.5)*4.8,0,101-abs(j-2)*2,2.3,'gun')
 kind='bay imp fish beam bay mine imp fish beam imp gun fish beam fish gun'.split()[i];n=[4,2,4,2,2,2,2,4,2,1,3,2,1,2,4][i]
 for j in range(n):
  x=(j-(n-1)*.5)*9;z=56-abs(x)*.6
  box('sea',x,-10,z-11,8.94,13,35)
  if kind in ('bay','mine'):
   box('gold',x,-14,z+6,8.8,8,4);box('ink',x,-14,z+8,7,6,2);box('opal',x,-16,z+9,6,1,1)
   if kind=='mine':gem('rose',x,-14,z+10,3,3,3)
  else:port(x,-14,z+5,4.3,kind)
def buildOne(i):
 P.clear();k=keys[i]
 if i>=17:shroud(i-17)
 elif i==16:spire()
 else:dark(i)
 sc=tr.Scene()
 for c,v in P.items():
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale((.64/max(sc.extents) if i>=17 else .62/sc.extents[1] if i==16 else (.8 if i<4 else .68 if i<9 else .38 if i<13 else .33 if i<15 else .48)/sc.extents[2]));path='/workspace/hook'+k+'.glb';sc.export(path);return k,sc.extents.round(7).tolist(),path
if __name__=='__main__':
 with cf.ProcessPoolExecutor(5) as pool:entries=list(pool.map(buildOne,range(len(keys))))
 from blackChoir import store
 with cf.ThreadPoolExecutor(5) as pool:urls=list(pool.map(store,entries[:17]))
 for (k,size,path),url in zip(entries,urls):
  Path(k+'.js').write_text("export const schema='bool',local=true,model='"+url+"'\n")
  g=Path('game.js');t=g.read_text();t=re.sub(r'\b'+k+r':\[[0-9., ]+\]',k+':'+str(size),t);g.write_text(t)
