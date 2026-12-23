// The host owns the register. The second command only writes its own dispatch.
export const schema={mode:'u8',chart:'u8',partner:'player',request:'player',epoch:'u32',joinEpoch:'u32',phase:'u8',turn:'u16',command:'u8',site:'u8',lands:'u8[32]',hulls:'u8[6]',order:'u8',stamp:'u32',beat:'u32',result:'u8',winner:'u8',ready:'u32',active:'bool',last:'u8[6]',round:'u8',wins:'u16[2]',claimed:'u32'}
