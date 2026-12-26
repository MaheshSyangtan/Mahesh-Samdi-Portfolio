# Design system

Source of truth for values: the `:root` tokens in `src/global.css`. This file mirrors them — if they disagree, the tokens win and this file gets fixed in the same commit. Layout/component styles live in `src/App.module.css`; all personal facts live in `src/content.ts` (never restyle facts, never invent new ones).

Direction (recorded owner decisions): Apple/macOS/iOS visual language — Liquid Glass surfaces over a calm cool-toned blue/indigo/cyan mesh backdrop (tuned to the system-blue accent in both light and dark modes), system SF type, tight heading tracking, borderless card surfaces. Dials: ENERGY 2 / RHYTHM 2 / MOTION 1. The mesh blobs are static organic soft-edged shapes (fluid mesh-gradient read, zero motion cost): animated drift was tried per owner request and reverted the same day — a moving backdrop forces every glass surface to repaint its blur per frame and timed out the E2E suite; a blur() filter was likewise removed (radial falloff is already soft, and WebKit software rasterization timed out under parallel load). The earlier cursor glint + card sheen stay removed. No webfont is bundled for UI type (SF is Apple-licensed); the one exception is the subset Caveat WOFF2 for the hero quote only. The stack resolves to SF Pro on Apple devices, Segoe UI on Windows.

## Breakpoints (mobile-first, rem-based so text zoom rescales them)

| Name    | Range                     | Step               |
| ------- | ------------------------- | ------------------ |
| Mobile  | < 40rem (< 640px)         | base styles        |
| Tablet  | 40–63.99rem (640–1023px)  | `min-width: 40rem` |
| Laptop  | 64–89.99rem (1024–1439px) | `min-width: 64rem` |
| Desktop | ≥ 90rem (1440px+)         | `min-width: 90rem` |

Two content-driven exceptions, do not "fix" without re-measuring: `max-width: 26.75rem` (header-height step + segmented width clamp) and `width < 26.75rem` (tab-bar labels visually hidden but kept in the accessibility tree, so icon-only links retain names — at phone widths each tab is narrower than its longest label).

Navigation switches at laptop width: bottom tab bar below 64rem, toolbar links at/above it. There is no sidebar and no hamburger drawer; the tab bar is the collapsed navigation (all sections reachable, `aria-current` marks the visible one).

## Layout

- One centered container for page and header: `--page-pad` side padding (16 / 16 / 20 / 24px), `--container-max` caps width at 960px (laptop) / 1020px (desktop). `.shell` and `.toolbar` both derive from these tokens; section edges align everywhere.
- Sections: `padding-block: calc(var(--section-pad) / 2)` — neighbours add their half, so the space between sections is `--section-pad` (24 / 32 / 48 / 48px). Hero and footer follow the same rule.
- Header height: `--header-height` is a measured value (12px top pad + toolbar row): 44px below laptop width, 60px at laptop+ (re-measured 2026-12-09; the toolbar group is hidden below laptop and the title ellipsizes, so the old 56/64/96px steps no longer occur). If the toolbar height ever changes, re-measure at 320 / 430 / 768 / 1024px.
- Safe areas: inline insets on header, shell, and tab bar; top/bottom on header, tab bar, and the phone bottom sheet.

## Spacing

Scale (rem = px/16): `--space-1` 4, `--space-2` 8, `--space-3` 12, `--space-4` 16, `--space-5` 20, `--space-6` 24, `--space-8` 32, `--space-12` 48, `--space-24` 96. No other spacing values in layout code.

Semantic tokens built on the scale:

| Token           | Mobile | Tablet | Laptop | Desktop |
| --------------- | ------ | ------ | ------ | ------- |
| `--grid-gap`    | 8      | 8      | 16     | 16      |
| `--card-pad`    | 12     | 12     | 16     | 16      |
| `--heading-gap` | 8      | 8      | 8      | 8       |
| `--section-pad` | 24     | 32     | 48     | 48      |

Card variants derive from `--card-pad` (`+ --space-2` projects; flat inner cards use `--space-4`). Cards and sub-cards are borderless: separation comes from the glass tint and shadow. Form fields keep a fixed 16px rhythm (`margin-bottom` on `.formField`, hints pulled up 8px) at every width.

## Typography

Font: `--font-sans` system stack. Headings: weight 700, line-height 1.2, `letter-spacing: -0.02em`, `text-wrap: balance` (display/hero tighter: 1.05 / -0.028em). Body: `--text-body` 16px, line-height 1.5, `text-wrap: pretty`, measure capped at `--measure` 58ch (70-72 rendered characters; 70ch rendered 79-93).

| Token            | Mobile | Tablet | Laptop | Desktop | Used by                                           |
| ---------------- | ------ | ------ | ------ | ------- | ------------------------------------------------- |
| `--text-display` | 27     | 32     | 39     | 46      | hero name (the page's single `h1`)                |
| `--text-h2`      | 18     | 21     | 23     | 26      | section titles                                    |
| `--text-h3`      | 15.5   | 16.7   | 17.6   | 17.6    | sub-titles, project/skill/contact/footer headings |
| `--text-body`    | 16     | 16     | 16     | 16      | body text, `h3` card titles, form text            |
| `--text-small`   | 14     | 14     | 14     | 14      | meta labels (`dt`, Stack), hints                  |
| `--text-caption` | 12     | 12     | 12     | 12      | tab-bar labels                                    |

Sizes are `clamp()` between steps (see token definitions), so they move smoothly at in-between widths. The hero role line keeps its own lead clamp (16–21px semibold) — it is a subtitle, not a heading level.

## Color

Apple neutrals + system blue. Tokens in `src/global.css` use `light-dark()`; filled controls always use `--accent-fill` `#0066cc` with white text (5.57:1 both schemes — the dark text accent `#2997ff` is only 3.02:1 on white and must never back white text).

| Token                          | Light                 | Dark                  |
| ------------------------------ | --------------------- | --------------------- |
| `--bg`                         | `#e9e9ed`             | `#0a0a0f`             |
| `--surface`                    | `#f8f8fa`             | `#1c1c22`             |
| `--ink`                        | `#1d1d1f`             | `#f5f5f7`             |
| `--muted`                      | `#515154`             | `#a1a1a6`             |
| `--accent` / `--accent-strong` | `#0066cc` / `#004a99` | `#2997ff` / `#66b3ff` |
| `--line`                       | `#d9d9de`             | `#2e2e36`             |

Glass: `--glass` grey `rgb(236 236 240)` at 56% / dark `rgb(38 38 46)` at 75% alpha. The dark alpha is a contrast requirement (muted text over the saturated backdrop fell to ~3.3:1 at 58%), not a style knob — lower it only with a contrast recheck. Light glass is a grey tint over the vivid fluid mesh aurora (owner request; modeled worst-case muted ~6.5:1, accent ~4.6:1) — recheck contrast before lowering the light alpha. All cards layer pure-CSS Liquid Glass specular sheen and optical rim shadows (`--glass-sheen` / `--glass-shadow` on panel cards; `--glass-sheen-soft` / `--glass-shadow-soft` on inner cards) with no `backdrop-filter: blur` on large in-page surfaces. Focus ring: `--focus-ring` (`#004a99` light / white dark), 3px global `:focus-visible`.

## Component sizes

| Component                        | Mobile | Tablet | Laptop+ |
| -------------------------------- | ------ | ------ | ------- |
| Buttons (`--btn-h`)              | 48     | 44     | 40      |
| Inputs (`--input-h`, 16px text)  | 48     | 44     | 40      |
| Header (measured, incl. top pad) | 44     | 44     | 60      |

At laptop width the 40px heights apply to fine pointers only; `(pointer: coarse)` restores the 44px token floor. Toolbar items, the brand link, the theme toggle, hero CTAs and the modal close keep 44px hit areas at every width (invisible `::after` ring where the visual pill is 32px, or ~18px brand text). The back-to-top button is a 44px filled accent circle at the bottom right of the footer. Icons: 20px inline (headings, links), 24px in navigation and icon chips (tab bar, back-to-top, contact discs). Contact icons are 48px filled discs; the hero portrait is a circular image.

## Components and behavior

- Header: floating glass toolbar (brand block, spacer, nav group, theme toggle button). Nav group hidden below laptop width. Current section marked with `aria-current` + tint. Theme toggles use a radial View Transitions clip-path reveal from the toggle button (0.38s ease-out; instant fallback when unsupported or reduced motion — never per-element color transitions, which would repaint glass every frame).
- Hero: glass card with a circular portrait centered above centered text at every orientation. CTA pills below the card.
- Project cards: single column; meta grid stacks, then Problem|Role + spanning Result (tablet), then weighted 1.15/0.85/1.3 three columns (laptop+).
- Skill/contact grids: wrapping flex (short last row stretches to full width — grid `auto-fit` cannot do this). Columns: skills 1/2/3/4, contact 1/2/3. Equal heights per row via stretch + `height: 100%` glass.
- Timeline/certifications: grid 1 → 2 columns at tablet (certifications have two entries, so two-across fills the row at every larger width). Equal heights per row.
- Footer: 1 / 2 / 4-track grid (brand block spans 2 tracks from tablet up), bottom row wraps, back-to-top pill. On narrow screens the Navigate and Connect lists use two columns and the bottom row keeps back-to-top beside the text, so the footer stays near one viewport tall. The footer Navigate list carries every section (including Tech Stack and Certifications, which the header and tab bar omit), so all sections are link-reachable at every breakpoint.
- External links: a native confirm dialog ("Leave this site?") shows the destination host and asks before opening. In-page anchors and `mailto:` links bypass it; modifier-click (new tab/window) is left to the browser.
- Contact form (modal): one column on mobile/tablet; Name|Email and Topic|Subject pair on laptop+, intro/hints/message span. Submit is full-width only in the phone bottom sheet.
- Modal: bottom sheet below 640px (100% width, 24px top radius, safe-area bottom pad, `100dvh` cap), 560px tablet, 640px laptop+. Body scrolls internally; footer stays pinned.
- No loading overlay: the page is prerendered, so content paints with the document; the vanilla client enhancement only adds interactivity and must not cover it.
- 404: standalone `public/404.html` mirroring the tokens (same stored-theme inline script, so the CSP hash covers both pages). Cloudflare Pages serves the closest `404.html` for unmatched paths; its presence also disables Pages' SPA fallback-to-root.
- No tables, video, sidebar, or drawer exist on this page. Images: fixed aspect via width/height attributes, `object-fit` inside a fixed-aspect frame, never stretched (hero portrait, project images).

## States and accessibility floor

Every interactive element needs hover, `:focus-visible`, and `:active` feedback where relevant; buttons, links and cards carry theirs in `App.module.css`. Disabled state exists only on the modal Compose button (after submit). Touch targets ≥44px on coarse pointers; inputs ≥16px text (no iOS focus zoom); semantic landmarks + labelled navs; skip link first; `prefers-reduced-motion` kills smooth scroll and transitions (`global.css`); mesh blobs are static shapes. Long prose is start-aligned; centered text is reserved for short notes and quotes. OS text scaling is opted in with `text-scale`, and `prefers-contrast: more` / forced-colors users get card outlines. Tested contrast: text on solid surfaces and on dark glass at 75% alpha.

## Performance

System fonts for UI type (no UI webfont cost; subset Caveat WOFF2 only for the hero quote), one optimized hero portrait image. JS/CSS/HTML gzip budgets live in `scripts/check-perf-budget.mjs` and run inside `bun run build`. Bundle tradeoff and purge rationale: README "Toolchain notes".

- Large in-page cards (hero, quote, section, footer) render the glass tint only, no backdrop blur (owner-approved 2026-12-10 for scroll lag): their backdrop is only the aurora gradients, so blur was invisible on them but forced a re-blur of viewport-tall surfaces every scroll frame. Fixed toolbar/tab bar and the modal keep CSS backdrop glass, where sharp content scrolls behind. Tint alphas unchanged (contrast assumptions still hold: the backdrop behind cards remains gradients only). Do not "restore" blur on the big cards without a scroll profile on a weak GPU. The hero quote typewriter pauses while its card is off-screen (IntersectionObserver in `HeroQuoteCard`). On coarse pointers only, the fixed toolbar/tab bar drop to `--backdrop-blur: 8px`: fixed bars re-blur scrolling content every frame. Fine pointers keep 22px. UI components are native elements styled in `App.module.css` (no UI library since 2026-12-10: the previous library's lens repaint loops and SVG/WebGL filters cost more than the page could afford; see README toolchain notes).
