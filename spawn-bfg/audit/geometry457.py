# Check #13 constructive possibility, #3 and #31 anchors. No claim of canonical dimensions.
import math
for w,h in [(120,80),(140,80),(180,120)]:
 points=[(20+20*x,20+20*y) for x in range((w-40)//20+1) for y in range((h-40)//20+1)]
 assert all(min(x,y,w-x,h-y)>=20 for x,y in points)
 assert min(math.dist(a,b) for a in points for b in points if a!=b)>=20
 print('grid',w,h,len(points),'open between zones',h-60)
assert sum(1 for a in range(1,120) if a+60<120)==59
assert 120/10==12
