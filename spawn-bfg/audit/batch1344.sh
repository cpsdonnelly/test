f=0
node audit/cold1344.mjs || f=1
bash audit/batch1343.sh || f=1
exit $f
