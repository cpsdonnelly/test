// An Ork kroozer: a heap of riveted scrap welded round an engine. A rust-red slab of a hull with a huge toothed ram
// prow, gun barrels jutting every which way, a crooked bridge tower and three fat smoky drives. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const RUST = [.36, .1, 32], IRON = [.3, .015, 60], YEL = [.72, .15, 90], DARK = [.17, .02, 40];
export function mesh(m) {
  build(m, (g) => {
    g.color(...RUST); g.roughness(.85); g.metalness(.4);
    g.hull([[-.28, -.24, -.28], [.27, -.22, -.3], [-.26, .12, -.26], [.25, .14, -.28], [-.3, -.25, .38], [.29, -.24, .38], [-.27, .12, .38], [.28, .1, .38]]);
    // the toothed ram, yellow and black
    g.color(...YEL); g.metalness(.5); g.roughness(.6);
    g.hull([[-.28, -.24, -.28], [.27, -.22, -.3], [-.26, .12, -.26], [.25, .14, -.28], [0, -.18, -.52], [.02, .04, -.48]]);
    g.color(...IRON); for (let i = 0; i < 5; i++) { const x = -.2 + i * .1; g.hull([[x - .03, -.22, -.33], [x + .03, -.22, -.33], [x, -.25, -.45]]); g.hull([[x - .03, .1, -.33], [x + .03, .1, -.33], [x, .12, -.43]]); }
    // bolted-on armour plates at odd angles
    g.color(...IRON); g.metalness(.6); g.roughness(.7);
    for (const [x, z, r] of [[-.22, -.1, .2], [.21, .05, -.15], [-.2, .2, -.1], [.2, .25, .25]]) { g.save(); g.translate(x, .13, z); g.rotate(0, r, .12 * Math.sign(x)); g.box([-.07, 0, -.08], [.07, .025, .08], .006); g.restore(); }
    // gunz: barrels sticking out both sides and from the prow
    g.color(...DARK);
    for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const z = -.18 + i * .11 + (s > 0 ? .02 : 0); g.cylinder([s * .27, -.05 + (i % 2) * .05, z], [s * (.38 + (i % 3) * .03), -.05 + (i % 2) * .05, z], .022, .02, 8); g.save(); g.emissive(.75, .2, 45, 2); g.box([s > 0 ? .27 : -.285, -.1, z - .03], [s > 0 ? .285 : -.27, -.06, z + .03]); g.restore(); }
    g.cylinder([-.08, .02, -.3], [-.08, .02, -.5], .035, .03, 10); g.cylinder([.1, .06, -.3], [.1, .06, -.47], .03, .028, 10);
    for(const sign of [-1,1]){
      g.color(...IRON);g.box([sign*.14-.068,.09,-.39],[sign*.14+.068,.23,-.08],.024);
      for(let i=0;i<6;i++){g.color(...YEL);g.torus([sign*.14,.18,-.14-i*.048],[0,0,1],.058,.012,12)}
      g.color(.84,.16,184);g.emissive(.8,.13,185,2);g.cylinder([sign*.14,.18,-.4],[sign*.14,.18,-.49],.04,.025);g.emissive(0,0,0,0)
    }
    // the crooked bridge tower
    g.color(...RUST); g.save(); g.translate(.02, .12, .18); g.rotate(0, .15, .06); g.box([-.13, 0, -.1], [.13, .2, .12], .015); g.color(...IRON); g.box([-.08, .2, -.06], [.1, .3, .08], .01); g.color(...YEL); g.box([-.09, .3, -.02], [.06, .32, .05]); g.save(); g.emissive(.8, .2, 95, 3); g.box([-.11, .12, -.105], [.11, .15, -.1]); g.restore(); g.restore();
    g.color(...DARK); g.cylinder([.1, .12, .3], [.12, .34, .32], .025, .02, 8);
    // three fat drives
    g.color(...DARK); g.box([-.29, -.23, .36], [.29, .1, .45], .02);
    for (const [x, y, r] of [[-.17, -.06, .085], [.0, -.03, .1], [.17, -.08, .08]]) {
      g.color(...IRON); g.cylinder([x, y, .43], [x, y, .48], r, r + .01, 12);
      g.save(); g.emissive(.72, .21, 35, 6); g.cylinder([x, y, .48], [x, y, .5], r - .015, r - .03, 12); g.restore();
    }
  });
}
