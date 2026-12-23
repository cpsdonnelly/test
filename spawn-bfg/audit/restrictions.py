# Run from project root with the creator's BFG checkout as first argument.
import re,json,sys,pathlib,collections
P=pathlib.Path
root=P(sys.argv[1]); xr='bfgxr/rules/14_scenarios.md'; X=(root/xr).read_text().splitlines(); url='https://github.com/cpsdonnelly/BFG/blob/main/'+xr
out=['# Scenario restrictions · 19 December','Search by title or code. [Spacing](deploymentIndex.md) · [Selector filters](roleIndex.md) · [Points and headings](scenarioBearings.md). Source notes, NOT a test of enforcement or approval. Distances cm. An omitted restriction is unresolved, not permission. Campaign and variant conditions stay local.','## Core · attack / defence unless labelled','XR14 references; base setup first. Fleet Battle is a game preset, not another XR14 chapter.']
core='''fleet 0 Adjustable game preset; both selectors open. No separate XR14 scenario located. Do not import Fleet Engagement arrows.
clash 213 Equal counts 1–4 cruisers, ≤185 each, one list per player. Rolled zones, alternate placement facing opposite long edge. Optional alternatives separate.
bait 255 ≤500 pursuers, >60 behind central target facing short edge. Target ≤250, ≤500 relief from ahead.
parol132 281 Inherits Bait placement. Armageddon campaign Orks / Navy. Pursued light cruisers and escort squadrons only; multiple fleeing groups allowed. Up to six mines charged to reinforcement budget, between fleeing ships and forward short edge.
chance 299 Agreed +250 attacker; flagship >12 hits or ≥500 (fallback fortress), commander and cruiser required, no other battleship. Flagship first 10 in at middle of long edge, then alternate.
raid 360 Half / agreed. Defenders first ≥30 from edges, ≥20 between groups, same edge facing. Attacker enters turn one any edge.
blockade 384 Half / agreed. Roll each blockader into thirds; exclude 60 from attacking edge, free facing. Attacker within 15.
daemon131 408 Inherits Blockade Run; campaign Order / Chaos. Chaos agreed minus 100, mines rolled individually. NOT fixed 900.
hidden 424 Capacity ≥2, defender floor(capacity/2) ×100; attacker random. Contacts ≥30 apart, exclude 30 from edges; double only if necessary. Reveal squadron in formation no nearer enemy than first hull, free facing.
gauntlet 480 Campaign Orks / Navy. Ork escorts only, ceil(capacity/2) ×100. Navy capacity ≥3, escorts/light cruisers and ≤1 standard cruiser. Within 45 short edge facing opposite; Orks arrive turn one. Running variant L498 changes setup.
rear 506 Half / agreed. Defender alone deploys; reserve ≥25%, face sunward, ≥30 from long edges, ≥60 from sunward edge, ≥10 between groups.
navigate 532 ≤750 / ≤1000 plus required capacity 10. Secret placement; 10 spacing applies to rifts.
docks 560 ≤1500 split as evenly as possible within 10 of opposite short edges / ≤750 no battleships. Dock and stations in gravity well, outer platforms before attackers, inner assets after, remainder reserve.
purge 598 Agreed. Exterminator allowance per started 1000; defender patrol one capital or escort squadron per started 500. Remaining defence >30 from edges. Attack within 15 far short edge.
alien135 641 Agreed / ≤75% plus separate ≤25% other faction allies. Defender first within 30 centre line, ≥10 between groups, common direction. Attack within 20 either short edge.
surprise136 673 Equal plus defence allowance. D3 alert groups ≥30 from edges. Standby within 15 of planet, abeam. Attackers enter turn one.
assault 697 Equal; per started 500 attacker capacity 2, defender extra D6×10 defences. Alert in gravity well. Patrol ≥30 from edges outside phenomena, D6 decides placer but defender picks facing. Attack within 15 far short edge.
escalation 734 Equal, five contacts. Initial markers ≥30 from edges and ≥60 from enemy marker. Later random edge excludes 60 from enemies; within 30 of a friendly there if applicable.
engage 770 Equal, secret formations determine roles, deployment and division arrows; mandatory heading per division.
pelu 842 Orks absent initially / Navy ≤1500 cruisers, battlecruisers and battleships only plus ≤4 minefields. ≥30 from edges, ≥20 between groups, same edge facing.
mach 877 Chaos ≤1500 plus Planet Killer / Navy ≤2000. Navy main within 20 short edge, Chaos except Killer within 10 opposite, Navy vanguard within 5 centreline.
iyanden 909 Any / Iyanden equal, attacker capacity 2 per started 500. Reserve separate; alert in gravity well or low orbit, patrol ≥30 from edges clear of phenomena, defender chooses heading, placement by roll except pure Shadowhunter squadrons must patrol and defender places; attack within 15 far short edge.
clashline 1021 Equal, attacker first within 30 of long edge, defence within 30 opposite.
breaker 1045 Equal, charged platform per started 200 defence points. Platforms >30 from edges, >15 apart, outside phenomena. Defence within 60 long edge, attack within 15 opposite.
ambush 1069 Half / agreed. Defence >30 from edges, ≥20 between groups, same direction; attacker within 30 any edge.
convoy 1095 Tournament equal, defender exactly 1 capacity per started 100. Defender within 30 long edge, attacker 15–45 from opposite, convoy last inside defender zone.
spaceport 1119 Equal; defender pays for one station exactly 30 from chosen long edge midway between shorts. Keep phenomena outside 10 of station; additional platforms optional in defence zone. Fleets within 30 of opposing long edges.
rescue 1141 Equal; defending commander aboard required capital at exact centre pointing toward own short edge, others within 30; attack within 30 opposite.
storm 1165 Equal, each fleet split by capital and escort group count as evenly as possible. Opposite corner pairs, within 30 of both bordering edges.
strike 1189 Equal; attacker capacity 1 per started 100 within 30 opposite planet. Defender within 45 other short edge, up to extra 20% planetary defences in gravity well, no low orbit.
domination 1223 Equal, D6 among six maps before terrain. Phenomena ≥15 from objective centres, attacker chooses indicated zone first, defence opposite.'''
roles={l.split()[1]:l.split('|')[1].strip() for l in P('audit/roleIndex.md').read_text().splitlines() if l.startswith('| ') and 'Code and scenario' not in l}
seen=set()
for line in core.splitlines():
 k,n,t=line.split(' ',2);seen.add(k);name=roles[k];out.append('\n- '+('['+name+']('+url+'#L'+n+')' if n!='0' else name)+' · '+t)
out+=['','## Fan sheets · source extracts by restriction','Scripted pass over every linked transcription. Force and setup notes below are from the source’s structured sections (not new rulings); special-rule restrictions are indexed by line. Check original wording before application. Diagram and unclear-text links are review flags, not confirmed rules. Missing sections and references to other scenarios require manual follow-up.']
counts=collections.Counter()
for file in sorted(P('scenarios/data').glob('*.json')):
 d=json.loads(file.read_text());k='fan'+d['code'];seen.add(k);u=d['text'];s=(root/('scenarios/'+u.split('/scenarios/')[1])).read_text().splitlines();out+=['','### ['+d['code']+' '+d['title']+']('+u+')',''];sec='';groups=collections.defaultdict(list);refs=[]
 for i,l in enumerate(s,1):
  if l.startswith('## '):
   sec=l[3:].strip().lower();start=i
   if sec in ['diagram','unclear text']:refs.append('['+sec+']('+u+'#L'+str(i)+')')
   continue
  if not l.strip():continue
  if sec=='forces':a='Forces'
  elif sec.startswith('battlezone'):a='Deployment'
  elif 'special rules' in sec and re.search(r'must|cannot|may not|only|forbidden|never|not allowed|instead|restricted|deploy|reserve|arriv|enter|reinforce|set.up|limit|compulsory|prohibit|requires?',l,re.I):a='Other restrictions / entry leads'
  else:continue
  groups[a].append((i,l.strip().removeprefix('- ')))
 for a in ['Forces','Deployment','Other restrictions / entry leads']:
  g=groups[a];counts[a]+=bool(g)
  if k=='fan10211' and a=='Deployment':out.append('- Campaign frame only (source L4–10). Use each of the three linked battles for deployment. Paris cannot spend rerolls on Brace or switch flagship unless destroyed. Attalid arrives later.');continue
  if not g:out.append('- '+a+': review source directly');continue
  if a.startswith('Other'):out.append('- '+a+': '+', '.join('['+str(i)+']('+u+'#L'+str(i)+') '+l.removeprefix('- ') for i,l in g));continue
  out.append('- ['+a+']('+u+'#L'+str(g[0][0])+'): '+' · '.join(l for i,l in g))
 out.append('- Review: '+' · '.join(refs))
print(len(seen),counts,seen.symmetric_difference(roles));assert seen==set(roles) and len(seen)==242
P('audit/restrictions.md').write_text('\n'.join(out)+'\n')
