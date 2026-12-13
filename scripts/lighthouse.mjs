import { spawn, spawnSync } from "node:child_process";
import { mkdir, readFile } from "node:fs/promises";
import { createServer } from "node:net";
import { chromium } from "@playwright/test";

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once("error", reject);
    probe.listen(0, "127.0.0.1", () => {
      const address = probe.address();
      const port = typeof address === "object" && address ? address.port : 0;
      probe.close((error) => (error ? reject(error) : resolve(port)));
    });
  });
}

const port = await freePort();
const url = `http://127.0.0.1:${port}/`;

const server = spawn(
  "bunx",
  ["vite", "preview", "--host", "127.0.0.1", "--port", String(port), "--strictPort"],
  { stdio: "ignore" },
);

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt++) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {}
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error("Preview server did not start");
}

try {
  await waitForServer();

  await mkdir("test-results", { recursive: true });
  const result = spawnSync(
    "bunx",
    [
      "lighthouse",
      url,
      "--only-categories=performance,accessibility,best-practices,seo",
      "--output=json",
      "--output-path=test-results/lighthouse.json",
      `--chrome-flags=--headless=new --no-sandbox`,
      "--quiet",
    ],
    {
      encoding: "utf8",
      env: { ...process.env, CHROME_PATH: chromium.executablePath() },
      timeout: 300_000,
    },
  );
  if (result.status !== 0) {
    throw new Error(`Lighthouse exited ${result.status}: ${result.stderr ?? result.stdout}`);
  }

  const report = JSON.parse(await readFile("test-results/lighthouse.json", "utf8"));
  for (const [category, value] of Object.entries(report.categories)) {
    console.log(`${category}: ${Math.round((value.score ?? 0) * 100)}`);
  }
} finally {
  // bunx spawns Vite as a child process; signalling the wrapper alone
  // leaves the preview server listening on 4173 (stale-server trap).
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/pid", String(server.pid), "/t", "/f"], { stdio: "ignore" });
  } else {
    server.kill("SIGTERM");
  }
}
