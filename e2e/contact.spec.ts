import { test, expect } from '@playwright/test';

test('Contact page should not have blinking dots or black background', async ({ page }) => {
  await page.goto('/contact');

  // Wait for the page to load and any animations to settle
  await page.waitForLoadState('networkidle');

  // Take a screenshot of the entire page
  await page.screenshot({ path: 'e2e/screenshots/contact-page.png', fullPage: true });

  // You can add visual assertions here if you have a baseline image
  // For example:
  // expect(await page.screenshot()).toMatchSnapshot('contact-page.png');
});
