from pathlib import Path
import os
fit=os.environ['GRAND']
assert fit in ['exorcist396','vengeance396']
program=Path('audit/avengerGrand.py').read_text()
swap='''   ob.location.z-=.762
  if i%2==0:
   cy=y+.39
   box(nav,side*.85,cy,.397,.315,1.516,.824,.048)
   box(dark,side*1.011,cy,.396,.056,1.371,.61,.026)
   if fit=='exorcist396':
    box(p,side*1.077,cy,.727,.354,1.514,.109,.025)
    box(nav,side*1.126,cy,.095,.424,1.504,.102,.019)
    box(g,side*1.334,cy,.092,.032,1.491,.056,.01)
    box(lit,side*1.044,cy,.598,.032,1.175,.047,.005)
    for hand in (-1,1):
     box(nav,side*1.103,cy+hand*.691,.399,.232,.105,.554,.023)
     box(g,side*1.222,cy+hand*.691,.39,.025,.06,.39,.006)
     for k0 in range(3):box(lit,side*(1.09+.088*k0),cy+hand*.484,.154,.047,.036,.022,.004)
   else:
    box(g,side*1.005,cy,.73,.079,1.276,.066,.01)
    # Lunar barrels: cancel the wider, taller hull transform on these fittings.
    ratio=0.999988735
    for xx,a,h,d,c in [(1.08,.207,.61,.163,nav),(1.36,.171,.071,.17,g),(1.4,.129,.033,.128,dark)]:
     ob=cone(c,side*(1.039+(xx-1.0335)*ratio/1.25),cy,.395,a,h,d)
     ob.rotation_euler.y=side*1.571
     ob.scale=(ratio/1.20,ratio,ratio/1.25)
'''
program=program.replace('   twin=ob.copy();s.collection.objects.link(twin);twin.location.z-=.762\n',swap).replace('/workspace/avenger396','/workspace/'+fit).replace("'Avenger'",repr(fit))
exec(program)
