// Válec (profil Chrýsippa): totéž strčení do válce, kužele a krychle. Bez DOM, testy v tests/data/valec.test.ts.
// Podklad: docs/podklady/antika-dluh-2.md › b) › Válec: co kresba smí tvrdit. V prameni je válec a káča (Cicero, O osudu
// 42–43; Gellius VII, 2, 11–13), krychle je naše a text ji Chrýsippovi nepřipisuje. Válcem odpovídal viníkům, kteří se
// vymlouvali na osud: kdo ránu dostal, za ni nemůže, a kresba to musí říct. Válec si svůj tvar nevybral (IEP): tahle
// námitka uzavírá kresbu.

export type IdTelesa = 'valec' | 'kuzel' | 'krychle';
export type Draha = 'rovne' | 'zatoci' | 'stane';
export const TELESA: { id: IdTelesa; nazev: string; draha: Draha; uvod: string; po: string }[] = [
  {
    id: 'valec', nazev: 'Válec', draha: 'rovne',
    uvod: 'Na stole leží válec a z levé strany do něj strčíš. Kam se vydá?',
    po: 'Válec se rozjel rovně a zastavil se, až když strčení vyprchalo.',
  },
  {
    id: 'kuzel', nazev: 'Kužel', draha: 'zatoci',
    uvod: 'Na stejném místě teď leží kužel. Strčení bude stejně silné a ze stejné strany. Kam se vydá?',
    po: 'Kužel se stočil do oblouku kolem vlastní špičky. Ruka přitom udělala přesně totéž co předtím.',
  },
  {
    id: 'krychle', nazev: 'Krychle', draha: 'stane',
    uvod: 'Zbývá krychle. Ruka se nezmění ani tentokrát. Kam se vydá?',
    po: 'Krychle kousek popojela a stojí.',
  },
];
export const DRAHY: { id: Draha; tip: string; bylo: string }[] = [
  { id: 'rovne', tip: 'Pojede rovně', bylo: 'jel rovně' },
  { id: 'zatoci', tip: 'Zatočí', bylo: 'zatočil' },
  { id: 'stane', tip: 'Hned se zastaví', bylo: 'hned stál' },
];
/** Co těleso udělalo, do řádku pod kresbou (krychle je ženského rodu). */
export const UDELALO: Record<IdTelesa, string> = { valec: 'jel rovně', kuzel: 'zatočil', krychle: 'hned stála' };
export const VYZVA = 'Teď strč: potáhni ruku k tělesu, nebo použij tlačítko.';
export const SOUHRN = 'Třikrát totéž strčení a tři různé pohyby. O tom, že se těleso pohne, rozhodla ruka. O tom, jak se pohne, rozhodl tvar.';

/** Věta po strčení: co se stalo a jak to sedí na tip. */
export function poStrceni(i: number, tip: Draha): string {
  const t = TELESA[i];
  const vazba = tip === t.draha ? 'Tvůj tip vyšel.' : `Tvůj tip byl jiný: „${DRAHY.find((d) => d.id === tip)!.tip}“.`;
  return `${t.po} ${vazba}${i === TELESA.length - 1 ? ` ${SOUHRN}` : ''}`;
}

// ─── Rozhovor ─────────────────────────────────────────────────────────────────
/** Situace je naše. Je to běžná výtka mezi kamarády, ne ubližování. */
export const VETA = 'To byla blbá přihrávka.';
export const ROZHOVOR = {
  uvod: `Představ si, že strčení je věta. Kamarád ti po zápase řekne: „${VETA}“ Co odpovíš?`,
  odpovedi: [
    { id: 'valec', text: '„Tvoje byly horší.“', vazba: 'Věta jede dál stejným směrem, jen teď míří na něj. Možná máš i pravdu. Když se z toho stane hádka, stačí říct, že začal on?' },
    { id: 'kuzel', text: '„Hele, kdy hrajeme příště?“', vazba: 'Věta se stočila jinam a hádka nebude. Zůstalo ale něco, co by mezi vámi mělo zaznít?' },
    { id: 'krychle', text: '„Jo, ta mi nevyšla.“', vazba: 'Strčení se zastavilo u tebe. Šlo by to stejně, kdyby ta přihrávka byla dobrá?' },
  ] satisfies { id: IdTelesa; text: string; vazba: string }[],
} as const;

/** Komu Chrýsippos válcem odpovídal, a o kom válec nemluví. */
export const VYKLAD = [
  'Chrýsippos mluvil o válci a káče, když se někdo po špatném činu vymlouval na osud. Bez strčení by se nepohnuly. Jak se pohnou, je ale v nich. Stejně tak „on si začal“ vysvětlí ránu, ne tvoji odpověď.',
  'O tom, do koho někdo strčil, válec nic neříká. Když ti někdo ublíží, není to tvoje chyba. Ani to, že tě to bolí.',
];

export const NAMITKA = {
  otazka: 'Jenže válec si svůj tvar nevybral. A ty?',
  odpovedi: [
    { id: 'nevybira', text: 'Povahu si nikdo nevybírá', vazba: 'Pak má Chrýsippos potíž: jak chtít po někom, aby odpovídal za tvar, se kterým se narodil? Platilo by to i pro toho, kdo ublíží tobě?' },
    { id: 'brousi', text: 'Dá se obrousit', vazba: 'Válec se sám neobrousí, člověk na sobě pracovat umí. Odkud se ale bere chuť to zkusit? Nepatří i ona k tvaru, který si nikdo nevybral?' },
    { id: 'zcasti', text: 'Něco ano, něco ne', vazba: 'Vezmi jednu svoji odpověď z tohoto týdne, za kterou se trochu stydíš. Byl to tvar, nebo rozhodnutí? A podle čeho to poznáš?' },
  ],
} as const;

// ─── Kresba: tři tělesa na stole v šikmém pohledu ─────────────────────────────
// Svět: x doprava, y k nám, z nahoru; počátek je místo na stole, kde těleso leží před strčením.
export const PLATNO_VALCE = { sirka: 400, vyska: 240, x0: 128, y0: 152, stul: 62 } as const;
const VYSKA_POHLEDU = (40 * Math.PI) / 180;
const S = Math.sin(VYSKA_POHLEDU);
const C = Math.cos(VYSKA_POHLEDU);
type V3 = [number, number, number];
type V2 = [number, number];

export const naPlatno = ([x, y, z]: V3): V2 => [PLATNO_VALCE.x0 + x, PLATNO_VALCE.y0 + y * S - z * C];
/** Je plocha s touhle normálou obrácená k nám? */
const videt = (n: V3) => n[1] * C + n[2] * S > 1e-6;
const plus = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const f = (n: number) => Math.round(n * 10) / 10;
const cesta = (body: V2[], zavrit = true) => `M${body.map(([x, y]) => `${f(x)},${f(y)}`).join(' L')}${zavrit ? ' Z' : ''}`;
const usecka = (a: V3, b: V3) => cesta([naPlatno(a), naPlatno(b)], false);

/** Konvexní obal (Andrew): obrys tělesa na plátně. */
export function obal(body: V2[]): V2[] {
  const p = [...body].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const kriz = (o: V2, a: V2, b: V2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const pul = (q: V2[]) => {
    const v: V2[] = [];
    for (const b of q) {
      while (v.length > 1 && kriz(v[v.length - 2], v[v.length - 1], b) <= 0) v.pop();
      v.push(b);
    }
    return v.slice(0, -1);
  };
  return [...pul(p), ...pul(p.reverse())];
}

/** Tvar jednoho tělesa v jednom okamžiku: stín, obrys, světlejší přivrácené plochy a rysky, podle kterých je vidět otáčení. */
export interface TvarTelesa { stin: string; obrys: string; plochy: string[]; rysky: string }

const VALEC = { r: 25, pul: 34, ujede: 212 };
const KUZEL = { r: 30, delka: 84, spicka: 50, od: -90, otoci: -140 };
const KRYCHLE = { hrana: 46, ujede: 15, natoceni: (-20 * Math.PI) / 180 };
const KRUH = Array.from({ length: 36 }, (_, i) => (i * Math.PI) / 18);
const RYSKY = Array.from({ length: 6 }, (_, i) => (i * Math.PI) / 3);

function sloz(body: V3[], plochy: V3[][], rysky: string[]): TvarTelesa {
  return {
    stin: cesta(obal(body.map(([x, y, z]) => naPlatno([x + z * 0.28, y + z * 0.1, 0])))),
    obrys: cesta(obal(body.map(naPlatno))),
    plochy: plochy.map((p) => cesta(p.map(naPlatno))),
    rysky: rysky.join(' '),
  };
}

function valec(cas: number): TvarTelesa {
  const { r, pul, ujede } = VALEC;
  const x = ujede * cas;
  const bod = (u: number, y: number): V3 => [x + r * Math.sin(u), y, r + r * Math.cos(u)];
  const uhly = RYSKY.map((u) => u + x / r);
  return sloz(
    [...KRUH.map((u) => bod(u, pul)), ...KRUH.map((u) => bod(u, -pul))],
    [KRUH.map((u) => bod(u, pul))],
    [...uhly.filter((u) => Math.cos(u) > 0.05).map((u) => usecka(bod(u, pul), bod(u, -pul))), ...uhly.slice(0, 3).map((u) => usecka(bod(u, pul), bod(u + Math.PI, pul)))],
  );
}

/** Směr kužele od špičky k podstavě (stupně; −90 je od nás): špička leží u nás, ať je na první pohled vidět, že je to kužel. */
const smerKuzele = (cas: number) => KUZEL.od - KUZEL.otoci * cas;
function kuzel(cas: number): TvarTelesa {
  const { r, delka, spicka, od } = KUZEL;
  const fi = (smerKuzele(cas) * Math.PI) / 180;
  const alfa = Math.asin(r / delka);
  const a: V3 = [Math.cos(alfa) * Math.cos(fi), Math.cos(alfa) * Math.sin(fi), Math.sin(alfa)];
  const p: V3 = [-Math.sin(fi), Math.cos(fi), 0];
  const q: V3 = [a[1] * p[2] - a[2] * p[1], a[2] * p[0] - a[0] * p[2], a[0] * p[1] - a[1] * p[0]];
  const S0: V3 = [0, spicka, 0];
  const stred = plus(S0, a, delka * Math.cos(alfa));
  const paprsek = (t: number): V3 => plus([p[0] * Math.cos(t), p[1] * Math.cos(t), p[2] * Math.cos(t)], q, Math.sin(t));
  const bod = (t: number) => plus(stred, paprsek(t), r);
  // Valí se bez prokluzu: oblouk podstavy po stole je stejně dlouhý jako oblouk po jejím obvodu.
  const otoceni = (-delka / r) * (fi - (od * Math.PI) / 180);
  const uhly = RYSKY.map((t) => t + otoceni);
  const celo = videt(a);
  return sloz(
    [S0, ...KRUH.map(bod)],
    celo ? [KRUH.map(bod)] : [],
    [
      ...uhly.filter((t) => videt(plus([0, 0, 0], plus(paprsek(t), a, -Math.tan(alfa))))).map((t) => usecka(S0, bod(t))),
      ...(celo ? uhly.slice(0, 3).map((t) => usecka(bod(t), bod(t + Math.PI))) : []),
    ],
  );
}

/** Krychle popojede jen na začátku pohybu a pak stojí. */
const posunKrychle = (cas: number) => KRYCHLE.ujede * Math.min(1, cas * 4);
function krychle(cas: number): TvarTelesa {
  const { hrana, natoceni } = KRYCHLE;
  const h = hrana / 2;
  const x = posunKrychle(cas);
  const roh = (i: number, z: number): V3 => {
    const u = natoceni + Math.PI / 4 + (i * Math.PI) / 2;
    return [x + h * Math.SQRT2 * Math.cos(u), h * Math.SQRT2 * Math.sin(u), z];
  };
  const steny = [0, 1, 2, 3].filter((i) => videt([Math.cos(natoceni + Math.PI / 2 + (i * Math.PI) / 2), Math.sin(natoceni + Math.PI / 2 + (i * Math.PI) / 2), 0]));
  return sloz(
    [0, 1, 2, 3].flatMap((i) => [roh(i, 0), roh(i, hrana)]),
    [[0, 1, 2, 3].map((i) => roh(i, hrana))],
    steny.map((i) => cesta([roh(i, 0), roh(i + 1, 0), roh(i + 1, hrana), roh(i, hrana)].map(naPlatno))),
  );
}

/** Těleso v čase 0 (leží) až 1 (dojelo). */
export const tvarTelesa = (id: IdTelesa, cas: number): TvarTelesa => ({ valec, kuzel, krychle })[id](cas);

/** Stopa po stole do okamžiku `cas`: kudy šel střed válce a krychle, u kužele okraj podstavy. */
export function stopa(id: IdTelesa, cas: number): string {
  const n = id === 'kuzel' ? 28 : 1;
  const bod = (t: number): V3 => {
    if (id === 'valec') return [VALEC.ujede * t, 0, 0];
    if (id === 'krychle') return [posunKrychle(t), 0, 0];
    const u = (smerKuzele(t) * Math.PI) / 180;
    return [KUZEL.delka * Math.cos(u), KUZEL.spicka + KUZEL.delka * Math.sin(u), 0];
  };
  return cesta(Array.from({ length: n + 1 }, (_, i) => naPlatno(bod((cas * i) / n))), false);
}

/** Tři dráhy na výběr jako šipky tužkou; konec šipky a její směr (stupně na plátně). */
export const SIPKY: Record<Draha, { d: string; hrot: { x: number; y: number; uhel: number } }> = {
  rovne: { d: 'M176,136 H352', hrot: { x: 356, y: 136, uhel: 0 } },
  zatoci: { d: 'M176,158 Q256,160 250,212', hrot: { x: 249.5, y: 216, uhel: 97 } },
  stane: { d: 'M176,112 H194 M197,102 V122', hrot: { x: 197, y: 112, uhel: 0 } },
};

/** Ruka: kde čeká konec prstu a kde se těles dotkne. Pro všechna tělesa stejně, protože strčení je stejné. */
export const RUKA = { klid: 46, dotyk: 101, y: 132 } as const;
