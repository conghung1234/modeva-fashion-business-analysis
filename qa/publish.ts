import fs from "node:fs";
import {readCatalogue,sha,catalogueFile,journeyFile} from "./catalogue";
import {caseResult,playwrightAssertions,vitestAssertions,rollup} from "./results";
import {renderDocuments} from "./render";
import type {Assertion,Result,Runtime,Status} from "./model";
export const folder="docs/11-testing/evidence",runtimeFile="docs/09-development/evidence/phase11/validation.json",failureFile="docs/09-development/evidence/phase11/failure.json";
const read=(file:string)=>JSON.parse(fs.readFileSync(file,"utf8"));
const hashFile=(file:string)=>sha(fs.readFileSync(file,"utf8"));
export function counts(results:{status:Status}[]){return Object.fromEntries((["Passed","Failed","Blocked","Not Run"] as Status[]).map(s=>[s,results.filter(r=>r.status===s).length]));}
function model(assertions:Assertion[],runtime:Runtime|null){const source=readCatalogue(),results=source.cases.map(c=>caseResult(c,assertions)),uat=source.journeys.map(j=>({...j,status:rollup(j.caseIds.map(id=>results.find(r=>r.id===id)!.status)),kind:"Simulated UAT; mapped automated evidence, no independent business approval"}));const gate=runtime?.result==="Passed"&&results.filter(r=>source.cases.find(c=>c.id===r.id)!.binding).every(r=>r.status==="Passed")?"Passed":runtime?"Failed":"Not Run";return{...source,results,uat,counts:counts(results),gate,decision:gate==="Passed"?"Conditional: implemented simulated web scope verified; full-scope/production No-Go":"No-Go: execution incomplete or failed"};}
export function design(){const result=model([],null);renderDocuments(result,null);console.log(JSON.stringify({designCases:result.cases.length,statuses:result.counts,productTestsRun:false}));}
export function publish(){
 const runtimePath=fs.existsSync(failureFile)?failureFile:runtimeFile,runtime=read(runtimePath) as Runtime,catalogue=readCatalogue(),bindings=catalogue.cases.flatMap(c=>c.binding?[c.binding]:[]),reports=[...new Set(bindings.map(b=>b.report))],assertions:Assertion[]=[],reportProofs:{file:string;sha256:string;command:string}[]=[];
 for(const file of reports){const binding=bindings.find(b=>b.report===file)!,runs=runtime.runs.filter(r=>r.command===binding.command);if(runs.length>1)throw new Error("QA_DUPLICATE_COMMAND_RECEIPT");const run=runs[0];if(!run||!fs.existsSync(file))continue;const raw=read(file);assertions.push(...(binding.kind==="playwright"?playwrightAssertions(raw,file,run):vitestAssertions(raw,file,run)));reportProofs.push({file,sha256:hashFile(file),command:run.command});}
 const result=model(assertions,runtime);fs.mkdirSync(folder,{recursive:true});const snapshot=JSON.stringify(assertions,null,2)+"\n";fs.writeFileSync(`${folder}/assertions.json`,snapshot);
 const execution={version:"QA-1",evidenceType:"Simulated",createdAt:new Date().toISOString(),sourceCommit:runtime.baseCommit,runtimeFile:runtimePath,runtimeSha256:hashFile(runtimePath),catalogueSha256:hashFile(catalogueFile),journeysSha256:hashFile(journeyFile),assertionsSha256:sha(snapshot),reportProofs,hardGate:result.gate,decision:result.decision,counts:result.counts,automatedCases:bindings.length,blockedScopeCases:result.cases.length-bindings.length,results:result.results,uat:result.uat,fullRuntimeCounts:{unit:runtime.unitTests??null,integration:runtime.mongoIntegrationTests??null,playwright:runtime.browserTests??null},coverageMeaning:"Related requirements and AC have supporting executed examples only; no blanket full-criterion or business acceptance."};
 fs.writeFileSync(`${folder}/execution.json`,JSON.stringify(execution,null,2)+"\n");renderDocuments(result,execution);console.log(JSON.stringify({qaCases:result.cases.length,statuses:result.counts,hardGate:result.gate,decision:result.decision}));if(result.gate!=="Passed")process.exitCode=1;
}
export function check(){
 if(fs.existsSync("docs/09-development/evidence/phase11/running.json")||fs.existsSync("docs/09-development/evidence/phase11/interrupted.json")||fs.existsSync(failureFile))throw new Error("QA_LATEST_RUN_ACTIVE_INTERRUPTED_OR_FAILED");
 const execution=read(`${folder}/execution.json`);if(execution.version!=="QA-1"||execution.runtimeFile!==runtimeFile||execution.runtimeSha256!==hashFile(runtimeFile)||execution.catalogueSha256!==hashFile(catalogueFile)||execution.journeysSha256!==hashFile(journeyFile)||execution.assertionsSha256!==hashFile(`${folder}/assertions.json`))throw new Error("QA_STALE_OR_CHANGED_EXECUTION_EVIDENCE");
 const runtime=read(runtimeFile) as Runtime,result=model(read(`${folder}/assertions.json`) as Assertion[],runtime);if(result.gate!=="Passed"||execution.hardGate!=="Passed"||JSON.stringify(result.results)!==JSON.stringify(execution.results)||JSON.stringify(result.uat)!==JSON.stringify(execution.uat)||JSON.stringify(result.counts)!==JSON.stringify(execution.counts))throw new Error("QA_CASE_OUTCOME_DOES_NOT_MATCH_EVIDENCE");
 renderDocuments(result,execution,true);console.log(JSON.stringify({result:"Passed",scope:"QA source/evidence/document consistency only; no product tests rerun",qaCases:result.cases.length,statuses:result.counts}));
}
export type DocumentModel=ReturnType<typeof model>;
export type Execution=ReturnType<typeof JSON.parse>&{results:Result[]};
