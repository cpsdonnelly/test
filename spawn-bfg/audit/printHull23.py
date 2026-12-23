import bpy as b,math
from mathutils import Vector
for name,k,y,z,res in [('lead','mercury',-22,8,1700),('aft','mercury',22,12,1150),('high','mercury',-23,17,1300),('wing','mercuryFish257',-19,8,650),('other','lunarNova244',-20,10,650)]:
 b.ops.wm.read_factory_settings(use_empty=True);s=b.context.scene;s.render.engine='CYCLES';s.cycles.samples=5;s.cycles.use_denoising=True;s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=res;s.render.resolution_percentage=100;s.render.filepath='/tmp/'+name+'.png';s.world=b.data.worlds.new('sky');s.world.color=(.45,.57,.76)
 import json,struct
 raw=open('/workspace/retro23'+k+'.glb','rb').read();n=struct.unpack_from('<I',raw,12)[0];j=json.loads(raw[20:20+n]);
 for a in j['accessors']:
  for key in ['min','max']:
   if key in a and not isinstance(a[key],list):a.pop(key)
 data=json.dumps(j).encode();data+=b' '*(-len(data)%4);open('/tmp/clean23.glb','wb').write(raw[:8]+struct.pack('<II',len(raw)-n+len(data),len(data))+raw[16:20]+data+raw[20+n:]);b.ops.import_scene.gltf(filepath='/tmp/clean23.glb')
 pt=Vector((0,1.7,0.5))
 for loc,col,w in [((9,-9,12),(1,.86,.7),4100),((-5,5,8),(.48,.78,1),5000),((10,8,-3),(.5,.74,1),2200)]:
  b.ops.object.light_add(type='AREA',location=loc);l=b.context.object;l.data.energy=w;l.data.color=col;l.data.shape='DISK';l.data.size=8;l.rotation_euler=(pt-l.location).to_track_quat('-Z','Y').to_euler()
 b.ops.object.camera_add(location=pt+Vector((32,y,z)));c=b.context.object;s.camera=c;c.rotation_euler=(pt-c.location).to_track_quat('-Z','Y').to_euler();c.data.lens=75
 b.ops.render.render(write_still=True)
