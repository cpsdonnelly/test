// XR p79. Integer convention of the creator's victory_points.py.
export function fractionVP(points,n){return points>0?Math.max(1,Math.floor(points/n)):0}
export function unitVP(points,n,lost,scattered){return lost>=n?points:lost*2>=n?fractionVP(points,4):scattered?fractionVP(points,10):0}
export function scoreHull79(points,dead,crippled,fled){return dead?points:crippled?fractionVP(points,4):fled?fractionVP(points,10):0}
// The admiral's purchase stays in the unit total while alive. On death,
// split it out BEFORE applying fractions. Never score the same purchase twice.
export function officer79(total,fallen,dead,hurt,fled){return fallen+scoreHull79(Math.max(0,total-fallen),dead,hurt,fled)}
export function squad79(total,fallen,n,lost,fled){return fallen+unitVP(Math.max(0,total-fallen),n,lost,fled)}
