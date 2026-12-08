import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const distDir = path.resolve("dist");
const templatePath = path.join(distDir, "index.html");

const template = await readFile(templatePath, "utf8");
const { render } = await import("../dist-server/entry-server.js");
const appHtml = render();

if (!template.includes("<!--ssr-outlet-->")) {
  throw new Error("Prerender template is missing <!--ssr-outlet-->");
}

await writeFile(
  templatePath,
  template.replace("<!--ssr-outlet-->", () => appHtml),
);
console.log("Prerendered dist/index.html");
