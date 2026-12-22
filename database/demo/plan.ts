export const demoVersion="SIM-DEMO10:1";
export const realDate=Date;
export type DemoState="Pending"|"Confirmed"|"Processing"|"Shipping"|"Delivered"|"Completed"|"Cancelled"|"Returned";
export type DemoOrderPlan={key:string;month:number;slot:number;sequence:number;at:string;state:DemoState;method:"online_mock"|"cod";mode:"pickup"|"delivery";customer:number;qty:number;coupon:number|null;replacementFor:string|null};
export function demoRange(now=new Date()){
 const end=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),1)),start=new Date(Date.UTC(end.getUTCFullYear(),end.getUTCMonth()-6,1));
 if(start<new Date("2026-01-01T00:00:00Z")||end>new Date("2030-01-01T00:00:00Z"))throw new Error("DEMO_RANGE_OUTSIDE_SIMULATED_POLICY_PERIOD");
 return{start:start.toISOString(),end:end.toISOString()};
}
export function demoPlan(startText:string):DemoOrderPlan[]{
 const start=new Date(startText);if(!Number.isFinite(start.getTime())||start.getUTCDate()!==1||start.getUTCHours()!==0||start.getUTCMinutes()!==0||start.getUTCSeconds()!==0||start.getUTCMilliseconds()!==0)throw new Error("DEMO_START_REQUIRED");
 const rows:DemoOrderPlan[]=[];
 for(let month=0;month<6;month++)for(const [position,slot]of[48,49,...Array.from({length:48},(_,i)=>i)].entries()){
  const state:DemoState=slot<4?"Pending":slot<7?"Confirmed":slot<10?"Processing":slot<14?"Shipping":slot<16?"Delivered":slot<44?"Completed":slot<48?"Cancelled":"Returned";
  const method=state==="Returned"||state==="Processing"||state==="Completed"&&slot%2===1||state==="Pending"&&slot%2===1?"online_mock":"cod";
  const sequence=month*50+position;
  rows.push({key:`DEMO10-${String(month+1).padStart(2,"0")}-${String(slot+1).padStart(2,"0")}`,month,slot,sequence,at:new Date(Date.UTC(start.getUTCFullYear(),start.getUTCMonth()+month,2+Math.floor(position/3),1+(position%3)*4)).toISOString(),state,method,mode:method==="online_mock"?"pickup":"delivery",customer:slot===43?(month*7+48)%50:(month*7+slot)%50,qty:sequence%4===0?2:1,coupon:sequence%3===0?Math.floor(sequence/3)%10:null,replacementFor:slot===43?`DEMO10-${String(month+1).padStart(2,"0")}-49`:null});
 }
 return rows;
}
export function expectedStates(){return{Pending:24,Confirmed:18,Processing:18,Shipping:24,Delivered:12,Completed:168,Cancelled:24,Returned:12};}
