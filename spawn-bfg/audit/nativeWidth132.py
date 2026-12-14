from nativeProbe132 import *
# identical depth rules, work ceilings, opponents and opening keys; change only Hard
class Root:
 def __get__(self,obj,cls):return width if obj and obj.difficulty=='hard' else 12
la.LookaheadAI.ROOT_MOVES=Root()
for seed in range(13201,13209):
 for width,beam in [(6,(4,3)),(12,(2,1)),(6,(2,1))]:
  la.BEAM_FOR['hard']=beam
  for seat in [1,2]:
   with contextlib.redirect_stdout(io.StringIO()) as row:run(seed,'hard',seat)
   r=json.loads(row.getvalue());r.update(width=width,beam=beam);print(json.dumps(r),flush=True)
