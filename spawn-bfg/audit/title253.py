# Keep the approved crop and grade from plate236; add lens glows in plate coordinates.
from PIL import Image,ImageDraw,ImageFilter
exec(open('audit/plate236.py').read().replace("s=s.crop(s.getbbox())", "origin=s.getbbox();s=s.crop(origin)").split('bg.save(')[0])
scale=w/(origin[2]-origin[0]);bg=bg.convert('RGBA')
for xx,yy in [(627,541),(704,493)]:
 x,y=int(80+(xx-origin[0])*scale),int((n-h)//2+(yy-origin[1])*scale)
 a=Image.new('L',bg.size);d=ImageDraw.Draw(a);d.ellipse((x-10,y-11,x+10,y+11),245)
 for r,k in [(19,2.85),(8,1.6)]:
  m=a.filter(ImageFilter.GaussianBlur(r)).point(lambda v:min(255,v*k));light=Image.new('RGBA',bg.size,(0,171,255,0));light.putalpha(m);bg=Image.alpha_composite(bg,light)
 d=ImageDraw.Draw(bg);d.ellipse((x-7,y-8,x+7,y+8),fill=(133,252,255,255));d.ellipse((x-4,y-5,x+4,y+5),fill='white')
bg.convert('RGB').save('/tmp/sky253.webp',quality=96)
