import { expect, test } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const viewports = [
  { width: 375, height: 667 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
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

  // No System segment: fresh visits follow the OS scheme, nothing stored,
  // and neither icon is selected.
  await expect(page.getByRole("radio", { name: "System" })).toHaveCount(0);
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

  // Clicking the active icon again returns to the system theme.
  await page.getByRole("radio", { name: "Light" }).click();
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

test("project search filters by name and stack", async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto("/");
  const search = page.getByRole("searchbox", { name: "Search projects" });
  await search.fill("nepal");
  await expect(page.getByRole("heading", { name: "Discover Nepal" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "OpsPilot AI" })).toHaveCount(0);
  await search.fill("zzzz-no-match");
  await expect(page.getByText(/No projects match/)).toBeVisible();
  await search.fill("");
  await expect(page.getByRole("heading", { name: "OpsPilot AI" })).toBeVisible();
  expect(errors).toEqual([]);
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
  await expect(dialog.getByRole("status")).toContainText("Your email app should open");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("contact menu copy action reports through a dialog", async ({ page }) => {
  try {
    await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  } catch {
    // Clipboard permissions are Chromium-only in Playwright; the dialog
    // still reports success or failure either way.
  }
  await page.goto("/");
  await page.getByRole("button", { name: "More contact actions" }).click();
  await page.getByRole("menuitem", { name: "Copy email address" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText(/copied|Copy failed/);
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toBeHidden();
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
  await footer.getByRole("button", { name: "Back to top" }).scrollIntoViewIfNeeded();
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
