import json,re,urllib.parse,os,pymupdf,unicodedata
rows=json.load(open('audit/missionQueue984.json'));holds=open('audit/blocked276.md').read();p=open('audit/evidence298.md','w');print('# Primary source matches · review only\nEntire cited PDF spans, not only the first two pages. Normalized text layer. Matches are clues, not rulings: special-case first turns and campaign instructions require reading in context. No match is not evidence of absence. No scenario released.\n',file=p)
for block in holds.split('### ')[1:]:
 i=int(block.split()[0]);q=rows[i-1];url=q['sourcePdf'].split('#')[0];f='/tmp/check990/sources/'+urllib.parse.unquote(url.split('/sources/')[-1]);a=int(re.search(r'#page=(\d+)',block)[1]);nums=[int(x) for x in re.findall(r'\d+',q['pages'])];b=max([a]+[v for v in nums if a<=v<=a+12]);print('##',i,q['title'],q['pages'],file=p)
 if not os.path.isfile(f):print('Original required',file=p);continue
 d=pymupdf.open(f);found=0
 for j in range(a,min(len(d),b)+1):
  t=' '.join(unicodedata.normalize('NFKC',d[j-1].get_text()).split());m=list(re.finditer(r'\b(?:first turn|initiative|moves? first|go(?:es)? first|play(?:s)? first|starts? first|has the first|take[s]? the first|deploy(?:s|ed)? first|roll[- ]off|first player|first move|first activation)\b',t,re.I));print(f'\n[p{j}]({url}#page={j}) · {len(t)} text characters',file=p)
  for x in m:print('- …'+t[max(0,x.start()-85):x.end()+110]+'…',file=p);found+=1
 if not found:print('Visual/parent check required.',file=p)
 d.close()
