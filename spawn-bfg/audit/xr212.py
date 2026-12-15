import json,re,glob
c,p=json.load(open('/tmp/h208'));o=['# XR cost cross-check · book:line','Source base costs vs build. Candidate aliases from earlier reviews; no automatic changes. Unknown and conflicting identities require checking.','Source | hull | candidate | XR | game | result','---|---|---|---|---|---'];import collections
n=collections.Counter();rows={}
for path in ['audit/hulls124.md','audit/aliasReview126.md']:
 for l in open(path):
  if not re.match(r'\d\d:\d+ ',l):continue
  at,name,k,*more=map(str.strip,l.split('|'));rows[at]=(name,k,more)
for at,(name,k,more) in sorted(rows.items()):
 i,j=at.split(':');lines=open(glob.glob('/tmp/XR/'+i+'*')[0]).read().splitlines();row=lines[int(j)-1].split('|');price=row[2].strip() if len(row)>2 else '?';v=p.get(k);flag='verify identity' if not v or 'reject:' in str(more) else 'variable' if not price.isdigit() else 'match' if int(price)==v else 'check price';
 if at in ['03:59','03:60','03:61','03:63','09:215']:flag='reject · different class'
 if at in ['13:164','13:176']:flag='bare cost matches biofit base62; compare fittings separately'
 if at in ['01:63','01:64','01:65']:
  k={'01:63':'nhavoc','01:64':'falchion','01:65':'viper'}[at];v=p[k];flag='match' if int(price)==v else 'recheck'
 keys={'03:71':'smbarge','03:77':'smstrike','04:40':'gkbarge','04:56':'gknova','04:57':'gkgladius','04:58':'gkhunter','05:232':'rtcutter','05:52':'rtconveyor','05:53':'rtcarrack','05:55':'rtmonitor','05:56':'rtsloop','05:57':'rtcaravel','05:63':'rtbrig','06:55':'wplat','06:57':'otorp','06:73':'dmon','06:86':'transport','06:93':'blackstone','07:117':'pk102','10:117':'pylon','10:118':'seeds','10:119':'seed','11:160':'levi96','11:161':'rok87','12:45':'trader62','13:177':'vdrone','13:178':'edrone'}
 if at in keys:
  k=keys[at];v=p.get(k);flag='alias cost agrees' if price==str(v) else 'verify fitted price and identity'
 if flag=='verify identity':
  flag='configuration variants · review individual fits' if at in ('08:105','08:106','08:98','08:99','13:170') else 'no confirmed standalone mapping'
 if at=='05:63':flag='60 chassis + 15 shield + 25 prow + 15 battery = 115 fitted'
 if at=='06:86' and v==0:flag='free transport · match'
 n[flag]+=1;o.append(f'{at} | {name} | {k} | {price} | {v} | {flag}')
print(n);open('audit/xr212.md','w').write('\n'.join(o));print('\n'.join(l for l in o if 'check price' in l)[:670])
