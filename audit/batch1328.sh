f=0
node audit/mob1331.mjs || f=1
node audit/flag1330.mjs || f=1
node audit/groups1329.mjs || f=1
node audit/yard1328.mjs || f=1
bash audit/batch1327.sh || f=1
exit $f
