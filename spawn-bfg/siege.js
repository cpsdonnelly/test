/* The Siege, BFG Magazine 9 p.22-23. XR lets any race's fleet field the dormant Blackstone; the awakened one is Chaos's, a star fort its own list's. */
export const siegeForts=(chaos,star)=>['dormant490',...(chaos?['blackstone']:[]),...(star?[star]:[])]
export const isStarFort=cls=>/304$/.test(cls)
/* A Blackstone cannot brace, so its fleet comes in two groups, the second on turn two; a star fort's comes in five from turn one. */
export const siegeGroups=cls=>isStarFort(cls)?5:2
export const firstRelief=cls=>isStarFort(cls)?1:2
/* D6 x 10 for each 500 points of attackers or part of it, plus up to a quarter of the fleet left unspent. */
export const siegePoints=(die,foe,total,spare)=>die*10*Math.ceil(foe/500)+Math.max(0,Math.min(Math.floor(total/4),spare))
export const siegeClear=6
/* Open points along an edge, all of them clear of the enemy. */
export const openSlots=(slots,foes,gap=siegeClear)=>slots.filter(p=>foes.every(f=>Math.hypot(f.x-p.x,f.z-p.z)>=gap))
