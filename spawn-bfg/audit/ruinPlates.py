# The four line battleships; the swept Repulsive and Styx. Side silhouettes based on creator plates 2026-12-20.
from darkFoundry import *

def rake(z,y,sty=False,desp=False):
 # Command stem and the canted fork abaft it
 tower(z,y,46 if not sty else 34,33,True)
 hull('claret',[(z-65,9,y+26,y+31),(z-43,18,y+18,y+34),(z-12,17,y+9,y+31)])
 for s in [-1,1]:
  a=(s*12,y+29,z-49);b=(s*(18 if not sty else 13),y+(81 if not sty else 62),z-(67 if desp else 50 if sty else 87))
  taper('brass',a,b,3.6,.72);taper('steel',a,tuple(np.mean([a,b],axis=0)),5.1,2.8)
  if desp or sty:
   for frac in [.68,.91]:
    p=np.array(a)*(1-frac)+np.array(b)*frac;beam('silver',p,p+[0,0,-23 if desp else -9],1.2)
 if sty:taper('silver',(0,y+29,z-64),(0,y+88,z-64),3)

def buttresses(z,end,w,low,top,n):
 for s in [-1,1]:
  for i in range(n):
   step=(end-z)/n;a=z+step*i;b=a+step;m=(a+b)/2
   outline=[(a+.8,low+6),(m,low),(b-.8,low+5),(b-.8,top-6),(m,top),(a+.8,top-6)]
   side('steel',s*w,outline,6);side('claret',s*(w+3),[(m+(u-m)*.83,(top+low)/2+(y-(top+low)/2)*.84) for u,y in outline],2.6)
   line('brass',s*(w+4),[(a,top-5),(m,top+1),(b,top-5)],1.45)
   if i:line('brass',s*(w+3),[(a,top-6),(a,low+4)],1.05)

def swept(k):
 sty=k=='styx';rep=k=='repulsive';desp=k.startswith('despoiler');bay=k=='desecrator';rel=k=='relictor';torp='Fish' in k
 # Shallower weapon waist cradled by a high-backed engine block.
 end=-80 if rep else -87 if sty else -76;start=109 if rep or sty else 94
 hull('shadow',[(-272,26,-12,7),(-234,45,-39,32),(-171,51,-51,36),(end,48,-42,30),(end+20,38,-27,24),(start,37,-19,25),(start+50,34,-16,25)])
 hull('blood',[(-300,3,0,3),(-263,32,-7,16),(-218,45,-4,32),(-161,50,2,44),(end,47,3,37)])
 hull('brass',[(-299,4,-1,1),(-253,43,-7,-3),(-216,49,-6,-2),(end,48,-1,3)])
 hull('steel',[(-242,28,-24,-16),(-207,40,-53,-23),(-180,43,-77,-35),(end-15,43,-73,-34),(end+6,38,-39,-23)])
 drives(-270,-15,11.5)
 for s in [-1,1]:
  side('claret',s*43,[(-234,-10),(-91,-8),(end,-46),(end-9,-67),(-186,-68)],9)
  for j in range(7):
   z=-191+j*16
   block('steel',s*48,-36,z,6,54,13,2);block('brass',s*51,-29,z,2,42,2)
  side('shadow',s*40,[(-253,-10),(-211,-10),(-178,-66),(-201,-55)],9)
  for j in range(4):line('silver',s*45,[(-240+j*9,-17-j*8),(-214+j*6,-17-j*8)],1.6)
  for j in range(3):beam('brass',(s*(7+10*j),12+j*3,-279+12*j),(s*(10+12*j),40,-194),2.1)
  # Underslung vanes, backwards sweep on the battleships, serrated Styx.
  if sty:
   shape=[(-215,-41),(-112,-46),(-128,-64),(-139,-112),(-196,-92)]
   side('claret',s*23,shape,9)
   for i in range(5):
    z=-196+14*i;line('brass',s*28,[(z-9+i*4,-51),(z,-91-5*i)],1.6);taper('steel',(s*23,-89-5*i,z),(s*23,-100-5*i,z),4)
  else:
   root=-196 if desp else -213 if rep else -208;deep=-145 if rep else -151 if desp else -136 if bay else -141;span=86 if rep else 74
   A=(root,-58);B=(root+span,-58);C=(root+span-42,deep+17);D=(root-17,deep)
   p=Polygon([A,B,C,D]);x=23
   if rep:
    for i in range(4):
     z=root+6+i*18;pts=[(z-7,-84),(z+1,-73),(z+8,-78),(z+7,-87),(z-3,-97),(z-10,-93)];p=p.difference(Polygon(pts))
   elif not bay:
    for j in range(3):
     t=(j+.5)/3;a=root+span*t;b=root-17+(span-25)*t;y=deep+17*t
     p=p.difference(Polygon([(a-9,-71),(a+8,-71),(b+6,y+9),(b-6,y+5)]))
   side('claret' if not bay else 'steel',s*x,p,6)
   line('brass',s*26,[A,D,C,B],2.2)
   for j in range(1,4 if rep else 3):
    t=j/(4 if rep else 3);z=root+span*t;z2=root-17+(span-25)*t;y=deep+17*t
    line('steel',s*26,[(z if not rep else z-17,-66 if not rep else -99),(z2,y)],2)
   if rep:
    for j in range(5):taper('pale',(s*23,deep+5+j*3,root-14+12*j),(s*23,deep-7+j*3,root-17+12*j),3)
  # fine ventral teeth below the waists
  for i in range(9):
   z=-63+19*i;taper('steel',(s*30,-16,z),(s*30,-36-(i%2)*5,z),6,1,6)
  block('brass',s*32,-23,15,5,4,193)
 buttresses(-208,end,49,0,37,7 if rep else 6)
 block('claret',0,36,-142,68,13,112,4);block('brass',0,42,-145,69,3,98)
 rake(-142 if not sty else -112,42,sty,desp)
 for s in [-1,1]:
  for i in range(6):block('eye',s*34.3,37,-180+i*13,1.5,2.5,6)
 if sty:
  hull('blood',[(91,38,-19,26),(149,45,-32,24),(219,38,-25,19),(289,10,-2,4),(300,2,0,2)])
  for s in [-1,1]:
   side('steel',s*34,[(138,14),(205,12),(255,5),(214,-50),(161,-31)],8);line('brass',s*39,[(144,14),(207,13),(250,4),(217,-49)],2.3)
   for j in range(3):line('brass',s*40,[(139+j*29,11),(156+j*29,-4),(168+j*29,11)],1.5)
  for z in [-36,61]:hangar(z,42,-1,94,2)
  bank(169,39,-11,74,'M',3,21);dorsal(53,24,1,.86);dorsal(179,22,2,.74)
  taper('steel',(0,-25,-42),(0,-105,-42),6,3);beam('brass',(0,-79,-65),(0,-79,-19),2.6)
 elif rep:
  hull('blood',[(98,38,-20,27),(126,47,-37,36),(209,44,-37,29),(261,30,-36,7),(297,13,-36,-29)])
  buttresses(116,213,44,-32,27,5)
  for s in [-1,1]:
   side('claret',s*34,[(205,27),(250,13),(277,-32),(200,-34)],6);line('brass',s*37,[(209,26),(251,11),(274,-32),(200,-33)],2)
   for i in range(3):
    with at(38*s,-18+i*9,252-i*6,s*pi/2):tube('black',0,0,-3,3,4,n=12)
  inset(293,-21,.77,.96,.55,(3,3))
  for z in [-35,59]:bank(z,45,1,93,'M',4,39)
  for z in [-93,39,98]:dorsal(z,43 if z<0 else 38,1,.72)
 elif desp:
  hull('claret',[(82,37,-20,25),(120,46,-45,35),(201,41,-37,25),(230,36,-17,19),(247,31,1,16),(299,4,2,4)])
  hull('brass',[(130,45,-4,0),(218,43,-6,-2),(247,32,0,3),(299,4,1,3)])
  bank(-10,45,5,126,'M',5,32);hangar(89,43,1,69,1)
  for s in [-1,1]:
   side('steel',s*31,[(111,-11),(241,-10),(183,-48),(137,-45)],10)
   for i in range(3):block('brass',s*37,-24,148+i*16,4,22,3)
  block('steel',0,-14,237,54,34,38,4)
  for row in ([-24] if torp else [-22,-9]):
   for s in [-1,1]:
    block('black',s*12,row,257,21,10,4);block('eye',s*12,row-3,259,18,1.4,1)
  if torp:
   offsets={c:len(v) for c,v in P.items()}
   ninePorts()
   for c,v in P.items():
    for piece in v[offsets.get(c,0):]:
     piece.apply_scale([.745,.74,.43]);piece.apply_translation([0,-8,284-299*.43])
  for z,h in [(-88,56),(4,43),(128,34)]:
   block('steel',0,h-9,z,29,20,29,3);dorsal(z,h,1,.92)
 else:
  hull('claret',[(86,36,-17,22),(122,44,-21,31),(160,47,-49,32),(206,40,-21,23),(215,35,-17,18)])
  ninePorts()
  buttresses(122,206,43,-14,26,3)
  for s in [-1,1]:
   taper('steel',(s*22,-16,158),(s*22,-61,158),12,.4,6)
   for j in range(3):
    with at(s*47,5,137+j*27,s*pi/2):tube('brass',0,0,-3,6,5,n=8);tube('black',0,0,2,4,1,n=8)
   for j in range(4):block('eye',s*(35-j*3.6),1,222+j*12,5,3,6)
  if bay:bank(-42,45,3,79,'L',2);hangar(55,44,1,111,1)
  elif rel:bank(-48,45,3,58,'L',2);bank(46,45,3,129,'M',6)
  else:bank(16,45,3,188,'L',4)
  for z in ([-63,9,80] if bay or rel else [-29,57]):dorsal(z,26,3,.75)
