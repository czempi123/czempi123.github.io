// Průvodce atlasem (src/lib/pruvodce.ts): texty drží pravidla stylu a data, kotva zastavení a zápis do deníku.
import { describe, expect, it } from 'vitest';
import { osoba, citatyPodleId } from '../../src/lib/data';
import { zijeVRoce } from '../../src/lib/cas-mapy';
import { VYSTRIZKY } from '../../src/lib/svety';
import { JINI, PRAVIDLA, ROKY, ROK_NA_ZACATKU, VOLBY, ZASTAVENI, textZapisu, zastaveniZKotvy } from '../../src/lib/pruvodce';

const vety = (t: string) => t.split(/(?<=[.?!:])\s+(?=\p{Lu}|$)/u).filter(Boolean);

describe('průvodce atlasem', () => {
  it('věty mají nejvýš 25 slov a obě volby dostanou stejně vážnou odpověď', () => {
    for (const t of [...Object.values(VOLBY).map((v) => v.odpoved), ...JINI.map((j) => j.text)]) {
      for (const v of vety(t)) expect(v.split(/\s+/).length, v).toBeLessThanOrEqual(25);
    }
    for (const v of Object.values(VOLBY)) { expect(v.odpoved).toContain('křivdou'); expect(v.odpoved).toMatch(/\?$/); }
  });
  it('tři lidé jsou každý z jiné doby, mají výstřižek a svět podle svého období; citát je z dat', () => {
    expect(new Set(JINI.map((j) => j.svet)).size).toBe(3);
    for (const j of JINI) {
      const o = osoba(j.osoba);
      expect(o.obdobi).toBe(j.svet);
      expect(VYSTRIZKY[o.obrazek!], j.osoba).toBeTruthy();
      if (j.citat) expect(citatyPodleId.get(j.citat)?.osoba).toBe(j.osoba);
    }
  });
  it('posuvník let začíná v roce, kdy Sókratés žil, a vejde se do něj Thalés i Hus', () => {
    expect(zijeVRoce(osoba('sokrates'), ROK_NA_ZACATKU)).toBe(true);
    expect(zijeVRoce(osoba('thales'), ROKY[0])).toBe(true);
    expect(zijeVRoce(osoba('hus'), ROKY[1])).toBe(true);
  });
  it('každé zastavení kromě posledního má pravidlo', () => expect(PRAVIDLA).toHaveLength(ZASTAVENI.length - 1));
  it('kotva adresy vrátí zastavení, cizí kotva začátek', () => {
    expect(['', '#1', '#3', '#5', '#6', '#0', '#obsah', '#33'].map(zastaveniZKotvy)).toEqual([0, 0, 2, 4, 0, 0, 0, 0]);
  });
  it('zápis nese volbu a důvod, prázdný důvod nic nepřidá', () => {
    expect(textZapisu('uteku', '  Nic jsem neudělal. ')).toBe('Uteču. Nic jsem neudělal.');
    expect(textZapisu('zustanu', '  ')).toBe('Zůstanu.');
  });
});
