import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

export function isDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL;
  return Boolean(url && url.startsWith("postgres"));
}

export function getDb() {
  if (!isDatabaseConfigured()) {
    return null;
  }
  const sql = neon(process.env.DATABASE_URL as string);
  return drizzle(sql, { schema });
}
