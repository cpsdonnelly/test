import json,glob,re
c,p=json.load(open('/tmp/h208'));out=['# Matched XR candidates, review only','Unverified identities and variant differences remain open. Source values first. No changes from this screen.','Source | name | candidate | fields | differences','---|---|---|---|---'];n=t=0
for l in open('audit/xr212.md'):
 if not re.match('^\\d+:',l):continue
 at,name,k,*_=map(str.strip,l.split('|'))
 if k not in c:continue
 i,j=at.split(':');r=list(map(str.strip,open(glob.glob('/tmp/XR/'+i+'*md')[0]).read().splitlines()[int(j)-1].split('|')[1:]));b=c[k];errors=[];m=0
 for field,col in [('hp',2),('speed',4),('turn',5),('shields',6),('turrets',8)]:
  a=re.fullmatch(r'(\d+)(?:cm|°)?',r[col]);v=b.get(field,45 if field=='turn' else None)
  if not a or v is None:continue
  m+=1
  if int(a[1])!=v:errors.append(field+': '+a[1]+' → '+str(v))
 n+=m;t+=len(errors);out.append(f'{at} | {name} | {k} | {m} | '+', '.join(errors))
open('audit/source238.md','w').write('\n'.join(out));print(n,t);print('\n'.join(l for l in out if '→' in l)[:1100])
