import re,json,pathlib,sys
q=json.load(open('audit/missionQueue984.json'));s=json.load(open('audit/blueprintMaps991.json'))['sheets'];c=json.load(open('scenarios/codes.json'))['scenarios'];r={x['id']:x for x in json.load(open('atlas/booklet/report.json'))};out=['# Scenario evidence · 15 Dec','211 candidates, not approved. Extracted source lines for review, not implemented rules. Review order by family code; illustration distances are not rulings.'];missing=[]
for t in sorted(q,key=lambda t:c[t['id']]['code']):
 k=t['id'];p,=pathlib.Path(sys.argv[1]).rglob(t['url'].split('/')[-1]);a=p.read_text().splitlines();out.extend(['','## '+c[k]['code']+' · ['+t['title']+']('+t['url']+')','Sheet '+str(s[k]['sheet'])+' · '+s[k]['kind']]);
 if k in r and r[k]['flags']:out.append('Unverified geometry: '+', '.join(r[k]['flags']))
 for key,pat in [('Deployment','deploy|set.up|placement|start.*edge'),('Initiative','first turn|goes first|move[s]? first|first move'),('Objective','victory conditions|win[s]? if|wins the|victorious|objective|victory point')]:
  rows=[i for i,x in enumerate(a) if re.search(pat,x,re.I)];i=next((i for i in rows if len(a[i])>42),rows[0] if rows else None)
  if i==None:missing.append((k,key));out.append('- '+key+': no direct match; check parent.');continue
  out.append('- '+key+' L'+str(i+1)+': '+(' '.join(a[i:i+3]) if len(a[i])<=42 else a[i])[:400])
open('audit/evidence535.md','w').write('\n'.join(out));print('missing signals',len(missing),'sheets',len(set(k for k,v in missing)))
