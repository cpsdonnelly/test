from blackChoir import *
from darkFoundry import *
def legion(k):
 P.clear();slav=k=='slav486';est=k=='est485';scion=k=='scion484'
 for c,v in zip(['shadow','claret','blood','steel','brass','eye'],('272D20 535E32 929955 67634A BE9052 BEFF42' if est else '101933 123876 1874AF 45618C E6AE49 42EFFF' if scion else '221720 791D1D BC3025 554448 D49848 FF7826' if slav else '211429 602663 A64285 78547D E4AD6A FF91DA').split()):
  M[c]=tr.visual.material.PBRMaterial(name=c,baseColorFactor=[*bytes.fromhex(v),255],metallicFactor=.38,roughnessFactor=.43,emissiveFactor=np.array(list(bytes.fromhex(v)))/270 if c=='eye' else [0,0,0])
 # Heavy stepped rear citadel, flared mantel over drives
 a=-79 if est else -93
 hull('shadow',[(-275,37,-23,9),(-243,69,-65,29),(-186,76,-70,39),(a,64,-58,27),(-54,42,-24,22),(124,40,-24,21),(202,30,-20,15)])
 drives(-279,-19,18,3)
 hull('claret',[(-300,28,-4,4),(-239,77,-11,42),(-197,80,-9,50),(a,66,-8,35),(-57,43,-9,22),(184,32,-8,17)])
 hull('blood',[(-300,30,-4,0),(-239,82,-8,0),(-184,86,-8,1),(a,69,-8,0)])
 for s in [-1,1]:
  for j in range(7):
   z=-224+j*21;x=s*(74-j*1.7)
   block('steel',x,-22,z,13,78,20,3);block('claret',x+s*7,-27,z,5,60,16,2);block('brass',x+s*9,-22,z-8,4,74,2)
   side('blood',x+s*5,[(z-9,13),(z,34),(z+9,13)],10)
   if est:
    taper('brass',(x,-56,z),(x,-86+7*(j%2),z),5);taper('pale',(x,25,z),(x,48,z),4)
    with at(x+s*10,-25,z,s*pi/2):
     for u,h in [(0,6),(-4,-2),(4,-2)]:tube('eye',u,h,0,3,2,n=10)
  line('brass',s*79,[(-233,-3),(-181,-3),(-98,-3)],2.6)
  for j in range(6):line('steel',s*(28+j*8),[(-296+j*9,3),(-219+j*2,42-j*3)],2)
 for z in range(-62,106,16):taper('steel',(0,-18,z),(0,-36,z),8)
 if est:
  hull('claret',[(-239,22,28,47),(-216,39,24,98),(-188,40,24,98),(-160,30,25,38)])
  tower(-202,85,44,11);block('brass',0,78,-203,79,4,41)
  for z in [-247,-229]:
   block('steel',0,81,z,21,8,38)
   with at(y=81,z=z):drum('steel',0,37,6,4);drum('brass',30,5,6);drum('black',37,1,3)
  for z,y in [(-136,37),(92,21)]:
   with at(y=y,z=z):drum('steel',-6,22,8,4);drum('brass',16,47,4,.4)
  for z in [-99,-51,-3,45]:dorsal(z,34 if z<-75 else 22,1,.88)
  hangar(12,43,0,77,2)
  for s in [-1,1]:
   for j in range(11):
    z=-69+16*j;x=s*48
    side('steel',x,[(z-8,-19),(z-7,12),(z,25),(z+8,12),(z+8,-18),(z,-31)],12)
    if not -24<z<50:
     with at(x,0,z,s*pi/2):tube('brass',0,0,4,7,6,n=12);muzzle(0,0,9,10,4)
    taper('pale',(x,17,z),(x+s*6,35,z),3)
    taper('brass',(x,-18,z),(x+s*7,-40,z),4)
 else:
  # open rake underneath engine and two swept aerials behind the command deck
  for j,(z,b) in enumerate([(-216,-239),(-197,-220),(-167,-195),(-153,-185)]):
   yy=-133+j*5;beam('brass',(0,-55,z),(0,yy,b),3)
   if j:beam('steel',(0,yy,b),prev,3)
   prev=(0,yy,b)
  tower(-179,46,55,20);block('steel',0,79,-201,26,7,67,2)
  for z in [-228,-205]:beam('brass',(0,78,z),(0,137,z-(34 if slav else 16)),2.5)
  for y in ([] if slav else [118,134]):beam('steel',(0,y,-236),(0,y+3,-275),2)
  if slav:
   for j,z in enumerate([-97,-22,53]):
    bank(z,65 if j==0 else 50,12,74,'L' if j==1 else 'M',2 if j==1 else 4,29)
   for z in [-98,-42,13,70]:dorsal(z,34 if z<-60 else 25,2,.89)
  else:
   bank(-47,46,7,78,'M' if scion else 'L',3,26);hangar(31,43,4,76,3)
   for z in ([-74,-16,43] if scion else [-87,-48,-9,30,69,108]):dorsal(z,29 if z<-60 else 22,1 if scion else 2,.84)
 # blade prow: broad terraced Scion, pointed lower spur on Wage
 hull('claret',[(76,42,-20,20),(113,54,-32 if scion else -49,24),(182,51,-38,23),(233,41,-17,18),(266,29,-7,10) if not est else (293,23,-6,7)])
 hull('blood',[(84,44,9,23),(166,59,7,26),(233,46,4,18),(300,25,10,15) if not est else (300,25,0,5)])
 if not est and not scion:hull('steel',[(58,17,-21,-9),(99,28,-38,-10),(114,27,-62,-9),(123,25,-46,-8),(214,15,-14,-6)])
 for s in [-1,1]:
  line('brass',s*47,[(89,13),(185,13),(244,7)],2.6)
  for i in range(5):
   z=105+i*27;x=s*(51-max(0,i-2)*4);block('steel',x,0,z,17,27,26,3);block('blood',x+s*9,0,z,4,20,22,2)
   if scion:line('brass',x+s*12,[(z-9,6),(z,-6),(z+9,6)],1.7)
   else:
    with at(x+s*11,0,z,s*pi/2):tube('brass',0,0,0,6,3,n=10);tube('black',0,0,3,4,1,n=10)
  for i in range(5):block('brass',s*25,24-i*.9,139+i*21,5,4,19)
 if est or scion:
  block('steel',0,-24,209,86,20,54,4)
  for x in [-25,0,25]:
   block('black',x,-23,237,23,13,4);block('eye',x,-28,240,19,2,2);block('brass',x,-32,239,24,3,14)
 if est:
  for x in [-18,0,18]:muzzle(x,17,196,78,6,True)
 else:
  offsets={c:len(v) for c,v in P.items()}
  ninePorts((5,4) if scion else (4,4) if slav else (3,3))
  for c,v in P.items():
   for piece in v[offsets.get(c,0):]:
    piece.apply_scale([1,1,.74]);piece.apply_translation([0,-2,293-299*.74])
 sc=tr.Scene()
 for c,v in P.items():
  if v:
   m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
 sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale((1.24 if est else 1.22 if scion or slav else 1.2)/sc.extents[2]);path='/workspace/legion'+k+'.glb';sc.export(path);return k,sc.extents.round(7).tolist(),path
if __name__=='__main__':install([legion(k) for k in ['est485','wage482','scion484','slav486']])
