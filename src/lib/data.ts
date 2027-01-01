import { asc, desc } from "drizzle-orm";
import { getDb } from "@/db";
import { certifications, projects } from "@/db/schema";
import { PROFILE } from "@/data/profile";

export interface PublicProject {
  id: number;
  title: string;
  role: string;
  timeframe: string;
  association: string;
  summary: string;
  link: string;
}

export interface PublicCertification {
  id: number;
  title: string;
  issuer: string;
  dateLabel: string;
  credentialId: string;
  credentialUrl: string;
  description: string;
}

export async function getPublicProjects(): Promise<PublicProject[]> {
  const db = getDb();
  if (!db) {
    return PROFILE.seedProjects.map((item, idx) => ({
      id: idx + 1,
      title: item.title,
      role: item.role ?? "",
      timeframe: item.timeframe,
      association: item.association ?? "",
      summary: item.summary,
      link: "",
    }));
  }

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const rows = await db
        .select({
          id: projects.id,
          title: projects.title,
          role: projects.role,
          timeframe: projects.timeframe,
          association: projects.association,
          summary: projects.summary,
          link: projects.link,
        })
        .from(projects)
        .orderBy(asc(projects.sortOrder), desc(projects.createdAt));

      return rows;
    } catch {
      if (attempt === 1) {
        console.warn("Projects query unavailable; using verified fallback data.");
      }
    }
  }

  return PROFILE.seedProjects.map((item, idx) => ({
    id: idx + 1,
    title: item.title,
    role: item.role ?? "",
    timeframe: item.timeframe,
    association: item.association ?? "",
    summary: item.summary,
    link: "",
  }));
}

export async function getPublicCertifications(): Promise<
  PublicCertification[]
> {
  const db = getDb();
  if (!db) {
    return PROFILE.seedCertifications.map((item, idx) => ({
      id: idx + 1,
      title: item.title,
      issuer: item.issuer,
      dateLabel: item.dateLabel,
      credentialId: item.credentialId ?? "",
      credentialUrl: item.credentialUrl ?? "",
      description: item.description ?? "",
    }));
  }

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const rows = await db
        .select({
          id: certifications.id,
          title: certifications.title,
          issuer: certifications.issuer,
          dateLabel: certifications.dateLabel,
          credentialId: certifications.credentialId,
          credentialUrl: certifications.credentialUrl,
          description: certifications.description,
        })
        .from(certifications)
        .orderBy(asc(certifications.sortOrder), desc(certifications.createdAt));

      return rows;
    } catch {
      if (attempt === 1) {
        console.warn(
          "Certifications query unavailable; using verified fallback data."
        );
      }
    }
  }

  return PROFILE.seedCertifications.map((item, idx) => ({
    id: idx + 1,
    title: item.title,
    issuer: item.issuer,
    dateLabel: item.dateLabel,
    credentialId: item.credentialId ?? "",
    credentialUrl: item.credentialUrl ?? "",
    description: item.description ?? "",
  }));
}
