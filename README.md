# Coopérative Tazemmourt — site d'entreprise en trois langues (démonstration)

Le site d'une coopérative oléicole **fictive** de la région de Meknès qui vend son huile d'olive à l'export. Il s'adresse
aux **acheteurs professionnels étrangers** (importateurs, distributeurs, épiceries fines), en **français, arabe et anglais**.

- **Un vrai site à plusieurs pages, une adresse par langue** (`/fr/…`, `/ar/…`, `/en/…`), avec les balises qui disent
  à Google quelle version montrer, un plan du site et des données structurées.
- **L'arabe à part entière** : mise en page de droite à gauche, police arabe soignée, nombres qui ne s'inversent pas.
- **La traçabilité par lot** : le numéro ou le QR code d'une bouteille mène à sa parcelle, à ses dates de récolte et de
  trituration, et à son bulletin d'analyse.
- **La demande de cotation en trois étapes**, qui prépare un courriel ou un message WhatsApp, et des **fiches techniques PDF**.

## Résultats (détail et commandes dans [MESURES.md](MESURES.md))

- 50 pages construites (dont une page 404 trilingue) ; 138 tests et 9 parcours dans un vrai navigateur passent.
- Les 8 QR codes décodés par test mènent au bon lot ; chaque lot respecte les seuils du Conseil oléicole international.
- **13 / 13 erreurs injectées** (hreflang faux, arabe de gauche à droite, QR vers la mauvaise adresse…) font échouer les tests.
- Aucun débordement à 320, 390 et 1 440 px ; aucune requête hors du site ; 98 à 207 Ko par page au premier chargement.
- Arabe vérifié par traduction retour (deux modèles) et par un correcteur arabe ; pas encore par un arabophone.

## Limites

Données fictives (coopérative, lots, analyses, certifications) ; arabe vérifié par outils mais **pas encore relu par un arabophone** ; fiches
PDF en français et en anglais seulement ; pas d'envoi côté serveur.

## Lancer

```bash
npm install
npm run dev          # http://localhost:4321/fr/
npm run verifier     # types + 138 tests (construit le site)
npx playwright test  # 9 parcours dans Edge (déjà installé)
node outils/muter.mjs
```

Astro 7, TypeScript, pdf-lib (MIT), qrcode (MIT). Police Readex Pro (OFL). Photos : Wikimedia Commons, voir la page
Crédits. Conception : `docs/2026-11-30-cooperative-huile-design.md` ; système visuel : `DESIGN.md`.
