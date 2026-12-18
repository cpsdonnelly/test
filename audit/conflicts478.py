from itertools import product
from collections import Counter
costs=[(k,d,35*k+30*d) for k in range(5) for d in range(13) if 6<=2*k+d<=12];assert min(v for _,_,v in costs)==105
hands=Counter((sum(f==6 for f in roll)>3,4 in roll) for roll in product(range(1,7),repeat=5));print(hands);assert sum(n for (h,v),n in hands.items() if h)==26 and sum(n for (h,v),n in hands.items() if v)==4651
