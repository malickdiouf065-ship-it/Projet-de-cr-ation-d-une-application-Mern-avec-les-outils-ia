import { afterAll, beforeAll } from "vitest";
import { MongoMemoryServer } from "mongodb-memory-server";
import { connectDatabase, disconnectDatabase } from "../src/config/db.js";
import mongoose from "mongoose";

let mongo: MongoMemoryServer;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await connectDatabase(mongo.getUri());
});

afterAll(async () => {
  await disconnectDatabase();
  await mongo.stop();
});

export async function clearDatabase() {
  await mongoose.connection.db?.dropDatabase();
}
