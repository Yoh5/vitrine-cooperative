/**
 * Demande de cotation : aucun serveur. Le formulaire compose un courriel ou un message WhatsApp, prêt à envoyer,
 * qui contient exactement ce qui a été saisi.
 */
import type { Lang } from '../i18n';
import { COOPERATIVE, HUILES, type HuileId } from '../donnees';
import { contenu } from '../contenu';
import { nombre } from '../format';

export type Saisie = {
  huile: HuileId; conditionnement: string; volumeLitres: string; pays: string;
  societe: string; nom: string; email: string; message: string;
};

/** Litres entiers ; espaces de milliers (normaux, insécables, fins) acceptés ; sinon null (jamais deviné). */
export function lireVolume(s: string): number | null {
  const t = s.trim();
  if (!/^\d{1,3}([   ]?\d{3})*$/.test(t)) return null;
  const n = Number(t.replace(/[   ]/g, ''));
  return n > 0 ? n : null;
}

const COURRIEL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function valider(s: Saisie, l: Lang): Record<string, string> {
  const e = contenu[l].formulaire.erreurs;
  const err: Record<string, string> = {};
  const v = lireVolume(s.volumeLitres);
  const moq = HUILES.find((h) => h.id === s.huile)?.moqLitres ?? 0;
  if (v === null) err.volumeLitres = e.volume;
  else if (v < moq) err.volumeLitres = e.moq.replace('{moq}', nombre(moq, l));
  if (!COURRIEL.test(s.email.trim())) err.email = e.email;
  for (const k of ['pays', 'societe', 'nom'] as const) if (!s[k].trim()) err[k] = e.requis;
  return err;
}

export function composer(s: Saisie, l: Lang): { sujet: string; corps: string; mailto: string; whatsapp: string } {
  const c = contenu[l];
  const f = c.formulaire.champs;
  const v = lireVolume(s.volumeLitres);
  const huile = c.huiles[s.huile].nom;
  const lignes: [string, string][] = [
    [f.huile, huile], [f.conditionnement, s.conditionnement.replace(/[⁦-⁩]/g, '')], [f.volumeLitres, v === null ? s.volumeLitres : `${nombre(v, l)} L`],
    [f.pays, s.pays], [f.societe, s.societe], [f.nom, s.nom], [f.email, s.email],
  ];
  const corps = [c.formulaire.introCorps, '', ...lignes.map(([k, x]) => `${k} : ${x.trim()}`), '', s.message.trim()].join('\n').trim();
  const sujet = `${c.formulaire.objet} — ${huile} — ${s.societe.trim()}`;
  return {
    sujet, corps,
    mailto: `mailto:${COOPERATIVE.courriel}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`,
    whatsapp: `https://wa.me/${COOPERATIVE.whatsapp}?text=${encodeURIComponent(`${sujet}\n\n${corps}`)}`,
  };
}
