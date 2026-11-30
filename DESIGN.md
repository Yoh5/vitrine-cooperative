---
name: Coopérative Tazemmourt
description: Le dossier qualité qu'un acheteur ouvre avant de commander ; une seule couleur vive, réservée aux preuves.
colors:
  papier: "#F3F4EE"
  feuille: "#FFFFFF"
  encre: "#1C2016"
  gris: "#555B4C"
  filet: "#C9CCBD"
  preuve: "#4A5600"
  surligneur: "#E2EA7A"
  pale: "#ECEFD8"
  erreur: "#9B1C12"
typography:
  display:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 4.6vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "clamp(1.35rem, 2.4vw, 1.75rem)"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  label:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.12em"
rounded:
  aucun: "0"
spacing:
  pas: "clamp(16px, 4vw, 32px)"
  largeur: "1180px"
components:
  button-primary:
    backgroundColor: "{colors.encre}"
    textColor: "{colors.feuille}"
    rounded: "{rounded.aucun}"
    height: "48px"
    padding: "0 22px"
  button-primary-hover:
    backgroundColor: "{colors.preuve}"
  button-secondary:
    backgroundColor: "{colors.papier}"
    textColor: "{colors.encre}"
    height: "48px"
  bulletin:
    backgroundColor: "{colors.feuille}"
    textColor: "{colors.encre}"
    rounded: "{rounded.aucun}"
---

# Design System: Coopérative Tazemmourt

## Overview

**Creative North Star: "Le dossier qualité"**

Le site est ce qu'un acheteur professionnel ouvre avant de commander : un bulletin d'analyse posé sur la page, des
valeurs en grand à côté de leurs seuils, des numéros de lot, des filets de formulaire. La preuve vient avant la phrase :
sur l'accueil, le bulletin du dernier lot occupe la moitié du premier écran. Les photos de récolte sont imprimées en deux
tons, dans l'encre du document. Trois langues de même rang ; l'arabe se compose de droite à gauche dans la même famille
(Readex Pro), et chaque nombre, unité ou code de lot y est isolé pour ne pas s'inverser.

**Key Characteristics:**
- Une seule couleur vive (vert de l'huile fraîche), réservée aux preuves : valeurs d'analyse, numéros de lot, jauges, tampon.
- Angles droits partout : c'est un document, pas une carte.
- Le bulletin d'analyse est le composant central, réutilisé sur l'accueil et sur chaque page de lot.

## Colors

### Primary
- **Vert preuve** (#4A5600) : texte des valeurs et des lots, jauges, tampon, filet de navigation active. 8,0:1 sur la feuille.
- **Surligneur** (#E2EA7A) : posé sous une preuve, comme un surligneur sur un bulletin. Encre dessus 12,9:1.

### Neutral
- **Encre** (#1C2016) : texte, cadres du bulletin, boutons. 16,6:1 sur la feuille, 15,0:1 sur le papier.
- **Gris** (#555B4C) : texte secondaire, libellés. 7,0:1 sur la feuille, 6,4:1 sur le papier.
- **Papier** (#F3F4EE) : sol de la page. **Feuille** (#FFFFFF) : bulletins, cartes, formulaires.
- **Filet** (#C9CCBD) : séparateurs. **Pâle** (#ECEFD8) : fond des photos pendant leur chargement et piste des jauges.
- **Erreur** (#9B1C12) : messages d'erreur du formulaire. 8,2:1.

### Named Rules
**La règle de la preuve.** Le vert n'apparaît que sur ce qui se vérifie (mesure, lot, seuil). Jamais en décoration.

## Typography

**Police :** Readex Pro (OFL), une seule famille pour le latin et l'arabe, hébergée en deux sous-ensembles (≈ 48 Ko chacun).
Chiffres tabulaires partout. En arabe : interlignage 1,75, aucune approche négative.

### Hierarchy
- **Display** (600, clamp 2,1–3,5 rem, 1,08) : titre de page, 20 caractères de large au plus.
- **Headline** (600, clamp 1,35–1,75 rem) : titres de section ; numéro de lot dans le bulletin (jusqu'à 2,1 rem).
- **Body** (400, 17 px, 1,6) : texte courant, 68 caractères de large au plus.
- **Label** (600, 12 px, capitales espacées en latin) : en-tête du bulletin, tampon.

## Layout

Colonne de 1 180 px au plus, marge fluide clamp(16–32 px). Accueil : deux colonnes (texte | bulletin) au-delà de
860 px, une colonne en dessous. Sous 560 px, chaque mesure passe sur deux lignes (nom, puis valeur et seuil) ; les jauges
disparaissent, la valeur et le seuil restent. Testé sans débordement à 320, 390 et 1 440 px dans les trois langues.
Propriétés logiques partout (inline/block) : la mise en page se retourne d'elle-même en arabe.

## Elevation & Depth

Plat, sauf le bulletin : cadre d'encre de 1 px et une ombre portée douce (0 18px 40px -24px) qui le pose sur le papier.

## Shapes

Aucun arrondi. Cadres d'encre de 1 px, filets de 1 px, filet supérieur de 3 px sur les cartes du catalogue. Le tampon est
le seul élément incliné (-6°, +6° en arabe).

## Components

- **Bulletin d'analyse** : en-tête (type, lot, huile, trituration, parcelle), tableau valeur | jauge | seuil, pied avec QR,
  tampon et mention de démonstration.
- **Tableau des lots** : comme un tableau de départs, du plus récent au plus ancien : lot, huile, trituration, acidité.
- **Photo** : en couleur (le produit est un aliment : le vert des olives dit la fraîcheur), saturation un peu baissée pour que les quatre photographes partagent un ton ; légende avec auteur et licence, détail sur la page Crédits.
- **Formulaire de cotation** : trois étapes, indicateur souligné de vert, boutons d'encre, envoi désactivé tant qu'une erreur reste.

## Do's and Don'ts

- **Do** montrer une mesure avec son seuil, jamais seule.
- **Do** isoler tout nombre, unité ou code dans un texte arabe (`<bdi>`, ou FSI…PDI dans une liste déroulante).
- **Don't** utiliser le vert pour décorer ; **don't** arrondir les angles ; **don't** présenter une photo d'ailleurs comme
  celle de la coopérative (la photo du moulin, prise en Grèce, est légendée « photo d'illustration »).
