import { expect, test } from '@playwright/test';

const LANGS = ['fr', 'ar', 'en'];
const PAGES = ['', 'cooperative/', 'huiles/', 'tracabilite/', 'tracabilite/OL-2026-03/', 'qualite/', 'export/', 'contact/', 'credits/'];

for (const largeur of [320, 390, 1440]) {
  test(`${largeur} px : aucune page ne déborde, aucune requête hors du site`, async ({ page, baseURL }) => {
    await page.setViewportSize({ width: largeur, height: 900 });
    const ailleurs: string[] = [];
    page.on('request', (r) => { const u = r.url(); if (!u.startsWith(baseURL!) && !u.startsWith('data:') && !u.startsWith('blob:')) ailleurs.push(u); });
    const debordent: string[] = [];
    for (const l of LANGS) for (const p of PAGES) {
      await page.goto(`/${l}/${p}`);
      const [sw, cw] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
      if (sw > cw) debordent.push(`/${l}/${p} : ${sw} > ${cw}`);
    }
    expect(debordent).toEqual([]);
    expect(ailleurs).toEqual([]);
  });
}

test('chaque photo est créditée (auteur et licence) sur la page des crédits', async ({ page }) => {
  await page.goto('/fr/credits/');
  for (const auteur of ['ECH-CHAFI ALI', 'Lhoussine AIT TAYFST', 'Monaam Ben Fredj', 'Jebulon']) await expect(page.locator('main')).toContainText(auteur);
  await expect(page.locator('main')).toContainText('CC BY-SA 4.0');
});
