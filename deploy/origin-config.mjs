// Only operator-controlled configuration determines the accepted web origin.
// Request Host/Forwarded headers must never select the allowlist.
export function configuredOrigin(env = process.env, allowLocal = false) {
  const value = env.APP_ORIGIN;
  const origin = new URL(value ?? "");
  const local = allowLocal && origin.protocol === "http:" && ["127.0.0.1", "localhost"].includes(origin.hostname) && env.MODEVA_ALLOW_DEMO_SETUP === "true";
  if (origin.origin !== value || origin.username || origin.password || !(origin.protocol === "https:" || local) || /(?:^|\.)invalid$/i.test(origin.hostname)) throw new Error("APP_ORIGIN_INVALID");
  // Render publishes its own service URL. For an onrender.com origin, catch
  // accidentally using another service's address before accepting traffic.
  if (env.RENDER === "true" && origin.hostname.endsWith(".onrender.com") && env.RENDER_EXTERNAL_URL && value !== env.RENDER_EXTERNAL_URL) throw new Error("APP_ORIGIN_RENDER_MISMATCH");
  return { origin: origin.origin, local };
}
