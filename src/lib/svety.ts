// Světy dob (src/styles/svety.css, docs/plany/svety.md): předmět, hlas a cesta každé doby na Domů.
// Další doba = nový záznam tady, barvy v svety.css a předmět v public/svety/.

/** Barva pole doby pro lištu prohlížeče (theme-color); stejná jako --pole v svety.css, hlídá tests/data/svety.test.ts. */
export const POLE: Record<number, string> = { 1: '#D2692F', 2: '#1D5541', 3: '#1B2978' };

export interface SvetDoby {
  /** číslo období v obdobi.yaml */
  obdobi: number;
  /** předmět doby na poli: soubor v public/svety/ a rozměry; `obrazek` je id v zdroje.yaml (autor a licence) */
  predmet: { soubor: string; sirka: number; vyska: number; obrazek: string };
  /** hlas doby na otázku Jak mám žít?: id citátu v zdroje.yaml; `vety` = kolik jeho vět se na Domů vejde */
  citat: string;
  vety: number;
  /** cesta, kterou doba na otázku odpovídá */
  cesta: string;
}

export const SVETY: SvetDoby[] = [
  { obdobi: 1, predmet: { soubor: 'svety/amfora.webp', sirka: 710, vyska: 1070, obrazek: 'amfora-bezci-met' }, citat: 'etika-1098a', vety: 2, cesta: 'staci-vedet-co-je-spravne' },
  { obdobi: 2, predmet: { soubor: 'svety/epikuros.webp', sirka: 660, vyska: 930, obrazek: 'epikuros-met' }, citat: 'menoikeus-132', vety: 1, cesta: 'kolik-je-dost' },
  { obdobi: 3, predmet: { soubor: 'svety/boethius.webp', sirka: 700, vyska: 1014, obrazek: 'boethius-filozofie-bsb' }, citat: 'utecha-ii-4-v-sobe', vety: 1, cesta: 'kde-je-stesti-kdyz-o-vsechno-prijdu' },
];

/** Prvních `pocet` vět citátu; vynechaný konec nenese tři tečky, protože každá věta stojí sama. */
export const prvniVety = (text: string, pocet: number): string => (text.match(/[^.?!…]+[.?!…]+/g) ?? [text]).slice(0, pocet).join('').trim();
