/* Where a defence minefield may lie. XR support assets, Rulebook p.67: "at least one edge within 15cm of any tabletop
feature". Owner, 2 and 17 Dec: that may be inside a planet's gravity well, and players place their own fields. Units are 10cm. */
export const REACH = 1.5
const EDGE = .02

/* Centre of the field to the edge of the planet: clear of the well where 15cm allows it, else as far out as 15cm goes. */
export const outerGap = (well, long, short) => Math.max(long + EDGE, Math.min(well + long + .08, REACH + short - .01))
export const innerGap = long => long + EDGE

/* Bearings round the planet, the attacker's side first. */
export const bearings = n => Array.from({ length: n }, (_, j) => Math.PI + (j % 2 ? 1 : -1) * Math.ceil(j / 2) * 2 * Math.PI / n)

export function spots(P, long, gap, n, free) {
  return bearings(n).map(a => ({ x: P.x + (P.r + gap) * Math.cos(a), z: (P.z || 0) + (P.r + gap) * Math.sin(a) })).filter(free)
}
