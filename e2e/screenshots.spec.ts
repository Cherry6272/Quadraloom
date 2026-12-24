import { test, expect } from '@playwright/test';

test('take screenshots', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await page.screenshot({ path: 'e2e/screenshots/home.png' });

  await page.goto('http://localhost:3000/about');
  await page.screenshot({ path: 'e2e/screenshots/about.png' });

  await page.goto('http://localhost:3000/blog');
  await page.screenshot({ path: 'e2e/screenshots/blog.png' });

  await page.goto('http://localhost:3000/contact');
  await page.screenshot({ path: 'e2e/screenshots/contact.png' });

  await page.goto('http://localhost:3000/products');
  await page.screenshot({ path: 'e2e/screenshots/products.png' });
});
