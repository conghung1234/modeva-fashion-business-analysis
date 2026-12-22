import { type Db,type ClientSession } from "mongodb";
import type { OrderContext } from "./checkout";
import { objectId } from "./account-service";
import { requireCondition } from "./account-input";
import { afterSource } from "./aftersales-policy";
import { afterCase,afterOrder,afterOperationView } from "./aftersales-core";
import { refundAccess } from "./refunds";
import { returnDocument,physicalPermission } from "./return-stock";
export async function readAfterOperation(db:Db,ctx:OrderContext,id:string,s?:ClientSession){const op=await db.collection("operations").findOne({_id:objectId(id),sourceRef:{$in:[`${afterSource}:command`,`${afterSource}:refund-intent`]}},{session:s});requireCondition(op,404,"NOT_FOUND");const saved=JSON.parse(op.inputSnapshot),action=saved.action as string;
 if(op.sourceRef===`${afterSource}:refund-intent`){await refundAccess(db,ctx,saved.refundId,"refund.execute_mock",s);}
 else if(action.startsWith("return.stock.")){if(action==="return.stock.create")await physicalPermission(db,ctx,saved.input.returnCaseId,false,s);else await returnDocument(db,ctx,saved.target,s,["return.stock.accept","return.stock.qualify"].includes(action));}
 else if(action==="return.request")await afterOrder(db,ctx,op.orderId.toHexString(),"return.request",s);
 else if(action==="return.choice")await afterCase(db,ctx,saved.target,"exchange.record_choice",s);
 else if(action==="return.assess")await afterCase(db,ctx,saved.target,"return.assess_eligibility",s);
 else if(action==="refund.request")await afterCase(db,ctx,saved.target,"refund.request",s);
 else if(action==="refund.propose")await refundAccess(db,ctx,op.resultRef.slice(7),"refund.request",s);
 else if(["refund.approve","refund.execute","refund.lookup"].includes(action))await refundAccess(db,ctx,saved.target,action==="refund.approve"?"refund.approve":"refund.execute_mock",s);
 else requireCondition(false,404,"NOT_FOUND");return afterOperationView(op);
}
