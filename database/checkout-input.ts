import { z } from "zod";
export const checkoutInput = z.strictObject({ quoteId:z.string().regex(/^[a-f0-9]{24}$/),consent:z.literal(true) });
