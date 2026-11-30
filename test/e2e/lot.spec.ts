import { expect, test } from '@playwright/test';

test('un numéro tapé à la va-vite mène au lot', async ({ page }) => {
  await page.goto('/fr/tracabilite/');
  await page.locator('form[data-chercher-lot] input').fill(' ol 2026 03 ');
  await page.locator('form[data-chercher-lot] button').click();
  await expect(page).toHaveURL(/\/fr\/tracabilite\/ol-2026-03\/$/);
});

test('un numéro inconnu : message clair, la liste reste là', async ({ page }) => {
  await page.goto('/ar/tracabilite/');
  await page.locator('form[data-chercher-lot] input').fill('ZZZ');
  await page.locator('form[data-chercher-lot] button').click();
  await expect(page.getByRole('alert')).toContainText('غير موجود');
  await expect(page.locator('[data-lot]')).toHaveCount(8);
  await expect(page).toHaveURL(/\/ar\/tracabilite\/$/);
});
