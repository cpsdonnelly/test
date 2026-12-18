import json,re,urllib.parse,os,pymupdf,collections
q=json.load(open('audit/missionQueue984.json'));p=open('audit/blocked276.md').read();o=open('audit/primary284.md','w');print('# Primary-page context · evidence only, not rulings\nNumbers are catalogue IDs. Extracts from the cited PDF text layer, not inferred rules. Check the linked page for figures and columns. Missing hits do not prove an omitted rule.\n',file=o)
n=0
for block in p.split('### ')[1:]:
 i=int(block.split()[0]);m=q[i-1];url=m['sourcePdf'].split('#')[0];path='/tmp/check990/sources/'+urllib.parse.unquote(url.split('/sources/')[-1]);start=int(re.search('#page=(\\d+)',block)[1]);print('##',i,m['title'],file=o);print(block.splitlines()[3][:350],file=o)
 if not os.path.exists(path):print('Needs original PDF',file=o);continue
 d=pymupdf.open(path);n+=1
 for page in range(start,min(start+2,len(d)+1)):
  text=' '.join(d[page-1].get_text().split());lines=re.findall(r'[^.?!]{0,80}\b(?:deploy(?:s|ment)?|first turn|initiative|moves first|goes first|game length|game ends|within \d+|opposite edge|table edge|sets up)\b[^.?!]{0,120}',text,re.I);print('\n[PDF '+str(page)+']('+url+'#page='+str(page)+')',file=o)
  for line in lines[:6]:print('- …'+line+'…',file=o)
  if not lines:print('- No text-layer match. Check original image.',file=o)
 d.close()
print(n)
