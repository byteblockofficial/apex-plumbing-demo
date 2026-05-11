import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Navigation", () => {
  test("desktop nav has all four links", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Main navigation" });
    await expect(nav.getByRole("link", { name: "Home" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Services" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "About" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "Contact" })).toBeVisible();
  });

  test("desktop nav has phone CTA", async ({ page }) => {
    await page.goto("/");
    const phoneLink = page.locator("header a[href='tel:01610000000']");
    await expect(phoneLink.first()).toBeVisible();
  });

  test("Services nav link goes to /services", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Services" }).click();
    await expect(page).toHaveURL(/\/services/);
  });

  test("About nav link goes to /about", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL(/\/about/);
  });

  test("Contact nav link goes to /contact", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/\/contact/);
  });
});

test.describe("Mobile navigation", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("hamburger menu is visible on mobile", async ({ page }) => {
    await page.goto("/");
    const burger = page.getByRole("button", { name: "Open navigation menu" });
    await expect(burger).toBeVisible();
  });

  test("hamburger opens the mobile menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
    await expect(mobileNav).toBeVisible();
    await expect(mobileNav.getByRole("link", { name: "Services" })).toBeVisible();
  });

  test("close button hides mobile menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.getByRole("button", { name: "Close navigation menu" }).click();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" })).not.toBeVisible();
  });
});

test.describe("Page accessibility — all routes", () => {
  const routes = ["/", "/about", "/services", "/contact"];

  for (const route of routes) {
    test(`${route} has no critical axe violations`, async ({ page }) => {
      await page.goto(route);
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      const critical = results.violations.filter(
        (v) => v.impact === "critical" || v.impact === "serious"
      );
      expect(
        critical,
        `[${route}] Axe found ${critical.length} critical/serious violations:\n${critical
          .map((v) => `- ${v.id}: ${v.description}`)
          .join("\n")}`
      ).toHaveLength(0);
    });
  }
});

test.describe("Individual pages", () => {
  test("about page has h1 and accreditations section", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("About");
    await expect(page.getByText("Gas Safe Registered")).toBeVisible();
  });

  test("services page lists all 5 services", async ({ page }) => {
    await page.goto("/services");
    await expect(page.getByRole("heading", { level: 2, name: /general plumbing/i })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: /boiler/i })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: /emergency/i })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: /bathroom/i })).toBeVisible();
    await expect(page.getByRole("heading", { level: 2, name: /leak/i })).toBeVisible();
  });

  test("services page emergency section has call CTA", async ({ page }) => {
    await page.goto("/services");
    const emergencyCTA = page.getByRole("link", { name: /call 0161 000 0000 — 24hrs/i });
    await expect(emergencyCTA).toBeVisible();
  });

  test("contact page has the enquiry form", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByRole("form", { name: "Contact enquiry form" })).toBeVisible();
  });

  test("contact page shows emergency phone prominently", async ({ page }) => {
    await page.goto("/contact");
    await expect(page.getByText("Emergency? Call us directly")).toBeVisible();
  });
});
