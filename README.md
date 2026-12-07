# Project-1

> **Creators Aren't Content, They're Assets**

Project-1 turns creators into investable tokens. Fans can buy, sell, and grow with the creators they believe in, and creators get upfront capital without ads, sponsorships, or giving up equity.

**Languages:** English · [العربية](README.ar.md) · the UI now ships **Arabic-first with full RTL layout** (see [docs/RTL-ARABIC.md](docs/RTL-ARABIC.md)).

![Project-1 preview](public/images/preview.png)

---

## Screenshots

### Arabic (RTL, default)

| Landing | Login | Dashboard |
|---|---|---|
| ![Landing (Arabic)](docs/screenshots/ar/01-landing.png) | ![Login (Arabic)](docs/screenshots/ar/04-login.png) | ![Dashboard (Arabic)](docs/screenshots/ar/06-dashboard.png) |

| Market | IPOs | Portfolio |
|---|---|---|
| ![Market (Arabic)](docs/screenshots/ar/07-market.png) | ![IPOs (Arabic)](docs/screenshots/ar/08-ipos.png) | ![Portfolio (Arabic)](docs/screenshots/ar/09-portfolio.png) |

| Activity | Settings | Creator onboarding |
|---|---|---|
| ![Activity (Arabic)](docs/screenshots/ar/10-activity.png) | ![Settings (Arabic)](docs/screenshots/ar/11-settings.png) | ![Creator onboarding (Arabic)](docs/screenshots/ar/12-creator-onboarding.png) |

<details>
<summary>English versions of the same screens</summary>

| Dashboard | Landing | Creator onboarding |
|---|---|---|
| ![Dashboard (English)](docs/screenshots/en/06-dashboard.png) | ![Landing (English)](docs/screenshots/en/01-landing.png) | ![Creator onboarding (English)](docs/screenshots/en/12-creator-onboarding.png) |

The English originals live in `docs/screenshots/en/`, and the Arabic counterparts in `docs/screenshots/ar/`. Both sets use the same filenames.

</details>

---

## Features

### Public site (landing)

- **Hero** with floating platform logos, an animated dashboard preview, and a GSAP scroll effect on the headline.
- **Waitlist** with email + one-time-code (OTP) verification, plus a live animated counter of sign-ups (`/api/waitlist`).
- **Feature sections**: capital raising, creator-growth participation, the Initial Royalty Offering (IRO), and bootstrapped liquidity that graduates to an orderbook.
- **How it works**: a three-step explainer that auto-advances every 7 seconds.
- **FAQ** accordion with six questions.
- **Navbar** that hides on scroll, a responsive mobile menu, and a live GitHub star count.
- **Newsletter** sign-up in the footer (`/api/newsletter`).
- **About** (founder's note and mission) and **Contact** pages. Contact opens a pre-filled mail draft.

### Authenticated app (`/dashboard`, `/market`, `/ipos`, `/portfolio`, `/activity`, `/settings`)

| Screen | What it shows |
|---|---|
| Dashboard | Four KPI cards, featured IPOs, trending creators, and a recent-activity feed. |
| Market | Searchable creator-token list with category filter and sort by market cap, price, 24h change, or volume. |
| IPOs | Active offerings with search, category filter, and sort by ending soon, most funded, or highest raised. Each card shows a funding progress bar. |
| Portfolio | Total value, today's change, best performer, holdings table (average vs current price), and asset allocation. |
| Activity | Transaction history with search, status filter, and type filter. Includes a relative-time formatter. |
| Settings | Profile form, connected-wallet display (masked address), KYC status, notification toggles, and a "disconnect wallet" danger zone. |

### Creator onboarding (`/creator-onboarding`)

A five-step wizard that validates each step with Zod before advancing:

1. **Creator identity**: name, handle, category, bio, Solana wallet address.
2. **Token blueprint**: token name, symbol, pitch, funding goal, and supply.
3. **Social proof**: linked platforms with handles and URLs.
4. **Verification**: document type, file reference, and notes, with a KYC notice.
5. **Final review**: read-only summary and content-ownership declaration.

---

## Internationalisation and RTL

The interface is now **Arabic-first**:

- `app/layout.tsx` renders `<html lang="ar" dir="rtl">`, and the page metadata and JSON-LD are in Arabic.
- **Tajawal** (via `next/font/google`) is the Arabic typeface, with Figtree as the Latin fallback.
- Physical Tailwind utilities were converted to logical ones (`ml-`→`ms-`, `pl-`→`ps-`, `left-`→`start-`, `text-left`→`text-start`, `border-l`→`border-s`, and so on), so layouts mirror correctly.
- The protected sidebar slides from the correct side in both directions.
- Validation messages, toasts, and the OTP email template are translated too.

Full details, including the translation map and a checklist for adding new screens, are in [docs/RTL-ARABIC.md](docs/RTL-ARABIC.md).

> **Not yet included:** a runtime English/Arabic toggle. The app is translated in place. The English strings are preserved in git history and in the English screenshots.

---

## Tech stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4, shadcn-style UI primitives, `tw-animate-css`
- **Animation:** Motion (`motion/react`), GSAP with ScrollTrigger
- **Forms and validation:** React Hook Form, Zod
- **Data:** TanStack Query; Prisma with Neon (`@prisma/adapter-neon`)
- **Email:** Nodemailer (Gmail SMTP) for OTP codes
- **Bot protection:** Google reCAPTCHA v3 provider
- **Icons and fonts:** Lucide, React Icons, Tajawal, Figtree, Geist

---

## Getting started

### Prerequisites

- Node.js 20+ (Node 22 was used to produce the screenshots)
- npm or pnpm

### Install and run

```bash
git clone https://github.com/aldoyh/project-two-ar.git
cd project-two-ar

npm ci          # runs `prisma generate` via postinstall
npm run dev     # http://localhost:3000
```

### Environment variables

The repository does not include an `.env.example` file yet. Create `.env.local` with the variables your environment needs:

| Variable | Used by | Purpose |
|---|---|---|
| `DATABASE_URL` | `lib/prisma.ts`, Prisma | Neon / PostgreSQL connection string |
| `NEXT_PUBLIC_API_URL` | `services/auth` | Backend for auth (defaults to `http://localhost:5000/api`) |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | `app/providers.tsx` | reCAPTCHA v3 site key |
| `GMAIL_USER`, `GMAIL_APP_PASS` | `lib/mail.ts` | Gmail account used to send OTP emails |

### Useful scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | `prisma generate` and then `next build` |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run db:push` / `db:migrate` / `db:studio` | Prisma schema and database tools |

### Production routing

`middleware.ts` restricts production traffic to the public pages (`/`, `/about`, `/contact`) and two API routes (`/api/waitlist`, `/api/newsletter`). Every other route redirects to `/` in production. Development allows all routes.

---

## Project structure

```
├── app/
│   ├── (auth)/              # login, signup, shared auth layout
│   ├── (protected)/         # dashboard, market, ipos, portfolio, activity, settings
│   ├── creator-onboarding/  # five-step creator wizard
│   ├── about/, contact/     # public marketing pages
│   ├── api/waitlist/        # waitlist + OTP verification
│   ├── api/newsletter/      # newsletter sign-up
│   └── layout.tsx           # RTL root, Tajawal font, Arabic metadata
├── components/
│   ├── landing-page/        # navbar, hero, features, how-it-works, FAQ, waitlist, footer
│   ├── dashboard/           # StatCard, CreatorCard, ActivityFeed, TokenTable
│   ├── onboarding/          # wizard sidebar and steps
│   ├── auth/                # AuthCard
│   └── ui/                  # reusable primitives (Button, Input, Select, Field…)
├── lib/                     # Prisma client, mailer, Zod schemas, utils
├── prisma/                  # schema and migrations
├── services/auth/           # auth API calls, types, React Query hooks
├── public/images/           # logos, hero, feature, and social assets
└── docs/                    # RTL guide and screenshots (en / ar)
```

---

## Known limitations

- Dashboard, market, IPO, portfolio, and activity screens use **mock data**. The creator-onboarding submit is also mocked (it waits two seconds and logs the payload).
- The "Help" link in the sidebar points to `/help`, which does not exist yet.
- The Google and Twitter sign-in buttons are presentational only.
- `middleware.ts` blocks protected routes in production, so the authenticated app is only reachable in development until that policy changes.

---

## Links

- **Twitter / X:** [@athrix_codes](https://x.com/athrix_codes)
- **Original repository:** [Atharvsinh-codez/Project-1](https://github.com/Atharvsinh-codez/Project-1)

## License

See [LICENSE](LICENSE). The project is proprietary, with all rights reserved, per the upstream repository.

---

Built with ❤️ by Atharv · Arabic translation and RTL by the `aldoyh` fork
