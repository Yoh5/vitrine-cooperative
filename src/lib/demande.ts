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

/** Chiffres arabes-indiens (٠-٩, ۰-۹ : clavier arabe du téléphone) → chiffres occidentaux. Conversion exacte, pas une devinette. */
export const chiffresOccidentaux = (s: string) => s.replace(/[\u0660-\u0669]/g, (c) => String(c.charCodeAt(0) - 0x0660))
  .replace(/[\u06F0-\u06F9]/g, (c) => String(c.charCodeAt(0) - 0x06F0));

/**
 * Litres entiers ; espaces de milliers (normaux, insécables, fins) acceptés ; en anglais, la virgule de milliers stricte
 * (« 1,200 ») aussi — en français elle voudrait dire 1,2 : refusée. Sinon null (jamais deviné).
 */
export function lireVolume(s: string, l: Lang = 'fr'): number | null {
  const t = chiffresOccidentaux(s).trim();
  const espaces = /^\d{1,3}([ \u00A0\u202F]?\d{3})*$/.test(t);
  const virgules = l === 'en' && /^\d{1,3}(,\d{3})+$/.test(t);
  if (!espaces && !virgules) return null;
  const n = Number(t.replace(/[ \u00A0\u202F,]/g, ''));
  return n > 0 ? n : null;
}

const COURRIEL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function valider(s: Saisie, l: Lang): Record<string, string> {
  const e = contenu[l].formulaire.erreurs;
  const err: Record<string, string> = {};
  const v = lireVolume(s.volumeLitres, l);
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
  const v = lireVolume(s.volumeLitres, l);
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
    // démonstration : aucun destinataire, le visiteur choisit lui-même (un numéro inventé peut appartenir à quelqu'un)
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${sujet}\n\n${corps}`)}`,
  };
}
