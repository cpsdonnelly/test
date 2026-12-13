// Each captain carries only their own locked orders. Resume requires a matching active rival.
export const local=['route']
export const schema={route:'u8',startElo:'u32',infected:'bool',map109:'u32',vote109:'u8',role109:'u8',privateMatch:'bool',list:'u8',salt:'u32',foe:'u32',since:'f32',orders:'u16[80]',count:'u8',side:'u8',fit:'u8[11]'}
