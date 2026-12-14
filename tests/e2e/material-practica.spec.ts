import { test, expect } from '@playwright/test';
import { BASE } from '../../src/data/site';

// Issue #87: the AAMD practice shows the exam material (dataset + predictions).
test('la práctica de AAMD muestra el material del examen descargable', async ({
  page,
  request,
}) => {
  await page.goto(`${BASE}/practica/aamd`);
  const panel = page.locator('[data-material]');
  await expect(panel).toBeVisible();
  const links = panel.locator('a[download]');
  await expect(links).toHaveCount(2);
  for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) {
    const res = await request.get(href!);
    expect(res.status()).toBe(200);
  }
  // Predictions table inline: header + 19 observations.
  await expect(panel.locator('.material-table tbody tr')).toHaveCount(19);
});

// Issue #87: desarrollo questions can carry a statement figure.
test('un desarrollo con figura muestra la imagen cargada', async ({ page }) => {
  await page.goto(`${BASE}/practica/iaic`);
  const img = page.locator('.dq-fig img').first();
  await expect(img).toBeVisible();
  expect(await img.evaluate((el) => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
});

// Issue #87: a desarrollo without a model answer in the source says so.
test('un desarrollo sin respuesta modelo lo indica y no ofrece revelarla', async ({ page }) => {
  await page.goto(`${BASE}/practica/aamd`);
  const card = page.locator('[data-dq]').first();
  await expect(card.locator('.dq-nomodel')).toBeVisible();
  await expect(card.locator('.dq-reveal')).toHaveCount(0);
});
