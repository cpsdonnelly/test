from PIL import Image,ImageDraw,ImageColor
import json
# Lower front of the court book faces +z, a navy mortarboard rests on its spine.
w,h,d=16,16,14
pal=['#17162e','#293256','#405788','#6687bc','#814219','#d68c29','#ffc547','#ffec9a','#b6a48c','#f9e7bf','#fffbdc','#821b39','#e03547','#46a6ba','#8fe9ee']
a={}
for y,dx,dz,col in [(0,2,3,'1'),(1,2,3,'6'),(2,3,4,'2')]:
 for x in range(dx,w-dx):
  for z in range(dz,d-dz):
   if (x in (dx,w-dx-1) and z in (dz,d-dz-1)):continue
   a[x,y,z]=col
for x in range(1,15):
 for z in range(2,12):
  n=min(x,15-x);b=0 if n in [1,7] else 1
  for y,col in [(3,'5'),(4,'7'),(5,'9'),(6,'a'),(7,'b')]:
   a[x,y+b,z]=col if y<7 or n not in (3,4,5) or z not in (4,6,8,10) else '9'
for x in [7,8]:
 for z in range(7,14):a[x,8,z]='d'
 for y in range(4,9):a[x,y,13]='c' if x==7 else 'd'
for x in range(4,12):
 for z in range(3,10):
  if (x-7.5)**2+(z-6)**2>16:continue
  for y in range(8,13):a[x,y,z]=('1','3','6','2','2')[y-8]
for x in range(16):
 for z in range(13):
  v=abs(x-7.5)+abs(z-6)*1.18
  if v<=8:
   a[x,13,z]='1';a[x,14,z]='4' if v>=7 else '3' if x<=7 else '2'
for x in range(7,14):a[x,15,6]='7' if x>8 else '8'
for z in range(6,10):a[13,15,z]='7'
for y in range(9,16):a[13,y,9]='8' if y==12 else '7'
for y in range(9,12):a[14,y,9]='6'
for x in [6,7,8,9]:a[x,1,11]='8' if x in [7,8] else '7'
assert all(0<=x<w and 0<=y<h and 0<=z<d for x,y,z in a)
json.dump(dict(size=[w,h,d],palette=pal,layers=[[''.join(a.get((x,y,z),'.') for x in range(w)) for z in range(d)] for y in range(h)]),open('trophies/conquer.json','w'))
im=Image.new('RGBA',(660,660));g=ImageDraw.Draw(im)
def p(x,y,z):return (round(330+(x-8)*29-(z-7)*9),round(330-(y-8)*28+(x-8)*3.5+(z-7)*12))
for (x,y,z),c in sorted(a.items(),key=lambda item:sum(item[0])):
 color=ImageColor.getrgb(pal[int(c,16)-1]);f=lambda i,j,k:p(x+i,y+j,z+k)
 for adj,v,light in [((0,0,1),[f(0,0,1),f(1,0,1),f(1,1,1),f(0,1,1)],.94),((1,0,0),[f(1,0,0),f(1,0,1),f(1,1,1),f(1,1,0)],.72),((0,1,0),[f(0,1,0),f(1,1,0),f(1,1,1),f(0,1,1)],1.09)]:
  if tuple(i+j for i,j in zip((x,y,z),adj)) not in a:g.polygon(v,fill=tuple(min(255,int(t*light)) for t in color))
im=im.crop(im.getbbox());im.thumbnail((238,238),Image.Resampling.LANCZOS);icon=Image.new('RGBA',(244,244));icon.paste(im,((244-im.width)//2,(244-im.height)//2));icon.save('/tmp/academy569.png')
