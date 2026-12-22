import { describe,it,expect } from "vitest";
import { investigationInput,conclusionInput } from "../../database/dispute-work";
describe("dispute work strict contracts",()=>{
 it("investigation needs a finding and unique bounded evidence, never actor or state",()=>{const v={finding:"SIM rà nguồn",evidenceRefs:["claim:abc"]};expect(investigationInput.parse(v)).toEqual(v);for(const extra of[{state:"succeeded"},{actorId:"a".repeat(24)},{verified:true}])expect(investigationInput.safeParse({...v,...extra}).success).toBe(false);for(const evidenceRefs of[[],["same","same"],Array.from({length:11},(_,i)=>String(i))])expect(investigationInput.safeParse({...v,evidenceRefs}).success).toBe(false);});
 it("conclusion accepts public text and evidence only; refund, stock and approval flags cannot grant authority",()=>{const v={conclusion:"SIM kết luận",evidenceRefs:["claim:abc","carrier:def"]};expect(conclusionInput.parse(v)).toEqual(v);for(const extra of[{refundPaid:true},{deltaQ:1},{approved:true},{state:"Delivered"}])expect(conclusionInput.safeParse({...v,...extra}).success).toBe(false);expect(conclusionInput.safeParse({...v,conclusion:" "}).success).toBe(false);});
});
