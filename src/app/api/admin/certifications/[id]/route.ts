import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { certifications } from "@/db/schema";
import { isAuthenticatedAdmin } from "@/lib/auth";
import { certificationSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticatedAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json(
      { error: "Invalid certification ID." },
      { status: 400 }
    );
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

  const [updated] = await db
    .update(certifications)
    .set({
      title: parsed.data.title,
      issuer: parsed.data.issuer,
      dateLabel: parsed.data.dateLabel,
      credentialId: parsed.data.credentialId,
      credentialUrl: parsed.data.credentialUrl,
      description: parsed.data.description,
      sortOrder: parsed.data.sortOrder,
      updatedAt: new Date(),
    })
    .where(eq(certifications.id, numericId))
    .returning();

  if (!updated) {
    return NextResponse.json(
      { error: "Certification not found." },
      { status: 404 }
    );
  }

  revalidatePath("/");
  return NextResponse.json({ item: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAuthenticatedAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId <= 0) {
    return NextResponse.json(
      { error: "Invalid certification ID." },
      { status: 400 }
    );
  }

  const db = getDb();
  if (!db) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured." },
      { status: 503 }
    );
  }

  const deleted = await db
    .delete(certifications)
    .where(eq(certifications.id, numericId))
    .returning({ id: certifications.id });

  if (deleted.length === 0) {
    return NextResponse.json(
      { error: "Certification not found." },
      { status: 404 }
    );
  }

  revalidatePath("/");
  return NextResponse.json({ success: true });
}
