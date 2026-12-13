import { test, expect } from '@playwright/test';
import { BASE } from '../../src/data/site';
import { openPeriodo } from './helpers';

// E2E for distinguishing paginated guides from esquemas on the home page
// (issue #30). SOA is the only subject with a `guia/` (paginated guide).

test('the guide card shows the "Guía" badge, not "Esquemas"', async ({ page }) => {
  await page.goto(`${BASE}/`);

  const guideCard = page.locator('.doc-card', { hasText: 'Guía de estudio' });
  await expect(guideCard.locator('.doc-type')).toHaveText('Guía');
});

test('the "Esquemas" filter no longer includes the guide card', async ({ page }) => {
  await page.goto(`${BASE}/`);

  await page.locator('.filter-btn', { hasText: 'Esquemas' }).click();
  await expect(page.locator('.doc-card', { hasText: 'Guía de estudio' })).toBeHidden();
});

test('a "Guías" filter isolates the guide card(s)', async ({ page }) => {
  await page.goto(`${BASE}/`);

  const guiaFilter = page.locator('.filter-btn', { hasText: 'Guías' });
  await expect(guiaFilter).toBeVisible();
  await guiaFilter.click();

  const visibleCards = page.locator('.doc-card:not([hidden])');
  await expect(visibleCards).toHaveCount(1);
  await expect(visibleCards.first()).toContainText('Guía de estudio');
});

test('the "Práctica" filter keeps showing the same cards as before', async ({ page }) => {
  await page.goto(`${BASE}/`);

  const totalPractica = await page.locator('.doc-card[data-tipo="practica"]').count();
  await page.locator('.filter-btn', { hasText: 'Práctica' }).click();
  await expect(page.locator('.doc-card:not([hidden])')).toHaveCount(totalPractica);
});

// Issue #46: the whole card is already a link, so the trailing "Abrir →"
// hint adds nothing and only makes the accessible name longer/noisier.
test('a card\'s accessible name excludes the decorative "Abrir →" hint', async ({ page }) => {
  await page.goto(`${BASE}/`);
  await openPeriodo(page, '2026-1');

  const card = page.locator('.doc-card', { hasText: 'Guía de estudio' });
  await expect(card).not.toHaveAccessibleName(/Abrir/);
  await expect(card).toHaveAccessibleName(/Guía de estudio/);
});

// Issue #47: the type filter had no URL representation, unlike the search
// box (`?q=`), so it couldn't be shared/bookmarked and reset on reload.

test('selecting a filter updates the URL with ?tipo= without reloading', async ({ page }) => {
  await page.goto(`${BASE}/`);

  await page.locator('.filter-btn', { hasText: 'Práctica' }).click();
  await expect(page).toHaveURL(/[?&]tipo=practica\b/);

  // Back to "Todos" removes the param entirely (no `?tipo=all`).
  await page.locator('.filter-btn', { hasText: 'Todos' }).click();
  await expect(page).not.toHaveURL(/tipo=/);
});

test('loading the home with ?tipo=practica applies that filter from the start', async ({
  page,
}) => {
  await page.goto(`${BASE}/?tipo=practica`);

  const filterBtn = page.locator('.filter-btn', { hasText: 'Práctica' });
  await expect(filterBtn).toHaveAttribute('aria-pressed', 'true');

  const totalPractica = await page.locator('.doc-card[data-tipo="practica"]').count();
  await expect(page.locator('.doc-card:not([hidden])')).toHaveCount(totalPractica);
});
