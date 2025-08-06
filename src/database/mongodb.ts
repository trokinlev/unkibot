import { MongoClient, Db } from "mongodb";

const DB_NAME = process.env.MONGO_DB!;
const MONGO_URI = process.env.MONGO_URL!;

let client: MongoClient | null = null;
let db: Db | null = null;

export async function initMongo(): Promise<Db> {
  if (db) return db;

  try {
    client = new MongoClient(MONGO_URI);
    await client.connect();
    db = client.db(DB_NAME);
    return db;
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    throw error;
  }
}

export function getDb(): Db {
  if (!db) throw new Error("MongoDB not initialized. Call initMongo() first.");
  return db;
}

export function getClient(): MongoClient {
  if (!client)
    throw new Error("MongoClient not initialized. Call initMongo() first.");
  return client;
}
