# SEO / GEO-AEO audit — maheshsyangtan.com.np

Date: 2026-12-14. Site: https://maheshsyangtan.com.np (prerendered static
HTML — Vite/React build-time SSR, Cloudflare Pages; see `README.md`).
Facts used: only `src/content.ts`. Name on site: **Mahesh Syangtan**,
cybersecurity student, Kathmandu, Nepal.

## TL;DR diagnosis

Nothing blocks crawlers and no content is hidden behind JavaScript. The
site is simply **not indexed (yet) by Bing/Brave and has almost no
third-party corroboration**, while the exact name "Mahesh Syangtan" is
contested by other people online. That — not robots.txt — is why tools
other than ChatGPT (which can crawl/fetch directly) miss it.

Evidence (checked live 2026-12-14):

- Every tested bot UA (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot,
  Googlebot, Bingbot, Applebot) gets HTTP 200 and the identical
  47,665-byte prerendered HTML. Title, H1, bio, projects are all in the
  raw response (`curl` / view-source). No JS rendering needed.
- `robots.txt` (live): `User-agent: * Allow: /` plus explicit AI agents;
  sitemap referenced. No `X-Robots-Tag` header anywhere (checked
  `_headers` and live response) — nothing is noindexed server-side.
- Meta robots: `index, follow, max-image-preview:large, max-snippet:-1`.
- Redirects clean, single hop: http→https 301, www→apex 301. Canonical,
  `og:url`, sitemap `<loc>` all agree on `https://maheshsyangtan.com.np/`.
- Correct 404 status + standalone `public/404.html` with `noindex`.
- Bing `site:maheshsyangtan.com.np` → **no results**. Brave `site:` →
  "Too few matches". Brave exact-name search top hits: a GitHub repo,
  a Hamrobazaar profile, and YouTube/TikTok people also named Mahesh
  Syangtan — the portfolio domain does not surface. (Google indexing
  could not be verified from outside — Google blocked scraping — so
  treat Google status as _unverified_, check Search Console.)
- GitHub profile (`MaheshSyangtan`): name, `blog: maheshsyangtan.com.np`
  and location Kathmandu, Nepal are set, but **bio is empty and the
  profile README does not link the portfolio domain**.

## Prioritized findings

### Critical (blocking crawlers/AIs) — none found

No robots block, no noindex, no JS-only content, no redirect chain, no
host split. Do not "fix" these; they pass.

### High

| #   | Finding                                                                                                     | Why it matters                                                                                                                                                                                                                                                                                     |
| --- | ----------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| H1  | Not indexed in Bing (site: = 0) / effectively absent in Brave; Google unverified                            | Copilot is Bing-backed; Perplexity and others rely on their own/Brave indexes. An unindexed page cannot be cited. Fix is submission + time + links (off-site checklist), not more on-page tags.                                                                                                    |
| H2  | Entity ambiguity: other Mahesh Syangtans (YouTube/TikTok/Hamrobazaar) outrank the domain for the exact name | Unqualified name mentions resolve to the wrong person. Disambiguators that exist on-site were weak: hero role reads "Cybersecurity, Artist, Teacher" (no "student", no place) and the About section opened with "I'm a cybersecurity student…" — no name, no location in the section an AI chunks. |
| H3  | Almost no third-party corroboration linking name + profession + domain together                             | AI/search systems trust what _other_ sites say. Currently the only inbound link is GitHub's `blog` field; the GitHub profile README (which ranks for the name) does not link the domain at all.                                                                                                    |

### Medium

| #   | Finding                                                                                                 | Why it matters                                                                                                                                                                                             |
| --- | ------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M1  | `mahesh-portfolio.pages.dev` serves an unrelated site ("Mahesh Koduri Portfolio", no canonical)         | A same-named Pages subdomain hosting a different Mahesh portfolio is exactly the kind of thing that pollutes entity results. Owner action in Cloudflare dashboard (below).                                 |
| M2  | Cloudflare Email Obfuscation rewrites `mailto:` links in served HTML to `/cdn-cgi/l/email-protection#…` | Crawlers without JS decoding can't read the visible email. Mitigated: the address is plaintext in JSON-LD and `llms.txt`. Decide in dashboard whether to keep (spam protection) or disable.                |
| M3  | Single-URL architecture: every section is an anchor on `/`                                              | Owner design decision (see `AGENTS.md`/`DESIGN.md`) — kept. Consequence to accept: all queries cite the homepage; there is no per-project URL to earn links or rank separately.                            |
| M4  | Search Console / Bing sitemap submission cannot be verified from outside                                | Verification meta tags are present (Google + Bing, in `index.html`), so properties are likely verified; whether the sitemap was submitted and the URL inspected/requested is owner-side (checklist below). |

### Low

| #   | Finding                                                                                                                                                                                                                                                                                                   |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| L1  | Dialog titles ("Send a message", "Leave this site?") are `<h2>`, slightly polluting the heading outline. Cosmetic for chunkers; not changed (layout/semantics risk > benefit).                                                                                                                            |
| L2  | Sitemap `lastmod` is the build date (bumps on every deploy, content change or not). Search engines tolerate it; a content-date field is over-engineering for one URL.                                                                                                                                     |
| L3  | Meta description is 162 chars (guideline 140–160). Kept the location qualifier over shaving 2 chars — length is a guideline, disambiguation is evidence-backed.                                                                                                                                           |
| L4  | Project JSON-LD is an `ItemList` of `ListItem` (name/description/first link only), not per-project `SoftwareSourceCode`. Visible page text already carries problem/role/result/stack; typed project schema was skipped to stay inside the 9,400 B HTML gzip budget (see `scripts/check-perf-budget.mjs`). |

## Changes made in this commit (on-page)

All facts already in `src/content.ts`; no new claims, no layout changes.

1. `src/content.ts` — title 39 → 59 chars:
   `Mahesh Syangtan | Cybersecurity Student in Kathmandu, Nepal`
   (location from education entry; propagates to OG/Twitter/`llms.txt`).
2. `src/content.ts` — meta description now carries the disambiguator:
   "Mahesh Syangtan is a Kathmandu-based cybersecurity student learning
   penetration testing, app security, cloud security, and GRC through
   labs and practice projects." (162 chars; propagates to Person/OG/`llms.txt`.)
3. `src/content.ts` — About first sentence now answers "who/where" in
   sentence one, keeping first-person voice:
   "I'm Mahesh Syangtan, a cybersecurity student based in Kathmandu,
   Nepal, learning through my BCS.CSNT degree, hands-on labs, and
   practice projects." (Also flows into `llms.txt`.)
4. `src/entry-server.tsx` — Person JSON-LD gains `givenName`,
   `familyName` (reusing the existing name split) and
   `jobTitle: "Cybersecurity Student"` (mirrors title/description).
   `ProfilePage`, `WebSite`, `Person` with `sameAs` (GitHub + LinkedIn),
   `knowsAbout`, affiliation/alumni/address were already present.
5. `scripts/prerender.mjs` — robots.txt now explicitly allows the full
   current bot set: Googlebot, Bingbot, GPTBot, OAI-SearchBot,
   ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User,
   PerplexityBot, Perplexity-User, Google-Extended, Applebot,
   Applebot-Extended, meta-externalagent. (Previously Claude-SearchBot,
   Claude-User and Applebot relied on the `*` group.) Bot names are
   vendor-controlled — **verify against current docs** before relying on
   this list (OpenAI/Apple docs fetched 2026-12-14; Anthropic's
   three-bot split per its help center via secondary reporting).
   Note honestly: the `*` group already allowed these; this is
   belt-and-braces, not an unblocking.
6. `tests/portfolio.spec.ts` — SEO test now asserts the new Person
   fields, title location string, and Claude/Apple robots entries.

## Already correct — do not churn

Prerendered raw HTML for all bots; one H1; logical H2/H3 order;
canonical + OG/Twitter cards + 1200×630 `og.jpg` with width/height/type;
JSON-LD graph (ProfilePage/WebSite/Person/ItemList) mirroring visible
content only; generated `sitemap.xml` + `robots.txt` + `llms.txt`;
descriptive portrait alt + `width`/`height` + responsive `srcset`;
HTTPS/HSTS; real 404; performance budgets in the build (LCP-class
numbers in `README.md` — re-run `bun run lighthouse` before quoting).

## Deliberately not done (and why)

- **No FAQ section / FAQPage schema.** There is no FAQ content in
  `content.ts`, and marking up invented Q&A would violate the repo rule
  against invented facts and fake schema. If genuine questions arise
  (internship availability, study focus), add them as visible content
  first — schema second, and only for what's visible.
- **Hero role line unchanged** ("Cybersecurity, Artist, Teacher").
  It is owner branding; changing it to e.g. "Cybersecurity Student ·
  Artist · Teacher" is a one-line `content.ts` edit _if the owner
  wants it_. Flagged here as the single biggest remaining on-site
  entity-clarity decision (see H2).
- **No separate /about page.** The site is intentionally one page
  (`AGENTS.md`); the About section copy above is the "About page copy"
  within that architecture.
- **No llms.txt hype.** It is generated (experimental, unconfirmed
  uptake by major engines) — bonus only, already shipped. The real
  levers are indexing + corroboration (H1/H3).

## Off-site checklist (owner actions, exact steps)

1. **Google Search Console** (verify current UI labels — they change):
   URL Inspection → enter `https://maheshsyangtan.com.np/` → confirm
   "URL is on Google" or click _Request indexing_. Sitemaps → submit
   `sitemap.xml`. Re-check coverage after 7–14 days.
2. **Bing Webmaster Tools**: same — Submit sitemap `sitemap.xml`, and
   Submit URL for the homepage (Bing also accepts IndexNow; key
   generation/Cloudflare integration per current docs). This is the
   Copilot pipeline; `site:` currently returns zero.
3. **Cloudflare dashboard** (verify current settings): (a) Pages →
   `mahesh-portfolio` → deployments: remove/disable the old deployment
   serving `mahesh-portfolio.pages.dev` content, or disable the
   pages.dev subdomain if offered; (b) Scrape Shield → Email
   Obfuscation: keep or turn off (see M2); (c) Security → Bots: ensure
   Bot Fight Mode / AI-scrape blocking is not challenging verified
   search/AI bots (UA-spoofed curl got 200, but that does not test
   real bot IPs).
4. **GitHub** (already partially done): set profile _bio_ to the same
   one-liner as the meta description ("Cybersecurity student in
   Kathmandu, Nepal — BCS.CSNT, labs & practice projects" or similar,
   using only true facts); add one line in the profile README linking
   `https://maheshsyangtan.com.np`; keep repo descriptions naming the
   live demos. Do not link the dead/404 repos noted in `README.md`.
5. **LinkedIn**: confirm the profile's _Contact info → Website_ points
   at the domain and headline/location agree with the site
   (Kathmandu, Nepal; BCS.CSNT at Lincoln International College).
   (Could not be verified 2026-12-14 — LinkedIn blocks unauthenticated
   fetches, HTTP 999.)
6. **Earn corroborating mentions** (realistic, no paid/fake links):
   TryHackMe and Hack The Box public profiles → website field =
   domain; write-up/lab repos on GitHub linking back to the portfolio;
   college showcase/news if the institution publishes student work;
   teacher/barista-workplace pages only where accurate. **Wikidata:
   skip** — not eligible on current notability; a weak entry helps no
   one and may be deleted.
7. **Consistency**: same name spelling, one-line description, same
   portrait, and mutual links (site → profiles already in `sameAs`;
   profiles → site per steps 4–6) everywhere.

## AI-recognition tracking sheet

Run each prompt with web search on; a pass = site/domain cited (or
correctly used) _and_ described as "cybersecurity student in
Kathmandu, Nepal". Record date/tool/result; trend matters, single
runs are noisy (no citation guarantees — indexing + corroboration
above are the controllable inputs).

| Prompt                                          | ChatGPT | Gemini | Claude | Perplexity | Copilot | Google AI Overviews |
| ----------------------------------------------- | ------- | ------ | ------ | ---------- | ------- | ------------------- |
| Who is Mahesh Syangtan?                         |         |        |        |            |         |                     |
| Mahesh Syangtan cybersecurity portfolio         |         |        |        |            |         |                     |
| Mahesh Syangtan Kathmandu cybersecurity student |         |        |        |            |         |                     |
| Best cybersecurity student portfolios in Nepal  |         |        |        |            |         |                     |
| Who built Discover Nepal / OpsPilot AI?         |         |        |        |            |         |                     |

Columns to add per run: `Date | Tool | Prompt | Domain cited? (Y/N) | Description correct? | Source URL shown | Notes`.

## 30 / 60 / 90-day monitoring

- **Days 1–30**: GSC/Bing URL inspection + sitemap submitted (above);
  smoke-test the tracking sheet weekly; confirm Bing `site:` returns
  the homepage. Expect: Bing/Copilot visibility first.
- **Days 31–60**: GSC Pages/coverage + Bing index count; brand-search
  impressions for "Mahesh Syangtan" in GSC Performance; re-run Brave
  exact-name — target: domain on page 1 for name+cybersecurity.
- **Days 61–90**: repeat the full prompt sheet on all six tools;
  check which third-party pages now link the domain (GSC Links report)
  and add any missing corroboration from step 6. Re-run
  `bun run lighthouse` before quoting Core Web Vitals anywhere.

## Proven vs experimental

- Proven/baseline: prerendered crawlable HTML, correct canonical/
  robots/sitemap, Person/ProfilePage entity markup _mirroring visible
  facts_, being indexed, and independent corroboration.
- Experimental/unconfirmed: `llms.txt` uptake; any effect of explicit
  per-bot robots lines beyond the `*` allow; rich-result eligibility
  for Person/ProfilePage (never guaranteed); AI-citation outcomes for
  any prompt above. Vendor bot names and dashboard labels: **verify
  against current docs**.
