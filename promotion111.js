// XR 15 §3, listed benefits are totals, not cumulative.
const tables={
mechanicus:[["Explorator Techpriest", "Ld7, 1 re-roll"], ["Magos Errant", "Ld8, 1 re-roll, +1 Max Gifts"], ["Magos Explorator", "Ld8, 2 re-rolls, +1 Max Gifts"], ["Aspiring Archmagos", "Ld9, 2 re-rolls, +1 Max Gifts"], ["Archmagos Explorator", "Ld9, 3 re-rolls, +1 Max Gifts"], ["Archmagos Veneratus", "Ld10, 3 re-rolls, +2 Max Gifts"]],
eldar:[["Captain", "1 re-roll"], ["Lord", "+1Ld, 1 re-roll"], ["Shadow Lord / Mariner Lord", "+1Ld, 2 re-rolls"], ["Prince / Admiral", "+2Ld, 2 re-rolls"], ["Shadow Prince / High Admiral", "+2Ld, 3 re-rolls"], ["Dragon Prince / Autarch", "+2Ld, 4 re-rolls"]],
chaos:[["Chaos Champion", "Ld8, 1 re-roll"], ["Exalted Chaos Champion", "Ld8, 1 re-roll, 1 Mark of Chaos"], ["Tyrant", "Ld9, 1 re-roll, 1 Mark of Chaos"], ["Chaos Lord", "Ld9, 1 re-roll, 2 Marks of Chaos"], ["Overlord", "Ld10, 1 re-roll, 2 Marks of Chaos"], ["Warmaster", "Ld10, 1 re-roll, 3 Marks of Chaos"]],
imperial:[["Commander", "Ld8, 1 re-roll"], ["Battle Group Commander", "Ld8, 2 re-rolls"], ["Subsector Commander", "Ld9, 2 re-rolls"], ["Admiral", "Ld9, 3 re-rolls"], ["Fleet Admiral", "Ld10, 3 re-rolls"], ["Solar Admiral", "Ld10, 4 re-rolls"]],
darkeldar:[["Kabal Captain", "1 re-roll"], ["Trueborn Captain", "+1Ld, 1 re-roll"], ["Dracon", "+1Ld, 2 re-rolls"], ["Hierarch", "+2Ld, 2 re-rolls"], ["Archon", "+2Ld, 2 re-rolls, 1 Dracon"], ["Dread Archon", "+2Ld, 2 re-rolls, 2 Dracons"]],
inquisition:[["Inquisitorial Acolyte", "Ld8, 1 re-roll"], ["Inquisitor Ordinary", "Ld9, 1 re-roll"], ["High Inquisitor", "Ld9, 1 re-roll, 1 appeal re-roll"], ["Lord Inquisitor", "Ld10, 1 re-roll, 1 appeal re-roll"], ["Master Inquisitor", "Ld10, 2 re-rolls, 1 appeal re-roll"], ["Grandmaster Inquisitor", "Ld10, 3 re-rolls, 1 appeal re-roll"]],
necrons:[["Immortal", "Ld8, 1 re-roll"], ["Cryptek", "Ld8, 2 re-rolls"], ["Necron Lord", "Ld9, 2 re-rolls"], ["Nemesor", "Ld9, 2 re-rolls, Nightmare Field"], ["Overlord", "Ld10, 2 re-rolls, Nightmare Field"], ["Phaeron", "Ld10, 3 re-rolls, Nightmare Field"]],
marines:[["Company Champion", "Ld8, 1 re-roll"], ["Veteran Sergeant", "Ld8, 2 re-rolls"], ["Lieutenant", "Ld9, 2 re-rolls"], ["Captain", "Ld9, 2 re-rolls, Honour Guard"], ["Hero of the Chapter", "Ld10, 2 re-rolls, Honour Guard"], ["Master of the Fleet", "Ld10, 3 re-rolls, Terminator Honour Guard"]],
orks:[["Nob", "1 re-roll"], ["Big Nob", "1 re-roll, 1 Kustom Upgrade"], ["Big Mek / Warboss / Freebooter", "2 re-rolls, 1 Kustom Upgrade"], ["Big Boss", "2 re-rolls, 2 Kustom Upgrades"], ["Mega Boss", "2 re-rolls, 3 Kustom Upgrades"], ["Warlord", "3 re-rolls, 3 Kustom Upgrades"]],
rogue:[["Bond-Captain", "Ld8, 1 re-roll"], ["Veteran Captain", "Ld8, 1 re-roll, +2 Fortune"], ["Lord Captain", "Ld9, 1 re-roll, +2 Fortune"], ["Venerable Lord Captain", "Ld9, 1 re-roll, +4 Fortune"], ["Commodore", "Ld10, 1 re-roll, +4 Fortune"], ["Legendary Commodore", "Ld10, 1 re-roll, +6 Fortune"]],
tau:[["Kor'el", "Ld8, 1 re-roll"], ["Honoured Kor'el", "Ld8, 2 re-rolls"], ["Kor'O'saal", "Ld9, 2 re-rolls"], ["Kor'O", "Ld9, 2 re-rolls, 1 Crew Skill"], ["High Kor'O", "Ld10, 2 re-rolls, 1 Crew Skill"], ["Supreme Kor'O", "Ld10, 2 re-rolls, 2 Crew Skills"]],
tyranids:[["Minor Synapse Node", "Ld7, 30cm Synapse"], ["Adult Synapse Node", "Ld8, 30cm Synapse"], ["Major Synapse Node", "Ld8, 45cm Synapse"], ["Evolved Synapse Node", "Ld8, 45cm Synapse, 1 re-roll"], ["Alpha Synapse Node", "Ld9, 45cm Synapse, 1 re-roll"], ["Omega Synapse Node", "Ld10, 60cm Synapse, 1 re-roll"]],
}
export function promote111(f,renown,list){
 const tier=[6,11,21,31,51].filter(x=>renown>=x).length,[name,benefits]=(tables[f]||tables.imperial)[tier],titles=name.split(' / ')
 const n=re=>Number(benefits.match(re)?.[1]||0)
 return {career:true,tier,title:f==='orks'?name:titles[Number(list==='craftworld')]||titles[0],benefits,ld:n(/Ld(\d+)/),add:n(/(\d+)Ld/),rerolls:n(/(\d+) re-roll/),syn:n(/(\d+)cm/),fortune:n(/(\d+) Fortune/),pts:0}
}
