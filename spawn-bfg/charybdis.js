// A Tyranid hive ship (Charybdis): a vast living beast. A fleshy segmented body under overlapping bone-and-violet
// chitin plates, a fanged maw of feeder tendrils at the prow, spines along the back, glowing pink spore glands and a
// trailing tail of tentacles. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const FLESH = [.36, .12, 5], CHITIN = [.32, .09, 310], BONE = [.82, .05, 70], GLAND = [.7, .25, 340];
export function mesh(m) {
  build(m, (g) => {
    g.smooth(1.2);
    // the soft body: a lathed slug, fat amidships
    g.color(...FLESH); g.roughness(.55); g.metalness(0);
    g.save(); g.rotate(-Math.PI / 2, 0, 0);
    g.lathe([[0, -.46], [.08, -.42], [.15, -.3], [.19, -.1], [.2, .08], [.17, .25], [.1, .38], [.04, .46], [0, .48]], 20);
    g.restore();
    // overlapping carapace plates along the back, each a flattened dome
    for (let i = 0; i < 7; i++) {
      const z = -.34 + i * .11, w = .2 - Math.abs(i - 3) * .025;
      g.color(...(i % 2 ? CHITIN : [.38, .1, 300])); g.roughness(.3); g.metalness(.15);
      g.save(); g.translate(0, .05, z); g.rotate(-.25, 0, 0); g.scale(1.25, .5, .7); g.sphere([0, 0, 0], w, 18); g.restore();
      // a bone spine from each plate
      g.color(...BONE); g.roughness(.4);
      g.cylinder([0, .1, z + .02], [0, .25 - Math.abs(i - 3) * .03, z + .09], .018, .002, 8);
      // side spore glands, glowing
      for (const s of [-1, 1]) if (i > 0 && i < 6) { g.save(); g.emissive(...GLAND, 3.5); g.sphere([s * (w * .95), -.02, z], .022, 10); g.restore(); }
    }
    // the prow maw: bone mandibles and feeder tendrils
    g.color(...BONE); g.roughness(.35);
    for (const s of [-1, 1]) g.tube([[s * .07, -.02, -.4], [s * .13, -.03, -.5], [s * .08, -.04, -.6], [s * .02, -.05, -.62]], [[.07, .05], [.05, .04], [.025, .02], [.004, .004]], 10);
    g.save(); g.emissive(.6, .3, 350, 4); g.sphere([0, -.03, -.47], .05, 14); g.restore();
    g.color(...FLESH);
    for (const s of [-1, 0, 1]) g.tube([[s * .03, -.07, -.44], [s * .06, -.12, -.52], [s * .1, -.1, -.58]], [[.012, .012], [.008, .008], [.003, .003]], 8);
    // tail tentacles trailing aft
    g.color(...CHITIN);
    for (const s of [-1, 0, 1]) g.tube([[s * .03, -.02, .42], [s * .08, -.03, .48], [s * .12 + .02 * s, -.04, .5]], [[.025, .02], [.015, .012], [.004, .004]], 10);
    g.save(); g.emissive(.65, .28, 320, 5); g.sphere([0, -.02, .45], .04, 12); g.restore();
  });
}
