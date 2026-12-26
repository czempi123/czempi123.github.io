// Vzorové hodiny (větev vzorove-hodiny, docs/plany/vzorove-hodiny.md): hotové hodiny na 45 minut, které učitel převezme.
// Obsah je v src/content/hodiny/<slug>.yaml. Hodina skládá zastavení, která v atlasu už jsou, a prvky pro třídu,
// které jinde nejsou (hlasování, stopy, role, prsty, kdo ještě stojí, žebřík, čára, popis, dopis, dražba, proužek, lístek na odchod); ty stojí na stránce
// /hodina/vzory/<slug>/trida/ a katalog hodin je zná jako bloky. Čisté funkce bez Astra (tests/data/vzorove-hodiny.test.ts).
import { z } from 'astro/zod';
import { adresaHodiny, ID_ZASTAVENI, type StrankaKatalogu } from './hodiny';
import { HODIN } from './presypaci';
import { PREDLOHY } from './predlohy';

const Text = z.string().trim().min(1);
const Id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

/** Celá vyučovací hodina; kroky se do ní musí vejít přesně. */
export const MINUT_HODINY = 45;

// ─── Prvky pro třídu ──────────────────────────────────────────────────────────

const zaklad = {
  /** kotva na stránce pro třídu a id zastavení (b:<id>) */
  id: Id,
  nazev: Text,
  /** otázka, na kterou třída odpovídá; název zastavení v katalogu */
  otazka: Text,
};

const Hlasovani = z.object({
  ...zaklad,
  druh: z.literal('hlasovani'),
  situace: Text.optional(),
  moznosti: z.array(z.object({ id: Id, text: Text }).strict()).min(2).max(4),
  /** druhý hlas: id prvního hlasování v téže hodině, se kterým se výsledek porovná */
  predtim: Id.optional(),
}).strict();

const Stopy = z.object({
  ...zaklad,
  druh: z.literal('stopy'),
  zprava: Text,
  /** kolik stop smí třída otevřít */
  kolik: z.number().int().min(1),
  stopy: z.array(z.object({ id: Id, otazka: Text, odpoved: Text, vyznam: Text }).strict()).min(3).max(6),
  zaver: Text,
}).strict();

const Role = z.object({
  ...zaklad,
  druh: z.literal('role'),
  situace: Text.optional(),
  strany: z.array(z.object({ id: Id, jmeno: Text, veta: Text, duvody: z.array(Text).min(3).max(5) }).strict()).length(2),
  faze: z.array(z.object({ nazev: Text, minut: z.number().int().min(1).max(15), co: Text }).strict()).min(2).max(5),
}).strict();

const Prsty = z.object({
  ...zaklad,
  druh: z.literal('prsty'),
  /** co znamená nula a co pět prstů */
  nula: Text,
  pet: Text,
  karty: z.array(z.object({ id: Id, text: Text }).strict()).min(1).max(5),
  /** druhé kolo: id prvního prvku s prsty; porovná karty se stejným id */
  predtim: Id.optional(),
}).strict();

const Stoj = z.object({
  ...zaklad,
  druh: z.literal('stoj'),
  situace: Text,
  kroky: z.array(z.object({ id: Id, text: Text }).strict()).min(3).max(8),
  zaver: Text,
}).strict();

const Listek = z.object({
  ...zaklad,
  druh: z.literal('listek'),
  minut: z.number().int().min(1).max(10),
  vety: z.array(Text).min(1).max(3),
}).strict();

/** Žebřík: pod jednou větou přibývají „A proč?“, dokud má třída odpověď; pak si vybere, kde se zastavila. */
const Zebrik = z.object({
  ...zaklad,
  druh: z.literal('zebrik'),
  /** věty, od kterých se začíná; každá má vlastní žebřík */
  zacatky: z.array(z.object({ id: Id, text: Text }).strict()).min(1).max(4),
  nejvic: z.number().int().min(3).max(8),
  /** kde se třída mohla zastavit */
  konce: z.array(z.object({ id: Id, text: Text }).strict()).min(2).max(5),
  zaver: Text,
}).strict();

/** Čára v místnosti: třída se postaví mezi dva kraje, učitel zapíše, kolik lidí stojí na kterém z pěti míst. */
const Cara = z.object({
  ...zaklad,
  druh: z.literal('cara'),
  vlevo: Text,
  vpravo: Text,
  karty: z.array(z.object({ id: Id, text: Text }).strict()).min(1).max(6),
  /** druhé kolo: id první čáry; porovná karty se stejným id */
  predtim: Id.optional(),
}).strict();

/** Popiš, neukazuj: předlohu má jen jeden z dvojice na papíře, na plátně se ukáže až nakonec. */
const Popis = z.object({
  ...zaklad,
  druh: z.literal('popis'),
  /** kresba v src/lib/predlohy.ts */
  predloha: z.enum(PREDLOHY),
  /** co má na kartě ten, kdo popisuje */
  karta: Text,
  faze: z.array(z.object({ nazev: Text, minut: z.number().int().min(1).max(15), co: Text }).strict()).min(2).max(4),
}).strict();

/** Dopis sám sobě: začátky vět na plátně, celý list na papíře. Učitel ho nečte, jen ho po čase vrátí. */
const Dopis = z.object({
  ...zaklad,
  druh: z.literal('dopis'),
  minut: z.number().int().min(1).max(15),
  osloveni: Text,
  vety: z.array(Text).min(2).max(4),
  /** kdy se dopis otevře („Otevřu ho za měsíc.“) */
  otevrit: Text,
}).strict();

/** Dražba důvodů: skupiny přihazují mince na důvody po jednom; co byl který zač, se odkryje až po prodeji všech. */
const Drazba = z.object({
  ...zaklad,
  druh: z.literal('drazba'),
  situace: Text,
  duvody: z.array(z.object({ id: Id, text: Text, /** jméno triku, nebo „Důvod“ */ odhaleni: Text, vyznam: Text }).strict()).min(3).max(8),
  zaver: Text,
}).strict();

/** Den na proužku: každý trhá proužek 24 okének na papíře, na plátně se trhá vymyšlený den (`hodin`). */
const Prouzek = z.object({
  ...zaklad,
  druh: z.literal('prouzek'),
  situace: Text,
  casti: z.array(z.object({ id: Id, nazev: Text, co: Text, hodin: z.number().int().min(1).max(12) }).strict()).min(2).max(5),
  /** jméno toho, co zůstane v ruce */
  zustane: Text,
  zaver: Text,
}).strict();

/** Opora výkladu: na plátně jen krátké body, co k nim říct, má učitel v plánu hodiny. */
const Vyklad = z.object({
  ...zaklad,
  druh: z.literal('vyklad'),
  body: z.array(z.object({ text: Text, ucitel: Text }).strict()).min(2).max(5),
}).strict();

export const PrvekTridy = z.discriminatedUnion('druh', [Hlasovani, Stopy, Role, Prsty, Stoj, Listek, Vyklad, Zebrik, Cara, Popis, Dopis, Drazba, Prouzek]);
export type TPrvekTridy = z.infer<typeof PrvekTridy>;
export type PrvekDruhu<D extends TPrvekTridy['druh']> = Extract<TPrvekTridy, { druh: D }>;

/** Prvek, jak jde na stránku pro třídu: bez poznámek učitele k výkladu. */
export type PrvekProTridu<D extends TPrvekTridy['druh'] = TPrvekTridy['druh']> = D extends 'vyklad' ? Omit<PrvekDruhu<'vyklad'>, 'body'> & { body: string[] } : PrvekDruhu<D>;
export const proTridu = (p: TPrvekTridy): PrvekProTridu => (p.druh === 'vyklad' ? { ...p, body: p.body.map((b) => b.text) } : p);

/** Nadtitulek prvku na stránce, v seznamu zastavení a v liště hodiny. */
export const NADTITULKY_PRVKU: Record<TPrvekTridy['druh'], string> = {
  hlasovani: 'Hlasuje celá třída',
  stopy: 'Pátrá celá třída',
  role: 'Ve dvojici',
  prsty: 'Ukaž na prstech',
  stoj: 'Celá třída na nohou',
  listek: 'Lístek na odchod',
  vyklad: 'Výklad',
  zebrik: 'Ptá se celá třída',
  cara: 'Postav se na čáru',
  popis: 'Popiš, neukazuj',
  dopis: 'Dopis sám sobě',
  drazba: 'Draží celá třída',
  prouzek: 'Každý s proužkem papíru',
};
/** Typ zastavení v katalogu hodin (Zastaveni.typ). */
export const TYPY_PRVKU: Record<TPrvekTridy['druh'], string> = {
  hlasovani: 'TridaHlasovani', stopy: 'TridaStopy', role: 'TridaRole', prsty: 'TridaPrsty', stoj: 'TridaStoj', listek: 'TridaListek', vyklad: 'TridaVyklad',
  zebrik: 'TridaZebrik', cara: 'TridaCara', popis: 'TridaPopis', dopis: 'TridaDopis', drazba: 'TridaDrazba', prouzek: 'TridaProuzek',
};

// ─── Hodina ───────────────────────────────────────────────────────────────────

/** Výstupy RVP G (Úvod do filozofie a religionistiky, znění 2021), zkráceně; plné znění je v dokumentu RVP G. */
export const VYSTUPY_RVP: Record<number, string> = {
  1: 'objasní podstatu filozofického tázání',
  2: 'rozliší hlavní směry a porovná jejich řešení',
  3: 'eticky a věcně argumentuje, pozná manipulaci',
  4: 'uvede význam a rizika vědy a techniky',
  5: 'posuzuje jednání z hlediska norem a svědomí',
  6: 'rozliší náboženské systémy, pozná nesnášenlivost',
};

export const FORMY = { trida: 'Celá třída', dvojice: 'Dvojice', skupina: 'Skupiny', sam: 'Každý sám', vyklad: 'Výklad' } as const;

const Krok = z.object({
  nazev: Text,
  minut: z.number().int().min(1).max(20),
  forma: z.enum(['trida', 'dvojice', 'skupina', 'sam', 'vyklad']),
  zastaveni: z.array(z.object({ id: z.string().regex(ID_ZASTAVENI), podoba: z.enum(['moznosti', 'otevrena', 'kresba']).optional() }).strict()).default([]),
  /** co dělá učitel; odstavce oddělené prázdným řádkem */
  ucitel: Text,
  /** věta, kterou jde přečíst nahlas */
  rekni: Text.optional(),
  /** co čekat od třídy a co s tím */
  cekej: Text.optional(),
}).strict();

export const VzorovaHodina = z.object({
  /** místo mezi dvanácti hodinami plánu, tedy pořadí školního roku; podle něj jde seznam */
  cislo: z.number().int().min(1),
  nazev: Text,
  /** o čem hodina je a co se v ní stane (dvě až tři věty) */
  perex: Text,
  obdobi: z.number().int().min(1).max(8),
  /** ročník a období na kartě v seznamu */
  stitek: Text,
  /** kam patří ve školním vzdělávacím programu */
  zarazeni: Text,
  /** cesta nebo portrét, ze kterého hodina vychází (učitel si ho projde předem) */
  vychazi: z.object({ odkaz: z.string().startsWith('/'), text: Text }).strict(),
  cil: Text,
  odnesou: z.array(Text).min(2).max(4),
  rvp: z.array(z.number().int().min(1).max(6)).min(1),
  kompetence: z.array(Text).min(1).max(4),
  priprava: z.array(Text).min(1).max(5),
  kroky: z.array(Krok).min(4).max(9),
  nestihas: Text,
  dveHodiny: Text,
  bezTechniky: Text,
  hodnoceni: Text,
  citliva: z.array(Text).min(1).max(4),
  otazky: z.array(Text).min(2).max(5),
  doma: z.object({ text: Text, zastaveni: z.array(z.string().regex(ID_ZASTAVENI)).min(1).max(3) }).strict(),
  prvky: z.array(PrvekTridy).min(2),
  /** bloky Slož argument, jejichž karty se vytisknou k vystřižení, s prázdnou kartou na chybějící větu */
  karty: z.array(Id).max(2).default([]),
  /** pole na psaní do pracovního listu (nad to, co list vezme z prvků); `kresba` je prázdný rám vysoký jako `radku` řádků */
  list: z.array(z.object({ nazev: Text, pokyn: Text, radku: z.number().int().min(1).max(10), pulky: z.tuple([Text, Text]).optional(), kresba: z.boolean().optional() }).strict()).default([]),
}).strict();
export type TVzorovaHodina = z.infer<typeof VzorovaHodina>;

export interface ZaznamHodiny { id: string; data: TVzorovaHodina }

export const adresaVzoru = (slug: string) => `/hodina/vzory/${slug}/`;
export const adresaTridy = (slug: string) => `/hodina/vzory/${slug}/trida/`;
export const adresaListu = (slug: string) => `/hodina/vzory/${slug}/list/`;

/** Minuty, ve kterých krok běží („4–10“), pro osu hodiny a poznámky. */
export function rozpis(kroky: { minut: number }[]): string[] {
  let od = 0;
  return kroky.map((k) => `${od}–${(od += k.minut)}`);
}

/** Zastavení hodiny v pořadí, jak za sebou jdou v krocích. */
export const zastaveniHodiny = (h: Pick<TVzorovaHodina, 'kroky'>) => h.kroky.flatMap((k) => k.zastaveni);

/** Co říct k bodům výkladu, po řádcích („Věštba: …“); jiná zastavení nic nemají. */
export function bodyVykladu(h: Pick<TVzorovaHodina, 'prvky'>, idZastaveni: string): string[] {
  const p = h.prvky.find((x) => `b:${x.id}` === idZastaveni);
  return p?.druh === 'vyklad' ? [p.body.map((b) => `• ${b.text.trim()} ${b.ucitel.trim()}`).join('\n')] : [];
}

/**
 * Obsah hodiny pro skladatel: učitel dostane vlastní kopii. Poznámka u prvního zastavení kroku nese minuty a pokyny,
 * poznámka k celé hodině cíl a celý rozpis (i kroky, které v atlasu žádné zastavení nemají).
 */
export function kPrevzeti(h: TVzorovaHodina) {
  const casy = rozpis(h.kroky);
  return {
    nazev: h.nazev,
    poznamka: [`Cíl: ${h.cil}`, '', ...h.kroky.map((k, i) => `${casy[i]} min: ${k.nazev}`)].join('\n'),
    zastaveni: h.kroky.flatMap((k, i) => k.zastaveni.map((s, j) => ({
      id: s.id,
      poznamka: j === 0 ? [`${casy[i]} min · ${k.nazev}`, k.ucitel.trim(), ...bodyVykladu(h, s.id), ...(k.rekni ? [`Řekni: ${k.rekni.trim()}`] : [])].join('\n\n') : `${casy[i]} min · ${k.nazev}`,
      ...(s.podoba ? { podoba: s.podoba } : {}),
    }))),
  };
}

/** Odkaz pro studenty: název a zastavení, bez pokynů pro učitele. */
export const odkazProStudenty = (h: TVzorovaHodina) => adresaHodiny({ nazev: h.nazev, zastaveni: zastaveniHodiny(h) });

/** Stránka prvků pro katalog hodin (src/lib/hodiny.ts › StrankaKatalogu). */
export function strankaKatalogu(z: ZaznamHodiny): StrankaKatalogu {
  return {
    id: `hodina-${z.id}`, typ: 'hodina', nazev: `${z.data.nazev} Pro třídu`, stranka: adresaTridy(z.id), obdobi: z.data.obdobi,
    prvky: z.data.prvky.map((p) => ({ id: p.id, nazev: p.otazka, typ: TYPY_PRVKU[p.druh], nadtitulek: NADTITULKY_PRVKU[p.druh] })),
  };
}

/** Všechny texty hodiny (na kontrolu délky vět). */
export function texty(x: unknown): string[] {
  if (typeof x === 'string') return [x];
  if (Array.isArray(x)) return x.flatMap(texty);
  if (x && typeof x === 'object') return Object.values(x).flatMap(texty);
  return [];
}

/** Chyby obsahu: minuty, číslování, prvky bez použití, porovnání s neexistujícím hlasem a věty delší než 25 slov. */
export function chybyHodin(hodiny: ZaznamHodiny[]): string[] {
  const chyby: string[] = [];
  const idPrvku = new Set<string>();
  const cisla = new Set<number>();
  for (const { id, data: h } of hodiny) {
    const kde = `src/content/hodiny/${id}.yaml`;
    if (cisla.has(h.cislo)) chyby.push(`${kde}: číslo ${h.cislo} má už jiná hodina.`);
    cisla.add(h.cislo);
    const soucet = h.kroky.reduce((s, k) => s + k.minut, 0);
    if (soucet !== MINUT_HODINY) chyby.push(`${kde}: kroky dají ${soucet} minut, ne ${MINUT_HODINY}.`);
    const ids = zastaveniHodiny(h).map((s) => s.id);
    if (new Set(ids).size !== ids.length) chyby.push(`${kde}: zastavení je v hodině dvakrát; odkaz pro studenty by druhé vynechal.`);
    h.prvky.forEach((p, i) => {
      if (idPrvku.has(p.id)) chyby.push(`${kde}: prvek „${p.id}“ je dvakrát.`);
      idPrvku.add(p.id);
      if (!ids.includes(`b:${p.id}`)) chyby.push(`${kde}: prvek „${p.id}“ není v žádném kroku.`);
      if ('predtim' in p && p.predtim) {
        const prvni = h.prvky.slice(0, i).find((x) => x.id === p.predtim);
        if (prvni?.druh !== p.druh) chyby.push(`${kde}: prvek „${p.id}“ se porovnává s „${p.predtim}“, který před ním není.`);
      }
      if (p.druh === 'vyklad') for (const b of p.body) if (b.text.split(/\s+/).length > 9) chyby.push(`${kde}: bod výkladu „${b.text}“ má víc než devět slov.`);
      if (p.druh === 'drazba' && p.duvody.some((d) => ['kde', 'odkryto'].includes(d.id))) chyby.push(`${kde}: důvod v dražbě „${p.id}“ má vyhrazené id.`);
      if (p.druh === 'prouzek' && p.casti.reduce((s, c) => s + c.hodin, 0) >= HODIN) chyby.push(`${kde}: na proužku „${p.id}“ musí aspoň hodina zůstat.`);
      if (p.druh === 'stopy' && p.kolik >= p.stopy.length) chyby.push(`${kde}: u „${p.id}“ musí být stop víc, než kolik jich třída otevře.`);
    });
    for (const v of texty(h).flatMap((t) => t.split(/(?<=[.!?:])\s+/))) {
      if (v.split(/\s+/).filter(Boolean).length > 25) chyby.push(`${kde}: věta má víc než 25 slov („${v.slice(0, 50)}…“).`);
    }
  }
  return chyby;
}
