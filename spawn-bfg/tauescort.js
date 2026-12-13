// A Tau escort (Castellan): a small rounded ochre teardrop with a white dorsal fairing, a chin railgun and a blue
// drive. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const OCHRE = [.48, .09, 68], WHITE = [.76, .02, 85], DARK = [.3, .02, 250], BLUE = [.75, .16, 230];
export function mesh(m) {
  build(m, (g) => {
    g.smooth(1); g.color(...OCHRE); g.roughness(.4); g.metalness(.25);
    g.save(); g.scale(1.7, .9, 1); g.rotate(Math.PI / 2, 0, 0); g.lathe([[0, -.5], [.1, -.42], [.18, -.25], [.22, 0], [.2, .25], [.14, .4], [0, .44]], 24); g.restore();
    g.color(...WHITE); g.save(); g.translate(0, .1, 0); g.scale(1.2, .7, 1); g.rotate(Math.PI / 2, 0, 0); g.lathe([[0, -.3], [.1, -.2], [.14, 0], [.1, .2], [0, .28]], 20); g.restore();
    for (const s of [-1, 1]) { g.color(...WHITE); g.capsule([s * .36, -.02, -.1], [s * .36, -.02, .25], .08, 14); g.save(); g.emissive(...BLUE, 9); g.cylinder([s * .36, -.02, .3], [s * .36, -.02, .34], .06, .04, 12); g.restore(); }
    g.color(...DARK); g.cylinder([0, -.1, -.5], [0, -.1, -.2], .025, .03, 10);
    g.save(); g.emissive(.85, .1, 60, 3); g.box([-.06, .19, -.1], [.06, .21, -.04], .006); g.restore();
    g.save(); g.emissive(...BLUE, 10); g.cylinder([0, 0, .42], [0, 0, .47], .14, .08, 18); g.restore();
  });
}
