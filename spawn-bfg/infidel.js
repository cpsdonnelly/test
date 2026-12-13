import {galleries} from "./heraldry.js";
export const detailRange=[.25,1];
// A Chaos Infidel-class raider: a blunt purple hull with a jaw of torpedo tubes for a prow, a row of bone spines,
// a squat bridge and twin drives. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const PURPLE = [.32, .13, 325], DEEP = [.19, .08, 318], BRASS = [.62, .1, 75], BONE = [.84, .04, 85];
export function mesh(m,lod) {
  build(m, (g) => {
    g.color(...PURPLE); g.roughness(.45); g.metalness(.5);
    g.hull([[-.24, -.2, -.3], [.24, -.2, -.3], [-.2, .1, -.3], [.2, .1, -.3], [-.24, -.2, .38], [.24, -.2, .38], [-.2, .12, .38], [.2, .12, .38]]);
    // the torpedo jaw: a brass-lipped mouth, two tubes glowing in it
    g.color(...BRASS); g.metalness(.85); g.roughness(.3);
    g.hull([[-.24, -.2, -.3], [.24, -.2, -.3], [-.2, .1, -.3], [.2, .1, -.3], [-.14, -.18, -.44], [.14, -.18, -.44], [-.12, .02, -.42], [.12, .02, -.42]]);
    g.color(...DEEP); for (const x of [-.06, .06]) { g.cylinder([x, -.08, -.3], [x, -.08, -.45], .04, .04, 10); g.save(); g.emissive(.7, .2, 345, 3); g.cylinder([x, -.08, -.45], [x, -.08, -.455], .028, .028, 10); g.restore(); }
    // bone spines along the back
    g.color(...BONE); g.roughness(.7); g.metalness(0);
    for (let i = 0; i < 4; i++) { const z = -.2 + i * .09; g.cylinder([0, .1, z], [0, .26 - i * .02, z + .07], .025, 0, 6); }
    // squat bridge
    g.roughness(.45); g.metalness(.5);
    g.color(...DEEP); g.box([-.13, .1, .14], [.13, .24, .34], .02);
    g.save(); g.emissive(.9, .16, 100, 3); g.box([-.09, .18, .135], [.09, .2, .145]); g.restore();
    for (const x of [-.12, .12]) { g.color(...DEEP); g.cylinder([x, -.06, .36], [x, -.06, .46], .085, .095, 12); g.save(); g.emissive(.66, .25, 345, 6); g.cylinder([x, -.06, .46], [x, -.06, .5], .08, .05, 12); g.restore(); }
    galleries(g,1,1,lod);
  });
}
