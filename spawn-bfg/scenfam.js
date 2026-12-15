// Family and sub-family (the FFS of the scenario code FFSVV, see scenarios/CODES.md) of each scenario the game has.
// The sharp weights' scenario factor is built as family + sub-family + scenario, so a scenario borrows what its kin learned.
export const SCEN_FAM = {
  fleet: '100', engage: '100', chance: '100', escalation: '102', alien135: '103', clash: '104', clashline: '104', storm: '101',
  bait: '200', surprise136: '200', ambush: '200', parol132: '204',
  blockade: '300', breaker: '300', navigate: '301', daemon131: '303',
  convoy: '400', hidden: '400', gauntlet: '400',
  raid: '500', docks: '500', spaceport: '500', pelu: '502',
  assault: '600', purge: '600', strike: '600', iyanden: '600',
  rear: '800', mach: '800',
  domination: '900', rescue: '900',
}
