// A Tyranid bio-cruiser (Scylla, Prowler, Carnivore, Guardian strains): a lean predator with a long ridged chitin
// shell, a pair of bone claws at the prow, a pink-glowing gullet and a curling tail. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const FLESH = [.36, .12, 5], CHITIN = [.34, .1, 305], BONE = [.84, .05, 70], GLAND = [.72, .25, 335];
export function mesh(m) {
  build(m, (g) => {
    g.smooth(1.2);
    g.color(...FLESH); g.roughness(.55);
    g.save(); g.rotate(-Math.PI / 2, 0, 0);
    g.lathe([[0, -.44], [.08, -.36], [.15, -.15], [.16, .05], [.12, .25], [.06, .4], [0, .46]], 18);
    g.restore();
    for (let i = 0; i < 5; i++) {
      const z = -.28 + i * .14, w = .17 - Math.abs(i - 2) * .025;
      g.color(...(i % 2 ? CHITIN : [.4, .1, 295])); g.roughness(.3); g.metalness(.15);
      g.save(); g.translate(0, .06, z); g.rotate(-.3, 0, 0); g.scale(1.25, .5, .75); g.sphere([0, 0, 0], w, 16); g.restore();
      g.color(...BONE); g.cylinder([0, .1, z], [0, .2, z + .1], .015, .002, 8);
      for (const s of [-1, 1]) if (i && i < 4) { g.save(); g.emissive(...GLAND, 3.5); g.sphere([s * w * .9, -.03, z + .03], .02, 10); g.restore(); }
    }
    // prow claws
    g.color(...BONE); g.roughness(.35);
    for (const s of [-1, 1]) g.tube([[s * .08, -.02, -.32], [s * .17, -.02, -.44], [s * .12, -.03, -.56], [s * .03, -.04, -.6]], [[.06, .045], [.045, .035], [.022, .018], [.003, .003]], 10);
    g.save(); g.emissive(.62, .3, 345, 4.5); g.sphere([0, -.02, -.44], .045, 12); g.restore();
    // tail
    g.color(...CHITIN); g.tube([[0, -.01, .4], [.04, -.02, .48], [.1, -.03, .5]], [[.03, .025], [.015, .012], [.004, .004]], 10);
    g.save(); g.emissive(.65, .28, 320, 5); g.sphere([0, -.01, .43], .035, 12); g.restore();
  });
}
