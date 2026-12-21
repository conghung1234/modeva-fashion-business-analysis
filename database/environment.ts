import { existsSync } from "node:fs";
import { z } from "zod";

export function loadLocalEnvironment() {
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");
}

const environmentSchema = z.object({
  MONGODB_URI: z.string().min(1).refine((value) => /^mongodb(?:\+srv)?:\/\//.test(value)),
  MONGODB_DB: z.string().regex(/^[a-z][a-z0-9_]{2,62}$/),
});

export function databaseEnvironment(input: Record<string, string | undefined> = process.env) {
  const result = environmentSchema.safeParse(input);
  if (!result.success) throw new Error("DATABASE_CONFIGURATION_REQUIRED");
  return { uri: result.data.MONGODB_URI, name: result.data.MONGODB_DB };
}

export function assertLocalDemoSetup(input: Record<string, string | undefined> = process.env) {
  const environment = databaseEnvironment(input);
  if (input.NODE_ENV === "production" || input.MODEVA_ALLOW_DEMO_SETUP !== "true") {
    throw new Error("DEMO_SETUP_NOT_ENABLED");
  }
  if (!/^modeva_(demo|test_[a-f0-9]{16})$/.test(environment.name)) {
    throw new Error("DEMO_DATABASE_NAME_REQUIRED");
  }
  const url = new URL(environment.uri);
  if (url.protocol !== "mongodb:" || !["127.0.0.1", "localhost"].includes(url.hostname) || url.username || url.password) {
    throw new Error("LOCAL_DEMO_TARGET_REQUIRED");
  }
  return environment;
}
