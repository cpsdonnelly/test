// An Ork escort: a scrap wedge with a yellow ram, one big gun and a smoking drive. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const RUST = [.36, .1, 32], IRON = [.3, .015, 60], YEL = [.72, .15, 90], DARK = [.17, .02, 40];
export function mesh(m) {
  build(m, (g) => {
    g.color(...RUST); g.roughness(.85); g.metalness(.4);
    g.hull([[-.22, -.2, -.15], [.2, -.18, -.16], [-.2, .12, -.15], [.21, .1, -.14], [-.26, -.2, .38], [.25, -.19, .38], [-.24, .14, .38], [.22, .12, .38]]);
    g.color(...YEL); g.metalness(.5); g.roughness(.6);
    g.hull([[-.22, -.2, -.15], [.2, -.18, -.16], [-.2, .12, -.15], [.21, .1, -.14], [0, -.12, -.5], [.03, .04, -.44]]);
    g.color(...IRON); for (const x of [-.12, 0, .12]) g.hull([[x - .03, -.18, -.2], [x + .03, -.18, -.2], [x, -.2, -.33]]);
    g.color(...DARK); g.cylinder([.05, .1, -.02], [.05, .17, -.02], .08, .07, 10); g.cylinder([.05, .14, -.05], [.05, .14, -.38], .035, .03, 10);
    g.color(...RUST); g.save(); g.translate(-.04, .12, .2); g.rotate(0, -.2, -.05); g.box([-.08, 0, -.07], [.08, .18, .1], .012); g.save(); g.emissive(.8, .2, 95, 3); g.box([-.07, .1, -.075], [.07, .13, -.07]); g.restore(); g.restore();
    g.color(...DARK); g.box([-.25, -.19, .36], [.24, .13, .44], .02);
    g.color(...IRON); g.cylinder([0, -.03, .42], [0, -.03, .47], .12, .13, 12);
    g.save(); g.emissive(.72, .21, 35, 6); g.cylinder([0, -.03, .47], [0, -.03, .5], .1, .07, 12); g.restore();
  });
}
