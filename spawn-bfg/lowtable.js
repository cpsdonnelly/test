// The low-orbit table (Planetary Assault, core s.39): a table of its own, framed alone by the camera, 45 x 120cm, its far long edge the
// planet's edge. Dark void with a faint grid, then a burning band of atmosphere and the planet's curved face beyond it.
export const schema = "bool";
export const local = true;
export function mesh(m) {
  m.vertex(-.5, 0, -.5); m.vertex(.5, 0, -.5); m.vertex(.5, 0, .5);
  m.vertex(-.5, 0, -.5); m.vertex(.5, 0, .5); m.vertex(-.5, 0, .5);
}
export const shader = `
struct VertexOutput { at: vec3f }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput { var c: VertexOutput; c.at = toWorld(v.at, k); return c; }
fn fragment(c: VertexOutput) -> vec4f { return orbitMat(c.at); }
fn orbitMat(p:vec3f) -> vec4f {
  let x0 = 16.; let x1 = 20.5;    // x0, x1: game.js LO (HW + 7, 45cm deep)
  var col = vec3f(.035, .03, .07);
  let g = abs(fract(p.xz + .5) - .5);
  let line = 1. - smoothstep(0., .03, min(g.x, g.y));
  col += vec3f(.05, .06, .12) * line;
  // its frame: a gilt rim on the near edges, as the main table has, so it reads as a second table
  let rim = min(min(p.x - (x0 - .4), 6. - abs(p.z)), 99.);
  col += vec3f(1.2, .7, .25) * (1. - smoothstep(0., .04, abs(rim))) + vec3f(.3, .15, .04) * exp(-max(rim, 0.) * 6.);
  let d = x1 - p.x;
  // the pull of the world: a warm haze rising toward the planet edge, and the 30cm assault line (XR)
  col += vec3f(.16, .07, .02) * exp(-max(d, 0.) * 1.3);
  col += vec3f(.5, .35, .08) * (1. - smoothstep(0., .03, abs(d - 3.))) * step(0., d) * (.5 + .5 * step(.5, fract(p.z * 2.)));
  col += vec3f(.4, .4, .5) * (1. - smoothstep(0., .03, abs(p.x - x0)));
  if (d < 0.) {
    let e = -d;
    let curve = e + p.z * p.z * .012;
    col = mix(vec3f(1.4, .7, .2), vec3f(.09, .05, .03), smoothstep(0., .25, curve));
    col += vec3f(.05, .03, .015) * sin(p.z * 3.1 + e * 7.) * smoothstep(.2, .6, curve);
    col += vec3f(.25, .2, .9) * .4 * exp(-curve * 9.);
  }
  return vec4f(col, 1.);
}
`;
