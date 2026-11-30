/**
 * Fiche technique d'une huile, en français ou en anglais (langues du commerce d'export ; pdf-lib ne met pas en
 * forme l'arabe, la page arabe le dit). Données de démonstration : la mention est sur chaque fiche.
 */
import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from 'pdf-lib';
import { contenu } from '../contenu';
import { COOPERATIVE, LOTS, cheminLot, type Huile } from '../donnees';
import { nombre } from '../format';
import { VARIETE } from '../i18n';

const A4: [number, number] = [595.28, 841.89];
const M = 56;
const ENCRE = rgb(0.12, 0.13, 0.1);
const GRIS = rgb(0.4, 0.42, 0.38);

export async function ficheTechnique(h: Huile, l: 'fr' | 'en'): Promise<Uint8Array> {
  const c = contenu[l];
  const L = c.libelles;
  const pdf = await PDFDocument.create();
  pdf.setTitle(`${c.huiles[h.id].nom} — ${c.nom}`);
  pdf.setLanguage(l);
  const f = await pdf.embedFont(StandardFonts.Helvetica);
  const g = await pdf.embedFont(StandardFonts.HelveticaBold);
  const p: PDFPage = pdf.addPage(A4);
  let y = A4[1] - M;
  const n = (x: number, d?: number) => nombre(x, l, d).replace(/ /g, ' ');
  const ecrire = (t: string, taille = 10, police: PDFFont = f, couleur = ENCRE) => {
    // retour à la ligne simple sur la largeur utile
    const mots = t.split(/\s+/);
    let ligne = '';
    for (const m of mots) {
      const essai = ligne ? `${ligne} ${m}` : m;
      if (police.widthOfTextAtSize(essai, taille) > A4[0] - 2 * M && ligne) {
        p.drawText(ligne, { x: M, y, size: taille, font: police, color: couleur });
        y -= taille * 1.45;
        ligne = m;
      } else ligne = essai;
    }
    if (ligne) { p.drawText(ligne, { x: M, y, size: taille, font: police, color: couleur }); y -= taille * 1.45; }
  };
  const ligne = (k: string, v: string) => {
    p.drawText(k, { x: M, y, size: 10, font: f, color: GRIS });
    p.drawText(v, { x: M + 190, y, size: 10, font: g, color: ENCRE });
    y -= 17;
  };

  ecrire(c.nom, 11, g, GRIS);
  y -= 6;
  ecrire(c.huiles[h.id].nom, 22, g);
  ecrire(`${L.categorie[h.categorie]} · ${l === 'en' ? 'Technical sheet' : 'Fiche technique'}`, 11, f, GRIS);
  y -= 10;
  ecrire(c.huiles[h.id].description, 11);
  y -= 8;
  ligne(L.variete, VARIETE[l]);
  ligne(L.acidMax, `max. ${n(h.acidMax, 1)} %`);
  ligne(L.moq, `${n(h.moqLitres)} L`);
  ligne(l === 'en' ? 'Packaging' : 'Conditionnements', h.conditionnements.map((k) => `${L.conditionnement[k.type]} ${n(k.litres)} L`).join(', '));
  y -= 8;
  ecrire(l === 'en' ? 'Tasting' : 'Dégustation', 11, g);
  ecrire(c.huiles[h.id].gout);
  ecrire(c.huiles[h.id].usage, 10, f, GRIS);
  const dernier = LOTS.filter((x) => x.huile === h.id).sort((a, b) => b.trituration.localeCompare(a.trituration))[0];
  if (dernier) {
    y -= 10;
    ecrire(`${l === 'en' ? 'Latest lot' : 'Dernier lot'} ${dernier.numero}`, 11, g);
    ligne(L.acidite, `${n(dernier.acidite, 2)} %`);
    ligne(L.peroxydes, `${n(dernier.peroxydes, 1)} meq O2/kg`);
    ligne(L.k232, n(dernier.k232, 2));
    ligne(L.k270, n(dernier.k270, 2));
    ligne(L.polyphenols, `${n(dernier.polyphenols)} mg/kg`);
    ecrire(`https://cooperative-demo.netlify.app/${l}/${cheminLot(dernier.numero)}/`, 9, f, GRIS);
  }
  y -= 10;
  ecrire(l === 'en' ? 'Storage: away from light and heat, between 15 and 20 °C.' : 'Conservation : à l\'abri de la lumière et de la chaleur, entre 15 et 20 °C.', 10, f, GRIS);
  ecrire(`${COOPERATIVE.courriel}`, 10, f, GRIS);
  p.drawText(c.demo, { x: M, y: 36, size: 9, font: f, color: GRIS });
  return pdf.save();
}
