import { test, expect } from '@playwright/test';
import { expectAccessible, expectNoSidewaysScroll } from './support';

test('hero is a still image: no intro video, skip button or floating objects', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('.heroart img')).toHaveCount(1);
  await expect(page.locator('.splash, .heroart video')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Skip', exact: true })).toHaveCount(0);
});
test('illustrated directory, category, workspace and error page', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const theme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: theme });
    await page.setViewportSize(
      theme === 'dark' ? { width: 390, height: 844 } : { width: 1366, height: 900 },
    );
    await page.goto('/');
    await expect(page.locator('.workband')).toHaveCount(12);
    await expect(page.locator('.workband').first().locator('li')).toHaveCount(6);
    await expectNoSidewaysScroll(page, 'home');
    await expectAccessible(page, 'home');
    await page.goto('/pdf/');
    await expect(page.locator('.catstage img')).toBeVisible();
    await page.goto('/pdf/pdf-viewer/');
    await expect(page.locator('header img[src*="pdf-viewer.webp"]')).toBeVisible();
    await page.goto('/unknown-upgrade-page/');
    await expect(page.locator('img[src*="scene-404"]')).toBeVisible();
  }
});
