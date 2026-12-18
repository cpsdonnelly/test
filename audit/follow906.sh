set -eu
node audit/families905.mjs /tmp/ships548.json >audit/families905.md
node audit/ships_vs_xr.mjs /tmp/ships548.json > /tmp/ships906.txt
for f in practice819 fit253 bio467 crew184 crew265;do node audit/$f.mjs >/tmp/$f-906.log;echo PASS $f;done
python3 audit/frozen901.py
python3 audit/outstanding899.py
