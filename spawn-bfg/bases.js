// XR core, Base sizes. Use fitted starting values, never lost hits or depleted shields.
export function footprint(h,fields=false){return h.shields>=3||(h.maxHp??h.max??h.hp)>10||(fields&&!h.escort) ? .30:.16}
