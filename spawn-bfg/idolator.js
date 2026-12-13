import {galleries} from "./heraldry.js";
export const detailRange=[.25,1];
// A Chaos Idolator-class raider: a swept purple blade with a single lance spike for a prow, swept fins,
// a hunched bridge and two drives burning magenta. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const PURPLE = [.36, .15, 330], DEEP = [.2, .09, 320], BRASS = [.62, .1, 75], BONE = [.84, .04, 85];
export function mesh(m,lod) {
  build(m, (g) => {
    g.color(...PURPLE); g.roughness(.45); g.metalness(.5);
    g.hull([[-.2, -.18, -.24], [.2, -.18, -.24], [-.16, .08, -.24], [.16, .08, -.24], [-.24, -.18, .38], [.24, -.18, .38], [-.2, .14, .38], [.2, .14, .38], [0, .18, .1]]);
    // the lance spike
    g.color(...DEEP); g.hull([[-.12, -.16, -.24], [.12, -.16, -.24], [-.1, .06, -.24], [.1, .06, -.24], [0, -.06, -.46]]);
    g.color(...BRASS); g.metalness(.85); g.cylinder([0, -.05, -.42], [0, -.05, -.5], .03, 0, 8);
    g.save(); g.emissive(.9, .16, 100, 3); g.sphere([0, -.05, -.44], .025, 8); g.restore();
    // swept fins, bone tips
    g.color(...DEEP); g.metalness(.5);
    for (const s of [-1, 1]) { g.hull([[s * .2, -.1, -.05], [s * .2, -.1, .25], [s * .2, .04, .1], [s * .4, -.08, .3]]); g.color(...BONE); g.cylinder([s * .38, -.08, .28], [s * .48, -.06, .36], .02, 0, 6); g.color(...DEEP); }
    // broadside ports
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { g.save(); g.emissive(.7, .2, 345, 2.5); g.box([s > 0 ? .2 : -.215, -.08, -.12 + i * .1], [s > 0 ? .215 : -.2, -.04, -.08 + i * .1]); g.restore(); }
    // hunched bridge with one spike
    g.color(...DEEP); g.hull([[-.12, .1, .14], [.12, .1, .14], [-.1, .1, .34], [.1, .1, .34], [-.04, .32, .24], [.06, .34, .28]]);
    g.color(...BONE); g.roughness(.7); g.metalness(0); g.cylinder([.02, .3, .26], [.02, .44, .32], .025, 0, 6);
    g.roughness(.45); g.metalness(.5);
    for (const x of [-.11, .11]) { g.color(...DEEP); g.cylinder([x, -.05, .36], [x, -.05, .46], .08, .09, 12); g.save(); g.emissive(.66, .25, 345, 6); g.cylinder([x, -.05, .46], [x, -.05, .5], .075, .05, 12); g.restore(); }
    galleries(g,1,1,lod);
  });
}
