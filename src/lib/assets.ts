// Stable asset keys preserve existing catalogue records; presentation uses the selected brand release.
export const fashionAsset = "/media/everyday-collection.png";
export const fashionCredit = "MODEVA / OpenAI imagegen · Everyday collection";
export const fashionRights = "MODEVA-AI-TRIPTYCH-01";
export const publicAssets: Record<string, { src: string; panel: number }> = {
  "SIM-LINEN-01": { src: fashionAsset, panel: 1 },
  "SIM-COTTON-01": { src: fashionAsset, panel: 2 },
};
export const imageAtlases:Record<string,{columns:number;rows:number;cellAspect:number}>={};
for(const key of ["shirts","tees","knitwear","outerwear","trousers","skirts","dresses","denim"]){
 const src=`/media/demo/${key}.png`;imageAtlases[src]={columns:4,rows:2,cellAspect:.75};
 for(let panel=0;panel<8;panel++)publicAssets[`DEMO-${key.toUpperCase()}-${panel+1}`]={src,panel};
}
export function atlasTile(src:string,panel:number){const atlas=imageAtlases[src];if(!atlas)return null;if(!Number.isInteger(panel)||panel<0||panel>=atlas.columns*atlas.rows)throw new Error("INVALID_ATLAS_TILE");return{...atlas,column:panel%atlas.columns,row:Math.floor(panel/atlas.columns)};}
for(const key of ["men-shirts","men-tees","men-trousers","men-jackets","men-active","women-blouses","women-dresses","women-skirts","women-trousers","women-layers","onesies-heroes","onesies-creatures"]){
 const src=`/media/collections/${key}.png`;imageAtlases[src]={columns:3,rows:3,cellAspect:1};
 for(let panel=0;panel<(key.startsWith("onesies-")?5:9);panel++)publicAssets[`COLL-${key.toUpperCase()}-${panel+1}`]={src,panel};
}
