/* Every upgrade, refit, Mark and officer a ship can carry, one input slot each. Append new ones at the end and never
   reorder: a trained network knows each by its place. audit/goalFacts.mjs fails when the game has one that is missing here. */
export const UPGRADES = `
  tractor93 nav jets silent anchor jink caps jam field refract restore rail track pilots ace analyst energy aegis
  motor screen arsenal vault tiger6 tiger1 tbay arrest aux secr manv logic sensor dmgc reinf shield turret autol sfc
  turbo pierce matrix xlance gunn eng trim host disc elite storm270 warp283 warpGC283 warpBB283 term268 csm265
  searle356 raven349 raven341 raven340 cap409 capRoll409 vet352 strategist strategistRetry cad393 cadRoll393
  vetRoll352 pir516_1 pir516_2 pir516_3 bond336 knight367 council437 seer364 interceptor400 purifier400 brother333
  magos475 ord333 champ263 champR263 undiv khorne nurgle slaanesh tzeentch krFeed464 krClaw464 krBio464 krDuct464
  edFeed464 edBio464 edDuct464 vdFeed464 shell498 flak498 reach498 krootHP6 krootHP7 krootHP8 krootHP9 krootHP11
  krootHP12 krootHP13 krootHP14 krootHP15 krootHP16 pth492 fra492 nek492 fish492 tb485 tb484 screen472 bare468 mind457
  pair457 alpha456 tube446 keel440 vamp436 board436 hunter430 fish413 bomb413 close396 fish280 link280 drive280
  tb40x280 tb60x280 mercuryReach257 mercuryTorp257 forgeNova250 vicTorp250 ab85 tb85 prow85 spire85 array83 lance83
  plasma83 dorsal83 krush78 ram78 fast78 rush78 boost78 flak78 grab78 beam78 gorTB73 orkTB73 terrorTB73 zzP70 zzS70
  dal62 arm62 ion62 grav62 defl62 reach62 sharks62 ret45 tigerHero cwL cwB borKan heroRails coven7 witch5 incubi5
  dracon5 carrier5 mine5 spore5 guard5 guardT5 claws5 vents4 tesla67 nightField bloodNano khopesh cartouche warShell
  secondShield wingDeck kff kffBig novaSwap dauntFish longT longD aimKit moreAA fang spine acid acidS glands discharge
  rtfish rtguns rtbay veilHull mineSwap helMine phage46 duct57 claw57 cduct57 cclaw57 feed57 feedC57 throat57 ctube57
  nod57 acid2x plasma2x gland2x acid3x plasma3x gland3x ad467 pd467 at467 pt467 dt467 gp467 ga467 gg467 vanes62 sacs62
  scream62 vents62 link62 tenacity62 cysts62 shell62 mucous62 heal62 drive62 moon73 skull73 axe73 goff73 sun73 snake73
  free509 karrier72 cryp70 crypRoll70 attach411Hereticus0 attach411Hereticus1 attach411Xenos0 attach411Xenos1
  attach411Malleus0 attach411Malleus1 pool4111 pool4112 cutters421 watch415 terminators415 purity415 pal415 sisters415
  ghost53 aspect53 kt kp km kboss kg kd ks trial
`.trim().split(/\s+/)
export const UPGRADE_SLOTS = 320   // room to grow; the last slot takes anything unlisted
