import { describe,it,expect } from "vitest";
import { orderHandoffInput,orderStageInput } from "../../database/order-work-input";
describe("order work strict commands",()=>{
 it("requires receiver, next work and reason; rejects client actor/state/price/approval authority",()=>{const v={receiverUserId:"a".repeat(24),nextAction:"Rà nguồn trước xác nhận",reason:"Đổi ca mô phỏng"};expect(orderHandoffInput.parse(v)).toEqual(v);for(const x of[{state:"Confirmed"},{actorId:"a".repeat(24)},{amountVnd:"1"},{approved:true}])expect(orderHandoffInput.safeParse({...v,...x}).success).toBe(false);for(const x of[{receiverUserId:"bad"},{nextAction:" "},{reason:" "},{nextAction:"a".repeat(301)}])expect(orderHandoffInput.safeParse({...v,...x}).success).toBe(false);});
 it("stage actions accept a reason, never an arbitrary target state or simulated money/stock flags",()=>{expect(orderStageInput.parse({reason:"  Đã rà nguồn  "})).toEqual({reason:"Đã rà nguồn"});for(const v of[{}, {reason:" "},{reason:"x",state:"Shipping"},{reason:"x",paid:true},{reason:"x",reserveAgain:true}])expect(orderStageInput.safeParse(v).success).toBe(false);});
});
