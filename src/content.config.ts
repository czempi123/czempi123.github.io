// Obsahové kolekce Atlasu myšlení (docs/plan.md, oddíl Obsahový model).
// Datové soubory v src/data (lide, vztahy, mista, udalosti, obdobi, zdroje) mají vlastní schémata
// v src/lib/schema.ts a ověřují se v src/lib/data.ts.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { Blok } from './lib/bloky-schema';
import { Tyden } from './lib/tydny-schema';
import { DoHodiny } from './lib/do-hodiny';
import { VzorovaHodina } from './lib/vzorove-hodiny';
import { ObdobiStranka, OknoJinde, Smer, Pokus, Uvod, Nabozenstvi, OdkazKamDal } from './lib/stranky-schema';
import { Pojem } from './lib/pojmy';
import { Osobnost } from './lib/osobnost-schema';

const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const obdobi = z.number().int().min(1).max(8);
const otazka = z.number().int().min(1).max(10);
const vsechny = (slozka: string) => glob({ pattern: '**/[^_]*.{md,mdx}', base: `./src/content/${slozka}` });

const osobnosti = defineCollection({ loader: vsechny('osobnosti'), schema: Osobnost });

/** Směry: štítek v Lidech a směrech; směr s perexem má stránku /smer/<id>/ (src/lib/stranky-schema.ts). */
const smery = defineCollection({ loader: vsechny('smery'), schema: Smer });

/** Stránky období /obdobi/<slug>/: soubor se jmenuje jako slug v src/data/obdobi.yaml. */
const obdobiTexty = defineCollection({ loader: vsechny('obdobi'), schema: ObdobiStranka });

/** Okna Mezitím jinde na stránkách období: soubor se jmenuje jako slug období (src/lib/stranky-schema.ts › OknoJinde). */
const okna = defineCollection({ loader: vsechny('okna'), schema: OknoJinde });

const otazky = defineCollection({
  loader: vsechny('otazky'),
  schema: z.object({
    cislo: otazka,
    otazka: z.string(),
    disciplina: z.string(),
    /** otázka úvodního případu, na kterou odpovídají všichni myslitelé („Komu věřit?“) */
    pripad: z.string().trim().min(1).optional(),
    /**
     * Stránka jen s hlasy (celek-12, K2): otázka, ke které zatím nevede cesta. Úvod otevře otázkou (ne „Představ si…“),
     * hlasy mají jen lidé s vlastní stránkou a každá možnost úvodního případu má zastánce (src/lib/otazky.ts › chybyJenHlasy).
     */
    jenHlasy: z.boolean().default(false),
    /**
     * Možnosti úvodního případu: Tvůj první názor je nabídne k volbě (vlastní slova nepovinně) a u odpovědí myslitelů
     * stojí, kterou možnost kdo drží. Každá má aspoň jednoho zastánce z hlasů stránky.
     */
    moznosti: z
      .array(z.object({ text: z.string().trim().min(1), zastanci: z.array(id).min(1) }).strict())
      .min(2)
      .max(6)
      .optional(),
    /**
     * Hlasy myslitelů na stránce /otazka/<slug>/ (pořadí podle narození dopočítá stránka).
     * `odpoved`: jedna až dvě věty, jak by myslitel naložil s úvodním případem (nahoře, vedle sebe).
     * `myslenka`: proč to tak viděl, 2–4 věty z podkladů; prázdný řádek dělí odstavce (časová osa).
     * Otázka bez hlasů zatím nemá vlastní stránku, jen řádek v přehledu /otazky/.
     */
    hlasy: z
      .array(
        z
          .object({
            osoba: id,
            odpoved: z.string().trim().min(1),
            myslenka: z.string().trim().min(1),
            citat: id.optional(),
            zdroje: z.array(id).default([]),
          })
          .strict(),
      )
      .default([]),
    /**
     * Kam dál pod stránkou otázky: kroky, kapitoly a stránky, kde se o otázce v atlasu mluví. Hlavně pro otázky,
     * ke kterým zatím nevede žádná cesta (otázky 2 a 8); cesty k otázce se ukazují samy.
     */
    kamDal: z.array(OdkazKamDal).max(4).default([]),
    /** hra herny pod oddílem Proč to tak viděli (herna-v1, T): id bloku v src/content/bloky (HraStranky.astro) */
    hra: id.optional(),
  }),
});

/** Cesta: přehled v src/content/cesty/<slug>.mdx, kroky v src/content/cesty/<slug>/<n>-<název>.mdx. */
const cesty = defineCollection({
  loader: glob({ pattern: '[^_]*.{md,mdx}', base: './src/content/cesty' }),
  schema: z.object({
    cislo: z.number().int().min(1),
    nazev: z.string(),
    obdobi,
    otazka,
    /** jedna věta pod názvem na přehledu cesty a na kartě */
    vstup: z.string(),
    filozofove: z.array(id),
    /** odhad délky v minutách */
    minut: z.number().int().min(5).max(60).optional(),
    /** odkaz do Mapy a času v Kam dál na přehledu cesty: rok, vybraná osoba a text odkazu */
    mapa: z.object({ rok: z.number().int(), osoba: id, text: z.string() }).strict().optional(),
    /**
     * Začátek cesty: id bloku, ve kterém student poprvé sám odpověděl (Volba, Odkryj, Roztřiď, Změň jednu věc, Spor).
     * Poslední krok ukáže jeho zápis z deníku vedle závěrečného pravidla („Na začátku“ × „Teď“).
     * Sestavení se zastaví, když blok nestojí v některém dřívějším kroku téže cesty (zacatekCesty v src/lib/cesty.ts).
     */
    zacatek: id.optional(),
    /**
     * Co student na konci cesty napíše (`<ZaverCesty />`): pravidlo, nebo větu (cesta 10: věta na odchod; pravidlo
     * pestrosti 9). Podle toho mluví o závěru Návrat, nabídka v deníku a sebehodnocení (src/lib/zaver.ts › SLOVA_ZAVERU).
     */
    zaver: z.enum(['pravidlo', 'veta', 'odpoved', 'otazka', 'prohlaseni', 'dopis']).default('pravidlo'),
    /**
     * Cesty, které Kam dál po této cestě jako „Další cestu“ nenabídne, i když by na ně přišla řada (poradiDalsichCest).
     * Cesta 8: po strachu ze smrti ne hned „Co když přijde to nejhorší?“ (slovo, kterému se cesta 8 vyhýbá).
     */
    nenabizet: z.array(id).optional(),
    /**
     * Odkazy navíc v Kam dál na přehledu cesty, za těmi, které se skládají samy (herna-v1, K5: z cesty 1
     * na Argumentační klamy a manipulace). Text cesty se tím nemění.
     */
    kamDal: z.array(z.object({ href: z.string().startsWith('/'), text: z.string().trim().min(1) }).strict()).max(2).default([]),
  }),
});

const kroky = defineCollection({
  loader: glob({ pattern: '*/[0-9]*.mdx', base: './src/content/cesty' }),
  schema: z.object({
    /** slug cesty (název souboru přehledu) */
    cesta: id,
    /** pořadí kroku od 1 */
    krok: z.number().int().min(1),
    /** krátký název kroku: v postupu, v liště Další krok */
    nazev: z.string(),
    /** „Kde jsme“: místo a chvíle příběhu (volitelné) */
    kdeJsme: z.string().optional(),
  }),
});

/** Myšlenkové pokusy /pokus/<slug>/. */
const pokusy = defineCollection({ loader: vsechny('pokusy'), schema: Pokus });

/** Úvodní stránky oddílů: Co je filozofie? (/co-je-filozofie/) a Co je náboženství? (/nabozenstvi/). */
const uvody = defineCollection({ loader: vsechny('uvody'), schema: Uvod });

/** Pojmy /pojem/<id>/ (design-v2, krok P): schéma a adresy v src/lib/pojmy.ts, vyznačení v textu Pojem.astro. */
const pojmy = defineCollection({ loader: vsechny('pojmy'), schema: Pojem });

const pribehy = defineCollection({
  loader: vsechny('pribehy'),
  schema: z.object({ nazev: z.string(), obdobi, osoby: z.array(id).default([]), zdroj: id }),
});

/** Náboženské tradice /nabozenstvi/<slug>/ (judaismus). */
const nabozenstvi = defineCollection({ loader: vsechny('nabozenstvi'), schema: Nabozenstvi });

/** Obsah interaktivních bloků (Volba, Změň jednu věc, Spor); do MDX se vkládají jedním řádkem podle id. */
const bloky = defineCollection({
  loader: glob({ pattern: '**/[^_]*.yaml', base: './src/content/bloky' }),
  schema: Blok,
});

/** Týdny cvičení v duchu Zkus to žít (Stoický týden): src/content/tydny/<id>.yaml → stránka /tyden/<id>/. */
const tydny = defineCollection({
  loader: glob({ pattern: '[^_]*.yaml', base: './src/content/tydny' }),
  schema: Tyden,
});

/**
 * Karta Do hodiny k cestě (herna-v1, K5): src/content/do-hodiny/<slug cesty>.yaml, otázka do dvojice a pro třídu.
 * Do posledního kroku ji vloží <DoHodiny />; student ji vidí jen při promítání hodiny (src/lib/do-hodiny.ts).
 */
const doHodiny = defineCollection({
  loader: glob({ pattern: '[^_]*.yaml', base: './src/content/do-hodiny' }),
  schema: DoHodiny,
});

/** Vzorové hodiny pro učitele (src/lib/vzorove-hodiny.ts): /hodina/vzory/<slug>/. */
const hodiny = defineCollection({
  loader: glob({ pattern: '[^_]*.yaml', base: './src/content/hodiny' }),
  schema: VzorovaHodina,
});

export const collections = { osobnosti, smery, obdobi: obdobiTexty, okna, otazky, cesty, pokusy, uvody, pojmy, pribehy, nabozenstvi, bloky, kroky, tydny, doHodiny, hodiny };
