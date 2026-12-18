import json,re,sys
r={q['id']:q for q in json.load(open(sys.argv[1]))};s=json.load(open('audit/blueprintMaps991.json'))['sheets'];n=m=0
with open('audit/supply507.md','w') as f:
 print('# Blueprint supply leads · 15 Dec\n211 catalogue entries, forces, special rules, notes, dependencies, summary and conflicts only. A hit is not permission to purchase. No scenario activated.',file=f)
 for k,v in s.items():
  q=r[k];t=' '.join(str(q.get(z,'')) for z in ['forces','special_rules','notes','xr_dependencies','summary','xr_conflicts','missing_or_unclear']);a=sorted(set(re.findall(r'\b(?:defen[cs]es?|platforms?|stations?|mines?|minefields?|silos?|airfields?|air bases?)\b',t.lower())));b=sorted(set(re.findall(r'\b(?:transports?|convoys?|freighters?|cargo|capacity)\b',t.lower())));n+=bool(a);m+=bool(b)
  if a or b:print(f"- {v['sheet']} {q['title']} · {', '.join(a+b)}",file=f)
 print(n,m)
