from harvest import *
P.clear()
for c,v in [('basalt','222D30'),('jadePlate','495753'),('inset','162022'),('rusted','764632'),('light','79FF91')]:M[c]=tr.visual.material.PBRMaterial(name=c,baseColorFactor=[*bytes.fromhex(v),255],metallicFactor=.38,roughnessFactor=.39,emissiveFactor=[.16,1.,.26] if c=='light' else [0.,0.,0.])
def pos(a,u,y):
 t=a/2.36
 # Two circular arcs sharing points at the horns; no radial end caps.
 outer=np.array([173*sin(2.04*t),-173*cos(2.04*t)])
 inner=np.array([173*sin(2.04)/sin(1.44)*sin(1.44*t),-173*cos(2.04)+173*sin(2.04)/sin(1.44)*(cos(1.44)-cos(1.44*t))])
 x,z=inner+(outer-inner)*u
 return [x,y*(1-abs(t)**5*.95),z]
def band(c,a,b,u,v,y,h,n):
 for j in range(n):hull(c,[pos(t,q,l) for t in [a+(b-a)*j/n,a+(b-a)*(j+1)/n] for q in [u,v] for l in [y,h]])
band('basalt',-2.36,2.36,0,1,-5,5,96)
band('iron',-2.32,2.32,.04,.96,-7,-4,90)
band('jadePlate',-2.28,2.28,.02,.055,4,7,90)
for s in S:
 for j in range(10):
  a=(.11+.218*j)*s;b=a+.207*s;t=(a+b)/2
  band('jadePlate' if j<6 else 'basalt',a,b,.23,.89,4,9,5);band('inset',a,b,.26,.84,8,10,5)
  band('rusted',a,b,.985,1.06,-3,1,5)
  if j<7:
   gem('light',*pos(t,.163,5),2.75,1.6,2.75,8)
   for k in [-1,0,1]:
    u=t+k*.043;path=[pos(t+k*.026,.29,10.3),pos(t+k*.028,.56,10.3),pos(u,.81,10.3)]
    bow('light',path,.66);gem('light',*path[-1],1.38,.84,1.38,8)
   if j<4:
    for k in range(6):
     d=k*pi/3;x,y,z=pos(t,.163,5.4);rod('light',[x+3*cos(d),y,z+3*sin(d)],[x+6*cos(d),y,z+6*sin(d)],.55)
  else:rod('light',pos(t,.34,10.2),pos(t,.74,10.2),.63)
 for j in range(49):
  a=s*j*.042;band('light',a,a+s*.033,-.009,.015,-1,1.1,1)
  if j<45:band('light',a,a+s*.026,.997,1.005,2,3.3,1)
# The tomb rises from the thick part of the moon, not a separate tail.
for j in range(3):
 tile(['inset','jadePlate','basalt'][j],0,-128,82-j*6,83-j*5,6+j*3,10+j*3,10,1)
for j in range(8):
 w=65-j*8;y=16+j*3.5
 tile('basalt',0,-128,w,w,y,y+4,3,.65)
 tile('light',0,-128,w+.7,w+.7,y+2,y+3.15,2,.2)
for s in S:
 for i in range(5):box('light',s*35,14,-104-i*12,2,1,6)
sc=tr.Scene()
for c,v in P.items():
 m=tr.util.concatenate(v);m.visual=tr.visual.TextureVisuals(material=M[c]);sc.add_geometry(m,geom_name=c)
sc.apply_translation(-sc.bounds.mean(0));sc.apply_scale(1.1/sc.extents[0]);path='/workspace/cairn.glb';sc.export(path)
install([('cairn',sc.extents.round(7).tolist(),path)])
