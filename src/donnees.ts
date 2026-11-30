/**
 * Données de DÉMONSTRATION : la coopérative, ses huiles, ses lots et leurs analyses sont fictifs.
 * Les valeurs respectent les seuils de la norme commerciale du Conseil oléicole international (COI).
 */

export type HuileId = 'precoce' | 'classique' | 'bio' | 'vierge';
export type Conditionnement = { litres: number; type: 'bouteille' | 'bidon' | 'cubi' | 'fut' };
export type Huile = {
  id: HuileId; categorie: 'vierge-extra' | 'vierge'; variete: 'picholine marocaine';
  /** acidité maximale garantie, en % d'acide oléique */
  acidMax: number; conditionnements: Conditionnement[]; moqLitres: number;
};
export type ParcelleId = 'nord' | 'saiss' | 'oued' | 'est';
export type Lot = {
  numero: string; huile: HuileId; parcelle: ParcelleId; hectares: number;
  /** dates ISO : début et fin de récolte, trituration */
  recolte: [string, string]; trituration: string;
  acidite: number; peroxydes: number; k232: number; k270: number; polyphenols: number; litres: number;
};

export const COOPERATIVE = {
  nom: 'Tazemmourt',
  region: 'Meknès',
  membres: 64,
  hectares: 410,
  tonnesAn: 380,
  temperatureMax: 27,
  courriel: 'export@tazemmourt.example',
  telephone: '+212 5 00 00 00 00',
} as const;

export const HUILES: Huile[] = [
  { id: 'precoce', categorie: 'vierge-extra', variete: 'picholine marocaine', acidMax: 0.3, moqLitres: 600,
    conditionnements: [{ litres: 0.5, type: 'bouteille' }, { litres: 0.75, type: 'bouteille' }, { litres: 3, type: 'cubi' }] },
  { id: 'classique', categorie: 'vierge-extra', variete: 'picholine marocaine', acidMax: 0.5, moqLitres: 1000,
    conditionnements: [{ litres: 0.75, type: 'bouteille' }, { litres: 5, type: 'bidon' }, { litres: 200, type: 'fut' }] },
  { id: 'bio', categorie: 'vierge-extra', variete: 'picholine marocaine', acidMax: 0.6, moqLitres: 1000,
    conditionnements: [{ litres: 0.75, type: 'bouteille' }, { litres: 5, type: 'bidon' }] },
  { id: 'vierge', categorie: 'vierge', variete: 'picholine marocaine', acidMax: 1.5, moqLitres: 2000,
    conditionnements: [{ litres: 5, type: 'bidon' }, { litres: 200, type: 'fut' }] },
];

export const LOTS: Lot[] = [
  { numero: 'OL-2025-01', huile: 'precoce', parcelle: 'nord', hectares: 22, recolte: ['2025-10-06', '2025-10-14'], trituration: '2025-10-15',
    acidite: 0.18, peroxydes: 5.2, k232: 1.68, k270: 0.11, polyphenols: 612, litres: 9400 },
  { numero: 'OL-2025-02', huile: 'classique', parcelle: 'saiss', hectares: 61, recolte: ['2025-11-03', '2025-11-21'], trituration: '2025-11-22',
    acidite: 0.34, peroxydes: 8.1, k232: 1.92, k270: 0.14, polyphenols: 431, litres: 38000 },
  { numero: 'OL-2025-03', huile: 'bio', parcelle: 'oued', hectares: 35, recolte: ['2025-11-10', '2025-11-24'], trituration: '2025-11-25',
    acidite: 0.41, peroxydes: 9.6, k232: 2.04, k270: 0.15, polyphenols: 388, litres: 21500 },
  { numero: 'OL-2025-04', huile: 'classique', parcelle: 'est', hectares: 48, recolte: ['2025-11-25', '2025-12-09'], trituration: '2025-12-10',
    acidite: 0.39, peroxydes: 9.9, k232: 2.11, k270: 0.16, polyphenols: 356, litres: 29700 },
  { numero: 'OL-2025-05', huile: 'vierge', parcelle: 'saiss', hectares: 61, recolte: ['2025-12-10', '2025-12-22'], trituration: '2025-12-23',
    acidite: 1.21, peroxydes: 14.3, k232: 2.38, k270: 0.2, polyphenols: 214, litres: 17200 },
  { numero: 'OL-2026-01', huile: 'precoce', parcelle: 'nord', hectares: 22, recolte: ['2026-10-05', '2026-10-13'], trituration: '2026-10-14',
    acidite: 0.21, peroxydes: 5.8, k232: 1.71, k270: 0.12, polyphenols: 587, litres: 8800 },
  { numero: 'OL-2026-02', huile: 'bio', parcelle: 'oued', hectares: 35, recolte: ['2026-10-26', '2026-11-08'], trituration: '2026-11-09',
    acidite: 0.37, peroxydes: 8.7, k232: 1.97, k270: 0.14, polyphenols: 402, litres: 19900 },
  { numero: 'OL-2026-03', huile: 'classique', parcelle: 'est', hectares: 48, recolte: ['2026-11-02', '2026-11-18'], trituration: '2026-11-19',
    acidite: 0.29, peroxydes: 7.4, k232: 1.86, k270: 0.13, polyphenols: 448, litres: 31200 },
];

/** « ol 2026 03 », « ol-2025-1 », « OL2025/04 » → « OL-AAAA-NN » ; sinon null. */
const chiffresOccidentaux = (s: string) => s.replace(/[\u0660-\u0669]/g, (c) => String(c.charCodeAt(0) - 0x0660))
  .replace(/[\u06F0-\u06F9]/g, (c) => String(c.charCodeAt(0) - 0x06F0));

/** Chemin d'un lot : en minuscules, car Netlify sert les adresses en minuscules (les majuscules partent en 301). */
export const cheminLot = (numero: string) => `tracabilite/${numero.toLowerCase()}`;

export function normaliserLot(saisie: string): string | null {
  const m = chiffresOccidentaux(saisie).trim().toUpperCase().match(/^OL[\s\-/_.]*(\d{4})[\s\-/_.]*(\d{1,2})$/);
  return m ? `OL-${m[1]}-${m[2].padStart(2, '0')}` : null;
}

export function lot(saisie: string): Lot | undefined {
  const n = normaliserLot(saisie);
  return n ? LOTS.find((l) => l.numero === n) : undefined;
}
