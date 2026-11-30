import type { Lang } from '../i18n';
import type { Contenu } from './type';
import { fr } from './fr';
import { ar } from './ar';
import { en } from './en';

export type { Contenu } from './type';
export const contenu: Record<Lang, Contenu> = { fr, ar, en };
