import { describe, expect, it } from 'vitest';
import jsQR from 'jsqr';
import { existe, page } from './lire-dist';
import { LANGS, url } from '../src/i18n';
import { LOTS } from '../src/donnees';
import { adresseQr, qrMatrice } from '../src/lib/qr';
import { contenu } from '../src/contenu';

/** Rend la matrice du QR en pixels (marge de 4 modules, 4 px par module) et la fait lire par jsQR. */
function decoder(m: boolean[][]): string | null {
  const marge = 4, px = 4, n = m.length, cote = (n + 2 * marge) * px;
  const rgba = new Uint8ClampedArray(cote * cote * 4).fill(255);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (m[y][x])
    for (let dy = 0; dy < px; dy++) for (let dx = 0; dx < px; dx++) {
      const i = (((y + marge) * px + dy) * cote + (x + marge) * px + dx) * 4;
      rgba[i] = rgba[i + 1] = rgba[i + 2] = 0;
    }
  return jsQR(rgba, cote, cote)?.data ?? null;
}

describe('une page par lot et par langue', () => {
  for (const l of LANGS) for (const lot of LOTS) {
    it(`${l} ${lot.numero}`, () => {
      const chemin = url(l, `tracabilite/${lot.numero}`);
      expect(existe(chemin)).toBe(true);
      const d = page(chemin);
      const t = d.querySelector('main')!.text;
      expect(t).toContain(lot.numero);
      expect(t).toContain(contenu[l].parcelles[lot.parcelle]);   // nom de parcelle dans la langue de la page
      // la case Parcelle commence par le nom traduit, jamais par l'identifiant brut
      expect(d.querySelector('dl.lot dd')!.text.startsWith(contenu[l].parcelles[lot.parcelle])).toBe(true);
      expect(t).toContain(contenu[l].huiles[lot.huile].nom);
      expect(d.querySelector('[data-acidite]')!.text).toMatch(/\d/);
      expect(d.querySelector('svg[data-qr]')).not.toBeNull();
      // la langue reste sur le même lot
      for (const a of LANGS.filter((x) => x !== l)) expect(d.querySelector(`a[hreflang=${a}]`)!.getAttribute('href')).toBe(url(a, `tracabilite/${lot.numero}`));
    });
  }
});

describe('QR codes', () => {
  for (const lot of LOTS) {
    it(`${lot.numero} : le QR décodé donne exactement l'adresse du lot`, () => {
      expect(decoder(qrMatrice(adresseQr(lot.numero)))).toBe(`https://cooperative-demo.netlify.app/en/tracabilite/${lot.numero}/`);
    });
  }
});

it('la page Traçabilité liste les 8 lots et propose la recherche', () => {
  for (const l of LANGS) {
    const d = page(url(l, 'tracabilite'));
    expect(d.querySelectorAll('[data-lot]')).toHaveLength(8);
    expect(d.querySelector('form[data-chercher-lot] input')).not.toBeNull();
  }
});
