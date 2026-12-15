import json,re,collections
q=json.load(open('audit/missionQueue984.json')); ids={x['id']:i for i,x in enumerate(q,1)};assert len(ids)==len(q)==211
parent={int(i):k for i,k in re.findall(r'^\[(\d+) · .*?\) \| (.*?) \|',open('audit/parents153.md').read(),re.M)}
assert len(parent)==34,len(parent)
groups={}
for k,s in [('Solblades',[115,116,122,159,163,183]),('Antioc',range(118,122)),('Elaysion',[123,126,128,211]),('Belis Corona',[124,125,127,129,210]),('Cerberus',range(131,135)),('Corribra',range(154,158)),('Starblade',range(168,177)),('Slot',[68,69,85]),('Ork Twin Raids',[81,82]),('Space Wolves',[95,96]),('Macragge / Rath',[103,86]),('Eldar Haven',[177,181]),('Privateer',[40,41])]:
 for i in s:groups[i]=k
labels={36:'Selector only',128:'Flexible raid encounter',207:'Convoy variants',208:'Pirate campaign framework',209:'Five Marine variants',210:'Campaign framework',211:'Campaign framework',130:'Five-battle package',77:'Named extraction, NOT #203',184:'Commerce Raiders, separate from BBGM',196:'The Gauntlet, separate from BBGM'}
links={197:'Tournament secondary vs bonus points',198:'Black hole casualty scoring',199:'Tournament secondary vs foothold bonuses',200:'Auxiliary survival vs hull damage bonus',201:'200 vs 75 VP per wreck',202:'Central target vs modified points',203:'Hunter scoring family, compare #42 not #77',204:'Hulk destruction, optional boarding text',205:'Possession and draw match; no assumed identical setup',206:'Only Marine idea 2'}
o=['# Scenario identities · 211 of 211 · no merges','Historical catalogue IDs. Read the compared text under each pair. No rules silently inherited. Parent references name required source, not permission to substitute the BBGM version. Campaign groupings indicate reading families, not mandatory play order. Source-page signoff, conflicts and placements remain separate checks.',''];stats=collections.Counter()
for i,x in enumerate(q,1):
 p=ids.get(x['compare']);assert (i in links)==bool(p)
 label=labels.get(i) or ('Edition comparison' if p else 'Parent dependent' if i in parent else 'Linked or series' if i in groups or i in range(115,184) or x['type']=='campaign-linked' else 'BBGM booklet' if 185<=i<=195 else 'Individual candidate')
 stats[label]+=1
 o+=['### %d · [%s](%s)'%(i,x['title'],x['url']),label+' · '+x['source']+' · '+x['pages']]
 if i in parent:o+=['Parent: '+parent[i]]
 if i in groups:o+=['Family: '+groups[i]]
 if p:
  o+=['Compare #'+str(p)+' · '+links[i]]
  for key in ['Forces','Battlezone and set-up','Victory conditions','Special rules']:
   o+=['**'+key+'**']
   for j in [i,p]:o+=['- #'+str(j)+': '+q[j-1]['sections'].get(key,'No section').replace('\n',' ')]
 o+=['']
o.insert(3,' · '.join('%s: %s'%t for t in stats.items()));open('audit/identity376.md','w').write('\n\n'.join(o));print(stats)
