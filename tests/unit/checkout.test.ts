import { describe,it,expect } from "vitest";
import { checkoutInput } from "../../database/checkout-input";
describe("checkout consent boundary",()=>{
  const quoteId="300000000000000000000001";
  it("requires explicit true consent and a canonical server quote reference",()=>{expect(checkoutInput.safeParse({quoteId,consent:true}).success).toBe(true);for(const x of [{quoteId,consent:false},{quoteId},{quoteId:"not-an-id",consent:true},{quoteId,consent:"true"}])expect(checkoutInput.safeParse(x).success).toBe(false);});
  it("rejects every client price, ownership, stock or outcome override",()=>{for(const field of ["totalVnd","paid","ownerUserId","customerId","holdQty","quota","role","state","method","address"])expect(checkoutInput.safeParse({quoteId,consent:true,[field]:"forged"}).success).toBe(false);});
});
