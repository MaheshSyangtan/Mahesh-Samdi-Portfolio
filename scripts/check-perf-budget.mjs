// Performance budget guard for CI. Fails the build when the shipped
// assets grow past the budgets below. Sizes are gzip bytes (what
// Cloudflare serves is Brotli, which is smaller, so gzip is the
// conservative measure). Run after `bun run build`.
//
// Budgets were set from the optimized build (last measured: JS gzip
// 123,102 B, CSS gzip 13,989 B, HTML gzip 8,252 B) with headroom.
// Raise a budget only with a deliberate change that explains why.
// CSS 14,000 -> 14,100: static fluid mesh backdrop (organic blob
// radii) measured 13,989 gzip. Animated drift keyframes were tried
// and reverted (continuous glass repaint timed out E2E).
// HTML 8,000 -> 8,600: inline loading-overlay CSS in index.html
// (must paint before any stylesheet loads) measured 8,240 gzip.

import { readdir, readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";

const BUDGETS = [
  { label: "JS (all chunks, gzip)", limit: 130_000 },
  { label: "CSS (all files, gzip)", limit: 14_100 },
  { label: "HTML (prerendered, gzip)", limit: 8_600 },
];

function gzipBytes(buffer) {
  return gzipSync(buffer).length;
}

const assetFiles = await readdir("dist/assets");
let jsBytes = 0;
let cssBytes = 0;
for (const file of assetFiles) {
  if (!file.endsWith(".js") && !file.endsWith(".css")) continue;
  const size = gzipBytes(await readFile(`dist/assets/${file}`));
  if (file.endsWith(".js")) jsBytes += size;
  else cssBytes += size;
}
const htmlBytes = gzipBytes(await readFile("dist/index.html", "utf8"));

const measured = [jsBytes, cssBytes, htmlBytes];
let failed = false;
for (let i = 0; i < BUDGETS.length; i++) {
  const { label, limit } = BUDGETS[i];
  const ok = measured[i] <= limit;
  if (!ok) failed = true;
  console.log(`${ok ? "ok  " : "FAIL"} ${label}: ${measured[i]} / ${limit} bytes`);
}

if (failed) {
  console.error(
    "check-perf-budget: asset budget exceeded. Shrink the offending asset " +
      "or raise the budget in scripts/check-perf-budget.mjs with a reason.",
  );
  process.exit(1);
}
