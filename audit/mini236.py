import bpy as b, math as m, os
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True);s=b.context.scene;s.render.engine='CYCLES';s.cycles.samples=6;s.cycles.use_denoising=True;s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=int(os.getenv('PIX','750'));s.render.resolution_percentage=100;s.render.filepath='/tmp/ship236.png';s.world=b.data.worlds.new('night');s.world.color=(.09,.115,.18)
def mat(name,color,met=.45,light=0):
 a=b.data.materials.new(name);a.use_nodes=True;t=a.node_tree;n=t.nodes.get('Principled BSDF');n.inputs['Base Color'].default_value=(*color,1);n.inputs['Metallic'].default_value=met;n.inputs['Roughness'].default_value=.44;n.inputs['Emission Color'].default_value=(*color,1);n.inputs['Emission Strength'].default_value=light
 v=t.nodes.new('ShaderNodeTexNoise');v.inputs['Scale'].default_value=68;u=t.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=.28;u.inputs['Distance'].default_value=.013;t.links.new(v.outputs[0],u.inputs['Height']);t.links.new(u.outputs[0],n.inputs['Normal']);return a
nav=mat('midnight',(.051,.11,.17));dark=mat('iron',(.014,.021,.035));g=mat('brass',(.68,.37,.12),.73);p=mat('porcelain',(.59,.64,.62));r=mat('crimson',(.31,.028,.015));lit=mat('lantern',(1,.45,.09),0,4)
def end(c,w):
 o=b.context.object;o.data.materials.append(c);q=o.modifiers.new('edge','BEVEL');q.width=w;q.segments=3;o.modifiers.new('plates','WEIGHTED_NORMAL');return o
def box(c,x,y,z,a,h,d,w=.025):
 if h>6:y+=1.79;h+=3.58
 b.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=b.context.object;o.dimensions=(a,h,d);b.ops.object.transform_apply(location=False,rotation=False,scale=True);return end(c,w)
def cone(c,x,y,z,a,h,d=0,rot=0):
 b.ops.mesh.primitive_cone_add(vertices=16,radius1=a,radius2=d,depth=h,location=(x,y,z),rotation=(rot,0,0));return end(c,.012)
box(dark,0,.5,0,1.45,7.7,1.27,.16);box(nav,0,.28,.49,1.62,7.5,.36,.075);box(g,0,.28,.61,1.66,7.44,.055);box(nav,0,.6,-.54,1.51,6.9,.31);box(nav,0,.4,.86,.91,6.63,.42,.06)
for i in range(8):
 y=-2.52+i*.78;box(p,0,y,.72,1.57,.749,.14)
 for side in [1,-1]:
  x=side*.76;box(nav,x,y,0,.22,.71,.94);box(g,x*1.14,y,.03,.05,.56,.56);box(dark,x*1.18,y,.03,.065,.48,.48);box(g,x*1.18,y,.42,.04,.66,.05)
  for j in [-.11,.11]:
   o=cone(nav,side*.99,y+j,.03,.085,.35,.085);o.rotation_euler.y=1.571
  box(lit,x*1.16,y,-.36,.03,.24,.029)
  box(p,x*.74,y,.836,.18,.19,.26).rotation_euler.y=-side*.49
# Simplified dorsal pair, same silhouette as the ventral nova.
stepY=3.34-(3.34+2.915)*.25
box(nav,0,stepY+.81,1.255,.935,1.65,.39,.045)
box(g,0,stepY+.81,1.438,.95,1.64,.044,.012)
box(nav,0,stepY+.81,1.492,.99,1.69,.084,.02)
for y,lift in [(stepY-.035-.78-.38,0),(stepY+.486,.462)]:
 # v1485 foundation and tapered twin-macro casing; v1567 short single barrel unchanged.
 z=1.304+lift
 cone(g,0,y,1.14+lift,.38,.09,.38);cone(nav,0,y,z,.37,.27,.29)
 for d,a,h,c in [(.892,.094,1.186,nav),(.37,.119,.19,dark),(.448,.119,.044,g),(1.125,.112,.039,g),(1.201,.112,.039,g),(1.277,.112,.039,g),(1.402,.108,.166,nav),(1.5,.106,.043,p),(1.525,.08,.014,dark)]:cone(c,0,y-(.327+(d-.327)*.5),z,a,h*.5,a,1.571)
# extra deck between step and bridge
box(p,0,3.68,.714,1.61,.74,.15)
box(nav,0,3.68,.837,1.07,.72,.19)
for side in [-1,1]:
 box(nav,.79*side,3.68,0,.205,.74,1.03)
 box(g,.887*side,3.68,.415,.047,.7,.052)
 for j in range(3):box(dark,.898*side,3.46+.216*j,.034,.039,.108,.56)
aft=set(s.objects)
# Two port pitches of stepped stern between the spires and the drive cluster.
box(nav,0,3.78,-.012,1.72,1.87,1.39,.125)
box(p,0,3.72,.661,1.78,1.83,.124,.038)
box(g,0,3.74,.573,1.835,1.81,.051,.013)
box(nav,0,3.65,.782,1.235,1.52,.175,.052)
for i in range(5):box(dark,0,3.3+i*.206,.877,.93,.094,.047,.015)
for side in [-1,1]:
 box(dark,side*.858,3.772,.08,.11,1.33,.61,.035)
 for i in range(5):box(nav,side*.915,3.285+i*.24,.08,.101,.115,.554,.028).rotation_euler.x=.23
 box(g,side*.901,4.46,.0,.095,.116,1.38,.017)
 for i in range(4):
  y=1.16+i*.48;box(nav,.84*side,y,.17,.32,.41,1.68);box(g,.84*side,y,.97,.36,.45,.1);cone(nav,.84*side,y,1.31,.21,.65,.013);box(lit,1.01*side,y,.52,.018,.084,.34);cone(dark,.84*side,y,-.96,.18,.78,.012)
 for z in [.44,-.42]:
  for y,a,h,c in [(3.76,.47,1.56,nav),(4.38,.49,.14,g),(4.67,.38,.5,dark),(4.93,.33,.04,lit)]:cone(c,side*.56,y+1.56,z,a,h,a,1.571)
b.context.view_layer.update();pre=set(s.objects)
for obj in set(s.objects)-aft:
 y=obj.location.y
 if y<2.85:
  obj.location.y=2.34+.78+1.17*y
  if obj.type=='MESH' and len(obj.data.vertices)==8:obj.scale.y*=1.17
 else:
  obj.location.y=2.34+.78+2.85*1.17+(y-2.85)*1.16
  if y>5:
   obj.scale.z*=1.16;obj.scale.y*=1.16;obj.scale.x*=1.09;obj.location.z*=1.16
   if obj.location.z>0:obj.location.z+=1.534-.93*1.16
  else:
   obj.scale.y*=1.16;obj.scale.z*=1.13;obj.location.z*=1.13
# rounded wedge: rising keel, swept shoulders, trim follows the armour
# u distance behind tip
stations=[(0,.0),(.024,.09),(.092,.196),(.32,.44),(.68,.745),(.9,.875),(1.09,.96),(1.24,.99),(1.43,1),(2.06,1),(2.21,1),(2.83,.97)]
def point(u,x,z):return (x*(.865-.075*z),-5.87+.34*z+u,z)
def shell(c,profile,z1,z2,scale=1):
 loop=[(u,-x) for u,x in profile[::-1]]+[(u,x) for u,x in profile if x];n=len(loop);vs=[point(u,x*scale,z) for z in [z1,z2] for u,x in loop];fs=[list(reversed(range(n))),list(range(n,n*2))]+[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)];mesh=b.data.meshes.new('bow');mesh.from_pydata(vs,[],fs);o=b.data.objects.new('bow',mesh);s.collection.objects.link(o);b.context.view_layer.objects.active=o;end(c,.019)
shell(r,stations[:10],-.84,.91);shell(g,stations[9:11],-.85,.92,1.01);shell(p,stations[10:],-.84,.91)
for z in [-.79,.86]:shell(g,stations[:10],z-.037,z+.037,1.019)
box(g,0,-5.877,.02,.112,.096,1.87).rotation_euler.x=-.328
for side in [-1,1]:
 for i in range(6):box(g,side*.86,-4.56+i*.126,.17,.078,.062,.65).rotation_euler.x=-.328
 for j in range(3):
  z=.3-j*.2; o=box(g,side*.19,-5.75+.34*z,z,.49-j*.09,.125,.122);o.rotation_euler=(0,-side*.32,side*.72)
box(g,0,-5.916,.09,.275,.18,.275).rotation_euler.y=.785
from mathutils import Matrix
# scale about collar not ship centre
b.context.view_layer.update()
for ob in set(s.objects)-pre:
 ob.matrix_world=Matrix.Translation((0,-3.81,0))@Matrix.Diagonal((.91,.75,.909,1))@Matrix.Translation((0,3.81,0))@ob.matrix_world
b.context.view_layer.update()
for ob in s.objects:
 if ob in aft and ob.location.z>1.085:
  ob.location.z+=.103
 else:
  ob.matrix_world=Matrix.Diagonal((1.115,1,1.097,1))@ob.matrix_world
# Fill the raised drive shoulders, leaving the lower bells in place.
box(nav,0,7.43,1.135,1.88,1.88,.618,.065)
box(g,0,7.43,1.44,1.91,1.88,.05,.013)
box(nav,0,7.43,1.499,1.93,1.9,.07,.016)
for side in [-1,1]:
 box(dark,side*.975,7.55,1.136,.138,1.28,.416,.03)
 for j in range(5):box(nav,side*1.05,7.05+.252*j,1.136,.1,.087,.398,.018)
box(nav,0,8.65,.185,2.044,1.28,.743,.09)
# Cathedral nave extends forward along the new deck. Pointed lancets, paired bell towers.
def gothic(c,x,y,z,w,h,deep,along=False):
 vs=[]
 for u in [-deep/2,deep/2]:
  for v,a in [(-.5,0),(.5,0),(.5,.69),(.34,.85),(0,1),(-.34,.85),(-.5,.69)]:vs.append((x+(v*w if along else u),y+(u if along else v*w),z+a*h))
 fs=[list(range(7)),list(reversed(range(7,14)))]+[(i,i+7,7+(i+1)%7,(i+1)%7) for i in range(7)]
 if along:fs=[f[::-1] for f in fs]
 mesh=b.data.meshes.new('lancet');mesh.from_pydata(vs,[],fs);o=b.data.objects.new('lancet',mesh);s.collection.objects.link(o);b.context.view_layer.objects.active=o;end(c,.009)
def spire(x,y,z,w,h):
 b.ops.mesh.primitive_cone_add(vertices=4,radius1=w*.707,radius2=.018,depth=h,location=(x,y,z+h*.5),rotation=(0,0,.785));end(nav,.011)
box(nav,0,5.11,1.38,1.54,3.01,.65,.075)
box(p,0,5.06,1.711,1.54,2.92,.12)
gothic(nav,0,4.96,1.75,1.23,1.15,2.74,True)
for j in range(3):
 x=(j-1)*.325;h=.89 if j==1 else .678
 gothic(dark,x,3.53,1.86,.207,h-.08,.042,True);gothic(lit,x,3.503,1.89,.106,h-.17,.018,True)
for side in [-1,1]:
 for j in range(2):
  y=4.05+j*.66
 x=side*.677
 box(nav,x,5.45,2.42,.5,.71,1.62,.037)
 for z in [3.22]:box(g,x,5.45,z,.56,.76,.07)
 gothic(lit,x,5.08,2.695,.135,.419,.04,True)
 spire(x,5.45,3.27,.622,.855)
box(nav,0,5.95,2.43,1.476,1.13,1.48,.06)
box(g,0,5.91,3.11,1.899,1.24,.13)
box(lit,0,5.91,3.231,1.78,1.16,.13)
box(nav,0,5.91,3.37,1.916,1.277,.17)
spire(0,5.96,3.45,.845,1.017)

# single brass vox aerial
cone(nav,.615,7.95,1.654,.148,.278,.097)
cone(g,.615,7.95,2.396,.054,1.282,.022)
cone(g,.615,7.95,3.045,.049,.083,.038)
# creator image: slender straight silhouette on a layered under-keel pod
box(nav,0,-4.18,-.87,.89,1.92,.43,.08)
box(dark,0,-4.31,-1.13,.57,1.66,.19,.045)
box(g,0,-4.31,-1.21,.52,1.47,.07,.025)
for side in [-1,1]:
 box(p,.39*side,-4.36,-.88,.122,1.39,.27,.045)
 for i in range(3):box(g,.454*side,-4.87+i*.25,-.88,.045,.093,.255,.019)
box(nav,0,-5.16,-.951,.58,.72,.456,.072)
box(g,0,-5.503,-.951,.56,.104,.42,.035)
for y,a,h,c in [(-6.49,.157,1.97,nav),(-5.7,.198,.28,dark),(-5.84,.198,.06,g),(-6.87,.187,.067,g),(-6.99,.187,.067,g),(-7.11,.187,.067,g),(-7.32,.18,.24,nav),(-7.464,.177,.072,p),(-7.506,.134,.023,dark)]:cone(c,0,y,-.95,a,h,a,1.571)
for pos,col,pow,sz in [((-3,-5,8),(1,.83,.55),1400,5),((3,6,5),(.3,.75,1),2400,4),((6,-5,-1),(.3,.57,1),410,4),((-1,6,-3),(1,.32,.09),900,4)]:
 b.ops.object.light_add(type='AREA',location=pos);o=b.context.object;o.data.energy=pow;o.data.color=col;o.data.shape='DISK';o.data.size=sz;o.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(10,-10.83,4.5));o=b.context.object;o.rotation_euler=(Vector((0,.48,-.16))-o.location).to_track_quat('-Z','Y').to_euler();o.data.lens=29;s.camera=o;b.ops.render.render(write_still=True)
