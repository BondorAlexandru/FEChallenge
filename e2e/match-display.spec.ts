import { test, expect } from '@playwright/test';

test.describe('Match Display', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should display match cards with correct information', async ({ page }) => {
    // Wait for matches to load
    await page.waitForSelector('text=Football National League', { timeout: 10000 });

    // Check first match card
    const firstCard = page.locator('text=FK Tyumen').first();
    await expect(firstCard).toBeVisible();
    
    // Check that scores are displayed
    const scores = page.locator('text=/^[0-9]$/');
    await expect(scores.first()).toBeVisible();
  });

  test('should display competition names', async ({ page }) => {
    await expect(page.locator('text=Football National League').first()).toBeVisible();
    await expect(page.locator('text=Veikkausliiga').first()).toBeVisible();
  });

  test('should display country information', async ({ page }) => {
    await expect(page.locator('text=Russia').first()).toBeVisible();
    await expect(page.locator('text=Finland').first()).toBeVisible();
  });

  test('should display status labels for matches', async ({ page }) => {
    // Check that status labels exist (LIVE, ENDED, or formatted date/time)
    const liveLabels = page.locator('text=/^LIVE$/');
    const endedLabels = page.locator('text=/^ENDED$/');
    const dateTimeLabels = page.locator('text=/^[A-Z]{3} \\d+[A-Z]{2} \\d+:\\d+$/');
    
    const liveCount = await liveLabels.count();
    const endedCount = await endedLabels.count();
    const dateTimeCount = await dateTimeLabels.count();
    
    // At least one type of status label should be present
    expect(liveCount + endedCount + dateTimeCount).toBeGreaterThan(0);
  });

  test('should display status badges', async ({ page }) => {
    // Check for FT status
    await expect(page.locator('text=FT').first()).toBeVisible();
  });
});
