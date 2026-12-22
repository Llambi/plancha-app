import { test, expect } from '@playwright/test';
import { BASE } from '../../src/data/site';

// Issue #91: class hints are shown in a collapsible box, apart from the model answer.

test('la pregunta de desarrollo de junio de SMPC muestra las pistas de clase', async ({ page }) => {
  await page.goto(`${BASE}/practica/smpc`);
  const card = page.locator('#d-smpc-junio2026-dev');
  const box = card.locator('.dq-clase');
  await expect(box.locator('summary')).toContainText('Contado en clase');
  await box.locator('summary').click();
  await expect(box).toContainText('visión por computador');
  await expect(card.locator('.dq-nomodel')).toBeVisible();
});
