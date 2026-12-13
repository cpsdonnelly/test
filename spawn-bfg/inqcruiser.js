// An Inquisitorial cruiser (and, at a battleship's box, a Black Ship): a black armoured hull, a silver prow with the
// Inquisition's red sigil, a narrow ribbed spine, a severe bridge spire and cold white drives. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const BLACK = [.16, .01, 270], DARK = [.1, .01, 270], SILVER = [.74, .02, 250], RED = [.45, .18, 25];
export function mesh(m) {
  build(m, (g) => {
    g.color(...BLACK); g.roughness(.35); g.metalness(.7);
    g.box([-.25, -.24, -.3], [.25, .12, .38], .03);
    // the silver prow ram
    g.color(...SILVER); g.metalness(.9); g.roughness(.25);
    g.hull([[-.25, -.24, -.3], [.25, -.24, -.3], [-.25, .12, -.3], [.25, .12, -.3], [0, -.2, -.5], [0, .03, -.5], [-.09, .05, -.44], [.09, .05, -.44]]);
    g.box([-.27, .08, -.3], [.27, .13, .38], .012);
    // the Inquisition's sigil on the prow, a red bar and cross-stroke
    g.save(); g.color(...RED); g.emissive(.55, .2, 25, 1.5); g.box([-.012, .0, -.47], [.012, .1, -.4]); g.box([-.05, .05, -.455], [.05, .07, -.43]); g.restore();
    // the ribbed spine
    g.color(...BLACK); g.metalness(.7); g.roughness(.35); g.box([-.07, .12, -.26], [.07, .25, .3], .02);
    g.color(...SILVER); for (let i = 0; i < 6; i++) { const z = -.22 + i * .09; g.box([-.09, .12, z], [.09, .27, z + .02], .006); }
    // broadside decks, lit cold
    for (let i = 0; i < 6; i++) {
      const z = -.24 + i * .095;
      for (const s of [-1, 1]) {
        g.color(...DARK); g.box([s > 0 ? .25 : -.34, -.14, z], [s > 0 ? .34 : -.25, .04, z + .07], .012);
        g.save(); g.emissive(.85, .04, 230, 2.4); g.box([s > 0 ? .34 : -.345, -.07, z + .02], [s > 0 ? .345 : -.34, -.03, z + .05]); g.restore();
      }
    }
    // the bridge spire
    g.color(...DARK); g.box([-.15, .12, .14], [.15, .32, .36], .02);
    g.color(...BLACK); g.box([-.1, .32, .18], [.1, .44, .33], .015);
    g.color(...SILVER); g.cylinder([0, .44, .26], [0, .58, .26], .03, .004, 8);
    g.save(); g.emissive(.9, .03, 230, 3); g.box([-.11, .38, .175], [.11, .4, .18]); g.restore();
    // drives
    g.color(...DARK); g.box([-.28, -.22, .36], [.28, .1, .46], .02);
    for (const x of [-.16, 0, .16]) { g.color(...SILVER); g.cylinder([x, -.07, .44], [x, -.07, .48], .08, .09, 14); g.save(); g.emissive(.9, .05, 220, 6); g.cylinder([x, -.07, .48], [x, -.07, .5], .065, .055, 14); g.restore(); }
  });
}
