import fs from "node:fs";
import {createHash} from "node:crypto";
import ts from "typescript";
import type {Case,Journey} from "./model";
import {documents} from "./release";
export const catalogueFile=`${documents}/cases.json`,journeyFile=`${documents}/uat-journeys.json`;
export const sha=(v:string|Buffer)=>createHash("sha256").update(typeof v==="string"?v.replaceAll("\r\n","\n"):v).digest("hex");
export function testsIn(file:string){
 if(!/^tests\/[a-z/-]+\/[a-z-]+\.(?:spec|test)\.ts$/.test(file))throw new Error("QA_TEST_BINDING_PATH_INVALID");
 const source=ts.createSourceFile(file,fs.readFileSync(file,"utf8"),ts.ScriptTarget.Latest,true),out:{title:string;bodySha256:string;line:number}[]=[];
 function visit(node:ts.Node){if(ts.isCallExpression(node)&&["test","it"].includes(node.expression.getText(source))&&node.arguments[0]&&ts.isStringLiteralLike(node.arguments[0])){const body=node.arguments.find(ts.isArrowFunction)??node.arguments.find(ts.isFunctionExpression);if(body)out.push({title:node.arguments[0].text,bodySha256:sha(body.getText(source)),line:source.getLineAndCharacterOfPosition(node.getStart(source)).line+1});}ts.forEachChild(node,visit);}visit(source);return out;
}
export function readCatalogue(){
 const raw=JSON.parse(fs.readFileSync(catalogueFile,"utf8")) as {version:string;cases:Case[]};if(raw.version!=="QA-1"||!Array.isArray(raw.cases)||raw.cases.length<100)throw new Error("QA_AT_LEAST_100_CASES_REQUIRED");
 const requirements=new Set(fs.readFileSync("docs/02-requirement-elicitation/requirements-catalogue.csv","utf8").split(/\r?\n/).slice(1).map(l=>l.split(",")[0])),stories=JSON.parse(fs.readFileSync("docs/04-requirements-specification/web-core-stories.json","utf8")),criteria=new Set<string>(stories.stories.flatMap((s:{criteria:{id:string}[]})=>s.criteria.map(c=>c.id))),ids=new Set<string>(),bindings=new Set<string>(),sources=new Map<string,ReturnType<typeof testsIn>>();
 for(const c of raw.cases){if(!/^TC-QA-\d{3}$/.test(c.id)||ids.has(c.id))throw new Error("QA_CASE_ID_INVALID_OR_DUPLICATE");ids.add(c.id);if(!c.requirementIds.length||c.requirementIds.some(r=>!requirements.has(r))||c.acIds.some(a=>!criteria.has(a)))throw new Error("QA_UNKNOWN_REQUIREMENT_OR_AC");for(const ac of c.acIds){const story=stories.stories.find((s:{fr:string[];criteria:{id:string}[]})=>s.criteria.some(x=>x.id===ac));if(!story.fr.some((r:string)=>c.requirementIds.includes(r)))throw new Error("QA_AC_HAS_NO_CASE_REQUIREMENT_RELATION");}for(const value of [c.module,c.scenario,c.data,...c.preconditions,...c.steps,...c.expected])if(typeof value!=="string"||!value.trim())throw new Error("QA_CASE_FIELD_MISSING");if(!c.preconditions.length||!c.steps.length||!c.expected.length||!c.techniques.length||!["P1","P2","P3"].includes(c.priority))throw new Error("QA_CASE_FIELD_MISSING");
  if(c.binding){const b=c.binding,key=`${b.report}:${b.file}:${b.title}`;if(bindings.has(key))throw new Error("QA_DUPLICATE_ASSERTION_COUNTED_AS_CASE");bindings.add(key);if(!/^test-results\/[a-z0-9-]+\.json$/.test(b.report)||!b.command.startsWith("pnpm "))throw new Error("QA_REPORT_BINDING_INVALID");if(!sources.has(b.file))sources.set(b.file,testsIn(b.file));const found=sources.get(b.file)!.filter(t=>t.title===b.title);if(found.length!==1||found[0].bodySha256!==b.bodySha256)throw new Error("QA_REVIEWED_TEST_CHANGED_OR_MISSING");if(c.blockedReason)throw new Error("QA_EXECUTABLE_CASE_CANNOT_BE_PREBLOCKED");}
  else if(!c.blockedReason||!c.scopeSource||!fs.existsSync(c.scopeSource))throw new Error("QA_BLOCKER_NEEDS_EXISTING_SCOPE_SOURCE");
 }
 const journeys=JSON.parse(fs.readFileSync(journeyFile,"utf8")) as Journey[];if(journeys.length<10||new Set(journeys.map(j=>j.id)).size!==journeys.length||journeys.some(j=>!j.caseIds.length||j.caseIds.some(id=>!ids.has(id))))throw new Error("QA_UAT_TRACE_INVALID");return{cases:raw.cases,journeys,requirements:[...requirements].filter(Boolean),stories:stories.stories as {id:string;fr:string[];criteria:{id:string;then:string}[]}[]};
}
