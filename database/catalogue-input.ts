import { z } from "zod";
import { parseInput, requireCondition } from "./account-input";

const text = (max: number) => z.string().normalize("NFC").trim().min(1).max(max);
export const idInput = z.string().regex(/^[a-f0-9]{24}$/);
const slug = z.string().min(2).max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const code = z.string().min(1).max(20).regex(/^[A-Z0-9_-]+$/);
export const money = z.string().regex(/^(0|[1-9][0-9]{0,11})$/);
const reason = text(500);
const categoryIds = z.array(idInput).min(1).max(8).refine(a => new Set(a).size === a.length);
export const categoryCreate = z.strictObject({ name: text(120), slug, parentId: idInput.nullable(), reason });
export const categoryPatch = categoryCreate.omit({ slug: true }).extend({ state: z.enum(["draft", "published", "retired"]) });
export const productCreate = z.strictObject({ name: text(120), slug, categoryIds, description: z.string().normalize("NFC").max(4000), reason });
export const productPatch = productCreate.omit({ slug: true });
export const reasonInput = z.strictObject({ reason });
export const skuCreate = z.strictObject({ code: z.string().min(3).max(40).regex(/^[A-Z0-9-]+$/), sizeCode: code, colorCode: code, currentPriceVnd: money, reason });
export const skuPatch = z.strictObject({ currentPriceVnd: money, state: z.enum(["active", "not_for_sale", "retired"]), reason });
export const mediaInput = z.strictObject({ assetKey: text(160), alt: text(200), credit: text(300), rightsRef: text(120), state: z.enum(["draft", "published", "retired"]) });
export const mediaReplace = z.strictObject({ media: z.array(mediaInput).max(6).refine(a => new Set(a.map(m => m.assetKey)).size === a.length), reason });
export const guide = z.strictObject({ rows: z.array(z.strictObject({ sizeCode: code, label: text(80), valueText: z.string().regex(/^(?:[1-9][0-9]?(?:\.[0-9]{1,2})?|[12][0-9]{2}(?:\.[0-9]{1,2})?|300(?:\.0{1,2})?)$/), unit: z.literal("cm") })).min(1).max(200).refine(a => new Set(a.map(r => r.sizeCode)).size <= 20 && new Set(a.map(r => r.label)).size <= 10 && new Set(a.map(r => `${r.sizeCode}:${r.label}`)).size === a.length), method: text(300), creditRef: text(120) });
export const guideReplace = z.strictObject({ sizeGuide: guide, reason });
export const proposalInput = z.strictObject({ productId: idInput.nullable(), proposedName: text(120), proposedSkuCode: z.string().min(1).max(40).nullable(), reason });
export const searchInput = z.strictObject({ q: text(80).optional(), categoryId: idInput.optional(), sizeCode: code.optional(), colorCode: code.optional(), minPriceVnd: money.optional(), maxPriceVnd: money.optional(), sort: z.enum(["name_asc", "price_asc", "price_desc", "newest"]).default("newest"), limit: z.string().regex(/^[1-9][0-9]?$/).transform(Number).refine(v => v <= 50).default(20), cursor: z.string().max(2048).optional() }).refine(v => !v.minPriceVnd || !v.maxPriceVnd || BigInt(v.minPriceVnd) <= BigInt(v.maxPriceVnd));
export type Search = z.infer<typeof searchInput>;
export function parseSearch(params: URLSearchParams) {
  requireCondition([...params.keys()].every(k => params.getAll(k).length === 1), 400, "BAD_REQUEST");
  return parseInput(searchInput, Object.fromEntries(params));
}

export const publicationInput = z.strictObject({ policyKey: z.enum(["shipping", "returns", "contact", "about"]), title: text(120), contentText: text(10000), sourceRef: text(120), reason });
