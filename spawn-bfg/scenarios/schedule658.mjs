const schedule={101:[['chaos',1,'One'],['chaos',2,'Two'],['imperial',2,'Baruch'],['chaos',3,'Bale'],['imperial',4,'Sankara']],79:[['tau',2,'Likei']],107:[['imperial',5,'Reserves']],171:[['eldar',4,'Corsairs']],174:[['tau',5,'Patrol']],184:[['defender',2,'Rearguard']]}
export function schedule658(sheet,turn,side){return (schedule[sheet]||[]).filter(([s,t])=>s===side&&t===turn).map(a=>a[2])}
