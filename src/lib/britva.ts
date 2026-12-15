// Břitva (cesta 9, krok 6; celek 13, K2): hračka k Ockhamově břitvě. Vysvětlení visí na tyči jako visačky na
// provázcích. Student břitvou odřezává předpoklady a vidí, kolik mu jich zbylo. Co vysvětlení nepotřebuje, spadne;
// co potřebuje, břitva nepřeřízne a text řekne proč. Ve třetím případě visí dva předpoklady, které si odporují
// (Bůh drží zákony × zákony prostě jsou): břitva uřízne kterýkoli z nich, ale ne oba. Řeže oběma směry a sama
// nerozhodne, který z nich je navíc.
// Hlasy z pramene: Ockham, Summa logiky I, 12 (zásada, kterou cituje a používá), a Tomáš, Summa theologiae I, q. 2,
// a. 3, námitka 2 (břitvu proti Bohu napsal sám jako námitku). Podklad: docs/podklady/celek-13-tomas-ockham.md › c, d.
// Hračka nesmí vyznít, že břitva dokazuje, že Bůh není, ani že Ockham byl ateista (podklady › d, Pro cestu).
// Převody vlastní.

export type Druh = 'nutny' | 'navic' | 'sporny';

export interface Predpoklad {
  id: string;
  /** text visačky: jedna věta do 45 znaků */
  text: string;
  druh: Druh;
  /** co řekne text pod kresbou: po odříznutí (navic, sporny), nebo když břitva neprořízne (nutny) */
  proc: string;
}

export type IdPripadu = 'telefon' | 'strom' | 'zakony';

export interface Pripad {
  id: IdPripadu;
  /** název pohledu v přepínači */
  nazev: string;
  /** co se stalo: lístek nad tyčí */
  jev: string;
  predpoklady: Predpoklad[];
  /** text, když zbudou jen předpoklady, bez kterých to nejde */
  hotovo: string;
}

export interface Hlas {
  id: 'ockham' | 'tomas';
  citat: string;
  kdo: string;
  misto: string;
  /** pramen v src/data/zdroje.yaml */
  zdroj: string;
}

export const HLASY: Record<Hlas['id'], Hlas> = {
  ockham: {
    id: 'ockham',
    citat: 'Zbytečně se dělá víc věcmi, co jde udělat méně.',
    kdo: 'Vilém Ockham. Františkán, který v Boha věřil a břitvou odřezával věci navíc v učených teoriích.',
    misto: 'Summa logiky I, 12',
    zdroj: 'ockham-summa-logicae',
  },
  tomas: {
    id: 'tomas',
    citat: 'Zdá se, že všechno, co ve světě vidíme, se dá vysvětlit jinými principy, i když předpokládáme, že Bůh není.',
    kdo: 'Tomáš Akvinský. Tuhle námitku napsal sám proti sobě a pak na ni odpověděl.',
    misto: 'Summa theologiae I, q. 2, a. 3, námitka 2',
    zdroj: 'tomas-summa-i-2',
  },
};

export const PRIPADY: Pripad[] = [
  {
    id: 'telefon',
    nazev: 'Telefon',
    jev: 'Večer jsi položil telefon na gauč. Ráno tam není.',
    predpoklady: [
      { id: 'gauc', text: 'Večer ležel telefon na gauči.', druh: 'nutny', proc: 'Tohle víš z vlastních očí. Z toho celé vysvětlení vychází.' },
      { id: 'zlodej', text: 'V noci se do bytu vloupal zloděj.', druh: 'navic', proc: 'Zloděj by vysvětlil, proč telefon chybí. Polštáře to vysvětlí taky, a bez vloupání.' },
      { id: 'polstare', text: 'Telefon sklouzl mezi polštáře.', druh: 'nutny', proc: 'Tohle je samo vysvětlení. Bez něj nevíš, kam se telefon poděl.' },
      { id: 'nic-jineho', text: 'Zloděj nic jiného nevzal.', druh: 'navic', proc: 'Tenhle předpoklad potřebuje jen zloděj. Bez zloděje ho nepotřebuješ ani ty.' },
      { id: 'sestra', text: 'Sestra si ho půjčila a vrátila jinam.', druh: 'navic', proc: 'Může to být pravda. Dokud k tomu ale nemáš důvod, vysvětlení sestru nepotřebuje.' },
    ],
    hotovo: 'Zbyly dva předpoklady a telefon je vysvětlený. Zvedni polštář: břitva neřekne, co je pravda, jen kde začít hledat.',
  },
  {
    id: 'strom',
    nazev: 'Strom',
    jev: 'Ráno leží v parku vyvrácený starý buk. V noci byla vichřice.',
    predpoklady: [
      { id: 'znameni', text: 'Je to znamení, že se stane něco zlého.', druh: 'navic', proc: 'Znamení k pádu nic nepřidá. Strom spadl, protože foukalo a kořeny povolily.' },
      { id: 'vitr', text: 'V noci foukal silný vítr.', druh: 'nutny', proc: 'Vichřici jsi slyšel celou noc. Bez ní nevysvětlíš, co strom porazilo.' },
      { id: 'pila', text: 'Někdo mu v noci podřízl kořeny.', druh: 'navic', proc: 'Na podříznutí nemáš žádnou stopu. Vítr a staré kořeny stačí.' },
      { id: 'koreny', text: 'Buk měl staré, slabé kořeny.', druh: 'nutny', proc: 'Bez toho nevysvětlíš, proč spadl zrovna on, a ne mladé stromy vedle.' },
      { id: 'osud', text: 'Bylo mu souzeno spadnout.', druh: 'navic', proc: 'Osud nic nevysvětlí. Řekne jen, že se to stalo, a to víš i bez něj.' },
    ],
    hotovo: 'Zbyly dva předpoklady a pád je vysvětlený. Kdybys ale u kořenů našel piliny, potřeboval bys víc. Břitva chce důvod, ne co nejméně za každou cenu.',
  },
  {
    id: 'zakony',
    nazev: 'Zákony',
    jev: 'Kámen padá dnes stejně jako před tisíci lety. Proč je svět tak spolehlivý?',
    predpoklady: [
      { id: 'zakony', text: 'Věci se řídí zákony přírody.', druh: 'nutny', proc: 'Bez zákonů nevysvětlíš ani pád kamene. Na tom se shodnou všichni.' },
      { id: 'buh', text: 'Zákony drží Bůh, který svět řídí.', druh: 'sporny', proc: 'Odřízl jsi předpoklad, že zákony drží Bůh. Přesně tuhle námitku si Tomáš Akvinský napsal sám proti sobě. Odpověděl, že proměnlivý svět potřebuje něco nutného, co ho drží. Vrať to a zkus druhou stranu.' },
      { id: 'duch', text: 'V každém kameni je duch, který ho táhne dolů.', druh: 'navic', proc: 'Duch v kameni nic nepřidá. Pád vysvětlí zákon i bez něj.' },
      { id: 'proste', text: 'Zákony prostě jsou a víc za nimi není.', druh: 'sporny', proc: 'I tohle jde uříznout. Kdo ale řekne „prostě jsou“, odpoví: každé vysvětlení někde končí, i to s Bohem. Proč ne u zákonů? Vrať to a zkus uříznout druhou stranu: břitva řeže oběma směry.' },
      { id: 'vedci', text: 'Zákony platí, protože je vědci objevili.', druh: 'navic', proc: 'Kámen padal i dřív, než ho někdo změřil. Objev zákon popsal, nezpůsobil.' },
    ],
    hotovo: 'Zbyly tři předpoklady. Dva z nich si odporují a jeden by břitva uřízla. Zkus to: který?',
  },
];

/** Text, když student chce uříznout i druhý ze dvou předpokladů, které si odporují. */
export const OBA_SPORNE = 'Když uřízneš i tohle, nezbude žádná odpověď na otázku proč. Jeden z těch dvou předpokladů potřebuješ. Který, to břitva nerozhodne: musíš ty, s důvody.';

export const pripad = (id: IdPripadu): Pripad => PRIPADY.find((p) => p.id === id) ?? PRIPADY[0];

/** Co student udělal naposled: podle toho mluví text pod kresbou. */
export interface Tah {
  id: string;
  vysledek: 'uriznuto' | 'drzi' | 'vraceno';
}

/** Odříznuté předpoklady jednoho případu, v pořadí, jak padaly. */
export type Uriznute = string[];

/** Zkusit předpoklad uříznout. Nutný a druhý ze sporných zůstane viset (výsledek „drzi“). */
export function urizni(p: Pripad, uriznute: Uriznute, id: string): { uriznute: Uriznute; tah: Tah } {
  const x = p.predpoklady.find((q) => q.id === id);
  if (!x || uriznute.includes(id)) return { uriznute, tah: { id, vysledek: 'drzi' } };
  if (x.druh === 'nutny') return { uriznute, tah: { id, vysledek: 'drzi' } };
  if (x.druh === 'sporny' && uriznute.some((u) => p.predpoklady.find((q) => q.id === u)?.druh === 'sporny')) {
    return { uriznute, tah: { id, vysledek: 'drzi' } };
  }
  return { uriznute: [...uriznute, id], tah: { id, vysledek: 'uriznuto' } };
}

/** Vrátit odříznutý předpoklad zpátky na provázek. */
export function vrat(uriznute: Uriznute, id: string): { uriznute: Uriznute; tah: Tah } {
  return { uriznute: uriznute.filter((u) => u !== id), tah: { id, vysledek: 'vraceno' } };
}

/** Co ještě visí, v původním pořadí. */
export const visi = (p: Pripad, uriznute: Uriznute): Predpoklad[] => p.predpoklady.filter((q) => !uriznute.includes(q.id));

/** Co leží dole, v pořadí, jak padalo. */
export const lezi = (p: Pripad, uriznute: Uriznute): Predpoklad[] =>
  uriznute.map((u) => p.predpoklady.find((q) => q.id === u)).filter((q): q is Predpoklad => !!q);

/** Jsou pryč všechny předpoklady navíc? (Sporné do toho nepočítá: ty břitva nerozhodne.) */
export const jeHotovo = (p: Pripad, uriznute: Uriznute): boolean =>
  p.predpoklady.every((q) => q.druh !== 'navic' || uriznute.includes(q.id));

/** Čeština podle čísla: 1 předpoklad, 2–4 předpoklady, 5 a víc předpokladů. */
export function predpokladu(n: number): string {
  if (n === 1) return '1 předpoklad';
  if (n >= 2 && n <= 4) return `${n} předpoklady`;
  return `${n} předpokladů`;
}

/** Počítadlo na tyči: „Visí 3 z 5“. */
export const pocitadlo = (p: Pripad, uriznute: Uriznute): string => `Visí ${visi(p, uriznute).length} z ${p.predpoklady.length}`;

/** Text pod kresbou: říká slovy, co je na kresbě a co se právě stalo. */
export function popisBritvy(p: Pripad, uriznute: Uriznute, tah: Tah | null): string {
  const zbyva = visi(p, uriznute).length;
  const stav = `Na provázcích visí ${predpokladu(zbyva)}.`;
  if (!tah) return `${p.jev} Vysvětlení visí na provázcích. Odřízni, co nepotřebuje. ${stav}`;
  const x = p.predpoklady.find((q) => q.id === tah.id);
  if (tah.vysledek === 'vraceno') return `Visí zase. ${stav}`;
  if (tah.vysledek === 'drzi') {
    if (x?.druh === 'sporny') return `Břitva neprořízla. ${OBA_SPORNE}`;
    return `Břitva neprořízla. ${x?.proc ?? ''}`.trim();
  }
  if (x?.druh === 'sporny') return x.proc;
  if (jeHotovo(p, uriznute) && !uriznute.some((u) => p.predpoklady.find((q) => q.id === u)?.druh === 'sporny')) return p.hotovo;
  return `${x?.proc ?? ''} ${stav}`.trim();
}

/** Který hlas stojí pod kresbou: Tomáš, když student uřízl Boha; Ockham, jakmile břitva poprvé uřízla. */
export function hlasBritvy(p: Pripad, uriznute: Uriznute): Hlas | null {
  if (p.id === 'zakony' && uriznute.includes('buh')) return HLASY.tomas;
  if (uriznute.length > 0) return HLASY.ockham;
  return null;
}
