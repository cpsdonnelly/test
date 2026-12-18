import re,json,glob,collections
c,p=json.load(open('/tmp/current471'));m=dict(s.split(':') for s in '16:v 22:exorcist396 23:vengeance396 24:avenger396 31:dominion 32:mercury 33:arm396 35:cardinal 53:endurance 54:defiant 55:siluria 72:citadel304'.split());alias={'01:'+i:k for i,k in m.items()};alias.update({'01:16':'victis353','03:70':'ultima476','03:89':'falchion','03:96':'cloister304','13:184':'nest494','06:82':'decoy502','13:163':'proteus506','07:118':'chulk96','06:75':'fire503','06:81':'escort501','06:83':'bulk500','06:84':'clip500','06:85':'armed500','12:86':'strong499','12:87':'bast499','12:88':'cit499','12:98':'caravan497','12:106':'kroot2530','12:65':'city496','12:100':'rig495','12:66':'security489','12:99':'dhow488','07:119':'scion484','07:121':'est485','07:122':'slav486','07:120':'wage482','07:64':'desecrator','07:66':'relictor','07:73':'retaliator','07:74':'nephilim','07:75':'executor','07:82':'hecate','08:113':'tormentor290','09:194':'wyrm4','09:195':'voidDragon4','09:205':'hunt4','09:211':'biel4','09:212':'wild4','09:213':'flame4','09:214':'ulthwe4','09:215':'eldanesh4','09:224':'haven292'})
alias.update({'05:230':'fra509','05:231':'stry509'})
alias.update(dict(zip(['02:'+str(i) for i in range(105,112)],'nova gladius hunter firestorm sword falchion cobra'.split())));alias.update({'02:79':'ark473','02:80':'memperor472','02:82':'moberon472','04:53':'firestorm','04:54':'sword','04:55':'cobra'})
alias.update({'03:'+str(i+59):'v'+k+'480' for i,k in enumerate('abcdef')})
o=['# XR base numeric comparison · 15 Dec','Prior leads plus named additions. Automatic candidate comparison only, not identity certification. Missing leads do not prove absence. A differential may be an upgrade, a different variant or a station quadrant. Price, HP, speed, turn, shields, turrets only. Numeric source cells only; no weapon or special-rule pass.','XR | Name | Build | Compared | XR→build','---|---|---|---|---'];stats=collections.Counter()
for l in open('audit/xr212.md'):
 if not re.match(r'^\d\d:',l):continue
 at,name,k,*_=map(str.strip,l.split('|'));i,j=at.split(':');r=list(map(str.strip,open(glob.glob('/tmp/ships257/bfgxr/rules/'+i+'*')[0]).readlines()[int(j)-1].split('|')));k=alias.get(at,k);k='dormant490' if at=='06:92' else k;s=c.get(k);d=[];n=0
 if s:
  for h,v,b in [('price',2,p.get(k)),('hp',3,s.get('hp')),('speed',5,s.get('speed')),('turn',6,s.get('turn')),('shield',7,s.get('shields')),('turrets',9,s.get('turrets'))]:
   a=re.fullmatch(r'(\d+)(?:cm|°)?',r[v]);
   if not a or b==None:continue
   n+=1
   if int(a[1])!=b:d.append(f'{h} {a[1]}→{b}')
 stats['unlinked' if not s else 'review' if d else 'equal' if n else 'non-numeric']+=1
 o.append(f'{at} | {name} | {k} | {n} | '+', '.join(d))
 if d:print(at,k,*d)
print(stats);open('audit/hulls471.md','w').write('\n'.join(o))
# One-to-many comparison: no claim that a variant is its stock chassis.
for at,group in {'08:97':'iron5 dying5 moon5 rose5','08:98':'fiend5 bleak5 claw5 flayed5','08:99':'burn5 scale349 gaze5 lotus5 mirror5','08:105':'hook5 blade5 thorn5 shade5','08:106':'fang5 spike5','09:198':'dragon4','09:199':'wraith4','13:170':'carnivore guardian prowler scylla'}.items():
 i,j=at.split(':');r=list(map(str.strip,open(glob.glob('/tmp/ships257/bfgxr/rules/'+i+'*')[0]).readlines()[int(j)-1].split('|')))
 for k in group.split():
  s=c[k];assert s['hp']==int(r[3]) and s['turn']==int(r[6][:-1]),k
  if r[5].endswith('cm'):assert s['speed']==int(r[5][:-2]),k
  if i=='08':assert s['shadow5'] and s['turrets']==(int(r[9]) if r[9].isdigit() else 0),k
  if i=='09':assert s['spd']==[10,20,25],k
 o.append(at+' | configuration check | '+group+' | HP, movement | not a stock price match')
open('audit/hulls471.md','w').write('\n'.join(o));print('8 configured families')
