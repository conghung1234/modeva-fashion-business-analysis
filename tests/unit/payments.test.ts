import { describe,it,expect } from "vitest";
import { paymentInput,mockPaymentEventInput } from "../../database/payment-input";
describe("online mock strict input",()=>{
  it("accepts only the four scenario choices, without client money/status/source authority",()=>{for(const scenarioKey of["SIM-PAY-SUCCESS","SIM-PAY-FAIL","SIM-PAY-UNKNOWN","SIM-PAY-LATE"])expect(paymentInput.safeParse({scenarioKey}).success).toBe(true);for(const extra of[{amountVnd:"1"},{confirmed:true},{economicKey:"a"},{role:"Admin"}])expect(paymentInput.safeParse({scenarioKey:"SIM-PAY-SUCCESS",...extra}).success).toBe(false);expect(paymentInput.safeParse({scenarioKey:"real"}).success).toBe(false);});
  it("restricts ingress to payment refs and nullable sourced time, without caller outcomes",()=>{const v={sourceKind:"payment",intentOperationId:"a".repeat(24),scenarioEventRef:"capture",sourceEventRef:"SIM:event",occurredAt:null};expect(mockPaymentEventInput.safeParse(v).success).toBe(true);for(const extra of[{sourceKind:"refund"},{amountVnd:"250000"},{sourceResult:"confirmed"},{occurredAt:"yesterday"}])expect(mockPaymentEventInput.safeParse({...v,...extra}).success).toBe(false);});
});
