"use client";
import { useEffect,useRef,useState } from "react";
import Link from "next/link";
import type { QuoteView } from "../../database/cart";
import type { CheckoutOperation } from "../../database/checkout";
import { accountFetch,ApiError } from "./account-api";
import { AccountFeedback } from "./account-feedback";
type Intent={quoteId:string;cartId:string;key:string};
const storageKey="modeva.checkout.pending.v1";
export function useCheckout(){
  const[pending,setPending]=useState<Intent|null>(null),[ready,setReady]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState<ApiError|null>(null);const current=useRef<Intent|null>(null),running=useRef(false);
  useEffect(()=>{try{const raw=sessionStorage.getItem(storageKey);if(raw){const i=JSON.parse(raw);if(/^[a-f0-9]{24}$/.test(i.quoteId??"")&&/^[a-f0-9]{24}$/.test(i.cartId??"")&&/^[A-Za-z0-9_-]{8,100}$/.test(i.key??"")){current.current=i;setPending(i);}else sessionStorage.removeItem(storageKey);}}catch{setError(new ApiError("Chưa đọc được ý định đặt hàng đã lưu trong phiên. Vui lòng kiểm tra lưu trữ của trình duyệt."));}finally{setReady(true);}},[]);
  async function send(quote?:QuoteView){
    if(running.current||!ready)return;running.current=true;setBusy(true);setError(null);let committed=false;
    try{
      const i=current.current??(quote?{quoteId:quote.id,cartId:quote.contextId,key:crypto.randomUUID()}:null);if(!i)throw new ApiError("Chưa có ý định đặt hàng để tra.");
      // Persist only non-secret references/key before dispatch. Never persist address, proof or credentials here.
      sessionStorage.setItem(storageKey,JSON.stringify(i));current.current=i;setPending(i);
      const op=await accountFetch<CheckoutOperation>("checkouts",{method:"POST",headers:{"Idempotency-Key":i.key},body:JSON.stringify({quoteId:i.quoteId,consent:true})});
      if(op.state!=="succeeded"||op.resultType!=="order"||!op.resultId)throw new ApiError("Đơn đang được xác minh. Giữ cùng ý định và kiểm tra lại.");
      committed=true;await accountFetch(`orders/${op.resultId}`);try{sessionStorage.removeItem(storageKey);}catch{/* The known order remains recoverable by the same intent if browser storage cannot be cleared. */}current.current=null;setPending(null);window.location.assign(`/don-hang/${op.resultId}`);
    }catch(e){const next=e instanceof ApiError?e:new ApiError("Chưa kiểm tra được kết quả đặt hàng. Giữ trang và thử lại cùng lần đặt.");
      if(!committed&&["QUOTE_EXPIRED","QUOTE_CHANGED","QUOTE_CONSUMED","COUPON_CHANGED","INSUFFICIENT_STOCK","COVERAGE_REQUIRED","PRECONDITION_FAILED","CATALOGUE_CHANGED"].includes(next.code)){try{sessionStorage.removeItem(storageKey);}catch{/* A retained no-effect intent is safe to retry. */}current.current=null;setPending(null);}setError(next);
    }finally{running.current=false;setBusy(false);}
  }
  return{pending,ready,busy,error,send,locked:!ready||busy||!!pending};
}
export type CheckoutState=ReturnType<typeof useCheckout>;
export function CheckoutRecovery({checkout}:{checkout:CheckoutState}){return <>{checkout.pending&&<section className="panel" aria-label="Khôi phục lần đặt hàng"><h2>Kiểm tra lần đặt trước.</h2><p>Có ý định đặt hàng chưa được xác minh xong. Giữ nguyên cửa sổ này; kiểm tra lại sẽ dùng đúng lần đặt và nội dung bạn đã đồng ý.</p><button type="button" className="button button-primary" disabled={checkout.busy} onClick={()=>void checkout.send()}>{checkout.busy?"Đang xác minh…":"Kiểm tra cùng lần đặt"}</button><p><Link href="/don-hang">Xem đơn thuộc phiên hiện hành →</Link></p></section>}<AccountFeedback error={checkout.error}/></>;}
export function CheckoutConsent({quote,expired,checkout}:{quote:QuoteView;expired:boolean;checkout:CheckoutState}){
  const[consent,setConsent]=useState(false);const eligible=["none","eligible"].includes(quote.couponOutcome);
  return <form className="account-form checkout-consent" aria-label="Đồng ý đặt đơn" onSubmit={e=>{e.preventDefault();if(consent&&eligible&&!expired)void checkout.send(quote);}}><fieldset disabled={checkout.locked}><label className="checkbox-label"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/>Tôi đồng ý sản phẩm, số lượng, cách nhận, địa chỉ và tổng dự kiến của báo giá này.</label><p className="muted">Đơn được tiếp nhận sẽ giữ hàng và lượt mã, rồi chờ xác nhận. Đặt đơn chưa có nghĩa là đã thanh toán hoặc giao hàng.</p><button className="button button-primary" disabled={!consent||!eligible||expired}>Đặt đơn thử nghiệm</button></fieldset></form>;
}
