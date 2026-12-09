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

test("demo match card opens a match detail page", async ({ page }) => {
  await page.goto("/predictions");
  await page.getByRole("link", { name: /View match analysis for Real Madrid versus Barcelona/i }).click();
  await expect(page).toHaveURL(/\/matches\/demo-rma-bar$/);
  await expect(page.getByRole("heading", { name: /Real Madrid.*Barcelona/i })).toBeVisible();
});

test("homepage has no horizontal overflow at target widths", async ({ page }) => {
  for (const width of [360, 375, 390, 430, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(1);
  }
});

test("unknown match returns not found", async ({ page }) => {
  await page.goto("/matches/not-a-real-fixture");
  await expect(page.getByRole("heading", { name: "Match not found" })).toBeVisible();
});

test("results route is linked from navigation and explains the live feed", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Results" })).toBeVisible();
  } else {
    await expect(page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Results" })).toBeVisible();
  }

  await page.goto("/results");
  await expect(page.getByRole("heading", { name: "Results", exact: true })).toBeVisible();
  await expect(page.getByText("Africa/Casablanca", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Refresh" })).toBeVisible();
  if (!process.env.API_FOOTBALL_KEY) {
    await expect(page.getByText("Setup required", { exact: true })).toBeVisible();
  }
});

test("invalid results fixture ID returns the designed not-found state", async ({ page }) => {
  await page.goto("/results/not-a-fixture");
  await expect(page.getByRole("heading", { name: "No matching fixture" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to results" })).toBeVisible();
});

test("results dashboard does not overflow at mobile or desktop widths", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/results");

  for (const width of [375, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow, `horizontal overflow on results at ${width}px`).toBeLessThanOrEqual(1);
  }
});

test("date changes fetch data while status and search filters stay client-side", async ({ page }) => {
  const resultRequests: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/api/results") resultRequests.push(request.url());
  });

  await page.goto("/results");
  resultRequests.length = 0;
  await page.getByRole("button", { name: /^Live/ }).click();
  await page.getByRole("textbox", { name: "Search teams or competitions" }).fill("Madrid");

  expect(resultRequests).toHaveLength(0);
  await page.getByRole("button", { name: "Clear all results filters" }).first().click();
  await expect(page.getByRole("textbox", { name: "Search teams or competitions" })).toHaveValue("");
  await page.getByRole("button", { name: /^Tomorrow/ }).click();
  await expect.poll(() => resultRequests.length).toBeGreaterThan(0);
});
