import { describe, expect, it } from "vitest";
import { assertLocalDemoSetup, databaseEnvironment } from "../../database/environment";

const valid = { MONGODB_URI: "mongodb://127.0.0.1:27018/?replicaSet=rs0&directConnection=true", MONGODB_DB: "modeva_demo", MODEVA_ALLOW_DEMO_SETUP: "true", NODE_ENV: "development" };
describe("local demo setup boundary", () => {
  it("accepts the named local demo and a generated test namespace", () => {
    expect(assertLocalDemoSetup(valid).name).toBe("modeva_demo");
    expect(assertLocalDemoSetup({ ...valid, MONGODB_DB: "modeva_test_0123456789abcdef" }).name).toContain("modeva_test_");
  });
  it.each([
    { NODE_ENV: "production" }, { MODEVA_ALLOW_DEMO_SETUP: "false" }, { MONGODB_DB: "business_data" },
    { MONGODB_DB: "admin" }, { MONGODB_URI: "mongodb://example.test:27018" },
    { MONGODB_URI: "mongodb://user:password@localhost:27018" }, { MONGODB_URI: "mongodb+srv://example.test" }
  ])("refuses unsafe setup override %o", (override) => { expect(() => assertLocalDemoSetup({ ...valid, ...override })).toThrow(); });
  it("does not echo connection strings in configuration errors", () => {
    expect(() => databaseEnvironment({ MONGODB_URI: "invalid-private-value", MONGODB_DB: "invalid!" })).toThrow("DATABASE_CONFIGURATION_REQUIRED");
  });
});
