// A gas giant sunk in the table: banded in puffin orange and Tyrian purple, lit from the sun's side, a thin
// sulfur rim of atmosphere. Ships may not fly into it, and it blocks a line of fire.
export const schema = "bool";
export const local = true;
const N = 48, M = 24;
export function mesh(m) {
  const P = (i, j) => { const a = (i / N) * 6.2832, b = (j / M) * 3.1416; return [.5 * Math.sin(b) * Math.cos(a), .5 * Math.cos(b), .5 * Math.sin(b) * Math.sin(a)]; };
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1);
    m.vertex(...a); m.vertex(...b); m.vertex(...c); m.vertex(...a); m.vertex(...c); m.vertex(...d);
  }
}
export const shader = `
struct VertexOutput { at: vec3f, local: vec3f, tone: vec3f }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput { var c: VertexOutput; c.at = toWorld(v.at, k); c.local = v.at * 2.; c.tone = tint(k); return c; }
fn pn(x: f32) -> f32 { return fract(sin(x * 91.7) * 4375.5); }
fn fragment(c: VertexOutput) -> vec4f {
  let n = normalize(c.local);
  let lat = n.y + .06 * sin(n.x * 9. + n.z * 4.) + .03 * sin(n.z * 23.);
  let band = .5 + .5 * sin(lat * 19.) * .7 + .3 * sin(lat * 47. + 1.);
  let tn = c.tone; let grey = max(tn.r, max(tn.g, tn.b)) - min(tn.r, min(tn.g, tn.b)) < .08;
  var col = mix(vec3f(.16, .02, .12), vec3f(.75, .26, .05), band);
  if (dot(tn, vec3f(1.)) > .05) { col = mix(tn * .18, tn * 1.1, band); }
  if (grey) { let cr = pn(floor(n.x * 9.) + floor(n.y * 9.) * 7. + floor(n.z * 9.) * 13.); col = vec3f(.32, .3, .29) * (.75 + .3 * cr) * (1. - .35 * smoothstep(.3, .1, length(fract(n.xz * 4.5) - .5))); }
  col = mix(col, vec3f(.9, .7, .2), smoothstep(.85, 1., band) * .4);
  let spot = length(vec2f(n.x - .35, (n.y + .25) * 1.6)); col = mix(col, vec3f(.55, .08, .05), smoothstep(.16, .1, spot));
  let sun = sunDirection(); let l = max(dot(n, normalize(sun)), 0.);
  let rim = pow(1. - abs(dot(n, normalize(camera.at - c.at))), 3.);
  return vec4f(tonemap(col * (.03 + 1.6 * l) + vec3f(1., .75, .2) * rim * (.15 + .8 * l)), 1.);
}
`;
