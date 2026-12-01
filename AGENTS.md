<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Isiche Store — repository guide

## Project overview

Isiche Store is a Next.js App Router application for Isiche Daniel's guitar-artist website and a planned digital-product store. The repository currently combines a mostly static public portfolio, a Prisma-backed loop catalog and admin product workflow, and several admin sections that still display placeholders. Treat the implementation described below as the current state; the approved future direction is not evidence that a feature or integration exists.

## Confirmed technology and unverified infrastructure

- Next.js **16.4.6**, React **19.3.1**, TypeScript **6.0.3** (strict mode), Tailwind CSS **4.3.5**.
- Prisma ORM and generated Prisma client **7.10.1**, using the PostgreSQL provider and `@prisma/adapter-pg` with `pg` **8.23.1**.
- Supabase Auth and Storage through `@supabase/ssr` **0.12.7** and `@supabase/supabase-js` **2.119.2**.
- `ffmpeg-static` **5.3.0**; FFmpeg is launched server-side using Node's `child_process.spawn()`.
- `tus-js-client` is used for resumable browser-to-Supabase audio uploads.
- Motion is provided by `motion`; icons use `lucide-react`. Local font files are loaded from `@fontsource/barlow-condensed` and `@fontsource/dm-sans` via `next/font/local`.
- `package.json` defines scripts for development, build, start, lint, and typecheck. It does not define a test script.
- Prisma's schema config selects PostgreSQL, but the actual database server/version is not established by this repository. PostgreSQL 18 is an intended requirement, not a confirmed connected server.
- Paystack, Vercel deployment, email delivery, and production Supabase bucket policies are not verifiable as working integrations from the implementation. Do not describe them as implemented without confirmation.

## Actual source organization

```text
src/
├── app/
│   ├── (website)/             # Public home, artist, hire-me, loops, tutorials
│   ├── (checkout)/            # Checkout/payment route placeholders
│   ├── admin/                 # Admin routes and admin-specific CSS
│   ├── api/                   # Audio preview, loop preview, diagnostic routes
│   └── layout.tsx             # Root metadata, local fonts, global CSS
├── components/
│   ├── layout/                # Site navigation and footer
│   ├── motion/                # Shared reveal/motion component
│   ├── shared/                # PlannedPage and barrel; mostly empty
│   └── ui/                    # Present but has no implemented primitives
├── config/                    # Site metadata and navigation configuration
├── features/
│   ├── admin/                 # Admin UI, actions, product workflows and data
│   ├── artist/                # Artist-corner content
│   ├── audio-processing/      # Validation, jobs, FFmpeg and tests
│   ├── checkout/              # Placeholder scaffolding
│   ├── downloads/             # Placeholder scaffolding
│   ├── enquiries/             # Placeholder scaffolding
│   ├── hire-me/               # Inquiry UI; delivery is not configured
│   ├── home/                  # Home page and static content
│   ├── loops/                 # Loop catalog, preview UI and services
│   ├── notifications/         # Placeholder scaffolding
│   ├── payment/               # Placeholder scaffolding
│   └── tutorials/             # Static tutorial catalog and UI
├── hooks/                     # Present but no cross-feature hooks implemented
├── images/                    # Local artwork
├── lib/                       # Prisma, admin auth and Supabase clients/storage
├── proxy.ts                   # Supabase session refresh proxy
└── styles/                    # Global CSS, tokens, typography, motion and site CSS
```

Root infrastructure includes `prisma/schema.prisma`, `prisma/migrations/`, generated client code under `generated/prisma/`, `prisma.config.ts`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `tsconfig.json`, and `package.json`. `.env.example` lists variable names only; never copy real environment values into documentation or client code.

## Architecture and feature ownership

- **Features own functionality; pages compose features.** Route files under `src/app/` generally select a feature component, load route data where needed, and handle routing outcomes such as `notFound()`.
- Feature directories contain their own applicable components, actions, services, hooks, types, utilities, and data. Follow the established feature's patterns rather than moving logic into route files or generic shared folders.
- Feature `index.ts` public exports exist for `admin`, `artist`, `home`, `hire-me`, `loops`, and `tutorials`; they are not yet universal. `loops` separates server-only catalog exports in `server.ts` from its general feature exports. Do not assume every folder has a barrel or expose server-only exports through client-importable barrels.
- Some existing code imports a feature's internal files directly. Prefer a public feature export where one exists and is appropriate; avoid broad export/refactor work unrelated to a task.
- `src/components/layout/` is shared site chrome. `src/components/ui/` is currently empty. Keep a component in `shared/` only when it is genuinely cross-feature.
- The root `src/hooks/` and several feature subfolders contain only placeholders. Do not create files in these folders merely to match the aspirational tree.
- Route groups `(website)` and `(checkout)` organize routes without adding URL segments. Current website routes include `/`, `/artist-corner`, `/hire-me`, `/loopstore`, `/loopstore/[slug]`, `/tutorials`, and `/tutorials/[slug]`. Admin routes are under `/admin`.
- Loop pages query published `LOOP` products through `features/loops/services/loopCatalog.ts`. Tutorial pages currently use static fixture data in `features/tutorials/data/featuredTutorials.ts`, not the Product table.

## Database and backend conventions

- `src/lib/prisma.ts` constructs a Prisma client with `PrismaPg` and `DATABASE_URL`; in non-production it caches the client on `globalThis`.
- Prisma schema is currently a single `prisma/schema.prisma` file. The generator writes to `generated/prisma`; migrations live in timestamped folders under `prisma/migrations/`. Do not edit the schema, regenerate migrations, or change database infrastructure unless asked.
- Current models are `Admin`, `Enquiry`, `Product`, and `ProductPrice`. Enquiries store the existing Hire Me contact/project fields and use `NEW`, `IN_PROGRESS`, and `CLOSED` statuses. Product types are `LOOP` and `TUTORIAL`; statuses are `DRAFT`, `PUBLISHED`, and `ARCHIVED`. Prices are related rows with currency and decimal amount. Loop audio/preview metadata and thumbnail object paths are columns on `Product`.
- Database-backed business operations are concentrated in server actions under `features/admin/actions/`, server-only services such as `features/loops/services/loopCatalog.ts`, and selected App Router pages/handlers. Prisma Decimal values should be converted to strings/numbers before crossing into Client Components.
- Server actions use `"use server"` and generally throw errors for invalid input or failed operations; UI callers display those errors. Route handlers return JSON/status codes. Keep validation on the server even when a client form validates for UX.
- Not all admin screens are connected to the database. Orders, customers, notifications, settings, sales, and revenue data remain placeholders or integration notices. Hire Me enquiries are persisted in PostgreSQL, listed and managed in the admin area, and shown in the overview; SendByte notification delivery is best effort and depends on its server configuration.
- `src/app/api/db-check` and `src/app/api/supabase-check` are diagnostic routes. Confirm the desired exposure/access policy before relying on them in production.

## Authentication and authorization

- Administrator sign-in uses Supabase Auth password authentication in `features/admin/actions/login-admin.ts`. Access is additionally tied to an `Admin` row whose `supabaseUserId` matches the Supabase user.
- `src/lib/auth/admin.ts` implements `requireAdmin()`: it reads Supabase claims, resolves the corresponding database admin, and redirects unauthenticated/non-admin users to `/admin/login`.
- `src/proxy.ts` refreshes Supabase claims/cookies; it is not itself an admin authorization gate.
- Authorization is currently applied per sensitive server action and on protected admin data views, including enquiry list/detail and overview pages. **The admin layout does not call `requireAdmin()`, and most other admin route pages do not visibly perform a route-level check.** Verify the intended protection for all admin pages before adding sensitive server-rendered data or actions; do not assume the proxy or client UI protects them.
- Customer accounts and customer authentication are not implemented in the current checkout placeholders.

## Storage, audio processing, and product lifecycle

- `src/lib/supabase/privelege.ts` is marked `server-only` and constructs a privileged Supabase client from `SUPABASE_SECRET_KEY`. Keep this client and all secret credentials on the server.
- `src/lib/supabase/storage.ts` defines the private `product-media` bucket and derives canonical loop object paths:
  - Original: `audio/downloads/<productId>/original`
  - Generated preview: `audio/previews/<productId>/preview.mp3`
- `features/admin/utils/product-thumbnail-storage.ts` defines `product-thumbnails`, validates image MIME type and size, generates UUID-based `loops/<productId>/...` object paths, and obtains public thumbnail URLs. Thumbnail paths are also persisted in PostgreSQL.
- Original audio uploads use a server-created signed upload token and browser-side TUS upload (`features/admin/actions/create-loop-upload-url.ts`, `features/admin/utils/upload-loop-audio.ts`). The client receives the canonical path and signed token, not the privileged credential.
- `complete-loop-upload.ts` derives the expected original path from the database product ID, checks the object and 50 MiB limit, downloads it server-side to a temporary directory, probes duration, then saves verified path/duration metadata. FFmpeg work is isolated in `features/audio-processing/`.
- `features/audio-processing/ffmpeg/ffmpeg-runner.ts` uses `spawn()` with an executable resolved from `FFMPEG_PATH` or `ffmpeg-static`, bounded runtime, captured output, and explicit errors. `generate-preview.ts` requires absolute paths and emits an MP3.
- `src/app/api/admin/audio-preview/route.ts` requires a Supabase user and matching Admin row, accepts only a draft loop, derives paths server-side, validates audio size/duration and preview range, uses a database lease/token to prevent concurrent generation, stores preview metadata, and clears approval when regenerating. Temporary files are cleaned in `finally`.
- Products are created as drafts. Loop publishing requires verified original audio and a thumbnail. If a generated preview exists, the path must be canonical and the preview must be approved; if no preview exists, this check does not block publishing. Published loop rows expose Delete (not Edit/Publish) in the current admin list UI. Draft deletion and published-loop deletion have distinct actions.
- The customer loop preview endpoint (`src/app/api/loops/[id]/preview/route.ts`) only issues a five-minute signed URL for an existing, canonical, approved preview belonging to a published loop. The public catalog exposes preview availability, not the original object path. No customer-facing original-audio delivery route was found.
- `features/loops/components/LoopPreviewPlayer.tsx` requests that endpoint on demand, uses an audio element with no preload, and coordinates a single active preview through `loopPreviewManager.ts`.
- There is a hard-coded product-ID recovery exception in `approveLoopPreview()` that permits a narrow published-product approval path. Confirm its purpose before changing this flow or adding similar exceptions.

## Server/client boundaries and validation

- Files marked `"use client"` own browser state, forms, navigation, and playback. Keep secrets, Prisma, filesystem access, and privileged storage calls in server-only modules, actions, route handlers, or Server Components.
- Server-only modules use the `server-only` package guard where present. Do not import them into Client Components or client-exported barrels.
- Derive sensitive storage paths from trusted database records on the server; do not authorize a client-supplied path merely because it was saved or returned to the browser.
- Validate user/external input at the server boundary. Existing product actions perform explicit field/price validation; audio validation helpers enforce size, duration, and preview ranges. Preserve useful error responses and log server failures without returning secrets or original audio.

## Design system and frontend conventions

- Tailwind CSS v4 is imported through `src/styles/globals.css` and configured with `@tailwindcss/postcss` in `postcss.config.mjs`; there is no separate `tailwind.config.*` file.
- Root layout imports global styles, defines site metadata, and loads local fonts using `next/font/local`. Font CSS variables are `--font-display` (Barlow Condensed) and `--font-sans` (DM Sans).
- Semantic theme utilities and tokens are wired in `src/styles/globals.css`; source tokens and responsive/type/motion definitions live in `tokens.css`, `typography.css`, and `motion.css`. Prefer semantic utilities and existing classes over scattered literal colors. Reduced-motion handling is defined centrally.
- **Current token differences from the approved design values:** foreground/background/surface/muted-surface/border are close to or match the target, but accent is currently red (`#B3131B`) rather than copper (`#B66A3C`); accent hover is `#8F1118` rather than `#96502D`; muted text is `#68645F` rather than `#77736F`; input border is `#C9C5BE` rather than `#D6D2CC`. Treat the approved palette as a target requiring an explicit design change, not as the present implementation.
- `src/app/admin/admin.css` and `admin-security.css` contain admin-specific styling outside the shared site token files; inspect them before changing admin styles.
- Existing UI uses responsive CSS, shared layout components, and selected `motion`/CSS reveal utilities. Preserve the minimal, editorial aesthetic and existing semantic classes.

## Important files

- `src/app/layout.tsx` — root metadata, fonts, and global styles.
- `src/app/(website)/layout.tsx` — public header/footer composition.
- `src/app/(website)/loopstore/` — public loop catalog/detail route composition.
- `src/app/admin/layout.tsx` — admin shell and upload provider; not a centralized auth guard.
- `src/lib/prisma.ts`, `prisma/schema.prisma`, `prisma.config.ts` — database client and schema/migration configuration.
- `src/lib/auth/admin.ts`, `src/lib/supabase/{client,server,privelege,storage}.ts`, `src/proxy.ts` — auth clients, privileged storage client, path helpers, and cookie refresh.
- `src/features/admin/actions/` — protected product creation, upload completion, lifecycle, preview approval, and deletion actions.
- `src/features/hire-me/services/submitInquiry.ts` — server-validated enquiry persistence and best-effort SendByte admin notification.
- `src/features/admin/actions/update-enquiry-status.ts` — authenticated enquiry status updates.
- `src/features/admin/components/enquiries/` — authenticated admin enquiry list, details, and status controls.
- `src/lib/sendbyte/email.ts` — shared SendByte email utility; do not duplicate its integration.
- `src/app/api/admin/audio-preview/route.ts` — authenticated preview generation endpoint.
- `src/features/audio-processing/` — audio validation, FFmpeg execution, and job utilities.
- `src/features/loops/services/loopCatalog.ts` and `src/app/api/loops/[id]/preview/route.ts` — customer-facing catalog and signed preview delivery.
- `src/features/admin/utils/product-thumbnail-storage.ts` — thumbnail validation/storage.
- `src/styles/globals.css`, `tokens.css`, `typography.css`, `motion.css` — global styling system.
- `next.config.ts` — Server Action body-size limit, external FFmpeg package, and binary tracing configuration.
- `package.json`, `eslint.config.mjs`, `tsconfig.json` — scripts and lint/type settings.

## Current gaps and items requiring confirmation

- Payment/checkout/download fulfillment are scaffolds; Paystack is named in `.env.example` but no Paystack package or integration was found. Do not implement payment based on assumptions about callbacks, verification, or fulfilment.
- The intended hosting platform is Vercel, but deployment configuration is not present in the repository. Confirm deployment/runtime constraints before depending on them.
- PostgreSQL is the configured provider, but PostgreSQL 18 and production connectivity have not been independently established.
- Admin customers/orders/notifications/settings and sales/order/revenue dashboard metrics are not backed by persistent services. Enquiry persistence and management are implemented; production notification delivery still requires `ADMIN_EMAIL`, `SENDBYTE_API_KEY`, and `SENDBYTE_FROM_EMAIL`.
- `src/features/tutorials/` is static fixture data despite tutorial products being represented in the database and admin creation action.
- The folder layout is only partially aligned with the proposed architecture: checkout/payment/downloads/notifications and the dedicated `features/enquiries/` folder remain placeholders; Hire Me enquiry submission and admin management currently live in their respective features. `audio-processing` is an additional implemented feature; root `hooks/` and `components/ui/` are empty; feature public barrels are inconsistent.
- Admin route authorization is not centralized in `src/app/admin/layout.tsx`; confirm intended coverage before changing admin data exposure.
- Confirm whether the hard-coded published-product preview-approval recovery case is still required.
- `.env.example` still lists Firebase and Resend settings without matching integrations found in the application source. Confirm whether these variables are obsolete before removing or using them.
- Confirm production bucket privacy/public policies and that privileged Supabase credentials are configured only in server environments.

## Coding and verification standards

1. Inspect relevant implementation and tests before changes; keep changes scoped and reuse existing feature ownership.
2. Do not add/upgrade dependencies, change schema/infrastructure, or introduce alternative providers without approval.
3. Keep strict TypeScript typing and server/client boundaries; validate all user/external input and authorize sensitive operations on the server.
4. Preserve product state rules, storage path derivation, preview approval, and customer exposure boundaries unless the task explicitly changes them.
5. Use semantic design tokens and existing naming, formatting, and error-handling conventions.
6. Available checks: `npm run lint`, `npm run typecheck`, and `npm run build`.
7. There is no aggregate test script. Audio validation includes a Node test file at `src/features/audio-processing/audio-validation.test.ts`; other `test-*.ts` files are standalone utilities and should be inspected before execution.
