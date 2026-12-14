import {galleries} from "./heraldry.js";
export const detailRange=[.25,1];
// An Imperial Viper-class destroyer: a lean dagger of grey steel, a gilt ram prow with three torpedo tubes in it,
// a raised sensor dome, a small stepped bridge, one big plasma drive. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const STEEL = [.44, .025, 250], DARK = [.24, .02, 255], GOLD = [.72, .12, 82];
export function mesh(m,lod) {
  build(m, (g) => {
    g.color(...STEEL); g.roughness(.5); g.metalness(.6);
    g.hull([[-.22, -.2, -.2], [.22, -.2, -.2], [-.2, .1, -.2], [.2, .1, -.2], [-.26, -.2, .38], [.26, -.2, .38], [-.24, .12, .38], [.24, .12, .38]]);
    // the gilt ram prow and its three torpedo tubes
    g.color(...GOLD); g.metalness(.85); g.roughness(.3);
    g.hull([[-.22, -.2, -.2], [.22, -.2, -.2], [-.2, .1, -.2], [.2, .1, -.2], [0, -.16, -.5], [0, .02, -.48]]);
    g.color(...DARK); for (const x of [-.11, 0, .11]) { g.cylinder([x, -.06, -.18], [x, -.06, -.44], .045, .045, 10); g.save(); g.emissive(.8, .17, 55, 2.5); g.cylinder([x, -.06, -.44], [x, -.06, -.445], .03, .03, 10); g.restore(); }
    g.color(...GOLD); g.sphere([0,.1,0],[.09,.07,.12],14);
    // the stepped bridge
    g.color(...DARK); g.box([-.13, .1, .12], [.13, .26, .34], .02);
    g.color(...STEEL); g.box([-.08, .26, .16], [.08, .34, .3], .015);
    g.color(...GOLD); g.cylinder([0, .34, .23], [0, .44, .23], .03, .004, 8);
    g.save(); g.emissive(.85, .15, 70, 3); g.box([-.1, .2, .115], [.1, .23, .125]); g.restore();
    // the drive
    g.color(...DARK); g.box([-.24, -.2, .36], [.24, .1, .44], .02);
    g.color(...STEEL); g.cylinder([0, -.05, .42], [0, -.05, .47], .13, .14, 16);
    g.save(); g.emissive(.78, .19, 50, 6); g.cylinder([0, -.05, .47], [0, -.05, .5], .11, .08, 16); g.restore();
    galleries(g,0,1,lod);
  });
}
