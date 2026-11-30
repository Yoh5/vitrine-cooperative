import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parse, type HTMLElement } from 'node-html-parser';

export const DIST = join(__dirname, '..', 'dist');
export const existe = (chemin: string) => existsSync(join(DIST, chemin, 'index.html'));
export function page(chemin: string): HTMLElement {
  return parse(readFileSync(join(DIST, chemin, 'index.html'), 'utf-8'));
}
export function toutesLesPages(dir = DIST, base = ''): string[] {
  const out: string[] = [];
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) out.push(...toutesLesPages(p, base + '/' + n));
    else if (n === 'index.html') out.push(base + '/');
  }
  return out;
}
