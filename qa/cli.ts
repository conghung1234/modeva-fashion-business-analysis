import {design,publish,check} from "./publish";
const mode=process.argv[2];
try{if(mode==="--design")design();else if(mode==="--publish")publish();else if(mode==="--check")check();else throw new Error("QA_MODE_REQUIRED");}
catch(error){console.error(error instanceof Error?error.message:"QA_REPORT_FAILED");process.exitCode=1;}
