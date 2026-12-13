// A Conventional Transport: a blocky gothic cargo hauler. A long iron spine racked with cargo holds, ribbed and riveted,
// a hooded prow with a single gun deck, a stubby stepped bridge aft and two worn drives. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const IRON = [.36, .02, 60], RUST = [.42, .07, 45], DARK = [.2, .015, 260], BRASS = [.66, .1, 80], OCHRE = [.55, .1, 75];
export function mesh(m) {
  build(m, (g) => {
    g.roughness(.75); g.metalness(.45);
    // the spine
    g.color(...DARK); g.box([-.09, -.18, -.36], [.09, -.02, .4], .02);
    // cargo holds: six riveted crates down both sides of the spine, in two tones
    for (let i = 0; i < 4; i++) for (const sx of [-1, 1]) {
      const z0 = -.3 + i * .17; g.color(...((i + (sx > 0 ? 1 : 0)) % 2 ? RUST : OCHRE));
      g.box([sx > 0 ? .08 : -.44, -.2, z0], [sx > 0 ? .44 : -.08, .08, z0 + .15], .025);
      g.color(...IRON); g.box([sx > 0 ? .12 : -.4, .08, z0 + .03], [sx > 0 ? .4 : -.12, .1, z0 + .12], .01);
    }
    // the ribs over the holds
    g.color(...IRON); for (let i = 0; i < 5; i++) { const z = -.32 + i * .17; g.box([-.46, -.16, z - .012], [.46, .12, z + .012], .006); }
    // the hooded prow and its gun deck
    g.color(...IRON); g.hull([[-.16, -.2, -.36], [.16, -.2, -.36], [-.14, .06, -.36], [.14, .06, -.36], [-.06, -.16, -.5], [.06, -.16, -.5], [0, .0, -.48]]);
    g.color(...DARK); for (const x of [-.07, 0, .07]) g.cylinder([x, -.04, -.44], [x, -.04, -.52], .018, .018, 8);
    g.save(); g.emissive(.8, .15, 60, 2); g.box([-.12, -.02, -.365], [.12, .01, -.355]); g.restore();
    // the bridge aft, stepped, a brass spire
    g.color(...IRON); g.box([-.14, -.02, .22], [.14, .2, .4], .02);
    g.color(...RUST); g.box([-.09, .2, .26], [.09, .3, .38], .015);
    g.color(...BRASS); g.metalness(.85); g.roughness(.3); g.cylinder([0, .3, .32], [0, .42, .32], .025, .004, 8);
    g.save(); g.emissive(.85, .14, 70, 3); g.box([-.11, .14, .215], [.11, .17, .225]); g.restore();
    // two worn drives
    g.metalness(.5); g.roughness(.6);
    for (const x of [-.1, .1]) {
      g.color(...DARK); g.cylinder([x, -.1, .4], [x, -.1, .47], .07, .08, 14);
      g.save(); g.emissive(.75, .16, 55, 5); g.cylinder([x, -.1, .47], [x, -.1, .5], .06, .04, 14); g.restore();
    }
  });
}
