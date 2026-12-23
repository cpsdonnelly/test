#!/bin/bash
bad=0
node audit/rivalCrews.mjs || bad=1
node audit/warBooks.mjs || bad=1
bash audit/campaignSector.sh || bad=1
exit $bad
