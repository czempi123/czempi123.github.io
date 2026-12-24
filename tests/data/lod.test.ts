// Loď po prknech (cesta 2, krok 4): geometrie trupu, pořadí výměny, kam jdou stará prkna a texty pod kresbou.
import { describe, expect, it } from 'vitest';
import { BREH, HLADINA, HROMADA, PLATNO, POCET, POHLEDY_LODI, POPISKY_LODI, POPISY_LODI, PORADI_VYMENY, PRKNA, RAD, SIRKA_TRUPU, SLOUPCU, TRUP_A, TRUP_B, VYSKA_TRUPU, VYSKA_PRKNA, ZEM, nastavPocet, pocetVymenenych, popisHranice, popisLodi, posunPrkna, prehod, stavPosuvniku } from '../../src/lib/lod';

describe('loď po prknech: trup a prkna', () => {
  it('má čtyřiadvacet prken ve třech řadách a každé má svůj tvar', () => {
    expect(POCET).toBe(24);
    expect(PRKNA).toHaveLength(RAD * SLOUPCU);
    expect(new Set(PRKNA.map((p) => p.tvar)).size).toBe(POCET);
    for (const p of PRKNA) {
      expect(p.tvar.startsWith('M') && p.tvar.endsWith('Z'), p.tvar).toBe(true);
      expect(p.stred.x).toBeGreaterThan(0);
      expect(p.stred.x).toBeLessThan(SIRKA_TRUPU);
    }
  });

  it('pořadí výměny je každé prkno právě jednou a zdvižené konce jdou poslední', () => {
    expect([...PORADI_VYMENY].sort((a, b) => a - b)).toEqual(Array.from({ length: POCET }, (_, i) => i));
    expect(PORADI_VYMENY.slice(-2).sort((a, b) => a - b)).toEqual([0, SLOUPCU - 1]);
    for (const p of PRKNA) expect(PORADI_VYMENY[p.poradi]).toBe(p.i);
  });

  it('obě lodě i hromada se vejdou do plátna a neleží přes sebe', () => {
    // Přístav nahoře, břeh dole; zdvižené konce sahají 36 jednotek nad trup a do 18 jednotek do stran.
    expect(TRUP_A.y - 36).toBeGreaterThan(0);
    expect(TRUP_A.y).toBeLessThan(HLADINA);
    expect(TRUP_A.y + VYSKA_TRUPU).toBeLessThan(BREH);
    expect(TRUP_B.y - 36).toBeGreaterThan(BREH);
    expect(TRUP_B.y + VYSKA_TRUPU).toBeLessThanOrEqual(ZEM);
    for (const t of [TRUP_A, TRUP_B]) {
      expect(t.x - 18).toBeGreaterThan(0);
      expect(t.x + SIRKA_TRUPU + 18).toBeLessThan(PLATNO.sirka);
    }
    expect(HROMADA.x + HROMADA.vedle * HROMADA.krok).toBeLessThan(PLATNO.sirka);
  });
});

describe('loď po prknech: výměna', () => {
  it('počet vyměněných drží meze a snese nesmysl', () => {
    expect(pocetVymenenych(-3)).toBe(0);
    expect(pocetVymenenych(99)).toBe(POCET);
    expect(pocetVymenenych(Number.NaN)).toBe(0);
    expect(pocetVymenenych(7.4)).toBe(7);
  });

  it('klepnutí prkno vyndá a další ho vrátí; pořadí ostatních zůstane', () => {
    expect(prehod([], 5)).toEqual([5]);
    expect(prehod([5, 2], 9)).toEqual([5, 2, 9]);
    expect(prehod([5, 2, 9], 2)).toEqual([5, 9]);
  });

  it('posuvník přidá prkna podle pořadí výměny, ta od studenta nechá a ubírá poslední', () => {
    expect(nastavPocet([], 3)).toEqual(PORADI_VYMENY.slice(0, 3));
    // Student vyndal 0 a 19 sám: posuvník je nevrátí a 19 nepřidá podruhé.
    expect(nastavPocet([0, 19], 4)).toEqual([0, 19, 10, 3]);
    expect(nastavPocet([0, 19, 10, 3], 1)).toEqual([0]);
    for (let n = 0; n <= POCET; n++) expect(new Set(nastavPocet([7, 1], Math.max(n, 2))).size).toBe(Math.max(n, 2));
    expect(nastavPocet([4], 99)).toHaveLength(POCET);
  });

  it('nevyndané prkno se nehne; vyndané leží na hromadě na břehu, nebo na svém místě v druhé lodi', () => {
    for (const poradi of [PORADI_VYMENY, [...PORADI_VYMENY].reverse()]) for (let n = 0; n <= POCET; n++) {
      const venku = poradi.slice(0, n);
      const mista = new Set<string>();
      for (const p of PRKNA) {
        const h = posunPrkna(p, venku, 'vymena');
        const d = posunPrkna(p, venku, 'druha');
        if (!venku.includes(p.i)) {
          expect(h).toEqual({ dx: 0, dy: 0, uhel: 0 });
          expect(d).toEqual({ dx: 0, dy: 0, uhel: 0 });
          continue;
        }
        // Druhá loď: stejné místo v trupu, rovně, jen o kus níž na břehu.
        expect(d).toEqual({ dx: TRUP_B.x - TRUP_A.x, dy: TRUP_B.y - TRUP_A.y, uhel: 0 });
        // Hromada: na břehu, nad zemí, každé prkno jinde a jen trochu křivě.
        const x = TRUP_A.x + p.x + h.dx;
        const y = TRUP_A.y + p.y + h.dy;
        expect(x).toBeGreaterThanOrEqual(0);
        expect(x + 48).toBeLessThan(PLATNO.sirka);
        expect(y).toBeGreaterThan(BREH);
        expect(y + VYSKA_PRKNA).toBeLessThanOrEqual(ZEM);
        expect(Math.abs(h.uhel)).toBeLessThanOrEqual(5);
        mista.add(`${x},${y}`);
      }
      expect(mista.size).toBe(n);
    }
  });
});

describe('loď po prknech: texty', () => {
  const vsechny = [...Object.values(POPISY_LODI.vymena), ...Object.values(POPISY_LODI.druha)];

  it('věty pod kresbou mají nejvýš 25 slov', () => {
    for (const t of vsechny) for (const v of t.split(/(?<=[.?!])\s+/)) expect(v.split(/\s+/).length, v).toBeLessThanOrEqual(25);
  });

  it('text říká, co je pramen, co náš krok a co přidal Hobbes', () => {
    expect(popisLodi('vymena', 0)).toBe(POPISY_LODI.vymena.nic);
    expect(popisLodi('vymena', 1)).toBe(POPISY_LODI.vymena.cast);
    expect(popisLodi('vymena', POCET - 1)).toBe(POPISY_LODI.vymena.cast);
    expect(popisLodi('vymena', POCET)).toBe(POPISY_LODI.vymena.vse);
    expect(popisLodi('druha', 0)).toBe(POPISY_LODI.druha.nic);
    expect(popisLodi('druha', 12)).toBe(POPISY_LODI.druha.cast);
    expect(popisLodi('druha', POCET)).toBe(POPISY_LODI.druha.vse);
    // Počet prken je náš model; Plútarchos neříká, kolik jich vyměnili, a k poslednímu prknu úlohu dovedl Hobbes.
    expect(POPISY_LODI.vymena.nic).toContain('nevíme');
    expect(POPISY_LODI.vymena.cast).toContain('kolik prken Athéňané vyměnili, neříká');
    expect(POPISY_LODI.vymena.vse).toContain('dovedl v 17. století Thomas Hobbes');
    for (const t of vsechny) expect(t).not.toMatch(/přidali my|náš krok/);
    // Druhou loď Plútarchos nezná: je Hobbesova.
    expect(POPISY_LODI.druha.cast).toContain('Thomas Hobbes');
    expect(POPISY_LODI.druha.vse).toContain('Plútarchos ji nezná');
    // Kresba se neptá, která loď je „pravá“, a nikomu neříká, která je Théseova.
    for (const t of [...vsechny, ...Object.values(POPISKY_LODI)]) expect(t).not.toMatch(/prav[áéý]|skutečn|Théseova je/i);
  });

  it('hranice, kterou si student označí, je jen číslo prkna: nic nehodnotí', () => {
    expect(popisHranice(9)).toBe('Tvoje hranice: 9. prkno');
  });

  it('řádek pod posuvníkem sedí pro každé číslo bez skloňování', () => {
    expect(stavPosuvniku(0)).toBe('Vyměněná prkna: 0 z 24 · původní: 24 z 24');
    expect(stavPosuvniku(1)).toBe('Vyměněná prkna: 1 z 24 · původní: 23 z 24');
    expect(stavPosuvniku(24)).toBe('Vyměněná prkna: 24 z 24 · původní: 0 z 24');
    expect(POHLEDY_LODI.map((p) => p.nazev)).toEqual(['Výměna prken', 'Druhá loď']);
  });
});
