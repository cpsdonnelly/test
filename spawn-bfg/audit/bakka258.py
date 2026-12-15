# Keep the Mercury quarterdeck, drives, lances, outer plating. Replace broadside ports & prow ordnance.
import pathlib
program=pathlib.Path('audit/mercury257.py').read_text()
sourceHull=pathlib.Path('audit/mini236.py').read_text().split('# creator image:')[0];start=sourceHull.index('  x=side*.76');finish=sourceHull.index('  box(p,x*.74',start)
for kind in ['dominion','cardinal']:
 exec(sourceHull[:start]+'''  x=side*.76
  if i>=4 and kind=='dominion':
   if i%2==0:
    box(nav,side*.86,y+.38,-.016,.6,1.48,1.08,.07);box(dark,side*1.19,y+.38,-.046,.083,1.29,.72);box(p,side*1.09,y+.38,.39,.57,1.47,.15);box(g,side*1.09,y+.38,-.467,.54,1.44,.117);box(lit,side*1.24,y+.38,.177,.044,1.1,.047)
  elif i%2==0:
   box(nav,x,y+.38,-.086,.35,1.46,.94,.08);box(g,side*.953,y+.38,.22,.065,1.2,.095);box(dark,side*.976,y+.38,-.087,.115,1.05,.51)
   o=cone(nav,side*1.08,y+.38,-.061,.207,.61,.163);o.rotation_euler.y=side*1.571
   o=cone(g,side*1.36,y+.38,-.061,.171,.071,.17);o.rotation_euler.y=side*1.571
   o=cone(dark,side*1.4,y+.38,-.061,.129,.033,.128);o.rotation_euler.y=side*1.571
'''+sourceHull[finish:])
 box(nav,0,-4.52,-.922,1.03,1.51,.466,.055);box(g,0,-5.282,-.922,1.045,.065,.467,.02)
 if kind=='dominion':
  for x in [-.317,0,.317]:
   for z in [-1.03,-.813]:
    cone(nav,x,-5.354,z,.106,.151,.106,1.571);cone(dark,x,-5.435,z,.079,.018,.079,1.571)
 else:
  for j in range(2):
   z=-1.103-j*.292;y=-5.14+j*.567
   cone(nav,0,y,z,.396,.33,.37)
   for x in [-.188,0,.188]:cone(g,x,y-.507,z,.079,.411,.079,1.571)
  for x in [-.32,.32]:box(nav,x,3.75,1.08,.247,1.79,.3)
 exec(program[program.index('for a in s.objects:'):program.index('for fish in')]+"for fish in [False]:\n"+program[program.index(' b.context.view_layer.update();dg'):].replace("'/tmp/mercury'+('Fish' if fish else '')+'257.glb'","'/tmp/'+kind+'258.glb'").replace("'Mercury'",'kind'))
