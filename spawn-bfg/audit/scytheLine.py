from darkFoundry import inset
# The spined cruiser line: trace bow/keel profiles independently of the gun decks.
from raiderPlates import *
from ruinPlates import buttresses

fits={'murder':'MM','murderLance249':'LM','carnage':'MM','inferno':'LM','slaughter':'ML','devastation':'LB','hades':'MM','hecate':'MB','acheron':'LL','fanatic':'M','schismatic':'L','heretic':'M'}
def scythe(k):
 decks=fits[k];light=len(decks)==1;heavy=k in ['hades','hecate','acheron'];fan=k=='fanatic';torp=k=='schismatic';fast=k=='slaughter';trident=k=='hecate' or fast or fan
 lance=k in ['murder','murderLance249','hades','fanatic'];slim=k in ['carnage','murder','murderLance249'];wing=k in ['inferno','acheron','devastation','heretic','schismatic']
 # drawing landmarks: breakwater, bell cowl, bottom of rudder and end of deep gun apron
 a=-59 if light else -89 if slim else -107;f=57 if light else 82 if k=='acheron' else 72 if slim else 75
 rear=-167 if k=='acheron' else -148 if light or fast else -143 if slim else -158
 deep=-136 if light else -102 if slim else -113 if fast else -121;apron=-69 if k in ['inferno','acheron','devastation'] else -51 if slim else -80 if fast else -67
 hull('shadow',[(-264,19,-7,9),(-222,42,-34,28),(-177,49,-52,39),(a,45,-57,31),(a+24,39,-44,25),(4,37,-31,23),(f+63,34,-26,22)])
 hull('steel',[(-238,32,-21,-2),(-202,41,-53,-4),(-172,44,apron+2,-8),(-22,39,apron+3,-10),(-4,35,-34,-11)])
 hull('claret',[(-300,2,-2,1),(-255,34,-4,15),(-205,45,-2,32),(-144,48,-1,39),(a,46,1,37)])
 hull('brass',[(-300,2,-3,0),(-263,38,-6,-2),(-219,49,-7,-3),(a,49,-6,0)])
 drives(-246,-24,12.7 if fast else 10.8,3 if fast else 2)
 # Serrated rudder sweeps forward under the cathedrals. Separate short apron fangs under the first deck.
 for s in (-1,1):
  p=[(rear-57,-29),(rear+59,-35),(rear+38,deep+3),(rear-35,deep+32)]
  side('shadow',s*28,p,15);line('brass',s*36,p[1:],2.35)
  for j in range(6):
   z=rear-37+14*j;y=deep+31-5.7*j
   side('blood' if j%2==0 else 'claret',s*36,[(z-16,-42),(z-1,-42),(z+8,y+3),(z,y-6),(z-6,y+8)],5)
   line('brass',s*39,[(z-8,-48),(z,y-5)],1.75);taper('steel',(s*35,y+3,z),(s*35,y-10,z+1),4,1,6)
  side('wash',s*46,[(-235,-8),(a-3,-8),(a+13,-37),(a,-60),(-188,-56)],8)
  for j in range(4):line('silver',s*51,[(-223+7*j,-13-8*j),(-181+4*j,-13-8*j)],1.7)
  for j in range(4):
   z=-169+(a+165)*j/4;block('claret',s*51,-27,z,6,38,11,2);block('brass',s*55,-21,z,3,29,3)
  side('steel',s*37,[(a-28,-29),(-8,-20),(-18,apron+2),(a-12,apron)],10);line('brass',s*44,[(a-14,apron+5),(-18,apron+5)],2.25)
  for z in range(a,-12,15):
   block('claret',s*43,(apron-25)/2,z,5,-apron-24,11);taper('steel',(s*39,apron+6,z),(s*40,apron-9,z),6,.7,6)
  for z in range(-5,157,16):taper('steel',(s*28,-19,z),(s*28,-40-(z%3)*3,z+1),8,.6,6)
  for j in range(4):
   z=-279+17*j;beam('brass',(s*(10+j*9),-2,z),(s*(9+j*9),29+j,-224+12*j),2.1)
 buttresses(-207,a,49,-4,36,5 if light else 4)
 # Steeples abaft a separate windowed bridge. Hecate and Slaughter share the three-tined aerial.
 root=-145 if light else -153 if slim or k=='acheron' else -139
 hull('blood',[(root-55,20,28,35),(root-24,33,21,59),(root+12,33,26,58),(root+49,24,26,34)])
 for s in [-1,1]:
  line('brass',s*32,[(root-42,33),(root-19,57),(root+7,57),(root+40,32)],2.4)
  for j in [-1,0,1]:block('eye',s*33,42,root+j*8,2,3,4)
 barb(root-3,52,78 if light else 87 if fast else 71,8);barb(root+19,41,60 if slim else 74,5.5)
 if trident:
  block('brass',0,73,root-21,10,5,41);barb(root-39,72,56 if not fan else 34,4.6)
 else:barb(root-25,45,30,4.5)
 b=-56 if light else a+19
 block('wash',0,33,b,38,32,36,5);tower(b,46,40 if not light else 45,27)
 for s in [-1,1]:line('brass',s*20,[(root+19,50),(b-10,63)],2.1)
 # Real broadside modules, not just different paint. Bay recesses project beyond the edge.
 d=(f-a)/len(decks)
 for i,slot in enumerate(decks):
  z=a+d*(i+.5)
  if slot=='B':hangar(z,44,0,d-1,2)
  else:
   count=2 if slot=='L' else 4 if light or k=='carnage' and i==1 else 3 if d>76 else 2
   bank(z,46,3,d-2,slot,count,40 if slim or light else 35)
   for s in [-1,1]:
    for j in range(count):
     u=z+((j+.5)/count-.5)*d
     side('steel',s*44,[(u-10,-14),(u+10,-14),(u+8,-31),(u,-40),(u-8,-31)],10)
     line('brass',s*50,[(u-10,-15),(u,-33),(u+10,-15)],1.5)
 block('steel',0,22,(a+f)/2,49,10,f-a,3)
 if heavy:
  for z,y in [(-12,59),(49,44)]:
   block('wash',0,(y+25)/2,z,29,y-23,32,3);dorsal(z,y,1,.91)
 elif fan:
  hull('claret',[(1,19,19,25),(38,26,19,68),(70,16,17,30)]);barb(36,58,48,6)
 elif k=='inferno':
  for z in [-5,63]:barb(z,27,58,3.6)
  with at(y=-24,z=61,flip=True):barb(0,0,72,4)
 elif k in ['devastation','slaughter','murder','murderLance249']:barb(52,26,54 if not fast else 46,3.6)
 else:
  for z in [5,42]:block('blood',0,27,z,24,7,26,2)
 # Trussed blade bow seated on a curved shoulder. Brow lower than lowest dorsal gun line.
 hull('steel',[(f-4,36,-26,23),(f+30,49,-34,30),(f+58,48,-27,29),(196,40,-36,19),(252,24,-9,9)])
 for s in [-1,1]:
  x=s*48
  side('claret',x,[(f+1,-21),(f+1,21),(f+22,33),(f+49,21),(f+52,-16),(f+20,-30)],12)
  line('brass',s*55,[(f+2,1),(f+21,13),(f+51,2)],2.2)
  for y in [-13,15]:block('steel',s*56,y,f+24,4,8,25,1)
 if fan:
  hull('blood',[(103,39,-26,25),(156,52,-40,31),(213,44,-44,33),(257,25,-13,8),(300,3,-5,-1)])
  for s in [-1,1]:
   side('wash',s*51,[(120,5),(174,25),(216,25),(240,-1),(213,-41),(156,-36)],8)
   line('brass',s*56,[(188,24),(216,-5),(190,-38)],3)
   with at(s*54,-7,149,s*pi/2):
    for x in [-13,0,13]:tube('brass',x,0,-2,6,5,n=10);tube('black',x,0,3,4,1,n=10)
   muzzle(s*11,-3,222,66,8,True)
  dorsal(100,29,2,.68);dorsal(173,31,2,.63)
 elif torp:
  for t in [-1,1]:
   with at(y=t*3,flip=t<0):
    hull('blood',[(107,40,2,26),(170,52,5,32),(231,39,10,25),(298,6,11,13)])
    for s in [-1,1]:line('brass',s*41,[(135,5),(232,8),(273,12)],2)
  inset(277,-1,1.19,.97,.57,(4,))
 else:
  tip=-60 if wing else -48 if fast or k=='hecate' else -41
  hull('claret',[(115,45,-22,28),(150,52,-28,32),(211,45,-20,24),(268,28,-6,8),(300,3,-2,0)])
  hull('brass',[(118,44,-4,1),(150,55,-4,0),(221,49,-5,0),(268,32,-5,-2),(299,3,-3,-1)])
  for s in [-1,1]:
   side('steel',s*36,[(130,-6),(258,-6),(222,tip),(137,-27)],12)
   side('claret',s*43,[(153,-9),(244,-9),(219,tip+7),(156,-28)],5)
   for i in range(4):line('brass',s*46,[(168+i*26,-7),(150+i*24,-31+i*(tip+31)/3)],2.5)
   line('steel',s*46,[(147,-19),(246,-23)],3)
   side('blood',s*47,[(122,23),(218,21),(265,-1),(143,-1)],7)
   line('brass',s*51,[(124+i*20,21-19*(i%2)-i*.35) for i in range(6)]+[(239,9)],2.05)
   line('brass',s*51,[(120,24),(220,21),(265,-1)],2)
   if lance:muzzle(s*13,-14,221,60,8,True)
  if not lance:
   dorsal(155,31,3,.89);dorsal(213,21,3,.65)
  else:
   for z in [152,188]:block('steel',0,28,z,38,7,28,2);block('brass',0,32,z,24,2,6)
