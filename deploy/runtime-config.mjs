// Startup checks return field names/codes only, never configuration values.
export function runtimeConfiguration(env = process.env) {
  const issues = [];
  const required = key => { if (!env[key]) issues.push(`${key}:REQUIRED`); };
  for (const key of ["MONGODB_URI", "MONGODB_DB", "APP_ORIGIN", "SESSION_PASSWORD"]) required(key);
  if (env.MONGODB_URI && !/^mongodb(?:\+srv)?:\/\//.test(env.MONGODB_URI)) issues.push("MONGODB_URI:FORMAT");
  if (env.MONGODB_DB && !/^[a-z][a-z0-9_]{2,62}$/.test(env.MONGODB_DB)) issues.push("MONGODB_DB:FORMAT");
  try {
    const origin = new URL(env.APP_ORIGIN);
    if (origin.origin !== env.APP_ORIGIN || origin.protocol !== "https:" || origin.username || origin.password) issues.push("APP_ORIGIN:HTTPS_ORIGIN_REQUIRED");
  } catch { if (env.APP_ORIGIN) issues.push("APP_ORIGIN:FORMAT"); }
  if (env.SESSION_PASSWORD && (env.SESSION_PASSWORD.length < 32 || /^(?:REPLACE_|example|changeme)/i.test(env.SESSION_PASSWORD))) issues.push("SESSION_PASSWORD:GENERATED_SECRET_REQUIRED");
  if (env.MODEVA_ALLOW_DEMO_SETUP === "true") issues.push("MODEVA_ALLOW_DEMO_SETUP:DISABLE_ON_HOSTING");
  for (const key of Object.keys(env)) if (/^NEXT_PUBLIC_.*(?:MONGO|SESSION|PASSWORD|BEARER|SECRET)/i.test(key) && env[key]) issues.push(`${key}:SERVER_ONLY_REQUIRED`);
  const adapters = ["MODEVA_MOCK_PAYMENT_BEARER", "MODEVA_MOCK_SHIPMENT_BEARER", "MODEVA_MOCK_CANCELLATION_BEARER", "MODEVA_MOCK_REFUND_BEARER"];
  for (const key of adapters) if (env[key] && !/^[A-Za-z0-9_-]{48,200}$/.test(env[key])) issues.push(`${key}:FORMAT`);
  const configured = [env.SESSION_PASSWORD, ...adapters.map(k => env[k])].filter(Boolean);
  if (new Set(configured).size !== configured.length) issues.push("SERVER_SECRETS:MUST_BE_DISTINCT");
  if (env.PORT && (!/^[1-9][0-9]{0,4}$/.test(env.PORT) || Number(env.PORT) > 65535)) issues.push("PORT:FORMAT");
  return { valid: issues.length === 0, issues, mode: "simulated", externalDeploymentVerified: false };
}
