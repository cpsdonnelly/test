import random,os,time,tempfile,json,io,contextlib,re,sys
os.environ['BFG_SEARCH_STATS']='1'
from src.headless_game import HeadlessGame
from src.game_state import GameState
from src.turn_controller import TurnController
from src.dice import DiceRoller,DiceSource,set_source
from src.ship_catalog import find_ship_class
from src.models import Ship
from src import lookahead_ai as la

def run(seed,tier,seat):
 random.seed(seed);set_source(DiceSource(seed));gs=GameState(game_name='probe',game_seed=seed);gs.table_width,gs.table_height=120.,90.;gs.dice_mode='auto';gs.turn_limit=8;gs.ai_difficulty_p1=tier if seat==1 else 'normal';gs.ai_difficulty=tier if seat==2 else 'normal'
 for p,x in [(1,40.),(2,80.)]:
  for i,name in enumerate(['Lunar Class Cruiser','Dauntless Class Light Cruiser']):
   c=find_ship_class(name);assert c.points_cost==(180 if i==0 else 110),c.points_cost;d=c.to_ship_dict('P'+str(p)+'_'+str(i),p,ship_id='P'+str(p)+'_'+str(i));d.update(x=x,y=30.+25*i+(seed%9-4)*(1 if p==1 else -1),heading=0. if p==1 else 180.,leadership=8);gs.add_ship(Ship.from_dict(d))
 start=time.monotonic();out=io.StringIO()
 with tempfile.TemporaryDirectory() as tmp,contextlib.redirect_stdout(out):
  game=HeadlessGame(TurnController(gs,DiceRoller(mode='auto'),save_dir=tmp));res=game.play(timeout=120)
 print(json.dumps(dict(seed=seed,tier=tier,seat=seat,result=res,elapsed=time.monotonic()-start,search=[l for l in out.getvalue().splitlines() if '[search]' in l])),flush=True)
if __name__=='__main__':
 for seed in range(13501,13509):
  for tier in ['very_easy','easy','normal','hard','expert','master']:
   for seat in [1,2]:run(seed,tier,seat)
