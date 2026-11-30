# Démo n°8a — site d'une coopérative oléicole exportatrice (conception)

30/11/2026 · statut : **APPROUVÉ par Axel le 30/11/2026**

## 1. Intention

Démonstration pour le portfolio freelance : répondre aux offres de **site vitrine d'entreprise multilingue** (offre du
23/11 : site d'entreprise, version étrangère, client avec sa charte). Ce que les 4 vitrines existantes (une page, commerces
de quartier, langue changée par un bouton) ne montrent pas : **un vrai site de plusieurs pages, une adresse par langue,
l'arabe traité à part entière, une entreprise qui vend à des professionnels.** Choix d'Axel (30/11) : faire le secteur C
(coopérative) puis le A (transport) ; huile d'olive ; public laissé à mon choix → **acheteurs professionnels étrangers**.

## 2. Pour qui

**Visiteur principal :** un acheteur professionnel à l'étranger (importateur, distributeur, épicerie fine, chef de
rayon) qui cherche une huile d'olive marocaine fiable. Il juge en 2 minutes : qualité prouvée (analyses, certifications),
capacité (volumes, conditionnements, délais), sérieux (traçabilité, contact clair). Il lit en anglais ou en français.
**Visiteurs secondaires :** partenaires et institutions marocains (en arabe et en français), presse.
**Client type d'Axel :** une coopérative ou une PME marocaine qui veut un site sérieux en plusieurs langues.

## 3. Objectifs

1. **Six pages et plus, dans trois langues** (`/fr/…`, `/ar/…`, `/en/…`) : Accueil, La coopérative, Nos huiles (catalogue
   professionnel), Traçabilité, Qualité et certifications, Export (conditions, conditionnements, logistique), Contact.
2. **L'arabe à part entière** : mise en page de droite à gauche, typographie arabe soignée, chiffres et unités corrects,
   pas une traduction automatique (textes rédigés, relus avec les règles d'écriture arabes).
3. **Bien référencé** : balises `hreflang`, une adresse par langue, plan du site, titres et descriptions par page et par
   langue, données structurées (Organization, Product).
4. **La signature : la traçabilité par lot.** Chaque bouteille porte un numéro de lot (et un QR code) ; la page
   Traçabilité montre pour ce lot la parcelle, la variété, les dates de récolte et de trituration, l'acidité et les
   analyses, la certification. Démontre une compétence (données → pages) que les sites vitrines n'ont pas.
5. **Demande de cotation ou d'échantillon** : formulaire en plusieurs étapes (produit, conditionnement, volume, pays,
   contact) qui compose un courriel ou un message WhatsApp prêt à envoyer, sans serveur.
6. **Fiche technique téléchargeable** par huile (PDF), comme l'attend un acheteur.

## 4. Non-objectifs (v1)

Vente en ligne, comptes, espace client, outil d'édition des textes (v2 possible), vraie certification ou vraies analyses.

## 5. Anti-objectifs

- **Inventer de fausses preuves présentées comme vraies** : la coopérative, les lots, les analyses et les certifications
  sont fictifs, et c'est écrit sur chaque page (« démonstration ») ; aucun vrai organisme certificateur n'est présenté
  comme ayant certifié quoi que ce soit, aucun vrai logo de label.
- Imiter une vraie coopérative ou une vraie marque.
- Un arabe traduit mot à mot ou une mise en page de droite à gauche cassée.
- Le cliché « argan, coopérative de femmes, photo de chèvres dans l'arganier ».
- Une ressemblance avec Dar Hdiya ou les autres vitrines : univers visuel unique.

## 6. Contraintes

- **Astro** (statique, comme Dar Hdiya), contenu dans des fichiers par langue ; hébergement Netlify (équipe aho-axel5),
  dépôt `Yoh5/vitrine-cooperative`, publication avec l'accord d'Axel.
- Aucune requête vers un tiers (polices hébergées, pas de carte externe, pas de traceur).
- Photos : Wikimedia Commons sous licence libre, auteurs crédités (comme Dar Zellige), ou illustrations faites pour.
- Passe de design obligatoire (impeccable + ui-ux-pro-max), palette tirée du sujet, contrastes mesurés, mobile et bureau.

## 7. Démarches envisagées

| | voie | pour | contre |
|---|---|---|---|
| **1 (retenue)** | site statique Astro, une adresse par page et par langue | référencement, vitesse, hébergement gratuit, textes dans des fichiers | pas d'édition par le client sans passer par les fichiers |
| 2 | application d'une seule page (comme Souche) | même pile que Souche | mauvais référencement : écartée |
| 3 | statique + outil d'édition (CMS) | le client modifie lui-même | comptes et configuration : gardé pour une v2 |

## 8. La preuve

- Tests automatiques : chaque page existe dans les 3 langues, les `hreflang` se répondent, aucun lien cassé, `dir="rtl"`
  sur l'arabe, aucune requête hors du site, contrastes mesurés.
- Traçabilité : chaque lot des données a sa page, chaque QR code pointe sur la bonne page (test qui décode les QR).
- Formulaire de cotation : le message composé contient exactement ce qui a été saisi, dans la langue de la page.
- Lighthouse (performance, accessibilité, SEO) relevé dans MESURES.md.

## 9. Décidé par moi (à corriger)

- **Coopérative fictive** dans une région oléicole réelle (Meknès ou Haouz, à choisir pour la variété *picholine
  marocaine*), nom fictif sans homonyme connu (vérifié avant usage).
- **4 huiles** au catalogue (vierge extra de récolte précoce, vierge extra classique, bio, vierge), 6 à 8 lots fictifs.
- Arabe : texte rédigé par moi en arabe standard moderne ; **Axel ou un arabophone relit avant la mise en ligne**.
- Univers visuel : à déterminer par la passe de design (piste du sujet : la récolte, le moulin, l'étiquette de lot).

## 10. Fini quand

Tests et mesures au vert, relecture de l'arabe faite, accord d'Axel, en ligne, fiche freelancer.ma ajoutée.
