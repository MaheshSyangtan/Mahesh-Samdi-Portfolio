# Portfolio

TODO: replace this introduction with a real one-sentence description once the site content in `src/content.ts` is filled in.

## Local setup

Requirements: Node.js 26.8.1 (see `.nvmrc`, used by CI and the build scripts) and Bun 1.4.5.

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
bun run build         # client build, SSR build, prerender to dist/
```

## Editing content

All personal facts live in `src/content.ts`. Fields left as `TODO` render as visible placeholders until you replace them. Do not invent metrics, testimonials, employers, or links there; add only facts you can stand behind.

## Deployment

TODO: hosting is not chosen yet. The build emits a static `dist/` folder that can be served by Cloudflare Pages, Vercel, GitHub Pages, or any static host. Set the production URL in `src/content.ts` (`siteUrl`) before deploying so the sitemap and Open Graph tags can be generated.

Rollback: rebuild the previous commit and redeploy its `dist/`, or point the host back at the previous deployment. No database or server state is involved.

## Toolchain notes

- Bun replaces pnpm as package manager; `bun.lock` is committed and CI uses `bun ci` (frozen lockfile).
- Oxc provides linting (`oxlint`, `.oxlintrc.json`) and formatting (`oxfmt`, `.oxfmtrc.jsonc`) instead of Biome.
- Typechecking uses `bun check`, which reads `tsconfig.json`.
- Versions are pinned exactly in `package.json`. Bump them deliberately, rerun all checks, and commit the lockfile update.
