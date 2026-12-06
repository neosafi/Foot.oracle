import { test, expect } from "@playwright/test";

test("home renders demo predictions and navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /the game has numbers/i })).toBeVisible();
  await expect(page.getByText("DEMO", { exact: true }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Explore Predictions" }).first()).toBeVisible();
});

test("mobile menu opens", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile-only menu test");
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
});
