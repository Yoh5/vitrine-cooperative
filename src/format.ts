import type { Lang } from './i18n';

/** 0,3 en français et en arabe (usage marocain), 0.3 en anglais ; chiffres occidentaux partout. */
export function nombre(n: number, l: Lang, decimales?: number): string {
  const s = decimales === undefined ? String(n) : n.toFixed(decimales);
  const [e, d] = s.split('.');
  const milliers = e.replace(/\B(?=(\d{3})+(?!\d))/g, l === 'en' ? ',' : ' ');
  return d ? `${milliers}${l === 'en' ? '.' : ','}${d}` : milliers;
}

const echapper = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Texte sûr en HTML, dont chaque nombre (et code de lot) est isolé dans <bdi> : dans une page arabe, il ne s'inverse pas. */
export function bidi(texte: string): string {
  return echapper(texte).replace(/(OL-\d{4}-\d{2}|\d(?:[\d .,]*\d)?(?:\s?(?:%|°C|L|ml|ha|mg\/kg|nm)(?![\p{L}]))?)/gu, '<bdi>$1</bdi>');
}

/** Date ISO → « 15 octobre 2025 » dans la langue (calendrier grégorien, chiffres occidentaux). */
export function date(iso: string, l: Lang): string {
  const loc = l === 'ar' ? 'ar-MA-u-nu-latn' : l === 'en' ? 'en-GB' : 'fr-FR';
  return new Date(iso + 'T12:00:00Z').toLocaleDateString(loc, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
