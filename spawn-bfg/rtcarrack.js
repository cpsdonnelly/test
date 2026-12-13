// A Rogue Trader convoy ship (carrack, or a Universe-class mass conveyor at a larger box): a fat cargo barge, holds
// strapped in bronze bands, cargo pods slung down both flanks, a small blunt prow and a squat bridge, two tired drives.
// Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const HULL = [.42, .05, 45], DARK = [.22, .03, 40], RED = [.36, .13, 25], BRONZE = [.5, .09, 60], RUST = [.38, .08, 40];
export function mesh(m) {
  build(m, (g) => {
    g.color(...HULL); g.roughness(.7); g.metalness(.4);
    g.box([-.24, -.24, -.34], [.24, .14, .38], .05);
    g.color(...RED); g.hull([[-.24, -.24, -.34], [.24, -.24, -.34], [-.22, .14, -.34], [.22, .14, -.34], [-.12, -.18, -.48], [.12, -.18, -.48], [-.1, .06, -.46], [.1, .06, -.46]]);
    // bronze bands round the holds
    g.color(...BRONZE); g.metalness(.7); g.roughness(.45);
    for (let i = 0; i < 5; i++) { const z = -.26 + i * .14; g.box([-.255, -.25, z], [.255, .15, z + .03], .008); }
    // cargo pods on the flanks, each a rounded can, a few rust-stained
    for (let i = 0; i < 4; i++) for (const s of [-1, 1]) {
      g.color(...(i % 3 === 1 ? RUST : DARK)); g.capsule([s * .31, -.08, -.22 + i * .15], [s * .31, -.08, -.12 + i * .15], .06, 10);
    }
    // the squat bridge and its lit band
    g.color(...DARK); g.box([-.14, .14, .14], [.14, .26, .34], .02);
    g.save(); g.emissive(.85, .12, 70, 2.6); g.box([-.12, .2, .135], [.12, .23, .14]); g.restore();
    g.color(...BRONZE); g.cylinder([.08, .26, .28], [.08, .36, .28], .012, .006, 6);
    // two drives
    g.color(...DARK); g.box([-.22, -.2, .38], [.22, .08, .44], .02);
    for (const x of [-.11, .11]) { g.color(...BRONZE); g.cylinder([x, -.06, .43], [x, -.06, .47], .07, .08, 14); g.save(); g.emissive(.8, .15, 65, 4.5); g.cylinder([x, -.06, .47], [x, -.06, .49], .06, .05, 14); g.restore(); }
  });
}
