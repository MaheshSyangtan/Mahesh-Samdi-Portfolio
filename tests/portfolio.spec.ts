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
  await expect(page.getByRole("link", { name: "lanamahesh128@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:lanamahesh128@gmail.com",
  );
  const hrefs = await page
    .locator("a[href^='http']")
    .evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href));
  expect(hrefs).toContain("https://github.com/MaheshSyangtan");
  expect(hrefs).toContain("https://www.linkedin.com/in/mahesh-syangtan-34989441a/");
  // The source site's project repo URLs returned 404 (checked 2026-12-08),
  // so they are deliberately not linked from this site yet.
  for (const project of ["threat-hunter", "vuln-assessment", "cloud-security-dash"]) {
    expect(
      hrefs.some((href) => href.includes(project)),
      project,
    ).toBe(false);
  }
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
