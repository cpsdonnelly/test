# Check atlas ids against the post-review anchors and every cited move, not just family totals.
from pathlib import Path
import json,sys,re,collections
src=Path(sys.argv[1]);read=lambda f:json.load(open(f));q=read('audit/missionQueue984.json');c=read('scenarios/codes.json');codes=c['scenarios'];changes=read('audit/family565.json');sheets=read('audit/blueprintMaps991.json')['sheets'];ids={i['id'] for i in q};assert len(ids)==len(q)==211 and ids<=codes.keys() and ids==sheets.keys()
assert len(set(r['code'] for r in codes.values()))==len(codes);assert set(c['core'].values())<={r['code'] for r in codes.values()};assert len(set(m['id'] for m in changes))==28
for m in changes:
 k=m['id'];new=codes[k]['code'];assert (k in ids or k=='inv-conquest') and new[:3]==m['prefix'] and new[2]==m['from'][2];p,lines=m['sourceLines'].rsplit(':',1);text=(src/p).read_text().splitlines();rng=[int(i) for i in lines.split('-')];assert 1<=rng[0]<=rng[-1]<=len(text) and any(l.strip() for l in text[rng[0]-1:rng[-1]])
for f in Path('scenarios/data').glob('*.json'):
 r=read(f);k=r['id'];assert k in ids and codes[k]['code']==r['code'] and f.stem==r['code']+'-'+k and r['map']==sheets[k]['drawing'];assert r['reviewOnly'] and not r['approved']
ref=read('audit/upgrade-index.json');counts=collections.Counter(v['precision'] for v in ref.values());assert len(ref)==139 and counts=={'page':61,'pages':3,'section':75}
print(len(changes),'moves with valid citations;',len(codes),'unique codes;',len(ids),'queued,',sum(bool(i['approved']) for i in q),'approved;',counts)
