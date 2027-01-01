import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DnaHelix } from "@/components/DnaHelix";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0f1418] px-6 text-center text-[#f0f2f5]">
      <div
        className="animate-pulse-glow pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#20b2a6]/15 blur-3xl"
        aria-hidden="true"
      />
      <DnaHelix className="pointer-events-none absolute right-10 top-8 hidden h-[420px] w-auto text-[#20b2a6]/20 md:block" />
      <p className="text-sm font-semibold uppercase tracking-widest text-[#20b2a6]">
        Error 404
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
        Page{" "}
        <span className="font-serif italic text-[#20b2a6]">not found</span>
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#7a8491]">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#20b2a6] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#20b2a6]/25 transition hover:bg-[#20b2a6]/90"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Return Home
      </Link>
    </main>
  );
}
