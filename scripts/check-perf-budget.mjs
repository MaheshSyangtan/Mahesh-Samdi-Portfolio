// Performance budget guard for CI. Fails the build when the shipped
// assets grow past the budgets below. Sizes are gzip bytes (what
// Cloudflare serves is Brotli, which is smaller, so gzip is the
// conservative measure). Run after `bun run build`.
//
// Budgets were set from the measured build (JS gzip 123,177 B, CSS
// 13,924 B, HTML 8,424 B) with headroom. Raise a budget only with a
// deliberate change that explains why. JS was tightened 130,000 ->
// 126,000 after the Dec 2026 perf pass (quote state isolation,
// portrait srcset, Caveat glyph subset, favicon palette, segmented
// CSS purge).

import { readdir, readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";

const BUDGETS = [
  { label: "JS (all chunks, gzip)", limit: 126_000 },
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
