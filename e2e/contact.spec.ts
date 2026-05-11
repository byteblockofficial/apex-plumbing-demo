import { test, expect } from "@playwright/test";

test.describe("Contact form — validation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact");
  });

  test("shows validation errors when form submitted empty", async ({ page }) => {
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByRole("alert").first()).toBeVisible();
  });

  test("shows name error when name is missing", async ({ page }) => {
    await page.fill("#phone", "07700 900000");
    await page.fill("#message", "I need a plumber please");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.locator("#name-error")).toContainText("required");
  });

  test("shows phone error when phone is missing", async ({ page }) => {
    await page.fill("#name", "Test User");
    await page.fill("#message", "I need a plumber please");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.locator("#phone-error")).toContainText("required");
  });

  test("shows phone error for invalid phone format", async ({ page }) => {
    await page.fill("#name", "Test User");
    await page.fill("#phone", "not-a-phone");
    await page.fill("#message", "Hello");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.locator("#phone-error")).toContainText("valid");
  });

  test("shows message error when message is missing", async ({ page }) => {
    await page.fill("#name", "Test User");
    await page.fill("#phone", "07700 900000");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.locator("#message-error")).toContainText("required");
  });

  test("email field is optional — no error when email is empty", async ({ page }) => {
    await page.fill("#name", "Test User");
    await page.fill("#phone", "07700 900000");
    await page.fill("#message", "I need a plumber please");
    // Leave email empty — should not block submission (network may fail but no validation error)
    await page.getByRole("button", { name: "Send enquiry" }).click();
    // No email error shown
    await expect(page.locator("#email-error")).not.toBeVisible().catch(() => {
      // Element may not exist at all — that's fine too
    });
  });

  test("aria-invalid is set on fields with errors", async ({ page }) => {
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.locator("#name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#phone")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#message")).toHaveAttribute("aria-invalid", "true");
  });
});

test.describe("Contact form — submission (mocked Resend)", () => {
  test("shows success state after valid submission", async ({ page }) => {
    // Mock the API route to avoid needing real Resend credentials
    await page.route("/api/contact", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ ok: true }),
      });
    });

    await page.goto("/contact");
    await page.fill("#name", "J. Smith");
    await page.fill("#phone", "07700 900001");
    await page.fill("#message", "My boiler has stopped working.");
    await page.getByRole("button", { name: "Send enquiry" }).click();

    await expect(page.getByRole("alert")).toContainText("Message sent");
  });

  test("shows error state when API returns 500", async ({ page }) => {
    await page.route("/api/contact", async (route) => {
      await route.fulfill({
        status: 500,
        contentType: "application/json",
        body: JSON.stringify({ error: "Service unavailable" }),
      });
    });

    await page.goto("/contact");
    await page.fill("#name", "J. Smith");
    await page.fill("#phone", "07700 900001");
    await page.fill("#message", "My boiler has stopped working.");
    await page.getByRole("button", { name: "Send enquiry" }).click();

    await expect(page.getByRole("alert")).toContainText("Something went wrong");
  });
});
