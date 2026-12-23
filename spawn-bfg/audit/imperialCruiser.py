from pathlib import Path
import os
kind=os.environ['CR']
base=kind.replace('Nova244','')
# Use the identical stepped deck and bridge without either dorsal mount.
s=Path('audit/imperialBC.py').read_text().split("if kind=='mars':")[0]
s=s.replace('exec(src[:start]', '''src=src[:src.index('for y,lift in')] + src[src.index('# extra deck'):]
exec(src[:start]''').replace("'arm396Nova244','mars'] else", "'arm396Nova244','mars','dominator','tyrantNova244'] else").replace("'dominion','mars'","'dominion','mars','dictator'").replace("kind=='overlord'", "kind in ['dominator','tyrant','tyrantNova244']").replace("'arm396Nova244','mars'] and", "'arm396Nova244','mars','dictator'] and")
os.environ['BC']={'lunar':'arm396','lunarNova244':'arm396Nova244'}.get(kind,kind)
s=s.replace("'/workspace/'+kind", "'/tmp/cr'+os.environ['CR']")
exec(s)
