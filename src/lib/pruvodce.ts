// Průvodce pro toho, kdo je v atlasu poprvé (/pruvodce/, ostrov PruvodceAtlasem.svelte): nejdřív
// představení Agory (co to je, co tu najdeš), potom ukázka na jednom příběhu: čtyři zastavení, na každém si student
// něco vyzkouší a zůstane mu jedno pravidlo atlasu. Texty a čisté funkce.
// Fakta: Sókratés podle utek-z-vezeni.yaml (Platón, Kritón 49a–e; Faidón 117a–118a), Aristotelés podle
// aristoteles-odchod.yaml a citátu ailianos-iii-36, Epiktétos podle portrétu (kapitola Níkopolis), Hus podle
// profilu (kapitola Glejt).

/** Příznak v localStorage, že student průvodce otevřel; Domů mu pak „Jsem tu poprvé“ nenabízí. */
export const KLIC_PRUVODCE = 'atlas-pruvodce';
/** Zápis v deníku a stav odpovědi. */
export const ID_ZAPISU = 'pruvodce/utect';
export const ADRESA = '/pruvodce/';
export const OTAZKA_ZAPISU = 'Odsoudili tě neprávem a přátelé ti připravili útěk z vězení. Utečeš?';

export const ZASTAVENI = ['Agora', 'Co tu najdeš', 'Otázka', 'Lidé a doby', 'Mapa a čas', 'Můj deník', 'Kudy dál'] as const;

/** Zastavení, kterým začíná ukázka; před ním je představení. */
export const UKAZKA = 2;

export const PREDSTAVENI = [
  'Tržišti v Athénách se říkalo agora. Sókratés na něm zastavoval lidi a ptal se jich, co je odvaha a co spravedlnost.',
  'Tahle Agora je interaktivní atlas filozofie pro střední školy. Potkáš v ní lidi, kteří se ptali na totéž co ty: jak žít, čemu věřit, co je správné. Zatím vede od Thaléta k Janu Husovi a další doby přibývají.',
];
/** Tři lidé na polích svých dob vedle představení. */
export const TVARE_DOB: { osoba: string; svet: 1 | 2 | 3 }[] = [{ osoba: 'sokrates', svet: 1 }, { osoba: 'epiktetos', svet: 2 }, { osoba: 'hildegarda', svet: 3 }];
/** Co v Agoře je, jednou větou ke každé části. */
export const CASTI: { nazev: string; text: string }[] = [
  { nazev: 'Velké otázky', text: 'Jak mám žít? Je Bůh? Nejdřív odpovíš ty, potom filozofové. Často proti sobě.' },
  { nazev: 'Cesty', text: 'Příběh asi na půl hodiny. Rozhoduješ se v něm a na konci víš, co si myslíš a proč.' },
  { nazev: 'Lidé', text: 'Otrok, císař, řeholnice. Co zažili a na co kvůli tomu přišli.' },
  { nazev: 'Mapa a čas', text: 'Posuneš rok a vidíš, kdo právě žije, kde a s kým se mohl potkat.' },
  { nazev: 'Můj deník', text: 'Zůstává v něm, co odpovíš a napíšeš. Nikdo to neznámkuje.' },
];

export type Volba = 'uteku' | 'zustanu';
export const VOLBY: Record<Volba, { text: string; odpoved: string }> = {
  uteku: {
    text: 'Uteču.',
    odpoved: 'Sókratés utéct mohl, a neutekl. Křivda se podle něj nesmí oplácet křivdou, ani když ti někdo ublížil. Zůstal a vypil číši jedu. Komu by tvůj útěk ublížil?',
  },
  zustanu: {
    text: 'Zůstanu.',
    odpoved: 'Sókratés zůstal taky a vypil číši jedu. Křivda se podle něj nesmí oplácet křivdou, ani když ti někdo ublížil. Drží tě tam totéž, nebo něco jiného?',
  },
};
export const jeVolba = (x: unknown): x is Volba => x === 'uteku' || x === 'zustanu';

export interface Jiny { osoba: string; svet: 1 | 2 | 3; titul: string; kdy: string; text: string; citat?: string }
export const JINI: Jiny[] = [
  {
    osoba: 'aristoteles', svet: 1, titul: 'Odešel.', kdy: 'Athény, 323 př. n. l.',
    text: 'Vypráví se, že sedmdesát šest let po Sókratovi podali v Athénách žalobu i na něj. Odešel z města, a když se ho ptali proč, řekl:',
    citat: 'ailianos-iii-36',
  },
  {
    osoba: 'epiktetos', svet: 2, titul: 'Začal jinde.', kdy: 'Řím, konec 1. století',
    text: 'Narodil se jako otrok. Když získal svobodu a začal v Římě učit, císař vykázal filozofy z celé Itálie. Epiktétos odešel do Řecka a otevřel školu tam.',
  },
  {
    osoba: 'hus', svet: 3, titul: 'Neodvolal.', kdy: 'Kostnice, 1415',
    text: 'Král mu slíbil bezpečnou cestu tam i zpátky, a přesto ho v Kostnici zavřeli. Stačilo odvolat. Hus odmítl prohlásit za bludy věty, které nikdy neučil. Koncil ho odsoudil jako kacíře a Hus zaplatil životem.',
  },
];

/** Pravidlo, které si student z každého zastavení ukázky odnese (proužek papíru). */
export const PRAVIDLA = ['Nejdřív ty, potom filozof.', 'Každá doba má svou barvu.', 'Na mapě jsou jen ti, kdo právě žijí.', 'Co napíšeš, vidíš jen ty.'] as const;

/** Rozsah posuvníku let (Thalés až Hus). */
export const ROKY: [number, number] = [-600, 1415];
export const ROK_NA_ZACATKU = -399;
/** Kolik žijících se vypíše jménem; ostatní jen počtem, ať seznam na telefonu neodsune tlačítka. */
export const JMEN_NEJVYS = 8;

/** Co se zapíše do deníku: zvolená možnost a důvod, když ho student připsal. */
export const textZapisu = (v: Volba, duvod: string): string => [VOLBY[v].text, duvod.trim()].filter(Boolean).join(' ');

/** Zastavení z kotvy adresy („#3“ → 2); cokoli jiného je začátek. */
export function zastaveniZKotvy(kotva: string): number {
  const n = /^#([1-9])$/.exec(kotva);
  return n && Number(n[1]) <= ZASTAVENI.length ? Number(n[1]) - 1 : 0;
}
