// XR 07:138. Review-only oracle; undefined means do not silently award VP or a win.
import assert from 'node:assert/strict'
function ruling(s){if(s.dead)return 'major attacker';if(s.crippled)return 'marginal attacker';if(s.opposite&&s.hp===s.max)return 'Chaos';return undefined}
for(let hp=0;hp<=14;hp++)for(let opposite of [false,true]){
 const s={max:14,hp,dead:!hp,crippled:hp<=7,opposite}
 const v=ruling(s);assert.equal(v,hp===0?'major attacker':hp<=7?'marginal attacker':hp===14&&opposite?'Chaos':undefined)
}
console.log('30 review states. No printed result for escaping on 8–13 HP.')
