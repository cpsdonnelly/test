// A warp rift: a ring of sick purple fire with a sulfur core-light, torn in the air. The Chaos fleet comes out of it.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
export function mesh(m) {
  build(m, (g) => {
    g.emissive(.62, .27, 325, 9); g.color(.3, .2, 325);
    g.torus([0, 0, 0], [0, 1, 0], .44, .04, 48);
    g.emissive(.9, .18, 100, 7); g.torus([0, 0, 0], [0, 1, 0], .38, .012, 48);
    g.emissive(.55, .25, 300, 5); g.torus([0, 0, 0], [0, 1, 0], .3, .008, 40);
  });
}
