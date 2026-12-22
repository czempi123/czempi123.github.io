// Světy dob (src/styles/svety.css, docs/plany/svety.md): předmět, hlas a cesta každé doby na Domů.
// Další doba = nový záznam tady, barvy v svety.css a předmět v public/vystrizky/.

/** Barva pole doby pro lištu prohlížeče (theme-color); stejná jako --pole v svety.css, hlídá tests/data/svety.test.ts. */
export const POLE: Record<number | 'tvuj', string> = { 1: '#D2692F', 2: '#1D5541', 3: '#1B2978', tvuj: '#2A2521' };

/** Svět stránky podle jejího období: doba, která svět nemá, a stránka bez období jsou na neutrálním listu (0). */
export const svetStranky = (obdobi?: number): 0 | 1 | 2 | 3 => (obdobi && obdobi in POLE ? (obdobi as 1 | 2 | 3) : 0);

/** Lidé jako výstřižky v hlavičce své stránky: id obrázku v zdroje.yaml → soubor v public/ s průhledným pozadím
    a okrajem papíru. Obraz, který se vystřihnout nedá (rukopis, deskový obraz), tu není a leží na stránce celý. */
export const VYSTRIZKY: Record<string, { soubor: string; sirka: number; vyska: number }> = {
  'sokrates-louvre': { soubor: 'vystrizky/sokrates.webp', sirka: 783, vyska: 1080 },
  'platon-smk': { soubor: 'vystrizky/platon.webp', sirka: 678, vyska: 1018 },
  'aristoteles-smk': { soubor: 'vystrizky/aristoteles.webp', sirka: 594, vyska: 1072 },
  'epikuros-met': { soubor: 'vystrizky/epikuros.webp', sirka: 666, vyska: 943 },
  'seneca-smb': { soubor: 'vystrizky/seneca.webp', sirka: 652, vyska: 794 },
  'marcus-jezdec': { soubor: 'vystrizky/marcus.webp', sirka: 787, vyska: 838 },
  'diogenes-carpi': { soubor: 'vystrizky/diogenes.webp', sirka: 742, vyska: 1080 },
  'epiktetos-1715': { soubor: 'vystrizky/epiktetos.webp', sirka: 728, vyska: 911 },
  'herakleitos-aic': { soubor: 'vystrizky/herakleitos.webp', sirka: 1277, vyska: 1080 },
  'boethius-filozofie-bsb': { soubor: 'vystrizky/boethius.webp', sirka: 708, vyska: 1003 },
  'averroes-liber-de-herbis': { soubor: 'vystrizky/averroes.webp', sirka: 546, vyska: 856 },
  'hildegarda-scivias': { soubor: 'vystrizky/hildegarda.webp', sirka: 458, vyska: 1030 },
  'abelard-heloisa-ruze': { soubor: 'vystrizky/abelard-heloisa.webp', sirka: 725, vyska: 798 },
  'hus-jensky-kodex': { soubor: 'vystrizky/hus.webp', sirka: 680, vyska: 1087 },
};

/** Lidé ze společného obrazu na své kartě v Lidech a směrech: id osoby → její polovina výstřižku. */
export const VYSTRIZKY_OSOB: Record<string, { soubor: string; sirka: number; vyska: number }> = {
  abelard: { soubor: 'vystrizky/abelard.webp', sirka: 216, vyska: 492 },
  heloisa: { soubor: 'vystrizky/heloisa.webp', sirka: 286, vyska: 538 },
};

export interface SvetDoby {
  /** číslo období v obdobi.yaml */
  obdobi: number;
  /** předmět doby na poli: soubor v public/vystrizky/ a rozměry; `obrazek` je id v zdroje.yaml (autor a licence) */
  predmet: { soubor: string; sirka: number; vyska: number; obrazek: string };
  /** hlas doby na otázku Jak mám žít?: id citátu v zdroje.yaml; `vety` = kolik jeho vět se na Domů vejde */
  citat: string;
  vety: number;
  /** cesta, kterou doba na otázku odpovídá */
  cesta: string;
}

export const SVETY: SvetDoby[] = [
  { obdobi: 1, predmet: { soubor: 'vystrizky/amfora.webp', sirka: 717, vyska: 1080, obrazek: 'amfora-bezci-met' }, citat: 'etika-1098a', vety: 2, cesta: 'staci-vedet-co-je-spravne' },
  { obdobi: 2, predmet: { soubor: 'vystrizky/epikuros.webp', sirka: 666, vyska: 943, obrazek: 'epikuros-met' }, citat: 'menoikeus-132', vety: 1, cesta: 'kolik-je-dost' },
  { obdobi: 3, predmet: { soubor: 'vystrizky/boethius.webp', sirka: 708, vyska: 1003, obrazek: 'boethius-filozofie-bsb' }, citat: 'utecha-ii-4-v-sobe', vety: 1, cesta: 'kde-je-stesti-kdyz-o-vsechno-prijdu' },
];

/** Prvních `pocet` vět citátu; vynechaný konec nenese tři tečky, protože každá věta stojí sama. */
export const prvniVety = (text: string, pocet: number): string => (text.match(/[^.?!…]+[.?!…]+/g) ?? [text]).slice(0, pocet).join('').trim();
