// A Tyranid escort (Escort drone, Vanguard drone, Kraken): a small chitin-shelled swimmer, a hooked bone beak, two
// raking spines, a pink-glowing spore sac and a whip tail. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const FLESH = [.36, .12, 5], CHITIN = [.36, .1, 305], BONE = [.84, .05, 70];
export function mesh(m) {
  build(m, (g) => {
    g.smooth(1.2);
    g.color(...FLESH); g.roughness(.55);
    g.save(); g.translate(0, -.05, .02); g.scale(.55, .45, 1); g.sphere([0, 0, 0], .32, 18); g.restore();
    g.color(...CHITIN); g.roughness(.3); g.metalness(.15);
    for (let i = 0; i < 3; i++) { g.save(); g.translate(0, .07, -.15 + i * .15); g.rotate(-.3, 0, 0); g.scale(1.3, .55, .8); g.sphere([0, 0, 0], .17 - i * .02, 14); g.restore(); }
    g.color(...BONE); g.roughness(.35);
    g.tube([[0, -.02, -.28], [0, -.04, -.42], [0, -.08, -.5]], [[.05, .04], [.03, .025], [.005, .005]], 10);
    for (const s of [-1, 1]) g.tube([[s * .1, .05, -.05], [s * .3, .08, .05], [s * .42, .06, .2]], [[.025, .02], [.012, .01], [.003, .003]], 8);
    g.save(); g.emissive(.72, .26, 335, 4.5); g.sphere([0, .02, .2], .06, 12); g.restore();
    g.color(...CHITIN); g.tube([[0, -.04, .3], [.05, -.05, .42], [-.03, -.06, .5]], [[.035, .03], [.018, .015], [.004, .004]], 10);
  });
}
