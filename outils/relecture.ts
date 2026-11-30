// Exporte chaque texte arabe à côté du français, pour la relecture par un arabophone.
//   node --experimental-strip-types outils/relecture.ts
import { writeFileSync } from 'node:fs';
import { fr } from '../src/contenu/fr.ts';
import { ar } from '../src/contenu/ar.ts';

const lignes: string[] = [];
function parcourir(a: unknown, f: unknown, chemin: string) {
  if (typeof a === 'string') { if (a === f && /^[a-z]*$/.test(a)) return; lignes.push(`| \`${chemin}\` | ${String(f).replace(/\|/g, '/')} | ${a.replace(/\|/g, '/')} | |`); return; }
  if (Array.isArray(a)) { a.forEach((x, i) => parcourir(x, (f as unknown[])[i], `${chemin}[${i}]`)); return; }
  if (a && typeof a === 'object') for (const k of Object.keys(a)) parcourir((a as Record<string, unknown>)[k], (f as Record<string, unknown>)[k], chemin ? `${chemin}.${k}` : k);
}
parcourir(ar, fr, '');
writeFileSync('docs/relecture-ar.md', `# Relecture de l'arabe — Coopérative Tazemmourt

Chaque texte arabe du site, à côté du français. Arabe standard moderne, rédigé (pas traduit mot à mot).
Pour corriger : écris la correction dans la dernière colonne (ou dis-moi la ligne). ${lignes.length} textes.

Points à regarder en priorité : le ton (sérieux, commercial, pour des acheteurs), les termes techniques
(حموضة، بيروكسيدات، الامتصاص، بوليفينولات، شروط التسليم), et les noms (تعاونية تازمورت، البيشولين المغربية).

| clé | français | arabe | correction |
|---|---|---|---|
${lignes.join('\n')}
`, 'utf-8');
console.log(lignes.length, 'textes exportés dans docs/relecture-ar.md');
