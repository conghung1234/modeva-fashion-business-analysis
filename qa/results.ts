import path from "node:path";
import type {Assertion,Case,Result,Run,Status} from "./model";
type Value=Record<string,unknown>;
const object=(v:unknown):Value=>{if(!v||typeof v!=="object"||Array.isArray(v))throw new Error("QA_REPORT_OBJECT_REQUIRED");return v as Value;};
const array=(v:unknown):unknown[]=>{if(!Array.isArray(v))throw new Error("QA_REPORT_ARRAY_REQUIRED");return v;};
const text=(v:unknown)=>{if(typeof v!=="string")throw new Error("QA_REPORT_STRING_REQUIRED");return v;};
export function relativeTestFile(value:string){const normal=value.replaceAll("\\","/"),index=normal.lastIndexOf("/tests/");if(index>=0)return normal.slice(index+1);if(normal.startsWith("tests/"))return normal;throw new Error("QA_TEST_FILE_OUTSIDE_TESTS");}
export function insideRun(at:unknown,run:Run){const time=typeof at==="number"?at:typeof at==="string"?Date.parse(at):NaN;if(!Number.isFinite(time)||time<Date.parse(run.startedAt)-2000||time>Date.parse(run.finishedAt)+2000)throw new Error("QA_STALE_OR_FUTURE_REPORT");}
export function vitestAssertions(raw:unknown,report:string,run:Run):Assertion[]{
 const root=object(raw);insideRun(root.startTime,run);const out:Assertion[]=[];
 for(const item of array(root.testResults)){const file=object(item);insideRun(file.startTime,run);insideRun(file.endTime,run);
  for(const value of array(file.assertionResults)){const test=object(value),status:Status=test.status==="failed"||file.status==="failed"?"Failed":test.status==="passed"&&file.status==="passed"?"Passed":"Not Run";out.push({file:relativeTestFile(text(file.name)),title:text(test.title),status,durationMs:typeof test.duration==="number"?test.duration:null,reason:status==="Passed"?"Assertions executed and passed":status==="Failed"?"Runtime assertion or hook failed; inspect the linked CI job":"Skipped, pending or todo is not a pass",report});}
 }
 return out;
}
export function playwrightAssertions(raw:unknown,report:string,run:Run):Assertion[]{
 const root=object(raw),config=object(root.config),out:Assertion[]=[];insideRun(object(root.stats).startTime,run);
 function walk(value:unknown){const suite=object(value);
  for(const item of array(suite.specs??[])){const spec=object(item),file=relativeTestFile(path.posix.join(text(config.rootDir).replaceAll("\\","/"),text(spec.file)));
   for(const value of array(spec.tests)){const test=object(value),attempts=array(test.results).map(object);for(const attempt of attempts)insideRun(attempt.startTime,run);
    const passed=spec.ok===true&&test.expectedStatus==="passed"&&test.status==="expected"&&attempts.length===1&&attempts[0].status==="passed",failed=attempts.some(a=>["failed","timedOut","interrupted"].includes(String(a.status)))||test.status==="flaky"||test.expectedStatus==="failed";
    out.push({file,title:text(spec.title),status:passed?"Passed":failed?"Failed":"Not Run",durationMs:attempts.reduce((n,a)=>n+(typeof a.duration==="number"?a.duration:0),0),reason:passed?"Single expected passing Playwright attempt":failed?"Failure, retry/flaky or expected-failure cannot become a pass":"No executed passing attempt",report});
   }
  }
  for(const child of array(suite.suites??[]))walk(child);
 }
 for(const suite of array(root.suites))walk(suite);return out;
}
export function caseResult(c:Case,assertions:Assertion[]):Result{
 if(!c.binding)return{id:c.id,status:c.blockedReason?"Blocked":"Not Run",actual:c.blockedReason??"No reviewed executable binding",severity:null,assertion:null};
 const matches=assertions.filter(a=>a.file===c.binding!.file&&a.title===c.binding!.title&&a.report===c.binding!.report);
 if(matches.length>1)throw new Error("QA_AMBIGUOUS_RUNTIME_BINDING");
 const actual=matches[0]??null;return{id:c.id,status:actual?.status??"Not Run",actual:actual?.reason??"This reviewed test was not found in a fresh executed report",severity:actual?.status==="Failed"?"Untriaged":null,assertion:actual};
}
export function rollup(statuses:Status[]):Status{if(statuses.includes("Failed"))return"Failed";if(statuses.includes("Not Run")||!statuses.length)return"Not Run";if(statuses.includes("Blocked"))return"Blocked";return"Passed";}
export function csvCell(value:string){const safe=/^[=+\-@\t\r]/.test(value)?"'"+value:value;return '"'+safe.replaceAll('"','""')+'"';}
