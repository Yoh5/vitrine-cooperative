import type { Contenu } from './type';

export const en: Contenu = {
  nom: 'Tazemmourt Cooperative',
  demo: 'Demonstration — fictitious cooperative and data.',
  navigation: 'Main navigation',
  langues: 'Other languages',
  menu: [['cooperative', 'The cooperative'], ['huiles', 'Our oils'], ['tracabilite', 'Traceability'], ['qualite', 'Quality'], ['export', 'Export'], ['contact', 'Contact']],
  titres: { '': 'Home', cooperative: 'The cooperative', huiles: 'Our oils', tracabilite: 'Traceability', qualite: 'Quality', export: 'Export', contact: 'Contact' },
  meta: {
    '': { titre: 'Tazemmourt Cooperative — extra virgin olive oil from the Saïss, for export', description: 'Extra virgin olive oils from Moroccan Picholine, every lot analysed and traceable to the plot. Demonstration: fictitious cooperative.' },
    cooperative: { titre: 'The cooperative — Tazemmourt', description: 'An olive-growing cooperative of the Saïss plateau: its members, its groves and its cold mill. Demonstration.' },
    huiles: { titre: 'Our oils — trade catalogue', description: 'Four olive oils for export: grade, guaranteed acidity, packaging, minimum order and technical sheet.' },
    tracabilite: { titre: 'Lot traceability — Tazemmourt', description: 'The lot number on every bottle leads to its plot, its harvest and milling dates, and its lab results.' },
    qualite: { titre: 'Quality and lab results — Tazemmourt', description: 'Acidity, peroxides, K232 and K270 absorbance, polyphenols: what each test measures, and the limits our oils meet.' },
    export: { titre: 'Export — terms and logistics', description: 'Packaging, minimum orders, incoterms, lead times, export documents and samples.' },
    contact: { titre: 'Contact and quotation request — Tazemmourt', description: 'Request a quotation or a sample in three steps; reply within two working days.' },
  },
  huiles: {
    precoce: { nom: 'Early harvest', description: 'Olives picked green in early October and milled within hours.', gout: 'Cut grass, artichoke, clear bitterness, lasting pungency.', usage: 'Raw finishing, delicatessen, gift boxes.' },
    classique: { nom: 'Saïss extra virgin', description: 'The main-harvest oil, balanced and consistent from lot to lot.', gout: 'Medium green fruitiness, almond, tomato, light bitterness.', usage: 'Distribution, food service, private label.' },
    bio: { nom: 'Organic extra virgin', description: 'From groves farmed organically (fictitious certification, demonstration).', gout: 'Ripe fruitiness, apple, floral notes, mild.', usage: 'Organic aisles, specialist shops.' },
    vierge: { nom: 'Virgin', description: 'End of season, for cooking and the food industry.', gout: 'Ripe, round, without marked bitterness.', usage: 'Cooking, canning, food industry.' },
  },
  parcelles: { nord: 'North grove', saiss: 'Saïss plateau', oued: 'Riverside groves', est: 'East slope' },
  libelles: {
    categorie: { 'vierge-extra': 'Extra virgin', vierge: 'Virgin' },
    conditionnement: { bouteille: 'bottle', bidon: 'tin', cubi: 'bag-in-box', fut: 'drum' },
    variete: 'Variety', acidMax: 'Guaranteed acidity', moq: 'Minimum order', litres: 'L', hectares: 'ha',
    acidite: 'Acidity', peroxydes: 'Peroxide value', k232: 'K232 absorbance', k270: 'K270 absorbance', polyphenols: 'Polyphenols',
    parcelle: 'Plot', recolte: 'Harvest', trituration: 'Milling', volumeLot: 'Lot volume',
    fiche: 'Technical sheet (PDF)', voirLot: 'View lot', demander: 'Request a quotation', numeroLot: 'Lot number',
    chercher: 'Find the lot', lotIntrouvable: 'This lot number cannot be found. Check it on the label, or choose from the list.',
    tousLesLots: 'All lots', du: 'from', au: 'to',
    membres: 'members', tonnes: 'tonnes a year', temperature: 'milled below',
  },
  formulaire: {
    etapes: ['The product', 'Your needs', 'Your details'],
    champs: { huile: 'Oil', conditionnement: 'Packaging', volumeLitres: 'Quantity (litres)', pays: 'Delivery country', societe: 'Company', nom: 'Name', email: 'E-mail', message: 'Message' },
    suivant: 'Next', precedent: 'Back', envoyerCourriel: 'Send by e-mail', envoyerWhatsapp: 'Send by WhatsApp',
    objet: 'Quotation request', introCorps: 'Hello, here is my quotation request:',
    erreurs: { volume: 'Enter a whole number of litres (for example 1,200).', moq: 'Minimum order for this oil: {moq} L.', email: 'Enter a valid e-mail address.', requis: 'This field is required.' },
  },
  pages: {
    accueil: {
      accroche: 'Olive oil from the Saïss, proven lot by lot.',
      intro: 'An olive-growing cooperative near Meknès: Moroccan Picholine, a cold mill, and for every lot its lab results and its plot, open to the buyer.',
      arguments: [
        { titre: 'Every lot is traceable', texte: 'The number printed on the bottle or drum leads to the plot, the harvest and milling dates, and the lab report.' },
        { titre: 'Lab results, not promises', texte: 'Acidity, peroxides, K232, K270 and polyphenols, measured on every lot and published.' },
        { titre: 'Built for export', texte: 'Bottles, tins, bag-in-box or drums; clear minimum orders; samples on request.' },
      ],
      appel: 'Request a quotation',
    },
    cooperative: {
      intro: 'Tazemmourt — "the olive tree" in Amazigh — brings together olive-growing families of the Saïss plateau around one mill.',
      sections: [
        { titre: 'The members', texte: 'Each member brings the olives from their groves; the cooperative mills, tests and sells them together, at the same price for the same quality.' },
        { titre: 'The groves', texte: 'Moroccan Picholine trees, rain-fed or with supplementary irrigation, between six and nine hundred metres above sea level.' },
        { titre: 'The mill', texte: 'A continuous two-phase mill: olives are milled the day they arrive, and the paste never exceeds the temperature shown below.' },
      ],
    },
    huiles: { intro: 'Four oils, one variety. Prices depend on volume, packaging and incoterm: request a quotation.' },
    tracabilite: {
      intro: 'Every bottle, tin or drum carries a lot number and a QR code. Enter the number, or scan the code, to see where the oil comes from.',
      aide: 'The number reads OL, the harvest year, then two digits.',
    },
    qualite: {
      intro: 'Extra virgin olive oil is defined by measurements. Here is what each one tells about the oil, and the limits our lots meet.',
      analyses: {
        acidite: 'The share of free fatty acids: the lower it is, the healthier the olives and the faster they were milled.',
        peroxydes: 'Early-life oxidation: a fresh, well-stored oil stays low.',
        k232: 'Ultraviolet absorbance at 232 nanometres: a sign of early oxidation.',
        k270: 'Absorbance at 270 nanometres: a sign of advanced oxidation or refining.',
        polyphenols: 'The olive\'s natural antioxidants, behind its bitterness and pungency.',
      },
      seuils: 'Limits of the International Olive Council trade standard for the extra virgin grade',
      note: 'Demonstration: the lab results and the laboratory are fictitious. No real body has certified these oils.',
    },
    export: {
      intro: 'We sell to importers, distributors and delicatessens. These are our usual terms.',
      sections: [
        { titre: 'Incoterms', texte: 'Ex works (EXW) or free on board (FOB) at the port of Casablanca or Tanger Med; other terms on request.' },
        { titre: 'Lead times', texte: 'Three to six weeks depending on packaging; drums ship faster than labelled bottles.' },
        { titre: 'Documents', texte: 'Invoice, packing list, certificate of origin, lot lab report and technical sheet.' },
        { titre: 'Private label', texte: 'We bottle under your brand, from the minimum order shown for each oil.' },
      ],
      echantillons: '250 ml samples shipped within a week, with the lot lab report.',
    },
    contact: {
      intro: 'A question, a quotation, a sample: describe what you need, we reply within two working days.',
      adresse: 'Tazemmourt Cooperative (fictitious), Meknès region, Morocco',
      horaires: 'Monday to Friday, 9 am to 5 pm (Morocco time)',
      ecrire: 'Write directly',
    },
  },
};
