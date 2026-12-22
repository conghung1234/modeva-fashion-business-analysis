export type Status="Passed"|"Failed"|"Blocked"|"Not Run";
export type Binding={kind:"unit"|"integration"|"playwright";file:string;title:string;report:string;command:string;bodySha256:string};
export type Case={id:string;requirementIds:string[];acIds:string[];module:string;scenario:string;preconditions:string[];steps:string[];data:string;expected:string[];priority:"P1"|"P2"|"P3";techniques:string[];binding:Binding|null;blockedReason:string|null;scopeSource:string|null};
export type Assertion={file:string;title:string;status:Status;durationMs:number|null;reason:string;report:string};
export type Run={command:string;startedAt:string;finishedAt:string;exitCode:number|null;result:string};
export type Runtime={result:string;baseCommit:string;createdAt:string;sourceSha256:Record<string,string>;screenshotSha256:Record<string,string>;runs:Run[];unitTests?:number;mongoIntegrationTests?:number;browserTests?:number};
export type Result={id:string;status:Status;actual:string;severity:string|null;assertion:Assertion|null};
export type Journey={id:string;objective:string;actor:string;caseIds:string[];acceptance:string};
