# Isiche Store

Isiche Store is a Next.js application for **Isiche Daniel**, combining a public artist portfolio, professional service enquiries, a guitar tutorial catalog, and a database-backed guitar loop store.

The PRD describes the intended complete digital-commerce platform. The current repository has implemented substantial public, enquiry, product-management, Supabase media, and audio-preview functionality, but payment, paid digital delivery, order administration, customer administration, and several other PRD features remain incomplete.

## Documentation reference

- [`PRD.md`](./PRD.md) is the product requirements and approved design reference.
- This README documents the code that currently exists.
- Where this document and the PRD differ, the current implementation is described as authoritative for this repository.

## Purpose

The application serves three main audiences:

- **Visitors** can discover the artist, view selected work, learn about services, and browse loops and tutorials.
- **Potential clients** can submit detailed hire-me enquiries.
- **Administrators** can sign in, manage artist settings and loop products, upload media, generate and approve audio previews, and manage enquiries.

Only administrators have authenticated accounts. Customer checkout is guest-oriented in the implemented checkout scaffold.

---

## Technology stack

| Area | Current implementation |
|---|---|
| Framework | Next.js 16.4.6 App Router |
| UI | React 19.3.1 |
| Language | TypeScript 6.0.3 in strict mode |
| Styling | Tailwind CSS 4.3.5, CSS custom properties, and feature-specific CSS |
| Database | PostgreSQL |
| ORM | Prisma ORM 7.10.1 with the generated Prisma client |
| PostgreSQL driver | `@prisma/adapter-pg` with `pg` |
| Authentication | Supabase Auth |
| Storage | Supabase Storage |
| Browser resumable uploads | `tus-js-client` |
| Audio processing | `ffmpeg-static` and `spawn()` in Node.js |
| Motion | `motion` |
| Icons | `lucide-react` |
| Email | SendByte through `@sendbyte/node` for enquiry notifications |
| Fonts | Barlow Condensed and DM Sans, loaded locally through `next/font/local` |

The repository does not verify a particular PostgreSQL server release or production Supabase configuration. Paystack, Resend, Firebase, deployment, and downloadable tutorial fulfilment integrations named by some configuration or PRD material are not established working integrations in the application source.

### Package scripts

The scripts defined by [`package.json`](./package.json) are:

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production build |
| `npm run lint` | Run ESLint across the repository |
| `npm run typecheck` | Run `tsc --noEmit` |

There is no aggregate `test` script. TypeScript test utilities and standalone test files exist for selected features, but package-level test coverage is not currently standardized.

---

## Architecture

### App Router structure

The application uses Next.js route groups and feature composition:

- [`src/app/(website)/`](./src/app/(website)/) contains public pages.
- [`src/app/(checkout)/`](./src/app/(checkout)/) currently contains reserved placeholder routes.
- [`src/app/admin/`](./src/app/admin/) contains the private administrator shell and routes.
- [`src/app/api/`](./src/app/api/) contains audio-preview and diagnostic route handlers.
- [`src/features/`](./src/features/) owns feature components, actions, services, schemas, types, hooks, and data.
- [`src/components/layout/`](./src/components/layout/) contains public site chrome.
- [`src/components/shared/`](./src/components/shared/) contains cross-feature placeholders such as `PlannedPage`.
- [`src/lib/`](./src/lib/) contains database, authentication, storage, and external-service infrastructure.
- [`src/config/`](./src/config/) contains site metadata and navigation data.
- [`src/styles/`](./src/styles/) contains global styles, semantic tokens, typography, motion, and public-site CSS.

### Feature ownership

The repository follows the PRD's feature-based principle:

> A feature owns its behavior; route files compose feature components and handle routing outcomes.

Examples:

- `features/loops` owns the database-backed loop catalog, loop cards, details, and preview playback.
- `features/hire-me` owns the enquiry form, validation, submission, and persistence.
- `features/admin` owns product management, upload workflows, enquiries, settings, and admin UI.
- `features/artist` owns public artist content and database-backed artist settings.
- `features/tutorials` owns the static tutorial catalog implementation.
- `features/audio-processing` owns audio validation, FFmpeg execution, and processing helpers.
- `features/checkout` owns the guest checkout scaffold and pending-order creation.

Keep route files thin. Avoid placing feature business logic in `src/app`. Business logic, validation, external-service calls, and database access belong in the owning feature or in a clearly server-only module under `src/lib`.

Some public feature barrels and server-only barrels exist, including `features/loops/index.ts` and `features/loops/server.ts`. Import server-only loop services only from Server Components or server actions.

### Server/client boundary

Use React Server Components for data loading and route composition wherever possible. Mark browser-interactive components with `"use client"`.

Sensitive operations must remain on the server:

- Prisma access
- Supabase privileged credentials
- canonical storage path derivation
- payment or download verification
- administrator authorization
- temporary audio files and FFmpeg execution

Prisma `Decimal` values must be converted to strings or numbers before crossing into Client Components.

---

## Major routes

### Public routes

| Route | Implementation |
|---|---|
| `/` | Database-backed artist settings plus public home sections and up to three published loops |
| `/artist-corner` | Implemented artist feature page with some fixture/placeholder visual content |
| `/hire-me` | Implemented inquiry form and server-side enquiry persistence |
| `/loopstore` | Published `LOOP` products loaded from PostgreSQL |
| `/loopstore/[product]` | Published loop details and related loops (`<name>-<id-suffix>` segment) |
| `/tutorials` | Static fixture tutorial catalog |
| `/tutorials/[product]` | Static fixture tutorial details (`<name>-<id-suffix>` segment) |
| `/checkout?productId=<id>` | Guest checkout form for a published NGN loop; creates a pending order |

The PRD also specifies separate About, payment status, download access, privacy, terms, and licensing routes. They are not implemented as confirmed public application routes.

The `(checkout)` route folder contains `.gitkeep` placeholders and is not a complete payment application.

### Administrator routes

| Route | Implementation |
|---|---|
| `/admin/login` | Supabase password sign-in |
| `/admin` | Overview page with live open-enquiry activity and placeholders for store metrics |
| `/admin/products` | Database-backed loop/tutorial product list |
| `/admin/products/new` | Draft loop creation and tutorial draft creation UI |
| `/admin/products/[id]` | Draft editing/preview management where supported |
| `/admin/enquiries` | Live enquiry list, protected by `requireAdmin()` |
| `/admin/enquiries/[id]` | Live enquiry details and status updates |
| `/admin/settings` | Database-backed artist settings |
| `/admin/orders`, `/admin/customers`, `/admin/notifications` | Protected placeholder/integration-notice screens |

The admin layout mounts the shared upload provider and shell but does not itself call `requireAdmin()`. Sensitive individual pages and server actions add route-level or action-level checks. Preserve and extend that authorization pattern; do not expose data solely through navigation or Client Component UI.

---

## Database and Prisma

### Configuration

- Schema: [`prisma/schema.prisma`](./prisma/schema.prisma)
- Prisma configuration: [`prisma.config.ts`](./prisma.config.ts)
- Prisma client: [`src/lib/prisma.ts`](./src/lib/prisma.ts)
- Generated client: [`generated/prisma/`](./generated/prisma/)
- Migration history: [`prisma/migrations/`](./prisma/migrations/)

The Prisma schema uses PostgreSQL. `src/lib/prisma.ts` creates a Prisma 7 client through `PrismaPg` and `DATABASE_URL`. In non-production development, the client is cached on `globalThis`.

Prisma migrations are the source of applied schema history. Apply migrations and generate the client with the Prisma CLI rather than editing generated files or changing the database provider.

### Current models

The implemented schema includes:

- `Admin` — Supabase user ID and administrator email
- `ArtistSettings` — artist name, contact email, Instagram, and YouTube
- `Enquiry` — hire-me request fields and `NEW`, `IN_PROGRESS`, or `CLOSED` status
- `Product` — loop or tutorial product, status, metadata, prices, storage paths, and preview state
- `ProductPrice` — currency-specific decimal prices
- `Customer` — guest customer information
- `Order` — pending/order lifecycle and totals
- `OrderItem` — product snapshot and purchase item
- `Payment` — payment-provider attempts and status

Product types are `LOOP` and `TUTORIAL`. Product statuses are `DRAFT`, `PUBLISHED`, and `ARCHIVED`.

The pending order and customer models exist, and guest checkout can create a `PENDING` NGN order. They are not yet connected to a working payment provider or to the order/customer admin screens.

The Prisma migrations cover the initial schema, admin, enquiry, product catalog, thumbnails, preview management, artist settings, and checkout order/payment entities.

---

## Authentication and authorization

Administrator authentication uses Supabase Auth password sign-in:

1. [`login-admin.ts`](./src/features/admin/actions/login-admin.ts) authenticates the supplied email and password.
2. The Supabase user ID is looked up in the `Admin` table.
3. A matching `Admin` row is required.
4. [`requireAdmin()`](./src/lib/auth/admin.ts) verifies Supabase claims and the matching database admin on protected pages and actions.
5. Unauthenticated or unauthorized access redirects to `/admin/login`.

[`src/proxy.ts`](./src/proxy.ts) refreshes Supabase cookies/claims for routes matched by its Next.js proxy configuration. It is not itself an authorization boundary.

Sensitive server actions call `requireAdmin()`. Most protected admin routes also call it directly. Keep this server-side check in every route or action that reads or changes administrator data.

---

## Media storage and audio

### Supabase Storage

The storage implementation uses the private `product-media` bucket. Path derivation is centralized in [`src/lib/supabase/storage.ts`](./src/lib/supabase/storage.ts).

Canonical loop object paths:

- Original audio: `audio/downloads/<productId>/original`
- Generated preview: `audio/previews/<productId>/preview.mp3`
- Thumbnail: `loops/<productId>/<uuid>.<jpg|png|webp>`

The canonical thumbnail and audio paths are derived by trusted server code and persisted in PostgreSQL. Public loop data validates thumbnail paths and exposes only approved preview availability.

The privileged Supabase client is in [`src/lib/supabase/privelege.ts`](./src/lib/supabase/privelege.ts). Keep `SUPABASE_SECRET_KEY` and privileged clients out of Client Components.

### Loop uploads

The admin upload manager:

1. Creates or reuses a draft loop product.
2. Saves a validated thumbnail.
3. Creates a signed TUS upload URL.
4. Uploads the original audio in the browser.
5. Downloads the uploaded object server-side for verification.
6. Probes duration with FFmpeg.
7. Saves the canonical path and duration.
8. Generates an MP3 preview.

The original audio limit is 50 MiB. Short and long audio durations are validated by the audio-processing feature. The upload UI is mounted in the persistent admin layout and maintains one in-progress task while navigating.

The preview generation route at [`src/app/api/admin/audio-preview/route.ts`](./src/app/api/admin/audio-preview/route.ts) requires an authenticated Supabase matching `Admin`, accepts only draft loops, uses a database generation lease/token, generates FFmpeg MP3 output, stores preview metadata, and cleans temporary files.

Published loops must have verified audio and a thumbnail. If a preview row exists, publishing requires the canonical preview path and explicit preview approval. An approved preview is not required when no preview exists.

### Customer previews

[`src/app/api/loops/[id]/preview/route.ts`](./src/app/api/loops/[id]/preview/route.ts) only issues a five-minute signed preview URL for a canonical, approved preview owned by a published loop.

[`LoopPreviewManager`](./src/features/loops/services/loopPreviewManager.ts) coordinates one active public preview player. The public catalog does not expose the original audio object path.

The customer loop preview is implemented; customer original-audio download delivery is not implemented.

---

## Product and checkout status

### Implemented

- Loop draft creation
- Loop editing while in draft
- Loop thumbnail upload
- Loop original upload and verification
- Loop preview generation and approval
- Draft and published loop deletion
- Publishing validation
- Public database-backed loop catalog and detail pages
- Public signed preview URLs
- Tutorial product draft creation
- Artist settings management
- Guest checkout form and pending order creation for published loops in NGN
- Hire-me enquiry submission and management

### Not implemented or incomplete

- Paystack initialization, verification, webhook processing, or payment return handling
- Authoritative payment status updates
- Refund handling
- Tutorial purchase and tutorial database-backed public catalog
- Secure paid-product downloads
- Expiring download tokens/download limits
- Tutorial file/video uploads
- Full order and customer management
- Revenue and sales metrics
- Production notifications
- Email purchase confirmation and receipts
- Browser-refresh upload recovery
- Analytics
- Privacy, terms, and licensing pages

Tutorial catalog and detail pages currently use [`featuredTutorials.ts`](./src/features/tutorials/data/featuredTutorials.ts) static fixture data. Tutorial products can be represented in the database and have an admin creation action, but public tutorial routes do not query `Product` rows.

Guest checkout creates a pending order, then initializes a Paystack transaction. Paystack returns customers to `/payment/callback`, where the existing verification service confirms transaction status. Payment confirmation is implemented; purchase-link delivery by email is not.

---

## Environment variables

Create a local `.env` or `.env.local` from [`.env.example`](./.env.example). Never commit real credentials.

### Required or used variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string used by Prisma |
| `NEXT_PUBLIC_APP_URL` | Public application origin used in site configuration |
| `PAYMENT_CALLBACK_URL` | Absolute Paystack return URL (`http://localhost:3000/payment/callback` locally; `https://<your-production-domain>/payment/callback` in production) |
| `PAYSTACK_SECRET_KEY` | Server-only credential used to initialize and verify transactions |
| `NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY` | Paystack public key (not used for server-side verification) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL used by browser and server auth/storage clients |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key used by browser/server auth clients |
| `SUPABASE_SECRET_KEY` | Server-only privileged Supabase key |
| `FFMPEG_PATH` | Optional FFmpeg executable override |
| `ADMIN_EMAIL` | Recipient for new-enquiry SendByte notifications |
| `SENDBYTE_API_KEY` | SendByte API credential |
| `SENDBYTE_FROM_EMAIL` | SendByte sender identity |

The example file also lists Firebase variables and `RESEND_API_KEY`.

Firebase and Resend variables are not evidence of working integrations. The repository source does not currently implement Firebase or Resend business flows.

In particular:

- Supabase secret credentials must remain server-only.
- Paystack secret credentials must never be exposed through `NEXT_PUBLIC_*` variables.
- Set `PAYMENT_CALLBACK_URL` to the local callback URL during development and to the deployed HTTPS callback URL in the production environment. Restart the app after changing local environment values.
- Enquiry saving does not require SendByte to succeed; notification delivery is best effort and failures are logged.
- FFmpeg defaults to `ffmpeg-static` unless `FFMPEG_PATH` is set.

---

## Installation and development

1. Install Node.js and npm.
2. Create a PostgreSQL database.
3. Configure Supabase Auth and the private `product-media` storage bucket.
4. Copy `.env.example` to `.env.local` and fill only the variables needed by the selected local features.
5. Install dependencies:

   ```bash
   npm install
   ```

6. Apply database migrations:

   ```bash
   npx prisma migrate deploy
   ```

   For a development database, use `npx prisma migrate dev` when creating or testing approved schema changes.

7. Generate or refresh the Prisma client if required:

   ```bash
   npx prisma generate
   ```

8. Start the application:

   ```bash
   npm run dev
   ```

9. Open `http://localhost:3000`.

Administrator sign-in additionally requires a Supabase Auth user and a corresponding `Admin` database row with the matching Supabase user ID. The repository contains a local admin bootstrap utility, but it includes environment/database assumptions and should be reviewed and parameterized before use.

### Diagnostic routes

The repository includes:

- `/api/db-check`
- `/api/supabase-check`

These are diagnostic routes and should be reviewed for exposure policy before production deployment.

---

## Design system and styling

### Fonts

The root layout loads local font files:

- `Barlow Condensed` for display headings and editorial statements
- `DM Sans` for body copy, navigation, controls, forms, and interfaces

The CSS variables are `--font-display` and `--font-sans`.

### Semantic tokens

The styling system uses CSS custom properties in [`src/styles/tokens.css`](./src/styles/tokens.css). Tailwind CSS 4 maps those variables in [`src/styles/globals.css`](./src/styles/globals.css).

Prefer semantic utilities/classes such as `bg-surface`, `text-muted-foreground`, `border-border`, and existing typography classes over raw hex values.

### Current versus PRD palette

The PRD specifies an approved copper accent:

- PRD accent: `#B66A3C`
- PRD accent hover: `#96502D`
- PRD muted text: `#77736F`
- PRD input border: `#D6D2CC`

The current implementation uses:

- Accent: `#B3131B`
- Accent hover: `#8F1118`
- Muted text: `#68645F`
- Input border: `#C9C5BE`

Treat the PRD palette as the approved target; do not change it as an incidental README or implementation cleanup. A palette migration should be a separate explicit design change.

### Layout and motion

The styles define responsive page gutters, section spacing, content widths, radii, shadows, z-index values, typography scales, and reduced-motion behavior.

Motion should be restrained and central. Existing reveal and transition utilities live in [`src/styles/motion.css`](./src/styles/motion.css) and shared motion components. Respect `prefers-reduced-motion`.

Admin styling is maintained in separate files under [`src/app/admin/`](./src/app/admin/), including `admin.css`, `admin-enquiries.css`, and `admin-security.css`.

---

## Development conventions

1. Read the PRD and inspect the relevant implementation before changing product behavior.
2. Keep feature-specific logic inside its feature directory.
3. Keep route files focused on composition and routing outcomes.
4. Keep server-only secrets and privileged clients out of Client Components.
5. Reuse existing schemas, services, types, components, and storage helpers.
6. Validate all untrusted input on the server, even if a client form validates it.
7. Use `requireAdmin()` for protected pages and server actions.
8. Derive sensitive storage paths from database records and trusted server code.
9. Convert Prisma `Decimal` values before passing them to Client Components.
10. Preserve draft/published/archived product lifecycle rules.
11. Use semantic design tokens and existing typography scales.
12. Do not invent payment, email, deployment, or download behavior absent from the implementation.
13. Do not change Prisma models or migrations without an explicit implementation requirement.
14. Do not add dependencies or replace existing infrastructure unless explicitly approved.
15. Surface errors clearly; do not hide external-service failures behind success-shaped fallbacks.
16. Run the smallest relevant verification first:

    ```bash
    npm run typecheck
    npm run lint
    npm run build
    ```

## Verification notes

The project has no package-level test script. Standalone test-like files exist under feature directories. For a complete validation pass, use lint, typecheck, and build after dependencies and environment configuration are available.
