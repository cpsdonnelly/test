// A Rogue Trader Man O' War: a privately built warship of an old dynasty. Crimson lacquered hull over bronze ribs,
// a gilt figurehead prow, broadside galleries lit warm, a tall stern castle with the dynasty's banner vane, and
// four drives burning gold. Brig, galleon and grand galleon all wear it, scaled by their box. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const RED = [.36, .13, 25], DARK = [.2, .04, 30], GOLD = [.74, .13, 80], BRONZE = [.5, .09, 60], IVORY = [.84, .03, 85];
export function mesh(m) {
  build(m, (g) => {
    // the keel hull: a long tapered lathe-like body, wider aft
    g.color(...RED); g.roughness(.4); g.metalness(.35);
    g.hull([[-.22, -.22, -.3], [.22, -.22, -.3], [-.2, .1, -.3], [.2, .1, -.3], [-.3, -.24, .36], [.3, -.24, .36], [-.28, .12, .36], [.28, .12, .36]]);
    // the gilt figurehead prow: a blade with a beak
    g.color(...GOLD); g.metalness(.85); g.roughness(.3);
    g.hull([[-.22, -.22, -.3], [.22, -.22, -.3], [-.2, .1, -.3], [.2, .1, -.3], [0, -.16, -.5], [0, .06, -.47]]);
    g.sphere([0, .02, -.5], .035, 10);
    // a gold rail along the gunwale
    g.box([-.3, .1, -.3], [-.27, .14, .36], .01); g.box([.27, .1, -.3], [.3, .14, .36], .01);
    // bronze ribs over the deck
    g.color(...BRONZE); g.metalness(.7); g.roughness(.4);
    for (let i = 0; i < 6; i++) { const z = -.24 + i * .1; g.torus([0, .06, z], [0, 0, 1], .2, .012, 14); }
    // broadside galleries: lit stern-windows in a row each side
    for (let i = 0; i < 5; i++) {
      const z = -.2 + i * .11;
      for (const s of [-1, 1]) {
        g.color(...DARK); g.box([s > 0 ? .27 : -.34, -.14, z], [s > 0 ? .34 : -.27, .02, z + .08], .012);
        g.save(); g.emissive(.82, .14, 65, 2.6); g.box([s > 0 ? .34 : -.345, -.08, z + .015], [s > 0 ? .345 : -.34, -.03, z + .065]); g.restore();
      }
    }
    // the stern castle: three tiers, ivory trim, a lit bridge band
    g.color(...DARK); g.box([-.2, .1, .1], [.2, .3, .36], .02);
    g.color(...RED); g.box([-.15, .3, .14], [.15, .4, .33], .015);
    g.color(...IVORY); g.box([-.21, .28, .09], [.21, .3, .37], .006);
    g.save(); g.emissive(.88, .1, 75, 3); g.box([-.16, .34, .135], [.16, .37, .14]); g.restore();
    // the dynasty's vane: a gold spire with a swept pennant
    g.color(...GOLD); g.metalness(.85); g.cylinder([0, .4, .24], [0, .56, .24], .02, .006, 8);
    g.color(...RED); g.hull([[0, .54, .24], [0, .48, .24], [0, .52, .36], [.005, .51, .36]]);
    // the drive block and four engines
    g.color(...DARK); g.metalness(.5); g.box([-.3, -.22, .36], [.3, .08, .44], .02);
    for (const [x, y] of [[-.15, -.12], [.15, -.12], [-.15, .0], [.15, .0]]) {
      g.color(...BRONZE); g.cylinder([x, y, .43], [x, y, .47], .06, .07, 14);
      g.save(); g.emissive(.82, .16, 70, 6); g.cylinder([x, y, .47], [x, y, .49], .05, .045, 14); g.restore();
    }
  });
}
