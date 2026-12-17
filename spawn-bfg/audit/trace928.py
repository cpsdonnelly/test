import json,statistics as st
from pathlib import Path
out=['# 928 · objective loss review','One seat orientation per matched pair. Old frozen 808 docks and later Tears, not combined.']
for n,folder in [('docks','fleet-batch-x48KqD'),('fan90125','rematch891-L4Lr')]:
 f=Path('/tmp')/folder/('bal-'+n+'-heur-heur.log');rows=[json.loads(l[5:]) for l in f.read_text().splitlines() if l.startswith('GAME ')];assert len(rows)==24
 a=[x for x in rows if not x['side']];assert len(a)==12
 out.append(f"{n}: {sum('SEAT0' in x['result'] for x in a)}/12 attacker wins. Median turns {st.median(x['turns'] for x in a)}, attacker entirely dead {sum(x['dead'][0]==x['ships'][0] for x in a)}/12, zero enemy deaths {sum(x['dead'][1]==0 for x in a)}/12. Enemy deaths range {min(x['dead'][1] for x in a)}–{max(x['dead'][1] for x in a)}. Docks death counts include structures; not a victory metric.")
out.append('Docks needs all seven objectives AND a quarter of reserve points, never all enemy ships. Tears requires four grand cruiser kills, no printed points balancing. Keep both victories as written.');print(out);Path('audit/trace928.md').write_text('\n\n'.join(out)+'\n')
