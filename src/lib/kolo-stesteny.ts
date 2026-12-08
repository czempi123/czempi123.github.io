// Kolo Štěstěny (cesta 12): kresba k Útěše filozofií. Štěstěna točí kolem a obrací nejnižší nahoru a nejvyšší dolů
// (II, p2); o dvě knihy dál kreslí Boëthius kruhy kolem jednoho středu: čím blíž středu, tím méně tebou kolo hází
// (IV, p6). Spojit kolo a kruhy do jednoho kola s paprsky je náš most, ne Boëthiův; střed je pro Boëthia Bůh.
// Student posouvá postavičku po paprsku od okraje ke středu po čtvrtinách poloměru; výkyv výšky se zmenšuje úměrně
// vzdálenosti od středu a ve středu postavička jen stojí a otáčí se na místě.
// Podklad: docs/podklady/celek-12.md › c) Kolo Štěstěny a b) řádky 14, 16, 20 a 26, Pozor na kruhy.

/** Plátno kresby v jednotkách SVG (rám Kresba.svelte). */
export const PLATNO = { sirka: 340, vyska: 240 } as const;

/** Střed kola a poloměr dráhy postaviček na okraji. */
export const STRED = { x: 120, y: 120 } as const;
export const POLOMER = 96;

/** Ráfek kola (vnitřní a vnější poloměr), náboj a paprsky. */
export const RAFEK = { vnitrni: 92, vnejsi: 100 } as const;
export const NABOJ = 7;
export const PAPRSKY = 8;

/** Krok posuvníku je čtvrtina poloměru: 0 = okraj, 4 = střed. */
export const KROKY = 4;

/** Jedna otáčka kola v sekundách: pomalu, aby se dalo sledovat, kam postavička jede. */
export const OTACKA_S = 24;

/** Vzdálenost postavičky od středu kola pro stupeň posuvníku (0–4). */
export function vzdalenost(stupen: number): number {
  const s = Math.min(KROKY, Math.max(0, Math.round(stupen)));
  return (POLOMER * (KROKY - s)) / KROKY;
}

/** Výkyv výšky: rozdíl mezi nejvyšším a nejnižším místem, kam postavičku kolo vynese. */
export const vykyv = (stupen: number) => 2 * vzdalenost(stupen);

/** Výška postavičky (souřadnice y) při natočení kola o úhel ve stupních; 0° = paprsek míří nahoru, kolo se točí po směru hodin. */
export function vyskaPostavicky(stupen: number, uhel: number): number {
  return STRED.y - vzdalenost(stupen) * Math.cos((uhel * Math.PI) / 180);
}

/** Kolo začíná natočené o čtvrt otáčky: paprsek s postavičkou míří doprava, jako v zastavené kresbě. */
export const ZACATEK_UHEL = 90;

/** Spolujezdci na okraji (pohled na kolo jako ve středověkých iluminacích): úhly vůči paprsku postavičky. */
export const SPOLUJEZDCI = [90, 180, 270] as const;

/** Kde stojí postavičky v zastavené kresbě: na jednom paprsku doprava, okraj, půl a střed. */
export const ZASTAVENE = [
  { stupen: 0, popisek: 'okraj' },
  { stupen: 2, popisek: 'půl' },
  { stupen: 4, popisek: 'střed' },
] as const;

/** Svislá šipka výkyvu stojí kousek vpravo od postavičky. */
export const SIPKA_ODSAZENI = 10;

/** Měřák výkyvu vpravo od kola, když se kolo točí. */
export const MERAK_X = 300;

/** Poloha postavičky v zastavené kresbě (paprsek doprava). */
export const polohaZastavene = (stupen: number) => ({ x: STRED.x + vzdalenost(stupen), y: STRED.y });

/** Popisky v kresbě (do tří slov). */
export const POPISKY_KOLA = { merak: 'výkyv', stred: 'střed' } as const;

/** Popisek posuvníku a slovní hodnota pro čtečky a řádek pod ním. */
export const POSUVNIK = 'Posuň ke středu';
export const MISTA = ['na okraji', 'o čtvrtinu blíž', 'v půli', 'skoro ve středu', 've středu'] as const;
export const VYKYVY = ['největší', 'tři čtvrtiny', 'poloviční', 'čtvrtinový', 'žádný'] as const;
export const stavPosuvniku = (stupen: number) => {
  const m = MISTA[stupen];
  return `${m.charAt(0).toUpperCase()}${m.slice(1)} · výkyv ${VYKYVY[stupen]}`;
};

/** Tlačítko pohybu: kolo jde zastavit, i když Štěstěna tvrdí, že nejde (II, p1). */
export const TLACITKO_POHYBU = { zastavit: 'Zastavit kolo', pustit: 'Pustit kolo' } as const;

/**
 * Text pod kresbou: říká slovy totéž co kresba, ať se točí, nebo stojí. Pracovní znění podle podkladů › c;
 * P8 ho dopíše skillem atlas-psani. Věty do 25 slov. Otázka po Boëthiově středu až ve středu.
 */
export const POPISY_KOLA = [
  'Štěstěna točí kolem a obrací nejnižší nahoru a nejvyšší dolů. Postavička na okraji jezdí vysoko nahoru a hluboko dolů. Posuň ji po paprsku ke středu.',
  'Postavička je o čtvrtinu blíž ke středu. Kolo se točí stejně, ale hází jí méně: výkyv má tři čtvrtiny toho na okraji.',
  'Postavička je v půli paprsku. Kolo se točí stejně, ale výkyv má už jen poloviční.',
  'Postavička je skoro ve středu. Kolo s ní pohne jen o čtvrtinu toho, co na okraji.',
  'Postavička je ve středu. Kolo se točí dál, ale ona nikam nepadá, jen se otáčí na místě. Pro Boëthia je ten střed Bůh. Co je střed pro tebe?',
] as const;

