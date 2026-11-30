/** Tests écrits d'après la relecture indépendante du 30/11 : chacun reproduit un défaut AVANT sa correction. */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { DIST, page } from './lire-dist';
import { composer, lireVolume } from '../src/lib/demande';
import { normaliserLot } from '../src/donnees';
import { bidi } from '../src/format';
import { LANGS, url } from '../src/i18n';

describe('volume et numéro de lot : saisies réelles', () => {
  it('« 1,200 » est accepté en anglais (exemple du message d\'erreur), pas en français où il voudrait dire 1,2', () => {
    expect(lireVolume('1,200', 'en')).toBe(1200);
    expect(lireVolume('1,200', 'fr')).toBeNull();
    expect(lireVolume('1,5', 'en')).toBeNull();
  });
  it('chiffres arabes-indiens (clavier arabe du téléphone) convertis, jamais devinés', () => {
    expect(lireVolume('١٢٠٠', 'ar')).toBe(1200);
    expect(lireVolume('۱۲۰۰', 'ar')).toBe(1200);
    expect(normaliserLot('OL-٢٠٢٦-٠٣')).toBe('OL-2026-03');
  });
});

describe('démonstration : rien n\'atteint une personne réelle', () => {
  it('le lien WhatsApp n\'a pas de destinataire (le visiteur choisit lui-même)', () => {
    const m = composer({ huile: 'classique', conditionnement: 'bidon 5 L', volumeLitres: '1200', pays: 'BE', societe: 'X', nom: 'Y', email: 'y@x.be', message: '' }, 'fr');
    expect(m.whatsapp.startsWith('https://wa.me/?text=')).toBe(true);
  });
  it('le tampon du bulletin dit « démonstration », pas « qualité »', () => {
    for (const l of LANGS) expect(page(url(l, '')).querySelector('.tampon')!.text).toMatch(/Démonstration|Demonstration|نموذج تجريبي/);
  });
  it('toutes les photos sont légendées « photo d\'illustration »', () => {
    for (const l of LANGS) for (const p of ['', 'cooperative', 'huiles'])
      for (const f of page(url(l, p)).querySelectorAll('figure.photo figcaption')) expect(f.text).toMatch(/illustrati|توضيحية/);
  });
  it('« Picholine » est traduit en anglais', () => {
    expect(page(url('en', 'huiles')).querySelector('main')!.text).toContain('Moroccan Picholine');
    expect(page(url('en', 'huiles')).querySelector('main')!.text).not.toContain('Picholine marocaine');
  });
});

describe('formulaire sans JavaScript', () => {
  it('un vrai bouton d\'envoi existe dans le formulaire (action courriel)', () => {
    for (const l of LANGS) {
      const f = page(url(l, 'contact')).querySelector('form[data-demande]')!;
      expect(f.getAttribute('action')).toMatch(/^mailto:/);
      expect(f.querySelector('button[type=submit]')).not.toBeNull();
    }
  });
});

describe('référencement et erreurs', () => {
  it('données structurées : adresse sans double barre oblique', () => {
    const ld = JSON.parse(page('/fr/').querySelector('script[type="application/ld+json"]')!.text);
    expect(ld.url).toBe('https://cooperative-demo.netlify.app/fr/');
  });
  it('une page 404 existe, en trois langues, avec la recherche de lot', () => {
    expect(existsSync(join(DIST, '404.html'))).toBe(true);
    const t = readFileSync(join(DIST, '404.html'), 'utf-8');
    for (const x of ['Page introuvable', 'Page not found', 'الصفحة غير موجودة', 'data-chercher-lot', 'noindex']) expect(t).toContain(x);
  });
});

describe('isolement des nombres : fragilités', () => {
  it('une unité collée à un mot n\'est pas coupée', () => expect(bidi('2 hameaux')).toBe('<bdi>2</bdi> hameaux'));
  it('la ponctuation finale reste hors de l\'isolement', () => expect(bidi('حتى 20.')).toBe('حتى <bdi>20</bdi>.'));
});
