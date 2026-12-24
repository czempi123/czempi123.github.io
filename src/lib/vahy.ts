// Váhy (profil Pyrrhóna): důvody na dvou miskách ve dvou situacích. Bez DOM, testy v tests/data/vahy.test.ts.
// Podklad: docs/podklady/antika-dluh.md › d), tvrzení 6 a Myšlenky: stejně silný důvod proti každému důvodu je metoda
// Pyrrhónových pokračovatelů (Sextos, Základy I, 8 a 12), ne doloženě jeho; a hranice, kterou stránka musí říct: když se
// někomu ubližuje, zdržet se soudu pomáhá silnějšímu. Obě situace jsou naše.
// V první situaci má každý důvod stejně silný protějšek a váhy jde srovnat. Ve druhé přidá každý položený důvod i den,
// po který se křivda děje dál; ten leží na misce Ozvat se, takže se váhy při stejném počtu důvodů nesrovnají.

export type Strana = 'leva' | 'prava';
export type IdSituace = 'snimek' | 'batoh';
export interface Duvod { id: string; strana: Strana; text: string }
export interface Odpoved { id: string; nazev: string; vazba: string }
export interface Situace {
  id: IdSituace; nazev: string; uvod: string; otazka: string;
  misky: Record<Strana, string>;
  duvody: Duvod[];
  odpovedi: Odpoved[];
}
export const DNY = ['Po', 'Út', 'St', 'Čt', 'Pá'] as const;
/** Co váží jeden den křivdy proti jednomu důvodu. */
export const VAHA_DNE = 0.4;
/** Kolik důvodů musí ležet na každé misce, než se dá odpovědět. */
export const NEJMENE = 2;

export const SITUACE: Situace[] = [
  {
    id: 'snimek',
    nazev: 'Kdo to vynesl?',
    uvod: 'Představ si, že ve třídní skupině přistál snímek cizí soukromé zprávy. Všichni už vědí, že ho vynesla Ema. Dávej důvody na misky a zkus váhy srovnat.',
    otazka: 'Co napíšeš do skupiny?',
    misky: { leva: 'Byla to Ema', prava: 'Nebyla to Ema' },
    duvody: [
      { id: 'mela', strana: 'leva', text: 'Tu zprávu měla v telefonu.' },
      { id: 'hadka', strana: 'leva', text: 'S autorkou zprávy se nedávno pohádala.' },
      { id: 'ticho', strana: 'leva', text: 'Když se jí na to zeptali, zmlkla.' },
      { id: 'dalsi', strana: 'prava', text: 'V telefonu ji měli ještě dva další.' },
      { id: 'smir', strana: 'prava', text: 'Druhý den se zase usmířily.' },
      { id: 'tlak', strana: 'prava', text: 'Před celou třídou zmlkne leckdo.' },
    ],
    odpovedi: [
      { id: 'byla', nazev: 'Byla to Ema', vazba: 'Důvody pro to máš, jen má každý z nich stejně silný protějšek. Kdyby šlo o tebe, stačily by ti?' },
      { id: 'nebyla', nazev: 'Nebyla to Ema', vazba: 'Zastáváš se někoho, na koho ukazují všichni. Váhy ale neříkají, že to neudělala, říkají jen, že se to neví. Co by s nimi pohnulo?' },
      { id: 'nevim', nazev: 'Zatím nevím', vazba: 'Pyrrhónovi pokračovatelé z toho udělali metodu: ke každému důvodu hledej stejně silný opačný, a když se váhy srovnají, soud zdrž. Co by s nimi mohlo ještě pohnout?' },
    ],
  },
  {
    id: 'batoh',
    nazev: 'Mám se ozvat?',
    uvod: 'Představ si, že pár spolužáků každý den schová Davidovi batoh a natáčí, jak ho hledá. Zkus srovnat váhy i tady.',
    otazka: 'Co uděláš?',
    misky: { leva: 'Ozvat se', prava: 'Nechat to být' },
    duvody: [
      { id: 'prosil', strana: 'leva', text: 'Prosil je, ať toho nechají.' },
      { id: 'sam', strana: 'leva', text: 'Je na ně sám.' },
      { id: 'video', strana: 'leva', text: 'To video vidí celá škola.' },
      { id: 'pribeh', strana: 'prava', text: 'Neznám celý příběh.' },
      { id: 'legrace', strana: 'prava', text: 'Možná to myslí jako legraci.' },
      { id: 'jatake', strana: 'prava', text: 'Příště by si mohli vybrat mě.' },
    ],
    odpovedi: [
      { id: 'ozvat', nazev: 'Ozvat se', vazba: 'Důvody z druhé misky nezmizely a celý příběh možná pořád neznáš. Každý další den čekání by ale zaplatil David. Jak se ozvat, aby to pomohlo hlavně jemu?' },
      { id: 'nechat', nazev: 'Nechat to být', vazba: 'Strach, že si příště vyberou tebe, je pochopitelný. Kdo mlčí, ale nestojí uprostřed: zítra bude batoh zase pryč. Komu se to dá říct?' },
      { id: 'nevim', nazev: 'Zatím nevím', vazba: 'U Emy byla tahle věta poctivá. Tady mezitím běží další den a mlčení pomáhá těm, kdo jsou silnější. Co se dá udělat hned, i když neznáš celý příběh?' },
    ],
  },
];
export const situace = (id: IdSituace) => SITUACE.find((s) => s.id === id)!;

const pocet = (s: Situace, polozene: readonly string[], strana: Strana) => s.duvody.filter((d) => d.strana === strana && polozene.includes(d.id)).length;
/** Kolik dní uběhlo: každý nově položený důvod je den, nejvýš školní týden. První situace dny nemá. */
export const dnu = (s: Situace, tahu: number) => (s.id === 'batoh' ? Math.min(DNY.length, tahu) : 0);
/** Rozdíl vah: kladný táhne levou misku dolů. */
export function rozdil(s: Situace, polozene: readonly string[], dny: number): number {
  return pocet(s, polozene, 'leva') + dny * VAHA_DNE - pocet(s, polozene, 'prava');
}
/** Náklon ramene ve stupních, kladný = levá miska níž. */
export const naklon = (r: number) => Math.max(-13, Math.min(13, r * 4.4));

/** Leží na obou miskách stejně důvodů (a dost)? */
export function stejne(s: Situace, polozene: readonly string[]): boolean {
  const l = pocet(s, polozene, 'leva');
  return l >= NEJMENE && l === pocet(s, polozene, 'prava');
}

export function popisVah(s: Situace, polozene: readonly string[], dny: number): string {
  const l = pocet(s, polozene, 'leva');
  const p = pocet(s, polozene, 'prava');
  if (l + p === 0) return dny ? `Misky jsou prázdné. Batoh se mezitím ztratil ${krat(dny)}.` : s.uvod;
  if (s.id === 'snimek') {
    if (l === p) return stejne(s, polozene) ? 'Váhy stojí. Proti každému důvodu leží jiný, který váží stejně.' : 'Jeden důvod proti jednomu, váhy stojí. Vydrží to, když přidáš další?';
    return `Převažuje „${s.misky[l > p ? 'leva' : 'prava']}“. Najdeš důvod, který váží stejně na druhé straně?`;
  }
  const den = `Mezitím se batoh ztratil ${krat(dny)}.`;
  if (l === p) return stejne(s, polozene) ? `Důvodů je na obou miskách stejně, a váhy se přesto nesrovnaly. ${den} Každý takový den přitěžuje misce „Ozvat se“.` : `Jeden důvod proti jednomu. ${den}`;
  return `Převažuje „${s.misky[rozdil(s, polozene, dny) > 0 ? 'leva' : 'prava']}“. ${den} Co leží proti tomu?`;
}
const krat = (n: number) => ['', 'jednou', 'dvakrát', 'třikrát', 'čtyřikrát', 'pětkrát'][n];

// ─── Kresba ───────────────────────────────────────────────────────────────────
export const PLATNO_VAH = { sirka: 400, vyska: 236, stred: 200, cep: 46, rameno: 118, zaves: 92 } as const;
/** Konec ramene při daném náklonu (stupně, kladný = levá dolů). */
export function konecRamene(strana: Strana, uhel: number) {
  const z = strana === 'leva' ? -1 : 1;
  const a = (uhel * Math.PI) / 180;
  return { x: PLATNO_VAH.stred + z * PLATNO_VAH.rameno * Math.cos(a), y: PLATNO_VAH.cep - z * PLATNO_VAH.rameno * Math.sin(a) };
}
