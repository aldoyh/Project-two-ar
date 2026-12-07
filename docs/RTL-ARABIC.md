# Arabic and RTL implementation notes

This document describes how the Project-1 interface was translated to Arabic and laid out right-to-left, what changed in the code, and how to keep new screens consistent.

## 1. Root setup

| Concern | Where | What |
|---|---|---|
| Document direction | `app/layout.tsx` | `<html lang="ar" dir="rtl">` |
| Arabic typeface | `app/layout.tsx`, `app/globals.css` | `Tajawal` loaded through `next/font/google` (`arabic` + `latin` subsets) as `--font-tajawal`. `html:lang(ar) body` uses it, falling back to Figtree. |
| Metadata and SEO | `app/layout.tsx` | Arabic title, description, keywords, Open Graph `ar_BH`, and `alternates.languages`. JSON-LD gets `inLanguage: "ar"`. |
| Email | `lib/mail.ts` | OTP email is `dir="rtl" lang="ar"` with an Arabic body and subject. |

Brand names (`Project-1`, `draviya`) stay in Latin script because they are proper nouns. Descriptive product names such as the header tagline "Creator Stock Exchange" are translated (بورصة المبدعين).

## 2. Logical layout utilities

Physical direction utilities were converted to logical ones so that spacing and positioning mirror automatically. The conversion was applied to every TSX file under `app/` and `components/`.

| Before (physical) | After (logical) |
|---|---|
| `ml-*` / `mr-*` | `ms-*` / `me-*` |
| `pl-*` / `pr-*` | `ps-*` / `pe-*` |
| `left-*` / `right-*` | `start-*` / `end-*` |
| `text-left` / `text-right` | `text-start` / `text-end` |
| `border-l*` / `border-r*` | `border-s*` / `border-e*` |
| `rounded-l-*` / `rounded-r-*` | `rounded-s-*` / `rounded-e-*` |

Flex and grid order reverses automatically under `dir="rtl"`, so the remaining layout needed no changes.

### Cases that needed manual handling

- **Protected sidebar slide-out.** The closed state is `ltr:-translate-x-full rtl:translate-x-full`. The desktop override is `lg:translate-x-0!` (important), because the RTL variant otherwise hid the sidebar on large screens.
- **Sidebar and main content spacing.** The sidebar is `fixed inset-y-0 start-0`, and the main column uses `ms-80`, so the content stays clear of the sidebar on the right.
- **Mobile menu backdrop and drawer.** They use the same `start` and `translate` rules.

## 3. Translation coverage

| Area | Files | Status |
|---|---|---|
| Landing: navbar, hero, features, how-it-works, FAQ, waitlist, newsletter, footer | `components/landing-page/**` | Translated |
| About and contact | `app/about`, `app/contact` | Translated (contact option values are Arabic too) |
| Auth | `app/(auth)/**`, `components/auth`, `lib/schemas/auth-schema.ts` | Translated |
| Protected shell and pages | `app/(protected)/**`, `components/dashboard/**` | Translated |
| Creator onboarding | `app/creator-onboarding`, `components/onboarding/**`, `lib/schemas/onboarding-schema.ts` | Translated |
| API error messages | `app/api/waitlist`, `app/api/newsletter` | Translated |
| OTP email | `lib/mail.ts` | Translated |

### Deliberately left in English

- **Mock creator and person names** (for example "Emma Davis", "Alex Chen"). These are sample data, not UI copy.
- **Ticker-style symbols and technical identifiers** such as `IRO`, `KYC`, `SMS`, `Solana`, and `Base58`, which are used in Arabic copy as-is.
- **Placeholder values** like `you@example.com`, `name@gmail.com`, and `@username`, which are formats rather than language.

## 4. Terminology

| English | Arabic used |
|---|---|
| Creator | مبدع |
| Token | رمز |
| IPO / Initial Public Offering | اكتتاب / الطرح العام الأولي |
| Initial Royalty Offering (IRO) | الطرح الأولي للعوائد (IRO) |
| Bonding curve | منحنى الربط |
| Orderbook | دفتر الأوامر |
| Portfolio | المحفظة |
| Activity | النشاط |
| Waitlist | قائمة الانتظار |
| KYC | التحقق من الهوية (KYC) |
| Verification code (OTP) | رمز التحقق |

## 5. Checklist for new screens

1. Root `html` remains `lang="ar" dir="rtl"`. Do not add a second `dir` attribute on pages.
2. Use logical utilities: `ms-`, `me-`, `ps-`, `pe-`, `start-`, `end-`, `text-start`, `text-end`, `border-s`, `border-e`, `rounded-s-`, `rounded-e-`.
3. For directional icons (arrows, chevrons), flip them in RTL with `rtl:-scale-x-100`, or pick the icon that already points the right way.
4. Keep numbers, emails, currency and hashes LTR. Wrap them in `<bdi>` or `.ltr-text` when they sit inside Arabic sentences.
5. Use Arabic-Indic numerals only if product asks for them. The current build keeps Western numerals, which matches the financial figures.
6. Translate toast messages, validation messages (`lib/schemas`) and `aria-label`s, not only visible text.
7. Test at 375px, 768px and 1440px width, and check that sticky headers, progress bars and `translate-x` animations mirror.

## 6. Known gaps

- No runtime language switch. Arabic is the only shipped language. The English originals remain in git history and in `docs/screenshots/en/`.
- `focus:border-{#F2723B]` in `app/(protected)/ipos/page.tsx` is a pre-existing malformed class and is unrelated to RTL.
- The sidebar "Help" link points to `/help`, which does not exist.
