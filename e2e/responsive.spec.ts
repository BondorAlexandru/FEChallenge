import { test, expect } from '@playwright/test';

test.describe('Responsive Design', () => {
  test('should display correctly on desktop', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');

    await expect(page.locator('h1')).toBeVisible();
    
    // Check that matches are displayed in grid
    const cards = page.locator('[class*="Card"]');
    await expect(cards.first()).toBeVisible();
  });

  test('should display correctly on tablet', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');

    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('button:has-text("ALL")')).toBeVisible();
    
    const cards = page.locator('[class*="Card"]');
    await expect(cards.first()).toBeVisible();
  });

  test('should display correctly on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    // Title should be visible
    await expect(page.locator('h1')).toBeVisible();
    
    // Filter buttons should be visible
    await expect(page.locator('button:has-text("ALL")')).toBeVisible();
    
    // Match cards should be in single column
    const cards = page.locator('[class*="Card"]');
    await expect(cards.first()).toBeVisible();
    
    // Check that filter tabs might scroll horizontally on mobile
    const filterContainer = page.locator('button:has-text("ALL")').locator('..');
    await expect(filterContainer).toBeVisible();
  });

  test('should have scrollable filter tabs on small mobile', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto('/');

    // All filter buttons should exist even if they scroll
    await expect(page.locator('button:has-text("ALL")')).toBeVisible();
    await expect(page.locator('button:has-text("RESULT")')).toBeVisible();
    await expect(page.locator('button:has-text("LIVE")')).toBeVisible();
    await expect(page.locator('button:has-text("UPCOMING")')).toBeVisible();
  });

  test('should maintain functionality across different screen sizes', async ({ page }) => {
    // Start with desktop
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto('/');
    
    // Click a filter
    await page.locator('button:has-text("LIVE")').click();
    await page.waitForTimeout(300);
    
    const desktopButtonText = await page.locator('button:has-text("LIVE")').textContent();

    // Resize to mobile
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(300);
    
    // Should still show same filter active and count
    const mobileButtonText = await page.locator('button:has-text("LIVE")').textContent();
    
    expect(mobileButtonText).toBe(desktopButtonText);
    expect(mobileButtonText).toContain('18');
  });
});
