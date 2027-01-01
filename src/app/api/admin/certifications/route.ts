import { NextResponse } from "next/server";
import { asc, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { certifications } from "@/db/schema";
import { isAuthenticatedAdmin } from "@/lib/auth";
import { certificationSchema } from "@/lib/validation";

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
    .from(certifications)
    .orderBy(asc(certifications.sortOrder), desc(certifications.createdAt));

  return NextResponse.json({ items });
}

export async function POST(request: Request) {
  if (!(await isAuthenticatedAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured." },
      { status: 503 }
    );
  }

  const body = await request.json().catch(() => null);
  const parsed = certificationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the certification fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const [created] = await db
    .insert(certifications)
    .values({
      title: parsed.data.title,
      issuer: parsed.data.issuer,
      dateLabel: parsed.data.dateLabel,
      credentialId: parsed.data.credentialId,
      credentialUrl: parsed.data.credentialUrl,
      description: parsed.data.description,
      sortOrder: parsed.data.sortOrder,
    })
    .returning();

  revalidatePath("/");
  return NextResponse.json({ item: created }, { status: 201 });
}
