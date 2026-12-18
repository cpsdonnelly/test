import re,json
import sys,subprocess
raw=subprocess.check_output(['node','audit/upgrades_vs_xr.mjs',sys.argv[1]],text=True).split('NOT IN XR TEXT')[1].splitlines()[1:]; all={r.split()[0]:r for r in raw}; ref={}
def tag(ids,line,name,page=''):
 for i in ids.split():
  assert i in all,i
  ref[i]=dict(rule=name,source=line,page=page)
tag('warp283 warpGC283 warpBB283','07:37','Daemonships');tag('pir516_1 pir516_2 pir516_3','05:297','Pirate Captains','Imperium 128–129');tag('free509','05:305','Pirate escort exemption','Imperium 128–129');tag('pth492','05:233','Pthuxutl War Cruiser');tag('fra492','05:234',"Fra’al Raider");tag('nek492','05:235','Nekulli Whip');tag('fish492','05:232','Xenos Cutter');tag('shell498 '+' '.join(k for k in all if k.startswith('krootHP')),'12:106','Kroot Warsphere','Xenos 98');tag(' '.join(k for k in all if k.startswith(('attach411','pool411'))),'04:94','Inquisitors and re-rolls','Imperium 108');tag('capRoll409','04:98','Elite Captains','Imperium 108');tag('sisters415','04:104','Ordo Hereticus Upgrades','Imperium 108');tag('cutters421','04:102','Gun-Cutters · detachment swap and rounded half bays','Imperium 108');tag('cryp70 crypRoll70','10:193','Crypteks');
for i,k in enumerate('goff73 sun73 moon73 skull73 axe73 snake73'.split()):tag(k,'11:'+str(105+i),['Goffs','Evil Sunz','Bad Moons','Deathskulls','Blood Axes','Snakebites'][i]);
for line,ids,name,page in [(244,'krFeed464 krClaw464 krBio464 krDuct464','Kraken',114),(250,'vdFeed464','Vanguard Drone',114),(258,'edFeed464 edBio464 edDuct464','Escort Drone',115),(238,'bare468','Minor Synapse Node','112–113'),(220,'guard5 guardT5 gp467 ga467 gg467','Guardian','112–113'),(226,'ad467 pd467 at467 pt467 dt467','Carnivore','112–113'),(206,'duct57 claw57','Charybdis prow',111),(230,'cduct57 cclaw57','Bio-Cruiser prow','112–113'),(232,'ctube57','Bio-Cruiser thorax','112–113')]:tag(ids,'13:'+str(line),name,'Xenos '+str(page))
tag("feed57 feedC57","13:230","Feeder Tendrils · prow","Xenos 112–113");tag("throat57","13:232","Feeder Tendrils · thorax","Xenos 112–113");tag("nod57 acid2x plasma2x gland2x","13:210,234","Port and Starboard","Xenos 111–113");tag("acid3x plasma3x gland3x","13:210","Port and Starboard","Xenos 111");tag("raven349","08:147","Burning Scale Pattern · Voidraven","Xenos 9");tag("raven341","08:135","Fiend Ascendant Pattern · Voidraven","Xenos 8");tag("raven340","08:123","Iron Thorn Pattern · Voidraven","Xenos 7")
tag("dauntFish","01:51","Dauntless torpedoes");tag("longT","01:45","Tyrant battery range");tag("longD","01:42","Dominator battery range");tag("moreAA","01:34","Overlord extra turrets");tag("mercuryReach257 mercuryTorp257","01:32","Mercury refits");tag("fish413 bomb413","04:46","Inquisitorial Cruiser special refits");tag("dal62 arm62","12:45","Merchant · Dal’yth / advanced armour");tag("ion62 grav62 defl62","12:56","Emissary configurations and deflector");tag("borKan","12:43","Explorer Bor’kan Configuration");tag("heroRails","12:44","Hero railguns");tag("reach62","12:55","Protector ion range");tag("tesla67","10:77,192","Reciprocating Tesla Pylons · Dynasty price 15","Xenos 51 (price); 39–41 (rule)");tag("warShell","10:135","War Configuration","Xenos 45");tag("kboss","11:92","Mega Armoured Boarding Parties");tag("grab78","11:69","Grabbin Klaws");tag("zzP70 zzS70","11:46","Zzapp Gunz");tag("ghost53","09:232","Ghostships","MMS 20")
tag("searle356","12:120","Personal Flagship","Xenos 99–100");tag("cad393 cadRoll393","01:191","Cadia Veteran Captains","Imperium 91");tag("vetRoll352","01:168","Bakka Veteran Captains","Imperium 93");tag("champR263","07:230","Aspiring Champion");tag("mind457 pair457","13:279","Hive Mind re-rolls");tag("alpha456","13:278","Charybdis synapse");tag("tube446","09:185","Hellebore torpedoes");tag("keel440","09:194","Wyrm keel pulsar");tag("hunter430","09:205","Shadowhunter phantom lance");tag("close396","01:22","Exorcist refit");tag("fish280 link280 drive280","01:22–24;07:73–75","Grand Cruiser refits");tag("vicTorp250","01:15","Victory torpedoes");tag("prow85 spire85","07:63","Despoiler refits");tag("array83","01:66","Cobra sensors");tag("lance83","07:93","Murder refit");tag("plasma83 dorsal83","02:88,91,97–99","Mechanicus refits");tag("carrier5","13:206–214","Charybdis package","Xenos 111");tag("mine5","12:56,154","Emissary with mine launchers");tag("spore5","13:222,234,236","Scylla with phage mines","Xenos 112–113");tag("vents4","13:144","Extra Discharge Vents","Xenos 104–109");tag("wingDeck","03:77","Strike Cruiser launch bays");tag("fang","13:206","Charybdis prow","Xenos 111");tag("spine acid","13:208","Charybdis thorax","Xenos 111");tag("acidS","13:232","Bio-Cruiser thorax","Xenos 112–113");tag("glands discharge","13:210,234","Port and Starboard","Xenos 111–113");tag("mineSwap","01:140;03:175;04:76;09:322;12:154","Mine launchers");tag("helMine","09:185,322","Hellebore mine option");tag("karrier72","11:206","Assault karriers")
tag('screen472','02:123','Improved defences');tag('rtfish','05:99','Man O’ War prow torpedoes')
# Printed references from explicit list/section headings. Do not infer individual pages from section order.
tag('mind457 pair457','13:279,307','Scylla personal Hive Mind re-rolls','Xenos 118,120')
for ids,page in [('alpha456','Xenos 118'),('screen472','Imperium 17'),('cryp70 crypRoll70','Xenos 51'),('karrier72','Xenos 73'),('goff73 sun73 moon73 skull73 axe73 snake73','Xenos 56'),('grab78 zzP70 zzS70','Xenos 54'),('kboss','Xenos 55'),('warp283 warpGC283 warpBB283','Imperium 21–22'),('mine5','Xenos 77–101; fleet list 99–101'),('helMine','MMS 3–28; Xenos 33–34'),('fish280 link280 drive280','Imperium 63–88; 23–53')]:
 for id in ids.split():ref[id]['page']=page
tag("champR263","07:230","Aspiring Champion","Imperium 54–61")
tag("mineSwap","01:140;02:123;03:175;04:76;05:259,285;07:232;09:322;12:154,167","Mine launchers","Imperium 89–93,17,149,109,126–127,54–61; Xenos 33–34,99–101")
# B1: printed citations in the Companion, NOT a PDF sequence or section-order inference.
# 11:71,97,122 are trailing credits. The preceding credit closes the previous block.
tag('grab78','11:69','Grabbin’ Klaws','Xenos 55')
tag('zzP70 zzS70','11:46','Zzapp Gunz','Xenos 55')
tag('kboss','11:92','Mega Armoured Boarding Parties','Xenos 56')
for k in 'goff73 sun73 moon73 skull73 axe73 snake73'.split():ref[k]['page']='Xenos 57'
tag('vents4','13:144','Extra Discharge Vents','Xenos 109')
tag('carrier5','13:146,206,208,210','Reinforced Carapace and Charybdis armament','Xenos 109,111')
tag('helMine','09:185','Hellebore mines replacing ordnance','MMS 3–28')
tag('rtfish','05:95,99','Man O’ War · Brig lance / torpedo alternatives','Imperium 110–129')
tag('plasma83','02:88,90,91,97–99','Mechanicus plasma-boosted gunnery','Imperium 6–16')
tag('dorsal83','02:97–99','Mechanicus light cruiser dorsal lance swap','Imperium 6–16')
tag('ad467 pd467 at467 pt467 dt467','13:226,232','Carnivore · two different thorax options','Xenos 112–113')
tag('guard5 guardT5','13:220,232,234','Guardian · thorax and launch glands','Xenos 112–113')
tag('gp467','13:220,232','Guardian · thorax spines','Xenos 112–113')
tag('ga467 gg467','13:220,234','Guardian · flank batteries or glands','Xenos 112–113')
tag('nod57','13:210,222','Optional flank sets · Charybdis / Scylla','Xenos 111; 112–113')
for k in 'acid2x plasma2x gland2x glands discharge'.split():ref[k]['page']='Xenos 111; 112–113'
# Separate grants: Crusade AND Dominion. Bakka explicitly lacks this upgrade.
tag('mineSwap','01:140,178;02:123;03:163,175;04:76;05:259,285;07:232,263;09:322;12:154,167',
    'Mine launchers · fleet grants, Bakka and Stormbird exclusions',
    'Imperium 89–93,17,148,149,109,126,127,54–61,55–56; Xenos 33–34,99–101,101')
import glob,pathlib,hashlib
# Fail before either generated output changes if any cited source edition changes.
chapters={}
digest=hashlib.sha256()
for f in '01 02 03 04 05 07 08 09 10 11 12 13'.split():
 path,=pathlib.Path(sys.argv[1]).glob(f+'_*.md')
 data=path.read_bytes().replace(b'\\r\\n',b'\\n'); digest.update(data)
 chapters[f]=data.decode().splitlines()
if digest.hexdigest()!='d81db2af4fab78e4ff422c8e84d3b8dd34b00adf3820c76aaa15eb41a2cb9ce8':
 raise ValueError('XR source changed; review lines and page credits before regenerating')
# Evidence for the changed locators: guard both the headings and clauses.
for ch,n,phrase in [('04',90,'Imperium p.108'),('04',102,'gun-cutters for free'),
                    ('04',102,'by half (rounding up)'),('03',152,'Imperium p.148'),
                    ('03',163,'mine launchers'),('03',165,'Imperium p.149'),
                    ('03',175,'mine launchers'),('01',166,'Imperium p.93'),
                    ('01',178,'no mine launcher upgrade'),('07',248,'Imperium p.55-56'),
                    ('07',263,'Stormbird gunships may not buy mine launchers')]:
 if phrase not in chapters[ch][n-1]:
  raise ValueError(f'Missing printed credit or clause: {ch}:{n} {phrase}')
for row in ref.values():
 if not row['page']:
  f,n=row['source'].split(':',1)
  if row['source'] not in ['07:230','01:140;03:175;04:76;09:322;12:154']:
   heading=pathlib.Path(glob.glob(sys.argv[1]+'/'+f+'*md')[0]).read_text().splitlines()[0]
   row['page']=heading.split('(')[-1].rstrip(')').replace('p.','').replace('-','–')
 for source in row['source'].split(';'):
  ch,lines=source.split(':')
  for group in lines.split(','):
   span=[int(n) for n in group.split('–')]
   assert 1<=span[0]<=span[-1]<=len(chapters[ch])
   assert chapters[ch][span[0]-1].strip() and chapters[ch][span[-1]-1].strip()
 row['precision']='section' if '–' in row['page'] else 'pages' if ',' in row['page'] else 'page'
assert set(ref)==set(all)
from collections import Counter
counts=Counter(r['precision'] for r in ref.values())
print(len(ref), 'shorthands:', dict(counts))
index=json.dumps(ref,ensure_ascii=False,indent=1)
import io

p='audit/SHIP_AUDIT.md'
header='## Shorthand concordance (generated from XR)' 
with open(p) as f:body=f.read().split(header)[0].rstrip()
with io.StringIO() as f:
 print(body+'\n\n'+header+'\n\nSource = chapter:lines (one-based). Page / pages = explicit printed citations in the Companion, not independent scans. Section = at least one unresolved range. See [prior evidence](pages565.md) and [current evidence and remaining spans](pages582.md).\n\nID | Rule | Source | Printed locator | Precision\n---|---|---|---|---',file=f)
 for k,q in sorted(ref.items()):print(' | '.join([k,q['rule'],q['source'],q['page'] or 'not stated',q['precision']]),file=f)

 report=f.getvalue()
outputs={pathlib.Path('audit/upgrade-index.json'):index,pathlib.Path(p):report}
if '--check' in sys.argv[2:]:
 for path,expected in outputs.items():
  if path.read_bytes()!=expected.encode('utf8'):
   raise SystemExit(f'Stale generated output: {path}')
 print('Both concordances match byte for byte.')
else:
 for path,expected in outputs.items():
  path.write_bytes(expected.encode('utf8'))
