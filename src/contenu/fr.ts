import type { Contenu } from './type';

export const fr: Contenu = {
  nom: 'Coopérative Tazemmourt',
  demo: 'Démonstration — coopérative et données fictives.',
  navigation: 'Navigation principale',
  langues: 'Autres langues',
  menu: [['cooperative', 'La coopérative'], ['huiles', 'Nos huiles'], ['tracabilite', 'Traçabilité'], ['qualite', 'Qualité'], ['export', 'Export'], ['contact', 'Contact']],
  titres: { '': 'Accueil', cooperative: 'La coopérative', huiles: 'Nos huiles', tracabilite: 'Traçabilité', qualite: 'Qualité', export: 'Export', contact: 'Contact' },
  meta: {
    '': { titre: 'Coopérative Tazemmourt — huile d\'olive vierge extra du Saïss, pour l\'export', description: 'Huiles d\'olive vierge extra de picholine marocaine, chaque lot analysé et traçable jusqu\'à la parcelle. Démonstration : coopérative fictive.' },
    cooperative: { titre: 'La coopérative — Tazemmourt', description: 'Une coopérative oléicole du Saïss : ses membres, ses vergers et son moulin à froid. Démonstration.' },
    huiles: { titre: 'Nos huiles — catalogue professionnel', description: 'Quatre huiles d\'olive pour l\'export : catégorie, acidité garantie, conditionnements, quantité minimale et fiche technique.' },
    tracabilite: { titre: 'Traçabilité par lot — Tazemmourt', description: 'Le numéro de lot de chaque bouteille mène à sa parcelle, à ses dates de récolte et de trituration, et à ses analyses.' },
    qualite: { titre: 'Qualité et analyses — Tazemmourt', description: 'Acidité, peroxydes, absorbance K232 et K270, polyphénols : ce que mesure chaque analyse, et les seuils que respectent nos huiles.' },
    export: { titre: 'Export — conditions et logistique', description: 'Conditionnements, quantités minimales, incoterms, délais, documents d\'export et échantillons.' },
    contact: { titre: 'Contact et demande de cotation — Tazemmourt', description: 'Demandez une cotation ou un échantillon en trois étapes ; réponse sous deux jours ouvrés.' },
  },
  huiles: {
    precoce: { nom: 'Récolte précoce', description: 'Olives cueillies vertes, début octobre, triturées dans les heures qui suivent.', gout: 'Herbe coupée, artichaut, amertume franche, piquant persistant.', usage: 'Finition à cru, épicerie fine, coffrets.' },
    classique: { nom: 'Vierge extra du Saïss', description: 'L\'huile de la pleine récolte, équilibrée et régulière d\'un lot à l\'autre.', gout: 'Fruité vert moyen, amande, tomate, amertume légère.', usage: 'Distribution, restauration, marques de distributeur.' },
    bio: { nom: 'Vierge extra biologique', description: 'Issue de vergers conduits en agriculture biologique (certification fictive, démonstration).', gout: 'Fruité mûr, pomme, notes florales, douceur.', usage: 'Rayons bio, épiceries spécialisées.' },
    vierge: { nom: 'Vierge', description: 'Fin de campagne, pour la cuisine et l\'industrie agroalimentaire.', gout: 'Fruité mûr, rond, sans amertume marquée.', usage: 'Cuisson, conserverie, industrie.' },
  },
  parcelles: { nord: 'Verger du Nord', saiss: 'Plateau du Saïss', oued: "Vergers de l'oued", est: 'Coteau est' },
  libelles: {
    categorie: { 'vierge-extra': 'Vierge extra', vierge: 'Vierge' },
    conditionnement: { bouteille: 'bouteille', bidon: 'bidon', cubi: 'cubi', fut: 'fût' },
    variete: 'Variété', acidMax: 'Acidité garantie', moq: 'Quantité minimale', litres: 'L', hectares: 'ha',
    acidite: 'Acidité', peroxydes: 'Indice de peroxydes', k232: 'Absorbance K232', k270: 'Absorbance K270', polyphenols: 'Polyphénols',
    parcelle: 'Parcelle', recolte: 'Récolte', trituration: 'Trituration', volumeLot: 'Volume du lot',
    fiche: 'Fiche technique (PDF)', voirLot: 'Voir le lot', demander: 'Demander une cotation', numeroLot: 'Numéro de lot',
    chercher: 'Retrouver le lot', lotIntrouvable: 'Ce numéro de lot est introuvable. Vérifiez-le sur l\'étiquette, ou choisissez dans la liste.',
    tousLesLots: 'Tous les lots', du: 'du', au: 'au',
    membres: 'membres', tonnes: 'tonnes par an', temperature: 'trituration à moins de',
  },
  formulaire: {
    etapes: ['Le produit', 'Votre besoin', 'Vos coordonnées'],
    champs: { huile: 'Huile', conditionnement: 'Conditionnement', volumeLitres: 'Volume (litres)', pays: 'Pays de livraison', societe: 'Société', nom: 'Nom', email: 'Courriel', message: 'Message' },
    suivant: 'Suivant', precedent: 'Précédent', envoyerCourriel: 'Envoyer par courriel', envoyerWhatsapp: 'Envoyer par WhatsApp',
    objet: 'Demande de cotation', introCorps: 'Bonjour, voici ma demande de cotation :',
    erreurs: { volume: 'Indiquez un nombre entier de litres (par exemple 1 200).', moq: 'Quantité minimale pour cette huile : {moq} L.', email: 'Indiquez une adresse de courriel valide.', requis: 'Ce champ est nécessaire.' },
  },
  pages: {
    accueil: {
      accroche: 'L\'huile d\'olive du Saïss, prouvée lot par lot.',
      intro: 'Une coopérative oléicole de la région de Meknès : picholine marocaine, moulin à froid, et pour chaque lot, ses analyses et sa parcelle, à la disposition de l\'acheteur.',
      arguments: [
        { titre: 'Chaque lot est traçable', texte: 'Le numéro imprimé sur la bouteille ou le fût mène à la parcelle, aux dates de récolte et de trituration, et au bulletin d\'analyse.' },
        { titre: 'Des analyses, pas des promesses', texte: 'Acidité, peroxydes, K232, K270 et polyphénols, mesurés sur chaque lot et publiés.' },
        { titre: 'Pensé pour l\'export', texte: 'Bouteilles, bidons, cubis ou fûts ; quantités minimales claires ; échantillons sur demande.' },
      ],
      appel: 'Demander une cotation',
    },
    cooperative: {
      intro: 'Tazemmourt — « l\'olivier » en amazigh — réunit des familles d\'oléiculteurs du plateau du Saïss autour d\'un même moulin.',
      sections: [
        { titre: 'Les membres', texte: 'Chaque membre apporte les olives de ses vergers ; la coopérative les presse, les analyse et les vend ensemble, au même prix pour une même qualité.' },
        { titre: 'Les vergers', texte: 'Des oliviers de picholine marocaine, en sec ou en irrigation d\'appoint, entre six cents et neuf cents mètres d\'altitude.' },
        { titre: 'Le moulin', texte: 'Un moulin en continu, à deux phases : les olives sont triturées dans la journée, et la pâte ne dépasse jamais la température indiquée ci-dessous.' },
      ],
    },
    huiles: { intro: 'Quatre huiles, une variété. Les prix dépendent du volume, du conditionnement et de l\'incoterm : demandez une cotation.' },
    tracabilite: {
      intro: 'Chaque bouteille, bidon ou fût porte un numéro de lot et un code QR. Saisissez le numéro, ou scannez le code, pour retrouver l\'histoire de l\'huile.',
      aide: 'Le numéro a la forme OL, l\'année de récolte, puis deux chiffres.',
    },
    qualite: {
      intro: 'Une huile vierge extra se définit par des mesures. Voici ce que chacune dit de l\'huile, et les seuils que nos lots respectent.',
      analyses: {
        acidite: 'La part d\'acides gras libres : plus elle est basse, plus les olives étaient saines et vite pressées.',
        peroxydes: 'L\'oxydation au début de sa vie : une huile fraîche et bien conservée reste basse.',
        k232: 'L\'absorbance de la lumière ultraviolette à 232 nanomètres : un signe d\'oxydation précoce.',
        k270: 'L\'absorbance à 270 nanomètres : un signe d\'oxydation avancée ou de raffinage.',
        polyphenols: 'Les antioxydants naturels de l\'olive, responsables de l\'amertume et du piquant.',
      },
      seuils: 'Seuils de la norme commerciale du Conseil oléicole international pour la catégorie vierge extra',
      note: 'Démonstration : les analyses et le laboratoire sont fictifs. Aucun organisme réel n\'a certifié ces huiles.',
    },
    export: {
      intro: 'Nous vendons aux importateurs, distributeurs et épiceries fines. Voici nos conditions habituelles.',
      sections: [
        { titre: 'Incoterms', texte: 'Départ coopérative (EXW) ou franco à bord (FOB) au port de Casablanca ou de Tanger Med ; autres conditions sur demande.' },
        { titre: 'Délais', texte: 'Trois à six semaines selon le conditionnement ; les fûts partent plus vite que les bouteilles étiquetées.' },
        { titre: 'Documents', texte: 'Facture, liste de colisage, certificat d\'origine, bulletin d\'analyse du lot et fiche technique.' },
        { titre: 'Marques de distributeur', texte: 'Nous embouteillons sous votre marque, à partir de la quantité minimale indiquée pour chaque huile.' },
      ],
      echantillons: 'Échantillons de 250 ml envoyés sous une semaine, avec le bulletin d\'analyse du lot.',
    },
    contact: {
      intro: 'Une question, une cotation, un échantillon : décrivez votre besoin, nous répondons sous deux jours ouvrés.',
      adresse: 'Coopérative Tazemmourt (fictive), région de Meknès, Maroc',
      horaires: 'Du lundi au vendredi, de 9 h à 17 h (heure du Maroc)',
      ecrire: 'Écrire directement',
    },
  },
};
