// Rozeber vůz (větev jinde-asie, K1): hračka k rozhovoru krále Milindy s mnichem Nágasénou. Student odebírá z vozu kola,
// nápravu, oj a korbu a po každém kusu řekne, jestli je to pořád vůz. Pak totéž zkusí se sebou: jméno, tělo,
// vzpomínky, povaha. Od Théseovy lodi se liší tím, že se nic nevyměňuje: ptá se, jestli je kromě částí a jména ještě něco.
// Odpověď pramene přijde až po poslední odpovědi studenta. Atlas nerozhoduje, kdo má pravdu: u druhého pohledu stojí
// vedle Nágasény i Šankara, který já za částmi hájí. Nic se neukládá.
// Podklad: docs/podklady/jinde-asie.md, příběh 3, citát 3 a tvrzení c10. Převod citátu vlastní.

export type IdPohledu = 'vuz' | 'ja';

export interface Kus {
  id: string;
  /** na tlačítku, 4. pád: „Kola“, „Nápravu“ */
  koho: string;
  /** po „bez“: „kol“ */
  bez: string;
  /** co se odebráním stalo */
  stalo: string;
  /** po odpovědi Ne: „Vozem ho tedy dělala kola? Samotná kola ale vůz nejsou.“ */
  namitka: string;
}

export interface Pohled {
  id: IdPohledu;
  nazev: string;
  otazka: string;
  uvod: string;
  /** popisek, který na plátně zůstane, i když jsou všechny kusy pryč */
  jmeno: string;
  /** „vůz bez kol“ × „ty bez jména“ */
  co: string;
  kusy: Kus[];
  /** poslední věty, až je všechno odebrané a zodpovězené */
  zaver: string;
}

export const POHLEDY: Pohled[] = [
  {
    id: 'vuz',
    nazev: 'Vůz',
    otazka: 'Je to pořád vůz?',
    uvod: 'Vůz má kola, nápravu, oj a korbu. Odeber jeden kus a řekni, jestli je to pořád vůz.',
    jmeno: 'vůz',
    co: 'vůz',
    kusy: [
      { id: 'kola', koho: 'Kola', bez: 'kol', stalo: 'Kola leží na zemi a vůz nikam nedojede.', namitka: 'Vozem ho tedy dělala kola? Samotná kola ale vůz nejsou.' },
      { id: 'naprava', koho: 'Nápravu', bez: 'nápravy', stalo: 'Náprava leží na zemi a kola nemá co držet.', namitka: 'Vozem ho tedy dělala náprava? Samotná náprava ale vůz není.' },
      { id: 'oj', koho: 'Oj', bez: 'oje', stalo: 'Oj leží na zemi a koně nemají za co táhnout.', namitka: 'Vozem ho tedy dělala oj? Samotná oj ale vůz není.' },
      { id: 'korba', koho: 'Korbu', bez: 'korby', stalo: 'Korba leží na zemi a král nemá kde stát.', namitka: 'Vozem ho tedy dělala korba? Samotná korba ale vůz není.' },
    ],
    zaver: 'Nic se neztratilo, všechny čtyři kusy leží na zemi. Král s mnichem se shodli, že „vůz“ je jméno, které používáme, když jsou kusy pohromadě.',
  },
  {
    id: 'ja',
    nazev: 'Ty',
    otazka: 'Jsi to pořád ty?',
    uvod: 'Teď zkus totéž se sebou: jméno, tělo, vzpomínky, povaha. Odeber jeden kus a řekni, jestli jsi to pořád ty.',
    jmeno: 'já',
    co: 'ty',
    kusy: [
      { id: 'jmeno', koho: 'Jméno', bez: 'jména', stalo: 'Představ si, že tě nikdo neosloví jménem, protože žádné nemáš.', namitka: 'Tebou tě tedy dělalo jméno? Stejně se ale může jmenovat i někdo jiný.' },
      { id: 'telo', koho: 'Tělo', bez: 'těla', stalo: 'Představ si, že nemáš ruce, hlas ani tvář v zrcadle.', namitka: 'Tebou tě tedy dělalo tělo? Stačilo by, i kdyby si nic nepamatovalo?' },
      { id: 'vzpominky', koho: 'Vzpomínky', bez: 'vzpomínek', stalo: 'Představ si, že si nepamatuješ rodiče, školu ani včerejšek.', namitka: 'Tebou tě tedy dělaly vzpomínky? Co ty, na které se časem zapomene?' },
      { id: 'povaha', koho: 'Povahu', bez: 'povahy', stalo: 'Představ si, že není poznat, co tě rozesměje a co naštve.', namitka: 'Tebou tě tedy dělala povaha? Stejně tvrdohlavých nebo veselých lidí je ale víc.' },
    ],
    zaver: 'Podle mnicha Nágasény za těmi kusy žádné další já nehledej. Indický učitel Šankara by nesouhlasil: nejhlubší já se podle něj odebrat nedá. Kdo z nich má podle tebe blíž k pravdě?',
  },
];

/** Rozhovor z pramene; ukáže se, až student rozebere celý vůz. */
export const ROZHOVOR = {
  vety: [
    { kdo: 'Nágaséna', text: 'Je vůz oj?' },
    { kdo: 'Král', text: 'To jsem neřekl.' },
    { kdo: 'Nágaséna', text: 'Je to tedy náprava?' },
    { kdo: 'Král', text: 'Jistě ne.' },
  ],
  misto: 'Milindovy otázky II, 1, 1',
  /** pramen v src/data/zdroje.yaml */
  zdroj: 'milindovy-otazky',
} as const;

export const pohledVozu = (id: string): Pohled => POHLEDY.find((p) => p.id === id) ?? POHLEDY[0];

export interface Stav {
  /** odebrané kusy v pořadí, jak šly pryč */
  venku: string[];
  /** odpovědi studenta na otázku po každém kusu (true = pořád ano) */
  odpovedi: boolean[];
}
export const PRAZDNY: Stav = { venku: [], odpovedi: [] };

/** Čeká kresba na odpověď? Další kus jde odebrat až po ní. */
export const ceka = (s: Stav): boolean => s.venku.length > s.odpovedi.length;
export const jeHotovo = (p: Pohled, s: Stav): boolean => s.odpovedi.length === p.kusy.length;

export function odeber(p: Pohled, s: Stav, id: string): Stav {
  if (ceka(s) || s.venku.includes(id) || !p.kusy.some((k) => k.id === id)) return s;
  return { ...s, venku: [...s.venku, id] };
}
export const odpovez = (s: Stav, porad: boolean): Stav => (ceka(s) ? { ...s, odpovedi: [...s.odpovedi, porad] } : s);

/** Kusy, které jsou ještě na místě, v původním pořadí. */
export const zbyva = (p: Pohled, s: Stav): Kus[] => p.kusy.filter((k) => !s.venku.includes(k.id));

const kus = (p: Pohled, id: string): Kus => p.kusy.find((k) => k.id === id)!;

/** „bez kol, bez oje a bez korby“ */
export function bezCeho(p: Pohled, venku: readonly string[]): string {
  const casti = venku.map((id) => `bez ${kus(p, id).bez}`);
  return casti.length < 2 ? casti.join('') : `${casti.slice(0, -1).join(', ')} a ${casti[casti.length - 1]}`;
}

/** Text pod kresbou: co se stalo a co dál. */
export function popisVozu(p: Pohled, s: Stav): string {
  if (s.venku.length === 0) return p.uvod;
  const posledni = kus(p, s.venku[s.venku.length - 1]);
  if (ceka(s)) return `${posledni.stalo} ${p.otazka}`;
  const prvniNe = s.odpovedi.indexOf(false);
  if (jeHotovo(p, s)) {
    const hranice = prvniNe === -1
      ? (p.id === 'vuz' ? 'Podle tebe je to vůz, i když z něj nic nezbylo na místě.' : 'Podle tebe jsi to pořád ty, i když nic nezbylo na místě.')
      : (p.id === 'vuz' ? `Podle tebe to přestal být vůz ${bezCeho(p, s.venku.slice(0, prvniNe + 1))}.` : `Podle tebe už to nejsi ty ${bezCeho(p, s.venku.slice(0, prvniNe + 1))}.`);
    return `${hranice} ${p.zaver}`;
  }
  if (!s.odpovedi[s.odpovedi.length - 1]) return `${posledni.namitka} Odeber další kus, nebo všechno vrať a začni jiným.`;
  return `Takže pořád ${p.co}, i ${bezCeho(p, s.venku)}. Odeber další kus.`;
}
