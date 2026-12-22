import { test, expect } from '@playwright/test';
import { BASE } from '../../src/data/site';

// Issue #91: esquema points marked «Cae en examen» and the exam-only filter.

test('los esquemas de SMPC muestran marcas y el formato del examen', async ({ page }) => {
  await page.goto(`${BASE}/esquemas/smpc`);
  await expect(page.locator('.exam-format')).toContainText('10 preguntas tipo test');
  const marks = page.locator('.esq-tree .examen');
  expect(await marks.count()).toBeGreaterThan(5);
  await expect(marks.first()).toHaveAttribute('title', /\(c\d{2}/);
});

test('el filtro deja solo los puntos marcados y se puede desactivar', async ({ page }) => {
  await page.goto(`${BASE}/esquemas/smpc`);
  const btn = page.locator('[data-exam-filter]');
  const items = page.locator('.esq-tree li');
  const visible = page.locator('.esq-tree li:visible');
  const total = await items.count();

  await btn.click();
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  const shown = await visible.count();
  expect(shown).toBeGreaterThan(0);
  expect(shown).toBeLessThan(total);
  // Every visible point is marked or contains a marked point.
  const unmarked = await visible.evaluateAll(
    (els) => els.filter((el) => !el.querySelector('.examen')).length,
  );
  expect(unmarked).toBe(0);

  await btn.click();
  await expect(btn).toHaveAttribute('aria-pressed', 'false');
  await expect(visible).toHaveCount(total);
});

test('sin marcas no aparece el filtro', async ({ page }) => {
  await page.goto(`${BASE}/esquemas/si`);
  await expect(page.locator('[data-exam-filter]')).toHaveCount(0);
});
