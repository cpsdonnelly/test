// An asteroid field: a hundred and more tumbled stones, grey-brown, pitted, of every size. It blocks a line of fire.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
export function mesh(m) {stoneField(m,false)}
export function stoneField(m,square) {
  let h = 12345; const r = () => { h = (Math.imul(h, 1664525) + 1013904223) | 0; return (h >>> 8) / 16777216; };
  build(m, (g) => {
    g.roughness(.95); g.metalness(0);
    for (let i = 0; i < 140; i++) {
      const a = r() * 6.283, d = Math.sqrt(r()) * .46, cx = square?(r()-.5)*.95:Math.cos(a) * d, cz = square?(r()-.5)*.95:Math.sin(a) * d, cy = (r() - .5) * .5;
      const s = .008 + .035 * r() ** 2.4;
      g.color(.34 + .2 * r(), .02 + .025 * r(), 50 + 30 * r());
      const pts = []; for (let k = 0; k < 9; k++) pts.push([cx + (r() - .5) * s * 2, cy + (r() - .5) * s * 1.6 * 8, cz + (r() - .5) * s * 2]);
      g.hull(pts);
    }
  });
}
