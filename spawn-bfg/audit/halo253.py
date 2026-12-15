from PIL import Image,ImageChops,ImageDraw,ImageFilter
im=Image.open('/tmp/lances253.webp').convert('RGBA')
for x,y in [(627,541),(704,493)]:
 a=Image.new('L',im.size);d=ImageDraw.Draw(a);d.ellipse((x-8,y-8,x+8,y+8),225)
 for r,k in [(14,2.8),(6,1.45)]:
  m=a.filter(ImageFilter.GaussianBlur(r)).point(lambda v:min(255,v*k));light=Image.new('RGBA',im.size,(0,171,255,0));light.putalpha(m);im=Image.alpha_composite(im,light)
 d=ImageDraw.Draw(im);d.ellipse((x-5,y-6,x+5,y+6),fill=(133,252,255,255));d.ellipse((x-3,y-4,x+3,y+4),fill='white')
im.save('/tmp/lit253.webp',quality=97)
