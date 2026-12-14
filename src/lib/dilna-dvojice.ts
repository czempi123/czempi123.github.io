// Ukázková data dvojice pro dílnu společného portrétu (/dilna/spolecny-portret/, celek 15, K2). Abelárd a Héloïsa
// přijdou do lide.yaml a jejich místa do mista.yaml až v P7a; do té doby dílna ukazuje šablonu na těchto záznamech
// (podle návrhu v docs/podklady/celek-15-data.md, souřadnice zatím neověřené). Jakmile jsou osoby v datech,
// dílna vezme skutečné záznamy a tenhle soubor jde smazat.
import { Misto, Osoba, type TOsoba } from './schema';
import { osoby, mistaPodleId } from './data';

const UKAZKA_OSOB: TOsoba[] = [
  Osoba.parse({
    id: 'abelard', jmeno: 'Petr Abelárd', jmeno2: 'Petra Abeláda',
    narozen: { rok: 1079, priblizne: true }, zemrel: { rok: 1142 },
    obdobi: 3, hloubka: 'portret', nabozenstvi: ['krestanstvi'],
    mista: [
      { misto: 'le-pallet', role: 'narozeni', rok: 1079, priblizne: true, zdroj: 'sep-abelard' },
      { misto: 'pariz', role: 'pusobeni', od: 1100, do: 1117, priblizne: true, zdroj: 'sep-abelard' },
      { misto: 'saint-denis', role: 'pobyt', od: 1117, do: 1121, priblizne: true, zdroj: 'sep-abelard' },
      { misto: 'paraclet', role: 'pusobeni', od: 1122, do: 1126, priblizne: true, zdroj: 'sep-abelard' },
      { misto: 'cluny', role: 'pobyt', od: 1140, do: 1141, zdroj: 'sep-abelard' },
      { misto: 'saint-marcel', role: 'smrt', rok: 1142, zdroj: 'sep-abelard' },
    ],
    kdo: 'Ukázka: učitel logiky v Paříži, mnich a opat.',
    proc: 'Ukázka: věta, proč si ho pamatujeme, doplní P7a.',
    atribut: { ikona: 'scroll', nazev: 'svitek', proc: 'Ukázka atributu; skutečný navrhne P7a.', zdroj: 'sep-abelard' },
    zdroje: ['sep-abelard'],
  }),
  Osoba.parse({
    id: 'heloisa', jmeno: 'Héloïsa', jmeno2: 'Héloïsy', zena: true,
    narozen: { rok: 1100, priblizne: true }, zemrel: { rok: 1164 },
    obdobi: 3, hloubka: 'portret', nabozenstvi: ['krestanstvi'],
    mista: [
      { misto: 'argenteuil', role: 'studium', zdroj: 'abelard-historia' },
      { misto: 'pariz', role: 'studium', od: 1115, do: 1117, priblizne: true, zdroj: 'abelard-historia' },
      { misto: 'argenteuil', role: 'pobyt', od: 1117, do: 1129, priblizne: true, zdroj: 'abelard-historia' },
      { misto: 'paraclet', role: 'pusobeni', od: 1129, do: 1164, zdroj: 'sep-abelard' },
      { misto: 'paraclet', role: 'smrt', rok: 1164, zdroj: 'sep-abelard' },
    ],
    kdo: 'Ukázka: vzdělaná žena, později abatyše kláštera Paraclet.',
    proc: 'Ukázka: věta, proč si ji pamatujeme, doplní P7a.',
    atribut: { ikona: 'pen', nazev: 'pero', proc: 'Ukázka atributu; skutečný navrhne P7a.', zdroj: 'heloisa-dopisy' },
    zdroje: ['heloisa-dopisy'],
  }),
];

/** Místa dvojice, která v mista.yaml ještě nejsou (návrh P6; P7a ověří souřadnice). */
const UKAZKA_MIST = [
  { id: 'le-pallet', nazev: 'Le Pallet', dnes: 'Le Pallet, Francie', souradnice: [-1.336, 47.138] },
  { id: 'pariz', nazev: 'Paříž', dnes: 'Paříž, Francie', souradnice: [2.349, 48.853] },
  { id: 'saint-denis', nazev: 'Saint-Denis', dnes: 'Saint-Denis, Francie', souradnice: [2.36, 48.936] },
  { id: 'paraclet', nazev: 'Paraclet', dnes: 'Ferreux-Quincey, Francie', souradnice: [3.598, 48.477] },
  { id: 'cluny', nazev: 'Cluny', dnes: 'Cluny, Francie', souradnice: [4.659, 46.434] },
  { id: 'saint-marcel', nazev: 'Saint-Marcel', dnes: 'Saint-Marcel u Chalon-sur-Saône, Francie', souradnice: [4.868, 46.77] },
  { id: 'argenteuil', nazev: 'Argenteuil', dnes: 'Argenteuil, Francie', souradnice: [2.25, 48.947] },
].map((m) => Misto.parse(m));

/** Dvojice dílny: skutečné záznamy z lide.yaml, když už tam jsou, jinak ukázka. */
export const dvojiceDilny: [TOsoba, TOsoba] = [
  osoby.get('abelard') ?? UKAZKA_OSOB[0],
  osoby.get('heloisa') ?? UKAZKA_OSOB[1],
];
/** Místa ukázky, která v datech chybějí (MiniMapa je dostane přes `mistaNavic`). */
export const mistaDilny = UKAZKA_MIST.filter((m) => !mistaPodleId.has(m.id));
/** Dílna stojí na ukázce, dokud dvojice není v datech. */
export const dilnaNaUkazce = !osoby.has('abelard') || !osoby.has('heloisa');
