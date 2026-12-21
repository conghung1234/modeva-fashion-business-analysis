import { Long, ObjectId, type Document } from "mongodb";
import { commonDocument } from "./common";

export const seedSource = "SIM-P09-01:catalogue-v1";
export const linenId = new ObjectId("200000000000000000000001");
export const cottonId = new ObjectId("200000000000000000000002");
const shirts = new ObjectId("100000000000000000000001");
const essentials = new ObjectId("100000000000000000000002");

export function seedFixtures(): { collection: string; documents: Document[] }[] {
  return [
    { collection: "categories", documents: [
      { ...commonDocument(shirts, seedSource), name: "Sơ mi", slug: "so-mi", parentId: null, state: "published" },
      { ...commonDocument(essentials, seedSource), name: "Thiết yếu", slug: "thiet-yeu", parentId: null, state: "published" },
    ] },
    { collection: "products", documents: [
      { ...commonDocument(linenId, seedSource), name: "Sơ mi linen phom thoải mái", slug: "so-mi-linen-kem", categoryIds: [shirts],
        description: "Sắc kem nhẹ nhàng, phom dáng thoải mái. Sản phẩm và mức giá mô phỏng phục vụ phát triển MODEVA.", state: "published",
        media: [{ assetKey: "SIM-LINEN-01", path: "/media/fashion-triptych.png", alt: "Sơ mi linen màu kem — hình AI minh họa", credit: "MODEVA / OpenAI image_gen, P07-02", rightsRef: "MODEVA-AI-TRIPTYCH-01", state: "published" }], sizeGuide: null },
      { ...commonDocument(cottonId, seedSource), name: "Áo thun cotton cổ tròn", slug: "ao-thun-cotton-den", categoryIds: [essentials],
        description: "Đen nguyên bản, đường nét tối giản cho mỗi ngày. Sản phẩm và mức giá mô phỏng phục vụ phát triển MODEVA.", state: "published",
        media: [{ assetKey: "SIM-COTTON-01", path: "/media/fashion-triptych.png", alt: "Áo thun cotton đen — hình AI minh họa", credit: "MODEVA / OpenAI image_gen, P07-02", rightsRef: "MODEVA-AI-TRIPTYCH-01", state: "published" }], sizeGuide: null },
    ] },
    { collection: "skus", documents: [linSeed("M", 1), linSeed("L", 2), linSeed("XL", 3), cottonSeed("M", 4), cottonSeed("L", 5), cottonSeed("XL", 6)] },
  ];
}

function variant(productId: ObjectId, sizeCode: string, number: number, code: string, colorCode: string, price: string) {
  return { ...commonDocument(new ObjectId(`30000000000000000000000${number}`), seedSource), productId, code, sizeCode, colorCode,
    currentPriceVnd: Long.fromString(price), state: "active" };
}
function linSeed(size: string, number: number) { return variant(linenId, size, number, `SIM-LIN-CRM-${size}`, "CRM", "459000"); }
function cottonSeed(size: string, number: number) { return variant(cottonId, size, number, `SIM-TEE-BLK-${size}`, "BLK", "249000"); }
