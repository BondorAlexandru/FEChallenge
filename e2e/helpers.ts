import { Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Common test helpers for E2E tests
 */

/** Test wait times */
export const WAIT_TIMES = {
  PAGE_LOAD: 10000,
  FILTER_CHANGE: 500,
  NETWORK_IDLE: 500,
} as const;

/**
 * Loads and calculates expected match counts from sports.json
 * @returns Object with expected counts for each filter
 */
export const getExpectedCounts = (): {
  all: number;
  result: number;
  live: number;
  upcoming: number;
} => {
  const sportsDataPath = path.join(process.cwd(), 'data', 'sports.json');
  const sportsData = JSON.parse(fs.readFileSync(sportsDataPath, 'utf-8'));

  return {
    all: sportsData.length,
    result: sportsData.filter((m: any) =>
      m.status.type === 'finished' || m.status.type === 'canceled'
    ).length,
    live: sportsData.filter((m: any) => m.status.type === 'inprogress').length,
    upcoming: sportsData.filter((m: any) => m.status.type === 'notstarted').length,
  };
};

/**
 * Waits for the page to load and all matches to be rendered
 * @param page - Playwright page object
 */
export const waitForMatchesLoad = async (page: Page): Promise<void> => {
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(WAIT_TIMES.NETWORK_IDLE);
};

/**
 * Clicks a filter button and waits for the filter to apply
 * @param page - Playwright page object
 * @param filterName - Name of the filter (ALL, RESULT, LIVE, UPCOMING)
 */
export const clickFilter = async (page: Page, filterName: string): Promise<void> => {
  const button = page.locator(`button:has-text("${filterName}")`);
  await button.click();
  await page.waitForTimeout(WAIT_TIMES.FILTER_CHANGE);
};

/**
 * Gets the count of visible match cards
 * @param page - Playwright page object
 * @returns Number of visible match cards
 */
export const getMatchCardCount = async (page: Page): Promise<number> => {
  const cards = page.locator('article'); // Match cards use article tag
  return await cards.count();
};

/**
 * Gets the count displayed in a filter button
 * @param page - Playwright page object
 * @param filterName - Name of the filter
 * @returns The count displayed in the button
 */
export const getFilterButtonCount = async (
  page: Page,
  filterName: string
): Promise<number> => {
  const button = page.locator(`button:has-text("${filterName}")`);
  const text = await button.textContent();
  const match = text?.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
};
