import numpy as np, csv,sys,json
from scipy.stats import norm
# csv format from control113; fixed, balanced seat design
rows=list(csv.reader(open(sys.argv[1])))[1:]
end=int(sys.argv[2]); final='final' in sys.argv
assert end in (2000000,10000000)
assert len(set(r[1] for r in rows))==len(rows)
assert len(rows)==(1000 if final else end//1000)
assert all(int(r[0])==(end if final else 20000*(1+i//20)) and int(r[2])==i%2 for i,r in enumerate(rows))
y=np.array([[1-'WDL'.index(c)/2 for c in r[3:]] for r in rows]); t=np.array([int(r[0])/1e6 for r in rows]);s=np.arange(len(t))%2-.5
X=np.column_stack([np.ones(len(t)),s]+([] if final else [t-t.mean()]))
A=np.linalg.pinv(X);z=norm.ppf(1-.05/24)
def fit(v):
 b=A@v;err=(v-X@b)/(1-(X*A.T).sum(1)); k=0 if final else 2
 se=np.linalg.norm(A[k]*err);return [float(b[k]),float(b[k]-z*se),float(b[k]+z*se)]
passed=[]
for j,name in enumerate(['normal','genetic','learned','combined']):
 v=y[:,j];gap=fit(v-y[:,0]);score=fit(v);print(name,[int(sum(v==k)) for k in (1,.5,0)],'score' if final else 'slope/M',score,'vs control',gap)
 if final and j and gap[1]>0 and score[1]>.5:passed.append(name)
if final:print('passed',passed,'continue',not passed and end==2000000)
