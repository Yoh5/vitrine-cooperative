import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import { DIST, page } from './lire-dist';
import { HUILES } from '../src/donnees';
import { contenu } from '../src/contenu';
import { LANGS, url } from '../src/i18n';

async function texte(fichier: string): Promise<string> {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(readFileSync(join(DIST, 'fiches', fichier))) }).promise;
  let t = '';
  for (let n = 1; n <= doc.numPages; n++) t += (await (await doc.getPage(n)).getTextContent()).items.map((i) => ('str' in i ? i.str : '')).join(' ') + ' ';
  return t.replace(/\s+/g, ' ');
}

describe('fiches techniques : 4 huiles × français et anglais', () => {
  for (const h of HUILES) for (const l of ['fr', 'en'] as const) {
    it(`${h.id}-${l}.pdf`, async () => {
      const t = await texte(`${h.id}-${l}.pdf`);
      const c = contenu[l];
      expect(t).toContain(c.huiles[h.id].nom);
      expect(t).toContain(c.libelles.categorie[h.categorie]);
      expect(t).toContain(l === 'en' ? `${h.acidMax.toFixed(1)} %` : `${h.acidMax.toFixed(1).replace('.', ',')} %`);
      expect(t).toContain(l === 'en' ? h.moqLitres.toLocaleString('en-GB') : String(h.moqLitres).replace(/\B(?=(\d{3})+(?!\d))/g, ' '));
      expect(t).toMatch(l === 'en' ? /Demonstration — fictitious cooperative and data/ : /Démonstration — coopérative et données fictives/);
    });
  }
});

it('chaque page Nos huiles mène aux fiches française et anglaise de chaque huile', () => {
  for (const l of LANGS) {
    const d = page(url(l, 'huiles'));
    for (const h of HUILES) for (const f of ['fr', 'en']) expect(d.querySelector(`#${h.id} a[href="/fiches/${h.id}-${f}.pdf"]`), `${l} ${h.id} ${f}`).not.toBeNull();
  }
});
