#!/usr/bin/env bash
# Does the learned evaluation play better than the hand-written one? Same tuned AI, fleets, dice and thinking time on
# both sides; only the judge at the end of the search differs. Every finished pair is saved: run it again to carry on.
#   tools/net-match.sh net.json OUTDIR            all four tests, in this order:
#     seen    400 pairs against the hand-written judge, rulebook battles. THIS ONE DECIDES: the network starts self-play
#             only if its whole 95% range is above 50% here, and it isn't clearly below 50% in `sheets`.
#     sheets  200 pairs against the hand-written judge, every released mission, because self-play uses them all
#     hard    100 pairs against the Hard AI players face, which doesn't search
#     normal  100 pairs against Normal
#   ONLY=seen tools/net-match.sh ...                one test alone, so that several can share the work
#   PAIRS=8 SHEETS=4 AIS=4 tools/net-match.sh net.json OUTDIR   a quick look (says nothing about strength)
# To outlive a closed session:  setsid nohup tools/net-match.sh net.json OUTDIR > OUTDIR.log 2>&1 &
set -u
net=${1:?network file}; out=${2:?output folder}; cd "$(dirname "$0")/.." || exit 2
mkdir -p "$out"
export LEAF=$net SEARCH=${SEARCH:-6,2} HAND=${HAND:-7,2} VARIED=1 MATCHES=random:40 LIMITS="750 1000" SKIP_CRASHED=1 NO_CHECKS=1 WORKERS=${WORKERS:-3}
rulebook="fleet engage raid blockade chance ambush strike docks breaker domination rescue assault convoy hidden gauntlet rear mach"
play() { # name pairs missions: the machine may stop a long job, so try again from the last saved pair
  case " ${ONLY:-$1} " in *" $1 "*) ;; *) return 0;; esac
  for try in 1 2 3 4 5; do SCENS=$3 node sharpbench.mjs match "$2" "netmatch-$1" "$out/$1.ndjson" && return; sleep 5; done; return 1; }
play seen "${PAIRS:-400}" "$rulebook" || exit 1
play sheets "${SHEETS:-200}" all || exit 1
VERSUS=hard play hard "${AIS:-100}" "$rulebook" || exit 1
VERSUS=normal play normal "${AIS:-100}" "$rulebook" || exit 1
echo FINISHED
