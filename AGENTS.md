# Agent rules — read before touching anything

Read `README.md` and `DESIGN.md` first. `DESIGN.md` mirrors the tokens in `src/global.css`; if they disagree, tokens win. These rules are strict on purpose: this site's look was tuned through several explicit owner decisions, and unrequested "improvements" keep undoing them.

## Hard rules

1. Never change colors, branding, typeface, layout structure, breakpoints, or token values without an explicit instruction covering that exact change. "Cleaner" is not an instruction.
2. Never invent content. All facts live in `src/content.ts` (see its sourcing comment): no invented metrics, employers, testimonials, links, dates, or credentials. If a fact is not in `content.ts`, it does not go on the page.
3. Never add a dependency. Bun is the package manager, versions are pinned exactly in `package.json`, and lockfile changes ride along with deliberate bumps only.
4. Never edit generated output: `dist/`, `dist-server/`, `test-results/` (all gitignored). Fix the source and rebuild.
5. Never remove a token, class, or component because it "looks unused" without proving it: grep every usage first, including inside `node_modules/glisse/dist/styles.css` (library CSS consumes `--lg-*` vars; `src/vite-env.d.ts` looks empty but typecheck fails without it — both verified).
6. Smallest change that solves the asked problem. Reuse Glisse components and existing tokens/patterns before creating anything new. No refactors, renames, or reformatting beyond the change itself.
7. No one-off spacing/size values. New values join the token scale in `src/global.css` and `DESIGN.md` in the same commit.

## How this repo works (verified mechanics)

- Single page: `src/App.tsx` (all components inline), `src/content.ts` (facts), `src/mailto.ts` (contact href builder), `src/App.module.css` (layout), `src/global.css` (tokens + base), `src/main.tsx` (hydration), `src/entry-server.tsx` (prerender).
- Build (`bun run build`, in order): client build → `scripts/purge-glisse-css.mjs` (drops Glisse CSS for unused components) → SSR build → `scripts/prerender.mjs` (static HTML; title/meta/sitemap generated from `content.ts` — the TODO placeholders in `index.html` are intentional and replaced there) → `scripts/check-perf-budget.mjs` (gzip budgets, fails the build).
- Glisse quirks that look like bugs but are load-bearing:
  - `vite.config.ts` blanks Glisse's embedded CSS string (fails loudly if upstream shape changes); the empty `<style id="glisse-styles">` in `index.html` stops runtime injection. An E2E test guards this.
  - Adding a new Glisse component requires checking `scripts/purge-glisse-css.mjs` selector lists, or its CSS ships unpurged / gets dropped.
  - Toolbar href items render plain anchors and drop `aria-pressed`; current-section state is applied via `aria-current` in `Header` (see `App.tsx`).
  - Control heights/fonts come from `--lg-control-size` / `--lg-control-font`; set them via tokens, not font overrides on inner elements.
  - Sections carry `data-glisse-backdrop` for the glass refraction bend. Removing it is a visual change, not a cleanup.
- `--header-height` values are measured, not derived (see DESIGN.md). Any toolbar change invalidates them — re-measure at 320 / 430 / 768 / 1024px before committing.
- Fonts: system stack only for UI (`--font-sans`). Never bundle a webfont for UI text (SF is Apple-licensed; zero font-loading cost is deliberate). The sole exception is the subset Caveat WOFF2 for the hero quote (`public/caveat-600.woff2`, `font-display: swap`).

## Verify before calling anything done

Run all of these; report failures honestly, including flakes:

```sh
bun run build          # includes perf budget
bun run typecheck      # bun check
bun run lint           # oxlint
bun run format:check   # oxfmt --check (run bun run format if it fails)
bun run test:e2e       # Playwright, 81 tests, 3 browsers
```

Playwright gotchas (both hit in practice): the runner wipes `test-results/` at startup, and a stale preview server on port 4173 makes runs test old builds — kill anything listening on 4173 or run with `CI=1` to force a fresh build+server. One test ("external links respond") hits live third-party URLs and flakes on network errors; rerun it once before treating it as a regression.

For any layout/CSS change, also sweep rendered widths (320 / 375 / 430 / 640 / 768 / 1024 / 1280 / 1440 / 1920 / 2560, plus landscape and modal-open) and check: horizontal overflow 0, no element bleeding past the viewport, header clearance (`scroll-padding-top` ≥ header height), equal row heights, no stranded last-row card. Screenshot before/after when the change is visual.

## Git

- Branch `main` is the working branch; commit and push there directly. Deploy runs from `main` (`bun run deploy`). No feature branches unless explicitly instructed.
- Conventional prefixes used in history: `feat(`, `fix(`, `style(`, `refactor(`, `ci(`, `perf(`, `test(`, `chore(`, `docs(`.
- End each requested change-set with a commit and push, unless told not to. Keep commits step-sized and describe verified behavior, not intentions ("verified by X" beats "should fix Y").
- If a change proves wrong mid-flight, stop and report evidence instead of improvising around it.
