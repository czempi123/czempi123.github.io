// Dvě kupy sena (medailonek Jana Buridana, medailonky-stredovek K): osel stojí mezi dvěma stejnými kupami. Student vybere
// levou, pravou, nebo počká. Čekání se ptá, co ještě zjišťuje: „nic“ nechá osla o hladu, „která je čerstvější“ kupy
// odliší a student vybírá znovu, teď s důvodem. Rozuzlení (Vybrat, nebo počkat?) přijde až po rozhodnutí.
// Co je pramen a co náš obraz: osel v Buridanových spisech není a volbu smí vůle odložit, dokud rozum věc zkoumá (SEP,
// Buridan); dvě stejné datle jsou z první rozpravy Nesoudržnosti filozofů. Averroes odpovídá v první rozpravě
// Nesoudržnosti Nesoudržnosti (S. Van den Bergh 1954). Loňské seno a chrpy jsou náš obraz.
// Místo o cestě do Avignonu není citát: Buridan tam podává názor druhých.
// Podklad: docs/podklady/medailonky-stredovek.md › 5. Čistá data a funkce bez DOM, ostrov ostrovy/DveKupySena.svelte.

export type Kupa = 'leva' | 'prava';
export type FazeKup = 'volba' | 'zjistuj' | 'duvod' | 'konec';
export type Zjistuji = 'nic' | 'cerstvejsi';

export interface StavKup {
  faze: FazeKup;
  /** kupa, ze které osel žere; na konci bez kupy zůstal o hladu */
  kupa: Kupa | null;
  /** kupy už stejné nejsou: pravá je čerstvá */
  rozlisene: boolean;
}

export const CERSTVA: Kupa = 'prava';

export const novyStav = (): StavKup => ({ faze: 'volba', kupa: null, rozlisene: false });

/** Smí teď student vybrat kupu? */
export const vybira = (s: StavKup) => s.faze === 'volba' || s.faze === 'duvod';

export function vyber(s: StavKup, kupa: Kupa): StavKup {
  return vybira(s) ? { ...s, faze: 'konec', kupa } : s;
}
/** Počkat jde jen jednou: podruhé už osel důvod má. */
export function pockej(s: StavKup): StavKup {
  return s.faze === 'volba' ? { ...s, faze: 'zjistuj' } : s;
}
export function zjisti(s: StavKup, co: Zjistuji): StavKup {
  if (s.faze !== 'zjistuj') return s;
  return co === 'nic' ? { ...s, faze: 'konec' } : { ...s, faze: 'duvod', rozlisene: true };
}

export const jeHladovy = (s: StavKup) => s.faze === 'konec' && s.kupa === null;

/** Text pod kresbou: říká slovy, co je v kresbě vidět. Věty do 25 slov. */
export const POPISY_KUP = {
  uvod: 'Osel má hlad. Vlevo leží kupa sena a vpravo taky, stejně velká, stejně voňavá a stejně daleko.',
  leva: 'Osel žere zleva a má dobrý večer. Proč zrovna levá? Každý důvod, který tě napadne, platí i pro pravou.',
  prava: 'Osel žere zprava a má dobrý večer. Proč zrovna pravá? Každý důvod, který tě napadne, platí i pro levou.',
  ceka: 'Osel zůstal stát a kouká z jedné kupy na druhou. V břiše mu kručí.',
  hlad: 'Setmělo se. Kupy jsou pořád stejné a osel zůstal o hladu. Levou nevybral, pravou taky ne, a přece o večeři rozhodl.',
  rozdil: 'Osel přičichl k oběma. Levé seno leží na dvoře od loňska, pravé je letošní a jsou v něm chrpy.',
  cerstve: 'Osel žere čerstvé seno. Chvíle čekání mu přinesla důvod, který na začátku neměl.',
  lonske: 'Osel přežvykuje loňské seno, i když vpravo leželo lepší. Stačí důvod znát, nebo se jím musíš i řídit?',
} as const;

export function popisKup(s: StavKup): string {
  if (s.faze === 'volba') return POPISY_KUP.uvod;
  if (s.faze === 'zjistuj') return POPISY_KUP.ceka;
  if (s.faze === 'duvod') return POPISY_KUP.rozdil;
  if (s.kupa === null) return POPISY_KUP.hlad;
  if (s.rozlisene) return s.kupa === CERSTVA ? POPISY_KUP.cerstve : POPISY_KUP.lonske;
  return POPISY_KUP[s.kupa];
}

/** Otázka nad tlačítky podle fáze. */
export const OTAZKY_KUP = { volba: 'Kam osla pošleš?', zjistuj: 'Co ještě zjišťuješ?', duvod: 'Kam ho pošleš teď?' } as const;
export const KUPY: { id: Kupa; nazev: string }[] = [
  { id: 'leva', nazev: 'Levá kupa' },
  { id: 'prava', nazev: 'Pravá kupa' },
];
export const ZJISTUJI: { id: Zjistuji; nazev: string }[] = [
  { id: 'nic', nazev: 'Nic, jsou stejné' },
  { id: 'cerstvejsi', nazev: 'Která je čerstvější' },
];

/** Rozuzlení po rozhodnutí; bez JavaScriptu stojí pod kresbou rovnou. */
export const ROZUZLENI = {
  titulek: 'Vybrat, nebo počkat?',
  odstavce: [
    'Tomu oslovi se říká Buridanův. V Buridanových knihách ale žádný osel není, příběh mu připsali jiní. Sám psal, že s volbou má smysl počkat, dokud rozum ještě něco zjišťuje. Co zjišťuje osel mezi dvěma stejnými kupami?',
    'Přes dvě stě let před Buridanem vymyslel al-Ghazálí podobný příklad. Hladový člověk má před sebou dvě stejné datle a vzít si smí jen jednu. Podle al-Ghazálího po některé sáhne: vůle umí vybrat i mezi věcmi, které se v ničem neliší.',
    'Averroes mu odporoval. Hladový člověk podle něj mezi datlemi vůbec nevybírá, protože ho nasytí kterákoli. Vybírá, jestli si vezme, nebo odejde s prázdnou, a na to důvod má.',
  ],
  odkaz: { osoba: 'al-ghazali', text: 'Kdo byl al-Ghazálí' },
  otazka: 'Představ si, že se ti dvě školy líbí úplně stejně a přihláška se podává do pátku. Co ještě potřebuješ zjistit? A kdo vybere, když pátek necháš být?',
} as const;

// ─── Kresba ───────────────────────────────────────────────────────────────────

/** Plátno v jednotkách kresby a místa v něm: kupy stejně daleko od osla. */
export const PLATNO_KUP = { sirka: 400, vyska: 214, zem: 172 };
export const MISTO_KUPY: Record<Kupa, number> = { leva: 54, prava: 346 };
export const STRED = 200;
/** Kde osel stojí, když žere: tlamou v kupě. */
export const U_KUPY: Record<Kupa, number> = { leva: 138, prava: 262 };
