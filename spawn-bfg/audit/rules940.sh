set -u
d=$(mktemp -d /tmp/behaviour940-XXXX);echo "$d"
for t in aegis355 alien240 alien346 allied343 appeal131 appeals289 arcs195 arcs598 ark473 arrive426 attach412 bakka259 bane269 benefits129 blasts207 bless384 block279 board321 boarding162 boarding422 boarding795 bond336 brace590 bridge178 brood173 brood239 brother358 brothers200 cadia393 cadia536 cadia540 cap409 caps370 captain511 caravan497 cargo510 caste362 causal580 chain114 chain177 champ263 champion201 chance235 chance255 chaos220 chaos461 charter526 cheap501 fit158 fit253 fit413 refit281 ork123 ork325 ork328 variant257;do timeout 45 node audit/$t.mjs >"$d/$t" 2>&1 && echo PASS $t || { echo FAIL $t;tail -12 "$d/$t"|cut -c1-130; };done
SAMPLE=50 EPOCH=27 node audit/pilots558.mjs /tmp/pilot579/*gz
