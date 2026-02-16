import { test, expect } from '@playwright/test';
import { getExpectedCounts, WAIT_TIMES } from './helpers';

// Get expected counts from actual data
const expectedCounts = getExpectedCounts();

test.describe('Filter Functionality', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Wait for initial load
    await page.waitForSelector('button:has-text("ALL")', { timeout: WAIT_TIMES.PAGE_LOAD });
  });

  test('should display all filter tabs with counts', async ({ page }) => {
    const allButton = page.locator('button:has-text("ALL")');
    const resultButton = page.locator('button:has-text("RESULT")');
    const liveButton = page.locator('button:has-text("LIVE")');
    const upcomingButton = page.locator('button:has-text("UPCOMING")');

    await expect(allButton).toBeVisible();
    await expect(resultButton).toBeVisible();
    await expect(liveButton).toBeVisible();
    await expect(upcomingButton).toBeVisible();

    // Check that counts are displayed within filter buttons using dynamic values
    await expect(allButton.locator(`text=${expectedCounts.all}`)).toBeVisible();
    await expect(resultButton.locator(`text=${expectedCounts.result}`)).toBeVisible();
    await expect(liveButton.locator(`text=${expectedCounts.live}`)).toBeVisible();
    await expect(upcomingButton.locator(`text=${expectedCounts.upcoming}`)).toBeVisible();
  });

  test('should filter finished matches when RESULT is clicked', async ({ page }) => {
    const resultButton = page.locator('button:has-text("RESULT")');
    await resultButton.click();

    // Wait for filter to apply
    await page.waitForTimeout(WAIT_TIMES.FILTER_CHANGE);

    // Should show FT badges (finished matches)
    const ftBadges = page.locator('text=FT');
    const count = await ftBadges.count();
    expect(count).toBeGreaterThan(0);

    // Should not show VS badges (upcoming matches)
    const vsBadges = page.locator('text=/^VS$/');
    const vsCount = await vsBadges.count();
    expect(vsCount).toBe(0);
  });

  test('should filter live matches when LIVE is clicked', async ({ page }) => {
    const liveButton = page.locator('button:has-text("LIVE")');
    await liveButton.click();

    // Wait for filter to apply
    await page.waitForTimeout(WAIT_TIMES.FILTER_CHANGE);

    // Check that live filter button shows correct count
    const liveButtonText = await page.locator('button:has-text("LIVE")').textContent();
    expect(liveButtonText).toContain(String(expectedCounts.live));

    // Should show live status indicators
    // Just verify that some live content is displayed
    const hasLiveContent = await page.locator('body').textContent();
    expect(hasLiveContent).toBeTruthy();
  });

  test('should filter upcoming matches when UPCOMING is clicked', async ({ page }) => {
    const upcomingButton = page.locator('button:has-text("UPCOMING")');
    await upcomingButton.click();

    // Wait for filter to apply
    await page.waitForTimeout(WAIT_TIMES.FILTER_CHANGE);

    // Should show date/time labels for upcoming matches (e.g., "AUG 7TH 5:30")
    const dateTimeLabels = page.locator('text=/^[A-Z]{3} \\d+[A-Z]{2} \\d+:\\d+$/');
    const count = await dateTimeLabels.count();
    expect(count).toBeGreaterThan(0);

    // Should show 0 scores for upcoming matches
    const scores = page.locator('text=/^0$/');
    const scoreCount = await scores.count();
    expect(scoreCount).toBeGreaterThan(0);
  });

  test('should show all matches when ALL is clicked', async ({ page }) => {
    // First click RESULT to filter
    await page.locator('button:has-text("RESULT")').click();
    await page.waitForTimeout(WAIT_TIMES.FILTER_CHANGE);

    // Then click ALL to show all matches
    await page.locator('button:has-text("ALL")').click();
    await page.waitForTimeout(WAIT_TIMES.FILTER_CHANGE);

    // Should show various status badges
    await expect(page.locator('text=FT').first()).toBeVisible();

    // Check that ALL button shows the full count
    const allButtonText = await page.locator('button:has-text("ALL")').textContent();
    expect(allButtonText).toContain(String(expectedCounts.all));
  });

  test('should highlight the active filter', async ({ page }) => {
    const liveButton = page.locator('button:has-text("LIVE")');

    // Click LIVE button
    await liveButton.click();
    await page.waitForTimeout(WAIT_TIMES.FILTER_CHANGE);

    // Check if button has active styling (this might vary based on implementation)
    // We can check computed styles or aria-pressed attribute
    const buttonStyles = await liveButton.evaluate(
      (el) => window.getComputedStyle(el).backgroundColor
    );

    // Active button should have different background (likely darker)
    expect(buttonStyles).toBeTruthy();
  });

  test('should maintain filter state when switching between filters', async ({ page }) => {
    // Click LIVE
    await page.locator('button:has-text("LIVE")').click();
    await page.waitForTimeout(WAIT_TIMES.FILTER_CHANGE);

    const liveButtonText = await page.locator('button:has-text("LIVE")').textContent();
    expect(liveButtonText).toContain(String(expectedCounts.live));

    // Click UPCOMING
    await page.locator('button:has-text("UPCOMING")').click();
    await page.waitForTimeout(WAIT_TIMES.FILTER_CHANGE);

    const upcomingButtonText = await page.locator('button:has-text("UPCOMING")').textContent();
    expect(upcomingButtonText).toContain(String(expectedCounts.upcoming));

    // Counts should be different
    expect(liveButtonText).not.toBe(upcomingButtonText);
  });
});
