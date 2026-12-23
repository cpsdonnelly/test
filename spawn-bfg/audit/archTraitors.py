from darkFoundry import inset
from darkFoundry import *
def traitor(k):
 # Pre-heresy pattern: engine hood, angular beak, split level artillery and deep stern rudder
 carrier=k.startswith('retaliator');mixed=k.startswith('nephilim');torp='Fish' in k
 hull('shadow',[(-268,42,-25,24),(-223,54,-48,46),(-131,52,-51,46),(-112,45,-34,31),(106,42,-31,33),(145,39,-24,18)])
 hull('blood',[(-300,5,25,32),(-253,49,12,58),(-200,56,12,61),(-152,50,17,58),(-139,41,21,43)])
 hull('brass',[(-299,7,22,25),(-250,51,13,16),(-195,57,12,15),(-144,49,18,21)])
 drives(-289,-11,14)
 block('steel',0,0,115,98,77,16,5);block('brass',0,0,122,96,76,4)
 hull('blood',[(121,44,-23,28),(178,39,-19,26),(203,32,-17,15),(244,19,-9,-1),(272,8,-7,-3)])
 hull('brass',[(124,46,-22,-18),(187,42,-19,-15),(258,13,-9,-6)])
 for s in [-1,1]:
  side('claret',s*40,[(128,-17),(128,25),(181,23),(215,3),(197,-14)],6)
  line('brass',s*44,[(128,25),(134,-12),(190,-10),(155,3),(143,-4)],2.3);line('pale',s*44,[(159,23),(178,19),(206,1),(190,2),(173,13)],2)
  # diagonal chevron stern coaming
  for j in range(5):
   z=-247+20*j;side('claret',s*52,[(z,20),(z+21,20),(z+21,60),(z,60)],7);line('brass',s*56,[(z,59),(z+1,21),(z+20,20)],1.5);line('steel',s*56,[(z,33),(z+10,25),(z+20,33)],1.7)
  block('steel',s*50,-14,-190,13,49,116,3)
  for j in range(6):block('shadow',s*57,-14,-235+j*18,4,39,15,2)
  # projecting triangular sponson
  pad('claret',Polygon([(s*51,-236),(s*85,-207),(s*73,-185),(s*50,-166)]),-24,-12,2)
  beam('brass',(s*85,-12,-207),(s*73,-12,-185),2.4)
  # twin armoured rudders
  outline=[(-224,-39),(-139,-35),(-139,-93),(-164,-106),(-201,-106),(-224,-66)]
  side('steel',s*24,outline,19);side('claret',s*34,[(-220,-45),(-144,-45),(-144,-89),(-165,-101),(-198,-101),(-220,-65)],5)
  line('brass',s*37,[(-218,-63),(-197,-100),(-165,-100),(-165,-44)],2)
  line('silver',s*37,[(-200,-76),(-177,-76),(-177,-95)],1.8)
  for j in range(5):block('brass',s*37,-55,-213+14*j,2,19,2)
  block('steel',s*29,-29,-2,32,13,223)
  for j in range(6):block('brass',s*41,-32,-96+37*j,10,10,6)
 if torp:
  inset(280,-5,.72,1,.66,(3,3))
 else:
  lathe('steel',0,-5,246,[(0,10),(22,8),(24,9),(37,9),(42,4),(54,2)],True,12);tube('brass',0,-5,273,9.4,4,n=12)
 # two-level bridge: no dorsal guns
 block('shadow',0,61,-186,53,13,78,4);block('brass',0,67,-185,54,3,75)
 tower(-175,67,37,31,True);tower(-201,83,26,29)
 for s in [-1,1]:
  z=-209 if not carrier else -197;taper('steel',(10*s,85,z),(10*s,148 if s==1 else 135,z),4,1);beam('brass',(s*10,106,z),(s*10,111,z),4)
 block('wash',0,35,0,38,22,44,3);tower(0,44,27,24,True)
 if carrier:
  for z in [-65,65]:hangar(z,50,17,81,2)
  bank(-55,46,-13,107,'L',2,22);bank(55,46,-13,107,'M',4,22)
 elif mixed:
  hangar(-63,50,17,84,1);bank(60,45,18,93,'M',4,23);bank(0,46,-13,214,'M',9,22)
 else:
  bank(0,46,-13,218,'L',4,25)
  for z in [-66,66]:bank(z,46,18,85,'L',1,25)

def killer():
 # forked lower blades, concentric barrel, wide reactor and open Gothic buttress
 hull('shadow',[(-286,34,-27,16),(-241,48,-41,27),(-195,58,-56,39),(-128,63,-57,39),(-27,58,-40,24),(27,42,-35,18)])
 drives(-297,-8,13,3)
 for i in range(5):
  r=[34,38,42,45,49][i];z=-279+i*15
  hull('brass' if i==2 else 'steel',[(z,r,-r+1,r-10),(z+10,r+2,-r,r-9)])
 block('claret',0,-41,-159,105,37,126,4);block('brass',0,-57,-159,107,4,130)
 for s in [-1,1]:
  for i in range(7):block('steel',s*54,-42,-214+i*17,7,28,5)
  for i in range(5):block('brass',s*56,-7,-240+i*9,9,49,4)
  # Curved piers frame three clear rectangular lights
  def rail(t,v):return (-218+113*t+v*(7-40*t)+(11-32*t)*sin(v*pi),-56-v*(135-31*t)+8*t*v*(1-t))
  def curve(t):return [rail(t,j/16) for j in range(17)]
  p=Polygon(curve(0)+curve(1)[::-1])
  for j in range(3):
   a=(j+.19)/3;b=(j+.83)/3
   p=p.difference(Polygon([rail(a,v) for v in np.linspace(.16,.93,14)]+[rail(b,v) for v in np.linspace(.16,.93,14)[::-1]]))
  side('steel',s*27,p,8)
  for t in [0,.333,.666,1]:
   q=curve(t);line('brass',s*31,q[::2],1.8)
   with at(31*s,-65,q[0][0],s*pi/2):tube('blood',0,0,-1,6,4,n=8);tube('pale',0,0,3,3,2,n=8)
  line('brass',s*31,[rail(t,1) for t in np.linspace(0,1,8)],2)
  for i in range(3):
   z=-110+i*46;block('steel',s*48,-8,z,10,81,16,3);block('brass',s*53,-8,z,4,90,5)
  side('claret',s*19,[(5,-12),(119,-15),(95,-60),(53,-43),(5,-41)],23)
  line('brass',s*31,[(9,-38),(59,-41),(96,-56),(117,-17)],2)
  for j in range(2):
   h=-38-j*17;tube('steel',s*19,h,82,6,60+11*j,3.5,12);tube('brass',s*19,h,138+11*j,4,5,3,12)
 bank(-121,54,-4,150,'M',6,24);bank(-70,59,22,166,'M',4,23)
 for i in range(3):
  for s in [-1,1]:
   with at(s*26,0,-94+i*45):dorsal(0,46-i*4,1,1.05)
 block('claret',0,40,-142,83,22,83,5);block('steel',0,55,-163,56,39,42,4);tower(-155,68,40,33)
 for s in [-1,1]:
  for i in range(3):taper('brass',(s*31,42,-182+14*i),(s*31,90-i*6,-182+14*i),5,2)
 # blade mast
 with at(0,25,-216):
  drum('blood',0,100,22,4,8);drum('brass',98,5,6,n=8);drum('steel',102,25,6,.25,8)
  for i in range(8):
   a=i*pi/4;beam('brass',(22*cos(a),1,22*sin(a)),(4*cos(a),100,4*sin(a)),1.6)
 # Armageddon Gun dorsal spine. Separate lower torpedo rack under the beam.
 lathe('steel',0,1,0,[(0,32),(100,26),(141,23),(163,21),(226,11),(277,6),(300,2.7)],True,16)
 for z,r in [(12,34),(75,30),(138,26),(184,20),(224,14),(252,11),(272,8)]:tube('brass',0,1,z,r,6,n=16)
 for i in range(8):
  a=i*pi/4;beam('claret',(30*cos(a),1+30*sin(a),8),(23*cos(a),1+23*sin(a),162),3.5);beam('brass',(23*cos(a),1+23*sin(a),162),(8*cos(a),1+8*sin(a),239),1.7)
 for s in [-1,1]:
  for i in range(8):block('eye',s*(33-i*1.21),2,28+i*16,3,3,7)
 tube('warp',0,1,299,2.1,1.4);block('shadow',0,-34,93,27,24,32);fish(116,-34,3,3.65)
