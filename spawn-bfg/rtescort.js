// A Rogue Trader escort (sloop, caravel, convoy monitor, escort carrier, xenos cutter): a slim crimson clipper with
// a gilt beak, a single swept sail-vane and one bright drive. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const RED = [.36, .13, 25], DARK = [.2, .04, 30], GOLD = [.74, .13, 80], BRONZE = [.5, .09, 60];
export function mesh(m) {
  build(m, (g) => {
    g.color(...RED); g.roughness(.4); g.metalness(.35);
    g.hull([[-.18, -.2, -.2], [.18, -.2, -.2], [-.16, .1, -.2], [.16, .1, -.2], [-.24, -.2, .38], [.24, -.2, .38], [-.22, .12, .38], [.22, .12, .38]]);
    g.color(...GOLD); g.metalness(.85); g.roughness(.3);
    g.hull([[-.18, -.2, -.2], [.18, -.2, -.2], [-.16, .1, -.2], [.16, .1, -.2], [0, -.14, -.5], [0, .04, -.47]]);
    g.box([-.25, .09, -.18], [-.22, .13, .38], .008); g.box([.22, .09, -.18], [.25, .13, .38], .008);
    // the sail-vane: a tall swept fin of bronze with a gold edge
    g.color(...BRONZE); g.metalness(.7); g.hull([[-.02, .1, -.05], [.02, .1, -.05], [-.02, .1, .3], [.02, .1, .3], [-.01, .44, .22], [.01, .44, .22], [-.01, .44, .3], [.01, .44, .3]]);
    g.color(...GOLD); g.box([-.012, .1, -.06], [.012, .12, .31], .004);
    // bridge and its lit band
    g.color(...DARK); g.box([-.1, .1, .2], [.1, .2, .36], .015);
    g.save(); g.emissive(.85, .12, 70, 2.8); g.box([-.09, .15, .195], [.09, .17, .2]); g.restore();
    g.color(...DARK); g.box([-.22, -.18, .36], [.22, .1, .44], .02);
    g.color(...BRONZE); g.cylinder([0, -.05, .43], [0, -.05, .47], .09, .1, 14);
    g.save(); g.emissive(.82, .16, 70, 5.5); g.cylinder([0, -.05, .47], [0, -.05, .49], .075, .065, 14); g.restore();
  });
}
