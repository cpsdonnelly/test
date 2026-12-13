import {galleries} from "./heraldry.js";
export const detailRange=[.25,1];
// A Chaos Carnage-class cruiser: a squat gun-cathedral bristling with batteries, broadsides in two decks, a prow
// battery like a fanged maw, a rust-red trim on its purple, a hooked bridge. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const PURPLE = [.33, .13, 335], DEEP = [.19, .08, 325], RUST = [.42, .13, 30], BRASS = [.62, .1, 75], BONE = [.84, .04, 85];
export function mesh(m,lod) {
  build(m, (g) => {
    g.color(...PURPLE); g.roughness(.45); g.metalness(.5);
    g.box([-.29, -.23, -.26], [.29, .12, .38], .03);
    // the prow battery: a blunt armoured face pierced by six lit gun mouths
    g.color(...RUST); g.metalness(.6);
    g.hull([[-.29, -.23, -.26], [.29, -.23, -.26], [-.27, .12, -.26], [.27, .12, -.26], [-.2, -.2, -.44], [.2, -.2, -.44], [-.17, .05, -.42], [.17, .05, -.42]]);
    for (let i = 0; i < 6; i++) { const x = -.13 + (i % 3) * .13, y = i < 3 ? -.12 : -.02; g.save(); g.emissive(.72, .2, 345, 3); g.box([x - .025, y - .02, -.445], [x + .025, y + .02, -.43]); g.restore(); }
    g.color(...BONE); g.roughness(.7); g.metalness(0);
    for (const s of [-1, 1]) g.cylinder([s * .2, -.2, -.42], [s * .14, -.26, -.52], .025, 0, 6); // fangs
    // two decks of broadside casemates
    g.roughness(.45); g.metalness(.5);
    for (let i = 0; i < 6; i++) for (const tier of [0, 1]) for (const s of [-1, 1]) {
      const z = -.22 + i * .095, y0 = tier ? -.03 : -.19, y1 = tier ? .07 : -.07;
      g.color(...DEEP); g.box([s > 0 ? .29 : -.38, y0, z], [s > 0 ? .38 : -.29, y1, z + .07], .01);
      g.save(); g.emissive(.7, .2, 345, 2.5); g.box([s > 0 ? .38 : -.385, y0 + .03, z + .02], [s > 0 ? .385 : -.38, y1 - .03, z + .05]); g.restore();
    }
    g.color(...RUST); g.box([-.31, .1, -.26], [.31, .15, .38], .012);
    // spine spikes
    g.color(...BONE); g.roughness(.7); g.metalness(0);
    for (let i = 0; i < 5; i++) { const z = -.18 + i * .08; g.cylinder([0, .14, z], [0, .3 - Math.abs(i - 2) * .03, z + .07], .028, 0, 6); }
    // the hooked bridge
    g.roughness(.45); g.metalness(.5);
    g.color(...DEEP); g.hull([[-.16, .14, .16], [.16, .14, .16], [-.13, .14, .37], [.13, .14, .37], [-.07, .38, .3], [.07, .38, .3], [0, .46, .2]]);
    g.color(...BRASS); g.metalness(.85); g.cylinder([0, .44, .2], [0, .44, .1], .02, 0, 6);
    g.save(); g.emissive(.9, .16, 100, 4); g.box([-.1, .26, .175], [.1, .28, .185]); g.restore();
    g.metalness(.5);
    for (const x of [-.17, .17]) {
      g.color(...DEEP); g.cylinder([x, -.06, .36], [x, -.06, .47], .1, .12, 12);
      g.save(); g.emissive(.66, .25, 345, 6); g.cylinder([x, -.06, .47], [x, -.06, .5], .095, .07, 12); g.restore();
    }
    galleries(g,1,0,lod);
  });
}
