/** Trois langues, sept pages, une adresse par page et par langue. */
export const LANGS = ['fr', 'ar', 'en'] as const;
export type Lang = (typeof LANGS)[number];
export const PAGES = ['', 'cooperative', 'huiles', 'tracabilite', 'qualite', 'export', 'contact'] as const;
export type Page = (typeof PAGES)[number];

export const dir = (l: Lang) => (l === 'ar' ? 'rtl' : 'ltr');
export const isLang = (x: string | undefined): x is Lang => LANGS.includes(x as Lang);
export const url = (l: Lang, p: string) => `/${l}/${p ? p.replace(/^\/|\/$/g, '') + '/' : ''}`;

/** Le nom de chaque langue, écrit dans cette langue (pour le sélecteur). */
export const NOM_LANGUE: Record<Lang, string> = { fr: 'Français', ar: 'العربية', en: 'English' };
