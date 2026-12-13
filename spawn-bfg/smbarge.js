// An Adeptus Astartes Battle Barge: a fortress-monastery that flies. A long blue ceramite keel, a massive armoured
// prow with the bombardment cannon and torpedo tubes, gun-decks stacked two high, a cathedral bridge with three
// spires, and four great drives. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const BLUE = [.32, .09, 262], DARK = [.18, .03, 260], GOLD = [.74, .12, 84], BONE = [.84, .03, 85];
export function mesh(m) {
  build(m, (g) => {
    g.color(...BLUE); g.roughness(.45); g.metalness(.5);
    g.box([-.25, -.24, -.3], [.25, .12, .38], .035);
    g.hull([[-.25, -.24, -.3], [.25, -.24, -.3], [-.25, .12, -.3], [.25, .12, -.3], [-.08, -.2, -.5], [.08, -.2, -.5], [-.06, .04, -.49], [.06, .04, -.49]]);
    // prow: torpedo tubes in a row, a gilt aquila ridge
    g.color(...DARK); for (const x of [-.1, -.035, .035, .1]) { g.cylinder([x, -.12, -.42], [x, -.12, -.51], .022, .024, 10); g.save(); g.emissive(.8, .17, 55, 2); g.cylinder([x, -.12, -.51], [x, -.12, -.512], .014, .014, 10); g.restore(); }
    g.color(...GOLD); g.metalness(.85); g.roughness(.3);
    g.hull([[-.02, .12, -.48], [.02, .12, -.48], [-.04, .15, -.25], [.04, .15, -.25], [0, .21, -.27]]);
    for (const s of [-1, 1]) g.hull([[0, .13, -.3], [s * .2, .13, -.24], [s * .16, .16, -.2], [0, .17, -.26]]);
    for (const s of [-1, 1]) g.box([s > 0 ? .22 : -.27, .09, -.3], [s > 0 ? .27 : -.22, .135, .38], .012);
    // two gun decks a side
    g.metalness(.5); g.roughness(.5);
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) for (const y of [-.17, -.04]) {
      const z = -.24 + i * .1;
      g.color(...DARK); g.box([s > 0 ? .25 : -.33, y, z], [s > 0 ? .33 : -.25, y + .11, z + .07], .01);
      g.save(); g.emissive(.8, .17, 55, 2.2); g.box([s > 0 ? .33 : -.334, y + .04, z + .02], [s > 0 ? .334 : -.33, y + .07, z + .05]); g.restore();
    }
    // dorsal bombardment cannon turret
    g.color(...DARK); g.cylinder([0, .12, -.12], [0, .2, -.12], .1, .09, 18); g.color(...BLUE); g.box([-.03, .14, -.36], [.03, .19, -.12], .01);
    // the cathedral bridge, three spires
    g.color(...BLUE); g.box([-.17, .12, .06], [.17, .34, .34], .025);
    g.color(...DARK); g.box([-.12, .34, .12], [.12, .44, .3], .015);
    g.color(...BONE); for (const [x, h] of [[-.08, .56], [0, .66], [.08, .56]]) g.cylinder([x, .44, .2], [x, h, .2], .03, .003, 8);
    g.save(); g.emissive(.85, .12, 210, 3); g.box([-.14, .27, .055], [.14, .3, .06]); g.restore();
    // four drives
    g.color(...DARK); g.box([-.27, -.23, .36], [.27, .1, .45], .02);
    for (const [x, y] of [[-.13, .0], [.13, .0], [-.13, -.15], [.13, -.15]]) {
      g.color(...BLUE); g.cylinder([x, y, .43], [x, y, .47], .07, .075, 14);
      g.save(); g.emissive(.85, .12, 220, 6); g.cylinder([x, y, .47], [x, y, .49], .06, .05, 14); g.restore();
    }
  });
}
