import { config } from "dotenv";
config({ path: ".env.local" });
config({ path: ".env" });
import { eq } from "drizzle-orm";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import { PROFILE } from "../data/profile";

async function seed() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not set. Add it to .env before seeding.");
  }

  const sql = neon(databaseUrl);
  const db = drizzle(sql, { schema });

  console.log("Seeding projects...");
  for (let i = 0; i < PROFILE.seedProjects.length; i++) {
    const item = PROFILE.seedProjects[i];
    const existing = await db
      .select({ id: schema.projects.id })
      .from(schema.projects)
      .where(eq(schema.projects.title, item.title))
      .limit(1);

    if (existing.length === 0) {
      await db.insert(schema.projects).values({
        title: item.title,
        role: item.role ?? "",
        timeframe: item.timeframe,
        association: item.association ?? "",
        summary: item.summary,
        link: "",
        sortOrder: i,
      });
      console.log(`  + Inserted project: ${item.title}`);
    } else {
      console.log(`  = Skipped existing project: ${item.title}`);
    }
  }

  console.log("Seeding certifications...");
  for (let i = 0; i < PROFILE.seedCertifications.length; i++) {
    const item = PROFILE.seedCertifications[i];
    const existing = await db
      .select({ id: schema.certifications.id })
      .from(schema.certifications)
      .where(eq(schema.certifications.title, item.title))
      .limit(1);

    if (existing.length === 0) {
      await db.insert(schema.certifications).values({
        title: item.title,
        issuer: item.issuer,
        dateLabel: item.dateLabel,
        credentialId: item.credentialId ?? "",
        credentialUrl: item.credentialUrl ?? "",
        description: item.description ?? "",
        sortOrder: i,
      });
      console.log(`  + Inserted certification: ${item.title}`);
    } else {
      console.log(`  = Skipped existing certification: ${item.title}`);
    }
  }

  console.log("Seed complete.");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
