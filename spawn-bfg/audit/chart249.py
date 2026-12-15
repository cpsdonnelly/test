"""From world root, with PyMuPDF, Pillow and Spawn CDN access. Work files in /tmp."""
import json, re, os, subprocess, urllib.request as web, concurrent.futures as futures, io
import pymupdf as pdf
from PIL import Image,ImageChops
atlas='/cdn/value.b4ecda7cc12f02ac498858b1ad6f25b39fe83fde1d3f882e4da5a1b981aafa37.pdf'
if not os.path.isfile('/tmp/detail.pdf'): subprocess.run(['spawn','fetch',atlas,'/tmp/detail.pdf'],check=True)
p=pdf.open('/tmp/detail.pdf'); assert len(p)==292
q=json.load(open('audit/missionQueue984.json'));pairs=json.load(open('audit/mapPairs993.json'));sheets=json.load(open('audit/blueprintMaps991.json'))['sheets'];index=open('audit/mapReview212.md').read().splitlines()[4:];plates=open('audit/plates241.md').read().split('### ')[1:];assert len(q)==len(plates)==211
url='https://github.com/cpsdonnelly/BFG/blob/8fe350fb2496b675f8ec43d532c532bf5a071b8f/bfgxr/rules/14_scenarios.md'
urls={'/tmp/x':url};refs={}
for n,row in pairs.items():
 for j,plate in enumerate(row['plates']):urls[f'/tmp/p{n}_{j}.png']=plate['crop']
for n in range(241,271):
 for link in p[n-1].get_links():
  if 'uri' in link:refs[n]=urls['/tmp/x%d.png'%n]=link['uri']
urls['/tmp/cm.png']=refs[259].replace('convoy.png','convoy-2.png')
def fetch(item):
 path,u=item
 if not os.path.exists(path):web.urlretrieve(u.replace('github.com','raw.githubusercontent.com').replace('/blob/','/'),path)
with futures.ThreadPoolExecutor(8) as pool:list(pool.map(fetch,urls.items()))
for n in refs:
 im=Image.open(io.BytesIO(p.extract_image(p[n-1].get_images()[0][0])['image'])).convert('RGB');src=Image.open('/tmp/x%d.png'%n).convert('RGB');assert im.size==src.size and not ImageChops.difference(im,src).getbbox()
assert len(refs)==25
xr=open('/tmp/x').read().splitlines();doc=pdf.open();toc=[]
def start(label,title):
 global page
 page=doc.new_page(width=900,height=720);toc.append([1,label+'  '+title,len(doc)]);text(32,31,'TACTICA    /    MAP CHECK                                         '+label,10,1);text(685,31,'REVIEW ONLY    /    NOT TO SCALE',10,1);text(32,62,title,min(20,1250/max(len(title),1)),1);page.draw_line((32,76),(868,76));text(32,701,'15 DEC 2026     /     Originals are evidence, not measurement templates.     -     See chart249.md for decisions and sources.',10)
def text(x,y,t,size=12,b=0):page.insert_text((x,y),t,fontsize=size,fontname='hebo' if b else 'helv')
def block(x,y,w,h,t,size=12):
 while size>=7:
  if page.insert_textbox((x,y,x+w,y+h),t.replace("’",chr(39)),fontsize=size,fontname='helv')>=0:return
  size-=.4
 raise ValueError(t[:90])
def picture(path,x,y,w,h):page.insert_image(pdf.Rect(x,y,x+w,y+h),filename=path)
def show(n,x,y,w,h):page.show_pdf_page(pdf.Rect(x,y,x+w,y+h),p,n-1)
for n in [259,260]:
 start('REPLACE    /    '+str(n),'Convoy   /   Matched play' if n==259 else 'Hidden Convoy   /   Raid scenario three')
 picture('/tmp/cm.png' if n==259 else '/tmp/x259.png',110,90,680,430)
 if n==259:
  block(65,537,770,100,'Defender: within 30 cm of a long edge. Attacker: 15 to 45 cm from the other. Convoy last, in the defender’s area. Score +100 VP per convoy ship exiting the attacker’s long edge. This is not a short-edge corridor.',15);line=1095;link=urls['/tmp/cm.png']
 else:
  block(65,537,770,100,'Roll the short edge. Mark one entry point at least 45 cm from both long edges. Score capacity across the opposite short edge. Contacts at least 30 cm apart and clear of the 30 cm edge margin; stack if needed. No fixed contact positions. Requires at least 90 cm depth; impossible on 80.',15);line=424;link=refs[259]
 text(65,657,'XR COMPANION    /    '+link.split('/')[-1]+'     -     SOURCE IMAGE                         XR 14    /    L'+str(line)+'     -     RULES',11,1)
 for a,b,u in [(65,495,link),(500,835,url+'#L'+str(line))]:page.insert_link({'kind':pdf.LINK_URI,'from':pdf.Rect(a,636,b,668),'uri':u})
extras={};j=0
for n in range(15,241):
 if 'MAP NOTES' in p[n-1].get_text():extras[j]=n
 else:j+=1
assert j==211
corrections=dict(zip([98,99,157,28,40,46,48,53,80,90,129,133,164],range(280,293)))
md=['# Map register - review only','[292-page master]('+atlas+') · Numbers below refer to that master. Compare its page with the source image(s) in the paired proof. Follow detail pages before base sketches. Original extracts and open questions are not rulings.','']
count=0
for n,r in enumerate(q,1):
 a=pairs[str(n)];s=sheets[r['id']];sec=r['sections'];assert r['id']==a['id'] and s['sheet']==n and index[n-1].startswith(str(n)+' |') and plates[n-1].startswith(str(n)+' ·');base=n+14+sum(k<n for k in extras);f=a['plates'];count+=len(f);more=[d[n] for d in (extras,corrections) if n in d];pages=[base]+more
 start('%03d    /    ATLAS %s'%(n,' + '.join(map(str,pages))),r['title']);show(base,20,84,335,600)
 if more:show(more[0],360,84,490,330 if f else 590)
 if f:
  h=248 if more else 555;y=423 if more else 100
  for k,t in enumerate(f):picture(f'/tmp/p{n}_{k}.png',361,y+k*h/len(f),500,h/len(f)-4)
  text(360,684,'SOURCE CROP   /   '+r['source'][:60],9,1)
 elif not more:
  text(375,124,'NO PAIRED FIGURE    /    CHECK AGAINST TEXT',12,1);block(375,150,475,440,s['review']+'\n\n'+str(s['legend'] or '')+'\n\n'+'\n'.join(str(z) for z in s['drawing']))
 for x,u,l in [(470,s['source'],'ORIGINAL'),(575,r['url'],'EXTRACT')]:
  text(x,31,l,9,1);page.insert_link({'kind':pdf.LINK_URI,'from':pdf.Rect(x,15,x+80,39),'uri':u})
 setup=next((v for k,v in sec.items() if k.startswith('Battlezone')),'See linked frame.');victory=next((v for k,v in sec.items() if 'victory' in k.lower() and not k.startswith('Battlezone')),'See setup / linked frame.');entry=' '.join(z for k,v in sec.items() if k in ['Forces','Special rules','First turn','Game length and end'] for z in re.split(r'\n|(?<=\.) ',v) if re.search('enter|reinforc|arriv|edge|reserve|deploy|within|escape|exit|objective|table|place',z,re.I))
 md+=['### %03d · [%s](%s) · pp %s'%(n,r['title'],s['source'],', '.join(map(str,pages))),'[Text]('+r['url']+') · '+(' '.join('[Figure %d](%s)'%(j+1,z['crop']) for j,z in enumerate(f)) or 'No paired figure; no claim of absence.'),'','**Atlas check** · '+a['review']+' '+s['review'],'','**Deployment / size** (extract; diagram summaries may conflict with print)\n\n'+setup,'','**Entry / other spatial leads** · '+(entry or 'See setup and parent rules; none isolated automatically.'),'','**Objective / scoring** · '+victory,'','**Calls to check** (source extraction, may include superseded questions)\n\n'+sec['Unclear text'],'']
assert count==116
md+=['## Tactical appendix · XR 14 · source by atlas page','Setup and objective paragraphs, not replacements for scenario special rules. See the linked text for variations.']
for n,line in enumerate([213,None,1021,770,1165,734,641,360,506,1069,673,255,281,384,408,1045,299,1141,1095,424,532,697,909,1189,598,877,1119,560,842,1223],241):
 if not line:md+=['### 242 · Fleet Battle · example only, no XR parent assigned'];continue
 end=next((j for j in range(line,len(xr)) if xr[j].startswith('## ') or (line!=909 and xr[j].startswith('### '))),len(xr));parts=[z for z in xr[line:end] if re.match(r'\*\*(Battlezone|Set-up|Victory Conditions)',z,re.I)];md+=['### %d · [%s](%s#L%d)'%(n,xr[line-1].strip('# '),url,line),'','\n\n'.join(parts),'']
open('audit/chart249-register.md','w').write('\n'.join(md));doc.set_toc(toc);doc.save('/tmp/chart249.pdf',garbage=3,deflate=True);print(len(doc),count,len(refs))
