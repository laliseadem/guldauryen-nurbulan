# Guldauryen Nurbulan — Personal Portfolio

A production-ready personal portfolio website built for **Guldauryen Nurbulan**, a Molecular Biology and Genetics student at Fırat University focusing on **forensic genetics, medical genetics, and DNA extraction**.

## Features

- **Verified profile data only** (sourced from her LinkedIn profile export `profile.pdf` and signed-in LinkedIn profile; no invented facts, grades, skills, or testimonials; no phone number, home address, or date of birth published).
- **Subtle forensic/DNA design:** deep navy, teal accent, minimal DNA double-helix motif, light & dark mode, mobile-first layout, and `prefers-reduced-motion` support.
- **Dynamic PDF CV download** (`GET /api/cv`) generated directly from her profile and live database records.
- **Contact form** (`POST /api/contact`) with Zod validation, honeypot spam protection, per-IP rate limiting, Neon Postgres storage, and Resend email notifications.
- **Password-protected `/admin` dashboard** to read/delete messages and add/edit/delete projects and certifications.
- **SEO ready:** semantic metadata, dynamic Open Graph image, `sitemap.xml`, `robots.txt`, and a custom 404 page.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4
- **Database:** Neon Postgres + Drizzle ORM
- **Email:** Resend
- **Validation:** Zod
- **PDF CV:** `pdf-lib`

---

## Local Development Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local` (or `.env` for Drizzle CLI commands) and fill in the values:
   ```bash
   cp .env.example .env.local
   ```

   | Variable | Description |
   | --- | --- |
   | `DATABASE_URL` | Neon Postgres connection string (`?sslmode=require`) |
   | `RESEND_API_KEY` | API key from Resend |
   | `RESEND_FROM_EMAIL` | Verified sender address (e.g. `Portfolio Contact <onboarding@resend.dev>` for testing) |
   | `CONTACT_TO_EMAIL` | Recipient email for contact form notifications (`gulkanurbulan@gmail.com`) |
   | `ADMIN_PASSWORD` | Strong password to sign in to `/admin` |
   | `SESSION_SECRET` | Random secret (32+ chars) for signing HTTP-only admin cookies |
   | `NEXT_PUBLIC_SITE_URL` | Public URL of your deployed site (e.g. `https://guldauryen-nurbulan.vercel.app`) |

   Generate a random `SESSION_SECRET`:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

---

## Step-by-Step: Create Neon Postgres Database

1. Go to [Vercel Dashboard](https://vercel.com/dashboard) → **Storage** → **Create Database** → choose **Neon (Serverless Postgres)** from the Marketplace (or create a free project directly at [console.neon.tech](https://console.neon.tech)).
2. Copy the **pooled** connection string (`postgresql://...sslmode=require`).
3. Paste it into `DATABASE_URL` in `.env` / `.env.local` (and into your Vercel project's Environment Variables).

## Step-by-Step: Run Migrations & Seed Real Data

```bash
# Generate SQL migration (already included in ./drizzle if generated)
npm run db:generate

# Apply migrations to your Neon database
npm run db:migrate

# Seed Guldauryen's real projects and certifications (idempotent)
npm run db:seed
```

> **Note:** `npm run db:seed` can be run safely multiple times without duplicating rows.

---

## Step-by-Step: Set Up Resend Email Notifications

1. Create an account at [resend.com](https://resend.com).
2. In **API Keys**, create a new API key and save it as `RESEND_API_KEY`.
3. For quick testing, use `RESEND_FROM_EMAIL="Portfolio Contact <onboarding@resend.dev>"` (Resend lets you send test emails to your own verified Resend account email).
4. For production delivery to `gulkanurbulan@gmail.com` from your own domain:
   - Go to **Domains** in Resend, add your domain, and add the requested DNS records (DKIM/SPF).
   - Once verified, set `RESEND_FROM_EMAIL="Portfolio Contact <contact@yourdomain.com>"`.
5. Set `CONTACT_TO_EMAIL="gulkanurbulan@gmail.com"`.

---

## Deploy on Vercel

1. Push this repository to GitHub (or GitLab / Bitbucket).
2. Open [vercel.com/new](https://vercel.com/new) and import the repository.
3. In **Project Settings → Environment Variables**, add every variable from `.env.example`:
   - `DATABASE_URL`
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
   - `CONTACT_TO_EMAIL`
   - `ADMIN_PASSWORD`
   - `SESSION_SECRET`
   - `NEXT_PUBLIC_SITE_URL`
4. Click **Deploy**.
5. After the first deployment (or once `DATABASE_URL` is configured locally), run:
   ```bash
   npm run db:migrate
   npm run db:seed
   ```
6. Visit `/admin` to sign in with `ADMIN_PASSWORD` and manage messages, projects, and certifications.

---

## Project Scripts

- `npm run dev` — Start local dev server
- `npm run build` — Production build check
- `npm run start` — Start production server
- `npm run db:generate` — Generate Drizzle SQL migrations
- `npm run db:migrate` — Apply migrations to `DATABASE_URL`
- `npm run db:seed` — Seed verified LinkedIn projects & certifications
