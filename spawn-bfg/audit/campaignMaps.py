"""Single batch: python3 audit/campaignMaps.py /tmp/officialCamp.pdf /tmp/officialCamp111.pdf [XR].
Read-only. Source graphs do not enter game.js. Paths are existence witnesses, not campaign rules.
"""
from collections import Counter,deque
from pathlib import Path
import hashlib,json,subprocess,sys,itertools
import pymupdf as pdf
from PIL import Image, ImageDraw, ImageFont
from math import hypot
plates=(161,177,190)
inputs=['63d2aac5c41587278f34e2fd4711d91f16f3e06ad92d6ddc895c935afc470131','f605e4f13b3ee643d4320aba4c243a182f55d5ce3374a2b603efe509cb6b83f0']
books=[]
for s,digest in zip(sys.argv[1:],inputs,strict=True):
 assert hashlib.sha256(Path(s).read_bytes()).hexdigest()==digest
 books.append(pdf.open(s))
assert len(books)==2
families=['Gothic','Armageddon','13th Black Crusade']
counts=Counter();report=[]
for family,page,n in zip(families,plates,(7,5,12)):
 raw=json.loads(Path(f'audit/atlas{page}.json').read_text());assert n==len(raw)==len(set(m['name'] for m in raw))
 pages=[b[page-1] for b in books]
 def maps(p):return [(i['digest'],i['bbox']) for i in p.get_image_info(hashes=True) if i['width']<1000]
 ink=maps(pages[0]);other=maps(pages[1]);assert len(ink)==n
 print(page,'identical embedded panels, including location:',len(set(ink)&set(other)), '/',n)
 counts['sameRaster']+=len(set(ink)&set(other))
 # Book and trace side by side at exactly the same scale for human review. Never use the trace as an in-game map.
 pix=pages[0].get_pixmap(matrix=pdf.Matrix(3.6,3.6));image=Image.frombytes('RGB',(pix.width,pix.height),pix.samples)
 pairs=Image.new('RGB',(3*876,((n+2)//3)*590),'#101625');font=ImageFont.truetype('DejaVuSans.ttf',16)
 seen=set()
 for j,m in enumerate(raw):
  nd=m['nodes'];e=m['edges'];r=range(len(nd));adj=[set() for _ in r]
  idx,= [k for k,(_,bbox) in enumerate(ink) if all(bbox[0]*1.8<x<bbox[2]*1.8 and bbox[1]*1.8<y<bbox[3]*1.8 for _,_,x,y in nd)]
  assert idx not in seen;seen.add(idx)
  assert all(code in list('ACFHMUPI?') for _,code,_,_ in nd)
  assert all(int(i) in r for i in m['features'])
  for a,b in e:
   assert a!=b and a in r and b in r and b not in adj[a];adj[a].add(b);adj[b].add(a)
  # Directed starting pairs: can repeated legal adjacent captures reach the other primary? No battles/turns assumed.
  distances=[]
  for a in r:
   d={a:0};q=deque([a]);own=set()
   while q:
    here=q.popleft();assert not own or adj[here]&own;own.add(here)
    for b in adj[here]-d.keys():q.append(b);d[b]=d[here]+1
   distances.extend(v for v in d.values() if v)
  possible=len(nd)*(len(nd)-1);assert len(distances)==possible,(m['name'],len(distances),possible)
  counts.update(maps=1,nodes=len(nd),links=len(e),pairs=possible,blank=sum(not a for a,*_ in nd),unknown=sum(k=='?' for _,k,*_ in nd),infested=sum(k=='I' for _,k,*_ in nd))
  report.append(f"|{page}|{m['name']}|{len(nd)}|{len(e)}|{possible}|{max(distances)}|{' '.join(m['notes'])}|")
  x0,y0,x1,y1=[round(v*3.6) for v in ink[idx][1]];crop=image.crop((x0,y0,x1,y1));trace=Image.new('RGB',crop.size,'#111b2b');d=ImageDraw.Draw(trace)
  pos=[(x*2-x0,y*2-y0) for _,_,x,y in nd]
  for a,b in e:d.line([pos[a],pos[b]],fill='#77b9cf',width=2)
  for i,(x,y) in enumerate(pos):
   d.ellipse((x-14,y-14,x+14,y+14),fill='#1d3047',outline='#ffd9a0',width=2);d.text((x,y),nd[i][1],font=font,fill='#fff2c9',anchor='mm')
  l,t=j%3*876,j//3*590;pairs.paste(crop,(l,t+30));pairs.paste(trace,(l+414,t+30));ImageDraw.Draw(pairs).text((l+4,t+4),m['name'],font=font,fill='#ffdfad')
 pairs.save(f'/tmp/traces{page}.png');pairs.thumbnail((1788,2400));pairs.save(f'/tmp/review{page}.png')
print(counts);Path('/tmp/plate-table.md').write_text('\n'.join(report)+'\n')
subprocess.run(['node','audit/campaignGraphs.mjs'],check=True)
