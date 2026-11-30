import { describe, expect, it } from 'vitest';
import { composer, lireVolume, valider, type Saisie } from '../src/lib/demande';
import { COOPERATIVE } from '../src/donnees';

const OK: Saisie = {
  huile: 'classique', conditionnement: 'bidon 5 L', volumeLitres: '1 200', pays: 'Belgique',
  societe: 'Épicerie Fine Dupont', nom: 'Hélène Dupont', email: 'helene@exemple.be', message: 'Échantillon souhaité avant commande.',
};

describe('lireVolume', () => {
  it('litres entiers, espaces de milliers acceptés', () => {
    expect(lireVolume('1 200')).toBe(1200);
    expect(lireVolume('1200')).toBe(1200);
    expect(lireVolume('1 200')).toBe(1200);
    expect(lireVolume(' 600 ')).toBe(600);
  });
  it('illisible ou nul : refusé, jamais deviné', () => {
    expect(lireVolume('abc')).toBeNull();
    expect(lireVolume('0')).toBeNull();
    expect(lireVolume('1,5')).toBeNull();
    expect(lireVolume('')).toBeNull();
  });
});

describe('valider', () => {
  it('une saisie complète passe', () => expect(valider(OK, 'fr')).toEqual({}));
  it('sous la quantité minimale : erreur qui la cite', () => {
    const e = valider({ ...OK, volumeLitres: '300' }, 'fr');
    expect(e.volumeLitres).toContain('1 000');            // minimum de la vierge extra du Saïss
  });
  it('volume illisible, courriel mal formé, champs obligatoires', () => {
    const e = valider({ ...OK, volumeLitres: 'beaucoup', email: 'helene@', pays: ' ', societe: '', nom: '' }, 'en');
    expect(Object.keys(e).sort()).toEqual(['email', 'nom', 'pays', 'societe', 'volumeLitres']);
    expect(e.email).toMatch(/e-mail/i);                       // message dans la langue de la page
  });
});

describe('composer', () => {
  it('chaque champ saisi se retrouve à l\'identique, libellés dans la langue', () => {
    const m = composer(OK, 'fr');
    for (const v of ['1 200 L', 'Belgique', 'Épicerie Fine Dupont', 'Hélène Dupont', 'helene@exemple.be', 'Échantillon souhaité avant commande.', 'bidon 5 L', 'Vierge extra du Saïss'])
      expect(m.corps).toContain(v);
    expect(m.corps).toContain('Volume');
    expect(composer(OK, 'en').corps).toContain('Quantity');
  });
  it('accents et arabe survivent aux liens courriel et WhatsApp', () => {
    const s = { ...OK, nom: 'فاطمة الزهراء', message: 'نريد عينة قبل الطلب، شكراً.' };
    const m = composer(s, 'ar');
    expect(m.mailto.startsWith(`mailto:${COOPERATIVE.courriel}?subject=`)).toBe(true);
    const corps = decodeURIComponent(m.mailto.split('&body=')[1]);
    expect(corps).toContain('فاطمة الزهراء');
    expect(corps).toContain('نريد عينة قبل الطلب، شكراً.');
    expect(m.whatsapp.startsWith("https://wa.me/?text=")).toBe(true);   // démonstration : pas de destinataire
    expect(decodeURIComponent(m.whatsapp.split('?text=')[1])).toContain('Épicerie Fine Dupont');
  });
});
