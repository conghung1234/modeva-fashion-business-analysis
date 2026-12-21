import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  outputDir: "test-results/foundation-artifacts",
  testDir: "./tests/e2e", fullyParallel: false, workers: 1, retries: 0,
  reporter: [["list"], ["json", { outputFile: "test-results/foundation-e2e.json" }]],
  use: { baseURL: "http://127.0.0.1:3100", trace: "retain-on-failure", screenshot: "only-on-failure" },
  projects: [{ name: "chrome", use: { ...devices["Desktop Chrome"], channel: process.env.CI ? undefined : "chrome" } }],
  webServer: { command: "pnpm start --port 3100", url: "http://127.0.0.1:3100/api/health/live", reuseExistingServer: false, timeout: 60000 }
});
