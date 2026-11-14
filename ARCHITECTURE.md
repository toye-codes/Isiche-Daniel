# Project architecture

## Principle

**Features own functionality; pages compose features.** Route files in `src/app` define URLs, layouts and page composition. They should consume feature capabilities through each feature's `index.ts` public exports instead of reaching into private implementation files.

## Folder responsibilities

- `src/app/`: App Router routes and layouts. `(website)` and `(checkout)` are route groups; `admin/` is the administration route area.
- `src/features/<name>/`: Feature-owned implementation. Keep only applicable folders from `components/`, `hooks/`, `data/`, `services/`, `schemas/` and `types/`, plus an `index.ts` public API. Do not add empty scaffolding or placeholder implementations.
- `src/components/ui/`: Foundational UI primitives that are genuinely reusable and independent of product features.
- `src/components/layout/`: Globally reusable site and application layout elements.
- `src/components/shared/`: Components used by multiple features where neither feature should own them.
- `src/hooks/`: Application-wide hooks only; feature-specific hooks stay in their feature.
- `src/lib/`: Infrastructure and third-party library setup.
- `src/config/`: Application-wide configuration.
- `src/styles/`: Global CSS, semantic design tokens, typography and motion definitions.

## Boundaries and reuse

Keep feature-specific UI, data, validation, types, hooks and service logic inside that feature. Do not make route files into feature implementation modules. Share a component only when it has a real cross-feature use; avoid duplicate implementations and premature abstractions. Keep `components/ui/` small and foundational.

## Design system

Semantic color, spacing, shape, elevation, sizing and layer tokens live in `src/styles/tokens.css` and are exposed as Tailwind theme utilities through `src/styles/globals.css`. Application components should use semantic utilities such as `bg-background`, `text-foreground`, `border-border` and `text-accent` rather than literal color values. A local `[data-theme="dark"]` context supports dark sections without changing the site-wide light theme.

Typography is defined centrally in `src/styles/typography.css`. The root layout loads self-hosted Barlow Condensed and DM Sans files through `next/font/local`, keeping font optimization and builds independent of a Google Fonts network request. Use Barlow Condensed for display text and DM Sans for interface and body text. Use the shared typography classes and scale instead of one-off type values.

Motion durations, easing, movement distances, animation presets and reduced-motion behavior live in `src/styles/motion.css`. Reuse its CSS variables and animation classes; do not define competing feature-level motion tokens.

## Routes and feature map

The public website routes are `/`, `/artist-corner`, `/hire-me`, `/tutorials` and `/loopstore`, grouped under `app/(website)`. Loop and tutorial detail routes use `[slug]` segments. Checkout routes (`checkout`, `payment`) and admin routes (`dashboard`, `products`, `orders`, `customers`, `settings`) remain reserved. Feature directories include `home`, `artist`, `tutorials`, `loops`, `checkout`, `payment`, `downloads`, `enquiries`, `admin` and `notifications`. Add route or feature files as real work begins; do not fill unused areas with placeholder components.
