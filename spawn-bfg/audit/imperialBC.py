# Compile the original Mercury sculpt with class-specific broadside and keel assemblies.
from pathlib import Path
import os
src=Path('audit/mini236.py').read_text()
yard=Path('audit/bakka258.py').read_text()
export=Path('audit/mercury257.py').read_text()
start=src.index('  x=side*.76');finish=src.index('  box(p,x*.74',start)
macro=src[start:finish].split(';',1)[1]
kit=yard.split("exec(sourceHull[:start]+'''")[1].split("'''+sourceHull")[0].replace("kind=='dominion'","kind in ['dominion','mars']").replace('  elif i%2==0:',"  elif kind=='overlord' or (kind in ['arm396','arm396Nova244','mars'] and i<4):\n   "+macro.replace('\n','\n ')+"\n  elif i%2==0:")
kind=os.environ['BC']
keel=src.split('# creator image:')[1].split('\n',1)[1].split('for pos,col')[0] if kind in ['arm396Nova244','mars'] else 'box(nav,0,-4.52'+yard.split(' box(nav,0,-4.52')[1].split(' exec(program')[0].replace(" if kind=='dominion':","if kind!='cardinal':").replace('\n else:', '\nelse:')
exec(src[:start]+kit+src[finish:].split('# creator image:')[0]+keel)
exec(export[export.index('for a in s.objects:'):export.index('for fish in')]+"for fish in [False]:\n"+export[export.index(' b.context.view_layer.update();dg'):].replace("'/tmp/mercury'+('Fish' if fish else '')+'257.glb'","'/workspace/'+kind+'.glb'").replace("'Mercury'",'kind'))
if kind=='mars':
 s.render.resolution_x=620;s.render.resolution_y=320;s.cycles.samples=3
 for pos in [(5,-4,10),(-3,9,6),(5,8,-4)]:
  b.ops.object.light_add(type='AREA',location=pos);o=b.context.object;o.data.energy=1400;o.data.size=6;o.rotation_euler=(Vector((0,1,0))-o.location).to_track_quat('-Z','Y').to_euler()
 b.ops.object.camera_add();cam=s.camera=b.context.object;cam.data.type='ORTHO'
 for i,pos in enumerate([(18,-10,8),(5,22,4),(0,1,25)]):
  cam.location=pos;cam.rotation_euler=(Vector((0,1,0))-cam.location).to_track_quat('-Z','Y').to_euler();cam.data.ortho_scale=21
  if i==2:cam.rotation_euler=(0,0,1.571)
  s.render.filepath='/tmp/bc%d.png'%i;b.ops.render.render(write_still=True)
