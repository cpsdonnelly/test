import bpy as b, math as m, os
from mathutils import Vector
b.ops.wm.read_factory_settings(use_empty=True);s=b.context.scene;s.render.engine='CYCLES';s.cycles.samples=6;s.cycles.use_denoising=True;s.render.film_transparent=True;s.render.resolution_x=s.render.resolution_y=int(os.getenv('PIX','750'));s.render.resolution_percentage=100;s.render.filepath='/tmp/ship185.png';s.world=b.data.worlds.new('night');s.world.color=(.09,.115,.18)
def mat(name,color,met=.45,light=0):
 a=b.data.materials.new(name);a.use_nodes=True;t=a.node_tree;n=t.nodes.get('Principled BSDF');n.inputs['Base Color'].default_value=(*color,1);n.inputs['Metallic'].default_value=met;n.inputs['Roughness'].default_value=.44;n.inputs['Emission Color'].default_value=(*color,1);n.inputs['Emission Strength'].default_value=light
 v=t.nodes.new('ShaderNodeTexNoise');v.inputs['Scale'].default_value=68;u=t.nodes.new('ShaderNodeBump');u.inputs['Strength'].default_value=.28;u.inputs['Distance'].default_value=.013;t.links.new(v.outputs[0],u.inputs['Height']);t.links.new(u.outputs[0],n.inputs['Normal']);return a
nav=mat('midnight',(.051,.11,.17));dark=mat('iron',(.014,.021,.035));g=mat('brass',(.68,.37,.12),.73);p=mat('porcelain',(.59,.64,.62));r=mat('crimson',(.31,.028,.015));lit=mat('lantern',(1,.45,.09),0,4)
def end(c,w):
 o=b.context.object;o.data.materials.append(c);q=o.modifiers.new('edge','BEVEL');q.width=w;q.segments=3;o.modifiers.new('plates','WEIGHTED_NORMAL');return o
def box(c,x,y,z,a,h,d,w=.025):
 b.ops.mesh.primitive_cube_add(size=1,location=(x,y,z));o=b.context.object;o.dimensions=(a,h,d);b.ops.object.transform_apply(location=False,rotation=False,scale=True);return end(c,w)
def cone(c,x,y,z,a,h,d=0,rot=0):
 b.ops.mesh.primitive_cone_add(vertices=16,radius1=a,radius2=d,depth=h,location=(x,y,z),rotation=(rot,0,0));return end(c,.012)
box(dark,0,.5,0,1.45,7.7,1.27,.16);box(nav,0,.28,.49,1.62,7.5,.36,.075);box(g,0,.28,.61,1.66,7.44,.055);box(nav,0,.6,-.54,1.51,6.9,.31);box(nav,0,.4,.86,.91,6.63,.42,.06)
for i in range(5):
 y=-2.52+i*.78;box(p,0,y,.72,1.57,.749,.14)
 for side in [1,-1]:
  x=side*.76;box(nav,x,y,0,.22,.71,.94);box(g,x*1.14,y,.03,.05,.56,.56);box(dark,x*1.18,y,.03,.065,.48,.48);box(g,x*1.18,y,.42,.04,.66,.05)
  for j in [-.11,.11]:
   o=cone(nav,side*.99,y+j,.03,.085,.35,.085);o.rotation_euler.y=1.571
  box(lit,x*1.16,y,-.36,.03,.24,.029)
  box(p,x*.74,y,.96,.18,.19,.58).rotation_euler.y=-side*.49
for y in [-2.42,-1.32]:
 cone(g,0,y,1.11,.38,.09,.38);cone(nav,0,y,1.26,.37,.27,.29)
 for x in [-.13,.13]:cone(dark,x,y-.43,1.28,.071,.68,.071,1.571)
for z,a,h,d,c in [(1.08,1.35,2,.6,nav),(1.46,1.13,1.58,.34,p),(1.85,.83,.88,.78,nav),(2.22,1.29,.78,.17,g),(2.34,1.13,.71,.11,lit),(2.46,1.27,.82,.16,nav)]:box(c,0,2,z,a,h,d)
for x in [-.5,0,.5]:cone(g,x,2,2.55,.16,.75 if x else 1.9,.008)
for side in [-1,1]:
 for i in range(4):
  y=1.16+i*.48;box(nav,.84*side,y,.17,.32,.41,1.68);box(g,.84*side,y,.97,.36,.45,.1);cone(nav,.84*side,y,1.31,.21,.65,.013);box(lit,1.01*side,y,.52,.018,.084,.34);cone(dark,.84*side,y,-.96,.18,.78,.012)
 for z in [.44,-.42]:
  for y,a,h,c in [(3.76,.47,1.56,nav),(4.38,.49,.14,g),(4.67,.38,.5,dark),(4.93,.33,.04,lit)]:cone(c,side*.56,y,z,a,h,a,1.571)
# sloped armored prow
for t,h,c in [(0,.86,r),(.85,.09,g),(.94,.39,p)]:
 verts=[(x*(.86-.11*j),-5.24+j*.64+u*1.56,z) for j,z in enumerate([-.84,.91]) for u in [t,t+h] for x in [-1,1]];mesh=b.data.meshes.new('ram');mesh.from_pydata(verts,[],[(0,2,3,1),(4,5,7,6),(0,1,5,4),(1,3,7,5),(2,6,7,3),(0,4,6,2)]);o=b.data.objects.new('ram',mesh);s.collection.objects.link(o);b.context.view_layer.objects.active=o;end(c,.042)
for x in [-.76,.76,0]:box(g,x,-4.943,0,.046 if x else .12,.09,1.9).rotation_euler.x=-.35
for side in [-1,1]:
 for j in range(4):box(g,side*(.37-j*.046),-4.84-j*.079,.32-j*.193,.61-j*.093,.104,.13).rotation_euler.y=-side*.36
box(g,0,-4.99,0,.31,.25,.31).rotation_euler.y=.785
for i in range(6):box(g,.89,-4.49+i*.145,.17,.075,.085,.68).rotation_euler.x=-.35
for pos,col,pow,sz in [((-3,-5,8),(1,.83,.55),1400,5),((3,6,5),(.3,.75,1),2400,4),((6,-5,-1),(.3,.57,1),410,4),((-1,6,-3),(1,.32,.09),900,4)]:
 b.ops.object.light_add(type='AREA',location=pos);o=b.context.object;o.data.energy=pow;o.data.color=col;o.data.shape='DISK';o.data.size=sz;o.rotation_euler=(-Vector(pos)).to_track_quat('-Z','Y').to_euler()
b.ops.object.camera_add(location=(10,-12,4.5));o=b.context.object;o.rotation_euler=(Vector((0,0,.24))-o.location).to_track_quat('-Z','Y').to_euler();o.data.lens=51;s.camera=o;b.ops.render.render(write_still=True)
