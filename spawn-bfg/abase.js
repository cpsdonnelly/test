// An Air Base on the planet edge: a low rockcrete apron, a hangar arch with lit doors, and a runway strip pointing up the table.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
export function mesh(m) {
  build(m, (g) => {
    g.roughness(.85); g.metalness(.1);
    g.color(.48, .015, 80); g.box([-.5, -.5, -.5], [.5, -.3, .5], .04);
    g.color(.22, .01, 250); g.box([-.08, -.3, -.5], [.08, -.28, .2], .01);
    for (let i = 0; i < 6; i++) { g.save(); g.emissive(.85, .12, 60, 3); g.sphere([0, -.27, -.45 + i * .12], .015, 6); g.restore(); }
    g.color(.34, .02, 250); g.metalness(.6); g.roughness(.45);
    g.lathe([[.3, 0], [.3, .02], [.27, .2], [.16, .34], [0, .38]], 16);
    g.save(); g.translate(0, -.3, .25); g.scale(1, 1.4, 1); g.cylinder([-.22, 0, 0], [.22, 0, 0], .2, .2, 16); g.restore();
    g.save(); g.emissive(.85, .15, 50, 4); g.box([-.12, -.3, .02], [.12, -.12, .06], .01); g.restore();
  });
}
