import { describe, it, expect } from "vitest";
import { Long } from "mongodb";
import { replaceCart, couponCart, quoteCart } from "../../database/cart-input";
import { allocate, discountAmount, money } from "../../database/pricing";
const skuId = "300000000000000000000001";
describe("cart contracts and integer price decisions", () => {
  it("bounds the cart without accepting client prices, duplicate SKUs or fractional quantities", () => {
    expect(replaceCart.safeParse({ lines: [] }).success).toBe(true);
    for (const lines of [[{ skuId, qty: 0 }], [{ skuId, qty: 100 }], [{ skuId, qty: 1.5 }], [{ skuId, qty: 1, unitPriceVnd: "1" }], [{ skuId, qty: 1 }, { skuId, qty: 2 }], Array.from({length:21},(_,i)=>({skuId:i.toString(16).padStart(24,"0"),qty:1}))]) expect(replaceCart.safeParse({ lines }).success).toBe(false);
    expect(couponCart.safeParse({ couponCode: "SIM-10" }).success).toBe(true); expect(couponCart.safeParse({ couponCode: " sim-10 " }).success).toBe(false);
  });
  it("requires a delivery address/phone and keeps COD delivery separate and rejects POS-only cash in web carts", () => {
    expect(quoteCart.safeParse({ fulfillmentMode:"pickup",address:null,method:"online_mock" }).success).toBe(true);
    for (const x of [{fulfillmentMode:"pickup",address:null,method:"cash"},{fulfillmentMode:"delivery",address:null,method:"cod"},{fulfillmentMode:"pickup",address:null,method:"cod"},{fulfillmentMode:"delivery",address:{recipient:{name:"Mô phỏng",phone:null,email:null},addressText:"Địa chỉ mô phỏng"},method:"online_mock"}]) expect(quoteCart.safeParse(x).success).toBe(false);
  });
  it("rounds half up using integer arithmetic, then caps and clamps", () => {
    const rule={discountMode:"rate",fixedDiscountVnd:null,rateBps:1000,capVnd:Long.fromNumber(40000)};
    expect(discountAmount(500000n,rule)).toBe(40000n); expect(discountAmount(5n,rule)).toBe(1n);
    expect(discountAmount(20n,{...rule,discountMode:"fixed",rateBps:null,fixedDiscountVnd:Long.fromNumber(100)})).toBe(20n);
    expect(()=>discountAmount(20n,{...rule,capVnd:null})).toThrow(); expect(()=>money(1000000000000n)).toThrow();
  });
  it("allocates exactly by largest remainder with a stable line-ID tie break", () => {
    expect([...allocate(2n,[{lineId:"c",basis:1n},{lineId:"b",basis:1n},{lineId:"a",basis:1n}])]).toEqual([["c",0n],["b",1n],["a",1n]]);
    const parts=allocate(40000n,[{lineId:"a",basis:250000n},{lineId:"b",basis:250000n}]); expect([...parts.values()]).toEqual([20000n,20000n]);
    expect([...allocate(0n,[{lineId:"a",basis:0n}]).values()]).toEqual([0n]);
    const big=allocate(999999999998n,[{lineId:"a",basis:499999999999n},{lineId:"b",basis:500000000000n}]); expect([...big.values()].reduce((a,b)=>a+b,0n)).toBe(999999999998n);
  });
});
