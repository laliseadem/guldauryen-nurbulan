import { NextResponse } from "next/server";
import { asc, desc } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { projects } from "@/db/schema";
import { isAuthenticatedAdmin } from "@/lib/auth";
import { projectSchema } from "@/lib/validation";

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
    .from(projects)
    .orderBy(asc(projects.sortOrder), desc(projects.createdAt));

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
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the project fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const [created] = await db
    .insert(projects)
    .values({
      title: parsed.data.title,
      role: parsed.data.role,
      timeframe: parsed.data.timeframe,
      association: parsed.data.association,
      summary: parsed.data.summary,
      link: parsed.data.link,
      sortOrder: parsed.data.sortOrder,
    })
    .returning();

  revalidatePath("/");
  return NextResponse.json({ item: created }, { status: 201 });
}
