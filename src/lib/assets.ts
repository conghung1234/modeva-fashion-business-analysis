// Stable asset keys preserve existing catalogue records; presentation uses the selected brand release.
export const fashionAsset = "/media/everyday-collection.png";
export const fashionCredit = "MODEVA / OpenAI imagegen · Everyday collection";
export const fashionRights = "MODEVA-AI-TRIPTYCH-01";
export const publicAssets: Record<string, { src: string; panel: 0 | 1 | 2 }> = {
  "SIM-LINEN-01": { src: fashionAsset, panel: 1 },
  "SIM-COTTON-01": { src: fashionAsset, panel: 2 },
};
