import type { Metadata } from "next";
import "./globals.css";
import { PROFILE } from "@/data/profile";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://guldauryen-nurbulan.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.fullName} — Molecular Biology & Forensic Genetics`,
    template: `%s | ${PROFILE.fullName}`,
  },
  description:
    "Molecular Biology and Genetics student at Fırat University focused on forensic genetics, medical genetics, and DNA extraction. Open to internships and opportunities in crime investigation and forensic science.",
  keywords: [
    "Guldauryen Nurbulan",
    "Molecular Biology and Genetics",
    "Forensic Genetics",
    "Medical Genetics",
    "DNA Extraction",
    "Fırat University",
    "Erasmus+",
    "Forensic Science Internship",
  ],
  authors: [{ name: PROFILE.fullName }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: PROFILE.fullName,
    title: `${PROFILE.fullName} — Forensic & Medical Genetics Portfolio`,
    description:
      "Fourth-year (final-year) Molecular Biology and Genetics student open to internships and roles in crime investigation, forensic science, and DNA-related work.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.fullName} — Forensic & Medical Genetics Portfolio`,
    description:
      "Molecular Biology & Genetics student open to internships and roles in forensic science, crime investigation, and DNA-related work.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,600;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#0f1418] text-[#f0f2f5] antialiased selection:bg-[#20b2a6]/25 selection:text-[#5eead4]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#20b2a6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
