// A Tau capital ship (Custodian, Protector, Emissary): a smooth, flattened ochre egg of a hull with a white dorsal
// shell, twin rounded railgun pods on the flanks, a dark keel fin and a ring of blue drives aft. Its box: -z its prow.
import { build, material } from "lib/mesh";
export { attributes } from "lib/mesh";
export const schema = "bool";
export const local = true;
export const shader = material();
const OCHRE = [.48, .09, 68], WHITE = [.76, .02, 85], DARK = [.3, .02, 250], BLUE = [.75, .16, 230];
const EGG = [[0, -.5], [.06, -.47], [.12, -.4], [.17, -.28], [.2, -.1], [.2, .1], [.18, .28], [.14, .4], [.08, .45], [0, .46]];
export function mesh(m) {
  build(m, (g) => {
    g.smooth(1); g.color(...OCHRE); g.roughness(.4); g.metalness(.25);
    g.save(); g.scale(2.1, .7, 1); g.rotate(Math.PI / 2, 0, 0); g.lathe(EGG, 28); g.restore();
    // the white dorsal shell over the forward half
    g.color(...WHITE); g.roughness(.35);
    g.save(); g.translate(0, .06, -.05); g.scale(1.5, .6, .9); g.rotate(Math.PI / 2, 0, 0); g.lathe([[0, -.42], [.08, -.36], [.14, -.22], [.16, 0], [.14, .2], [.08, .3], [0, .32]], 24); g.restore();
    // bridge: a low rounded dome with a lit visor
    g.color(...OCHRE); g.sphere([0, .17, .08], [.07, .05, .1], 16);
    g.save(); g.emissive(.85, .1, 60, 3); g.box([-.05, .18, -.03], [.05, .2, .0], .006); g.restore();
    // railgun pods along the flanks, long barrels to the prow
    for (const s of [-1, 1]) {
      g.color(...WHITE); g.capsule([s * .36, -.01, -.22], [s * .36, -.01, .22], .07, 16);
      g.color(...DARK); g.cylinder([s * .36, -.01, -.42], [s * .36, -.01, -.22], .018, .022, 10);
      g.color(...OCHRE); g.box([s > 0 ? .18 : -.36, -.03, -.06], [s > 0 ? .36 : -.18, .02, .12], .02);
      g.save(); g.emissive(...BLUE, 9); g.cylinder([s * .36, -.01, .27], [s * .36, -.01, .3], .05, .04, 14); g.restore();
    }
    // dark keel fin beneath and panel seams
    g.color(...DARK); g.hull([[-.02, -.08, -.25], [.02, -.08, -.25], [-.02, -.08, .32], [.02, -.08, .32], [0, -.2, .1], [0, -.2, .3]]);
    for (const z of [-.2, .18]) g.box([-.33, .03, z], [.33, .045, z + .012], .004);
    // the drive ring aft
    g.color(...DARK); g.cylinder([0, 0, .4], [0, 0, .46], .14, .16, 20);
    g.save(); g.emissive(...BLUE, 10); g.cylinder([0, 0, .46], [0, 0, .49], .12, .08, 20); g.restore();
  });
}
