import {galleries} from "./heraldry.js";
export const detailRange=[.25,1];
// An Imperial Navy Dominator-class cruiser: a Lunar's cathedral hull with its gilt prow split around a nova cannon,
// broadsides packed with twelve macrobattery casemates a side, a squat bridge aft and three drives. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const STEEL = [.4, .022, 245], DARK = [.23, .02, 250], GOLD = [.7, .12, 80], BONE = [.8, .03, 85], IRON = [.3, .015, 240];
export function mesh(m,lod) {
  build(m, (g) => {
    g.color(...STEEL); g.roughness(.55); g.metalness(.6);
    g.box([-.26, -.25, -.28], [.26, .11, .38], .03);
    // the prow: two gilt cheeks with the nova cannon run out between them
    g.color(...GOLD); g.metalness(.85); g.roughness(.35);
    for (const s of [-1, 1]) g.hull([[s * .04, -.25, -.28], [s * .26, -.25, -.28], [s * .04, .11, -.28], [s * .26, .11, -.28], [s * .06, -.2, -.44], [s * .13, -.2, -.44], [s * .06, .04, -.42]]);
    g.box([-.28, .07, -.28], [.28, .13, .38], .015);
    g.color(...IRON); g.metalness(.8); g.roughness(.4);
    g.cylinder([0, -.07, -.26], [0, -.07, -.49], .06, .05, 18);
    g.color(...GOLD); for (const z of [-.33, -.4, -.46]) g.torus([0, -.07, z], [0, 0, 1], .058, .011, 16);
    g.save(); g.emissive(.8, .14, 210, 5); g.cylinder([0, -.07, -.49], [0, -.07, -.5], .04, .035, 16); g.restore();
    // the spine
    g.color(...STEEL); g.metalness(.6); g.roughness(.55);
    g.box([-.08, .11, -.22], [.08, .23, .28], .02);
    for (let i = 0; i < 4; i++) { const z = -.16 + i * .1; g.hull([[-.19, .11, z], [-.19, .11, z + .03], [-.06, .21, z], [-.06, .21, z + .03]]); g.hull([[.19, .11, z], [.19, .11, z + .03], [.06, .21, z], [.06, .21, z + .03]]); }
    // twelve gun casemates a side in two tiers, their ports lit
    for (let i = 0; i < 6; i++) for (const tier of [0, 1]) {
      const z = -.24 + i * .095, y0 = tier ? -.04 : -.2, y1 = tier ? .06 : -.08;
      for (const s of [-1, 1]) {
        g.color(...DARK); g.box([s > 0 ? .26 : -.35, y0, z], [s > 0 ? .35 : -.26, y1, z + .07], .01);
        g.save(); g.emissive(.8, .17, 50, 2.5); g.box([s > 0 ? .35 : -.355, y0 + .03, z + .02], [s > 0 ? .355 : -.35, y1 - .03, z + .05]); g.restore();
      }
    }
    // a squat bridge
    g.color(...DARK); g.box([-.15, .11, .16], [.15, .3, .36], .02);
    g.color(...STEEL); g.box([-.1, .3, .2], [.1, .37, .33], .015);
    g.color(...GOLD); g.cylinder([0, .37, .26], [0, .45, .26], .035, .004, 8);
    g.save(); g.emissive(.85, .15, 70, 3); g.box([-.11, .23, .155], [.11, .26, .165]); g.restore();
    // drives
    g.color(...DARK); g.box([-.28, -.24, .36], [.28, .09, .46], .02);
    for (const x of [-.17, 0, .17]) {
      g.color(...STEEL); g.cylinder([x, -.07, .44], [x, -.07, .48], .08, .09, 14);
      g.save(); g.emissive(.78, .19, 50, 6); g.cylinder([x, -.07, .48], [x, -.07, .5], .065, .055, 14); g.restore();
    }
    g.color(...BONE); g.box([-.03, -.25, -.22], [.03, -.2, .3]);
    galleries(g,0,0,lod);
  });
}
