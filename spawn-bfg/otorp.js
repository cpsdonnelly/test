// An Orbital Torpedo Launcher: the weapons platform's drum with torpedo tubes round its rim.
import { build } from "lib/mesh";
import { platform } from "./wplat.js";
export { attributes } from "lib/mesh";
export { shader } from "./wplat.js";
export const schema = "bool";
export const local = true;
export function mesh(m) { build(m, (g) => platform(g, false)); }
