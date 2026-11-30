import type { Page } from '../i18n';
import type { Conditionnement, Huile, HuileId, ParcelleId } from '../donnees';

type Bloc = { titre: string; texte: string };

/** Un seul type pour les trois langues : un texte manquant dans une langue est une erreur de compilation. */
export type Contenu = {
  nom: string; demo: string; navigation: string; langues: string;
  menu: [Page, string][];
  titres: Record<Page, string>;
  meta: Record<Page, { titre: string; description: string }>;
  parcelles: Record<ParcelleId, string>;
  huiles: Record<HuileId, { nom: string; description: string; gout: string; usage: string }>;
  libelles: {
    categorie: Record<Huile['categorie'], string>;
    conditionnement: Record<Conditionnement['type'], string>;
    variete: string; acidMax: string; moq: string; litres: string; hectares: string;
    acidite: string; peroxydes: string; k232: string; k270: string; polyphenols: string;
    parcelle: string; recolte: string; trituration: string; volumeLot: string;
    fiche: string; voirLot: string; demander: string; numeroLot: string; chercher: string;
    lotIntrouvable: string; tousLesLots: string; du: string; au: string;
    bulletin: string; seuil: string; dernierLot: string; verifierLot: string; illustration: string;
    credits: string; creditsIntro: string; licence: string; source: string; modifiee: string;
    photos: Record<'recolte' | 'oliveraie' | 'branche' | 'moulin', string>;
    membres: string; tonnes: string; temperature: string;
  };
  formulaire: {
    etapes: [string, string, string];
    champs: { huile: string; conditionnement: string; volumeLitres: string; pays: string; societe: string; nom: string; email: string; message: string };
    suivant: string; precedent: string; envoyerCourriel: string; envoyerWhatsapp: string; objet: string; introCorps: string;
    erreurs: { volume: string; moq: string; email: string; requis: string };
  };
  pages: {
    accueil: { accroche: string; intro: string; arguments: Bloc[]; appel: string };
    cooperative: { intro: string; sections: Bloc[] };
    huiles: { intro: string };
    tracabilite: { intro: string; aide: string };
    qualite: { intro: string; analyses: Record<'acidite' | 'peroxydes' | 'k232' | 'k270' | 'polyphenols', string>; seuils: string; note: string };
    export: { intro: string; sections: Bloc[]; echantillons: string };
    contact: { intro: string; adresse: string; horaires: string; ecrire: string };
  };
};
