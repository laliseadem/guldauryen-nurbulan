import { NextResponse } from "next/server";
import { desc } from "drizzle-orm";
import { getDb } from "@/db";
import { messages } from "@/db/schema";
import { isAuthenticatedAdmin } from "@/lib/auth";

export async function GET() {
  if (!(await isAuthenticatedAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured.", items: [] },
      { status: 503 }
    );
  }

  const items = await db
    .select()
    .from(messages)
    .orderBy(desc(messages.createdAt));

  return NextResponse.json({ items });
}
