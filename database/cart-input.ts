import { z } from "zod";
import { contactInput } from "./account-input";
export const emptyCart = z.strictObject({});
const line = z.strictObject({ skuId: z.string().regex(/^[a-f0-9]{24}$/), qty: z.number().int().min(1).max(99) });
export const replaceCart = z.strictObject({ lines: z.array(line).max(20).refine(rows => new Set(rows.map(x => x.skuId)).size === rows.length) });
export const couponCart = z.strictObject({ couponCode: z.string().min(3).max(40).regex(/^[A-Z0-9_-]+$/).nullable() });
export const quoteCart = z.strictObject({ fulfillmentMode: z.enum(["delivery", "pickup"]), address: z.strictObject({ recipient: contactInput, addressText: z.string().trim().min(1).max(300) }).nullable(), method: z.enum(["online_mock", "cod", "cash"]) }).refine(x => x.fulfillmentMode === "delivery" ? x.address !== null && !!x.address.recipient.phone && x.method !== "cash" : x.address === null && x.method === "online_mock");
