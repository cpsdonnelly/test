import pymupdf as pdf,csv,re,os,collections
rows=list(csv.reader(open('/tmp/pages109.csv')))[1:];out=open('audit/sparse271.md','w');print('# 265 sparse pages · adjacent text index, not a visual approval\n',file=out);i=0
for name,group in __import__('itertools').groupby(rows,key=lambda r:r[0]):
 a=list(group);file='/tmp/check990/'+name
 if not any(r[6]=='thin' for r in a):continue
 doc=pdf.open(file)
 for r in a:
  if r[6]!='thin':continue
  p=int(r[1]);hits=[]
  for n in [p-1,p+1]:
   if n>0 and n<=len(doc):
    t=doc[n-1].get_text();hits+=['p'+str(n)+': '+line.strip()[:65] for line in t.splitlines() if re.search('deployment|victory conditions|scenario|objectives|battlezone|first turn',line,re.I)][:2]
  print(f'{i}. [{os.path.basename(name)} p{p}]({r[9]}) · '+('; '.join(hits) or 'no adjacent text-layer hit'),file=out);i+=1
print(i)
