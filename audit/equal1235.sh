set -eu
unset SNAP VARIED
out=$(mktemp -d);echo $out
export MATCHES='gothic,incursion incursion,gothic gothic,gothic incursion,incursion' WORKERS=4 GAMEDUMP=1 LIMDEBUG=1 SCENS=fleet
for m in heur sharp;do timeout 180 node sharpbench.mjs compare $m heur 5 equal1235 >$out/$m 2>&1 || { tail -c500 $out/$m;exit 1; };done
python3 - "$out" <<'PY'
import pathlib,sys,json,re
p=pathlib.Path(sys.argv[1]);data={};report=['Epoch 189 · 20 Fleet starts · both seats · Navy and Chaos only · no snapshots or adoption.']
for m in ['heur','sharp']:
 lines=(p/m).read_text().splitlines();rows=[json.loads(x[5:]) for x in lines if x.startswith('GAME ')];print(lines[-1]);print(set(l for l in lines if l.startswith('LIM ')))
 data[m]={(v['key'],v['side']):v['vp'] for v in rows};assert len(data[m])==40;report.append(lines[-1])
 lim=[re.findall(r'\d+/(\d+)',x) for x in lines if x.startswith('LIM fleet')];assert len(lim)>=40 and all(len(v)==2 and v[0]==v[1] for v in lim);report.append(str(sorted(set(tuple(x) for x in lim))))
assert data['heur'].keys()==data['sharp'].keys();assert all(data['heur'][k,0]==data['heur'][k,1] for k,j in data['heur']);report.extend(str(k)+' Normal '+str(v)+' Sharp '+str(data['sharp'][k]) for k,v in sorted(data['heur'].items()));pathlib.Path('audit/equal1235.md').write_text('\n\n'.join(report)+'\n')
PY
