import type { APIRoute } from 'astro';
import { LANGS, PAGES, url } from '../i18n';
import { LOTS, cheminLot } from '../donnees';

/** Toutes les adresses, avec leurs versions dans les autres langues. */
export const GET: APIRoute = ({ site }) => {
  const base = site!.toString().replace(/\/$/, '');
  const chemins = [...PAGES, ...LOTS.map((l) => cheminLot(l.numero))];
  const entrees = chemins.flatMap((p) => LANGS.map((l) =>
    `<url><loc>${base}${url(l, p)}</loc>${LANGS.map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${base}${url(a, p)}"/>`).join('')}</url>`));
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entrees.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } });
};
