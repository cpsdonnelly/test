from PIL import Image,ImageDraw,ImageFilter,ImageEnhance
import numpy as np, math,random
# Keep existing authorized jacket spine, trim and masthead, use the approved model pass directly.
old=Image.open('/tmp/old257.webp').convert('RGB'); w,h=old.size
im=Image.open('/tmp/blue236.webp').convert('RGB');ship=Image.open('/tmp/ship236.png').convert('RGBA');ship=ship.crop(ship.getbbox());ship=ship.rotate(23,resample=Image.Resampling.BICUBIC,expand=True);ship=ship.crop(ship.getbbox());ship.thumbnail((873,967),Image.Resampling.LANCZOS)
y,x=np.mgrid[:h,:w];rng=np.random.default_rng(96);f=0
for i in [5,12,22,42,85,144,420,890]:f=f+np.asarray(Image.fromarray(rng.normal(0,1,(i,i)).astype('f')).resize((w,h),3))*.114
light=np.exp(-((x-544)/518)**2-((y+.9*x-1415+f*116)/286)**2);col=np.array([5,19,36])+light[:,:,None]*[76,127,156]*np.maximum(.24,1+f[:,:,None]*1.12)+np.abs(f[:,:,None])*[4,17,25];d=np.hypot(x-1225,y-2234);e=d-1027;bright=np.clip((1550-y)/450,.09,1);col+=(np.exp(-np.abs(e)/32)*bright)[:,:,None]*[104,161,203];col+=np.exp(-np.abs(e[:,:,None])/4)*[93,131,143];col=np.where((e<-1)[:,:,None],(np.exp(e/89)*bright)[:,:,None]*np.maximum(.13,.84+f[:,:,None])*[80,145,187]+[3,12,23],col);col+=rng.normal(0,2,(h,w,1));bg=Image.fromarray(np.uint8(col.clip(0,255)));p=ImageDraw.Draw(bg);random.seed(98)
for i in range(1400):
 u=random.randrange(106,1023);v=random.randrange(371,1535);k=random.choices([0,1,2,3],[63,32,4,1])[0];c=random.choice(['#a2c7dc','#82a0af','#53768c','#ffe7a3']);
 if e[v,u]<0:continue
 if k==0:p.point((u,v),fill=c)
 else:p.ellipse((u-k,v-k,u+k,v+k),fill=c)
 if k==3:p.line((u-11,v,u+11,v),fill=c,width=1);p.line((u,v-14,u,v+14),fill=c,width=2)
a=np.asarray(ship.convert('RGB')).astype(float);l=a@[.26,.61,.13];a=a*.88+(l[:,:,None]/255)*[42,56,71]+[4,8,12];fig=Image.fromarray(np.uint8(np.clip(a,0,255))).filter(ImageFilter.UnsharpMask(1.4,85,3));xx=565-ship.width//2;yy=944-ship.height//2
bg.paste(fig,(xx,yy),ship.getchannel('A'));mask=Image.fromarray(np.uint8(np.clip(np.minimum((y-411)/48,(x-104)/9),0,1)*255));old.paste(bg,(0,0),mask);old.save('/tmp/mercury-box.webp',quality=97);old.resize((520,780),1).save('/tmp/cover258.jpg',quality=93)
