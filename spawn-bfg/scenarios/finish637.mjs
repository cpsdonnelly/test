// Paired review runs, deliberately independent of the training process.
import {load636} from './load636.mjs'
import {fight635} from './auto635.mjs'
export async function run637(id,config,seed){
 const random=Math.random,api=await load636(config.table);let state=seed>>>0
 try{Math.random=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);return await fight635(api,id,config)}finally{Math.random=random}
}
