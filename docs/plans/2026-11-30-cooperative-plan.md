# Coopérative oléicole — plan de construction (démo n°8a)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** le site statique, en trois langues, d'une coopérative oléicole fictive qui vend à l'export : 7 pages par langue, traçabilité par lot avec QR code, demande de cotation, fiches techniques PDF.

**Architecture:** Astro statique (même configuration i18n que Dar Hdiya : `fr` / `ar` / `en`, préfixe obligatoire). Tout le texte vit dans `src/contenu/{fr,ar,en}.ts`, typés par un seul type `Contenu` (une clé manquante est une erreur de compilation). Les données (huiles, lots) vivent dans `src/donnees/`. Les tests lisent le site construit (`dist/`) et le parcourent dans Edge.

**Tech Stack:** Astro 7, TypeScript, vitest, node-html-parser (MIT, lecture de dist), qrcode (MIT), jsqr (Apache 2.0, tests), pdf-lib (MIT), @playwright/test avec Edge installé (aucun navigateur téléchargé).

**Spec:** `AI/vitrines/cooperative/docs/2026-11-30-cooperative-huile-design.md` (approuvée le 30/11/2026).

## Global Constraints

- Dossier `AI/vitrines/cooperative/` ; git local ; `Yoh5/vitrine-cooperative` et Netlify (équipe aho-axel5) seulement avec l'accord d'Axel.
- Langues `fr`, `ar`, `en` ; adresses `/{lang}/{page}` ; `<html lang>` et `dir="rtl"` pour `ar` ; `hreflang` réciproques + `x-default` → `/fr/`.
- Les 7 pages, mêmes slugs dans les 3 langues : `''` (accueil), `cooperative`, `huiles`, `tracabilite`, `qualite`, `export`, `contact`.
- Coopérative, lots, analyses, certifications : FICTIFS, « Démonstration — coopérative et données fictives » sur chaque page et chaque PDF ; aucun vrai label, logo ou organisme certificateur nommé comme ayant certifié.
- Huile vierge extra : acidité ≤ 0,8 % ; vierge : ≤ 2,0 % (définitions du Conseil oléicole international) ; les données respectent ces seuils.
- Aucune requête hors du site (polices hébergées, pas de carte ni de traceur externes).
- Téléchargements (polices, photos Commons) : liste soumise à Axel AVANT de télécharger.
- L'arabe est relu par Axel ou un arabophone avant la mise en ligne (point d'arrêt, Tâche 8).
- Commit seulement si `npm test` (et `npx playwright test` quand il existe) sort en code 0.

## Review Focus

1. **Texte mêlé dans une page arabe** (« 0,3 % », « 5 L », « OL-2026-03 », adresses) : chaque nombre, unité et code est isolé (`<bdi>` ou `dir="ltr"`) pour ne pas s'inverser. → Tâche 3.
2. **Numéro de lot tapé en minuscules, avec des espaces, ou inconnu** : normalisé (« ol 2026 03 » → `OL-2026-03`) ; inconnu → message clair et lien vers la liste, jamais une page vide. → Tâche 4.
3. **Changer de langue sur une page de lot ou une page interne** : on reste sur la même page (le même lot), pas l'accueil. → Tâche 3.
4. **Petit écran (320 px)** : aucun défilement horizontal, dans les 3 langues. → Tâche 7.
5. **Demande de cotation avec accents, arabe ou « 1 200 »** : le message composé (mailto et WhatsApp) garde tout à l'identique ; un volume illisible est signalé, jamais deviné. → Tâche 5.

---

### Task 1: Le squelette trilingue et ses tests

**Files:** `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `src/i18n.ts`, `src/layouts/Site.astro`, `src/pages/index.astro`, `src/pages/[lang]/index.astro` + les 6 autres pages en squelette, `test/site.test.ts`, `test/lire-dist.ts`

**Interfaces — Produces:**
```ts
// src/i18n.ts
export const LANGS = ['fr', 'ar', 'en'] as const; export type Lang = (typeof LANGS)[number];
export const PAGES = ['', 'cooperative', 'huiles', 'tracabilite', 'qualite', 'export', 'contact'] as const; export type Page = (typeof PAGES)[number];
export const dir = (l: Lang) => (l === 'ar' ? 'rtl' : 'ltr');
export const url = (l: Lang, p: Page | string) => `/${l}/${p ? p + '/' : ''}`;
// test/lire-dist.ts
export function page(chemin: string): HTMLElement   // node-html-parser sur dist/<chemin>/index.html
export function toutesLesPages(): string[]          // chemins de tous les index.html de dist
```
- [ ] Scaffold (copie de la config i18n de `vitrines/boutique/astro.config.mjs`, `site: 'https://cooperative-demo.netlify.app'`) ; `npm i astro` ; `npm i -D vitest node-html-parser typescript @playwright/test`.
- [ ] **Tests (échouent d'abord)** `test/site.test.ts`, après `astro build` dans un `beforeAll` : pour chaque `l` et chaque `p` de PAGES, `dist/{l}/{p}/index.html` existe ; `<html lang=l>` ; `dir="rtl"` si `ar` sinon `ltr` ; 4 balises `link[rel=alternate][hreflang]` (fr, ar, en, x-default) qui pointent les 3 versions de LA MÊME page ; `canonical` = sa propre adresse ; `/` redirige vers `/fr/` ; le bandeau « Démonstration — coopérative et données fictives » est présent.
- [ ] Implémenter `Site.astro` (head : title, description, canonical, hreflang, lien de langue vers la même page) → PASS → commit.

### Task 2: Le contenu typé et les données

**Files:** `src/contenu/type.ts`, `src/contenu/{fr,ar,en}.ts`, `src/donnees/huiles.ts`, `src/donnees/lots.ts`, `src/donnees/cooperative.ts`, `test/donnees.test.ts`

**Interfaces — Produces:**
```ts
type Huile = { id: 'precoce' | 'classique' | 'bio' | 'vierge'; categorie: 'vierge-extra' | 'vierge'; variete: 'picholine marocaine';
  acidMax: number; conditionnements: { litres: number; type: 'bouteille' | 'bidon' | 'cubi' | 'fût' }[]; moqLitres: number };
type Lot = { numero: string /* OL-AAAA-NN */; huile: Huile['id']; parcelle: string; recolte: [string, string]; trituration: string;
  acidite: number; peroxydes: number; k232: number; k270: number; polyphenols: number; litres: number };
export type Contenu = { meta: Record<Page, { titre: string; description: string }>; nav: Record<Page, string>; /* … textes des pages */ };
export const contenu: Record<Lang, Contenu>;
export function lot(numero: string): Lot | undefined; export function normaliserLot(saisie: string): string | null;
```
- [ ] **Tests** : 4 huiles, 8 lots ; chaque lot pointe une huile existante ; numéros uniques au format `OL-AAAA-NN` ; vierge extra → acidité ≤ 0,8, peroxydes ≤ 20, K232 ≤ 2,50, K270 ≤ 0,22 ; vierge → acidité ≤ 2,0 (seuils COI) ; aucune chaîne vide dans les 3 contenus ; `normaliserLot(' ol 2026 03 ')` = `'OL-2026-03'`, `normaliserLot('xyz')` = `null`.
- [ ] Rédiger les 3 contenus (l'arabe en arabe standard moderne, pas traduit mot à mot) ; nom de la coopérative fictif vérifié sans homonyme (recherche web) → PASS → commit.

### Task 3: Les sept pages

**Files:** `src/pages/[lang]/*.astro`, `src/composants/*.astro`, `test/pages.test.ts`
- [ ] **Tests** : chaque page a un seul `h1`, son titre et sa description propres à la langue ; le catalogue liste les 4 huiles ; Export liste conditionnements et quantité minimale ; données structurées JSON-LD `Organization` (accueil) et `Product` (huiles) valides (JSON qui se parse, `@type` attendu) ; `sitemap.xml` liste les 21 adresses ; sur les pages `ar`, chaque nombre, unité et numéro de lot est dans un `bdi` ou `[dir=ltr]` (Review 1) ; le lien de langue d'une page mène à la même page dans l'autre langue (Review 3) ; aucun lien interne cassé (tous les `href` internes existent dans dist).
- [ ] Implémenter (structure seulement, le style vient en Tâche 7) → PASS → commit.

### Task 4: La traçabilité par lot et les QR codes

**Files:** `src/pages/[lang]/tracabilite/[lot].astro`, `src/lib/qr.ts`, `src/scripts/chercher-lot.ts`, `test/tracabilite.test.ts`, `test/e2e/lot.spec.ts`

**Interfaces — Produces:** `qrSvg(texte: string): string` (SVG du QR, via `qrcode`) ; `qrMatrice(texte: string): boolean[][]`.
- [ ] **Tests** : une page par lot et par langue (24) avec parcelle, variété, récolte, trituration, acidité et analyses ; le QR de chaque lot, décodé par `jsqr` à partir de `qrMatrice` rendue en pixels, donne exactement `https://cooperative-demo.netlify.app/en/tracabilite/OL-AAAA-NN/` ; e2e : saisir « ol 2026 03 » mène au lot ; « ZZZ » affiche « lot introuvable » et la liste (Review 2) ; changer de langue sur un lot garde le lot (Review 3).
- [ ] Implémenter → PASS → commit.

### Task 5: La demande de cotation

**Files:** `src/lib/demande.ts`, `src/composants/Demande.astro`, `src/scripts/demande.ts`, `test/demande.test.ts`, `test/e2e/demande.spec.ts`

**Interfaces — Produces:**
```ts
type Saisie = { huile: Huile['id']; conditionnement: string; volumeLitres: string; pays: string; societe: string; nom: string; email: string; message: string };
function lireVolume(s: string): number | null;                // « 1 200 », « 1200 », « 1,5 » (milliers de litres non) → litres entiers ; sinon null
function valider(s: Saisie, l: Lang): Record<string, string>;  // messages d'erreur par champ, dans la langue
function composer(s: Saisie, l: Lang): { sujet: string; corps: string; mailto: string; whatsapp: string };
```
- [ ] **Tests** : `lireVolume('1 200')` = 1200, `('1200')` = 1200, `('abc')` = null, `('0')` = null ; volume sous la quantité minimale de l'huile → erreur qui la cite ; courriel mal formé → erreur ; `composer` contient chaque champ saisi à l'identique, libellés dans la langue de la page ; un texte arabe et des accents survivent à `decodeURIComponent` du mailto et du lien wa.me (Review 5) ; e2e : 3 étapes, retour arrière sans perte, bouton final désactivé tant qu'une erreur reste.
- [ ] Implémenter (formulaire en 3 étapes ; sans JavaScript, il reste un formulaire simple qui compose le mailto) → PASS → commit.

### Task 6: Les fiches techniques PDF

**Files:** `src/lib/fiche.ts`, `scripts/fiches.ts` (lancé avant `astro build`), `public/fiches/` (produit), `test/fiche.test.ts`
- [ ] Ruling attendu : fiches en **français et anglais** (langues du commerce d'export) ; la page arabe renvoie vers elles en le disant (pdf-lib ne met pas en forme l'arabe).
- [ ] **Tests** : 4 huiles × 2 langues = 8 PDF ; chaque PDF, relu par pdfjs, contient le nom de l'huile, la catégorie, l'acidité maximale, les conditionnements et la mention de démonstration ; liens des pages vers les fiches tous valides.
- [ ] Implémenter → PASS → commit.

### Task 7: L'univers visuel (passe de design d'abord)

**Files:** `PRODUCT.md`, `DESIGN.md`, `.impeccable/design.json`, `src/styles/*.css`, `public/polices/`, `public/photos/`, `test/e2e/rendu.spec.ts`
- [ ] Passe impeccable (shape puis direction tirée au sort) avec PRODUCT.md ; montrer la direction à Axel avant de styler.
- [ ] **Soumettre à Axel la liste des téléchargements** (polices OFL dont une arabe, photos Commons avec licence et auteur) ; télécharger seulement après son accord ; crédits dans une page ou le pied.
- [ ] **Test** e2e à 320, 390 et 1440 px dans les 3 langues : `scrollWidth <= clientWidth` (Review 4) ; aucune requête hors du site pendant le parcours des 21 pages ; contrastes mesurés notés dans DESIGN.md ; détecteur impeccable sans constat.
- [ ] Styler toutes les pages ; captures relues ; revue de finition ; DESIGN.md écrit d'après le build → commit.

### Task 8: Relecture de l'arabe (point d'arrêt)

- [ ] Exporter tous les textes arabes dans `docs/relecture-ar.md` (avec le français en regard) ; **Axel ou un arabophone relit** ; appliquer ses corrections ; commit.

### Task 9: Mesures, README, mise en ligne

**Files:** `outils/muter.mjs`, `MESURES.md`, `README.md`, `netlify.toml`
- [ ] Mutations (au moins 10 : hreflang d'une langue faux, `dir` oublié, une page manquante dans une langue, seuil d'acidité relevé, lot pointant une huile inexistante, QR vers la mauvaise adresse, normalisation du lot cassée, volume « 1 200 » mal lu, champ oublié dans le message, mention de démonstration retirée d'un PDF) : toutes doivent faire échouer les tests.
- [ ] Lighthouse (performance, accessibilité, SEO) **si Axel accepte son installation** ; sinon, mesures équivalentes relevées avec Playwright (poids des pages, temps de chargement) et dit tel quel.
- [ ] MESURES.md (nombres tirés des tests), README (quoi, pour qui, résultats, limites) ; vérifier chaque chiffre.
- [ ] **Accord d'Axel**, puis dépôt public, Netlify `cooperative-demo` (ou libre), vérification en ligne (en-têtes, aucune requête hors du site, badge Netlify), fiche freelancer.ma avec couverture.
