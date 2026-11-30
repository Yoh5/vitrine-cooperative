import { describe, expect, it } from 'vitest';
import { existe, page } from './lire-dist';
import { LANGS, PAGES, url } from '../src/i18n';

const ADRESSE = 'https://cooperative-demo.netlify.app';

describe('21 pages : 7 pages × 3 langues', () => {
  for (const l of LANGS) for (const p of PAGES) {
    const chemin = url(l, p);
    it(`${chemin}`, () => {
      expect(existe(chemin)).toBe(true);
      const d = page(chemin);
      const html = d.querySelector('html')!;
      expect(html.getAttribute('lang')).toBe(l);
      expect(html.getAttribute('dir')).toBe(l === 'ar' ? 'rtl' : 'ltr');
      // les versions de LA MÊME page se répondent, plus x-default vers le français
      const alt = Object.fromEntries(d.querySelectorAll('link[rel=alternate][hreflang]').map((x) => [x.getAttribute('hreflang'), x.getAttribute('href')]));
      expect(alt).toEqual({ fr: ADRESSE + url('fr', p), ar: ADRESSE + url('ar', p), en: ADRESSE + url('en', p), 'x-default': ADRESSE + url('fr', p) });
      expect(d.querySelector('link[rel=canonical]')!.getAttribute('href')).toBe(ADRESSE + chemin);
      expect(d.querySelector('[data-demo]')).not.toBeNull();     // bandeau « démonstration », dans la langue
      // le lien vers chaque autre langue mène à la même page
      for (const autre of LANGS.filter((x) => x !== l)) expect(d.querySelector(`a[hreflang=${autre}]`)!.getAttribute('href')).toBe(url(autre, p));
    });
  }
});

it('la racine renvoie vers le français', () => {
  const d = page('/');
  expect(d.toString()).toMatch(/\/fr\//);
});
