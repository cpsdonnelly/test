from search20Read import root,more,read,Path,collections,json
import subprocess,sys,os

def validate(rows,final):
 assert len(rows)==len({t['f']['key'] for t,a,b in rows})
 counts=collections.Counter();ident={}
 for t,a,b in rows:
  p=a['played'][0];n=t['n'];assert a['played']==b['played'] and p['key']==t['f']['key']
  who=(p['scenario'],p['role']);assert ident.setdefault(n,who)==who
  assert t['gate']==(p['scenario']!='docks')==(n!='02')
  counts[n]+=1
 assert len(set(ident.values()))==len(ident) and max(counts.values())<=20
 if final:assert counts=={f'{i:02}':20 for i in range(1,63)}
 return counts
if __name__=='__main__':
 if '--check' in sys.argv:
  old,x,w=read(root,True);new,y,z=read(more,False);c=validate(old+new,False)
  projected=c+collections.Counter(t['n'] for t in w+z)+collections.Counter(n for n,k,r in x)
  assert len(projected)==62 and set(projected.values())=={20}
  try:validate(old+new,True)
  except AssertionError:print('incomplete report blocked')
  else:raise RuntimeError('unexpected final')
  print(sum(c.values()),'verified;',len(x),'archive replacements needed;',len(y),'fresh exclusions already rescheduled');sys.exit()
 assert not read(root,True)[2], 'archive incomplete'
 subprocess.run([sys.executable,'audit/search20.py','--final'],check=True)
 a,_,w=read(root,True);b,_,z=read(more,False);assert not w and not z
 validate(a+b,True)
 subprocess.run([sys.executable,'audit/searchOutOf20.py','--final'],check=True)
 subprocess.run([sys.executable,'audit/fullSearch23.py'],check=True)
 print('Verified 20 paired results per side; 61 search comparisons, one control.')
