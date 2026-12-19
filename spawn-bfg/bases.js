// XR core, Base sizes. Use fitted starting values, never lost hits or depleted shields.
export function footprint(h,fields=false){if(h.markerRadius)return h.markerRadius;return h.cls==="cit499"||h.premium499===200||h.cls==="haven292"||h.spire290&&h.holo||h.shields>=3||(h.maxHp??h.max??h.hp)>10||(fields&&!h.escort) ? .30:.16}
