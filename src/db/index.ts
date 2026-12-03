import "server-only";

import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import Database from "better-sqlite3";
import { defineRelations } from "drizzle-orm";
import { drizzle } from "drizzle-orm/better-sqlite3";

import * as schema from "./schema";

const databasePath = resolve(
  process.cwd(),
  process.env.DATABASE_PATH ?? "./data/craftpc.sqlite",
);

mkdirSync(dirname(databasePath), { recursive: true });

type SqliteClient = InstanceType<typeof Database>;

const globalForDatabase = globalThis as typeof globalThis & {
  craftPcSqlite?: SqliteClient;
};

const sqlite = globalForDatabase.craftPcSqlite ?? new Database(databasePath);

sqlite.pragma("journal_mode = WAL");
sqlite.pragma("foreign_keys = ON");

if (process.env.NODE_ENV !== "production") {
  globalForDatabase.craftPcSqlite = sqlite;
}

const relations = defineRelations(schema);

export const db = drizzle({ client: sqlite, relations });
export { sqlite };
