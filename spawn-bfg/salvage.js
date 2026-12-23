/* Drifting wrecks fought over in salvage battles. The numbered fields are stored in saved battles, so they
   keep their names here and the rest of the game asks through these. */
export const isSalvage=t=>!!t.salvage844
export const claimed=t=>t.claim840!=null
export const exposeCore=t=>{if(isSalvage(t))t.core844=true}
export const anchoredHulk=h=>h.old840&&(!isSalvage(h)||!h.core844||claimed(h))
