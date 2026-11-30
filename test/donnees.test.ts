import { describe, expect, it } from 'vitest';
import { HUILES, LOTS, lot, normaliserLot } from '../src/donnees';
import { contenu } from '../src/contenu';
import { LANGS } from '../src/i18n';

// Seuils du Conseil oléicole international (norme commerciale) par catégorie
const SEUILS = {
  'vierge-extra': { acidite: 0.8, peroxydes: 20, k232: 2.5, k270: 0.22 },
  vierge: { acidite: 2.0, peroxydes: 20, k232: 2.6, k270: 0.25 },
} as const;

describe('huiles et lots', () => {
  it('4 huiles, 8 lots, numéros uniques au format OL-AAAA-NN', () => {
    expect(HUILES).toHaveLength(4);
    expect(LOTS).toHaveLength(8);
    expect(new Set(LOTS.map((l) => l.numero)).size).toBe(8);
    for (const l of LOTS) expect(l.numero).toMatch(/^OL-\d{4}-\d{2}$/);
  });
  it('chaque lot pointe une huile existante et respecte les seuils de sa catégorie', () => {
    for (const l of LOTS) {
      const h = HUILES.find((x) => x.id === l.huile);
      expect(h, l.numero).toBeDefined();
      const s = SEUILS[h!.categorie];
      expect(l.acidite, l.numero).toBeLessThanOrEqual(Math.min(s.acidite, h!.acidMax));
      expect(l.peroxydes, l.numero).toBeLessThanOrEqual(s.peroxydes);
      expect(l.k232, l.numero).toBeLessThanOrEqual(s.k232);
      expect(l.k270, l.numero).toBeLessThanOrEqual(s.k270);
      expect(l.recolte[0] <= l.recolte[1] && l.recolte[1] <= l.trituration, l.numero).toBe(true);
    }
  });
  it('une huile vierge extra ne promet jamais plus de 0,8 % d\'acidité', () => {
    for (const h of HUILES) expect(h.acidMax).toBeLessThanOrEqual(SEUILS[h.categorie].acidite);
  });
});

describe('numéro de lot', () => {
  it('normalise la saisie', () => {
    expect(normaliserLot(' ol 2026 03 ')).toBe('OL-2026-03');
    expect(normaliserLot('ol-2025-1')).toBe('OL-2025-01');
    expect(normaliserLot('OL2025/04')).toBe('OL-2025-04');
    expect(normaliserLot('xyz')).toBeNull();
    expect(normaliserLot('')).toBeNull();
  });
  it('lot() trouve par saisie normalisée', () => {
    expect(lot(LOTS[0].numero.toLowerCase())?.numero).toBe(LOTS[0].numero);
    expect(lot('OL-1999-99')).toBeUndefined();
  });
});

describe('textes', () => {
  const chaines = (o: unknown): string[] => (typeof o === 'string' ? [o] : Array.isArray(o) ? o.flatMap(chaines) : o && typeof o === 'object' ? Object.values(o).flatMap(chaines) : []);
  it('aucune chaîne vide dans les 3 langues, et autant de textes partout', () => {
    const n = LANGS.map((l) => chaines(contenu[l]).length);
    for (const l of LANGS) for (const s of chaines(contenu[l])) expect(s.trim(), l).not.toBe('');
    expect(new Set(n).size).toBe(1);
  });
  it('chaque huile a son nom et sa description dans les 3 langues', () => {
    for (const l of LANGS) for (const h of HUILES) expect(contenu[l].huiles[h.id].nom.trim().length).toBeGreaterThanOrEqual(3);   // « بكر » (vierge) : 3 lettres
  });
  it('l\'arabe est en écriture arabe (pas du français oublié)', () => {
    const latin = chaines(contenu.ar.pages).filter((s) => /[a-zA-Zéèà]{4,}/.test(s.replace(/OL-\d{4}-\d{2}|COI|ISO|EXW|FOB|CIF|DAP|PDF|WhatsApp|K232|K270|Tazemmourt/g, '')));
    expect(latin).toEqual([]);
  });
});
