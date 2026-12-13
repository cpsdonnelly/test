// An Orbital Weapons Platform: a squat gunmetal drum in high orbit, a ring of macrobattery turrets round its rim,
// a lit command spire on top and a docking spar below. Fixed: it never moves, it fires all round.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const HULL = [.42, .02, 250], DARK = [.2, .015, 260], BRASS = [.68, .11, 82];
export function platform(g, laser) {
  g.roughness(.55); g.metalness(.7);
  g.color(...HULL); g.cylinder([0, -.25, 0], [0, .1, 0], .46, .5, 12);
  g.color(...DARK); g.cylinder([0, .1, 0], [0, .18, 0], .5, .42, 12);
  g.color(...BRASS); g.metalness(.85); g.roughness(.3); g.torus([0, .1, 0], [0, 1, 0], .49, .025, 12);
  g.color(...HULL); g.metalness(.7); g.roughness(.5); g.cylinder([0, .18, 0], [0, .42, 0], .12, .08, 10);
  g.save(); g.emissive(.85, .14, 70, 4); g.sphere([0, .44, 0], .05, 10); g.restore();
  g.color(...DARK); g.cylinder([0, -.25, 0], [0, -.5, 0], .06, .04, 8);
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * 6.283, c = Math.cos(a), s = Math.sin(a);
    g.color(...DARK); g.box([c * .36 - .06, .18, s * .36 - .06], [c * .36 + .06, .26, s * .36 + .06], .02);
    if (laser) { if (i % 2) continue; g.color(...BRASS); g.cylinder([c * .36, .24, s * .36], [c * .62, .28, s * .62], .045, .03, 8); g.save(); g.emissive(.8, .2, 20, 5); g.sphere([c * .63, .28, s * .63], .035, 8); g.restore(); }
    else { g.color(...HULL); g.cylinder([c * .36, .22, s * .36], [c * .56, .24, s * .56], .025, .02, 6); g.save(); g.emissive(.8, .15, 60, 2); g.sphere([c * .2, .05, s * .2 + 0], .02, 6); g.restore(); }
  }
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.save(); g.emissive(.8, .12, 70, 3); g.sphere([Math.cos(a) * .48, -.05, Math.sin(a) * .48], .018, 6); g.restore(); }
}
export function mesh(m) { build(m, (g) => platform(g, false)); }
