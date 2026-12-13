// An Adeptus Astartes escort (Gladius frigate, Hunter destroyer, Nova frigate): a blue ceramite dagger, a gilt prow
// blade, a single turret and a tall bridge fin, one hot white drive. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const BLUE = [.32, .09, 262], DARK = [.18, .03, 260], GOLD = [.74, .12, 84];
export function mesh(m) {
  build(m, (g) => {
    g.color(...BLUE); g.roughness(.45); g.metalness(.5);
    g.hull([[-.2, -.2, -.18], [.2, -.2, -.18], [-.18, .12, -.18], [.18, .12, -.18], [-.25, -.2, .38], [.25, -.2, .38], [-.23, .14, .38], [.23, .14, .38]]);
    g.color(...GOLD); g.metalness(.85); g.roughness(.3);
    g.hull([[-.2, -.2, -.18], [.2, -.2, -.18], [-.18, .12, -.18], [.18, .12, -.18], [0, -.15, -.5], [0, .05, -.47]]);
    g.color(...DARK); g.metalness(.5); g.roughness(.5);
    g.cylinder([0, .12, -.04], [0, .2, -.04], .09, .08, 14); g.color(...BLUE); g.box([-.015, .14, -.27], [.015, .17, -.04], .005);
    for (const s of [-1, 1]) { g.color(...DARK); g.box([s > 0 ? .2 : -.27, -.12, .0], [s > 0 ? .27 : -.2, .02, .2], .012); g.save(); g.emissive(.8, .17, 55, 2.2); g.box([s > 0 ? .27 : -.274, -.06, .06], [s > 0 ? .274 : -.27, -.03, .14]); g.restore(); }
    g.color(...BLUE); g.hull([[-.05, .12, .06], [.05, .12, .06], [-.05, .12, .34], [.05, .12, .34], [-.03, .42, .26], [.03, .42, .26], [-.03, .42, .32], [.03, .42, .32]]);
    g.save(); g.emissive(.85, .12, 210, 3); g.box([-.052, .28, .2], [.052, .31, .28]); g.restore();
    g.color(...DARK); g.box([-.23, -.2, .36], [.23, .12, .44], .02);
    g.color(...BLUE); g.cylinder([0, -.04, .42], [0, -.04, .47], .13, .14, 16);
    g.save(); g.emissive(.85, .12, 220, 6); g.cylinder([0, -.04, .47], [0, -.04, .5], .11, .08, 16); g.restore();
  });
}
