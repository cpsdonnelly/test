// Evidence, not a network feature. For the specific epoch 210 mixed run only.
// 100 matchups x 5 seeds, alternating Normal and the stock profile. The
// opponent is frozen {}, while the candidate tag belongs to rec.side alone.
export function pilotIdentity(rec){
 const m=/^sharp2m4545-(\d+)\/(\d+)\/([^/]+,[^/]+)\/([0-4])$/.exec(rec.key)
 if(!m||rec.rules!==210||rec.code!=='fafde603f62f'||+m[2]>=100||+m[1]>=1000||![0,1].includes(rec.side)||!Array.isArray(rec.minds)||rec.minds.length!==2||!/^[0-9a-f]{10}$/.test(rec.weights??''))throw Error('not a Sharp 210 mixed fixture: '+rec.key)
 const opponent=(+m[2]*5+Number(m[4]))%2?'sharp':'heur'
 if(rec.minds[rec.side]!=='sharp'||rec.minds[1-rec.side]!==opponent)throw Error('pilot schedule mismatch: '+rec.key+' side '+rec.side)
 const teams=['normal','normal'];teams[rec.side]='candidate';if(opponent==='sharp')teams[1-rec.side]='stock'
 return {key:rec.key,side:rec.side,candidateWeights:rec.weights,teams}
}
