import re,glob,json
src=open(glob.glob('/tmp/ships257/bfgxr/rules/15*')[0]).read().split('## 3. Promotions')[1].split('## 4.')[0]
raw=open('promotion111.js').read()
rows=re.findall(r'^\| (?:1-5|6-10|11-20|21-30|31-50|51\+) \| (.*?) \| (.*?) \|',src,re.M)
print(len(rows),'rows');
for j,(f,items) in enumerate(re.findall(r'^(\w+):(\[.*\])',raw,re.M)):
 for k,(n,b) in enumerate(json.loads(items)):
  x,y=rows[j*6+k];
  assert (x,y)==(n,b),(f,k,n,b,x,y)

assert len(rows)==72 and j==11 and k==5
