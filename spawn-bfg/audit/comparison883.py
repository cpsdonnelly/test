from pathlib import Path
from collections import defaultdict
import json, statistics, math
print('# Frozen final comparisons · not balance or promotion reports\n\nRows are games; intervals cluster by paired fixture. Identical fixtures in different snapshots are not independent samples. One series per build.\n')
for key in ['amLaa3','x48KqD']:
 for file in sorted(Path('/tmp/fleet-batch-'+key).glob('final-all-*.log')):
  pairs=defaultdict(dict)
  for line in file.read_text().splitlines():
   if not line.startswith('GAME '):continue
   r=json.loads(line[5:]);k=r['key'];side=r['side'];assert side not in pairs[k];v=r['result'];assert v.startswith(('SEAT0 WINS','SEAT1 WINS','STALEMATE'));pairs[k][side]=.5 if v.startswith('STALE') else int(v.startswith(f'SEAT{side} WINS'))
  scores=[(x[0]+x[1])/2 for x in pairs.values()];assert len(scores)==80
  print(key,file.stem, '·', len(scores),'pairs · score %.2f%% ± %.2f pp (approx. 95%%)'%(100*statistics.mean(scores),196*statistics.stdev(scores)/math.sqrt(len(scores))),'\n')
print('815 pilot separate: 2,953 labelled positions retained. Do not mix with these 160-game comparisons. Initiative evaluation 75/160 positions, not wins. No promotion or retraining authorized.')
