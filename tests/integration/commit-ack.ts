import type { ClientSession,MongoClient } from "mongodb";
// Real transaction commits first; only its caller's acknowledgement is lost.
// This exercises driver-labelled uncertainty without dropping another process's connection/database.
export function lostCommitAcknowledgement(client:MongoClient):MongoClient{return{withSession:async(run:(s:ClientSession)=>Promise<unknown>)=>client.withSession(async s=>{const commit=s.withTransaction.bind(s);s.withTransaction=async(...args:Parameters<typeof s.withTransaction>)=>{await commit(...args);throw Object.assign(new Error("SIM-TEST lost commit acknowledgement"),{hasErrorLabel:(label:string)=>label==="UnknownTransactionCommitResult"});};return run(s);})}as unknown as MongoClient;}
