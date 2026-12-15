# Export the actual approved sculpt. Switch only the under-keel pod for the optional tubes.
exec(open('audit/mini236.py').read().split('for pos,col,pow,sz in')[0].replace('# creator image:', 'body=set(s.objects)\n# creator image:'))
for a in s.objects:
 for mod in list(a.modifiers):
  if mod.type=='BEVEL':mod.segments=1
for c in (p,lit,g,nav,r,dark):
 pr=c.node_tree.nodes.get('Principled BSDF');c.node_tree.links.remove(pr.inputs['Normal'].links[0]);pr.inputs['Emission Strength'].default_value=.42 if c==lit else .085
# Join only at export, keeping the original sculpt available to the second pass.
for fish in [False,True]:
 if fish:
  for ob in set(s.objects)-body:b.data.objects.remove(ob,do_unlink=True)
  box(nav,0,-4.52,-.922,1.03,1.51,.466,.055);box(g,0,-5.282,-.922,1.045,.065,.467,.02)
  for x in [-.317,0,.317]:
   for z in [-1.03,-.813]:
    cone(nav,x,-5.354,z,.106,.151,.106,1.571);cone(dark,x,-5.435,z,.079,.018,.079,1.571)
 b.context.view_layer.update();dg=b.context.evaluated_depsgraph_get();verts=[];faces=[];colors=[];mats=[nav,dark,g,p,r,lit]
 for ob in list(s.objects):
  q=ob.evaluated_get(dg);mesh=q.data;base=len(verts)
  for v in mesh.vertices:
   a=ob.matrix_world@v.co;verts.append((a.x,a.y,a.z))
  k=mats.index(ob.data.materials[0])
  for poly in mesh.polygons:faces.append([base+i for i in poly.vertices]);colors.append(k)
 data=b.data.meshes.new('Mercury');data.from_pydata(verts,[],faces)
 for c in mats:data.materials.append(c)
 for p0,k in zip(data.polygons,colors):p0.material_index=k
 h=b.data.objects.new('Mercury',data);s.collection.objects.link(h);b.ops.object.select_all(action='DESELECT');h.select_set(True);b.context.view_layer.objects.active=h
 print('Sculpt',len(verts),len(faces));b.ops.export_scene.gltf(filepath='/tmp/mercury'+('Fish' if fish else '')+'257.glb',export_format='GLB',use_selection=True,export_animations=False,export_yup=True)
 b.data.objects.remove(h,do_unlink=True)
