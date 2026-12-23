# Creator's side elevations. Width = 544 units / 114 units. Keep the tabletop footprint.
from porcelain import *

def station(city):
 def shell(c,*profile):lathe(c,0,0,0,profile,False,96 if city else 64)
 def around(n,f,offset=0):
  for j in range(n):
   at={c:len(v) for c,v in P.items()};f(j)
   rot=tr.transformations.rotation_matrix(offset+j*2*pi/n,[0,1,0])
   for c,v in P.items():
    for m in v[at.get(c,0):]:m.apply_transform(rot)
 def skirt(r,y,h):
  # inset rim and broad uninterrupted slanted ceramic surface
  shell('slate',(y-h*.16,r*.91),(y,r*.99),(y+1,r*.99))
  shell('porcelain',(y,r*.99),(y+.10*h,r),(y+.22*h,r*.987),(y+.89*h,r-.74*h),(y+h,r-.94*h))
  shell('silver',(y+h-.2,r-.98*h),(y+h+.085*h,r-1.08*h))
 def rail(r,y,s):
  disc('slate',0,r,y-3*s,11*s,7*s)
  for x in [-3.6,3.6]:tile('seam',s*x,r+10*s,5*s,19*s,y-2*s,y+2.4*s,s)
 def level(r,y,h):
  shell('slate',(y,r),(y+h,r));shell('cyan',(y+.42*h,r+.2),(y+.56*h,r+.2))
 if city:
  # Wide promenade, stepped habitation ring, shallow upper lens.
  skirt(272,29,36);level(177,64,15);skirt(207,79,30);level(114,108,13)
  shell('slate',(120,130),(123,136));shell('milk',(123,136),(126,135),(132,108),(138,68),(141,36),(142,10))
  shell('silver',(141,28),(144,23),(145,12))
  around(8,lambda i:tile('silver',0,176,18,19,63,80,3))
  around(4,lambda i:tile('silver',0,116,19,14,108,122,3),pi/4)
  # underslung ring batteries: four banks, three twin mounts apiece
  shell('silver',(11,192),(17,223),(25,231),(30,231))
  def group(i):
   tile('grey',0,235,66,32,7,28,6,2)
   for n in [-1,0,1]:
    at={c:len(v) for c,v in P.items()};rail(250,11,.88)
    for c,v in P.items():
     for m in v[at.get(c,0):]:m.apply_translation([n*21,0,0])
  around(4,group,pi/4)
  def bay(i):
   tile('milk',0,218,67,66,-6,26,8,3);tile('slate',0,250,56,5,-2,21,2);tile('black',0,253,48,3,1,18,1);tile('cyan',0,255,42,2,2,5,.5)
  around(4,bay)
  shell('milk',(-10,111),(6,152),(14,177));shell('slate',(-19,110),(-9,110))
  shell('silver',(-61,61),(-55,74),(-21,87),(-18,114));level(55,-72,12)
  shell('milk',(-106,40),(-101,54),(-70,59));shell('slate',(-139,29),(-103,31))
  shell('silver',(-126,39),(-124,47),(-118,47),(-117,39))
  shell('milk',(-151,22),(-146,29),(-138,29))
  around(4,lambda i:tile('silver',0,80,28,26,-49,-15,4))
  def clamp(i):
   tile('silver',0,142,40,42,-10,13,7)
   at={c:len(v) for c,v in P.items()};hook(0,142,9)
   for c,v in P.items():
    for m in v[at.get(c,0):]:m.apply_scale([1,-1,1])
  around(2,clamp)
 else:
  # Security orbital: two facing caps, a lit service hub and one traversing ion.
  shell('slate',(35,50),(37,56));shell('porcelain',(37,57),(39,56),(46,43),(52,25),(53,12))
  shell('silver',(25,27),(29,39),(36,43));level(23,17,9)
  shell('milk',(2,19),(4,23),(17,23));shell('slate',(-34,15),(3,15))
  shell('silver',(-11,22),(-10,25),(-5,25),(-4,22));shell('milk',(-35,18),(-32,20),(-19,20),(-17,18))
  level(13,-43,9);shell('silver',(-46,34),(-43,38),(-41,36));shell('milk',(-56,12),(-54,21),(-49,33),(-46,37))
  around(4,lambda i:tile('silver',0,22,8,12,7,26,2),pi/4)
  def pod(i):
   tile('grey',0,42,14,13,26,36,2);rail(47,29,.55)
  around(4,pod,pi/4)
  gun(0,0,53,'ion',.58)

def create(name,w):
 P.clear();station(name=='city496');scene=tr.Scene()
 for c,parts in P.items():
  m=tr.util.concatenate(parts);m.remove_unreferenced_vertices();m.visual=tr.visual.TextureVisuals(material=M[c]);scene.add_geometry(m,geom_name=c)
 scene.apply_scale(w/scene.extents[0]);path='/workspace/'+name+'.glb';scene.export(path)
 url=re.search('cdn/value.*?glb',subprocess.check_output(['spawn','upload',path],text=True))[0]
 return url,[round(float(v),6) for v in scene.extents]
if __name__=='__main__':
 results={k:create(k,w) for k,w in [('city496',.83),('security489',.46)]}
 p=Path('game.js');src=p.read_text()
 for k,(url,size) in results.items():
  print(k,size,url);src,n=re.subn(r'\b'+k+r':\[[0-9.]+, *[0-9.]+, *[0-9.]+\]',k+':'+str(size),src);assert n==1
  Path(k+'.js').write_text("export const schema='bool',local=true,model='"+url+"'\n")
 p.write_text(src)
