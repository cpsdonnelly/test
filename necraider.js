// A Necron raider (Jackal, Dirge): a black-green arrowhead with a small crescent at its tail and green glowing seams.
// Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const HULL = [.36, .05, 160], DARK = [.2, .03, 165], GLOW = [.86, .22, 145];
export function mesh(m) {
  build(m, (g) => {
    g.color(...HULL); g.metalness(.6); g.roughness(.4);
    g.hull([[-.16, -.1, .3], [.16, -.1, .3], [-.1, .12, .28], [.1, .12, .28], [-.05, -.06, -.2], [.05, -.06, -.2], [0, .06, -.2], [0, -.02, -.5]]);
    const p = []; for (let i = 0; i <= 16; i++) { const a = -1.7 + 3.4 * i / 16, k = a / 1.7; p.push([.42 * Math.sin(a), -.02, .42 - .3 * k * k]); }
    g.tube(p, [[.08, 0], [0, .06], [-.08, 0], [0, -.06]], 6);
    g.color(...DARK); g.hull([[-.06, .1, .26], [.06, .1, .26], [0, .3, .2], [-.03, .1, .02], [.03, .1, .02]]);
    g.save(); g.emissive(...GLOW, 4);
    g.box([-.015, .08, -.3], [.015, .1, .22]);
    for (const s of [-1, 1]) { g.box([s * .1 - .012, -.02, -.05], [s * .1 + .012, .04, .2]); g.sphere([s * .42 * Math.sin(1.7), -.02, .12], .045, 10); }
    g.sphere([0, .02, .36], .06, 12);
    g.restore();
  });
}
