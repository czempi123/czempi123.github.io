// Socha (profil Plótína): šest vět na soše a dláto. Bez DOM, testy v tests/data/socha.test.ts.
// Podklad: docs/podklady/antika-dluh-3.md › a) › Socha a › c). Plótínos (Enneady I, 6, 9) radí ubírat jako sochař; co je
// nános, říká I, 6, 5: nestřídmost, nespravedlnost, zbabělost a závist, a pod ním je zlato. Socha a zlato jsou u něj dva
// obrazy a text to říká. Věty na cedulkách a místa, kde se dláto zastaví, jsou naše. Na cedulkách nesmí být vzhled ani
// tělo, konec neukáže tvář a nic nehodnotí.

export type IdCedulky = 'zavist' | 'ticho' | 'bracha' | 'strach' | 'smutek' | 'rec';
/** odseknuto = kus odpadl, narazilo = dláto se zastavilo o zlato, nechano = student ho nechal být */
export type StavKusu = 'odseknuto' | 'narazilo' | 'nechano';

export interface Cedulka {
  id: IdCedulky;
  text: string;
  /** Jméno kusu, který leží na zemi. Kde chybí, není to nános a dláto ho neodsekne. */
  nanos?: string;
  /** Co se stalo po úderu dlátem. */
  uder: string;
  /** Co na to, že student kus nechal být. */
  nechat: string;
  /** Kde kus na soše sedí a jak je velký. */
  x: number; y: number; r: number;
}

export const CEDULKY: Cedulka[] = [
  {
    id: 'zavist', text: 'Závidím kamarádce úspěch.', nanos: 'závist', x: 181, y: 88, r: 17,
    uder: 'Závist odpadla a pod ní svítí zlato. Plótínos ji jmenuje mezi tím, co se na duši nalepí jako hlína. Kamarádka ti svým úspěchem nic nevzala. Co na místě závisti zbude?',
    nechat: 'Závist zůstává na místě. Plótínos by dláto zvedl: podle něj není kus tebe, jen na tobě lpí. K čemu ti je?',
  },
  {
    id: 'ticho', text: 'Moc toho nenamluvím.', x: 219, y: 112, r: 15,
    uder: 'Dláto narazilo na zlato a dál nejde. Tohle není nános. Kdo mluví málo, nikomu tím neubližuje. Komu to vlastně vadí, tobě, nebo druhým?',
    nechat: 'Dláto by tu stejně narazilo na zlato, tohle není nános. Kdo mluví málo, nikomu tím neubližuje. Komu to vlastně vadí, tobě, nebo druhým?',
  },
  {
    id: 'bracha', text: 'Když něco rozbiju, svádím to na bráchu.', nanos: 'výmluva', x: 136, y: 204, r: 20,
    uder: 'Výmluva leží na zemi. Plótínos mluví o duši, na kterou se nalepila nespravedlnost, a tuhle zatím odnášel brácha. Co se změní pro něj?',
    nechat: 'Výmluva zůstává na soše. Tuhle hlínu ale nenosíš jen ty. Plótínos by ji odsekl, protože nespravedlnost k duši nepatří. Co by na to řekl brácha?',
  },
  {
    id: 'strach', text: 'Nezastanu se kamaráda, bojím se.', nanos: 'zbabělost', x: 204, y: 214, r: 20,
    uder: 'Odpadla zbabělost, strach ne. Bát se můžeš dál. K nánosu patří až to, že strach rozhodne za tebe. Co nejmenšího jde pro kamaráda udělat, i když se bojíš?',
    nechat: 'Zůstává to na soše. Strach by z ní nikdo sekat nemusel. Plótínos by odsekl zbabělost, tedy chvíli, kdy strach rozhodne za tebe. Poznáš ty dvě věci od sebe?',
  },
  {
    id: 'smutek', text: 'Je mi smutno.', x: 268, y: 206, r: 19,
    uder: 'Dláto se zastavilo. Tohle není nános ani chyba, kterou máš ze sebe dostat. Když smutek trvá dlouho, řekni o něm někomu, komu věříš.',
    nechat: 'I dláto by se tu zastavilo. Tohle není nános ani chyba, kterou máš ze sebe dostat. Když smutek trvá dlouho, řekni o něm někomu, komu věříš.',
  },
  {
    id: 'rec', text: 'Mluvím jinak než ostatní.', x: 192, y: 160, r: 15,
    uder: 'Dláto cinklo o zlato. Tohle není nános. Přízvuk, nářečí ani vlastní slova z nikoho horšího člověka nedělají. Kdo by chtěl tuhle větu odseknout a co by tím získal?',
    nechat: 'Dláto by tu jen cinklo o zlato, tohle není nános. Přízvuk, nářečí ani vlastní slova z nikoho horšího člověka nedělají. Kdo by chtěl tuhle větu odseknout a co by tím získal?',
  },
];

/** Otázka u cedulky, dokud student nerozhodl. */
export function otazkaCedulky(i: number): string {
  const veta = `„${CEDULKY[i].text}“`;
  if (i === 0) return `Plótínos radí pracovat na sobě jako sochař na soše: ubrat, co přebývá. Představ si, že na téhle soše visí šest vět o tobě a dláto držíš ty. Na první stojí ${veta} Je to jen nalepené, nebo to patří k tobě?`;
  if (i === CEDULKY.length - 1) return `Poslední cedulka: ${veta} Odseknout, nebo nechat být?`;
  return i % 2 ? `Na další cedulce stojí ${veta} Je to nános, nebo kus tebe?` : `A co tahle věta? ${veta} Odseknout, nebo nechat být?`;
}

/** Co udělá dláto: nános odpadne, jinde se zastaví. */
export const poUderu = (c: Cedulka): StavKusu => (c.nanos ? 'odseknuto' : 'narazilo');
export const vazbaKusu = (c: Cedulka, stav: StavKusu): string => (stav === 'nechano' ? c.nechat : c.uder);

const vycet = (s: string[]) => (s.length < 2 ? s.join('') : `${s.slice(0, -1).join(', ')} a ${s.at(-1)}`);
/** Socha po poslední cedulce. Říká, co je vidět, a nic nehodnotí. */
export function popisKonce(stavy: Partial<Record<IdCedulky, StavKusu>>): string {
  const naZemi = CEDULKY.filter((c) => stavy[c.id] === 'odseknuto').map((c) => c.nanos!);
  const zeme = naZemi.length ? `Na zemi leží ${vycet(naZemi)}.` : 'Na zemi neleží nic, dláto zůstalo čisté.';
  const zlato = Object.values(stavy).some((s) => s !== 'nechano') ? ' Kam dláto dosáhlo, svítí zlato.' : ' Zlato pod hlínou není vidět.';
  return `${zeme}${zlato} Tvář socha nemá, protože hotová není. Sochař podle Plótína tesat nepřestává.`;
}

export const VYKLAD = 'Plótínos nemyslí, že jsi špatný kámen. Myslí, že jsi zlato, na kterém je hlína. O soše píše na jednom místě a o zlatě na jiném, tady stojí oba obrazy dohromady. Dláto patří na závist nebo zbabělost. Na tělo, na smutek ani na to, že mluvíš málo, nepatří.';

export const NAMITKA = {
  otazka: 'Kdo ale určí, co je nános a co jsi ty?',
  odpovedi: [
    { id: 'ja', text: 'Jedině já', vazba: 'Zevnitř tě nikdo nezná líp. Závist si ale člověk umí hezky pojmenovat a smutek si někdy vyčítá jako vinu. Podle čeho poznáš, že se nepleteš?' },
    { id: 'druzi', text: 'Lidé, kteří mě znají', vazba: 'Zvenku je občas vidět, co si nechceš přiznat. Jenže někdo by z tebe rád odsekl i to, co se mu jen nehodí. Jak ty dva od sebe rozeznáš?' },
    { id: 'dobro', text: 'To, co je dobré', vazba: 'Pak se neptáš, co se komu líbí. Vezmi závist a vedle ní to, že někdo mluví málo. V čem přesně je mezi nimi rozdíl?' },
  ],
  zaver: 'Plótínos odpovídá ctností: pracuj na soše, dokud nezazáří. Co se líbí druhým, u něj nerozhoduje. Co všechno je ctnost, ale musíš zjistit dřív, než zvedneš dláto.',
} as const;

// ─── Kresba ───────────────────────────────────────────────────────────────────
export const PLATNO_SOCHY = { sirka: 400, vyska: 300, zem: 272 } as const;
/** Hrot dláta v klidu; tělo dláta od něj míří doprava dolů. */
export const DLATO = { x: 318, y: 208 } as const;
/** Poprsí bez tváře: hlava, krk a ramena v plášti. */
export const SOCHA = 'M200,42 C226,42 241,62 240,88 C239,110 230,126 220,135 L222,154 C248,162 284,166 297,190 C305,208 303,232 300,250 L100,250 C97,230 95,208 104,190 C117,167 152,162 178,154 L180,135 C169,126 161,110 160,88 C159,62 174,42 200,42 Z';
export const SKLADY = 'M178,154 Q188,186 236,250 M150,166 Q160,206 188,250 M250,166 Q246,196 262,250 M120,180 Q122,214 134,250';
export const PODSTAVEC = `M118,250 H282 L288,${PLATNO_SOCHY.zem} H112 Z`;

const f = (n: number) => Math.round(n * 10) / 10;
/** Hrouda hlíny: nepravidelný mnohoúhelník kolem počátku, pro stejné semeno vždy stejný. */
export function hrouda(r: number, semeno: number): string {
  let s = (semeno * 7919 + 104729) % 233280;
  const n = 11;
  const body = Array.from({ length: n }, (_, i) => {
    s = (s * 9301 + 49297) % 233280;
    const u = (i * 2 * Math.PI) / n;
    const d = r * (0.84 + (s / 233280) * 0.32);
    return `${f(d * Math.cos(u))},${f(d * 0.88 * Math.sin(u))}`;
  });
  return `M${body.join(' L')} Z`;
}
/** Osvětlená strana hroudy: menší hrouda posunutá k levému hornímu kraji. */
export const osvetleni = (r: number) => ({ d: r * 0.62, x: f(-r * 0.2), y: f(-r * 0.2) });
/** Stinná strana poprsí (ořezává ji obrys sochy). */
export const STIN_SOCHY = 'M214,30 C226,70 224,112 212,140 L214,158 C240,180 252,214 250,260 H320 V30 Z';
/** Vryp po dlátu, kterým je vidět zlato. */
export const VRYP = 'M-7,-5 L6,-1 L8,3 L-4,2 Z';
/** Kam na zem spadne kolikátý kus. */
export const naZem = (k: number) => ({ x: 62 - k * 6 + (k % 2) * 34, y: PLATNO_SOCHY.zem + 6 + (k % 2) * 6, uhel: 40 + k * 65 });

/** Náhrada bez JavaScriptu: co by student v kresbě zjistil. */
export const BEZ_SKRIPTU = [
  'Plótínos radí pracovat na sobě jako sochař na soše: ubrat, co přebývá. Přebývá závist, výmluva, kterou odnese brácha, nebo zbabělost, když se nezastaneš kamaráda. Pod nimi je podle něj zlato.',
  'Jsou ale věty, o které by se dláto zastavilo: „Moc toho nenamluvím.“ „Je mi smutno.“ „Mluvím jinak než ostatní.“ To není nános.',
  `${NAMITKA.otazka} ${NAMITKA.zaver}`,
];
