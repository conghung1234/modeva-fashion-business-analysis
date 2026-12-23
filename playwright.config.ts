import { defineConfig, devices } from "@playwright/test";
import { randomBytes } from "node:crypto";

process.env.MODEVA_AUTH_TEST_DB ??= `modeva_test_${randomBytes(8).toString("hex")}`;
process.env.MODEVA_AUTH_TEST_SECRET ??= randomBytes(48).toString("hex");
process.env.MODEVA_ACCOUNT_TEST_RECEIPT = ".credentials/foundation-e2e.json";

export default defineConfig({
  outputDir: "test-results/foundation-artifacts",
  testDir: "./tests/e2e", fullyParallel: false, workers: 1, retries: 0,
  globalSetup: "./tests/accounts-browser/setup.ts", globalTeardown: "./tests/accounts-browser/teardown.ts",
  reporter: [["list"], ["json", { outputFile: "test-results/foundation-e2e.json" }]],
  // The status test signs in; authentication bodies and cookies stay out of traces.
  use: { baseURL: "http://127.0.0.1:3100", trace: "off", screenshot: "only-on-failure" },
  projects: [{ name: "chrome", use: { ...devices["Desktop Chrome"], channel: process.env.CI ? undefined : "chrome" } }],
  webServer: { command: "pnpm start --port 3100", url: "http://127.0.0.1:3100/api/health/live", reuseExistingServer: false, timeout: 60000,
    env: { MONGODB_DB: process.env.MODEVA_AUTH_TEST_DB, SESSION_PASSWORD: process.env.MODEVA_AUTH_TEST_SECRET, APP_ORIGIN: "http://127.0.0.1:3100", MODEVA_ALLOW_DEMO_SETUP: "true" } }
});
