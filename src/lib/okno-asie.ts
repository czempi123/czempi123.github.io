// Vložená mapka oddílu Mezitím jinde (větev jinde-asie, K1): jeden pevný výřez od Říma a Athén po Luo-jang pro všechna
// období. Student na něm hned vidí, jak daleko od Řecka to je; proto se výřez nepočítá z míst scény.
// Řeky, místa a krajiny jsou ověřené v docs/podklady/mapa-orientace.md › Okno do Asie.
import type { Vyrez } from './mapa';

export const VYREZY_OKNA: { notebook: Vyrez; telefon: Vyrez } = {
  notebook: { sirka: 920, vyska: 450, stred: [67.5, 30], meritko: 566, rovnobezky: [5, 30] },
  telefon: { sirka: 390, vyska: 204, stred: [67.5, 30], meritko: 240, rovnobezky: [5, 30] },
};

/** Řeky, které mapka pojmenuje; ostatní toky zůstanou beze jména. */
export const REKY_OKNA = ['Indus', 'Ganga', 'Žlutá řeka', 'Jang-c’'] as const;

type KrajinaOkna = { nazev: string; druh: 'krajina'; souradnice: [number, number] };
const INDIE: KrajinaOkna = { nazev: 'Indie', druh: 'krajina', souradnice: [77.8, 20.8] };
const CINA: KrajinaOkna = { nazev: 'Čína', druh: 'krajina', souradnice: [108.5, 26.5] };
const PERSIE: KrajinaOkna = { nazev: 'Persie', druh: 'krajina', souradnice: [55, 32.2] };
const BAKTRIE: KrajinaOkna = { nazev: 'Baktrie', druh: 'krajina', souradnice: [66, 35.2] };

/** Krajiny mapky podle období, ze kterého se student dívá: v době krále Milindy byla mezi Řeky a Indií Baktrie. */
export const krajinyOkna = (obdobi: number): KrajinaOkna[] => (obdobi === 2 ? [INDIE, CINA, BAKTRIE] : [INDIE, CINA, PERSIE]);
