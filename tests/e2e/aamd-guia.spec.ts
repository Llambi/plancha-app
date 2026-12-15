import { test, expect } from '@playwright/test';
import { BASE } from '../../src/data/site';

// Issue #89: the AAMD teacher's study guide is the first esquema of the subject
// and its «Dónde» references jump to the cited tema on the same page.
test('el esquema de AAMD abre con la guía del profesor', async ({ page }) => {
  await page.goto(`${BASE}/esquemas/aamd`);
  const first = page.locator('section.esq').first();
  await expect(first).toHaveAttribute('id', 'Guia');
  await expect(first.locator('.esq-num')).toHaveText('Guía');
  await expect(first.locator('.esq-titulo')).toHaveText('Las 40 ideas que hay que saber');
  // The guide is not a tema: the header still counts the 11 temas.
  await expect(page.locator('.ph-sub')).toContainText('11 temas');
});

test('el «Dónde» de una idea lleva al tema citado', async ({ page }) => {
  await page.goto(`${BASE}/esquemas/aamd`);
  const idea13 = page.locator('#Guia li li', { hasText: '13. Varianza explicada en el ACP.' });
  await idea13.locator('a[href="#T3"]').click();
  await expect(page).toHaveURL(/#T3$/);
  await expect(page.locator('#T3 .esq-titulo')).toBeInViewport();
});
