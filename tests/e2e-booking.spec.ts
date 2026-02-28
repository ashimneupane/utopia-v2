import { test, expect } from '@playwright/test';

test.describe('E2E Booking Flow', () => {
  test('Guest can browse treks and start booking', async ({ page }) => {
    // 1. Visit homepage
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('text=Where the Earth')).toBeVisible();

    // 2. Navigate to treks
    await page.click('a[href="/treks"]');
    await page.waitForTimeout(3000);

    // 3. Check treks are loaded
    const trekCards = page.locator('a[href^="/treks/"]');
    await expect(trekCards.first()).toBeVisible({ timeout: 10000 });

    // 4. Click on first trek
    await trekCards.first().click();
    await page.waitForTimeout(3000);

    // 5. Check trek detail loaded
    await expect(page.locator('text=Book This Trek')).toBeVisible({ timeout: 10000 });

    // 6. Click Book This Trek
    await page.click('text=Book This Trek');
    await page.waitForTimeout(3000);

    // 7. Check booking page loaded (should show departure dates for guest)
    const url = page.url();
    expect(url).toContain('/booking');

    await page.screenshot({ path: 'screenshots/e2e-booking-step1.png', fullPage: true });
  });

  test('Auth flow works', async ({ page }) => {
    // 1. Go to register
    await page.goto('/auth/register', { waitUntil: 'networkidle' });
    await page.waitForTimeout(2000);
    await expect(page.locator('text=Create account')).toBeVisible({ timeout: 10000 });

    // 2. Fill registration form
    await page.fill('input[type="text"]', 'Test Trekker');
    await page.fill('input[type="email"]', `test${Date.now()}@example.com`);

    const passwordInputs = page.locator('input[type="password"]');
    await passwordInputs.first().fill('testpassword123');
    await passwordInputs.nth(1).fill('testpassword123');

    await page.screenshot({ path: 'screenshots/e2e-register-filled.png' });
  });

  test('API endpoints work correctly', async ({ request }) => {
    // Test treks API
    const treksRes = await request.get('/api/treks');
    expect(treksRes.ok()).toBeTruthy();
    const treksData = await treksRes.json();
    expect(treksData.treks.length).toBeGreaterThan(0);
    expect(treksData.pagination.total).toBe(10);

    // Test featured treks
    const featuredRes = await request.get('/api/treks?featured=true');
    expect(featuredRes.ok()).toBeTruthy();
    const featuredData = await featuredRes.json();
    expect(featuredData.treks.length).toBe(4);

    // Test trek detail
    const detailRes = await request.get('/api/treks/everest-base-camp');
    expect(detailRes.ok()).toBeTruthy();
    const detailData = await detailRes.json();
    expect(detailData.name).toBe('Everest Base Camp Trek');
    expect(detailData.itinerary.length).toBeGreaterThan(0);
    expect(detailData.departureDates.length).toBeGreaterThan(0);

    // Test register
    const email = `playwright${Date.now()}@test.com`;
    const registerRes = await request.post('/api/auth/register', {
      data: { name: 'Playwright User', email, password: 'testpass123' }
    });
    expect(registerRes.ok()).toBeTruthy();
  });
});
