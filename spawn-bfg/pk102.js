// A Chaos Desolator-class battleship: a vast cathedral gone to rot, Tyrian purple and black iron, a long prow of torpedo
// tubes like a jaw, lance batteries down both flanks, a dorsal battery tower, a spired bridge crowned in brass and
// bone, four drives burning magenta. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const PURPLE = [.32, .14, 328], DEEP = [.18, .08, 318], BRASS = [.62, .1, 75], BONE = [.84, .04, 85], IRON = [.2, .01, 300];
export function mesh(m) {
  build(m, (g) => {
    g.color(.26,.04,290);g.cylinder([0,.02,-.46],[0,.02,.1],.18,.21,24);for(let i=0;i<6;i++){g.color(.72,.12,74);g.torus([0,.02,-.46+i*.04],[0,0,1],.18,.013,24)}g.color(.82,.19,22);g.cylinder([0,.02,-.48],[0,.02,-.45],.13,.13,24);

    g.color(...PURPLE); g.roughness(.45); g.metalness(.5);
    g.hull([[-.3, -.24, -.26], [.3, -.24, -.26], [-.26, .1, -.26], [.26, .1, -.26], [-.34, -.22, .38], [.34, -.22, .38], [-.28, .14, .38], [.28, .14, .38], [0, .2, .1]]);
    // the jaw prow: torpedo tubes in its maw
    g.color(...DEEP);
    g.hull([[-.26, -.22, -.26], [.26, -.22, -.26], [-.22, .06, -.26], [.22, .06, -.26], [-.1, -.18, -.5], [.1, -.18, -.5], [0, .0, -.48]]);
    g.color(...IRON); g.metalness(.8);
    for (let i = 0; i < 3; i++) { const x = -.06 + i * .06; g.cylinder([x, -.12, -.44], [x, -.12, -.505], .022, .022, 10); g.save(); g.emissive(.7, .2, 30, 4); g.sphere([x, -.12, -.505], .016, 8); g.restore(); }
    g.color(...BRASS); g.metalness(.85);
    for (const s of [-1, 1]) g.cylinder([s * .2, -.1, -.3], [s * .08, -.12, -.52], .03, 0, 8); // tusks
    // lance batteries down both flanks: long sponsons, emitters glowing
    g.metalness(.5);
    for (const s of [-1, 1]) {
      g.color(...DEEP); g.box([s > 0 ? .28 : -.4, -.16, -.2], [s > 0 ? .4 : -.28, .02, .3], .02);
      for (let i = 0; i < 4; i++) {
        const z = -.15 + i * .12;
        g.color(...BRASS); g.metalness(.85); g.cylinder([s * .38, -.06, z], [s * .44, -.06, z], .022, .012, 8);
        g.save(); g.emissive(.9, .16, 100, 3.5); g.sphere([s * .445, -.06, z], .014, 8); g.restore(); g.metalness(.5);
      }
    }
    // spikes of bone raked aft along the spine and flanks
    g.color(...BONE); g.roughness(.7); g.metalness(0);
    for (let i = 0; i < 8; i++) { const z = -.22 + i * .07; g.cylinder([0, .12, z], [0, .34 - Math.abs(i - 3.5) * .025, z + .07], .028, 0, 6); }
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) g.cylinder([s * .4, .0, -.18 + i * .11], [s * .5, .05, -.14 + i * .11], .02, 0, 6);
    // the dorsal battery tower forward of the bridge
    g.roughness(.45); g.metalness(.55);
    g.color(...DEEP); g.box([-.12, .12, -.16], [.12, .26, .02], .02);
    for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { g.save(); g.emissive(.7, .2, 345, 3); g.box([s > 0 ? .12 : -.125, .17, -.13 + i * .05], [s > 0 ? .125 : -.12, .2, -.1 + i * .05]); g.restore(); }
    // the spired bridge: a black cathedral, a brass crown
    g.color(...IRON); g.box([-.17, .12, .14], [.17, .38, .38], .02);
    g.color(...DEEP); g.box([-.11, .38, .18], [.11, .5, .34], .015);
    g.color(...BRASS); g.metalness(.85);
    for (const [x, z] of [[-.09, .2], [.09, .2], [-.09, .32], [.09, .32]]) g.cylinder([x, .5, z], [x, .58, z], .018, 0, 6);
    g.cylinder([0, .5, .26], [0, .68, .26], .03, 0, 8);
    g.save(); g.emissive(.9, .16, 100, 4); g.box([-.12, .3, .135], [.12, .33, .145]); g.box([-.08, .44, .175], [.08, .46, .18]); g.restore();
    // four drives
    g.metalness(.5);
    for (const x of [-.22, -.075, .075, .22]) {
      g.color(...DEEP); g.cylinder([x, -.06, .36], [x, -.06, .47], .07, .085, 12);
      g.save(); g.emissive(.66, .25, 345, 6); g.cylinder([x, -.06, .47], [x, -.06, .5], .068, .05, 12); g.restore();
    }
  });
}
