from PIL import Image,ImageFilter
import numpy as np
s=Image.open('/tmp/ship236.png').convert('RGBA');s=s.crop(s.getbbox());print(s.size);n=1520
rng=np.random.default_rng(17);y,x=np.mgrid[-1:1:n*1j,-1:1:n*1j];v=np.zeros_like(x)
for a in [6,13,31,55,110,222,444]:v+=np.asarray(Image.fromarray(rng.normal(0,1,(a,a)).astype('f')).resize((n,n),3))*.13
sky=np.exp(-((x-.16)**2+(y+.13)**2)*2.3)*(.65+.45*v)+np.exp(-(y+.72*x+.1+v*.14)**2*11)*(.27+.28*v);sky+=rng.random((n,n))**1400*.7
bg=Image.fromarray(np.uint8(np.clip(np.array([4,14,28])+sky[:,:,None]*[37,81,106],0,255)))
s=s.resize((1360,int(1360*s.height/s.width)),1);w,h=s.size;pix=np.asarray(s.convert('RGB')).astype(float);l=pix@[.3,.57,.13];c=pix*.34+np.minimum(1,l[:,:,None]/190)*[115,147,171]+[3,10,15];c+=rng.normal(0,4,(h,w,1));im=Image.fromarray(np.uint8(c.clip(0,255)));a=np.array(s.getchannel('A'))*(1-.46*(np.arange(w)/w)**2);bg.paste(im,(80,(n-h)//2),Image.fromarray(a.astype('uint8')));bg.save('/tmp/blue236.webp',quality=95)
