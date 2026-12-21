import { randomBytes } from "node:crypto";
import { defineConfig, devices } from "@playwright/test";

process.env.MODEVA_AUTH_TEST_DB ??= `modeva_test_${randomBytes(8).toString("hex")}`;
process.env.MODEVA_AUTH_TEST_SECRET ??= randomBytes(48).toString("hex");
process.env.MODEVA_ACCOUNT_TEST_RECEIPT = ".credentials/p09-05.e2e.json";
export default defineConfig({
  outputDir: "test-results/inventory-artifacts",
  testDir: "./tests/inventory-browser", workers: 1, retries: 0, fullyParallel: false, timeout: 45000,
  globalSetup: "./tests/accounts-browser/setup.ts", globalTeardown: "./tests/accounts-browser/teardown.ts",
  reporter: [["list"], ["json", { outputFile: "test-results/inventory-e2e.json" }]],
  // Authentication network bodies and cookie values must not be saved in public traces.
  use: { baseURL: "http://127.0.0.1:3400", trace: "off", screenshot: "off" },
  projects: [{ name: "inventory-chrome", use: { ...devices["Desktop Chrome"], channel: process.env.CI ? undefined : "chrome" } }],
  webServer: { command: "pnpm start --port 3400", url: "http://127.0.0.1:3400/api/health/live", reuseExistingServer: false, timeout: 60000,
    env: { MONGODB_DB: process.env.MODEVA_AUTH_TEST_DB, SESSION_PASSWORD: process.env.MODEVA_AUTH_TEST_SECRET, APP_ORIGIN: "http://127.0.0.1:3400", MODEVA_ALLOW_DEMO_SETUP: "true" } },
});
