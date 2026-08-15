# Global Voices Summit 2026 — Website

A single-page event website plus a password-protected admin panel for live-editing content. Built with **Next.js 14 (App Router) + TypeScript + Tailwind + Convex + Stripe**.

---

## 🖥️ Run locally

These steps start the site on your machine in ~3 minutes.

### Prerequisites

- **Node.js 18+** (Node 20 LTS recommended) — `node --version`
- **npm 9+** (ships with Node)
- A free **Convex** account — https://dashboard.convex.dev (GitHub login is fine)
- *(Optional)* A **Stripe** test key — https://dashboard.stripe.com/test/apikeys (only needed if you want to exercise the real checkout flow; otherwise the demo fallback works)
- *(Optional)* A **Google Form** endpoint URL — only needed if you want registrations to land in Google Sheets

### 1. Install dependencies

```powershell
cd d:\attachement_task
npm install
```

### 2. Create your env file

```powershell
copy .env.example .env.local
```

Open `.env.local` and fill in anything you have. The defaults work for a smoke test:

```env
# Required — Convex will fill NEXT_PUBLIC_CONVEX_URL in for you in step 3
CONVEX_DEPLOY_KEY=
NEXT_PUBLIC_CONVEX_URL=

# Optional — leave as *_replace_me and Stripe/Google Form flows fall back to demo mode
STRIPE_SECRET_KEY=sk_test_replace_me
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_replace_me
STRIPE_WEBHOOK_SECRET=whsec_replace_me
NEXT_PUBLIC_REGISTRATION_FORM_URL=https://docs.google.com/forms/d/e/FORM_ID/formResponse

# Admin login (change these!)
ADMIN_USERNAME=admin
ADMIN_PASSWORD=summit2026
```

### 3. Start Convex (creates your dev deployment)

Open a **second terminal** in the same folder and run:

```powershell
npx convex dev
```

On first run it will:
1. Prompt you to log in via the browser
2. Ask you to create or select a Convex project
3. Create a **dev deployment**
4. Generate `convex/_generated/*` files
5. Write `NEXT_PUBLIC_CONVEX_URL` into `.env.local` automatically

Leave this terminal running — it watches your `convex/` folder and re-syncs on save.

### 4. Seed the database with demo content

Open a **third terminal** in the same folder:

```powershell
npx convex run seed:run
```

This populates speakers, team, advisory, programme days/sessions, partners, donation tiers, why-cards, key issues, regional focus, engagement cards, media items, and about-page slugs.

> If `seed:run` is rejected, expose it as a mutation: add `export const run = mutation(...)` at the bottom of `convex/seed.ts`, save, then re-run.

### 5. Start the Next.js dev server

Back in your **first terminal**:

```powershell
npm run dev
```

The site will be at:

| URL | What it is |
| --- | --- |
| http://localhost:3000 | Public homepage + sub-pages |
| http://localhost:3000/admin | Admin login (default: `admin` / `summit2026`) |
| http://localhost:3000/about/team | Team sub-page |
| http://localhost:3000/about/agenda | Agenda sub-page |
| http://localhost:3000/media/books | Media archive (5 categories) |

### 6. (Optional) Stripe webhooks

If you want to test Stripe locally:

```powershell
# install once
npm i -g stripe-cli

# in another terminal — forwards Stripe events to your Next.js API route
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Copy the `whsec_…` it prints into `STRIPE_WEBHOOK_SECRET` in `.env.local` and restart `npm run dev`.

### Local development cheat sheet

| Task | Command |
| --- | --- |
| Start everything | `npx convex dev` (terminal 1) · `npm run dev` (terminal 2) |
| Re-seed data | `npx convex run seed:run` |
| Wipe + re-seed | `npx convex run seed:clear` then `npx convex run seed:run` (if you add a `clear` mutation) |
| Typecheck only | `npx tsc --noEmit` |
| Production build | `npm run build` then `npm start` |
| View Convex logs | `npx convex logs` |

### Troubleshooting

- **`npx convex dev` fails to log in** — make sure you're not behind a corporate proxy and that your browser can reach `convex.dev`.
- **`NEXT_PUBLIC_CONVEX_URL` is empty** — `.env.local` is only updated when Convex dev is running. Open the terminal where `npx convex dev` is running and check for errors.
- **Admin login returns 401** — `ADMIN_USERNAME` / `ADMIN_PASSWORD` in `.env.local` must match the values in Convex env. They're set on the Convex dashboard under **Settings → Environment Variables** for your deployment.
- **`tsc` complains about missing `convex/_generated`** — run `npx convex dev` once to generate them, or `npx convex codegen` if you only need the types.
- **Port 3000 already in use** — `npm run dev -- -p 3001`.
- **Stripe Checkout redirects to a demo URL** — your `STRIPE_SECRET_KEY` still contains `replace_me`. Use a real `sk_test_…` key.

---

## 🚀 Deploy

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin main
```

### 2. Provision Convex (one-time)

```bash
# creates the dev deployment + convex/_generated, writes NEXT_PUBLIC_CONVEX_URL to .env.local
npx convex dev
```

For prod, create a prod deployment in the Convex dashboard
(https://dashboard.convex.dev → your project → Settings → Deployments → "Create Production Deployment").
Copy the two values shown:
- **Deployment URL** → goes into Vercel env as `NEXT_PUBLIC_CONVEX_URL`
- **Deploy key** (prod:…) → goes into Vercel env as `CONVEX_DEPLOY_KEY`

### 3. Deploy + seed prod

Push your functions first (this also runs typecheck + codegen):

```bash
CONVEX_DEPLOY_KEY=prod:... npx convex deploy
```

Then seed the prod database:

```bash
CONVEX_DEPLOY_KEY=prod:... npx convex run seed:run
```

### 4. Deploy to Vercel

Option A — via the dashboard:
1. Go to https://vercel.com/new
2. Import the GitHub repo
3. Add the environment variables from `.env.example` (prod values)
4. Click **Deploy**

Option B — via CLI:
```bash
npm i -g vercel
vercel link
vercel env add NEXT_PUBLIC_CONVEX_URL production
vercel env add STRIPE_SECRET_KEY production
vercel env add NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY production
vercel env add STRIPE_WEBHOOK_SECRET production
vercel env add NEXT_PUBLIC_REGISTRATION_FORM_URL production
vercel env add ADMIN_USERNAME production
vercel env add ADMIN_PASSWORD production
vercel --prod
```

### 5. Wire Convex to Vercel

In your Convex dashboard, add the Vercel deployment URL to **Authentication > Authorized Origins** so the admin login works in production.

### CI

`.github/workflows/ci.yml` runs `npx convex codegen`, `tsc --noEmit`, and `next build` on every PR. Add the same env vars listed in `.env.example` as **GitHub Actions secrets**.

---

## 📝 Admin panel

Visit `/admin`. Default credentials are configurable via env vars:

```
ADMIN_USERNAME=admin
ADMIN_PASSWORD=summit2026
```

After login you'll see 13 tabs (Event & Brand, Speakers, Team, Advisory Council, Programme, Partners, Donations, Why this Summit, Key Issues, Regional Focus, Engage Cards, Media & Publications, About Pages). Every change writes to Convex and updates the live site instantly — no redeploy.

## 💳 Registration & donations (stubs)

- **Registration form** posts to a Google Form endpoint. Set `NEXT_PUBLIC_REGISTRATION_FORM_URL` in `.env.local` (the entry IDs need to match your Google Form's field IDs). Until set, the form still saves a backup row to Convex so organisers don't lose any signups.
- **Donations** go through Stripe Checkout. Set `STRIPE_SECRET_KEY` to a real `sk_test_…` or `sk_live_…` key in `.env.local`. If the key contains `replace_me` the API returns a demo URL so the UX is testable end-to-end. Stripe Price IDs and Payment Links on each donation tier are editable from the admin panel.

## 🔧 Environment variables

See `.env.example` for the full list. The required-by-CI ones are:

```
NEXT_PUBLIC_CONVEX_URL=...         # auto-populated by `npx convex dev`
STRIPE_SECRET_KEY=sk_test_replace_me
NEXT_PUBLIC_REGISTRATION_FORM_URL=https://docs.google.com/forms/d/e/FORM_ID/formResponse
ADMIN_USERNAME=admin
ADMIN_PASSWORD=summit2026
```

## Tech notes

- All content is rendered via Convex `useQuery` hooks, so the homepage reacts in real time when admins save changes.
- Images are uploaded to Convex storage via a one-time upload URL (`api.storage.generateUploadUrl`), then referenced by `Id<"_storage">`.
- The homepage is composed of 9 sections in `app/page.tsx`. Each section is its own component in `components/`.
- Sub-pages are at `/about/team`, `/about/advisory`, `/about/agenda`, `/about/overview`, `/about/resolution`, `/about/five-year-plan`, `/about/partnership`, and `/media/[books|research|reports|videos|articles]`.

## File map

```
app/                  # Next.js routes
components/           # Homepage + nav + admin UI
convex/               # Backend (schema, queries, mutations, seed)
  schema.ts           # 13 tables
  seed.ts             # Realistic demo content
  auth.ts             # Simple credential login
  storage.ts          # Image upload / URL helpers
  *.ts                # CRUD per entity
tailwind.config.ts    # Custom palette (ink / accent / gold) + marquee keyframes
```