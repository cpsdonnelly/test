// A Necron harvest ship (Scythe, Cairn tombship, Shroud): a black-green crescent blade swept round a needle spine,
// green lightning running along its edge and a pulsing star-orb where blade meets spine. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const HULL = [.36, .05, 160], DARK = [.2, .03, 165], GLOW = [.86, .22, 145];
const arc = (r, back, n = 22, span = 1.85) => { const p = []; for (let i = 0; i <= n; i++) { const a = -span + 2 * span * i / n, k = a / span; p.push([r * Math.sin(a), 0, back - .62 * k * k]); } return p; };
export function mesh(m) {
  build(m, (g) => {
    g.color(...HULL); g.metalness(.6); g.roughness(.4);
    // the scythe: a thick crescent blade, its horns swept forward past the bridge
    g.tube(arc(.44, .36), [[.07, 0], [.02, .05], [-.05, .02], [-.07, 0], [-.02, -.05], [.05, -.02]], 8);
    g.color(...DARK); g.tube(arc(.4, .3), .028, 8);
    // the spine: a long dark needle to the prow
    g.color(...HULL); g.hull([[-.07, -.06, .38], [.07, -.06, .38], [-.05, .09, .34], [.05, .09, .34], [-.035, -.04, -.3], [.035, -.04, -.3], [0, .05, -.28], [0, -.01, -.5]]);
    g.color(...DARK); g.hull([[-.04, .07, .28], [.04, .07, .28], [0, .2, .14], [-.03, .07, -.05], [.03, .07, -.05]]);
    // ribs across the spine and the horn tips
    g.color(...HULL); for (const z of [-.18, -.04, .1]) g.box([-.12, -.035, z], [.12, .03, z + .035], .01);
    g.save(); g.emissive(...GLOW, 4);
    g.tube(arc(.465, .39), .012, 6);                                   // lightning along the blade's edge
    for (const z of [-.16, -.02, .12]) g.box([-.125, -.01, z + .008], [.125, .005, z + .027]);
    g.box([-.012, .05, -.26], [.012, .062, .3]);                       // the spine's seam
    g.sphere([0, .04, .3], .07, 16);                                  // the star-pulse orb
    for (const s of [-1, 1]) g.sphere([s * .44 * Math.sin(1.85), 0, .36 - .62], .028, 10);
    for(const side of [-1,1]){g.cylinder([side*.22,0,.22],[side*.22,.18,.22],.036,.017,12);g.sphere([side*.22,.18,.22],.028,12);g.cylinder([side*.15,.02,.15],[side*.27,.02,-.42],.046,.006,12)}
    g.restore();
  });
}
