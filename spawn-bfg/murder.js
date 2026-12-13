import {galleries} from "./heraldry.js";
export const detailRange=[.25,1];
// A Chaos Murder-class cruiser: a Tyrian purple hull grown jagged, twin prongs at the prow that hold its lances,
// bone spikes down the spine, a crooked bridge, drives that burn a sick magenta. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const PURPLE = [.34, .14, 330], DEEP = [.2, .09, 320], BRASS = [.62, .1, 75], BONE = [.84, .04, 85];
export function mesh(m,lod) {
  build(m, (g) => {
    g.color(...PURPLE); g.roughness(.45); g.metalness(.5);
    g.hull([[-.28, -.22, -.22], [.28, -.22, -.22], [-.24, .1, -.22], [.24, .1, -.22], [-.32, -.2, .36], [.32, -.2, .36], [-.26, .14, .36], [.26, .14, .36], [0, .2, .1]]);
    // twin prongs, each a lance housing ending in a brass tip
    for (const s of [-1, 1]) {
      g.color(...DEEP); g.hull([[s * .05, -.18, -.22], [s * .25, -.18, -.22], [s * .06, .06, -.22], [s * .23, .06, -.22], [s * .14, -.08, -.48]]);
      g.color(...BRASS); g.metalness(.85); g.cylinder([s * .14, -.07, -.4], [s * .14, -.07, -.5], .035, .0, 8);
      g.save(); g.emissive(.9, .16, 100, 3); g.sphere([s * .14, -.07, -.43], .025, 8); g.restore();
      g.metalness(.5);
    }
    // the spine: bone spikes raked aft
    g.color(...BONE); g.roughness(.7); g.metalness(0);
    for (let i = 0; i < 6; i++) { const z = -.16 + i * .08; g.cylinder([0, .1 + (i === 2 ? .07 : 0), z], [0, .32 - Math.abs(i - 2.5) * .03, z + .07], .03, 0, 6); }
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) g.cylinder([s * .27, 0, -.1 + i * .12], [s * .4, .06, -.06 + i * .12], .022, 0, 6);
    // broadside batteries, their mouths glowing
    g.roughness(.45); g.metalness(.5);
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) {
      const z = -.15 + i * .1; g.color(...DEEP); g.box([s > 0 ? .26 : -.36, -.15, z], [s > 0 ? .36 : -.26, .0, z + .07], .012);
      g.save(); g.emissive(.7, .2, 345, 2.5); g.box([s > 0 ? .36 : -.365, -.09, z + .02], [s > 0 ? .365 : -.36, -.05, z + .05]); g.restore();
    }
    // the crooked bridge
    g.color(...DEEP); g.hull([[-.15, .1, .16], [.15, .1, .16], [-.12, .1, .36], [.12, .1, .36], [-.06, .4, .26], [.08, .44, .3]]);
    g.color(...BRASS); g.metalness(.85); g.cylinder([.03, .4, .28], [.06, .5, .3], .025, 0, 6);
    g.save(); g.emissive(.9, .16, 100, 4); g.box([-.08, .28, .155], [.1, .3, .165]); g.restore();
    // drives
    g.metalness(.5);
    for (const x of [-.16, .16]) {
      g.color(...DEEP); g.cylinder([x, -.06, .34], [x, -.06, .47], .1, .12, 12);
      g.save(); g.emissive(.66, .25, 345, 6); g.cylinder([x, -.06, .47], [x, -.06, .5], .095, .07, 12); g.restore();
    }
    galleries(g,1,0,lod);
  });
}
