# Mesures — Coopérative Tazemmourt (démonstration, 30/11/2026)

Tout se relance : `npm run verifier` (types + 138 tests, le site est reconstruit avant), `npx playwright test`
(9 parcours dans Edge, aucun navigateur téléchargé), `node outils/muter.mjs` (mutations).

## 1. Le site multilingue

| vérification | résultat |
|---|---|
| pages | 7 pages × 3 langues = 21, plus 24 pages de lot et 3 pages de crédits ; 49 pages construites |
| langue et sens | `<html lang>` juste partout ; `dir="rtl"` sur les 21 pages arabes de base et les 8 pages de lot arabes |
| hreflang | sur les 21 pages : les 3 versions de la même page + `x-default`, réciproques ; adresse canonique propre |
| sélecteur de langue | mène à la même page (et au même lot) dans l'autre langue |
| référencement | titre et description propres à chaque page et chaque langue ; plan du site (21 pages + 24 pages de lot, avec leurs versions) ; données structurées `Organization` et 4 `Product` |
| liens | aucun lien interne cassé (toutes les pages parcourues) |
| arabe | tout nombre, unité ou code de lot isolé (`<bdi>`, ou FSI…PDI dans les listes déroulantes) ; contrôlé sur toutes les pages arabes |

## 2. Données et traçabilité

- 4 huiles, 8 lots ; chaque lot sous les seuils de la norme commerciale du Conseil oléicole international pour sa
  catégorie (acidité, peroxydes, K232, K270) et sous l'acidité garantie de son huile.
- Les 8 QR codes, rendus en pixels et décodés par `jsqr`, donnent exactement l'adresse de leur lot.
- Numéro tapé à la va-vite (« ol 2026 03 ») → le bon lot ; numéro inconnu → message clair, la liste reste affichée.

## 3. Demande de cotation et fiches

- Volume lu strictement (« 1 200 » oui, « 1,5 » / « 0 » / texte non) ; quantité minimale de chaque huile vérifiée ;
  courriel vérifié ; trois étapes, retour arrière sans perte ; envoi bloqué tant qu'il reste une erreur.
- Le message composé (courriel et WhatsApp) contient chaque champ saisi à l'identique, accents et arabe compris.
- 8 fiches techniques PDF (4 huiles × français, anglais), relues par pdf.js : nom, catégorie, acidité garantie,
  quantité minimale, mention de démonstration.

## 4. Rendu

- Aucun débordement horizontal à 320, 390 et 1 440 px, sur toutes les pages, dans les 3 langues.
- Aucune requête hors du site (polices et photos hébergées).
- Contrastes (WCAG) : encre 16,6:1 sur la feuille ; texte secondaire 7,0:1 ; vert des preuves 8,0:1 ; erreurs 8,2:1.
- Détecteur de design : 0 constat.

| page (premier chargement, sans cache, 390 px) | poids | requêtes |
|---|---|---|
| accueil (fr, ar) | 159 à 206 Ko selon la mesure (image chargée en différé) | 6 |
| catalogue (en) | 207 Ko | 6 |
| traçabilité, lot, qualité | 98 à 100 Ko | 4 à 7 |
| contact | 110 Ko | 7 |

Temps de chargement relevés sur un serveur local (27 à 100 ms) : **ne représentent pas un vrai réseau.** Lighthouse n'a
pas été installé ; ces mesures Edge le remplacent.

## 5. Mutations : 13 / 13 tuées

Chaque défaut est injecté seul ; `npm run verifier` doit échouer (détail : `outils/mutations.md`) : hreflang faux, arabe
de gauche à droite, page absente dans une langue, acidité garantie au-dessus du seuil, lot sans huile, QR vers la
mauvaise adresse, numéro de lot non complété, volume nul accepté, quantité minimale ignorée, pays oublié dans le message,
mention de démonstration retirée des PDF, nombres non isolés en arabe, plan du site sans l'arabe.

## 5 bis. Relecture indépendante (30/11) et vérification de l'arabe

Un relecteur neuf a lu tout le code : 0 critique, 6 importants, 11 mineurs. Corrigés, chacun avec un test vu rouge puis
vert (`test/revue.test.ts`, parcours sans JavaScript) : formulaire impossible à envoyer sans JavaScript ; exemple anglais
« 1,200 » refusé par le contrôle ; chiffres arabes-indiens du clavier arabe refusés ; lien WhatsApp vers un numéro
inventé qui pouvait appartenir à quelqu'un (désormais sans destinataire) ; double barre oblique dans les données
structurées ; alertes relues à chaque touche ; pas de page 404 (ajoutée, trilingue, rattrape « ol-2026-03 » dans
l'adresse). Mineurs corrigés : focus après « Précédent », tampon « Démonstration » au lieu de « Qualité », toutes les photos
légendées « photo d'illustration », variété traduite en anglais, isolement des nombres plus robuste. Restent : liste des
conditionnements non filtrée par huile, recherche de lot sans JavaScript, page racine sans choix de langue.

**Arabe (personne ne le lisant dans l'équipe) :** trois contrôles indépendants de l'auteur.
1. Traduction retour par deux autres modèles (Qwen, DeepSeek ; 0,006 $), sans voir le français : sens conforme ;
   naturel moyen 4,85 et 4,97 sur 5 ; 8 textes signalés, jamais par les deux. 5 signalements rejetés après vérification
   (ex. « أربعة زيوت » est correct, « زيت » étant masculin ; « بكر » est le terme normalisé), 4 améliorations appliquées.
2. LanguageTool (règles arabes) : 76 remarques, presque toutes des noms propres ou termes techniques hors dictionnaire et
   trois règles mal appliquées ; une convention retenue et appliquée partout (tanwîn sur la lettre : « صحيحًا »).
3. Limite : ce n'est pas la relecture d'un arabophone. À faire relire avant tout usage réel.

## 6. Ce que les tests ont attrapé pendant la construction

- Noms de parcelles restés en français sur les pages arabes et anglaises ; puis une conversion arrêtée à mi-chemin
  (identifiants bruts affichés) — attrapée en relisant, puis par la vérification des types ajoutée ensuite.
- Nombres non isolés : l'étiquette « 232 nanomètres », les conditionnements de la liste déroulante, les crédits photo.
- **En ligne seulement :** Netlify sert les adresses de page en minuscules ; `/OL-2026-03/` partait en redirection 301,
  donc canoniques, hreflang et plan du site pointaient vers une adresse redirigée. Adresses de lot passées en minuscules,
  et un test refuse désormais toute majuscule dans une adresse de page.
- À 320 px, les tableaux de mesures débordaient ; sur téléphone, le tableau des lots héritait du style des cartes.

## 7. Limites

- **L'arabe est rédigé par moi et vérifié par deux modèles et un correcteur, mais pas relu par un arabophone** (`docs/relecture-ar.md`).
- Fiches techniques en français et en anglais seulement (la bibliothèque PDF ne met pas l'arabe en forme ; la page arabe le dit).
- Coopérative, lots, analyses, laboratoire et certifications fictifs ; aucun vrai label ni organisme. La photo du moulin
  a été prise en Grèce (« photo d'illustration »).
- Pas d'envoi de formulaire côté serveur : le message s'ouvre dans la messagerie ou WhatsApp du visiteur.
