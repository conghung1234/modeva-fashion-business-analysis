import "server-only";
import {getDatabase} from "../../../database/client";
import {publicSearch} from "./catalogue";
import {publicAssets} from "../assets";
import type {CollectionChoice,CollectionSelections} from "../collection-ui";

export async function loadCollectionSelections():Promise<CollectionSelections>{
 const empty=():CollectionChoice=>({categoryId:null,items:[]});
 try{
  const db=await getDatabase();
  const load=async(slug:string,limit:number,excludeSlug?:string):Promise<CollectionChoice>=>{
   const category=await db.collection("categories").findOne({slug,state:"published"},{projection:{_id:1}});
   if(!category)return empty();
   const excluded=excludeSlug?await db.collection("categories").findOne({slug:excludeSlug,state:"published"},{projection:{_id:1}}):null;
   const categoryId=category._id.toHexString(),items:Awaited<ReturnType<typeof publicSearch>>["items"]=[];
   let cursor:string|null=null;
   do{
    const result:Awaited<ReturnType<typeof publicSearch>>=await publicSearch(new URLSearchParams({categoryId,limit:"50",sort:"name_asc",...(cursor?{cursor}:{})}));
    items.push(...result.items.filter(p=>!excluded||!p.categoryIds.includes(excluded._id.toHexString())));cursor=result.nextCursor;
   }while(cursor&&items.length<limit);
   return{categoryId,items:items.slice(0,limit).map(p=>{
    if(!("media" in p)||!p.media.length)throw new Error("PUBLIC_MEDIA_REQUIRED");
    const media=p.media[0],asset=publicAssets[media.assetKey],prices=p.skus.flatMap(s=>"priceVnd" in s&&typeof s.priceVnd==="string"?[s.priceVnd]:[]);
    if(!asset||!prices.length||prices.length!==p.skus.length)throw new Error("PUBLIC_VARIANTS_REQUIRED");
    return{id:p.id,name:p.name,priceVnd:prices.reduce((price,value)=>BigInt(value)<BigInt(price)?value:price),image:asset.src,panel:asset.panel,alt:media.alt};
   })};
  };
  const [men,women,onesies]=await Promise.all([load("thoi-trang-nam",8,"thoi-trang-nu"),load("thoi-trang-nu",8,"thoi-trang-nam"),load("bo-lien-than-doc-la",4)]);
  return{state:"ready",men,women,onesies};
 }catch{return{state:"unavailable",men:empty(),women:empty(),onesies:empty()};}
}
