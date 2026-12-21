import { z } from "zod";
export const paymentInput = z.strictObject({scenarioKey:z.enum(["SIM-PAY-SUCCESS","SIM-PAY-FAIL","SIM-PAY-UNKNOWN","SIM-PAY-LATE"])});
export const mockPaymentEventInput = z.strictObject({sourceKind:z.literal("payment"),intentOperationId:z.string().regex(/^[a-f0-9]{24}$/),scenarioEventRef:z.string().min(1).max(120),sourceEventRef:z.string().regex(/^[A-Za-z0-9:_-]{1,120}$/),occurredAt:z.iso.datetime().nullable()});
