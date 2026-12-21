import { z } from "zod";
const reason=z.string().transform(x=>x.normalize("NFC").trim()).pipe(z.string().min(1).max(500));
export const orderStageInput=z.strictObject({reason});
export const orderHandoffInput=z.strictObject({receiverUserId:z.string().regex(/^[a-f0-9]{24}$/),nextAction:reason.pipe(z.string().max(300)),reason});
