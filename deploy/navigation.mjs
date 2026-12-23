// Only the owned HTTPS smoke's read-only home navigation uses this recovery.
// Docker can trigger a Chromium network-change notification during startup.
export async function navigateSmokeHome(page, origin, onRetry = () => {}) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try { return await page.goto(origin, { waitUntil: "domcontentloaded" }); }
    catch (error) {
      const message = error instanceof Error ? error.message : "";
      const code = message.match(/net::(ERR_[A-Z0-9_]+)/)?.[1]
        ?? (message.includes("interrupted by another navigation") ? "INTERRUPTED" : message.includes("Timeout") ? "TIMEOUT" : "UNKNOWN");
      if (code === "ERR_NETWORK_CHANGED" && attempt === 0) {
        onRetry({ reason: code, attempt: 1 });
        continue;
      }
      throw Error(`DEPLOY_HOME_NAVIGATION_${code}`, { cause: error });
    }
  }
}
