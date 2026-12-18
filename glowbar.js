// A beam: a box of light down its -z, in its thing's color. A lance's stroke.
export const schema = "f32";
export const local = true;
export function mesh(m) {
  const q = (a, b, c, d) => { m.vertex(...a); m.vertex(...b); m.vertex(...c); m.vertex(...a); m.vertex(...c); m.vertex(...d); };
  const h = .5;
  q([-h, -h, -h], [h, -h, -h], [h, -h, h], [-h, -h, h]); q([-h, h, -h], [h, h, -h], [h, h, h], [-h, h, h]);
  q([-h, -h, -h], [-h, h, -h], [-h, h, h], [-h, -h, h]); q([h, -h, -h], [h, h, -h], [h, h, h], [h, -h, h]);
  q([-h, -h, -h], [h, -h, -h], [h, h, -h], [-h, h, -h]); q([-h, -h, h], [h, -h, h], [h, h, h], [-h, h, h]);
}
export const shader = `
struct VertexOutput { at: vec3f, glow: vec3f }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput { var c: VertexOutput; c.at = toWorld(v.at, k); c.glow = tint(k) * glowbar(k); return c; }
fn fragment(c: VertexOutput) -> vec4f { return vec4f(tonemap(c.glow), 1.); }
`;
