// A glowing ball in its thing's color, brighter than white: shells, flashes, sparks, the fire of a dying ship.
export const schema = "f32"; // its strength: how many times white
export const local = true;
const N = 12, M = 8;
export function mesh(m) {
  const P = (i, j) => { const a = (i / N) * 6.2832, b = (j / M) * 3.1416; return [.5 * Math.sin(b) * Math.cos(a), .5 * Math.cos(b), .5 * Math.sin(b) * Math.sin(a)]; };
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1);
    m.vertex(...a); m.vertex(...b); m.vertex(...c); m.vertex(...a); m.vertex(...c); m.vertex(...d);
  }
}
export const shader = `
struct VertexOutput { at: vec3f, glow: vec3f }
fn vertex(v: VertexInput, k: Thing) -> VertexOutput { var c: VertexOutput; c.at = toWorld(v.at, k); c.glow = tint(k) * glowball(k); return c; }
fn fragment(c: VertexOutput) -> vec4f { return vec4f(tonemap(c.glow), 1.); }
`;
