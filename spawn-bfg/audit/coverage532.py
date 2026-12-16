import json,sys,re,pathlib
q=json.load(open('audit/missionQueue984.json')); codes=json.load(open('scenarios/codes.json'))['scenarios'];r=[]
for row in q:
 k=row['id'];path=pathlib.Path(sys.argv[1])/row['url'].split('/')[-1];paths=list(path.parent.rglob(path.name));txt=paths[0].read_text() if len(paths)==1 else '';a=[j for j,t in enumerate(txt.splitlines(),1) if re.match(r'^[# *]*(victory|objectives?|winning|game length|end of the game|scoring)',t,re.I)];r.append([k,codes.get(k,{}).get('code'),len(paths),a,row['approved']])
print(len(r),sum(bool(t[1]) for t in r),sum(t[2]==1 for t in r),sum(bool(t[3]) for t in r),sum(t[4] for t in r));json.dump(r,open('audit/coverage532.json','w'),indent=1)
