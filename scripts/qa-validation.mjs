import fs from "node:fs";
import {spawnSync} from "node:child_process";
process.env.MODEVA_VALIDATION_PART="P09-16";
process.env.MODEVA_VALIDATION_RELEASE="phase13";
const evidence="docs/09-development/evidence/phase13",checking=process.argv.includes("--check");
function cli(mode){const r=spawnSync(process.execPath,["node_modules/tsx/dist/cli.mjs","qa/cli.ts",mode],{stdio:"inherit",windowsHide:true});if(r.error||r.status!==0)throw new Error(`QA_CLI_FAILED:${mode}`);}
if(checking){await import("./foundation-validation.mjs");cli("--check");}
else{
 fs.mkdirSync(evidence,{recursive:true});for(const name of ["failure.json","interrupted.json"])fs.rmSync(`${evidence}/${name}`,{force:true});fs.writeFileSync(`${evidence}/running.json`,JSON.stringify({startedAt:new Date().toISOString(),purpose:"Active or interrupted run must not be published as Passed"}));
 try{
  const changes=spawnSync(process.platform==="win32"?"python":"python3",["-X","utf8","scripts/change_validation.py"],{stdio:"inherit",windowsHide:true});if(changes.error||changes.status!==0)throw new Error("QA_CHANGE_SPECIFICATION_CHECK_FAILED");
  const trace=spawnSync(process.platform==="win32"?"python":"python3",["-X","utf8","scripts/traceability_pipeline.py","--check"],{stdio:"inherit",windowsHide:true});if(trace.error||trace.status!==0)throw new Error("QA_RTM_BASELINE_CHECK_FAILED");
  cli("--design");await import("./foundation-validation.mjs");cli("--publish");
 }catch(error){
  fs.writeFileSync(`${evidence}/interrupted.json`,JSON.stringify({result:"Failed",createdAt:new Date().toISOString(),reason:"QA runtime or publication did not complete"}));
  if(fs.existsSync(`${evidence}/failure.json`))try{cli("--publish");}catch{/* Failed/Not Run report is retained without claiming a passing release. */}
  console.error(error instanceof Error?error.message:"QA_VALIDATION_FAILED");process.exitCode=1;
 }finally{fs.rmSync(`${evidence}/running.json`,{force:true});}
}
