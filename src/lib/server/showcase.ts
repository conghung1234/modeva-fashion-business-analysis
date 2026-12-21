import "server-only";
import { Long } from "mongodb";
import { getDatabase } from "../../../database/client";
import { publicAssets } from "../assets";

export type ShowcaseProduct = { id: string; name: string; description: string; priceVnd: string; sizes: string[]; image: string; panel: 0 | 1 | 2; alt: string };
export type Showcase = { state: "ready"; products: ShowcaseProduct[] } | { state: "unavailable"; products: [] };

export async function loadShowcase(): Promise<Showcase> {
  try {
    const db = await getDatabase();
    const products = await db.collection("products").find({ state: "published", evidenceType: "simulated" }, {
      projection: { name: 1, description: 1, media: 1 },
    }).sort({ _id: 1 }).limit(6).toArray();
    const result: ShowcaseProduct[] = [];
    for (const product of products) {
      const media = product.media?.find((item: { state: string }) => item.state === "published");
      const asset = media && publicAssets[media.assetKey];
      if (!asset) throw new Error("PUBLIC_ASSET_NOT_REGISTERED");
      const skus = await db.collection("skus").find({ productId: product._id, state: "active" }, {
        projection: { currentPriceVnd: 1, sizeCode: 1 },
      }).sort({ currentPriceVnd: 1, code: 1 }).limit(20).toArray();
      if (!skus.length || !Long.isLong(skus[0].currentPriceVnd)) throw new Error("PRODUCT_PRICE_UNAVAILABLE");
      result.push({ id: product._id.toHexString(), name: product.name, description: product.description,
        priceVnd: skus[0].currentPriceVnd.toString(), sizes: [...new Set(skus.map((sku) => String(sku.sizeCode)))],
        image: asset.src, panel: asset.panel, alt: media.alt });
    }
    return { state: "ready", products: result };
  } catch { return { state: "unavailable", products: [] }; }
}
