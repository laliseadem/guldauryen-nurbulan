"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

export function Navbar({ showProjects }: { showProjects: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items: NavItem[] = [
    { label: "About", href: "#about" },
    ...(showProjects ? [{ label: "Projects", href: "#projects" }] : []),
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-strong py-3 shadow-lg shadow-black/20"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-[#f0f2f5] transition hover:opacity-90 sm:text-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20b2a6] rounded-md"
        >
          Guldauryen<span className="text-[#20b2a6]">.</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="glass hidden items-center gap-1 rounded-full px-2 py-1 md:flex"
        >
          {items.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-[#7a8491] transition hover:bg-[#1f2830]/70 hover:text-[#f0f2f5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20b2a6]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-[#20b2a6] px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-[#20b2a6]/25 transition hover:bg-[#20b2a6]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5eead4]"
          >
            Contact Me
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="rounded-full p-2 text-[#f0f2f5] transition hover:bg-[#1a2329] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20b2a6] md:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="animate-fade-in mt-3 border-t border-[#242b32] bg-[#0f1418]/95 backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-3 px-6 py-6">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-[#7a8491] transition hover:text-[#f0f2f5]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[#20b2a6] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#20b2a6]/25 transition hover:bg-[#20b2a6]/90"
            >
              Contact Me
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
