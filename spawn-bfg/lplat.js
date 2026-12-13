// An Orbital Defence Laser Platform: the weapons platform's drum, its rim bristling with three great laser barrels.
import { build } from "lib/mesh";
import { platform } from "./wplat.js";
export { attributes } from "lib/mesh";
export { shader } from "./wplat.js";
export const schema = "bool";
export const local = true;
export function mesh(m) { build(m, (g) => platform(g, true)); }
