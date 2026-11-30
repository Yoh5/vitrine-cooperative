import { mkdirSync, writeFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

/** Poids transféré et temps de chargement de chaque page (Edge, serveur local) ; budget : 700 Ko par page. */
test('poids et chargement des pages (premier chargement, sans cache)', async ({ browser, baseURL }) => {
  const mesures: { page: string; ko: number; requetes: number; chargementMs: number }[] = [];
  for (const chemin of ['/fr/', '/ar/', '/en/huiles/', '/fr/tracabilite/', '/ar/tracabilite/OL-2026-03/', '/en/qualite/', '/fr/contact/']) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });   // navigateur vierge : vrai premier chargement
    const page = await ctx.newPage();
    await page.goto(baseURL + chemin, { waitUntil: 'load' });
    await page.evaluate(() => Promise.all([...document.images].map((i) => i.complete || new Promise((r) => { i.onload = i.onerror = r; }))));
    const m = await page.evaluate(() => {
      const res = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const octets = res.reduce((s, r) => s + (r.encodedBodySize || r.transferSize || 0), 0) + (nav.encodedBodySize || 0);
      return { ko: Math.round(octets / 1024), requetes: res.length + 1, chargementMs: Math.round(nav.loadEventEnd - nav.startTime) };
    });
    mesures.push({ page: chemin, ...m });
    await ctx.close();
  }
  mkdirSync('test-results', { recursive: true });
  writeFileSync('test-results/poids.json', JSON.stringify(mesures, null, 1));
  for (const m of mesures) expect(m.ko, m.page).toBeLessThan(700);
});
