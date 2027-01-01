import type { Metadata } from "next";
import { isAuthenticatedAdmin, isAdminAuthConfigured } from "@/lib/auth";
import { isDatabaseConfigured } from "@/db";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const authenticated = await isAuthenticatedAdmin();
  return (
    <AdminDashboard
      initialAuthenticated={authenticated}
      dbConfigured={isDatabaseConfigured()}
      authConfigured={isAdminAuthConfigured()}
    />
  );
}
