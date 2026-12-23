# Heavy escorts from the three 07:09 elevations. +z forward. Profile coordinates: 300 across.
from voidFoundry import *
import concurrent.futures
for c,col in [('wine','741B20'),('enamel','B73327'),('steel','334153'),('bone','D4C6A6'),('brass','C58B41'),('black','0A0F17')]:
 M[c]=tr.visual.material.PBRMaterial(name=c,baseColorFactor=[*bytes.fromhex(col),255],metallicFactor=.45,roughnessFactor=.4,emissiveFactor=[v*.00021 for v in bytes.fromhex(col)])
def cheek(c,zys,w):
 put(c,tr.convex.convex_hull(np.array([[s*w,y,z] for s in [-1,1] for z,y in zys])))
def stack(z,y,r,h,cap='brass'):
 with at(0,y,z):
  drum('steel',0,h*.66,r,r*.89,8);drum('bone',h*.62,h*.08,r*1.04,n=8);drum('lamp',h*.7,h*.06,r*.8,n=8);drum('wine',h*.76,h*.08,r,n=8);drum(cap,h*.84,h*.16,r*.88,.4,8)
def gunDeck(z,y,n):
 with at(0,y,z,scale=1.81):gun(n)
def cog(x,y,z,r):
 for s in [-1,1]:
  with at(x*s,y,z,s*pi/2,scale=r/16):
   tube('steel',0,0,-3,17,5,n=32);tube('brass',0,0,1.8,15,1.8,n=32);tube('black',0,0,3.5,12,1,n=32)
   for i in range(12):
    a=pi*i/6
    beam('bone' if i<6 else 'enamel',[9*cos(a),9*sin(a),4.4],[14*cos(a),14*sin(a),4.4],1.6,8)
   tube('iron',0,0,4,8,1.7,n=16);tube('brass',0,1,5.6,6,1.5,n=12)
   box('brass',0,-4,6,7,6,2);box('ink',-2.5,1,7.2,3,3,.9);box('ink',2.5,1,7.2,3,3,.9)
def wing(x,z,y):
 for s in [-1,1]:
  with at(s*x,y,z,s*pi/2):
   for d in [-1,1]:
    for j in range(3):
     a=3+j*2.5;beam('brass',[a*d,2-j*2,0],[(17-j*4)*d,5-j*3,0],1.42)
   tube('brass',0,0,-1,4.8,2.6,n=8);tube('wine',0,0,1.5,2.4,.6,n=8)
def command(z,y,h):
 box('steel',0,y+7,z,31,17,32,2);box('enamel',0,y+14,z,37,7,28,1.4)
 box('black',0,y+19,z,36,4,25,1);box('lamp',0,y+19,z,36.3,2.4,25.3)
 box('bone',0,y+23,z,38,4,27,1);box('wine',0,y+26,z-2,30,4,20)
 for s in [-1,1]:
  for d in (-9,0,9):box('steel',18*s,y+19,z+d,2,5,1.5)
 stack(z-3,y+27,7,h)
def drives(hunter):
 for x in (-10,10):
  r=9.3 if hunter else 10.1
  lathe('iron',x,0,-145,[(-3,r),(2,r),(6,r*.86),(14,r),(27,r)],True)
  for z,a,d,c in [(-149,.99,3,'brass'),(-150,.81,3,'plasma'),(-150.4,.54,1,'lamp'),(-137,1,2,'bone')]:tube(c,x,0,z,r*a,d)
def base(k):
 hunt=k=='forgeHunter';nova=k=='forgeNova';P.clear();drives(hunt)
 box('steel',0,0,-15,28,25,235,4);box('wine',0,-8,-2,32,11,174,2)
 box('wine',0,4,-95,40,40,74,4);box('steel',0,3,-128,43,38,10,2)
 box('enamel',0,9,-92,43,35,57,3);box('bone',0,25,-89,40,6,57,1)
 for z in [-122,-69]:box('brass',0,5,z,44,41,3,1)
 for s in [-1,1]:
  box('steel',s*20,3,-77,5,18,26,1.4)
  for j in range(3):box('bone',s*22.7,-2+j*5,-77,1.5,2,18)
  for y in [-8,-2]:tube('bronze',s*16,y,-67,2.2,147,n=12)
 cheek('steel',[(-130,-13),(-111,-49),(-86,-49),(-84,-11)],11)
 cheek('enamel',[(-126,-16),(-109,-45),(-90,-45),(-88,-16)],12)
 box('brass',0,-45,-100,26,3,23);box('iron',0,-29,-91,26,25,6)
 for z in [-53,38,60]:box('brass',0,-.5,z,36,30,3)
 if hunt:
  # three furnace stacks, long pipe-waist, armoured torpedo casing
  for z,r,h in [(-113,6,34),(-85,9,62),(-53,7,48)]:
   box('steel',0,20,z,r*3,28,18,2);stack(z,30,r,h)
  box('enamel',0,14,-33,26,25,27,3);box('lamp',0,23,-30,27,2,18)
  box('bone',0,26,-32,30,4,27);box('enamel',0,1,12,33,22,47,3)
  box('steel',0,-16,50,18,9,24);box('wine',0,16,53,16,10,14,2);gunDeck(53,21,1)
  cheek('steel',[(60,-11),(75,-21),(124,-21),(149,-7),(149,7),(130,21),(75,21),(60,12)],18)
  for s in [-1,1]:
   with at(s*18,0,0):
    cheek('enamel',[(68,-12),(82,-19),(120,-19),(145,-6),(145,6),(128,18),(78,18)],1.3)
    box('bone',0,0,121,4,5,45);box('bone',0,7,114,4,12,5);box('bone',0,-7,130,4,11,5)
  cog(20,0,89,17)
  # Recess bores into the armoured nose, flush with the front; no external turret.
  hull=next(m for m in P['steel'] if m.bounds[1,2]==149);holes=[tr.creation.cylinder(5,18,sections=24).apply_translation([x,0,147]) for x in [-8,8]]
  shell=hull.difference(holes,engine='manifold');inside=(shell.triangles_center[:,2]>=137.99)&(abs(shell.triangles_center[:,0])<13.01)&(abs(shell.triangles_center[:,1])<5.01)&(shell.triangles_center[:,2]<148.99)
  assert inside.sum()>80;P['steel'].remove(hull)
  for c,f in [('black',inside),('steel',~inside)]:
   m=tr.Trimesh(shell.vertices,shell.faces[f],process=False);m.remove_unreferenced_vertices();put(c,m)
 else:
  cog(22,1,-108,17);stack(-109,27,5,23)
  for i in range(4):box('bone',0,31,-120+13*i,31,8,6)
  command(-41 if nova else -57,18 if nova else 21,21 if nova else 25)
  box('enamel',0,15,-48,33,17,43,2);stack(-75,26,6,26 if nova else 49)
  for s in [-1,1]:
   box('steel',s*16,0,-31,9,28,67,3)
   for y in [-8,0,8]:tube('rib',s*19,y,-57,2,60,n=12)
   for z in [-53,-10]:box('brass',s*20,0,z,4,26,4)
  for i in range(5):
   z=5+i*12;box('wine',0,2,z,34,20,11,2);box('bone',0,12,z,32,3,10)
   for s in [-1,1]:
    with at(s*16,4,z,s*pi/2):tube('brass',0,0,0,4,2.5,n=12);tube('black',0,0,2,2.8,1,n=12)
  if nova:
   box('enamel',0,1,84,35,29,49,3);box('bone',0,-11,84,37,4,48)
   wing(18,83,0);gunDeck(70,15,2)
   lathe('steel',0,0,101,[(0,14),(8,14),(18,8),(29,7),(36,5),(49,4)],True)
   for z,r,d,c in [(108,14,4,'brass'),(123,9,4,'iron'),(136,7,3,'brass'),(145,6,4,'steel'),(149,3.3,1.4,'ink')]:tube(c,0,0,z,r,d,n=24)
  else:
   box('enamel',0,8,-12,39,32,26,3);box('bone',0,19,-12,41,7,24)
   cheek('steel',[(-24,-6),(0,-8),(-3,-36),(-22,-25)],10)
   box('brass',0,-16,-4,22,34,4);gunDeck(-12,24,2)
   cheek('enamel',[(60,-17),(115,-20),(146,-9),(150,1),(147,12),(115,17),(60,16)],19)
   box('bone',0,-14,90,40,6,55);box('brass',0,0,107,41,37,4)
   wing(19.6,83,2);gunDeck(76,17,2)
   for s in [-1,1]:
    box('steel',s*19,1,127,2.4,5,35);box('steel',s*19.3,6,119,2,12,5)
 for s in [-1,1]:
  for i in range(4):box('lamp',s*(13 if hunt else 16),17,(-41 if hunt else -62)+i*6,1.8,2,3)
 sc=tr.Scene()
 for c,v in P.items():
  m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(.44/sc.extents[2]);path='/workspace/'+k+'.glb';sc.export(path)
 return (k,sc.extents.round(7).tolist(),path)
keys=['forgeNova','forgeGladius','forgeHunter']
if __name__=='__main__':
 entries=[base(k) for k in keys]
 def store(e):return re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',e[2]],text=True))[0]
 with concurrent.futures.ThreadPoolExecutor(3) as pool:urls=list(pool.map(store,entries))
 for (k,size,path),url in zip(entries,urls):
  Path(k+'.js').write_text("export const schema='bool',local=true,model='"+url+"'\n");print(k,size,url)
 game=Path('game.js');src=game.read_text();idx=src.index('const SIZES = {')+len('const SIZES = {');game.write_text(src[:idx]+''.join(k+':'+str(size)+',' for k,size,_ in entries if k+':' not in src[idx:idx+300])+src[idx:])
