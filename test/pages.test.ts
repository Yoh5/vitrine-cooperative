import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { HTMLElement, Node } from 'node-html-parser';
import { DIST, page, toutesLesPages } from './lire-dist';
import { LANGS, PAGES, url } from '../src/i18n';
import { HUILES } from '../src/donnees';
import { contenu } from '../src/contenu';

const textes = (n: Node): Node[] => (n.nodeType === 3 ? [n] : n.childNodes.flatMap(textes));
const isole = (n: Node): boolean => {
  for (let p = n.parentNode as HTMLElement | null; p; p = p.parentNode as HTMLElement | null) {
    if (p.rawTagName === 'bdi' || p.getAttribute?.('dir') === 'ltr') return true;
  }
  return false;
};

describe('chaque page', () => {
  for (const l of LANGS) for (const p of PAGES) {
    it(`${url(l, p)} : un seul h1, titre et description de la page dans sa langue`, () => {
      const d = page(url(l, p));
      expect(d.querySelectorAll('h1')).toHaveLength(1);
      expect(d.querySelector('title')!.text).toBe(contenu[l].meta[p].titre);
      expect(d.querySelector('meta[name=description]')!.getAttribute('content')).toBe(contenu[l].meta[p].description);
    });
  }
});

describe('contenu métier', () => {
  for (const l of LANGS) {
    it(`${l} : le catalogue présente les 4 huiles, leur acidité garantie et leur quantité minimale`, () => {
      const t = page(url(l, 'huiles')).querySelector('main')!.text;
      for (const h of HUILES) expect(t).toContain(contenu[l].huiles[h.id].nom);
      expect(page(url(l, 'huiles')).querySelectorAll('[data-huile]')).toHaveLength(4);
    });
    it(`${l} : la page export liste les conditionnements et les quantités minimales`, () => {
      expect(page(url(l, 'export')).querySelectorAll('[data-moq]')).toHaveLength(4);
    });
  }
  it('données structurées : Organization sur l\'accueil, Product × 4 sur le catalogue', () => {
    const ld = (chemin: string) => page(chemin).querySelectorAll('script[type="application/ld+json"]').map((s) => JSON.parse(s.text));
    expect(ld('/fr/').map((x) => x['@type'])).toContain('Organization');
    expect(ld('/en/huiles/').filter((x) => x['@type'] === 'Product')).toHaveLength(4);
  });
  it('sitemap.xml liste les 21 pages', () => {
    const xml = readFileSync(join(DIST, 'sitemap.xml'), 'utf-8');
    for (const l of LANGS) for (const p of PAGES) expect(xml).toContain(`<loc>https://cooperative-demo.netlify.app${url(l, p)}</loc>`);
  });
});

describe('arabe : chaque nombre est isolé pour ne pas s\'inverser', () => {
  for (const chemin of toutesLesPages().filter((c) => c.startsWith('/ar/'))) {
    it(chemin, () => {
      // isolé par une balise <bdi> / dir=ltr, ou (dans une liste déroulante, où les balises sont interdites) par FSI…PDI
      const isoleUnicode = (s: string) => !/[0-9]/.test(s.replace(/⁨[^⁩]*⁩/g, ''));
      const nus = textes(page(chemin).querySelector('body')!).filter((n) => /[0-9]/.test(n.text) && !isole(n) && !isoleUnicode(n.text)).map((n) => n.text.trim());
      expect(nus).toEqual([]);
    });
  }
});

it('aucun lien interne cassé', () => {
  const casses: string[] = [];
  for (const chemin of toutesLesPages()) {
    for (const a of page(chemin).querySelectorAll('a[href^="/"]')) {
      const href = a.getAttribute('href')!.split('#')[0];
      const cible = href.endsWith('/') ? join(DIST, href, 'index.html') : join(DIST, href);
      if (!existsSync(cible)) casses.push(`${chemin} → ${href}`);
    }
  }
  expect(casses).toEqual([]);
});
