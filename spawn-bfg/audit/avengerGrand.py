from pathlib import Path
src=Path('audit/mini236.py').read_text()
start=src.index('  x=side*.76');end=src.index('  box(p,x*.74',start)
kit=src[start:end].replace('  x=', '  before=set(s.objects)\n  x=')+'''  for ob in set(s.objects)-before:
   ob.scale.z*=.83;ob.location.z=ob.location.z*.83+.35
   twin=ob.copy();s.collection.objects.link(twin);twin.location.z-=.762
'''
src=src[:start]+kit+src[end:]
src=src[:src.index('stepY=')]+src[src.index('# extra deck'):]
src=src[:src.index(' for z in [.44')]+src[src.index('b.context.view_layer.update();pre'):]
src=src.replace('1.45,7.7,1.27,.16','1.52,7.7,1.68,.12').replace('0,.28,.49,1.62,7.5,.36','0,.28,.636,1.62,7.5,.41').replace('0,.28,.61,1.66,7.44,.055','0,.28,.807,1.66,7.44,.055').replace('0,.6,-.54,1.51,6.9,.31','0,.6,-.747,1.63,6.9,.36').replace('0,y,.72,1.57,.749,.14','0,y,.866,1.57,.749,.14').replace('x*.74,y,.836','x*.74,y,.982')
exec(src.split('# Cathedral')[0])
# reinforced five-bell drive block, central bell clears the four collars
box(nav,0,9.03,.18,2.44,1.05,2.62,.12)
for x,z,a in [(x,z,.484) for x in [-.805,.805] for z in [-.625,.985]]+[(0,.18,.484)]:
 for y,f,h,c in [(9.77,.94,1.46,nav),(10.21,1,.14,g),(10.44,.87,.35,dark),(10.59,.83,.13,nav),(10.67,.68,.06,lit),(10.722,.42,.045,p)]:cone(c,x,y,z,a*f,h,a*f,1.571)
# Shared upper and lower armoured lips frame both broadside banks.
for side in [-1,1]:
 for z in [.918,-.976]:
  box(nav,side*.89,.21,z,.222,5.98,.132,.025)
  for i in range(8):
   y=-2.52+i*.78
   box(nav,side*.903,y,z,.22,.776,.132,.016)
   box(g,side*1.016,y,z,.023,.749,.033,.006)
# Continuous backing from the last gun station into the drive block.
box(nav,0,6.06,.152,1.935,5.68,2.384,.065)
box(nav,0,6.475,.08,2.015,.24,2.53,.035)
box(nav,0,8.46,.156,2.103,.44,2.645,.04)
box(g,0,8.445,.156,2.117,.065,2.66,.008)
box(nav,0,7.514,-.913,2.063,2.265,.355,.048)
box(nav,0,5.485,1.297,1.74,2.85,.217,.036)
for side in [-1,1]:
 box(nav,side*.97,7.475,.055,.16,1.955,1.705,.045)
 box(g,side*1.055,7.48,-.68,.024,1.93,.05,.008)
deck=set(s.objects)
# Command tower with projecting observation wings, armoured shutters and a signal mast
for z,w,l,h,c in [(1.58,1.74,2.61,.48,nav),(1.84,1.79,2.5,.08,g),(2.14,1.32,1.96,.61,nav),(2.45,1.58,1.91,.14,p),(2.98,1.26,1.74,1.04,nav),(3,2.25,1.49,.21,dark),(3.15,2.4,1.53,.19,nav),(3.31,2.21,1.42,.17,lit),(3.425,2.26,1.47,.066,dark),(3.54,2.21,1.42,.17,lit),(3.69,2.59798,1.58,.15,g),(3.82,2.33,1.51,.18,nav),(4.01,1.12,1.04,.22,nav)]:box(c,0,5.63,z,w,l,h,.045)
for i in range(-4,5):box(nav,i*.239,4.915,3.425,.052,.08,.445)
for side in [-1,1]:
 for i in range(4):box(g,side*.667,5.02+i*.372,2.155,.06,.087,.48)
 for i in range(4):box(nav,side*1.1,5.13+i*.33,3.425,.055,.058,.45)
cone(g,0,5.73,4.4,.065,.594,.031)
cone(nav,0,5.73,4.22,.218,.33,.119)
for ob in set(s.objects)-deck:
 if ob.location.z>=3:ob.location.z+=.52
 ob.location.z=1.36+(ob.location.z-1.36)*.59;ob.scale.z*=.59
cone(nav,.615,7.95,1.654,.148,.278,.097);cone(g,.615,7.95,2.396,.054,1.282,.022)
# Shift complete superstructure, including signal mast, to aft edge of drive casing.
for ob in set(s.objects)-deck:ob.location.y+=1.29
box(nav,.615,9.24,1.517,.351,.4,.146,.026)
from mathutils import Matrix
export=Path('audit/mercury257.py').read_text()
b.context.view_layer.update()
exec(export[export.index("for c in (p,lit"):export.index("# Join only")])
for ob in s.objects:ob.matrix_world=Matrix.Diagonal((1.25,1,1.20,1))@ob.matrix_world
for fish in [False,True]:
 if fish:
  before=set(s.objects);exec('if True:\n'+export[export.index('  box(nav,0,-4.52'):export.index(' b.context.view_layer.update();dg')]);b.context.view_layer.update()
  for ob in set(s.objects)-before:ob.matrix_world=Matrix.Diagonal((1.25,1,1.2,1))@ob.matrix_world
 exec(export[export.index('for a in s.objects:'):export.index('for c in (p,lit')]+"if True:\n"+export[export.index(' b.context.view_layer.update();dg'):].replace("'/tmp/mercury'+('Fish' if fish else '')+'257.glb'","'/workspace/avenger396'+('Fish280' if fish else '')+'.glb'").replace("'Mercury'","'Avenger'"))
