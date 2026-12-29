import { test, expect } from "@playwright/test";

test("All primary routes render cleanly", async ({ page }) => {
  for (const route of ["/", "/about", "/services", "/work", "/industries", "/contact"]) {
    const response = await page.goto(route);
    expect(response?.status()).toBeLessThan(400);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});
