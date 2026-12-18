// The look: the void over a gaming table. A hard white-gold star off the table's left lights the hulls and throws
// their shadows; what little else lights them is a cold violet from the nebulae. Glow (engines, lances, fire) goes
// past white and is eased back by `tonemap`.
export const shader = `
const voidLow = vec3f(.006, .004, .012); const voidHigh = vec3f(.001, .001, .004); const nebula = vec3f(.03, .012, .04);
fn environment(direction: vec3f) -> vec3f { return mix(nebula, vec3f(.02, .02, .045), .5 + .5 * direction.y); }
fn sky(direction: vec3f) -> vec3f { return tonemap(mix(voidLow, voidHigh, clamp(direction.y, 0., 1.))); }
struct Lit { color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f }
fn lit(s: Lit) -> vec4f {
  if (s.roughness < 1. || s.metalness != 0.) { return vec4f(tonemap(specular(s.at, s.normal, s.roughness, mix(vec3f(.04), s.color, s.metalness)) + matteOf(s.color * (1. - s.metalness * .7), s.at, s.normal) + s.emissive), 1.); }
  return vec4f(tonemap(matteOf(s.color, s.at, s.normal) + s.emissive), 1.);
}
fn matteOf(color: vec3f, at: vec3f, normal: vec3f) -> vec3f { return color * (sunlight(at, normal) + lamplight(at, normal) + ambient(at, normal) * 2.5 + vec3f(.012, .008, .02)); }
fn pbr(color: vec3f, at: vec3f, normal: vec3f, roughness: f32, metalness: f32, emissive: vec3f) -> vec3f { return lit(Lit(color, at, normal, roughness, metalness, emissive)).rgb; }
fn tonemap(color: vec3f) -> vec3f { let m = max(color.r, max(color.g, color.b)); if (m <= .8) { return color; } let e = exp((.8 - m) / .1); return color * ((1. + .6 * e) / (m + m * e)); }
`;
