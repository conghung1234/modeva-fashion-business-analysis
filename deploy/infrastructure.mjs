import {randomBytes} from "node:crypto";
import {spawnSync} from "node:child_process";
import {MongoClient} from "mongodb";
export function docker(args,input){const r=spawnSync("docker",args,{input,windowsHide:true,maxBuffer:16*1024*1024,timeout:180000});if(r.error||r.status!==0)throw Error(`DEPLOY_DOCKER_${String(args[0]).toUpperCase().replace(/[^A-Z_]/g,"")}_FAILED`);return r.stdout.toString().trim();}
export async function startRecovery(){
 const id=randomBytes(8).toString("hex"),r={id,network:`modeva-verify-net-${id}`,volume:`modeva-verify-data-${id}`,mongo:`modeva-verify-mongo-${id}`,app:`modeva-verify-app-${id}`,edge:`modeva-verify-edge-${id}`,uri:"mongodb://127.0.0.1:27019/?replicaSet=rs_recovery&directConnection=true"};
 try{
  docker(["network","create","--label",`modeva.owner=${id}`,r.network]);docker(["volume","create","--label",`modeva.owner=${id}`,r.volume]);
  docker(["run","-d","--name",r.mongo,"--label",`modeva.owner=${id}`,"--network",r.network,"--network-alias","recovery","-p","127.0.0.1:27019:27019","--mount",`type=volume,source=${r.volume},target=/data/db`,"mongo:8.0.40","--replSet","rs_recovery","--bind_ip_all","--port","27019","--wiredTigerCacheSizeGB","0.25"]);
  const client=new MongoClient(r.uri,{serverSelectionTimeoutMS:750,connectTimeoutMS:750,directConnection:true});
  try{
   let initialized=false;
   for(let n=0;n<120;n++){try{const db=client.db("admin");const h=await db.command({hello:1});if(h.isWritablePrimary&&h.setName){initialized=true;break;}if(!h.setName)await db.command({replSetInitiate:{_id:"rs_recovery",members:[{_id:0,host:"127.0.0.1:27019"}]}});}catch{/* The newly owned replica set is still starting. */}await new Promise(resolve=>setTimeout(resolve,500));}
   if(!initialized)throw Error("RECOVERY_REPLICA_SET_NOT_READY");
  }finally{await client.close();}
  return r;
 }catch(error){cleanupRecovery(r);throw error;}
}
export function cleanupRecovery(r){
 // Inspect every exact owned name before removal. Never touch dev/demo services.
 for(const name of [r.edge,r.app,r.mongo]){const probe=spawnSync("docker",["inspect","--format",'{{ index .Config.Labels "modeva.owner" }}',name],{windowsHide:true});if(probe.status===0&&probe.stdout.toString().trim()===r.id)docker(["rm","-f","-v",name]);}
 for(const [kind,name]of [["volume",r.volume],["network",r.network]]){const probe=spawnSync("docker",[kind,"inspect","--format",'{{ index .Labels "modeva.owner" }}',name],{windowsHide:true});if(probe.status===0&&probe.stdout.toString().trim()===r.id)docker([kind,"rm",name]);}
}
