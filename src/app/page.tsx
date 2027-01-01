import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  Download,
  ExternalLink,
  FlaskConical,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { getPublicCertifications, getPublicProjects } from "@/lib/data";
import { Navbar } from "@/components/Navbar";
import { DnaHelix } from "@/components/DnaHelix";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [projects, certifications] = await Promise.all([
    getPublicProjects(),
    getPublicCertifications(),
  ]);

  const showProjects = projects.length > 0;
  const showCertifications = certifications.length > 0;

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://guldauryen-nurbulan.vercel.app";

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.fullName,
    url: siteUrl,
    image: `${siteUrl}${PROFILE.photoUrl}`,
    jobTitle: "Molecular Biology and Genetics Student",
    description: PROFILE.headline,
    sameAs: [PROFILE.linkedinUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Elâzığ",
      addressCountry: "TR",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "Fırat University",
      },
      {
        "@type": "CollegeOrUniversity",
        name: "National University of Science and Technology POLITEHNICA Bucharest",
      },
    ],
    knowsAbout: [
      "Molecular Biology",
      "Forensic Genetics",
      "Medical Genetics",
      "DNA Extraction",
      "Cell Biology",
      "Biochemistry",
    ],
  };

  const aboutCards = [
    {
      title: "Forensic & Medical Genetics",
      description:
        "Academic focus on molecular biology, DNA extraction, and genetic science aligned with crime investigation.",
      icon: FlaskConical,
      accent: "primary" as const,
    },
    {
      title: "Academic Excellence",
      description:
        "3.70 GPA at Fırat University and 10/10 Erasmus+ study mobility grade at POLITEHNICA Bucharest.",
      icon: GraduationCap,
      accent: "accent" as const,
    },
    {
      title: "Student Leadership",
      description:
        "Former President & Organizer of Fırat University International Student Community, leading events and youth projects.",
      icon: ShieldCheck,
      accent: "primary" as const,
    },
    {
      title: "Multilingual & Global",
      description:
        "Native in Kazakh & Mongolian, full professional Turkish (C1), with working English and Russian.",
      icon: Globe2,
      accent: "accent" as const,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f1418] text-[#f0f2f5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Navbar showProjects={showProjects} />

      <main id="main-content">
        {/* HERO SECTION */}
        <section className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16">
          {/* Subtle DNA helix & ambient orbs matching reference design */}
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden="true"
          >
            <div className="animate-pulse-glow absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#20b2a6]/15 blur-3xl" />
            <div className="animate-pulse-glow absolute right-0 top-1/3 h-80 w-80 rounded-full bg-[#8b5cf6]/15 blur-3xl" />
            <DnaHelix className="absolute -right-12 top-10 hidden h-[560px] w-auto text-[#20b2a6]/25 lg:block" />
            <span className="absolute left-[14%] top-[24%] h-2 w-2 rounded-full bg-[#20b2a6]/50 animate-pulse" />
            <span className="absolute left-[46%] top-[18%] h-1.5 w-1.5 rounded-full bg-[#8b5cf6]/50 animate-pulse" />
            <span className="absolute right-[22%] bottom-[22%] h-2.5 w-2.5 rounded-full bg-[#20b2a6]/40 animate-pulse" />
            <span className="absolute left-[28%] bottom-[16%] h-1.5 w-1.5 rounded-full bg-[#8b5cf6]/40 animate-pulse" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0f1418]/40 via-[#0f1418]/75 to-[#0f1418]" />
          </div>

          <div className="relative mx-auto w-full max-w-7xl px-6">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              {/* Left column */}
              <div className="animate-fade-in space-y-6 lg:col-span-7">
                <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[#20b2a6] sm:text-sm">
                  <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{PROFILE.opportunityBadge}</span>
                </div>

                <div>
                  <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                    Advancing{" "}
                    <span className="animate-gradient-x bg-gradient-to-r from-[#20b2a6] via-[#5eead4] to-[#8b5cf6] bg-clip-text text-transparent">
                      forensic &amp; DNA
                    </span>{" "}
                    science
                  </h1>
                  <p className="mt-3 text-2xl font-semibold text-[#7a8491] sm:text-3xl lg:text-4xl">
                    Molecular Biology &amp; Genetics
                  </p>
                </div>

                <p className="max-w-2xl text-base leading-relaxed text-[#7a8491] sm:text-lg">
                  I’m{" "}
                  <span className="font-medium text-[#f0f2f5]">
                    {PROFILE.fullName}
                  </span>
                  , a fourth-year (final-year) Molecular Biology and Genetics
                  student at Fırat University focused on forensic genetics,
                  medical genetics, and DNA extraction — ready to contribute to
                  crime investigation and research laboratories.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full bg-[#20b2a6] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#20b2a6]/25 transition hover:bg-[#20b2a6]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5eead4]"
                  >
                    Contact Me
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/api/cv"
                    download="Guldauryen-Nurbulan-CV.pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-[#242b32] bg-[#1a2329]/60 px-8 py-4 text-base font-semibold text-[#f0f2f5] transition hover:border-[#20b2a6]/60 hover:bg-[#1a2329] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20b2a6]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download CV
                  </a>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <span className="text-sm text-[#7a8491]">Connect:</span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="glass rounded-full p-2.5 text-[#7a8491] transition hover:border-[#20b2a6]/50 hover:text-[#20b2a6]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Send email"
                    className="glass rounded-full p-2.5 text-[#7a8491] transition hover:border-[#20b2a6]/50 hover:text-[#20b2a6]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="/api/cv"
                    download="Guldauryen-Nurbulan-CV.pdf"
                    aria-label="Download CV PDF"
                    className="glass rounded-full p-2.5 text-[#7a8491] transition hover:border-[#20b2a6]/50 hover:text-[#20b2a6]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right column — floating portrait card */}
              <div className="animate-fade-in-delay flex justify-center lg:col-span-5">
                <div className="animate-float relative w-full max-w-sm">
                  <div
                    className="animate-pulse-glow absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#20b2a6]/40 via-[#8b5cf6]/30 to-[#20b2a6]/20 opacity-70 blur-xl"
                    aria-hidden="true"
                  />
                  <div className="glass-strong relative rounded-3xl p-4 shadow-2xl">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#1f2830]">
                      <Image
                        src={PROFILE.photoUrl}
                        alt={PROFILE.photoAlt}
                        fill
                        priority
                        sizes="(max-width: 640px) 90vw, 384px"
                        className="object-cover object-top"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#0f1418]/80 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <div className="glass absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl p-3">
                        <div>
                          <p className="text-xs text-[#7a8491]">Current Focus</p>
                          <p className="text-sm font-semibold text-[#f0f2f5]">
                            Forensic &amp; Medical Genetics
                          </p>
                        </div>
                        <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#20b2a6] animate-pulse" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 flex justify-center">
              <a
                href="#about"
                className="inline-flex flex-col items-center gap-2 text-xs font-medium text-[#7a8491] transition hover:text-[#20b2a6]"
              >
                <span>Scroll to explore</span>
                <ArrowDown
                  className="h-4 w-4 animate-bounce"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="relative scroll-mt-20 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#20b2a6]">
                  About Me
                </p>
                <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                  Turning curiosity into{" "}
                  <span className="font-serif italic text-[#20b2a6]">
                    scientific impact
                  </span>
                </h2>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#7a8491]">
                  {PROFILE.summaryParagraphs.slice(0, 3).map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="mt-8">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#7a8491]">
                    Core Skills &amp; Focus
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      ...PROFILE.skills.scientific,
                      ...PROFILE.focusAreas.filter(
                        (a) => a !== "DNA Extraction"
                      ),
                    ].map((item) => (
                      <span
                        key={item}
                        className="glass rounded-full px-3.5 py-1.5 text-xs font-medium text-[#f0f2f5]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
                {aboutCards.map((card) => {
                  const Icon = card.icon;
                  const isAccent = card.accent === "accent";
                  return (
                    <article
                      key={card.title}
                      className="glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#20b2a6]/40 hover:shadow-xl hover:shadow-[#20b2a6]/10"
                    >
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                          isAccent
                            ? "bg-[#8b5cf6]/10 text-[#8b5cf6]"
                            : "bg-[#20b2a6]/10 text-[#20b2a6]"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 text-lg font-semibold text-[#f0f2f5]">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#7a8491]">
                        {card.description}
                      </p>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        {showProjects && (
          <section id="projects" className="relative scroll-mt-20 py-24">
            <div className="mx-auto max-w-7xl px-6">
              <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div className="max-w-2xl">
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#20b2a6]">
                    Projects &amp; Initiatives
                  </p>
                  <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                    Featured{" "}
                    <span className="font-serif italic text-[#20b2a6]">
                      projects
                    </span>
                  </h2>
                  <p className="mt-3 text-base text-[#7a8491]">
                    Youth, academic, and social responsibility initiatives
                    coordinated alongside Molecular Biology &amp; Genetics
                    studies.
                  </p>
                </div>
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {projects.map((project) => (
                  <article
                    key={project.id}
                    className="glass group flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#20b2a6]/40 hover:shadow-xl hover:shadow-[#20b2a6]/10"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="glass-strong rounded-full px-3 py-1 text-xs font-medium text-[#20b2a6]">
                        {project.role || "Project"}
                      </span>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title}`}
                          className="glass rounded-full p-2 text-[#7a8491] transition hover:border-[#20b2a6]/50 hover:text-[#20b2a6]"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>

                    <h3 className="mt-4 text-xl font-semibold text-[#f0f2f5] transition group-hover:text-[#5eead4]">
                      {project.title}
                    </h3>

                    {(project.timeframe || project.association) && (
                      <p className="mt-1.5 text-xs font-medium text-[#7a8491]">
                        {[project.timeframe, project.association]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}

                    <p className="mt-3 text-sm leading-relaxed text-[#7a8491]">
                      {project.summary}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* EXPERIENCE SECTION (Timeline matching reference) */}
        <section id="experience" className="relative scroll-mt-20 py-24">
          <div
            className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-[#8b5cf6]/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-6">
            <div className="mb-14 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#20b2a6]">
                Experience
              </p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Leadership, internships &amp;{" "}
                <span className="font-serif italic text-[#20b2a6]">
                  career path
                </span>
              </h2>
            </div>

            <div className="relative space-y-8 before:absolute before:left-5 before:top-2 before:bottom-2 before:w-px before:bg-[#242b32] md:before:left-6">
              {PROFILE.experience.map((exp) => (
                <article
                  key={exp.id}
                  className="relative pl-14 md:pl-16"
                >
                  <span
                    className="glass-strong absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-[#20b2a6]/40 text-[#20b2a6] md:h-12 md:w-12"
                    aria-hidden="true"
                  >
                    <Briefcase className="h-4 w-4 md:h-5 md:w-5" />
                  </span>

                  <div className="glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#20b2a6]/40 hover:shadow-lg hover:shadow-[#20b2a6]/10">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#20b2a6]/10 px-3 py-1 text-xs font-medium text-[#20b2a6]">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {exp.period}
                      </span>
                      {exp.employmentType && (
                        <span className="rounded-full bg-[#8b5cf6]/10 px-3 py-1 text-xs font-medium text-[#8b5cf6]">
                          {exp.employmentType}
                        </span>
                      )}
                      <span className="text-xs text-[#7a8491]">
                        {exp.location}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-semibold text-[#f0f2f5]">
                      {exp.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[#20b2a6]/90">
                      {exp.organization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#7a8491]">
                      {exp.description}
                    </p>
                    {exp.note && (
                      <p className="mt-3 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3.5 py-2 text-xs leading-relaxed text-amber-200">
                        {exp.note}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>

            {/* Volunteering */}
            <div className="mt-16">
              <h3 className="mb-6 flex items-center gap-2.5 text-2xl font-bold text-[#f0f2f5]">
                <HeartHandshake
                  className="h-6 w-6 text-[#20b2a6]"
                  aria-hidden="true"
                />
                Volunteering
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                {PROFILE.volunteering.map((vol) => (
                  <article
                    key={vol.id}
                    className="glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#20b2a6]/40"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#20b2a6]/10 px-3 py-1 text-xs font-medium text-[#20b2a6]">
                        {vol.period}
                      </span>
                      <span className="text-xs text-[#7a8491]">{vol.cause}</span>
                    </div>
                    <h4 className="mt-3 text-lg font-semibold text-[#f0f2f5]">
                      {vol.role}
                    </h4>
                    <p className="text-sm font-medium text-[#20b2a6]/90">
                      {vol.organization}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-sm text-[#7a8491]">
                      {vol.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#20b2a6]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="relative scroll-mt-20 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#20b2a6]">
                Education
              </p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Academic{" "}
                <span className="font-serif italic text-[#20b2a6]">
                  background
                </span>
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {PROFILE.education.map((edu) => (
                <article
                  key={edu.id}
                  className="glass flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#20b2a6]/40 hover:shadow-lg hover:shadow-[#20b2a6]/10"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#20b2a6]/10 text-[#20b2a6]">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </span>
                    {edu.grade && (
                      <span className="rounded-full bg-[#8b5cf6]/10 px-3 py-1 text-xs font-semibold text-[#8b5cf6]">
                        Grade: {edu.grade}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#f0f2f5]">
                    {edu.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#20b2a6]/90">
                    {edu.degree} — {edu.field}
                  </p>
                  <p className="mt-1 text-xs text-[#7a8491]">{edu.period}</p>
                  {edu.description && (
                    <p className="mt-3 text-sm leading-relaxed text-[#7a8491]">
                      {edu.description}
                    </p>
                  )}
                  {edu.highlights && (
                    <ul className="mt-3 space-y-1 text-sm text-[#7a8491]">
                      {edu.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#20b2a6]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS, LANGUAGES & HONORS */}
        <section id="skills" className="relative scroll-mt-20 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#20b2a6]">
                Skills &amp; Recognition
              </p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Capabilities &amp;{" "}
                <span className="font-serif italic text-[#20b2a6]">
                  awards
                </span>
              </h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              <div className="glass rounded-2xl p-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-[#f0f2f5]">
                  <FlaskConical
                    className="h-5 w-5 text-[#20b2a6]"
                    aria-hidden="true"
                  />
                  Science &amp; Lab
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {PROFILE.skills.scientific.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#20b2a6]/30 bg-[#20b2a6]/10 px-3 py-1.5 text-xs font-medium text-[#5eead4]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-[#f0f2f5]">
                  <ShieldCheck
                    className="h-5 w-5 text-[#8b5cf6]"
                    aria-hidden="true"
                  />
                  Leadership &amp; Teamwork
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {PROFILE.skills.leadershipAndCollaboration.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#242b32] bg-[#1f2830] px-3 py-1.5 text-xs font-medium text-[#f0f2f5]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="glass rounded-2xl p-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-[#f0f2f5]">
                  <Globe2
                    className="h-5 w-5 text-[#20b2a6]"
                    aria-hidden="true"
                  />
                  Languages
                </h3>
                <ul className="mt-4 space-y-3">
                  {PROFILE.languages.map((lang) => (
                    <li key={lang.name}>
                      <div className="flex items-baseline justify-between text-xs">
                        <span className="font-semibold text-[#f0f2f5]">
                          {lang.name}
                        </span>
                        <span className="text-[#7a8491]">
                          {lang.proficiency}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#1f2830]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#20b2a6] to-[#8b5cf6]"
                          style={{ width: `${lang.levelPercent}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Honors & Awards */}
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {PROFILE.awards.map((award) => (
                <article
                  key={award.id}
                  className="glass rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#20b2a6]/40"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#20b2a6]/10 text-[#20b2a6]">
                      <Trophy className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-[#f0f2f5]">
                        {award.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#20b2a6]/90">
                        {award.issuer} · {award.dateLabel}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#7a8491]">
                    {award.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}
        {showCertifications && (
          <section id="certifications" className="relative scroll-mt-20 py-24">
            <div className="mx-auto max-w-7xl px-6">
              <div className="mb-12 max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#20b2a6]">
                  Licenses &amp; Certifications
                </p>
                <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                  Verified{" "}
                  <span className="font-serif italic text-[#20b2a6]">
                    credentials
                  </span>
                </h2>
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {certifications.map((cert) => (
                  <article
                    key={cert.id}
                    className="glass flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#20b2a6]/40"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#20b2a6]/10 text-[#20b2a6]">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </span>
                      {cert.dateLabel && (
                        <span className="rounded-full bg-[#1f2830] px-3 py-1 text-xs font-medium text-[#7a8491]">
                          {cert.dateLabel}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[#f0f2f5]">
                      {cert.title}
                    </h3>
                    {cert.issuer && (
                      <p className="mt-1 text-xs font-medium text-[#20b2a6]/90">
                        {cert.issuer}
                      </p>
                    )}
                    {cert.description && (
                      <p className="mt-2.5 text-xs leading-relaxed text-[#7a8491]">
                        {cert.description}
                      </p>
                    )}
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4">
                      {cert.credentialId && (
                        <span className="text-[11px] text-[#7a8491]">
                          ID: {cert.credentialId}
                        </span>
                      )}
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#20b2a6] hover:underline"
                        >
                          Verify
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CONTACT SECTION */}
        <section id="contact" className="relative scroll-mt-20 py-24">
          <div
            className="pointer-events-none absolute left-1/4 bottom-0 h-80 w-80 rounded-full bg-[#20b2a6]/10 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-7xl px-6">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-[#20b2a6]">
                Get In Touch
              </p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Let’s connect for{" "}
                <span className="font-serif italic text-[#20b2a6]">
                  opportunities
                </span>
              </h2>
              <p className="mt-3 text-base text-[#7a8491]">
                Recruiters, forensic laboratories, and academic supervisors are
                welcome to reach out regarding internships, research, or
                DNA-related roles.
              </p>
            </div>

            <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="glass flex items-center gap-4 rounded-2xl p-5 transition hover:border-[#20b2a6]/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#20b2a6]/10 text-[#20b2a6]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#7a8491]">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-[#f0f2f5]">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <div className="glass flex items-center gap-4 rounded-2xl p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#20b2a6]/10 text-[#20b2a6]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#7a8491]">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-[#f0f2f5]">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass flex items-center gap-4 rounded-2xl p-5 transition hover:border-[#20b2a6]/40"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#20b2a6]/10 text-[#20b2a6]">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#7a8491]">
                      LinkedIn
                    </p>
                    <p className="text-sm font-semibold text-[#f0f2f5]">
                      guldauryen-nurbulan
                    </p>
                  </div>
                </a>
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#242b32] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <Link
              href="/"
              className="text-lg font-bold tracking-tight text-[#f0f2f5]"
            >
              Guldauryen<span className="text-[#20b2a6]">.</span>
            </Link>
            <p className="mt-1 text-xs text-[#7a8491]">
              Molecular Biology &amp; Genetics · {PROFILE.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#7a8491]">
            <a href="#about" className="transition hover:text-[#f0f2f5]">
              About
            </a>
            <a href="#experience" className="transition hover:text-[#f0f2f5]">
              Experience
            </a>
            <a href="#education" className="transition hover:text-[#f0f2f5]">
              Education
            </a>
            <Link href="/admin" className="transition hover:text-[#f0f2f5]">
              Admin
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="glass rounded-full p-2 text-[#7a8491] transition hover:border-[#20b2a6]/50 hover:text-[#20b2a6]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="glass rounded-full p-2 text-[#7a8491] transition hover:border-[#20b2a6]/50 hover:text-[#20b2a6]"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href="/api/cv"
              download="Guldauryen-Nurbulan-CV.pdf"
              aria-label="Download CV"
              className="glass rounded-full p-2 text-[#7a8491] transition hover:border-[#20b2a6]/50 hover:text-[#20b2a6]"
            >
              <Download className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
