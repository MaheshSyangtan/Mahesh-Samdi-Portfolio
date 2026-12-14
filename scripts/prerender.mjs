import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const distDir = path.resolve("dist");
const templatePath = path.join(distDir, "index.html");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

// Function replacements keep `$&` and similar sequences in content literal,
// and a missing match fails the build instead of shipping stale metadata.
function replaceOnce(html, matcher, replacement) {
  if (html.search(matcher) === -1) {
    throw new Error(`Prerender: no match for ${String(matcher)}`);
  }
  return html.replace(matcher, replacement);
}

const template = await readFile(templatePath, "utf8");
const { metadata, render, structuredData, llmsTxt } =
  await import("../dist-server/entry-server.js");
const appHtml = render();

if (!template.includes("<!--ssr-outlet-->")) {
  throw new Error("Prerender template is missing <!--ssr-outlet-->");
}

let html = replaceOnce(template, "<!--ssr-outlet-->", () => appHtml);
html = replaceOnce(
  html,
  /<title>[^<]*<\/title>/,
  () => `<title>${escapeHtml(metadata.title)}</title>`,
);
html = replaceOnce(
  html,
  /<meta name="description" content="[^"]*" \/>/,
  () => `<meta name="description" content="${escapeHtml(metadata.description)}" />`,
);
html = replaceOnce(
  html,
  '<html lang="en">',
  () => `<html lang="${escapeHtml(metadata.language)}">`,
);

const siteUrl = metadata.siteUrl.replace(/\/$/, "");
const headTags = [
  '<meta property="og:type" content="profile" />',
  `<meta property="og:site_name" content="${escapeHtml(metadata.name)}" />`,
  `<meta property="og:locale" content="${escapeHtml(metadata.locale)}" />`,
  `<meta name="author" content="${escapeHtml(metadata.name)}" />`,
  `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`,
  `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`,
];
if (metadata.firstName) {
  headTags.push(
    `<meta property="profile:first_name" content="${escapeHtml(metadata.firstName)}" />`,
  );
}
if (metadata.lastName) {
  headTags.push(`<meta property="profile:last_name" content="${escapeHtml(metadata.lastName)}" />`);
}
if (siteUrl) {
  headTags.push(`<link rel="canonical" href="${escapeHtml(siteUrl)}/" />`);
  headTags.push(`<meta property="og:url" content="${escapeHtml(siteUrl)}/" />`);
}
if (metadata.ogImage) {
  const ogImage = metadata.ogImage.startsWith("http")
    ? metadata.ogImage
    : `${siteUrl}${metadata.ogImage.startsWith("/") ? "" : "/"}${metadata.ogImage}`;
  headTags.push(`<meta property="og:image" content="${escapeHtml(ogImage)}" />`);
  if (metadata.ogImageWidth) {
    headTags.push(`<meta property="og:image:width" content="${metadata.ogImageWidth}" />`);
  }
  if (metadata.ogImageHeight) {
    headTags.push(`<meta property="og:image:height" content="${metadata.ogImageHeight}" />`);
  }
  if (metadata.ogImageType) {
    headTags.push(
      `<meta property="og:image:type" content="${escapeHtml(metadata.ogImageType)}" />`,
    );
  }
  headTags.push(`<meta property="og:image:alt" content="${escapeHtml(metadata.title)}" />`);
  headTags.push('<meta name="twitter:card" content="summary_large_image" />');
  headTags.push(`<meta name="twitter:title" content="${escapeHtml(metadata.title)}" />`);
  headTags.push(
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}" />`,
  );
  headTags.push(`<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`);
  headTags.push(`<meta name="twitter:image:alt" content="${escapeHtml(metadata.title)}" />`);
}
// JSON-LD: escape <, > and & so content can never break out of the script tag.
const jsonLd = JSON.stringify(structuredData)
  .replaceAll("<", "\\u003c")
  .replaceAll(">", "\\u003e")
  .replaceAll("&", "\\u0026")
  .replaceAll("\u2028", "\\u2028")
  .replaceAll("\u2029", "\\u2029");
headTags.push(`<script type="application/ld+json">${jsonLd}</script>`);
html = replaceOnce(html, "</head>", () => `    ${headTags.join("\n    ")}\n  </head>`);

await writeFile(templatePath, html);
console.log("Prerendered dist/index.html");

if (siteUrl) {
  const lastMod = new Date().toISOString().slice(0, 10);
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${escapeHtml(siteUrl)}/</loc>
    <lastmod>${lastMod}</lastmod>
  </url>
</urlset>
`;
  await writeFile(path.join(distDir, "sitemap.xml"), sitemap);
  console.log("Wrote dist/sitemap.xml");
} else {
  console.warn("TODO: siteUrl is empty in src/content.ts; sitemap.xml skipped.");
}

const robots = [
  "User-agent: *",
  "Allow: /",
  "",
  "# AI search and answer crawlers are welcome to index and cite this site.",
  // Bot names per current vendor docs — verify before relying on this list.
  "User-agent: Googlebot",
  "User-agent: Bingbot",
  "User-agent: GPTBot",
  "User-agent: OAI-SearchBot",
  "User-agent: ChatGPT-User",
  "User-agent: ClaudeBot",
  "User-agent: Claude-SearchBot",
  "User-agent: Claude-User",
  "User-agent: PerplexityBot",
  "User-agent: Perplexity-User",
  "User-agent: Google-Extended",
  "User-agent: Applebot",
  "User-agent: Applebot-Extended",
  "User-agent: meta-externalagent",
  "Allow: /",
  ...(siteUrl
    ? [
        "",
        `Sitemap: ${siteUrl}/sitemap.xml`,
        ...(llmsTxt ? [`# llms.txt: ${siteUrl}/llms.txt`] : []),
      ]
    : []),
  "",
].join("\n");
await writeFile(path.join(distDir, "robots.txt"), robots);
console.log("Wrote dist/robots.txt");

if (llmsTxt) {
  await writeFile(path.join(distDir, "llms.txt"), llmsTxt);
  console.log("Wrote dist/llms.txt");
}
