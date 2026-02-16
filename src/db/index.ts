import "server-only";
import postgres from "postgres";
import { drizzle } from "drizzle-orm/postgres-js";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) throw new Error("Missing DATABASE_URL in .env");

const client = postgres(databaseUrl, { ssl: "require", max: 1 });
export const db = drizzle(client);
