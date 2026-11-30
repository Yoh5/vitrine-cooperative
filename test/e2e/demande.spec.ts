import { expect, test } from '@playwright/test';

test("demande en 3 étapes : retour sans perte, envoi bloqué tant qu'il reste une erreur", async ({ page }) => {
  await page.goto('/fr/contact/');
  const f = page.locator('form[data-demande]');
  await f.locator('select[name=huile]').selectOption('classique');
  await f.getByRole('button', { name: 'Suivant' }).click();
  await f.locator('input[name=volumeLitres]').fill('300');
  await f.locator('input[name=pays]').fill('Belgique');
  await f.getByRole('button', { name: 'Suivant' }).click();
  await expect(f.locator('[data-erreur=volumeLitres]')).toContainText('1 000');   // sous le minimum : on reste
  await f.locator('input[name=volumeLitres]').fill('1 200');
  await f.getByRole('button', { name: 'Suivant' }).click();
  await f.locator('input[name=societe]').fill('Épicerie Fine Dupont');
  await f.locator('input[name=nom]').fill('Hélène Dupont');
  await f.locator('input[name=email]').fill('helene@');
  await expect(f.locator('a[data-courriel]')).toHaveAttribute('aria-disabled', 'true');
  await f.getByRole('button', { name: 'Précédent' }).click();
  await expect(f.locator('input[name=volumeLitres]')).toHaveValue('1 200');             // rien de perdu
  await f.getByRole('button', { name: 'Suivant' }).click();
  await f.locator('input[name=email]').fill('helene@exemple.be');
  const lien = f.locator('a[data-courriel]');
  await expect(lien).toHaveAttribute('aria-disabled', 'false');
  const href = decodeURIComponent((await lien.getAttribute('href'))!);
  expect(href).toContain('Épicerie Fine Dupont');
  expect(href).toContain('1 200 L');
});

test.describe('sans JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('toutes les étapes visibles et un bouton qui envoie le formulaire au courriel', async ({ page }) => {
    await page.goto('/fr/contact/');
    const f = page.locator('form[data-demande]');
    await expect(f.locator('fieldset')).toHaveCount(3);
    for (const fs of await f.locator('fieldset').all()) await expect(fs).toBeVisible();
    const envoyer = f.locator('button[type=submit]');
    await expect(envoyer).toBeVisible();
    await expect(f).toHaveAttribute('action', /^mailto:/);
  });
});
