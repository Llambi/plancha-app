import { test, expect } from '@playwright/test';
import { BASE } from '../../src/data/site';

// E2E for the home grouped by academic period (issue #85): the current
// semester first and always visible, past semesters in collapsible sections.

const current = '[data-periodo="2026-2"]';
const past = '[data-periodo="2026-1"]';

test('the current semester section comes first, then the past one', async ({ page }) => {
  await page.goto(`${BASE}/`);

  const ids = await page
    .locator('[data-periodo]')
    .evaluateAll((els) => els.map((el) => (el as HTMLElement).dataset.periodo));
  expect(ids).toEqual(['2026-2', '2026-1']);
  await expect(page.locator(current).locator('h2')).toHaveText('2º semestre 2026');
  await expect(page.locator(past).locator('h2')).toHaveText('1er semestre 2026');
});

test('the current semester shows the new subjects', async ({ page }) => {
  await page.goto(`${BASE}/`);

  for (const code of ['aamd', 'ig', 'iaic', 'smpc', 'te']) {
    await expect(page.locator(`${current} a.doc-card[href$="/esquemas/${code}"]`)).toBeVisible();
  }
});

test('the past semester is collapsed by default and holds the old subjects', async ({ page }) => {
  await page.goto(`${BASE}/`);

  const section = page.locator(past);
  await expect(section).not.toHaveAttribute('open');
  await expect(section.locator('a.doc-card[href$="/practica/si"]')).toBeHidden();

  await section.locator('summary').click();
  await expect(section.locator('a.doc-card[href$="/practica/si"]')).toBeVisible();
});

test('the past section remembers being opened or closed across reloads', async ({ page }) => {
  await page.goto(`${BASE}/`);
  await page.locator(`${past} summary`).click();
  await expect(page.locator(past)).toHaveAttribute('open');
  await page.waitForFunction(() => localStorage.getItem('plancha:home:open:2026-1') === '1');

  await page.reload();
  await expect(page.locator(past)).toHaveAttribute('open');

  await page.locator(`${past} summary`).click();
  await page.waitForFunction(() => localStorage.getItem('plancha:home:open:2026-1') === '0');
  await page.reload();
  await expect(page.locator(past)).not.toHaveAttribute('open');
});

test('a filter with matches only in the past hides the current section and opens the past one', async ({
  page,
}) => {
  await page.goto(`${BASE}/?tipo=guia`);

  await expect(page.locator(current)).toBeHidden();
  await expect(page.locator(past)).toHaveAttribute('open');
  await expect(page.locator(`${past} .doc-card:not([hidden])`)).toHaveCount(1);

  // Auto-opening for a filter is not remembered as the user's choice.
  await page.goto(`${BASE}/`);
  await expect(page.locator(past)).not.toHaveAttribute('open');
});

test('on a 375px viewport the home has no horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(`${BASE}/`);
  await page.locator(`${past} summary`).click();

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
