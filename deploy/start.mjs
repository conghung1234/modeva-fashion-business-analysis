import { runtimeConfiguration } from "./runtime-config.mjs";
const config = runtimeConfiguration();
if (!config.valid) { console.error(JSON.stringify({ error: "DEPLOY_CONFIGURATION_REQUIRED", issues: config.issues })); process.exit(1); }
// Run in this process so the Node server receives SIGTERM directly.
await import("../server.js");
