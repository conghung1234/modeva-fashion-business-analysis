import { requirePageAccount } from "@/lib/server/account-pages";
import { pageCart } from "@/lib/server/cart";
import { getDatabase } from "../../../database/client";
import { objectId } from "../../../database/account-service";
import { CartManager, type CartLabel } from "@/components/cart-manager";
export const dynamic="force-dynamic";
export default async function CartPage(){
  await requirePageAccount();
  const {cart,error,accountCart}=await pageCart();const labels:CartLabel[]=[];
  if(cart){const db=await getDatabase();for(const l of cart.lines){const sku=await db.collection("skus").findOne({_id:objectId(l.skuId)});const p=sku&&await db.collection("products").findOne({_id:sku.productId});if(sku)labels.push({skuId:l.skuId,code:String(sku.code),name:p?String(p.name):"Mẫu trong giỏ",size:String(sku.sizeCode),color:String(sku.colorCode)});}}
  return <section className="container catalogue-page cart-page"><div className="catalogue-heading"><p className="eyebrow">MODEVA / YOUR SELECTION</p><h1>Chọn kỹ.<br/><em>Vừa đủ cho bạn.</em></h1><p>Giỏ nháp và một bản xem giá rõ ràng, trước khi quyết định.</p><span className="badge">Môi trường mô phỏng · chưa mở bán</span></div><CartManager initial={cart} labels={labels} initialError={error} accountCart={accountCart}/></section>;
}
