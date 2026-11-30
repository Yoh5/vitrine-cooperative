/** Textes communs à toutes les pages (Tâche 1) ; les textes des pages arrivent en Tâche 2. */
import type { Lang, Page } from './i18n';

type Commun = { nom: string; demo: string; navigation: string; langues: string; menu: [Page, string][]; titres: Record<Page, string> };

const fr: Commun = {
  nom: 'Coopérative (démonstration)',
  demo: 'Démonstration — coopérative et données fictives.',
  navigation: 'Navigation principale', langues: 'Autres langues',
  menu: [['cooperative', 'La coopérative'], ['huiles', 'Nos huiles'], ['tracabilite', 'Traçabilité'], ['qualite', 'Qualité'], ['export', 'Export'], ['contact', 'Contact']],
  titres: { '': 'Accueil', cooperative: 'La coopérative', huiles: 'Nos huiles', tracabilite: 'Traçabilité', qualite: 'Qualité', export: 'Export', contact: 'Contact' },
};
const ar: Commun = {
  nom: 'تعاونية (نموذج تجريبي)',
  demo: 'نموذج تجريبي — التعاونية والبيانات وهمية.',
  navigation: 'القائمة الرئيسية', langues: 'لغات أخرى',
  menu: [['cooperative', 'التعاونية'], ['huiles', 'زيوتنا'], ['tracabilite', 'التتبع'], ['qualite', 'الجودة'], ['export', 'التصدير'], ['contact', 'اتصل بنا']],
  titres: { '': 'الرئيسية', cooperative: 'التعاونية', huiles: 'زيوتنا', tracabilite: 'التتبع', qualite: 'الجودة', export: 'التصدير', contact: 'اتصل بنا' },
};
const en: Commun = {
  nom: 'Cooperative (demo)',
  demo: 'Demonstration — fictitious cooperative and data.',
  navigation: 'Main navigation', langues: 'Other languages',
  menu: [['cooperative', 'The cooperative'], ['huiles', 'Our oils'], ['tracabilite', 'Traceability'], ['qualite', 'Quality'], ['export', 'Export'], ['contact', 'Contact']],
  titres: { '': 'Home', cooperative: 'The cooperative', huiles: 'Our oils', tracabilite: 'Traceability', qualite: 'Quality', export: 'Export', contact: 'Contact' },
};

export const contenu: Record<Lang, Commun> = { fr, ar, en };
