// A Defence Laser Silo on the planet's edge of the low-orbit table: a squat hexagonal bunker of rockcrete and iron,
// buttressed, a great lens-barrel raised skyward out of its dome, a ring of warning lamps. Its box: -z the way it fires.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const CRETE = [.5, .015, 80], IRON = [.3, .02, 250], DARK = [.18, .015, 260], BRASS = [.68, .11, 82];
export function mesh(m) {
  build(m, (g) => {
    g.roughness(.85); g.metalness(.1);
    // the hexagonal footing and its buttresses
    g.color(...CRETE); g.cylinder([0, -.5, 0], [0, -.1, 0], .48, .42, 6);
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283 + .52, c = Math.cos(a), s = Math.sin(a); g.hull([[c * .36, -.5, s * .36], [c * .5, -.5, s * .5], [c * .36, -.12, s * .36], [c * .36 - s * .06, -.5, s * .36 + c * .06], [c * .36 + s * .06, -.5, s * .36 - c * .06]]); }
    // the dome
    g.color(...IRON); g.metalness(.6); g.roughness(.45); g.sphere([0, -.1, 0], [.32, .22, .32], 20);
    // the lens-barrel, raised and aimed out over the front
    g.color(...DARK); g.cylinder([0, .02, .04], [0, .28, -.32], .1, .08, 16);
    g.color(...BRASS); g.metalness(.85); g.roughness(.3); g.torus([0, .2, -.21], [0, .8, -.6], .09, .02, 16);
    g.save(); g.emissive(.82, .16, 30, 6); g.cylinder([0, .28, -.32], [0, .3, -.35], .07, .06, 16); g.restore();
    // warning lamps round the footing
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.283, c = Math.cos(a), s = Math.sin(a); g.save(); g.emissive(.7, .2, 40, 3); g.sphere([c * .4, -.08, s * .4], .03, 8); g.restore(); }
  });
}
