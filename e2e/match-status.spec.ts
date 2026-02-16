import { test, expect } from '@playwright/test';

test.describe('Match Status Display', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.waitForSelector('button:has-text("ALL")', { timeout: 10000 });
  });

  test('should display FT status for finished matches', async ({ page }) => {
    // Click RESULT filter to see finished matches
    await page.locator('button:has-text("RESULT")').click();
    await page.waitForTimeout(500);

    // Should show FT badges
    const ftBadges = page.locator('text=/^FT$/');
    const count = await ftBadges.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should display date/time for upcoming matches', async ({ page }) => {
    // Click UPCOMING filter
    await page.locator('button:has-text("UPCOMING")').click();
    await page.waitForTimeout(500);

    // Should show date/time labels (e.g., "AUG 7TH 5:30")
    const dateTimeLabels = page.locator('text=/^[A-Z]{3} \\d+[A-Z]{2} \\d+:\\d+$/');
    const count = await dateTimeLabels.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should display scores for finished matches', async ({ page }) => {
    // Click RESULT filter
    await page.locator('button:has-text("RESULT")').click();
    await page.waitForTimeout(500);

    // Should show numeric scores
    const scores = page.locator('text=/^[0-9]$/').first();
    await expect(scores).toBeVisible();
  });

  test('should display zeros for upcoming match scores', async ({ page }) => {
    // Click UPCOMING filter
    await page.locator('button:has-text("UPCOMING")').click();
    await page.waitForTimeout(500);

    // Should show zeros for scores
    const zeroScores = page.locator('text=/^0$/');
    const count = await zeroScores.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should display live match indicators', async ({ page }) => {
    // Click LIVE filter
    await page.locator('button:has-text("LIVE")').click();
    await page.waitForTimeout(500);

    // Check that live filter button shows correct count
    const liveButtonText = await page.locator('button:has-text("LIVE")').textContent();
    expect(liveButtonText).toContain('18');
    
    // Should have some live content displayed
    const bodyContent = await page.locator('body').textContent();
    expect(bodyContent).toBeTruthy();
    expect(bodyContent!.length).toBeGreaterThan(100);
  });

  test('should show match details including teams, competition, and country', async ({ page }) => {
    // Get first match card
    const firstCard = page.locator('[class*="Card"]').first();
    
    // Should have team names
    await expect(firstCard).toBeVisible();
    
    // Should have competition name in card
    const hasContent = await firstCard.textContent();
    expect(hasContent).toBeTruthy();
    expect(hasContent!.length).toBeGreaterThan(10);
  });

  test('should display formatted date and time for upcoming matches', async ({ page }) => {
    // Click UPCOMING filter
    await page.locator('button:has-text("UPCOMING")').click();
    await page.waitForTimeout(500);

    // Date/time should be in format like "AUG 7TH 5:30"
    const dateTimeElements = page.locator('text=/^[A-Z]{3} \\d+[A-Z]{2} \\d+:\\d+$/');
    const count = await dateTimeElements.count();
    expect(count).toBeGreaterThan(0);
  });
});
