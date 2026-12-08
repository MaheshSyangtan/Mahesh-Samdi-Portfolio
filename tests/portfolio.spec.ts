import { expect, test } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { buildContactHref } from "../src/mailto.ts";

const viewports = [
  { width: 360, height: 740 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1920, height: 1080 },
];

const themes = ["light", "dark"] as const;

function trackConsoleErrors(page: import("@playwright/test").Page): string[] {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

for (const viewport of viewports) {
  for (const theme of themes) {
    test(`layout at ${viewport.width}px in ${theme} theme`, async ({ page }, testInfo) => {
      const errors = trackConsoleErrors(page);
      await page.setViewportSize(viewport);
      await page.emulateMedia({ colorScheme: theme });
      await page.goto("/");

      await expect(page.getByRole("heading", { level: 1 })).toContainText("Mahesh Syangtan");
      for (const heading of ["Projects", "About", "Experience", "Contact"]) {
        await expect(page.getByRole("heading", { name: heading, level: 2 })).toBeVisible();
      }

      const overflow = await page.evaluate(() => {
        const root = document.documentElement;
        return root.scrollWidth - root.clientWidth;
      });
      expect(overflow, "no horizontal overflow").toBeLessThanOrEqual(1);

      await mkdir("test-results/screenshots", { recursive: true });
      await page.screenshot({
        path: `test-results/screenshots/${testInfo.project.name}-${viewport.width}-${theme}.png`,
      });

      expect(errors, "no console errors").toEqual([]);
    });
  }
}

test("navigation anchors resolve and scroll", async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto("/");
  for (const id of ["projects", "about", "experience", "contact"]) {
    const target = page.locator(`#${id}`);
    await expect(target).toHaveCount(1);
    await page
      .getByRole("link", { name: id[0]!.toUpperCase() + id.slice(1) })
      .first()
      .click();
    await expect(page.locator(`#${id}-heading`)).toBeInViewport();
  }
  expect(errors).toEqual([]);
});

test("skip link is first tab stop and lands on main", async ({ page }, testInfo) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  if (testInfo.project.name === "webkit") {
    // Safari does not move focus to links with Tab unless full keyboard
    // access is enabled in the OS, so focus the link directly here.
    await page.getByRole("link", { name: "Skip to main content" }).focus();
  }
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#content")).toBeFocused();
});

test("theme icons default to system and persist overrides", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");

  // Fresh visits select System: nothing stored and no forced theme.
  await expect(page.getByRole("radio", { name: "System" })).toBeChecked();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", "light");
  expect(await page.evaluate(() => localStorage.getItem("color-scheme"))).toBeNull();

  await page.getByRole("radio", { name: "Dark" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await page.evaluate(() => localStorage.getItem("color-scheme"))).toBe("dark");
  expect(
    await page.evaluate(
      () => document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content,
    ),
  ).toBe("dark");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.getByRole("radio", { name: "Light" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  // The System segment returns to following the OS scheme.
  await page.getByRole("radio", { name: "System" }).click();
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", "light");
  expect(await page.evaluate(() => localStorage.getItem("color-scheme"))).toBeNull();
});

test("contact and profile links are real destinations", async ({ page }) => {
  await page.goto("/");
  // Contact cards: Email (mailto), GitHub, and LinkedIn are whole-card links.
  await expect(page.locator('a[href="mailto:lanamahesh128@gmail.com"]').first()).toBeVisible();
  await expect(page.getByRole("button", { name: "Send a message" })).toBeVisible();
  const hrefs = await page
    .locator("a[href^='http']")
    .evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href));
  expect(hrefs).toContain(
    "https://licnepal.edu.np/course/bachelor-of-computer-science-cyber-security-network-technology-bcs-csnt/",
  );
  expect(hrefs).toContain("https://ops-pilot-ai.lanamahesh128.workers.dev/");
  expect(hrefs).toContain("https://tourism.lanamahesh128.workers.dev/");
  expect(hrefs).toContain("https://github.com/MaheshSyangtan");
  expect(hrefs).toContain("https://www.linkedin.com/in/mahesh-syangtan-34989441a/");
  // The previous projects and their dead repo links are gone entirely.
  for (const project of ["threat-hunter", "vuln-assessment", "cloud-security-dash"]) {
    expect(
      hrefs.some((href) => href.includes(project)),
      project,
    ).toBe(false);
  }
});

test("contact mailto encodes subject and body", async () => {
  const href = buildContactHref({
    email: "owner@example.com",
    topic: "Security challenge",
    name: "Test Visitor",
    fromEmail: "visitor@example.com",
    subject: "Hello\nInjected: yes",
    message: "Line one\r\nLine two",
  });
  expect(href.startsWith("mailto:owner@example.com?subject=")).toBe(true);
  expect(href).not.toContain("\n");
  expect(href).not.toContain("\r");
  expect(href).toContain("%5BSecurity%20challenge%5D%20Hello%0AInjected%3A%20yes");
  expect(href).toContain("Name%3A%20Test%20Visitor");
});

test("external links respond", async ({ page }) => {
  await page.goto("/");
  const hrefs = await page
    .locator("a[href^='http']")
    .evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href));
  // LinkedIn serves a bot wall to automated requests, so it is excluded.
  const unique = [...new Set(hrefs)].filter((href) => !href.includes("linkedin.com"));
  for (const href of unique) {
    const response = await page.request.get(href, { timeout: 20_000 });
    expect(response.status(), href).toBeLessThan(400);
  }
});

test("reduced motion disables smooth scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const behavior = await page.evaluate(
    () => getComputedStyle(document.documentElement).scrollBehavior,
  );
  expect(behavior).toBe("auto");
});

// The build blanks Glisse's embedded CSS string (vite.config.ts), so the
// linked stylesheet is the only copy. The empty marker style node is what
// stops Glisse injecting its own at runtime; if either side breaks, glass
// loses its positioning and this fails.
test("glass styles load from the linked stylesheet", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#glisse-styles")).toHaveCount(1);
  const position = await page
    .locator(".lg-glass")
    .first()
    .evaluate((el) => getComputedStyle(el).position);
  expect(position).toBe("relative");
});

test("message modal composes an email through the form", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Send a message" }).click();
  const dialog = page.getByRole("dialog", { name: "Send a message" });
  await expect(dialog).toBeVisible();
  await dialog.getByLabel("Name").fill("Test Visitor");
  await dialog.getByLabel("Email").fill("visitor@example.com");
  await dialog.getByLabel("Subject").fill("Hello");
  await dialog.getByLabel("Message").fill("A test message body.");
  await dialog.getByRole("button", { name: "Compose email" }).click();
  await expect(dialog.getByRole("status")).toContainText("Opening your email app");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("liquid backdrop drifts and pauses from the footer toggle", async ({ page }) => {
  await page.goto("/");
  const blob = page.locator("[data-liquid-backdrop] > span").first();
  await expect(blob).toBeAttached();
  const before = await blob.evaluate((el) => getComputedStyle(el).transform);
  await page.waitForTimeout(1200);
  const during = await blob.evaluate((el) => getComputedStyle(el).transform);
  expect(during).not.toBe(before);

  const toggle = page.getByRole("button", { name: "Pause background motion" });
  await toggle.scrollIntoViewIfNeeded();
  await toggle.click();
  await expect(page.getByRole("button", { name: "Play background motion" })).toBeVisible();
  await expect(page.locator("[data-liquid-backdrop]")).toHaveAttribute("data-paused", "true");
  // The pause lands on the next animation-timeline flush, which can lag
  // under parallel test load. Sample until two reads agree, then verify
  // the value stays frozen.
  let pausedAt = await blob.evaluate((el) => getComputedStyle(el).transform);
  await expect
    .poll(
      async () => {
        const next = await blob.evaluate((el) => getComputedStyle(el).transform);
        const stable = next === pausedAt;
        pausedAt = next;
        return stable;
      },
      { timeout: 5000 },
    )
    .toBe(true);
  await page.waitForTimeout(900);
  const pausedLater = await blob.evaluate((el) => getComputedStyle(el).transform);
  expect(pausedLater).toBe(pausedAt);
});

test("backdrop glint follows the cursor without blocking controls", async ({ page }) => {
  await page.goto("/");
  const glint = page.locator("[data-liquid-backdrop] > span").last();
  await page.mouse.move(300, 250, { steps: 12 });
  await expect
    .poll(() => glint.evaluate((el) => el.style.transform), { timeout: 4000 })
    .toMatch(/translate3d\(29\d\.\dpx, 24\d\.\dpx/);
  const cursorX = await page.evaluate(() =>
    document.documentElement.style.getPropertyValue("--cursor-x"),
  );
  expect(cursorX).not.toBe("");

  // Pressing swells the glint...
  await page.mouse.down();
  await page.waitForTimeout(400);
  const pressed = await glint.evaluate((el) => el.style.transform);
  expect(pressed).not.toContain("scale(1.000)");
  await page.mouse.up();

  // ...and controls still receive their clicks.
  await page.getByRole("button", { name: "Send a message" }).click();
  await expect(page.getByRole("dialog", { name: "Send a message" })).toBeVisible();
});

test("message draft survives modal close and reopen", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Send a message" }).click();
  const dialog = page.getByRole("dialog", { name: "Send a message" });
  await dialog.getByLabel("Name", { exact: true }).fill("Draft Visitor");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await page.getByRole("button", { name: "Send a message" }).click();
  await expect(dialog.getByLabel("Name", { exact: true })).toHaveValue("Draft Visitor");
});

test("copy actions report through inline status", async ({ page }) => {
  try {
    await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  } catch {
    // Clipboard permissions are Chromium-only in Playwright; the status
    // line still reports success or failure either way.
  }
  await page.goto("/");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByRole("status").last()).toContainText(/copied|Copy failed/);
});

test("mobile tab bar navigates to sections", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");
  // The footer also has a Contact link; the TabBar link is last in the DOM.
  await page.locator('a[href="#contact"]').last().click();
  await expect(page.locator("#contact-heading")).toBeInViewport();
});

test("footer has navigation, connect links, and copyright", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(footer.getByRole("heading", { name: "Navigate", level: 3 })).toBeVisible();
  await expect(footer.getByRole("heading", { name: "Connect", level: 3 })).toBeVisible();
  await expect(footer.getByRole("link", { name: "Home" })).toHaveAttribute("href", "#top");
  await expect(footer.getByText(/All rights reserved/)).toBeVisible();
  await expect(footer.getByText(/Built with React, Vite, and Glisse/)).toBeVisible();
  await expect(footer.getByRole("link", { name: "Back to top" })).toHaveAttribute("href", "#top");
});

test("every in-page anchor has a matching target id", async ({ page }) => {
  await page.goto("/");
  const hashes = await page
    .locator("a[href^='#']")
    .evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).hash));
  for (const hash of new Set(hashes)) {
    await expect(page.locator(hash), hash).toHaveCount(1);
  }
});
