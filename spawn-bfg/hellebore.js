// An Eldar escort (Hellebore, Aconite, Nightshade, Hemlock): a bone-white dart with jade fins, a short curved solar sail
// leaning aft, jewel ports and a violet drive. Its box: -z its prow; the hull rides low, the sail high.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const BONE = [.9, .03, 85], JADE = [.55, .12, 175], DEEP = [.32, .08, 200], SAIL = [.7, .1, 330];
export function mesh(m) {
  build(m, (g) => {
    g.smooth(.9);
    g.color(...BONE); g.roughness(.35); g.metalness(.1);
    g.hull([[0, -.38, -.5], [-.12, -.42, -.05], [.12, -.42, -.05], [-.08, -.28, 0], [.08, -.28, 0], [-.1, -.42, .4], [.1, -.42, .4], [-.06, -.32, .42], [.06, -.32, .42], [0, -.47, .1]]);
    g.color(...JADE); g.metalness(.35); g.roughness(.3);
    for (const s of [-1, 1]) {
      g.tube([[s * .07, -.4, -.12], [s * .25, -.42, .1], [s * .4, -.42, .36], [s * .46, -.41, .48]], [[.05, .008], [.035, .007], [.018, .006], [.006, .005]], 10);
      g.save(); g.emissive(.8, .2, 180, 3); g.sphere([s * .46, -.41, .48], .02, 10); g.restore();
    }
    g.save(); g.emissive(.75, .22, 175, 4); g.sphere([0, -.27, -.15], .02, 10); g.sphere([0, -.27, .05], .02, 10); g.restore();
    g.color(...DEEP); g.cylinder([0, -.3, .1], [0, .4, .18], .018, .012, 10);
    g.color(...SAIL); g.roughness(.5); g.metalness(.15);
    g.save(); g.rotate(0, Math.PI / 2, 0);
    g.extrude([[-.08, -.28], [-.18, 0], [-.2, .25], [-.1, .44], [.06, .3], [.22, .05], [.34, -.2], [.12, -.28]], .012, .004);
    g.restore();
    g.color(...DEEP); g.cylinder([0, -.37, .38], [0, -.37, .46], .06, .055, 16);
    g.save(); g.emissive(.8, .2, 300, 6); g.cylinder([0, -.37, .46], [0, -.37, .5], .05, .025, 16); g.restore();
  });
}
