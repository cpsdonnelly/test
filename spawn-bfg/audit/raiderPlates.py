from darkFoundry import inset
# 20 Dec, the four short raider plates. Drawing units: +z prow, x transverse.
from darkFoundry import *

def shutter(z,y,count,r):
 for i in range(count):
  x=(i-(count-1)/2)*2.25*r
  lathe('brass',x,y,z,[(-12,r),(-1,r),(0,r*.85),(0,r*.77),(-6,r*.74)],True,16);tube('black',x,y,z-6.3,r*.74,.55,n=16)

def barb(z,y,h,r=5):
 with at(y=y,z=z):
  drum('shadow',-2,h*.23,r*1.5,r,8);drum('brass',h*.19,3,r*1.34,n=8);drum('steel',h*.22,h*.62,r,r*.66,8);drum('brass',h*.79,2,r*.93,n=8);drum('pale',h*.83,h*.17,r*.76,.3,8)

def raider(k):
 # compact single-fin Iconoclast, single spindle Idolator, armoured cylinder on Infidel & Havoc
 icon=k=='iconoclast';idol=k=='idolator';hav=k=='havoc';inf=k=='infidel'
 w=62 if icon else 48 if inf or hav else 42;end=-120 if icon else -163 if inf else -171
 hull('steel',[(-279,w*.68,-45,30),(-249,w,-61,42),(end-25,w,-56,42),(end,w*.86,-35,34),(end+30,33,-24,27),(124,34,-21,26),(181,28,-16,21)])
 hull('claret',[(-289,23,6,32),(-245,w-2,3,54),(end,w-4,1,44),(end+26,29,2,31),(141,30,2,30)])
 hull('shadow',[(end-6,39,-39,12),(end+29,34,-39,9),(88,34,-34,13),(151,28,-17,14)])
 drives(-295,-5,21 if icon else 17 if inf else 16)
 low=-146 if icon else -125 if inf else -113 if hav else -101
 for s in [-1,1]:
  # inset longitudinal engine covers, piping and girders
  if icon:
   for y in [-29,14]:
    block('shadow',s*w,y,-206,12,38,152,5);block('claret',s*(w+6),y,-204,9,29,131,4)
    for j in range(3):block('steel',s*(w+11),y,-250+46*j,4,19,41,2)
   block('brass',s*(w+6),-8,-198,14,4,148)
  else:
   with at(x=s*(w-4)):
    tube('shadow',0,-7,-278,23,91,n=12);tube('blood',0,-7,-269,21,77,n=12)
    for z in [-270,-198]:tube('brass',0,-7,z,24,5,n=12)
    block('steel',s*19,-7,-230,9,19,64,4)
   block('brass',s*(w-8),-39,-223,14,5,93)
  left=-233 if icon else -260;right=end-6
  p=[(left,-35),(right+18,-32),(right-19,low),(left+7,low+22)]
  side('claret',s*21,p,13);line('brass',s*28,p[1:],2.5)
  for j in range(4):
   f=j/4;line('steel',s*28,[(left+(right-left)*f,-46),(left+7+(right-left-26)*f,low+22-22*f)],4)
  line('brass',s*37,[(end,-13),(122,-13)],2.6)
  for i in range(5):
   z=end+33+i*42;block('wash',s*34,2,z,12,43,35,3);block('claret',s*40,1,z,6,28,27,2);block('steel',s*44,1,z,3,13,19);block('brass',s*41,22,z,4,8,34)
   taper('steel',(s*23,-26,z),(s*23,-45-8*(i%2),z),10,1,6)
 block('wash',0,42,-222,w*1.36,24,67,6)
 if icon:
  # One centreline fin abaft the midships guns. Low swept tip, inset cheeks.
  block('steel',0,39,-115,36,20,55,4)
  side('steel',0,[(-141,45),(-90,45),(-120,90),(-145,98)],14,1.4)
  for s in [-1,1]:
   side('claret',s*7,[(-136,49),(-100,49),(-123,86),(-140,91)],2,.55)
  side('brass',0,[(-145,94),(-118,86),(-120,91),(-145,99)],15,.65)
  tower(65,36,49,30,True);block('shadow',0,30,65,67,22,39)
  hull('blood',[(78,34,-25,28),(132,49,-42,31),(215,44,-43,29),(265,33,-55,23),(296,30,-71,-61)])
  for s in [-1,1]:
   side('steel',s*38,[(190,14),(280,18),(297,-69),(211,-42)],10);side('claret',s*44,[(209,9),(274,11),(289,-60),(224,-39)],4)
   for i in range(3):block('brass',s*48,-6,116+i*37,8,56,7,2)
  block('steel',0,24,196,91,13,163,3);block('brass',0,17,204,95,4,168);dorsal(147,31,3,1.34)
  for z in [-230,-180,-59]:dorsal(z,54 if z<-140 else 31,2,.99)
 else:
  tower(-203 if not idol else -239,52,56,34,True)
  if idol:barb(-263,45,92,7);barb(-181,37,88,6)
  else:
   barb(-238,46,124 if inf else 99,5);hull('blood',[(-300,8,80,84),(-259,25,72,86),(-213,22,70,85)])
  if idol:
   hull('claret',[(12,36,-21,21),(65,48,-38,36),(122,41,-49,30),(166,37,-62,13),(181,26,-8,7)])
   for s in [-1,1]:
    line('brass',s*40,[(51,-29),(159,-61),(171,-4)],2.5)
    for z in [59,95,131]:line('steel',s*44,[(z,-9),(z+11,-32),(z+24,-9)],3)
   tube('steel',0,0,145,25,55,18,12);muzzle(0,0,195,104,12,True);dorsal(100,30,2,1.68)
  else:
   hull('blood',[(56,34,-28,31),(97,50,-42,35),(190,42,-38,33),(237,36,-17,19),(264,34,-8,3)])
   block('brass',0,-7,177,110,6,193);block('steel',0,30,155,103,10,164,3)
   for s in [-1,1]:
    side('claret',s*49,[(80,-6),(244,-6),(221,29),(83,29)],6)
    if inf:line('pale',s*54,[(89+16*i,2+21*(i%2)) for i in range(10)],3.2)
    else:line('brass',s*53,[(82,26),(224,26),(242,-4)],2.6)
   if inf:
    inset(290,-4,1.31,1.6,.78,(2,))
   else:
    for x in [-13,13]:muzzle(x,-17,216,79,9)
   dorsal(125,35,2 if inf else 3,1.44)
  for z in [-83,-13]:dorsal(z,31,2,1.08)
