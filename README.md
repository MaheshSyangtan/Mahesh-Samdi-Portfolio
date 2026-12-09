# Mahesh Syangtan - Portfolio

Single-page portfolio for Mahesh Syangtan, a cybersecurity student learning penetration testing, application security, cloud security, and GRC through study, labs, and practice projects. Built with React, Vite, and Glisse, prerendered to static HTML.

## Local setup

Requirements: Node.js 26.8.1 (see `.nvmrc`, used by the build scripts) and Bun 1.4.5.

```sh
nvm install  # or otherwise use the Node version in .nvmrc
curl -fsSL https://bun.sh/install | bash -s "bun-v1.4.5"
bun install
bun run dev
```

## Checks

```sh
bun run lint          # oxlint
bun run format        # oxfmt (writes)
bun run format:check  # oxfmt --check
bun run typecheck     # bun check
bun run build         # client build, CSS purge, SSR build, prerender to dist/, perf budget
bun run perf:budget   # fail if shipped JS/CSS/HTML gzip sizes exceed budgets
bun run test:e2e      # Playwright (install browsers first, see below)
```

First Playwright run needs browser binaries:

```sh
bunx playwright install chromium firefox webkit
```

## Design system

Tokens, breakpoints, component sizes, and behavior rules live in [DESIGN.md](DESIGN.md); the token definitions themselves are in `src/global.css` (`:root` — if the two disagree, tokens win). Agents and contributors must also follow [AGENTS.md](AGENTS.md). Short version: breakpoints step at 40rem / 64rem / 90rem (640 / 1024 / 1440px), one centered container (`--page-pad` 16/16/20/24px, max 960px then 1020px), spacing only from the `--space-*` scale, fluid type tokens (`--text-display/h2/h3/body/small/caption`), button/input heights 48/44/40px with a 44px floor on touchscreens, collapsed tab-bar navigation below 1024px, bottom-sheet modal on phones. Verify layout changes across 320–2560px (sweep widths incl. in-between steps, landscape, modal open) — the E2E layout tests cover 320/360/768/1024/1440/1920 but not every step.

Source map: `src/App.tsx` (the whole page, components inline), `src/content.ts` (all facts), `src/mailto.ts` (contact href), `src/App.module.css` (layout/components), `src/global.css` (tokens + base styles), `src/main.tsx` + `src/entry-server.tsx` (hydration/prerender), `scripts/` (CSS purge, prerender, perf budget, lighthouse).

## Editing content

All personal facts live in `src/content.ts`. The current content was filtered from https://maheshsyangtan.com.np/ : the zeroed counters from that page, its dead "#" write-up links, and its resume link (no file supplied) were left out deliberately. Add only facts you can stand behind; do not invent metrics, testimonials, employers, or links.

Project entries accept an optional `image` with `src`, optional `srcSet`/`sizes`, `width`, `height`, and `alt`. No project images exist yet, so none are rendered.

The production URL is `siteUrl` in `src/content.ts`, currently `https://mahesh-portfolio-4rt.pages.dev` (the plain `mahesh-portfolio.pages.dev` subdomain belongs to a different project). Canonical, Open Graph tags, `sitemap.xml`, and the `robots.txt` sitemap line are generated from it at build time. `ogImage` points at `/og.jpg` (1200×630 JPEG, generated in `public/`).

## Deployment

The site is deployed to Cloudflare Pages with Wrangler as project `mahesh-portfolio` (production branch `main`), live at https://mahesh-portfolio-4rt.pages.dev. To deploy the current `main`:

```sh
bun run deploy
```

That requires a clean git tree (the script runs `git diff --exit-code` first), builds the site, and uploads `dist/` with `wrangler pages deploy`. It needs a Wrangler login (`bunx wrangler login`) or a Cloudflare API token in the environment; deployment is manual from a local checkout. If the production domain differs from `siteUrl` in `src/content.ts`, change it there first so canonical, Open Graph, and sitemap output point at the right place.

Rollback: rebuild the previous commit and run `bun run deploy` again, or roll back to the previous deployment from the Cloudflare Pages dashboard. There is no database or server state.

## Remaining TODOs

- Add a resume PDF file and link it from Contact if wanted (the old site linked `resume.pdf`, but no file was supplied here).
- Re-add project links when the repos are public: the old site's three GitHub repo URLs returned 404 when checked on 2026-12-08, so they are omitted for now.
- Add project screenshots or other real images to project entries if wanted.
- Optionally attach a custom domain to the Cloudflare Pages project (the `*.pages.dev` URL works as-is).

## Toolchain notes

- Bun is the package manager; `bun.lock` is committed and CI uses `bun ci` (frozen lockfile).
- Oxc provides linting (`oxlint`, `.oxlintrc.json`) and formatting (`oxfmt`, `.oxfmtrc.jsonc`).
- Typechecking uses `bun check`, which reads the strict `tsconfig.json`.
- React Compiler is enabled through `@vitejs/plugin-react` v6 with `reactCompilerPreset()` from `@rolldown/plugin-babel`.
- Prerendering uses a small custom script (`scripts/prerender.mjs`) with `react-dom/server` instead of an SSG dependency.
- Versions are pinned exactly in `package.json`. Bump them deliberately, rerun all checks, and commit the lockfile update.
- Ambient backdrop: five static gradient fields behind the glass, over the static `body` gradients in `src/global.css`. (An animated drift + cursor glint + card sheen were removed on request; the backdrop no longer moves or reacts to the pointer.)
- Bundle tradeoff accepted: Glisse ships one JS and one CSS file with every component (`sideEffects` includes the entry), so the build is ~386 KB JS / ~69 KB CSS raw (gzip: JS 123,056 B, CSS 13,989 B, HTML 7,700 B at last measurement), split into cache-stable chunks (entry ~53 KB JS + `glisse-vendor` ~114 KB JS / ~44 KB CSS + `react-vendor` ~219 KB JS; the split is client-only, the SSR/prerender build stays single-file). The JS figure is after the `stripGlisseEmbeddedCss` build plugin blanks Glisse's embedded stylesheet string (~71 KB raw duplicate of the linked `glisse/styles.css`; the empty `<style id="glisse-styles">` marker in `index.html` makes Glisse's runtime injector a no-op, and an E2E test asserts the linked sheet still lands). The CSS figure is after `scripts/purge-glisse-css.mjs` drops selectors for Glisse components this app never renders (Sidebar, Slider, Switch, Menu, and friends); `lg-sheet` rules stay because Modal reuses those classes internally. Lighthouse performance score varies by run. Revisit only if field Core Web Vitals are poor; per-component imports do not exist upstream.
