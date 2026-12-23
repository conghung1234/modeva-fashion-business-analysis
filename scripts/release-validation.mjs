import fs from "node:fs";
import path from "node:path";
import {spawnSync,execFileSync} from "node:child_process";
import {createHash} from "node:crypto";
import {startRecovery,cleanupRecovery,docker} from "../deploy/infrastructure.mjs";
import {smokeDeployment} from "../deploy/smoke.mjs";
const evidence="docs/09-development/evidence/phase13",receipt=".credentials/phase13-recovery.json",sha=file=>createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const checking=process.argv.includes("--check");
function docs(){const r=spawnSync(process.platform==="win32"?"python":"python3",["-X","utf8","scripts/handover_validation.py"],{stdio:"inherit",windowsHide:true});if(r.error||r.status!==0)throw Error("HANDOVER_DOCUMENT_CHECK_FAILED");}
if(checking){
 await import("./qa-validation.mjs");
 if(process.exitCode)throw Error("RELEASE_QA_EVIDENCE_FAILED");
 if(fs.existsSync(`${evidence}/deployment-failure.json`))throw Error("LATEST_DEPLOYMENT_VALIDATION_FAILED");
 const r=JSON.parse(fs.readFileSync(`${evidence}/deployment.json`,"utf8"));
 if(r.result!=="Passed"||r.qaRuntimeSha256!==sha(`${evidence}/validation.json`)||r.recoverySha256!==sha(`${evidence}/recovery-drill.json`))throw Error("STALE_DEPLOYMENT_EVIDENCE");
 for(const [file,hash]of Object.entries(r.screenshotSha256))if(sha(file)!==hash)throw Error("STALE_CONTAINER_SCREENSHOT");
 docs();console.log("Passed: current-source QA, real isolated restore and HTTPS container evidence; online deployment remains separately Blocked. No product tests rerun.");
}else{
 let infra;fs.mkdirSync(evidence,{recursive:true});fs.mkdirSync(".credentials",{recursive:true});fs.rmSync(receipt,{force:true});fs.rmSync(`${evidence}/deployment.json`,{force:true});fs.rmSync(`${evidence}/deployment-failure.json`,{force:true});
 try{
  docs();infra=await startRecovery();
  process.env.MODEVA_RECOVERY_TEST_URI=infra.uri;process.env.MODEVA_RECOVERY_TOOLS_CONTAINER=infra.mongo;process.env.MODEVA_SOURCE_TOOLS_CONTAINER=docker(["compose","ps","-q","mongo"]);
  process.env.MODEVA_RECOVERY_RECEIPT=path.resolve(receipt);process.env.MODEVA_KEEP_RECOVERY_FIXTURE="true";process.env.MODEVA_RECOVERY_EVIDENCE=evidence;
  await import("./qa-validation.mjs");if(process.exitCode)throw Error("RELEASE_REGRESSION_FAILED");
  if(!fs.existsSync(receipt))throw Error("RECOVERY_FIXTURE_NOT_RETAINED");
  const source=execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim(),image=`modeva-verified:${source}`;
  const build=spawnSync("docker",["build","--target","runtime","--build-arg",`MODEVA_RELEASE_SHA=${source}`,"-t",image,"."],{stdio:"inherit",windowsHide:true});if(build.error||build.status!==0)throw Error("DEPLOY_IMAGE_BUILD_FAILED");
  const result=await smokeDeployment(infra,receipt,evidence,image);
  fs.writeFileSync(`${evidence}/deployment.json`,JSON.stringify({...result,sourceCommit:source,qaRuntimeSha256:sha(`${evidence}/validation.json`),recoverySha256:sha(`${evidence}/recovery-drill.json`)},null,2)+"\n");
  console.log(JSON.stringify({deploymentGate:result.result,checks:result.checks.length,screenshots:Object.keys(result.screenshotSha256).length,online:result.onlineDeployment.status}));
 }catch(error){
  // Keep diagnostics useful without publishing request bodies, cookies or secrets.
  const reason=error instanceof Error&&/^[A-Z_]+$/.test(error.message)?error.message:"RELEASE_VALIDATION_FAILED";
  const locations=error instanceof Error?[...error.stack?.matchAll(/(?:deploy\/smoke\.mjs|scripts\/release-validation\.mjs):\d+:\d+/g)??[]].map(match=>match[0]):[];
  const matcher=error?.matcherResult;
  const safeValue=value=>typeof value==="number"||typeof value==="boolean"?value:typeof value==="string"&&/^(?:\d+|\/dang-nhap|\/gio-hang|private inputs absent)$/.test(value)?value:undefined;
  const diagnostic={reason,locations,...(matcher?{assertion:matcher.name,expected:safeValue(matcher.expected),actual:safeValue(matcher.actual)}:{})};
  fs.writeFileSync(`${evidence}/deployment-failure.json`,JSON.stringify({result:"Failed",createdAt:new Date().toISOString(),...diagnostic})+"\n");
  console.error(JSON.stringify({deploymentFailure:diagnostic}));console.error("RELEASE_VALIDATION_FAILED: no passing deployment receipt published");process.exitCode=1;
 }
 finally{if(infra)cleanupRecovery(infra);}
}
