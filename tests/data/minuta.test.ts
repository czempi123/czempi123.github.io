import { describe, expect, it } from 'vitest';
import {
  DELKA_MINUTY, OTAZKA_MINUTY, POKYN_MINUTY, casCislem, novaMinuta, podil, popisMinuty, pustit, sekund, tik,
  tlacitkoMinuty, zastavit, zbyvaMs, zbyvaSlovy,
} from '../../src/lib/minuta';

describe('Minuta ve vzduchu: odpočet', () => {
  it('běží od okamžiku startu a skončí přesně po minutě', () => {
    let s = pustit(novaMinuta(), 1000);
    expect(s.faze).toBe('bezi');
    expect(zbyvaMs(s, 1000)).toBe(DELKA_MINUTY);
    expect(zbyvaMs(s, 31_000)).toBe(30_000);
    s = tik(s, 60_999);
    expect(s.faze).toBe('bezi');
    s = tik(s, 61_000);
    expect(s.faze).toBe('konec');
    expect(zbyvaMs(s, 99_999)).toBe(0);
  });

  it('zastavená minuta drží zbytek a po pokračování doběhne jen ten', () => {
    let s = pustit(novaMinuta(), 0);
    s = zastavit(s, 18_000);
    expect(s).toEqual({ faze: 'zastaveno', zbyva: 42_000 });
    // Čas, kdy stojí, se nepočítá.
    expect(zbyvaMs(s, 500_000)).toBe(42_000);
    s = pustit(s, 500_000);
    expect(tik(s, 541_999).faze).toBe('bezi');
    expect(tik(s, 542_000).faze).toBe('konec');
  });

  it('zastavení po vypršení minutu ukončí, ne zastaví na nule', () => {
    expect(zastavit(pustit(novaMinuta(), 0), 70_000)).toEqual({ faze: 'konec', zbyva: 0 });
  });

  it('nesmyslné kroky stav nemění', () => {
    const p = novaMinuta();
    expect(zastavit(p, 5)).toBe(p);
    expect(tik(p, 5)).toBe(p);
    const k = { faze: 'konec' as const, zbyva: 0 };
    expect(pustit(k, 5)).toBe(k);
  });

  it('vlastní délka (dílna, testy)', () => {
    expect(zbyvaMs(novaMinuta(5000), 0)).toBe(5000);
  });
});

describe('Minuta ve vzduchu: čísla a slova', () => {
  it('číslo zaokrouhluje nahoru: poslední zlomek sekundy je ještě 0:01', () => {
    expect(casCislem(60_000)).toBe('1:00');
    expect(casCislem(42_000)).toBe('0:42');
    expect(casCislem(41_200)).toBe('0:42');
    expect(casCislem(200)).toBe('0:01');
    expect(casCislem(0)).toBe('0:00');
    expect(sekund(-5)).toBe(0);
  });

  it('tvary podle čísla a slovesa ve shodě', () => {
    expect(zbyvaSlovy(60_000)).toBe('zbývá celá minuta');
    expect(zbyvaSlovy(1000)).toBe('zbývá 1 sekunda');
    expect(zbyvaSlovy(2000)).toBe('zbývají 2 sekundy');
    expect(zbyvaSlovy(4000)).toBe('zbývají 4 sekundy');
    expect(zbyvaSlovy(5000)).toBe('zbývá 5 sekund');
    expect(zbyvaSlovy(42_000)).toBe('zbývá 42 sekund');
    expect(zbyvaSlovy(90_000)).toBe('zbývá 90 sekund');
  });

  it('podíl oblouku', () => {
    expect(podil(60_000)).toBe(1);
    expect(podil(30_000)).toBe(0.5);
    expect(podil(-1)).toBe(0);
  });

  it('text pod kresbou se mění jen s fází, ne každou sekundu', () => {
    const s = pustit(novaMinuta(), 0);
    expect(popisMinuty(s)).toBe(popisMinuty({ ...s, zbyva: 1000 }));
    expect(popisMinuty(novaMinuta())).toBe(POKYN_MINUTY);
    expect(popisMinuty({ faze: 'konec', zbyva: 0 })).toBe(OTAZKA_MINUTY);
    expect(popisMinuty({ faze: 'zastaveno', zbyva: 42_000 })).toBe('Minuta stojí, zbývá 42 sekund. Pokračuj, až budeš chtít.');
  });

  it('věty pro studenty mají do 25 slov', () => {
    const vety = [POKYN_MINUTY, OTAZKA_MINUTY, popisMinuty({ faze: 'bezi', zbyva: 1 })].flatMap((t) => t.split(/(?<=[.?!])\s+/));
    for (const v of vety) expect(v.split(/\s+/).length, v).toBeLessThanOrEqual(25);
  });

  it('tlačítka', () => {
    expect(tlacitkoMinuty('pripraveno')).toBe('Začít minutu');
    expect(tlacitkoMinuty('bezi')).toBe('Zastavit');
    expect(tlacitkoMinuty('zastaveno')).toBe('Pokračovat');
    expect(tlacitkoMinuty('konec')).toBeNull();
  });
});
