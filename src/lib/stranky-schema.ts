// Schémata kolekcí pro stránky období, směrů, myšlenkových pokusů, úvodů a náboženství (větev antika-doplnky, K1).
// Sdílí je src/content.config.ts i testy (tests/data/stranky.test.ts). Texty těchto stránek jsou v MDX; frontmatter
// nese jen to, co stránka skládá sama (hlavička, otázky doby, hlasy, místa na mapce).
import { z } from 'astro/zod';
import { Tradice } from './schema';

const Id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'id: malá písmena bez diakritiky, číslice a pomlčky');
const Text = z.string().trim().min(1);
const Obdobi = z.number().int().min(1).max(8);
const Otazka = z.number().int().min(1).max(10);
const Rok = z.number().int().refine((r) => r !== 0, 'Rok nula neexistuje.');

/** Odkaz v Kam dál na konci stránky (stejný tvar jako KamDal.astro). */
export const OdkazKamDal = z.object({ href: z.string().startsWith('/').optional(), nadtitulek: Text, text: Text }).strict();

/**
 * Stránka období /obdobi/<slug>/: soubor src/content/obdobi/<slug>.mdx, slug z src/data/obdobi.yaml.
 * Text MDX je úvodní scéna. Osa kotev, lidé a směry, cesty a mapa se skládají z dat.
 */
export const ObdobiStranka = z
  .object({
    obdobi: Obdobi,
    /** jedna dvě věty pod názvem období */
    perex: Text,
    /** otázky doby: číslo velké otázky a krátký odstavec, proč ji ta doba kladla */
    otazky: z.array(z.object({ cislo: Otazka, text: Text }).strict()).default([]),
    /** Mezitím jinde: jedna dvě věty bez odkazu (období 1 a 3) */
    jinde: Text.optional(),
    /** Mapa a čas: rok, kdy období vrcholí, a osoba, která se v mapě vybere */
    mapa: z.object({ rok: Rok, osoba: Id.optional() }).strict(),
    /** hra herny pod oddílem Lidé a směry (herna-v1, T): id bloku v src/content/bloky (HraStranky.astro) */
    hra: Id.optional(),
  })
  .strict();

/**
 * Okno Mezitím jinde (větev jinde-asie): soubor src/content/okna/<slug období>.mdx. Text MDX je scéna a jedna věc
 * k vyzkoušení; mapku, místa, lidi a odkazy skládá OknoJinde.astro. Dokud soubor není, platí pole `jinde` období.
 */
export const OknoJinde = z
  .object({
    obdobi: Obdobi,
    /** nadpis scény („Otrávený šíp“) */
    nadpis: Text,
    /** místo, ze kterého se student dívá: Athény nebo Řím */
    kotva: z.enum(['athenes', 'rim']).default('athenes'),
    /** místa, o kterých scéna mluví; `co` je krátce, co se tam dělo */
    mista: z.array(z.object({ misto: Id, co: Text.max(90) }).strict()).min(1).max(4),
    /** jedna spojnice, jen když ji má pramen; konce jsou místa mapky nebo kotva */
    spojnice: z.object({ od: Id, kam: Id, popis: Text }).strict().optional(),
    /** lidé scény, kteří mají v atlasu data; kdo má `okno: hlavni`, dostane velkou kartu */
    lide: z.array(Id).max(4).default([]),
    /** kam okno vede; odkaz bez `href` se ukáže jako připravovaný */
    odkazy: z.array(OdkazKamDal).min(1).max(3),
    /** prameny scény navíc k těm, které mají citáty a bloky */
    zdroje: z.array(Id).default([]),
  })
  .strict()
  .refine((o) => new Set(o.mista.map((m) => m.misto)).size === o.mista.length, { message: 'Místo okna se opakuje.' })
  .refine((o) => o.mista.every((m) => m.misto !== o.kotva), { message: 'Kotva nepatří mezi místa scény.' })
  .refine(
    (o) => !o.spojnice || (o.spojnice.od !== o.spojnice.kam && [o.spojnice.od, o.spojnice.kam].every((id) => id === o.kotva || o.mista.some((m) => m.misto === id))),
    { message: 'Spojnice vede mezi dvěma různými místy mapky.' },
  );

/**
 * Směr: soubor src/content/smery/<id>.md(x). Směr s perexem má vlastní stránku /smer/<id>/ a jeho text MDX
 * nese založení, myšlenky, rodokmen, spor, Zkus to žít a Kam dál; směr bez perexu zůstává štítkem v Lidech a směrech.
 */
export const Smer = z
  .object({
    nazev: Text,
    obdobi: z.array(Obdobi).min(1),
    /** pořadí na stránce Lidé a směry */
    poradi: z.number().int(),
    /** jen směr s vlastní stránkou: jedna dvě věty pod názvem */
    perex: Text.optional(),
    /** zakladatel (id osoby v lide.yaml): mince v hlavičce stránky směru */
    zakladatel: Id.optional(),
  })
  .strict();

/** Hlas na stránce pokusu: jako hlas velké otázky, jen bez odpovědi na úvodní případ. */
export const HlasPokusu = z
  .object({
    osoba: Id,
    /** co by k pokusu řekl, 2–4 věty; prázdný řádek dělí odstavce */
    myslenka: Text,
    citat: Id.optional(),
    zdroje: z.array(Id).default([]),
  })
  .strict();

/**
 * Myšlenkový pokus /pokus/<slug>/: soubor src/content/pokusy/<slug>.mdx. Text MDX je scéna a bloky
 * (Volba předem, Změň jednu věc nebo kresba); hlasy „Co řekli filozofové“ a Kam dál skládá stránka.
 */
export const Pokus = z
  .object({
    nazev: Text,
    obdobi: Obdobi,
    /** velká otázka, ke které pokus patří (drobečky a Kam dál) */
    otazka: Otazka.optional(),
    /** filozofové pokusu (id v lide.yaml): mince v hlavičce */
    osoby: z.array(Id).default([]),
    /** odkud pokus je: „Platón, Ústava II“ */
    pramen: Text,
    perex: Text,
    hlasy: z.array(HlasPokusu).default([]),
    /** hra herny pod hlasy: id bloku v src/content/bloky (HraStranky.astro) */
    hra: Id.optional(),
    kamDal: z.array(OdkazKamDal).max(4).default([]),
  })
  .strict();

/**
 * Úvodní stránka nad celým oddílem atlasu: Co je filozofie? (/co-je-filozofie/) a Co je náboženství? (/nabozenstvi/).
 * Soubor src/content/uvody/<id>.mdx; celý obsah je v MDX (scéna, bloky, oddíly, Kam dál).
 */
export const Uvod = z
  .object({
    nazev: Text,
    nadtitulek: Text,
    perex: Text,
    /** barva stránky (období, ze kterého je první příběh) */
    obdobi: Obdobi,
    /** prameny textu mimo citáty a bloky (výklad v Odkryj, v próze); citáty a bloky do Pramenů přidá stránka sama */
    zdroje: z.array(Id).default([]),
  })
  .strict();

/** Role místa v dějinách tradice: kde vznikla, kde bylo její centrum, kam ji vyhnali a kde žila v rozptýlení. */
export const RoleMistaTradice = z.enum(['vznik', 'centrum', 'exil', 'diaspora']);

/**
 * Náboženská tradice /nabozenstvi/<slug>/: soubor src/content/nabozenstvi/<slug>.mdx. Text MDX nese scénu a oddíly;
 * mapka míst se skládá z pole `mista` (id z mista.yaml).
 */
export const Nabozenstvi = z
  .object({
    nazev: Text,
    /** pořadí v seznamu tradic na stránce Co je náboženství? */
    poradi: z.number().int(),
    /** období, ve kterých tradice v atlasu vystupuje; první dává barvu stránky */
    obdobi: z.array(Obdobi).min(1),
    /** tradice osob v lide.yaml, kterým stránka patří: jejich medailonky na ni vedou z Kam dál */
    tradice: Tradice.optional(),
    /** prameny textu, které nenese citát, blok ani místo (jinde-asie, T1) */
    zdroje: z.array(Id).optional(),
    perex: Text,
    mista: z
      .array(
        z
          .object({
            misto: Id,
            role: RoleMistaTradice,
            od: Rok.optional(),
            do: Rok.optional(),
            zdroj: Id,
          })
          .strict(),
      )
      .default([]),
  })
  .strict();

export type TObdobiStranka = z.infer<typeof ObdobiStranka>;
export type TOknoJinde = z.infer<typeof OknoJinde>;
export type TSmer = z.infer<typeof Smer>;
export type TPokus = z.infer<typeof Pokus>;
export type TNabozenstvi = z.infer<typeof Nabozenstvi>;
