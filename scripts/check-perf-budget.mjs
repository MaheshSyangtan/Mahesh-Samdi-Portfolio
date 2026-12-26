// Performance budget guard for CI. Fails the build when the shipped
// assets grow past the budgets below. Sizes are gzip bytes (what
// Cloudflare serves is Brotli, which is smaller, so gzip is the
// conservative measure). Run after `bun run build`.
//
// Budgets were set from the measured build (JS gzip 123,169 B, CSS
// 13,939 B, HTML 9,019 B) with headroom. Raise a budget only with a
// deliberate change that explains why. JS was tightened 130,000 ->
// 126,000 after the Dec 2026 perf pass (quote state isolation,
// portrait srcset, Caveat glyph subset, favicon palette, segmented
// CSS purge). HTML was raised 8,600 -> 9,200 for the JSON-LD
// structured-data graph (SEO/AEO) on the custom domain.
// 2026-12-10: Glisse dropped for native elements + CSS. JS fell to
// 83,916 B and CSS to 6,284 B, so both limits tightened
// (126,000 -> 92,000; 14,100 -> 7,500); HTML rose to 9,209 B (native
// dialog/tab markup replaces generated wrappers), limit 9,200 ->
// 9,400.
// 2026-12-13: React moved to build-time only. The browser ships one
// vanilla enhancement chunk (5,443 B), so the JS limit tightened
// 92,000 -> 12,000 to keep the lightweight client from regressing.

// 2026-12-26: HTML budget raised 9,400 -> 9,450 (was 9,390 B, 10 B
// headroom) so hashed asset filename variance doesn't trip CI.

import { readdir, readFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";

const BUDGETS = [
  { label: "JS (all chunks, gzip)", limit: 12_000 },
  { label: "CSS (all files, gzip)", limit: 7_500 },
  { label: "HTML (prerendered, gzip)", limit: 9_450 },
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
