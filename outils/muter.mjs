// Mutations : chaque défaut est injecté seul ; `npm run verifier` (types + tests, site reconstruit) DOIT échouer.
// Le fichier est toujours restauré.   node outils/muter.mjs
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const M = [
  ['hreflang d\'une langue pointant le français', 'src/layouts/Site.astro', 'hreflang={l} href={site + url(l, page)}', 'hreflang={l} href={site + url(\'fr\', page)}'],
  ['arabe affiché de gauche à droite', 'src/i18n.ts', "(l === 'ar' ? 'rtl' : 'ltr')", "(l === 'ar' ? 'ltr' : 'ltr')"],
  ['page Qualité absente en anglais', 'src/pages/[lang]/qualite.astro', 'LANGS.map((lang) => ({ params: { lang } }))', "LANGS.filter((x) => x !== 'en').map((lang) => ({ params: { lang } }))"],
  ['acidité garantie au-dessus du seuil vierge extra', 'src/donnees.ts', 'acidMax: 0.3, moqLitres: 600', 'acidMax: 0.9, moqLitres: 600'],
  ['un lot rattaché à une huile inexistante', 'src/donnees.ts', "numero: 'OL-2025-01', huile: 'precoce'", "numero: 'OL-2025-01', huile: 'precocee'"],
  ['QR vers la mauvaise adresse', 'src/lib/qr.ts', '`${SITE}/en/tracabilite/${numero}/`', '`${SITE}/fr/tracabilite/${numero}/`'],
  ['numéro de lot non complété (« ol-2025-1 »)', 'src/donnees.ts', "${m[2].padStart(2, '0')}", '${m[2]}'],
  ['volume nul accepté', 'src/lib/demande.ts', 'return n > 0 ? n : null;', 'return n >= 0 ? n : null;'],
  ['quantité minimale non vérifiée', 'src/lib/demande.ts', 'else if (v < moq)', 'else if (false && v < moq)'],
  ['pays oublié dans le message composé', 'src/lib/demande.ts', '[f.pays, s.pays], ', ''],
  ['mention de démonstration retirée des fiches PDF', 'src/lib/fiche.ts', 'p.drawText(c.demo, {', 'void ({'],
  ['nombres non isolés dans les textes arabes', 'src/format.ts', "'<bdi>$1</bdi>'", "'$1'"],
  ['plan du site sans l\'arabe', 'src/pages/sitemap.xml.ts', 'chemins.flatMap((p) => LANGS.map((l) =>', "chemins.flatMap((p) => LANGS.filter((x) => x !== 'ar').map((l) =>"],
];

let tuees = 0;
const lignes = [];
for (const [nom, fichier, avant, apres] of M) {
  const original = readFileSync(fichier, 'utf8');
  if (original.split(avant).length !== 2) throw new Error(`motif introuvable ou multiple : ${nom}`);
  writeFileSync(fichier, original.replace(avant, apres));
  let tuee = false;
  try { execSync('npm run verifier', { stdio: 'ignore' }); } catch { tuee = true; } finally { writeFileSync(fichier, original); }
  tuees += tuee ? 1 : 0;
  lignes.push(`| ${nom} | \`${fichier}\` | ${tuee ? 'tuée' : '**SURVIVANTE**'} |`);
  console.log(`${tuee ? 'tuée      ' : 'SURVIVANTE'}  ${nom}`);
}
console.log(`\n${tuees}/${M.length} mutations tuées`);
writeFileSync('outils/mutations.md', `| mutation | fichier | résultat |\n|---|---|---|\n${lignes.join('\n')}\n\n**${tuees}/${M.length} tuées.**\n`);
process.exit(tuees === M.length ? 0 : 1);
