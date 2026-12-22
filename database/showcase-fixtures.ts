import {ObjectId,Long,type Document} from "mongodb";
import {commonDocument} from "./common";
import {seedFixtures} from "./fixtures";
import {demoFamilies,demoColorNames} from "../src/lib/demo-catalogue";
import {fashionCredit,fashionRights} from "../src/lib/assets";
export const showcaseSource="SIM-SHOWCASE-CATALOGUE:1";
const oid=(prefix:string,n:number)=>new ObjectId(prefix+n.toString(16).padStart(22,"0"));
const slug=(s:string)=>s.normalize("NFD").replace(/\p{Diacritic}/gu,"").replaceAll("đ","d").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export function showcaseFixtures(){
 const groups=seedFixtures(),categories=groups.find(x=>x.collection==="categories")!.documents,products=groups.find(x=>x.collection==="products")!.documents,skus=groups.find(x=>x.collection==="skus")!.documents;
 let productNo=0,skuNo=0;
 for(const [f,family]of demoFamilies.entries()){
  const categoryId=f<2?categories[f]._id:oid("11",f);if(f>=2)categories.push({...commonDocument(categoryId,showcaseSource),name:family.category,slug:slug(family.category),parentId:null,state:"published"});
  for(let i=family.start;i<family.start+family.count;i++){
   const id=oid("21",++productNo),primary=family.colors[i],secondary=primary==="CRM"?"NVY":"CRM",price=family.basePrice+(i%4)*30000,assetKey=`DEMO-${family.key.toUpperCase()}-${i+1}`;
   const bottom=["trousers","skirts","denim"].includes(family.key),rows=["M","L"].flatMap((size,index)=>[{sizeCode:size,label:bottom?"Vòng eo":"Vòng ngực",valueText:String((bottom?72:96)+index*4),unit:"cm"},{sizeCode:size,label:"Chiều dài",valueText:String((bottom?90:68)+index*2),unit:"cm"}]);
   products.push({...commonDocument(id,showcaseSource),name:family.names[i],slug:slug(family.names[i]),categoryIds:[categoryId],description:`Thiết kế ${family.category.toLowerCase()} cho nhịp sống mỗi ngày. Ảnh AI minh họa phiên bản màu ${demoColorNames[primary]}. Biến thể và số đo là dữ liệu mô phỏng, không phải thông số hàng thật; màu còn lại chưa có ảnh riêng.`,state:"published",media:[{assetKey,path:`/media/demo/${family.key}.png`,alt:`${family.names[i]}, màu ${demoColorNames[primary]} — ảnh AI minh họa`,credit:fashionCredit,rightsRef:fashionRights,state:"published"}],sizeGuide:{rows,method:"Số đo giả lập để thực hành chọn size; không dùng để mua hàng thật.",creditRef:"SIM-SHOWCASE:measurements-1"}});
   for(const color of [primary,secondary])for(const size of ["M","L"])skus.push({...commonDocument(oid("31",++skuNo),showcaseSource),productId:id,code:`DEMO-${family.key.toUpperCase()}-${i+1}-${color}-${size}`,sizeCode:size,colorCode:color,currentPriceVnd:Long.fromNumber(price),state:"active"});
  }
 }
 return groups as {collection:string;documents:Document[]}[];
}
