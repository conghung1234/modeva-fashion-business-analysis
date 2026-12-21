import { MongoClient } from "mongodb";
import { databaseEnvironment } from "./environment";

export function createDatabaseClient(uri: string) {
  return new MongoClient(uri, {
    appName: "modeva-simulated-foundation",
    maxPoolSize: 10,
    minPoolSize: 0,
    serverSelectionTimeoutMS: 2500,
    connectTimeoutMS: 2500,
    socketTimeoutMS: 5000,
    waitQueueTimeoutMS: 2500,
    promoteLongs: false,
  });
}

const cache = globalThis as typeof globalThis & { modevaMongo?: Promise<MongoClient> };

export async function getDatabaseClient() {
  if (!cache.modevaMongo) {
    const { uri } = databaseEnvironment();
    const client = createDatabaseClient(uri);
    cache.modevaMongo = client.connect().catch(async () => {
      cache.modevaMongo = undefined;
      await client.close().catch(() => undefined);
      throw new Error("DATABASE_UNAVAILABLE");
    });
  }
  return cache.modevaMongo;
}

export async function getDatabase() {
  const client = await getDatabaseClient();
  return client.db(databaseEnvironment().name);
}
