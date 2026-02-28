import { test, expect } from '@playwright/test';

async function scrollFullPage(page: import('@playwright/test').Page) {
  await page.evaluate(async () => {
    await new Promise<void>((resolve) => {
      let totalHeight = 0;
      const distance = 300;
      const timer = setInterval(() => {
        window.scrollBy(0, distance);
        totalHeight += distance;
        if (totalHeight >= document.body.scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          setTimeout(resolve, 500);
        }
      }, 100);
    });
  });
}

const pages = [
  { name: 'homepage', path: '/' },
  { name: 'treks', path: '/treks' },
  { name: 'about', path: '/about' },
  { name: 'contact', path: '/contact' },
  { name: 'faq', path: '/faq' },
  { name: 'login', path: '/auth/login' },
  { name: 'register', path: '/auth/register' },
];

for (const page of pages) {
  test(`Visual audit: ${page.name}`, async ({ page: p }) => {
    await p.goto(page.path, { waitUntil: 'networkidle' });
    await p.waitForTimeout(2000);

    // Scroll through to trigger whileInView animations
    await scrollFullPage(p);
    await p.waitForTimeout(1500);

    await p.screenshot({ path: `screenshots/${page.name}.png`, fullPage: true });
    await expect(p.locator('body')).toBeVisible();
    const errorText = await p.locator('text=Application error').count();
    expect(errorText).toBe(0);
  });
}

test('Trek detail page', async ({ page }) => {
  await page.goto('/treks', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  const trekLink = page.locator('a[href^="/treks/"]').first();
  if (await trekLink.count() > 0) {
    await trekLink.click();
    await page.waitForTimeout(3000);
    await scrollFullPage(page);
    await page.waitForTimeout(1500);
    await page.screenshot({ path: 'screenshots/trek-detail.png', fullPage: true });
  }
});

test('Booking page', async ({ page }) => {
  await page.goto('/booking?trek=everest-base-camp', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  await scrollFullPage(page);
  await page.waitForTimeout(1000);
  await page.screenshot({ path: 'screenshots/booking.png', fullPage: true });
});
