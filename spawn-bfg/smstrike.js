// An Adeptus Astartes Strike Cruiser: a slab of midnight-blue ceramite, a bombardment cannon's black mouth in the prow,
// a launch-bay maw beneath, a chapel spire over the bridge and twin drives burning white-blue. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const BLUE = [.32, .09, 262], DARK = [.18, .03, 260], GOLD = [.74, .12, 84], BONE = [.84, .03, 85];
export function mesh(m) {
  build(m, (g) => {
    g.color(...BLUE); g.roughness(.45); g.metalness(.5);
    g.box([-.24, -.24, -.24], [.24, .14, .38], .035);
    // the armoured wedge prow, the bombardment cannon set in it
    g.hull([[-.24, -.24, -.24], [.24, -.24, -.24], [-.24, .14, -.24], [.24, .14, -.24], [-.07, -.2, -.5], [.07, -.2, -.5], [-.05, .06, -.48], [.05, .06, -.48]]);
    g.color(...DARK); g.cylinder([0, -.04, -.4], [0, -.04, -.53], .07, .075, 16);
    g.save(); g.emissive(.75, .18, 40, 3); g.cylinder([0, -.04, -.53], [0, -.04, -.535], .045, .045, 16); g.restore();
    // the launch-bay maw under the prow, lit within
    g.color(...DARK); g.box([-.13, -.25, -.3], [.13, -.15, -.12], .015);
    g.save(); g.emissive(.8, .1, 210, 2.5); g.box([-.1, -.235, -.305], [.1, -.17, -.3]); g.restore();
    // gilt chapter trim along the gunwales
    g.color(...GOLD); g.metalness(.85); g.roughness(.3);
    for (const s of [-1, 1]) g.box([s > 0 ? .21 : -.26, .1, -.24], [s > 0 ? .26 : -.21, .155, .38], .012);
    g.hull([[-.02, .14, -.47], [.02, .14, -.47], [-.03, .16, -.2], [.03, .16, -.2], [0, .2, -.22]]);
    // broadside batteries, four casemates a side
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
      const z = -.16 + i * .12;
      g.color(...DARK); g.metalness(.5); g.roughness(.5); g.box([s > 0 ? .24 : -.33, -.13, z], [s > 0 ? .33 : -.24, .02, z + .08], .012);
      g.save(); g.emissive(.8, .17, 55, 2.5); g.box([s > 0 ? .33 : -.335, -.07, z + .025], [s > 0 ? .335 : -.33, -.035, z + .055]); g.restore();
    }
    // the bridge keep and its chapel spire
    g.color(...BLUE); g.box([-.15, .14, .1], [.15, .32, .34], .025);
    g.color(...DARK); g.box([-.1, .32, .15], [.1, .4, .3], .015);
    g.color(...BONE); g.cylinder([0, .4, .22], [0, .58, .22], .035, .004, 8);
    g.save(); g.emissive(.85, .12, 210, 3); g.box([-.12, .26, .095], [.12, .29, .1]); g.restore();
    // twin drives
    g.color(...DARK); g.box([-.26, -.22, .36], [.26, .1, .45], .02);
    for (const x of [-.12, .12]) {
      g.color(...BLUE); g.cylinder([x, -.06, .43], [x, -.06, .48], .1, .11, 16);
      g.save(); g.emissive(.85, .12, 220, 6); g.cylinder([x, -.06, .48], [x, -.06, .5], .085, .07, 16); g.restore();
    }
  });
}
