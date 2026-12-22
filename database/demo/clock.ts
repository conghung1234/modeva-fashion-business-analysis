import {realDate} from "./plan";
export function installDemoClock(database:string,source:string,workerKey:string){
 if(!/^modeva_showcase_[a-f0-9]{16}$/.test(database)||source!==`SIM-SHOWCASE:${database.slice(-16)}`||process.env.MODEVA_DEMO_WORKER_KEY!==workerKey||workerKey.length<48||process.env.NODE_ENV==="production")throw new Error("ISOLATED_DEMO_WORKER_REQUIRED");
 let current=realDate.now();
 const SimulatedDate=new Proxy(realDate,{construct(target,args){return Reflect.construct(target,args.length?args:[current]);},get(target,key,receiver){return key==="now"?()=>current:Reflect.get(target,key,receiver);},apply(){return new realDate(current).toString();}});
 globalThis.Date=SimulatedDate;
 return{set(at:string){const value=realDate.parse(at);if(!Number.isFinite(value))throw new Error("DEMO_CLOCK_INVALID");current=value;},restore(){globalThis.Date=realDate;}};
}
