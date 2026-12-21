// Allowlist ties each crop to the AI asset already reviewed in P07-02.
export const fashionAsset = "/media/fashion-triptych.png";
export const publicAssets: Record<string, { src: string; panel: 0 | 1 | 2 }> = {
  "SIM-LINEN-01": { src: fashionAsset, panel: 1 },
  "SIM-COTTON-01": { src: fashionAsset, panel: 2 },
};
