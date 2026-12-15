import {galleries} from "./heraldry.js";
export const detailRange=[.25,1];
// An Imperial Navy Mars-class battlecruiser: longer and heavier than a Lunar, a nova cannon's great barrel run out of
// a crenellated prow, launch-bay hangars slung down both flanks with their mouths lit, a dorsal lance turret on the
// spine, a cathedral bridge aft and four plasma drives. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const STEEL = [.4, .025, 250], DARK = [.22, .02, 255], GOLD = [.72, .12, 82], BONE = [.8, .03, 85], IRON = [.3, .015, 240];
export function mesh(m,lod) {
  build(m, (g) => {
    // the main hull, a long armoured nave
    g.color(...STEEL); g.roughness(.55); g.metalness(.6);
    g.box([-.24, -.24, -.3], [.24, .1, .4], .03);
    g.box([-.26, .06, -.28], [.26, .13, .4], .015);
    // the prow: a gilt armoured wedge, crenellated, the nova cannon's housing in it
    g.color(...GOLD); g.metalness(.85); g.roughness(.32);
    g.hull([[-.24, -.24, -.3], [.24, -.24, -.3], [-.24, .1, -.3], [.24, .1, -.3], [-.12, -.2, -.4], [.12, -.2, -.4], [-.1, .06, -.4], [.1, .06, -.4]]);
    for (let i = 0; i < 4; i++) { const x = -.18 + i * .12; g.box([x - .03, .1, -.31], [x + .03, .17, -.26], .01); }
    // the nova cannon: a long barrel with reinforcing rings, its muzzle glowing
    g.color(...IRON); g.metalness(.8); g.roughness(.4);
    g.cylinder([0, -.07, -.38], [0, -.07, -.49], .07, .055, 18);
    g.color(...GOLD); for (const z of [-.41, -.45]) g.torus([0, -.07, z], [0, 0, 1], .066, .012, 16);
    g.save(); g.emissive(.8, .14, 210, 5); g.cylinder([0, -.07, -.49], [0, -.07, -.5], .045, .04, 16); g.restore();
    // launch-bay hangars down both flanks: a long blister each side, a row of lit bay mouths
    for (const s of [-1, 1]) {
      const a = s > 0 ? .24 : -.4, b = s > 0 ? .4 : -.24;
      g.color(...DARK); g.metalness(.55); g.roughness(.6);
      g.box([a, -.2, -.16], [b, .02, .26], .02);
      g.color(...STEEL); g.box([s > 0 ? .3 : -.42, -.21, -.2], [s > 0 ? .42 : -.3, -.17, .3], .01); // the flight deck lip
      for (let i = 0; i < 4; i++) {
        const z = -.12 + i * .095;
        g.save(); g.emissive(.82, .16, 60, 3); g.box([s > 0 ? .4 : -.405, -.14, z], [s > 0 ? .405 : -.4, -.04, z + .06]); g.restore();
      }
      // a short gun deck forward of the hangars, the macrobatteries
      g.color(...DARK); g.box([s > 0 ? .24 : -.32, -.12, -.28], [s > 0 ? .32 : -.24, .04, -.18], .01);
      g.save(); g.emissive(.8, .17, 50, 2.5); g.box([s > 0 ? .32 : -.325, -.06, -.26], [s > 0 ? .325 : -.32, -.03, -.2]); g.restore();
    }
    // the dorsal spine and its lance turret
    g.color(...STEEL); g.metalness(.6); g.roughness(.55);
    g.box([-.08, .12, -.22], [.08, .24, .26], .02);
    for (let i = 0; i < 4; i++) { const z = -.16 + i * .1; g.hull([[-.18, .12, z], [-.18, .12, z + .03], [-.06, .22, z], [-.06, .22, z + .03]]); g.hull([[.18, .12, z], [.18, .12, z + .03], [.06, .22, z], [.06, .22, z + .03]]); }
    g.color(...DARK); g.cylinder([0, .24, -.1], [0, .3, -.1], .08, .07, 16);
    g.color(...IRON); for (const x of [-.03, .03]) g.cylinder([x, .28, -.12], [x, .28, -.26], .014, .011, 8);
    g.save(); g.emissive(.85, .16, 95, 4); for (const x of [-.03, .03]) g.sphere([x, .28, -.265], .012, 8); g.restore();
    // the bridge: tiers rising aft, a lit window band, a gilt spire
    g.color(...DARK); g.box([-.16, .12, .2], [.16, .34, .38], .02);
    g.color(...STEEL); g.box([-.11, .34, .23], [.11, .44, .35], .015);
    g.color(...DARK); g.box([-.06, .44, .26], [.06, .5, .33], .01);
    g.color(...GOLD); g.cylinder([0, .5, .295], [0, .58, .295], .035, .004, 8);
    g.save(); g.emissive(.85, .15, 70, 3); g.box([-.12, .27, .195], [.12, .3, .205]); g.box([-.08, .4, .225], [.08, .42, .232]); g.restore();
    // the drive block and four engines
    g.color(...DARK); g.box([-.28, -.23, .38], [.28, .1, .46], .02);
    for (const x of [-.2, -.067, .067, .2]) {
      g.color(...STEEL); g.cylinder([x, -.07, .44], [x, -.07, .48], .065, .075, 14);
      g.save(); g.emissive(.78, .19, 50, 6); g.cylinder([x, -.07, .48], [x, -.07, .5], .055, .045, 14); g.restore();
    }
    g.color(...BONE); g.box([-.03, -.25, -.3], [.03, -.2, .36]);
    galleries(g,0,0,lod);
  });
}
