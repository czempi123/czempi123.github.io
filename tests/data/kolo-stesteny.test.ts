// Kolo Štěstěny (celek-12, K2): geometrie kola, výkyv po čtvrtinách poloměru a texty pod kresbou.
import { describe, expect, it } from 'vitest';
import {
  KROKY, MISTA, PLATNO, POLOMER, POPISY_KOLA, RAFEK, STRED, VYKYVY, ZASTAVENE, polohaZastavene, stavPosuvniku, vykyv,
  vyskaPostavicky, vzdalenost,
} from '../../src/lib/kolo-stesteny';
import { NAZVY_KRESEB } from '../../src/lib/kresby';

const slova = (t: string) => t.split(/\s+/).filter(Boolean).length;

describe('kolo Štěstěny: geometrie', () => {
  it('posuvník jde po čtvrtinách poloměru od okraje ke středu', () => {
    expect([0, 1, 2, 3, 4].map(vzdalenost)).toEqual([POLOMER, (POLOMER * 3) / 4, POLOMER / 2, POLOMER / 4, 0]);
    expect(vzdalenost(-1)).toBe(POLOMER);
    expect(vzdalenost(9)).toBe(0);
  });
  it('výkyv se zmenšuje úměrně vzdálenosti a ve středu není žádný', () => {
    for (let s = 0; s <= KROKY; s++) {
      const vysky = [0, 90, 180, 270].map((u) => vyskaPostavicky(s, u));
      expect(Math.max(...vysky) - Math.min(...vysky)).toBeCloseTo(vykyv(s));
    }
    expect(vykyv(0)).toBe(2 * POLOMER);
    expect(vykyv(2)).toBe(vykyv(0) / 2);
    expect(vykyv(KROKY)).toBe(0);
  });
  it('kolo i šipky zastavené kresby se vejdou do plátna', () => {
    expect(STRED.y - RAFEK.vnejsi).toBeGreaterThanOrEqual(0);
    expect(STRED.y + RAFEK.vnejsi).toBeLessThanOrEqual(PLATNO.vyska);
    expect(STRED.x + RAFEK.vnejsi).toBeLessThan(PLATNO.sirka);
    expect(STRED.y - POLOMER - 6 - 11).toBeGreaterThanOrEqual(0);
    expect(ZASTAVENE.map((z) => polohaZastavene(z.stupen).x)).toEqual([STRED.x + POLOMER, STRED.x + POLOMER / 2, STRED.x]);
  });
});

describe('kolo Štěstěny: texty', () => {
  it('pět stupňů má místo, výkyv a text pod kresbou s větami do 25 slov', () => {
    expect(MISTA).toHaveLength(KROKY + 1);
    expect(VYKYVY).toHaveLength(KROKY + 1);
    expect(POPISY_KOLA).toHaveLength(KROKY + 1);
    for (const t of POPISY_KOLA) for (const v of t.split(/(?<=[.?!])\s+/)) expect(slova(v), v).toBeLessThanOrEqual(25);
    expect(stavPosuvniku(0)).toBe('Na okraji · výkyv největší');
    expect(stavPosuvniku(4)).toBe('Ve středu · výkyv žádný');
  });
  it('otázka po středu až ve středu a střed je pro Boëthia Bůh', () => {
    expect(POPISY_KOLA[KROKY]).toContain('Pro Boëthia je ten střed Bůh. Co je střed pro tebe?');
    for (const t of POPISY_KOLA.slice(0, KROKY)) expect(t).not.toContain('Bůh');
  });
  it('popisky v kresbě mají nejvýš tři slova a kresba je v rejstříku kreseb', () => {
    for (const z of ZASTAVENE) expect(slova(z.popisek)).toBeLessThanOrEqual(3);
    expect(NAZVY_KRESEB.KoloStesteny).toBe('Kolo Štěstěny');
  });
});
