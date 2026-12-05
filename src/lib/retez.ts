// Řetěz (celek 11, K1; cesta 10, krok 4): kresba k Vyznání VIII, 5, 10. Člověk stojí čelem ke dveřím, kam chce,
// a od nohy mu vede řetěz. Student posuvníkem přidává články: chtění, touha, zvyk, nutnost. Teprve poslední článek
// se zachytí o kůl v zemi a řetěz drží. Sám se hýbe jen člověk, který se natahuje ke dveřím (jde zastavit).
// Co je pramen a co náš obraz: řetěz článků vůle, touhy, zvyku a nutnosti a pouto „ne cizím železem, ale vlastní
// železnou vůlí“ jsou Vyznání VIII, 5, 10 (docs/podklady/celek-11.md › d, úryvek 2). Dveře, kůl a postava jsou náš obraz.
// Čistá data a funkce bez DOM.

/** Plátno v jednotkách kresby; na telefonu vyjde jednotka asi na pixel. */
export const PLATNO = { sirka: 340, vyska: 240 };

/** Horní hrana země. */
export const ZEM = 200;

/** Dveře, ke kterým člověk chce (světlo), a popisek nad nimi. */
export const DVERE = { x: 18, y: 92, sirka: 42, vyska: 108 };
export const POPISEK_DVERI = { x: DVERE.x + DVERE.sirka / 2, y: DVERE.y - 13, text: 'kam chce' };

/** Postava: střed chodidel, hlava a šířka trupu. Natahuje se doleva ke dveřím. */
export const POSTAVA = { x: 100, spodek: ZEM, hlavaY: 122, hlavaR: 8, ramenaY: 138, sirka: 22 };

/** Kotník, odkud vede řetěz. */
export const KOTNIK = { x: POSTAVA.x + 6, y: ZEM - 6 };

export interface Clanek {
  /** 1–4 */
  n: number;
  nazev: string;
  x: number;
  y: number;
  sirka: number;
  vyska: number;
}

const NAZVY = ['chtění', 'touha', 'zvyk', 'nutnost'] as const;
/** Šířka článku a o kolik se sousední články překrývají (zaklesnutí). */
const SIRKA_CLANKU = 56;
const PREKRYV = 10;
const PRVNI_X = KOTNIK.x + 10;

export const CLANKY: Clanek[] = NAZVY.map((nazev, i) => ({
  n: i + 1,
  nazev,
  x: PRVNI_X + i * (SIRKA_CLANKU - PREKRYV),
  y: ZEM - 24,
  sirka: SIRKA_CLANKU,
  vyska: 20,
}));

/** Popisky článků leží pod řetězem na zemi, pod viditelnou částí článku (překryv se do ní nepočítá). */
export const POPISEK_CLANKU_Y = ZEM + 20;
export const stredPopisku = (c: Clanek): number => c.x + (c.sirka - (c.n < 4 ? PREKRYV : 0)) / 2 + (c.n > 1 ? PREKRYV / 2 : 0);

export const POCET = CLANKY.length;

/** Kůl v zemi: o něj se zachytí až poslední článek. */
const posledni = CLANKY[POCET - 1];
export const KUL = { x: posledni.x + posledni.sirka - PREKRYV - 1, y: ZEM - 36, sirka: 10, vyska: 44 };

/** Drží řetěz? Jen když je hotový: poslední článek (nutnost) je zachycený o kůl. */
export const drzi = (n: number): boolean => n >= POCET;

/** Text pod kresbou pro každý stupeň: říká totéž co kresba (věty do 25 slov). */
export const POPISY_RETEZU: Record<number, string> = {
  1: 'Na začátku je jen chtění. Augustin mu říká zvrácená vůle: chce něco, o čem ví, že mu neprospívá. Řetěz zatím nic nedrží.',
  2: 'Z chtění vznikne touha. Už to není jen nápad: táhne to a ozývá se to samo. Řetěz pořád volně leží.',
  3: 'Když se touze slouží, vznikne zvyk. Řetěz je delší a těžší, ale k ničemu ještě připoutaný není.',
  4: 'Zvyk, kterému se nikdo nebrání, se stane nutností. Teď řetěz drží a ke dveřím, kam chce, nedojde. Nikdo cizí ho nespoutal: každý článek přidal sám.',
};

/** Popisek posuvníku a aria-valuetext: „2 ze 4: touha“. */
export function stupenRetezu(n: number): string {
  const c = CLANKY[Math.min(Math.max(n, 1), POCET) - 1];
  return `${c.n} ze ${POCET}: ${c.nazev}`;
}

export function popisRetezu(n: number): string {
  return POPISY_RETEZU[Math.min(Math.max(Math.round(n), 1), POCET)];
}
