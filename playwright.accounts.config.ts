import { randomBytes } from "node:crypto";
import { defineConfig, devices } from "@playwright/test";

process.env.MODEVA_AUTH_TEST_DB ??= `modeva_test_${randomBytes(8).toString("hex")}`;
process.env.MODEVA_AUTH_TEST_SECRET ??= randomBytes(48).toString("hex");
export default defineConfig({
  outputDir: "test-results/accounts-artifacts",
  testDir: "./tests/accounts-browser", workers: 1, retries: 0, fullyParallel: false, timeout: 45000,
  globalSetup: "./tests/accounts-browser/setup.ts", globalTeardown: "./tests/accounts-browser/teardown.ts",
  reporter: [["list"], ["json", { outputFile: "test-results/accounts-e2e.json" }]],
  // Authentication network bodies and cookie values must not be saved in public traces.
  use: { baseURL: "http://127.0.0.1:3200", trace: "off", screenshot: "off" },
  projects: [{ name: "accounts-chrome", use: { ...devices["Desktop Chrome"], channel: process.env.CI ? undefined : "chrome" } }],
  webServer: { command: "pnpm start --port 3200", url: "http://127.0.0.1:3200/api/health/live", reuseExistingServer: false, timeout: 60000,
    env: { MONGODB_DB: process.env.MODEVA_AUTH_TEST_DB, SESSION_PASSWORD: process.env.MODEVA_AUTH_TEST_SECRET, APP_ORIGIN: "http://127.0.0.1:3200", MODEVA_ALLOW_DEMO_SETUP: "true" } },
});
