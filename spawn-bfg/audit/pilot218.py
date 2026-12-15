import gzip,glob,json,subprocess
with open('/tmp/sample218.gz','wb') as out:
 n=0
 for f in glob.glob('/workspace/release218/snaps/*gz'):
  try:
   for i,l in enumerate(gzip.open(f)):
    r=json.loads(l);assert r['snaps'] and r['key'].startswith('tuneRelease218-');out.write(gzip.compress(l));n+=1
    if i==49:break
  except EOFError:pass
print('fresh',n)
if n:subprocess.run(['node','audit/pilots181.mjs','/tmp/sample218.gz'],check=True)
