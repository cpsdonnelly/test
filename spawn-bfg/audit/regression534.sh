set -eu
for i in bane269 gauntlet521 deploy525 run524 review529 target528 planet520 edge523 check522 support504 worlds507 crowd530 pel515 yard519 pir516 pirate513 escort518 wolf509 captain511 cargo510 holds517 hired508 primary506 siege300 siege302 siege303 roles377 campaign296 repair469 charter526 parts531 verify532; do node audit/$i.mjs >/tmp/res534$i; echo $i; done
