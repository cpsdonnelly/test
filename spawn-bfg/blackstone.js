// An Activated Blackstone Fortress: a Talisman of Vaul woken. A vast star of black stone, six thorned pylons radiating
// from a faceted core, its seams burning with cold warp light; no engines, no bridge: it moves as it wills.
// Its box: -z its prow (it has none it needs: it fires and moves in any direction).
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const STONE = [.12, .012, 280], EDGE = [.2, .02, 285], WARP = [.75, .2, 300], CORE = [.8, .16, 190];
export function mesh(m){stone490(m,false)}
export function stone490(m,dormant) {
  build(m, (g) => {
    g.flat(); g.color(...STONE); g.roughness(.25); g.metalness(.35);
    // the faceted core: a squat double pyramid with its rim cut into twelve faces
    const rim = [], top = [0, .32, 0], bot = [0, -.3, 0];
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + .13, r = i % 2 ? .2 : .24; rim.push([Math.cos(a) * r, (i % 3 - 1) * .03, Math.sin(a) * r]); }
    g.hull([top, bot, ...rim]);
    // six pylons, each a long thorn with a lesser thorn on its back and a ridge of edge stone
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), L = k % 2 ? .44 : .5, px = -s, pz = c;
      const P = (d, w, y) => [c * d + px * w, y, s * d + pz * w];
      g.color(...STONE);
      g.hull([P(.12, .09, .08), P(.12, -.09, .08), P(.12, .07, -.1), P(.12, -.07, -.1), P(L, 0, .01), P(L * .7, 0, .1)]);
      g.color(...EDGE); g.hull([P(.2, .015, .09), P(.2, -.015, .09), P(L * .75, 0, .14), P(L * .7, 0, .08)]);
      g.color(...STONE); g.hull([P(L * .55, .05, -.04), P(L * .55, -.05, -.04), P(L * .62, 0, -.18), P(L * .7, 0, -.03)]);
      if(dormant){g.save();g.rotate(0,-a,0);g.color(.52,.035,232);g.box([.155,.045,-.082],[.345,.155,.082],.014);g.color(.74,.12,75);g.cylinder([.25,.15,0],[.25,.2,0],.052,.046,12);g.color(.4,.03,220);for(const j of [-1,1])g.cylinder([.25,.183,j*.018],[.371,.183,j*.018],.012,.009,8);g.color(.15,.02,260);g.box([.33,.065,-.061],[.352,.115,.061],.004);g.emissive(.78,.15,72,1.4);g.box([.35,.065,-.056],[.354,.075,.056]);g.restore();continue}
      // the warp seam down each pylon
      g.save(); g.emissive(...WARP, 4); g.hull([P(.15, .012, .085), P(.15, -.012, .085), P(L * .9, 0, .03), P(L * .9, 0, .02)]); g.restore();
    }
    if(dormant)return;
    // the lit heart at the summit, and a ring of seams round the rim
    g.save(); g.emissive(...CORE, 6); g.sphere([0, .3, 0], .05, 12); g.restore();
    g.save(); g.emissive(...WARP, 3); g.torus([0, .0, 0], [0, 1, 0], .225, .008, 24); g.restore();
  });
}
