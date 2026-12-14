import { expect, test } from "@playwright/test";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";

test("CSP hash matches every inline script", async () => {
  const headers = await readFile("public/_headers", "utf8");
  const hashes = [...headers.matchAll(/'sha256-([^']+)'/g)].map((match) => match[1]!);
  // Theme bootstrap (both pages) + analytics stub (index.html only).
  expect(hashes).toHaveLength(2);

  const inlineScripts: Record<string, number> = { "index.html": 2, "public/404.html": 1 };
  for (const [file, count] of Object.entries(inlineScripts)) {
    const html = await readFile(file, "utf8");
    const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]!);
    expect(scripts, file).toHaveLength(count);
    for (const script of scripts) {
      const hash = createHash("sha256").update(script).digest("base64");
      expect(hashes, file).toContain(hash);
    }
  }
});

function block(css: string, selector: string): string {
  const start = css.indexOf(selector);
  expect(start, selector).toBeGreaterThanOrEqual(0);
  const open = css.indexOf("{", start);
  const close = css.indexOf("}", open);
  return css.slice(open + 1, close);
}

function declarations(css: string): Map<string, string> {
  return new Map(
    [...css.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((match) => [
      `--${match[1]!}`,
      match[2]!.trim(),
    ]),
  );
}

function lightDark(value: string): { light: string; dark: string } | null {
  const match = value.match(/^light-dark\(([^,]+),\s*(.+)\)$/s);
  return match ? { light: match[1]!.trim(), dark: match[2]!.trim() } : null;
}

test("404 page keeps the shared design tokens", async () => {
  const globalCss = await readFile("src/global.css", "utf8");
  const errorHtml = await readFile("public/404.html", "utf8");
  const globalTokens = declarations(block(globalCss, ":root {"));
  const light = declarations(block(errorHtml, ":root {"));
  const dark = declarations(block(errorHtml, ':root[data-theme="dark"]'));

  const pairs = [
    ["--bg", "--bg"],
    ["--ink", "--ink"],
    ["--muted", "--muted"],
    ["--glass", "--glass"],
    ["--line", "--line"],
    ["--accent", "--accent-strong"],
    ["--ring", "--focus-ring"],
  ] as const;
  for (const [errorName, globalName] of pairs) {
    const shared = lightDark(globalTokens.get(globalName) ?? "");
    expect(shared, globalName).not.toBeNull();
    expect(light.get(errorName), `${errorName} light`).toBe(shared!.light);
    expect(dark.get(errorName), `${errorName} dark`).toBe(shared!.dark);
  }
  expect(light.get("--fill")).toBe(globalTokens.get("--accent-fill"));
});
