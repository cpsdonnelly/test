// An Eldar capital ship (Eclipse, Shadow, Aurora, Solaris, Supernova, Void Stalker): a slender bone-white wraithbone
// keel curving to a needle prow, swept crescent vanes in jade, and a tall curved solar sail on a single mast that
// catches the starlight. Jewel-bright ports, a soft violet drive. Its box: -z its prow; the hull rides low, the sail high.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const BONE = [.9, .03, 85], JADE = [.55, .12, 175], DEEP = [.32, .08, 200], SAIL = [.7, .1, 330];
export function mesh(m) {
  build(m, (g) => {
    g.smooth(.9);
    // the keel: a long tapered blade, deepest amidships
    g.color(...BONE); g.roughness(.35); g.metalness(.1);
    g.hull([[0, -.4, -.5], [0, -.33, -.47], [-.09, -.42, -.15], [.09, -.42, -.15], [-.07, -.3, -.12], [.07, -.3, -.12],
      [-.13, -.44, .2], [.13, -.44, .2], [-.1, -.3, .22], [.1, -.3, .22], [-.06, -.42, .44], [.06, -.42, .44], [-.05, -.34, .44], [.05, -.34, .44], [0, -.48, .05]]);
    // the swept crescent vanes, curving back from amidships
    g.color(...JADE); g.metalness(.35); g.roughness(.3);
    for (const s of [-1, 1]) {
      g.tube([[s * .06, -.38, -.2], [s * .22, -.4, -.02], [s * .36, -.41, .22], [s * .44, -.4, .44]], [[.04, .006], [.03, .006], [.018, .005], [.006, .004]], 10);
      g.tube([[s * .05, -.4, .05], [s * .18, -.43, .2], [s * .26, -.44, .4]], [[.03, .006], [.02, .005], [.006, .004]], 10);
      g.save(); g.emissive(.8, .2, 180, 3); g.sphere([s * .44, -.4, .44], .014, 10); g.sphere([s * .26, -.44, .4], .012, 10); g.restore();
    }
    // a raised spine and the jewel ports along it
    g.color(...BONE); g.capsule([0, -.3, -.38], [0, -.29, .36], .035, 14);
    g.save(); g.emissive(.75, .22, 175, 4);
    for (let i = 0; i < 6; i++) { const z = -.3 + i * .1; g.sphere([0, -.26, z], .012, 8); }
    g.restore();
    // the mast and the tall curved solar sail, its edges bone
    g.color(...DEEP); g.cylinder([0, -.3, .12], [0, .42, .16], .012, .008, 10);
    g.color(...SAIL); g.roughness(.5); g.metalness(.15);
    g.save(); g.rotate(0, Math.PI / 2, 0);
    g.extrude([[-.02, -.28], [-.12, -.05], [-.2, .2], [-.18, .4], [-.08, .48], [.04, .3], [.18, .05], [.3, -.12], [.34, -.24], [.14, -.28]], .008, .003);
    g.restore();
    // the drive: a violet glow under the tail
    g.color(...DEEP); g.cylinder([0, -.38, .4], [0, -.38, .47], .05, .045, 16);
    g.save(); g.emissive(.8, .2, 300, 6); g.cylinder([0, -.38, .47], [0, -.38, .5], .042, .02, 16); g.restore();
  });
}
