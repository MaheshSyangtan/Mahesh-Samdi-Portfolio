import { expect, test } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import { buildContactHref } from "../src/mailto.ts";

const viewports = [
  { width: 320, height: 640 },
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
    // Scrolling down autohides the fixed header; scroll back to the top to
    // reveal it again, as a mouse user would before clicking the next link.
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(400);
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

test("theme toggle flips light/dark and persists", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");

  // Fresh visit follows the OS (light here): nothing stored, toggle offers dark.
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).not.toHaveAttribute("data-theme", "light");
  expect(await page.evaluate(() => localStorage.getItem("color-scheme"))).toBeNull();
  const toggle = page.getByRole("button", { name: "Switch to dark theme" });
  await expect(toggle).toBeVisible();
  await expect(toggle).not.toHaveAttribute("aria-pressed");

  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(await page.evaluate(() => localStorage.getItem("color-scheme"))).toBe("dark");
  expect(
    await page.evaluate(
      () => document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content,
    ),
  ).toBe("dark");
  await expect(page.getByRole("button", { name: "Switch to light theme" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Switch to light theme" })).not.toHaveAttribute(
    "aria-pressed",
  );

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await page.evaluate(() => localStorage.getItem("color-scheme"))).toBe("light");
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

test.describe("external links", () => {
  // Third-party sites go down; retry before calling this a regression.
  test.describe.configure({ retries: 2 });

  test("external links respond", async ({ page }) => {
    test.slow();
    await page.goto("/");
    const hrefs = await page
      .locator("a[href^='http']")
      .evaluateAll((anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href));
    // LinkedIn serves a bot wall to automated requests, so it is excluded.
    // Google Share redirects to a Search page that hangs automated requests
    // until the test times out (curl and browsers get a 200), so it is too.
    const unique = [...new Set(hrefs)].filter(
      (href) => !href.includes("linkedin.com") && !href.includes("share.google"),
    );
    for (const href of unique) {
      const response = await page.request.get(href, { timeout: 20_000 });
      expect(response.status(), href).toBeLessThan(400);
    }
  });
});

test("reduced motion disables smooth scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const behavior = await page.evaluate(
    () => getComputedStyle(document.documentElement).scrollBehavior,
  );
  expect(behavior).toBe("auto");
});

// Surfaces are plain elements styled by the linked stylesheet (no
// runtime style injection); if the sheet fails to load, the card tint
// disappears and this fails. The locator matches the CSS-module class
// by substring because Vite hashes the full name.
test("card glass styles load from the linked stylesheet", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#glisse-styles")).toHaveCount(0);
  const background = await page
    .locator('[class*="aboutCard"]')
    .first()
    .evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(background).not.toBe("rgba(0, 0, 0, 0)");
});

test("forced colors restore card boundaries", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "forced-colors emulation is Chromium-only here");
  await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/");
  const outline = await page
    .locator('[class*="aboutCard"]')
    .first()
    .evaluate((el) => getComputedStyle(el).outlineStyle);
  expect(outline).toBe("solid");
});

test("message modal composes an email through the form", async ({ page }) => {
  await page.goto("/");
  // WebKit unloads the page for the deferred mailto jump; abort it so the
  // status assertions below can run. Chromium/Firefox do not navigate.
  await page.route("mailto:**", (route) => route.abort());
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

test("backdrop is static with no cursor effect", async ({ page }) => {
  await page.goto("/");
  const blob = page.locator("[data-liquid-backdrop] > span").first();
  await expect(blob).toBeAttached();
  const animation = await blob.evaluate((el) => getComputedStyle(el).animationName);
  expect(animation).toBe("none");
  // The cursor glint and its follow-the-pointer loop were removed.
  await page.mouse.move(300, 250, { steps: 12 });
  await page.waitForTimeout(300);
  expect(
    await page.evaluate(() => document.documentElement.style.getPropertyValue("--cursor-x")),
  ).toBe("");
});

test("no loading overlay blocks the prerendered content", async ({ page }) => {
  const html = await (await page.request.get("/")).text();
  expect(html).not.toContain('id="loader"');
  await page.goto("/");
  await expect(page.locator("#loader")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Mahesh Syangtan" })).toBeVisible();
});

test("SEO head data and crawler files point at the production domain", async ({ page }) => {
  const html = await (await page.request.get("/")).text();
  expect(html).toContain('<link rel="canonical" href="https://maheshsyangtan.com.np/" />');
  expect(html).toContain('<meta name="text-scale" content="scale" />');
  expect(html).toContain("https://www.googletagmanager.com/gtm.js?id=GTM-P53RQSN2");
  expect(html).toContain('<meta property="og:type" content="profile" />');
  expect(html).toContain('<meta property="profile:first_name" content="Mahesh" />');
  expect(html).toContain('<meta property="profile:last_name" content="Syangtan" />');
  expect(html).toContain('<meta property="og:locale" content="en_NP" />');
  expect(html).toContain('<meta property="og:image:width" content="1200" />');
  expect(html).toContain('<meta property="og:image:height" content="630" />');
  expect(html).toContain('<meta property="og:image:type" content="image/jpeg" />');
  expect(html).not.toContain("pages.dev");
  const ldJson = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
  expect(ldJson).toBeTruthy();
  const graph = JSON.parse(ldJson ?? "{}")["@graph"] as { "@type": string }[];
  const person = graph.find((node) => node["@type"] === "Person") as
    | {
        name?: string;
        givenName?: string;
        familyName?: string;
        jobTitle?: string;
        url?: string;
        sameAs?: string[];
        knowsLanguage?: string;
        affiliation?: { name?: string; url?: string };
      }
    | undefined;
  expect(person).toMatchObject({ name: "Mahesh Syangtan", url: "https://maheshsyangtan.com.np/" });
  expect(person).toMatchObject({
    givenName: "Mahesh",
    familyName: "Syangtan",
    jobTitle: "Cybersecurity Student",
  });
  expect(html).toContain("Cybersecurity Student in Kathmandu, Nepal");
  expect(person?.sameAs).toContain("https://github.com/MaheshSyangtan");
  expect(person?.knowsLanguage).toBe("en");
  expect(person?.affiliation?.url).toContain("licnepal.edu.np");

  const sitemap = await (await page.request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("<loc>https://maheshsyangtan.com.np/</loc>");
  const robots = await (await page.request.get("/robots.txt")).text();
  expect(robots).toContain("Sitemap: https://maheshsyangtan.com.np/sitemap.xml");
  expect(robots).toContain("GPTBot");
  expect(robots).toContain("Claude-SearchBot");
  expect(robots).toContain("Claude-User");
  expect(robots).toContain("Applebot");
  const llms = await (await page.request.get("/llms.txt")).text();
  expect(llms).toContain("# Mahesh Syangtan");
  expect(llms).toContain("https://github.com/MaheshSyangtan");
  expect(llms).toContain("https://licnepal.edu.np/");
  expect(llms).toContain("https://arabicacoffee.com.np/");
  expect(llms).toContain("Durbarmarg, Kathmandu");
});

test("hero font is preloaded from the built HTML", async ({ page }) => {
  const html = await (await page.request.get("/")).text();
  const href = html.match(
    /<link rel="preload" as="font" type="font\/woff2" crossorigin href="([^"]+\.woff2)"/,
  )?.[1];
  expect(href).toContain("caveat-600-quotes");
  expect((await page.request.get(href!)).status()).toBe(200);
});

test("custom 404 page links back home", async ({ page }) => {
  const response = await page.request.get("/404.html");
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body).toContain("Page not found");
  expect(body).toContain('<meta name="text-scale" content="scale" />');
  await page.goto("/404.html");
  await page.getByRole("link", { name: /home/i }).click();
  await expect(page.getByRole("heading", { name: "Mahesh Syangtan" })).toBeVisible();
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
  const tabBar = page.getByRole("navigation", { name: "Sections" });
  const contactTab = tabBar.getByRole("link", { name: "Contact" });
  expect(await contactTab.evaluate((el) => getComputedStyle(el).touchAction)).toBe("manipulation");
  await contactTab.click();
  await expect(page.locator("#contact-heading")).toBeInViewport();
  await expect(contactTab).toHaveAttribute("aria-current", "page");
});

test("footer has navigation, connect links, and copyright", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await expect(footer.getByRole("heading", { name: "Navigate", level: 3 })).toBeVisible();
  await expect(footer.getByRole("heading", { name: "Connect", level: 3 })).toBeVisible();
  await expect(footer.getByRole("link", { name: "Home" })).toHaveAttribute("href", "#top");
  await expect(footer.getByText(/All rights reserved/)).toBeVisible();
  await expect(footer.getByText(/Designed and built by/)).toBeVisible();
  await expect(footer.getByRole("link", { name: /Bisu Ghalan/ })).toHaveAttribute(
    "href",
    "https://bisu.com.np/",
  );
  await expect(footer.getByRole("link", { name: "Back to top" })).toHaveAttribute("href", "#top");
});

test("phone bottom sheet fills the width and errors render inline", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  await page.getByRole("button", { name: "Send a message" }).click();
  const dialog = page.getByRole("dialog", { name: "Send a message" });
  await expect(dialog).toBeVisible();
  // Wait out the 0.3s open animation (scale 0.98) before measuring.
  await page.waitForTimeout(350);
  const box = await dialog.boundingBox();
  expect(box?.x ?? -1).toBeLessThan(1);
  // Allow a classic scrollbar gutter (Chromium reserves ~15px); the old UA
  // max-width left a 38px strip.
  expect(box?.width ?? 0).toBeGreaterThan(360 - 20);

  const name = dialog.getByLabel("Name", { exact: true });
  await expect(name).toHaveAttribute("id", "contact-name");
  await expect(name).toHaveAttribute("aria-invalid", "false");
  await dialog.getByRole("button", { name: "Compose email" }).click();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(name).toHaveAttribute("aria-describedby", "name-error");
  await expect(dialog.locator("#name-error")).toHaveText("Name is required.");
  await expect(dialog.locator("#email-error")).toHaveText("Email is required.");
  await expect(dialog.locator("#subject-error")).toHaveText("Subject is required.");
  await expect(dialog.locator("#message-error")).toHaveText("Message is required.");
  await expect(dialog.locator("#message-status")).toHaveText("");
});

test("external links ask before leaving", async ({ page }) => {
  await page.goto("/");
  const dialog = page.getByRole("dialog", { name: "Leave this site?" });
  const bisu = page.locator('footer a[href="https://bisu.com.np/"]').first();

  await bisu.click();
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("bisu.com.np");
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(dialog).toBeHidden();

  await bisu.click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  // Proceed replays the original link (target=_blank preserved).
  await page.evaluate(() => {
    const a = document.createElement("a");
    a.id = "external-test";
    a.href = "https://example.com/";
    a.target = "_blank";
    a.textContent = "External test";
    // Clear of the fixed header and tab bar so the click is not intercepted.
    a.style.cssText = "position: fixed; top: 50%; left: 50%; z-index: 1000;";
    document.body.append(a);
  });
  await page
    .context()
    .route("https://example.com/**", (route) =>
      route.fulfill({ status: 200, contentType: "text/html", body: "<title>ok</title>" }),
    );
  await page.locator("#external-test").click();
  await expect(dialog).toBeVisible();
  const popupPromise = page.waitForEvent("popup");
  await dialog.getByRole("button", { name: "Proceed" }).click();
  const popup = await popupPromise;
  await expect(popup).toHaveURL(/example\.com/);
  await popup.close();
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
