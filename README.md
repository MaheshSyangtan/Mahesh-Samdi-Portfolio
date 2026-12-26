# ⚡ Mahesh Syangtan — Portfolio

Single-page portfolio for Mahesh Syangtan, a cybersecurity student learning penetration testing, application security, cloud security, and GRC through study, labs, and practice projects. Built with Vite (native elements + CSS, no UI library): React prerenders the static HTML at build time, and a small vanilla script handles the interactions in the browser.

Live: https://maheshsyangtan.com.np

## 🚀 Local setup

Requirements: Node.js 26.8.1 (see `.nvmrc`) and Bun 1.5.0 (pinned in `package.json`).

```sh
nvm install
curl -fsSL https://bun.sh/install | bash -s "bun-v1.5.0"
bun install
bun run dev
```

## ✅ Checks

| Command                | Purpose                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------------------------------- |
| `bun run build`        | Client build → SSR build → prerender → perf budget                                                       |
| `bun run typecheck`    | `bun check` (strict TypeScript)                                                                          |
| `bun run lint`         | `bun lint` (native linter, configured in `bunfig.toml`)                                                  |
| `bun run format:check` | `bun fmt --check` (native formatter; run `bun run format` to fix)                                        |
| `bun run test:e2e`     | Playwright suite, Chromium/Firefox/WebKit (first run: `bunx playwright install chromium firefox webkit`) |
| `bun run lighthouse`   | Build + mobile-throttled Lighthouse against local preview                                                |

## 🎨 Design system

Token values live in `:root` in `src/global.css`; `DESIGN.md` mirrors them (tokens win on disagreement). Contributors and agents must follow `AGENTS.md`. Short version: breakpoints at 40rem / 64rem / 90rem (640 / 1024 / 1440px); one centered container (`--page-pad` 16/16/20/24px, max 960px then 1020px); spacing only from the `--space-*` scale; fluid type tokens (`--text-display/h2/h3/body/small/caption`); controls 48/44/40px with a 44px floor on touchscreens; bottom tab bar below 1024px; bottom-sheet modal on phones. Layout changes get verified from 320px to 2560px (see `AGENTS.md`).

## 🗂 Source map

- `src/App.tsx` — the whole page, components inline
- `src/content.ts` — all facts (see its sourcing comment)
- `src/mailto.ts` — contact href builder
- `src/App.module.css` — layout and component styles
- `src/global.css` — tokens and base styles
- `src/main.ts`, `src/enhance.ts` — client entry and vanilla interaction layer
- `src/entry-server.tsx` — prerender entry point
- `scripts/` — prerender, perf budget, Lighthouse

## ✏️ Editing content

All personal facts live in `src/content.ts`. Add only facts you can stand behind; do not invent metrics, testimonials, employers, or links. Current content was filtered from https://maheshsyangtan.com.np/ — the zeroed counters, dead "#" write-up links, and resume link (no file supplied) were left out deliberately.

- Portrait: `assets/mahesh-portrait.webp` (800×800) is the source. Responsive derivatives (256/384/512/672w) live beside it in `assets/` and are wired via `portraitSrcSet`/`portraitSizes` in `content.ts`, matching the CSS clamp `clamp(8rem, 28vw, 14rem)`. Regenerate all sizes when replacing the portrait.
- Hero quotes (`heroQuotes` in `content.ts`) render in Caveat, subset to the exact glyphs those strings use (`assets/caveat-600-quotes.woff2`, 34 glyphs, served hashed from `/assets/`). Re-subset the font when quote text changes; see the `@font-face` comment in `src/global.css`.
- Project entries accept an optional `image` (`src`, optional `srcSet`/`sizes`, `width`, `height`, `alt`). No project images exist yet, so none are rendered.
- `siteUrl` in `content.ts` is the production URL. Canonical, Open Graph tags, JSON-LD structured data, `sitemap.xml`, `robots.txt`, and `llms.txt` are generated from `content.ts` at build time. `ogImage` points at `/og.jpg` (1200×630 JPEG in `public/`).

## ☁️ Deployment

Cloudflare Pages, project `mahesh-portfolio`, production branch `main`. Deploy from a clean tree:

```sh
bun run deploy
```

This checks that the checkout is a clean `main`, runs typecheck, lint and the build, then uploads `dist/` with `wrangler pages deploy`. It needs `bunx wrangler login` or a Cloudflare API token; deployment is manual from a local checkout. Response headers (immutable caching for `/assets/*`, enforced Content-Security-Policy) live in `public/_headers`. There is no database or server state. Rollback: rebuild the previous commit and deploy again, or roll back in the Cloudflare Pages dashboard.

## ⚡ Performance

- Static by construction: full HTML prerendered at build time, then enhanced by a 5.4 KB gzip vanilla script (no React in the browser). No server runtime, no data fetching. Analytics is the one third-party request: Google Tag Manager (`gtm.js`, container `GTM-P53RQSN2`) loaded async from `index.html`, with matching CSP allowances in `public/_headers`.
- Budgets in `scripts/check-perf-budget.mjs` fail the build: JS ≤12,000 B, CSS ≤7,500 B, HTML ≤9,400 B gzip (measured 5,435 / 6,635 / 9,213 B; HTML includes the JSON-LD structured-data graph and the analytics stub).
- No UI library: controls are native elements (`button`, `dialog`, `input`, `select`, anchors) styled in `src/App.module.css`, so there is no per-frame lens repaint machinery behind the glass (the previous library ran canvas/SVG lens loops; removed 2026-12-10).
- Latest quiet-machine Lighthouse run (local preview, mobile throttling): Performance 100, LCP 0.8s, TBT 20ms, CLS 0. Scores drop under machine load; re-run `bun run lighthouse` before quoting them.

## 📝 Remaining TODOs

- Add a resume PDF and link it from Contact if wanted (the old site linked `resume.pdf`; no file was supplied).
- Re-add the three GitHub project links when the repos are public (they returned 404 when checked on 2026-12-08).
- Add project screenshots or other real images to project entries if wanted.

## 🛠 Toolchain notes

- Bun is the package manager; `bun.lock` is committed and pinned versions are exact in `package.json`. Bump deliberately, rerun all checks, and commit the lockfile.
- Bun provides package management, script execution, type checking (`bun check`), linting (`bun lint`), and formatting (`bun fmt`), configured in `bunfig.toml`.
- React Compiler is enabled through `@vitejs/plugin-react` v6 with `reactCompilerPreset()` from `@rolldown/plugin-babel`.
- Prerendering uses `scripts/prerender.mjs` with `react-dom/server` instead of an SSG dependency.
- Ambient backdrop: five static gradient fields behind the glass, over the static `body` gradients in `src/global.css`. An animated drift was tried and reverted (every glass surface repainted its blur per frame); a `blur()` filter was likewise removed (WebKit software rasterization timed out under load).
- Bundle: the browser gets one vanilla JS chunk (5.2 KB gzip) and one stylesheet; React and ReactDOM are build-time dependencies used only by the prerender step. No UI library since 2026-12-10 (the previous one shipped every component in one JS/CSS file plus lens repaint loops, and needed build-time CSS blanking/purging workarounds, all removed with it).
