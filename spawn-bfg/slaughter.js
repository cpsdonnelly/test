import {galleries} from "./heraldry.js";
export const detailRange=[.25,1];
// A Chaos Slaughter-class cruiser: lean and fast, a knife of a hull with three drives, a forked prow battery, lances in
// blade-sponsons along its flanks and a hunched bridge. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const PURPLE = [.35, .15, 340], DEEP = [.2, .09, 330], BRASS = [.62, .1, 75], BONE = [.84, .04, 85];
export function mesh(m,lod) {
  build(m, (g) => {
    g.color(...PURPLE); g.roughness(.42); g.metalness(.5);
    g.hull([[-.22, -.2, -.2], [.22, -.2, -.2], [-.18, .08, -.2], [.18, .08, -.2], [-.27, -.2, .36], [.27, -.2, .36], [-.22, .12, .36], [.22, .12, .36], [0, .16, .1]]);
    // the forked prow: two blades with gun mouths between
    for (const s of [-1, 1]) { g.color(...DEEP); g.hull([[s * .02, -.18, -.2], [s * .2, -.18, -.2], [s * .03, .04, -.2], [s * .17, .04, -.2], [s * .07, -.1, -.52]]); }
    for (let i = 0; i < 3; i++) { g.save(); g.emissive(.72, .2, 345, 3); g.box([-.02, -.15 + i * .055, -.24], [.02, -.12 + i * .055, -.205]); g.restore(); }
    // blade-sponsons along the flanks: batteries and a lance at each tip
    for (const s of [-1, 1]) {
      g.color(...DEEP); g.hull([[s * .22, -.16, -.12], [s * .22, -.16, .26], [s * .22, .04, -.08], [s * .22, .04, .22], [s * .36, -.08, .3], [s * .34, -.06, -.16]]);
      for (let i = 0; i < 4; i++) { g.save(); g.emissive(.7, .2, 345, 2.5); g.box([s > 0 ? .33 : -.345, -.08, -.08 + i * .08], [s > 0 ? .345 : -.33, -.04, -.05 + i * .08]); g.restore(); }
      g.color(...BRASS); g.metalness(.85); g.cylinder([s * .34, -.06, -.16], [s * .34, -.06, -.26], .02, 0, 8);
      g.save(); g.emissive(.9, .16, 100, 3); g.sphere([s * .34, -.06, -.2], .015, 8); g.restore(); g.metalness(.5);
    }
    g.color(...BONE); g.roughness(.7); g.metalness(0);
    for (let i = 0; i < 4; i++) { const z = -.12 + i * .08; g.cylinder([0, .12, z], [0, .27 - Math.abs(i - 1.5) * .03, z + .08], .024, 0, 6); }
    g.roughness(.42); g.metalness(.5);
    g.color(...DEEP); g.hull([[-.13, .1, .18], [.13, .1, .18], [-.11, .1, .36], [.11, .1, .36], [-.05, .32, .3], [.05, .32, .3]]);
    g.save(); g.emissive(.9, .16, 100, 4); g.box([-.08, .2, .175], [.08, .22, .185]); g.restore();
    for (const x of [-.14, 0, .14]) {
      g.color(...DEEP); g.cylinder([x, -.06, .34], [x, -.06, .46], .07, .085, 12);
      g.save(); g.emissive(.66, .25, 345, 6); g.cylinder([x, -.06, .46], [x, -.06, .49], .068, .05, 12); g.restore();
    }
    galleries(g,1,0,lod);
  });
}
