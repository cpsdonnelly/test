import {galleries} from "./heraldry.js";
export const detailRange=[.25,1];
// An Imperial Navy Lunar-class cruiser: a gothic cathedral of a hull, armoured prow ram, broadside gun decks lit
// from within, a tiered bridge tower aft and three plasma drives burning puffin orange. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const STEEL = [.42, .025, 250], DARK = [.24, .02, 255], GOLD = [.72, .12, 82], BONE = [.8, .03, 85];
export function mesh(m,lod) {
  build(m, (g) => {
    g.color(...STEEL); g.roughness(.55); g.metalness(.6);
    g.box([-.27, -.25, -.3], [.27, .12, .38], .03);
    // the armoured prow, a ram of gilt plate
    g.color(...GOLD); g.metalness(.85); g.roughness(.35);
    g.hull([[-.27, -.25, -.3], [.27, -.25, -.3], [-.27, .12, -.3], [.27, .12, -.3], [0, -.22, -.5], [0, .02, -.5], [-.1, .05, -.44], [.1, .05, -.44]]);
    g.box([-.29, .08, -.3], [.29, .14, .38], .015);
    // the dorsal spine and its buttresses
    g.color(...STEEL); g.metalness(.6); g.roughness(.55);
    g.box([-.09, .12, -.26], [.09, .27, .3], .02);
    for (let i = 0; i < 5; i++) { const z = -.2 + i * .1; g.hull([[-.2, .12, z], [-.2, .12, z + .03], [-.07, .24, z], [-.07, .24, z + .03]]); g.hull([[.2, .12, z], [.2, .12, z + .03], [.07, .24, z], [.07, .24, z + .03]]); }
    // the bridge tower, tier on tier, a spire on top
    g.color(...DARK); g.box([-.17, .12, .14], [.17, .33, .36], .02);
    g.color(...STEEL); g.box([-.12, .33, .18], [.12, .42, .33], .015);
    g.color(...GOLD); g.cylinder([0, .42, .26], [0, .5, .26], .04, .005, 8);
    g.save(); g.emissive(.85, .15, 70, 3); g.box([-.13, .26, .135], [.13, .29, .145]); g.restore();
    // broadside gun decks: a row of casemates each side, their ports lit
    for (let i = 0; i < 6; i++) {
      const z = -.24 + i * .095;
      for (const s of [-1, 1]) {
        g.color(...DARK); g.box([s > 0 ? .27 : -.37, -.14, z], [s > 0 ? .37 : -.27, .04, z + .07], .012);
        g.save(); g.emissive(.8, .17, 55, 2.5); g.box([s > 0 ? .37 : -.375, -.07, z + .02], [s > 0 ? .375 : -.37, -.03, z + .05]); g.restore();
      }
    }
    // the drive block and three engines
    g.color(...DARK); g.box([-.3, -.24, .36], [.3, .1, .46], .02);
    for (const x of [-.18, 0, .18]) {
      g.color(...STEEL); g.cylinder([x, -.07, .44], [x, -.07, .48], .085, .095, 14);
      g.save(); g.emissive(.78, .19, 50, 6); g.cylinder([x, -.07, .48], [x, -.07, .5], .07, .06, 14); g.restore();
    }
    g.color(...BONE); g.box([-.03, -.25, -.25], [.03, -.2, .3]);
    galleries(g,0,0,lod);
  });
}
