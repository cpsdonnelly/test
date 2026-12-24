from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import cv2,numpy as np
for key,polys,poses in [
('actual',[[34,357,82,338,97,260,160,223,236,211,244,193,319,158,363,68,405,75,415,146,464,203,424,243,341,312,334,281,120,354,37,375],[121,166,155,118,208,94,239,122,188,147],[285,391,290,355,363,334,390,294,430,351,379,383,332,381]], [('lead',245,222,428,10),('other',181,130,106,10),('wing',355,348,133,6)]),
('cover',[[70,695,134,627,112,540,282,375,299,346,281,325,301,251,318,267,326,233,371,263,379,293,454,273,451,307,493,321,464,372,412,408,403,483,371,447,234,566,223,602,150,648,88,708]], [('high',282,470,417,28)]),
('back',[[23,346,50,363,68,324,240,382,242,349,277,351,319,329,327,349,351,328,365,389,347,440,374,410,380,442,495,506,446,606,424,639,399,628,249,570,208,523,208,474,22,367]], [('aft',249,473,457,-13)]),
('share',[[111,232,113,219,151,210,171,165,267,146,297,128,322,89,341,89,352,117,378,130,389,172,332,192,300,211,300,192,184,222],[278,248,288,228,331,203,350,220,337,243],[335,218,367,190,409,166,434,201,374,217]], [('lead',250,162,268,3),('wing',315,227,65,4),('other',390,193,83,5)]),
('inside',[[265,190,268,179,292,171,294,147,366,109,391,98,410,54,439,73,476,76,489,111,450,126,437,155,411,135,328,171],[377,248,388,217,439,197,451,181,483,218,449,238]], [('lead',375,126,215,8),('wing',430,217,90,6)])]:
 im=Image.open('/tmp/'+key+'.webp').convert('RGB');q=im.width/500;mask=Image.new('L',(500,round(im.height/q)));d=ImageDraw.Draw(mask)
 for p in polys:d.polygon(p,255)
 mask=mask.filter(ImageFilter.MaxFilter(11));a=np.asarray(im.resize(mask.size));f=cv2.inpaint(a,np.asarray(mask),5,cv2.INPAINT_TELEA);t=np.asarray(Image.fromarray(f).resize(im.size)).astype(float);t+=np.random.default_rng(15).normal(0,6,t.shape[:2])[:,:,None];im.paste(Image.fromarray(t.clip(0,255).astype('uint8')),mask=mask.resize(im.size).filter(ImageFilter.GaussianBlur(2)))
 if key in ['actual','inside']:
  a=np.asarray(im).copy();x=np.arange(im.width)/q;y=np.arange(im.height)[:,None]/q
  if key=='actual':arc=348+400-np.sqrt(np.maximum(0,400**2-(x-470)**2));lo,hi=135,535
  else:arc=221+.0011*(x-505)**2;lo,hi=300,535
  h=y-arc[None,:];mask=np.clip(np.minimum(x-lo,hi-x)/35,0,1)*np.clip((72-abs(h))/35,0,1)
  sky=np.exp(-abs(h)/12)*.46+np.exp(-abs(h)/2.3)*.84+np.where(h>0,np.exp(-abs(h)/32)*.56,0)
  rim=np.array([10,25,48])+sky[:,:,None]*[137,203,235]+np.random.default_rng(50).normal(0,4,h.shape)[:,:,None]
  im=Image.fromarray((a+(rim.clip(0,255)-a)*mask[:,:,None]).astype('uint8'))
 for k,x,y,w,angle in poses:
  s=Image.open('/tmp/'+k+'.png').convert('RGBA');s=s.rotate(angle,3,expand=True);s=s.crop(s.getbbox());s=s.resize((round(w*q),round(w*q*s.height/s.width)),1);im.paste(s,(round(x*q-s.width/2),round(y*q-s.height/2)),s)
 im.save('/tmp/new'+key+'.webp',quality=97);im.resize((500,round(im.height/q))).save('/tmp/pr'+key+'.png')
