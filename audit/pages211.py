import json,os,glob,collections,urllib.parse as u,re
q=json.load(open('audit/missionQueue984.json'));pdf=glob.glob('/tmp/check990/sources/**/*.pdf',recursive=True);src=collections.Counter(u.unquote(i['sourcePdf'].split('/sources/')[-1]) for i in q);print(len(src),len(pdf));missing=[k for k in src if not os.path.exists('/tmp/check990/sources/'+k)];print('missing',len(missing),missing[:2]);out=['# Blueprint coverage · 15 Dec','Source files vs 211 unapproved entries. Zero means no direct entry citing that volume; not proof of a missed scenario. See thin147 and align112 for earlier page screening.','PDF | entries | local text bytes','---|---:|---:'];
for f in sorted(pdf):
 k=f.split('check990/sources/')[-1];t=f+'.txt';out.append(f'{k} | {src[k]} | {os.path.getsize(t) if os.path.exists(t) else "check OCR"}')
out+=['','## Catalogue IDs grouped by same title (not automatic merges)'];gr=collections.defaultdict(list)
for j,i in enumerate(q):gr[re.sub('[^a-z0-9]','',i['title'].lower())].append(j+1)
for a in gr.values():
 if len(a)>1:out.append('- '+q[a[0]-1]['title']+' · '+str(a))
print(len(gr));open('audit/pages211.md','w').write('\n'.join(out))
