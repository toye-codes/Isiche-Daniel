# Colour guide

This guide records the existing colour families and their Tailwind utilities. It does not choose
between or merge the root, public-site, and homepage palettes. Existing component styling remains
unchanged.

## Shared semantic tokens

The shared tokens below are defined in `src/styles/tokens.css` and exposed through the Tailwind v4
theme in `src/styles/globals.css`. Their values in this table are the root (light) defaults.

| Token | Default value | Tailwind class | Intended use |
| --- | --- | --- | --- |
| `background` | `#FAFAF8` | `bg-background` | App/page background |
| `foreground` | `#111111` | `text-foreground` | Default text |
| `primary` | `#111111` | `bg-primary`, `text-primary` | Primary controls and emphasis |
| `primary-foreground` | `#FFFFFF` | `text-primary-foreground` | Content on primary |
| `surface` | `#FFFFFF` | `bg-surface` | Raised/content surfaces |
| `surface-muted` | `#F2F1EE` | `bg-surface-muted` | Muted surface or secondary background |
| `secondary` | `#F2F1EE` | `bg-secondary` | Secondary surface |
| `secondary-foreground` | `#111111` | `text-secondary-foreground` | Content on secondary |
| `muted` | `#68645F` | `text-muted` | Muted text colour |
| `muted-foreground` | `#68645F` | `text-muted-foreground` | Supporting text |
| `disabled` | `#77736D` | `text-disabled` | Disabled content |
| `accent` | `#B3131B` | `bg-accent`, `text-accent` | Root-theme accent |
| `accent-hover` | `#8F1118` | `hover:bg-accent-hover` | Root-theme accent hover |
| `accent-on-dark` | `#EE777C` | `text-accent-on-dark` | Accent content on dark surfaces |
| `accent-foreground` | `#FFFFFF` | `text-accent-foreground` | Content on accent |
| `border` | `#E5E2DD` | `border-border` | Default divider and outline |
| `input` | `#FFFFFF` | `bg-input` | Input background |
| `input-border` | `#C9C5BE` | `border-input-border` | Input outline |
| `ring` | `#B3131B` | `ring-ring`, `outline-ring` | Focus ring |
| `success` | `#287A50` | `text-success`, `bg-success` | Success status |
| `warning` | `#A66B18` | `text-warning`, `bg-warning` | Warning status |
| `destructive` | `#B42318` | `text-destructive`, `bg-destructive` | Destructive/error status |

### Existing scoped overrides

The semantic utilities above resolve through CSS variables. Their values intentionally change inside
existing theme scopes; these scopes have not been changed:

| Scope | Token | Value |
| --- | --- | --- |
| `[data-theme="dark"]` | `background` | `#111111` |
| `[data-theme="dark"]` | `foreground`, `primary` | `#FAFAF8` |
| `[data-theme="dark"]` | `surface`, `input` | `#1B1B1B` |
| `[data-theme="dark"]` | `surface-muted`, `secondary` | `#242321` |
| `[data-theme="dark"]` | `muted`, `muted-foreground` | `#B4B0AA` |
| `[data-theme="dark"]` | `border` | `#393632` |
| `[data-theme="dark"]` | `input-border` | `#514C46` |
| `[data-theme="dark"]` | `ring`, `accent-on-dark` | `#EE777C` |
| `[data-theme="dark"]` | `disabled` | `#908B84` |
| `.website-shell` | `background` | `#F4F0E8` |
| `.website-shell` | `foreground` | `#233331` |
| `.website-shell` | `primary` | `#183C43` |
| `.website-shell` | `primary-foreground` | `#F4F0E8` |
| `.website-shell` | `surface`, `input` | `#FCFAF4` |
| `.website-shell` | `surface-muted`, `secondary` | `#E3E9DF` |
| `.website-shell` | `muted`, `muted-foreground` | `#596761` |
| `.website-shell` | `border` | `#D1D8CE` |
| `.website-shell` | `input-border` | `#9EADA4` |
| `.website-shell` | `accent`, `ring` | `#B64F3D` |
| `.website-shell` | `accent-hover` | `#8F3D32` |
| `.website-shell` | `accent-on-dark` | `#F29A83` |
| `.website-shell` | `accent-foreground` | `#FFF9F2` |
| `.website-shell` | `disabled` | `#747A73` |

The public site's nested dark scope further changes `background` to `#183C43`, `surface` and
`secondary` to `#21494C`, `surface-muted` to `#254E50`, `accent`/`accent-on-dark`/`ring` to
`#F29A83`, `accent-hover` to `#F8B29D`, `muted`/`muted-foreground` to `#C4D0C8`,
`disabled` to `#A7B3AC`, `border` to `#49696A`, `input-border` to `#75918B`, and `input` to
`#21494C`. Its foreground is `#F4F0E8`, primary is `#F4F0E8`, and primary/accent foregrounds are
`#183C43`.

The public shell also defines four palette-specific aliases. Their Tailwind utilities are available
when rendered inside `.website-shell`, where those source variables exist:

| Token | Value | Tailwind class | Intended use |
| --- | --- | --- | --- |
| `site-ink` | `#233331` | `text-site-ink`, `bg-site-ink` | Public-site ink |
| `site-deep-petrol` | `#183C43` | `bg-site-deep-petrol`, `text-site-deep-petrol` | Public-site dark ground |
| `site-sea-glass` | `#E3E9DF` | `bg-site-sea-glass`, `text-site-sea-glass` | Public-site pale green surface |
| `site-coral` | `#B64F3D` | `bg-site-coral`, `text-site-coral` | Public-site coral accent |

## Namespaced homepage and hire-callout tokens

These are separate, fixed tokens for existing homepage treatments. They do not replace or override
the shared semantic tokens or public-site scoped palette.

| Token | Value | Tailwind class | Intended use |
| --- | --- | --- | --- |
| `home-background` | `#FAFAF8` | `bg-home-background` | Existing homepage cream background |
| `home-foreground` | `#111111` | `text-home-foreground` | Existing homepage dark text |
| `home-surface` | `#FFFFFF` | `bg-home-surface` | Existing homepage white surface |
| `home-surface-muted` | `#F2F1EE` | `bg-home-surface-muted` | Existing homepage muted surface |
| `home-muted-foreground` | `#77736F` | `text-home-muted-foreground` | Existing homepage supporting text |
| `home-accent` | `#B66A3C` | `bg-home-accent`, `text-home-accent` | Existing copper accents |
| `home-accent-hover` | `#96502D` | `hover:bg-home-accent-hover` | Existing copper CTA hover |
| `home-border` | `#E5E2DD` | `border-home-border` | Existing homepage dividers |
| `home-subtle-foreground` | `#A19B94` | `text-home-subtle-foreground` | Existing low-emphasis homepage labels |
| `hire-background` | `#75472F` | `bg-hire-background` | Existing hire CTA brown background |
| `hire-foreground` | `#FAFAF8` | `text-hire-foreground` | Text on the hire CTA |
| `hire-accent` | `#E4B49A` | `text-hire-accent` | Existing hire CTA eyebrow/index |
| `hire-muted` | `#F0E5DE` | `text-hire-muted` | Existing hire CTA description |

The hire CTA currently uses the brown background at 95% opacity; retain that treatment with
`bg-hire-background/95`. Opacity modifiers are also available for other supported utilities.

## Usage

Use the shared semantic tokens where a component is intended to follow its current theme scope:

```tsx
<section className="bg-background text-foreground">
  <div className="border border-border bg-surface">
    <p className="text-muted-foreground">Supporting text</p>
    <a className="bg-accent text-accent-foreground hover:bg-accent-hover">
      Explore
    </a>
  </div>
</section>
```

For an existing, intentionally distinct homepage treatment, use its namespaced tokens instead:

```tsx
<section className="bg-home-background text-home-foreground">
  <a className="bg-home-accent text-white hover:bg-home-accent-hover">
    Explore the loops
  </a>
</section>

<section className="bg-hire-background/95 text-hire-foreground">
  <p className="text-hire-accent">Hire me</p>
  <p className="text-hire-muted">Project details</p>
</section>
```

These tokens make audited colours available for future component-by-component migration; existing
component classes are not changed by this guide.
