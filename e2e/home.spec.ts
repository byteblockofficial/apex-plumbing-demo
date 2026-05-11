import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders hero with h1 heading", async ({ page }) => {
    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toBeVisible();
    await expect(h1).toContainText("Manchester");
  });

  test("emergency badge is visible above the fold", async ({ page }) => {
    await expect(page.getByText("24-hour emergency service available")).toBeVisible();
  });

  test("hero has two CTAs — call and get a quote", async ({ page }) => {
    await expect(page.getByRole("link", { name: /call 0161/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /get a free quote/i })).toBeVisible();
  });

  test("trust bar shows review count and rating", async ({ page }) => {
    await expect(page.getByText("4.7★")).toBeVisible();
    await expect(page.getByText("23")).toBeVisible();
  });

  test("services section has at least 5 service cards", async ({ page }) => {
    const cards = page.locator("#services li");
    await expect(cards).toHaveCount(5);
  });

  test("testimonials section has 3 quotes", async ({ page }) => {
    const quotes = page.locator("blockquote");
    await expect(quotes).toHaveCount(3);
  });

  test("footer CTA is present", async ({ page }) => {
    await expect(page.getByText("Need a plumber now?")).toBeVisible();
  });

  test("has no critical axe accessibility violations", async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    const critical = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );
    expect(
      critical,
      `Axe found ${critical.length} critical/serious violations:\n${critical
        .map((v) => `- ${v.id}: ${v.description}`)
        .join("\n")}`
    ).toHaveLength(0);
  });

  test("skip link is focusable and present", async ({ page }) => {
    const skip = page.getByRole("link", { name: "Skip to main content" });
    await skip.focus();
    await expect(skip).toBeFocused();
  });
});
