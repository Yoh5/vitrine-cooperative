import QRCode from 'qrcode';
import { cheminLot } from '../donnees';

const SITE = 'https://cooperative-demo.netlify.app';
/** Le QR d'un lot mène à sa page anglaise (langue de l'export) ; le visiteur change de langue sur place. */
export const adresseQr = (numero: string) => `${SITE}/en/${cheminLot(numero)}/`;

export function qrMatrice(texte: string): boolean[][] {
  const { modules } = QRCode.create(texte, { errorCorrectionLevel: 'M' });
  return Array.from({ length: modules.size }, (_, y) => Array.from({ length: modules.size }, (_, x) => !!modules.get(y, x)));
}

/** SVG du QR : un seul chemin, carrés d'un module, marge de 4 modules (norme). */
export function qrSvg(texte: string, titre: string): string {
  const m = qrMatrice(texte);
  const n = m.length, marge = 4, cote = n + 2 * marge;
  let d = '';
  m.forEach((ligne, y) => ligne.forEach((plein, x) => { if (plein) d += `M${x + marge} ${y + marge}h1v1h-1z`; }));
  const t = titre.replace(/[<&"]/g, '');
  return `<svg data-qr xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cote} ${cote}" role="img" aria-label="${t}" shape-rendering="crispEdges"><rect width="${cote}" height="${cote}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}
