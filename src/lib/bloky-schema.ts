// Schémata obsahu interaktivních bloků (src/content/bloky/*.yaml).
// Blok s více možnostmi (Volba s důvodem, Změň jednu věc, Spor, Roztřiď) se píše do YAML a do MDX se vkládá
// jedním řádkem: <Volba id="…" />. Sdílí je kolekce `bloky` (src/content.config.ts) i testy (tests/data).
// Texty smějí obsahovat *kurzívu*; prázdný řádek dělí odstavce.
import { z } from 'astro/zod';
import { ID_SKRYTY, ID_ZADNOU } from './argument-id';
import { CitatPole } from './schema';
import { ID_VIDEA } from './video';
import { SCENY_OBRAZU } from './sceny-obrazu';

const idVzor = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const Id = z.string().regex(idVzor, 'id: malá písmena bez diakritiky, číslice a pomlčky');
const Text = z.string().trim().min(1);
const Obdobi = z.number().int().min(1).max(8);

/** Společné pro všechny bloky z YAML. */
const zaklad = {
  /** barva období (1–8) */
  obdobi: Obdobi,
  /** krátký nadtitulek v barvě období */
  nadtitulek: Text.optional(),
  /** úvodní scéna před otázkou (volitelná) */
  scena: Text.optional(),
  /** otázka bloku; ukládá se do deníku jako otázka zápisu */
  otazka: Text,
  /** prameny (id v src/data/zdroje.yaml), ze kterých stojí historická tvrzení bloku */
  zdroje: z.array(Id).default([]),
  /**
   * Co ještě čeká na ověření (atlas-overeni). Blok s neprázdným seznamem smí být jen v dílně
   * (/dilna/); na jiné stránce zastaví sestavení.
   */
  kOvereni: z.array(Text).default([]),
  /** „Kam dál“ po dokončení bloku (v cestě se doplní další krok sám) */
  dal: z.object({ href: z.string().startsWith('/'), text: Text }).strict().optional(),
};

export const BlokVolba = z
  .object({
    druh: z.literal('volba'),
    ...zaklad,
    moznosti: z
      .array(
        z
          .object({
            text: Text,
            /** krátký popis tahu do titulku zpětné vazby: „Tvůj tah: zeptat se znovu.“ */
            tah: Text,
            /** zpětná vazba k této volbě: vysvětluje důvod, nehodnotí souhlas */
            zpetna: Text,
            /** tuhle cestu zvolil filozof z oddílu „Co udělal …“ */
            jeho: z.boolean().default(false),
          })
          .strict(),
      )
      .min(2)
      .max(4),
    /** oddíl „Co udělal …“ po volbě; osoba je id v lide.yaml */
    coUdelal: z
      .object({
        osoba: Id,
        /** když student zvolil stejně jako filozof */
        stejne: Text,
        /** když zvolil jinak */
        jinak: Text,
      })
      .strict()
      .optional(),
    /**
     * Blok bez pole „Proč právě tohle?“: student volí jen možnost a do deníku se uloží jen ona.
     * Pro otázky, u kterých by důvod byl zpověď (cesta 4: „Co ti tehdy chybělo?“).
     */
    bezDuvodu: z.boolean().default(false),
    /**
     * Citlivá volba (celek 11, odpověď 8 po P6): `ukladat: false` vypne zápis do deníku, uložený stav bloku i aktivitu
     * (Pokračuj, sčítání v deníku). Odpověď žije jen v otevřené stránce; po obnovení blok začne znovu.
     */
    ukladat: z.boolean().default(true),
  })
  .strict()
  .refine((b) => !b.coUdelal || b.moznosti.filter((m) => m.jeho).length === 1, {
    message: 'S oddílem coUdelal musí mít právě jedna možnost jeho: true.',
  })
  .refine((b) => b.coUdelal || b.moznosti.every((m) => !m.jeho), {
    message: 'Možnost s jeho: true potřebuje oddíl coUdelal.',
  });

export const BlokZmena = z
  .object({
    druh: z.literal('zmena'),
    ...zaklad,
    /** rozhodnutí, mezi kterými student volí (stejná pro základ i všechny podmínky) */
    moznosti: z.array(z.object({ id: Id, text: Text }).strict()).min(2).max(4),
    /** podmínky, které se dají přepnout; každá mění jednu věc ve scéně */
    podminky: z
      .array(
        z
          .object({
            id: Id,
            /** krátký popisek přepínače: „Rozsudek je spravedlivý“ */
            prepinac: Text,
            /** co se ve scéně změnilo („Teď si představ, že…“) */
            zmena: Text,
            /** zpětná vazba, když se odpověď posunula */
            posun: Text,
            /** zpětná vazba, když zůstala stejná */
            stejne: Text,
          })
          .strict(),
      )
      .min(1)
      .max(4),
    /**
     * co udělal skutečný člověk (volitelné, ukáže se po prvním posunu nebo nezměně);
     * `nadpis` nahradí „Co udělal …“ tam, kde text říká, co by lidé nejspíš řekli k vymyšlenému případu
     */
    coUdelal: z.object({ osoba: Id, nadpis: Text.optional(), text: Text }).strict().optional(),
    /**
     * Citlivý případ (celek 15, P8: „Žádá to někdo, koho máš rád“): `ukladat: false` vypne zápis do deníku i uložený stav
     * bloku, stejně jako u citlivé Volby. Odpovědi žijí jen v otevřené stránce.
     */
    ukladat: z.boolean().default(true),
  })
  .strict()
  .refine((b) => new Set(b.moznosti.map((m) => m.id)).size === b.moznosti.length, { message: 'Id možností se opakuje.' })
  .refine((b) => new Set(b.podminky.map((m) => m.id)).size === b.podminky.length, { message: 'Id podmínek se opakuje.' });

export const StranaSporu = z
  .object({
    /**
     * id osoby v lide.yaml; jméno se vezme z dat. Smí chybět jen u strany, za kterou mluví autor,
     * kterého atlas v datech nemá (Plútarchos v cestě 8): ta pak musí mít `oznaceni` a její mince je prázdná.
     */
    osoba: Id.optional(),
    /**
     * Jak stranu nazvat místo jména osoby, když za ni mluví celý směr („kynici“). Malým písmenem,
     * jak stojí uprostřed věty; na škále a v nadpisech se první písmeno zvětší samo. Mince zůstává osoby.
     * U strany bez osoby je to jméno autora, kterého atlas v datech nemá.
     */
    oznaceni: Text.optional(),
    /** postoj jednou větou: „To, co pochopím.“ */
    postoj: Text,
    /** nejsilnější argumenty (1–3 odstavce) */
    argumenty: z.array(Text).min(1).max(3),
  })
  .strict()
  .refine((s) => !!s.osoba || !!s.oznaceni, { message: 'Strana sporu potřebuje osobu z lide.yaml, nebo označení.' });

export const BlokSpor = z
  .object({
    druh: z.literal('spor'),
    ...zaklad,
    /** levý a pravý konec škály */
    strany: z.tuple([StranaSporu, StranaSporu]),
  })
  .strict()
  .refine((b) => !b.strany[0].osoba || b.strany[0].osoba !== b.strany[1].osoba, { message: 'Spor potřebuje dvě různé osoby.' })
  .refine((b) => (b.strany[0].oznaceni ?? b.strany[0].osoba) !== (b.strany[1].oznaceni ?? b.strany[1].osoba), { message: 'Strany sporu se jmenují stejně.' })
  .refine((b) => b.strany.some((s) => s.osoba), { message: 'Aspoň jedna strana sporu je osoba z lide.yaml.' });

export const BlokRoztrid = z
  .object({
    druh: z.literal('roztrid'),
    ...zaklad,
    /** koše, do kterých student třídí */
    kose: z
      .array(
        z
          .object({
            id: Id,
            /** krátký název: „Potřebuju“ */
            nazev: Text,
            /** jedna věta, podle čeho do koše věc patří */
            popis: Text.optional(),
          })
          .strict(),
      )
      .min(2)
      .max(4),
    /** karty k roztřídění */
    karty: z
      .array(
        z
          .object({
            id: Id,
            text: Text.max(60),
            /** zpětná vazba ke kartě po roztřídění, ať leží v kterémkoli koši: důvod a otázka dál */
            zpetna: Text.optional(),
            /** zpětná vazba jen pro některý koš (id koše → text); má přednost před `zpetna` */
            kdyz: z.record(Id, Text).optional(),
          })
          .strict(),
      )
      .min(3)
      .max(8),
    /** vlastní karty, které smí student přidat */
    vlastni: z
      .object({
        pocet: z.number().int().min(1).max(3),
        /** popisek pole: „Přidej vlastní věc z tohoto týdne“ */
        vyzva: Text,
        /** zpětná vazba k vlastní kartě (stejná pro všechny koše) */
        zpetna: Text.optional(),
      })
      .strict()
      .optional(),
    /** srovnání po roztřídění; s osobou má minci filozofa a smí stát jen na doložených faktech */
    srovnani: z.object({ osoba: Id.optional(), nadpis: Text, text: Text }).strict().optional(),
  })
  .strict()
  .refine((b) => new Set(b.kose.map((k) => k.id)).size === b.kose.length, { message: 'Id košů se opakuje.' })
  .refine((b) => new Set(b.karty.map((k) => k.id)).size === b.karty.length, { message: 'Id karet se opakuje.' })
  .refine((b) => b.karty.every((k) => !/^vlastni-\d+$/.test(k.id)), { message: 'Id „vlastni-N“ je vyhrazené kartám studenta.' })
  .refine((b) => b.karty.every((k) => Object.keys(k.kdyz ?? {}).every((kos) => b.kose.some((x) => x.id === kos))), {
    message: 'Zpětná vazba `kdyz` odkazuje na koš, který v bloku není.',
  });

/** Id vyhrazená volbě „Kterou premisu bys napadl ty?“: skrytý předpoklad a žádná premisa (bez Zodu v argument-id.ts). */
export { ID_SKRYTY, ID_ZADNOU };

/**
 * Slož argument: student seřadí premisy a závěr do řádků „1“, „2“ (případně „3“) a „Závěr“. Po kontrole
 * se odkryje skrytý předpoklad (řádek s otazníkem) a místo, kde se dá argument napadnout; nakonec student
 * zvolí, kterou premisu by napadl on (názor, jde do deníku). Žádné řazení není známka: zpětná vazba vysvětluje.
 */
export const BlokArgument = z
  .object({
    druh: z.literal('argument'),
    ...zaklad,
    /** premisy a závěr; místo je řádek, na který karta v argumentu patří */
    karty: z
      .array(
        z
          .object({
            id: Id,
            text: Text.max(140),
            /** řádek v argumentu: 1, 2, 3, nebo závěr */
            misto: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal('zaver')]),
            /** zpětná vazba, když student dá tuhle premisu do závěru (nepovinné; jinak obecná věta) */
            vZaveru: Text.optional(),
            /** zpětná vazba, když tuhle premisu student zvolí jako tu, kterou by napadl (u premis povinné) */
            kdyzNapadnes: Text.optional(),
            /**
             * slova vyměněná proti předchozímu argumentu se stejnou stavbou (Gaunilův ostrov proti Anselmovi): blok je
             * zvýrazní; každé musí stát v textu karty
             */
            vymena: z.array(z.string().min(1)).min(1).optional(),
          })
          .strict(),
      )
      .min(3)
      .max(4),
    /** skrytý předpoklad: věta, kterou argument potřebuje a neříká; odkryje se po kontrole */
    skryty: z
      .object({
        text: Text.max(140),
        /** proč ho argument potřebuje */
        zpetna: Text,
        /** zpětná vazba, když ho student zvolí jako ten, který by napadl */
        kdyzNapadnes: Text,
        /** vyměněná slova jako u karet */
        vymena: z.array(z.string().min(1)).min(1).optional(),
      })
      .strict(),
    /** kde se dá argument napadnout: id premisy nebo „skryty“, a proč */
    napadnout: z.object({ karta: Id, proc: Text }).strict(),
    /** zpětná vazba po kontrole, když závěr stojí v řádku Závěr */
    zpetna: Text,
    /** zpětná vazba k volbě „Žádnou, argument mi drží“ */
    zadnou: Text,
    /**
     * Volba bez pole „Proč právě tahle?“: do deníku jde jen zvolená věta. Pro krok, ve kterém hned potom
     * následuje pole s námitkou (cesta 8, krok 3: Odkryj „Co bys Epikúrovi namítl?“).
     */
    bezDuvodu: z.boolean().default(false),
  })
  .strict()
  .refine((b) => new Set(b.karty.map((k) => k.id)).size === b.karty.length, { message: 'Id karet se opakuje.' })
  .refine((b) => b.karty.every((k) => k.id !== ID_SKRYTY && k.id !== ID_ZADNOU), { message: 'Id „skryty“ a „zadnou“ jsou vyhrazená.' })
  .refine((b) => b.karty.filter((k) => k.misto === 'zaver').length === 1, { message: 'Argument má právě jeden závěr.' })
  .refine(
    (b) => {
      const mista = b.karty.filter((k) => k.misto !== 'zaver').map((k) => k.misto as number).sort((x, y) => x - y);
      return mista.every((m, i) => m === i + 1);
    },
    { message: 'Premisy mají místa 1, 2 (a 3) bez mezery a bez opakování.' },
  )
  .refine((b) => b.karty.every((k) => (k.misto === 'zaver' ? !k.kdyzNapadnes && !k.vZaveru : !!k.kdyzNapadnes)), {
    message: 'Každá premisa má kdyzNapadnes; závěr nemá kdyzNapadnes ani vZaveru.',
  })
  .refine((b) => b.napadnout.karta === ID_SKRYTY || b.karty.some((k) => k.id === b.napadnout.karta && k.misto !== 'zaver'), {
    message: 'napadnout.karta je id premisy, nebo „skryty“.',
  });

/**
 * Návrat: krátký nový případ, který deník nabídne několik dní po dokončení cesty. Student na něm zkouší
 * vlastní závěrečné pravidlo; nic se nehodnotí. Otázka („Platí tvoje pravidlo i tady?“) a možnosti jsou
 * pro všechny návraty stejné a píše je blok; v YAML je jen případ a věta po každé odpovědi.
 */
export const BlokNavrat = z
  .object({
    druh: z.literal('navrat'),
    obdobi: Obdobi,
    /** slug cesty, ke které návrat patří (nejvýš jeden návrat na cestu) */
    cesta: Id,
    /** id závěrečného pravidla v posledním kroku cesty (`<ZaverCesty id="…" />`) */
    pravidlo: Id,
    /** krátký název případu: stojí v zápisu v deníku („Návrat · Nový telefon: …“) */
    nazev: Text,
    /** nový případ („Představ si…“), bez historických osob a bez tvrzení, která by potřebovala pramen */
    scena: Text,
    /** věta po odpovědi: jedna, ptá se dál a nehodnotí */
    po: z.object({ ano: Text, upravim: Text, nevim: Text }).strict(),
    zdroje: zaklad.zdroje,
    kOvereni: zaklad.kOvereni,
  })
  .strict();

// ─── Hry herny (herna-v1, K1) ──────────────────────────────────────────────
// Znalostní hry: „sedí“, nebo „zkus to jinak“ s větou, kam se podívat; bez bodů. Do deníku jen stav (src/lib/herna).

/** Karta Seřaď na ose: člověk (narození, nebo smrt z lide.yaml), nebo událost z udalosti.yaml. Roky jsou z dat. */
const KartaOsy = z
  .object({
    osoba: Id.optional(),
    /** u člověka: řadí se podle narození (výchozí), nebo smrti */
    kdy: z.enum(['narozeni', 'umrti']).optional(),
    udalost: Id.optional(),
    /** vlastní text karty („Platón umírá“); jinak jméno nebo název události */
    text: Text.optional(),
    /** věta „zkus to jinak“, když karta visí v obrácené dvojici; jinak se složí z obou jmen */
    napoveda: Text.optional(),
  })
  .strict()
  .refine((k) => !!k.osoba !== !!k.udalost, { message: 'Karta má právě jedno z polí osoba a udalost.' })
  .refine((k) => !k.kdy || !!k.osoba, { message: 'Pole kdy patří jen ke kartě s osobou.' });

export const BlokSerad = z
  .object({
    druh: z.literal('serad'),
    ...zaklad,
    /** název hry pod nadtitulkem (výchozí „Seřaď na ose“) */
    nazev: Text.optional(),
    karty: z.array(KartaOsy).min(3).max(6),
    /** popisky konců šňůry */
    zacatek: Text.default('dřív'),
    konec: Text.default('později'),
    /** po správném pořadí (i po „Ukázat pořadí“): co z pořadí plyne, jedna až dvě věty */
    vysvetleni: Text,
  })
  .strict();

/** Karta Kdo to řekl?: citát ze zdroje.yaml (správná je jeho osoba) a dva až tři další lidé. */
const KartaCitatu = z
  .object({
    citat: Id,
    jini: z.array(Id).min(2).max(3),
    /** jedna věta „zkus to jinak“: kam se podívat, bez jména toho, kdo větu řekl */
    napoveda: Text,
    /** jedna věta na rubu karty nad jménem: o čem věta je (K2, zásada Pointa není paměť) */
    pointa: Text,
    /** hra z dat (O): pod pointou drobně, kdo na koho navázal (vztah z vztahy.yaml) */
    vztah: Text.optional(),
  })
  .strict();

export const BlokKdoRekl = z
  .object({
    druh: z.literal('kdo-rekl'),
    ...zaklad,
    /** název hry pod nadtitulkem (výchozí „Kdo to řekl?“) */
    nazev: Text.optional(),
    /** pokyn nad razítky (Kalamem) */
    pokyn: Text.default('Nemusíš to vědět: hledej, čí myšlence věta sedí.'),
    karty: z.array(KartaCitatu).min(1).max(8),
  })
  .strict();

/** Tipni si (K2): kolik lidských životů je mezi dvěma lidmi z lide.yaml; vzdálenost a vztah jsou z dat. */
export const BlokTipni = z
  .object({
    druh: z.literal('tipni'),
    ...zaklad,
    /** název hry pod nadtitulkem (výchozí „Tipni si“) */
    nazev: Text.optional(),
    a: Id,
    b: Id,
    /** délka pravítka v lidských životech; jinak podle odpovědi s rezervou (src/lib/herna/odhad.ts) */
    delka: z.number().int().min(4).max(60).optional(),
    /** po odhalení: kdo na koho mohl navázat, jedna až dvě věty; věta o vzdálenosti a vztah jsou z dat */
    vysvetleni: Text.optional(),
  })
  .strict()
  .refine((b) => b.a !== b.b, { message: 'Tipni si potřebuje dva různé lidi.' });

/** Kde to bylo? (K2): pobyt osoby z lide.yaml na slepé mapě; po odhalení věta z dat, co ho tam přivedlo. */
export const BlokKde = z
  .object({
    druh: z.literal('kde'),
    ...zaklad,
    nazev: Text.optional(),
    osoba: Id,
    misto: Id,
    /** role pobytu (když má osoba na místě víc pobytů) */
    role: z.enum(['narozeni', 'studium', 'pusobeni', 'pobyt', 'exil', 'tazeni', 'smrt']).optional(),
    /** místo v 6. pádu pro větu z dat („na Korsice“) */
    kde: Text,
    /**
     * věta po odhalení místo věty z pobytu: pro místo, kde osoba sama nebyla (odkud k Hypatii jezdili žáci).
     * Místo se pak přidá do výřezu mapy a osoba na něm pobyt mít nesmí.
     */
    veta: Text.optional(),
    /** po odhalení navíc: proč tam byl, jedna věta z ověřených podkladů */
    vysvetleni: Text.optional(),
  })
  .strict()
  .refine((b) => !b.veta || (!b.role && b.zdroje.length > 0), { message: 'Kde to bylo? s vlastní větou nemá roli pobytu a potřebuje pramen (zdroje).' });

/**
 * Cesta knihy (celek 14, K1): student táhne knihu po mapě ze zastávky na zastávku. Na každé zastávce rok, kdo
 * a jedna věta, co se tam stalo s otázkou. Místa z mista.yaml, osoby z lide.yaml (kdo ještě v datech není, má
 * jen `kdo`). Odbočka (`odbocka: true`) vede z předchozí zastávky stranou a kniha se z ní vrací na hlavní cestu.
 */
const ZastavkaKnihy = z
  .object({
    misto: Id,
    /** rok zastávky (záporný př. n. l.; rok 0 není) */
    rok: z.number().int().refine((r) => r !== 0, { message: 'Rok 0 neexistuje.' }),
    priblizne: z.boolean().optional(),
    /** kdo knihu četl, přeložil nebo zakázal: osoba z lide.yaml */
    osoba: Id.optional(),
    /** kdo, když osoba v datech není (jen v textu bloku) */
    kdo: Text.optional(),
    /** co se tu stalo s otázkou: do 25 slov */
    veta: Text,
    odbocka: z.boolean().optional(),
  })
  .strict()
  .refine((s) => !(s.osoba && s.kdo), { message: 'Zastávka má buď osobu z dat, nebo kdo, ne obojí.' });

export const BlokCestaKnihy = z
  .object({
    druh: z.literal('cesta-knihy'),
    ...zaklad,
    nazev: Text.optional(),
    /** co student táhne, v 1. pádu pro popisek mapy a čtečku („Aristotelova kniha“) */
    kniha: Text,
    zastavky: z.array(ZastavkaKnihy).min(3).max(12),
    /** po poslední zastávce: jedna až dvě věty */
    zaver: Text.optional(),
  })
  .strict()
  .refine((b) => !b.zastavky[0].odbocka && !b.zastavky.at(-1)!.odbocka, { message: 'Cesta knihy nezačíná ani nekončí odbočkou.' })
  .refine((b) => b.zastavky.every((s, i) => !(s.odbocka && b.zastavky[i - 1]?.odbocka)), { message: 'Dvě odbočky za sebou nejdou.' });

/** Doplň citát (K2): citát ze zdroje.yaml s vystřiženým slovem a dvěma záměnami s vazbou. */
const Zamena = z
  .object({
    slovo: Text,
    /** co by věta s tímhle slovem tvrdila a čím se to liší od citátu, jedna až dvě věty */
    vazba: Text,
  })
  .strict();

export const BlokDoplnit = z
  .object({
    druh: z.literal('doplnit'),
    ...zaklad,
    nazev: Text.optional(),
    citat: Id,
    /** vystřižené slovo přesně, jak stojí v citátu */
    slovo: Text,
    /** kolikátý výskyt slova (od 1) */
    vyskyt: z.number().int().min(1).optional(),
    zameny: z.array(Zamena).min(2).max(3),
    /** po vložení správného slova: o čem věta je, jedna věta */
    pointa: Text,
  })
  .strict();

// ─── Hry a aktivity herny z K3 ─────────────────────────────────────────────

/** Páry (K3): pojem z kolekce pojmy a situace ze života; pasti pojem jen připomínají stejným slovem. */
export const BlokPary = z
  .object({
    druh: z.literal('pary'),
    ...zaklad,
    nazev: Text.optional(),
    /** pokyn nad lístky (Kalamem) */
    pokyn: Text.default('Pod každým pojmem stojí, co znamená. Hledej situaci, ve které to opravdu je.'),
    pary: z
      .array(
        z
          .object({
            /** id pojmu v src/content/pojmy */
            pojem: Id,
            situace: Text.max(180),
            /** co situace ukazuje, když ji student spojí s jiným pojmem; jméno pojmu neříká */
            jinak: Text,
            /** jedna věta k páru po spojení všech */
            vazba: Text,
          })
          .strict(),
      )
      .min(3)
      .max(5),
    pasti: z
      .array(z.object({ situace: Text.max(180), pripomina: Id, jinak: Text }).strict())
      .min(1)
      .max(3),
  })
  .strict();

/** Pravý, nebo podvržený? (K3): série vět z záznamů pripsani v zdroje.yaml jako ústřižky z obrazovky telefonu. */
export const BlokPravy = z
  .object({
    druh: z.literal('pravy'),
    ...zaklad,
    nazev: Text.optional(),
    /** pokyn nad razítky (Kalamem) */
    pokyn: Text.default('Nemusíš to vědět. Sedí ta věta k tomu, čím se ten člověk zabýval?'),
    karty: z
      .array(
        z
          .object({
            /** id záznamu v zdroje.yaml › pripsani */
            pripsani: Id,
            /** odkud ústřižek je: hlavička obrazovky („Skupina třídy“, „Story“) */
            odkud: Text.max(40),
            /** jedna věta, jak si citát příště ověřit sám */
            overeni: Text,
          })
          .strict(),
      )
      .min(2)
      .max(8),
  })
  .strict();

/** Hlas: kdo by větu škrtl, hájil nebo podepsal; citát ze zdroje.yaml patří témuž člověku. */
const Hlas = z
  .object({
    osoba: Id,
    citat: Id,
    /** proč, jedna až dvě věty; citát neopakuje jinými slovy */
    proc: Text,
  })
  .strict();

/** Najdi slabé místo (K3): věty argumentu na linkovaném listu, student škrtne premisu, kterou nepřijímá. */
export const BlokSlabe = z
  .object({
    druh: z.literal('slabe'),
    ...zaklad,
    nazev: Text.optional(),
    karty: z
      .array(
        z
          .object({
            id: Id,
            text: Text.max(140),
            misto: z.union([z.literal(1), z.literal(2), z.literal(3), z.literal('zaver')]),
            /** kdo by tuhle premisu škrtl s tebou (u premis povinné) */
            skrtl: z.array(Hlas).optional(),
            /** kdo ji hájil */
            hajil: z.array(Hlas).optional(),
          })
          .strict(),
      )
      .min(3)
      .max(4),
    /** volba „Žádnou, argument mi drží“: kdo stál s argumentem */
    drzi: z.object({ hlasy: z.array(Hlas).min(1) }).strict(),
  })
  .strict()
  .refine((b) => new Set(b.karty.map((k) => k.id)).size === b.karty.length, { message: 'Id vět se opakuje.' })
  .refine((b) => b.karty.every((k) => k.id !== 'zadna'), { message: 'Id „zadna“ je vyhrazené.' })
  .refine((b) => b.karty.filter((k) => k.misto === 'zaver').length === 1, { message: 'Argument má právě jeden závěr.' })
  .refine(
    (b) => {
      const mista = b.karty.filter((k) => k.misto !== 'zaver').map((k) => k.misto as number).sort((x, y) => x - y);
      return mista.every((m, i) => m === i + 1);
    },
    { message: 'Premisy mají místa 1, 2 (a 3) bez mezery a bez opakování.' },
  );

/** Kdo by to řekl? (K3): dnešní věta, výběr filozofa razítkem, pak koho by vybral atlas a kdo by větu odmítl. */
export const BlokKdoBy = z
  .object({
    druh: z.literal('kdo-by'),
    ...zaklad,
    nazev: Text.optional(),
    /** dnešní věta, vymyšlená, bez historických osob */
    veta: Text.max(120),
    /** odkud věta je (src/lib/herna/kdo-by.ts › ODKUD) */
    odkud: z.enum(['chat', 'kamarad', 'komentar', 'reklama', 'obrazek', 'sit']),
    /** vlastní popisek nad výstřižkem („Reklama na byt“); jinak podle odkud */
    popisek: Text.max(48).optional(),
    pokyn: Text.default('Pod jménem stojí, čím se ten člověk zabýval. Kdo by tu větu podepsal?'),
    /** razítka lidí, ze kterých student vybírá (pořadí podle semínka) */
    moznosti: z.array(Id).min(2).max(4),
    /** koho by vybral atlas a proč (z pramene) */
    atlas: z.array(Hlas).min(1).max(2),
    /** kdo by větu odmítl a proč */
    odmitl: z.array(Hlas).min(1).max(2),
  })
  .strict();

/**
 * Citát v části videa (film-0, K3): tvar Citat ze schema.ts pro autora, který v datech není (`bezOsoby: true`),
 * bez id a oCem (citát videa nežije v zdroje.yaml › citaty a do herny nepatří). Zdroj je id pramene.
 */
const CitatVidea = CitatPole.omit({ id: true, oCem: true, osoba: true, tradice: true })
  .extend({ bezOsoby: z.literal(true) })
  .strict();

/** Jeden záběr videa slovy: co je vidět, titulek ve videu slovo od slova a jestli v záběru stojí citát části. */
const ZaberSlovy = z
  .object({
    /** co je v záběru vidět (pro čtečku, tisk a školu bez YouTube) */
    obraz: Text,
    /** titulek ve videu, přesně jak v něm stojí (řádky spojené mezerou); záběr bez titulku ho nemá */
    titulek: Text.optional(),
    /** v záběru stojí citát části (`citat`): ve Video slovy přijde mezi obraz a titulek */
    citat: z.literal(true).optional(),
  })
  .strict();

/** Část bloku Video: jedno vlastní video na YouTube s náhledem a přepisem. */
const CastVidea = z
  .object({
    youtube: z.string().regex(ID_VIDEA, 'youtube: id videa má 11 znaků z A–Z, a–z, 0–9, _ a -.'),
    /** délka v sekundách (na tlačítku: „asi minuta“, „17 sekund“) */
    delka: z.number().positive().max(900),
    /** popisek přehrávače pro čtečku (atribut title), nezávislý na názvu na YouTube */
    titulek: Text,
    /** náhled: id obrázku v zdroje.yaml › obrazky se souborem v public/video/ (vlastní snímek, nic z YouTube) */
    nahled: Id,
    slovy: z.array(ZaberSlovy).min(1),
    citat: CitatVidea.optional(),
  })
  .strict()
  .refine((c) => c.slovy.filter((z) => z.citat).length === (c.citat ? 1 : 0), {
    message: 'Citát části stojí právě v jednom záběru slovy (citat: true), a jen když ho část má.',
  });

/**
 * Video (film-0, K3; docs/archiv/plany/film-0.md › Blok Video): jedna nebo dvě části z YouTube. U dvou částí stojí mezi nimi
 * prostor na zamyšlení (`mezi`): otázka, tipy klepnutím a pole; tip nebo vlastní slova odemknou část 2.
 */
export const BlokVideo = z
  .object({
    druh: z.literal('video'),
    obdobi: Obdobi,
    nadtitulek: Text.optional(),
    /** název nad videem; nadpis zápisu v deníku */
    nazev: Text,
    zdroje: z.array(Id).default([]),
    kOvereni: z.array(Text).default([]),
    dal: zaklad.dal,
    casti: z.array(CastVidea).min(1).max(2),
    mezi: z
      .object({
        otazka: Text,
        /** věta pod otázkou: proč tipnout dřív, než přijde pokračování */
        vyzva: Text,
        /** tipy klepnutím; zpětná vazba se ukáže až pod částí 2, protože navazuje na rozuzlení */
        tipy: z.array(z.object({ text: Text, zpetna: Text }).strict()).max(4).default([]),
        /** popisek pole pro vlastní slova */
        popisek: Text,
      })
      .strict()
      .optional(),
  })
  .strict()
  .refine((b) => (b.casti.length === 2) === !!b.mezi, {
    message: 'Dvě části mají mezi sebou prostor na zamyšlení (mezi); jedna část ho nemá.',
  })
  .refine((b) => b.casti.every((c) => !c.citat || b.zdroje.includes(c.citat.zdroj)), {
    message: 'Pramen citátu v části patří i do zdroje videa (Prameny stránky).',
  });

/**
 * Úryvek s otázkou (celek 11, K1; podklady docs/podklady/celek-11.md › d): úryvek z pramene složený z vět, každá jde
 * označit. Student hledá větu, která odpovídá na otázku; každá věta má vlastní zpětnou vazbu s důvodem a odpovídající
 * věty jsou jedna až tři. Po první označené větě nepovinně „Proč zrovna tahle?“ z nabídky důvodů. Na konci se
 * odpovídající věty zvýrazní a přijde věta Co z toho plyne. Do deníku jde jen první označená věta.
 */
export const VetaUryvku = z
  .object({
    /** věta, jak ji student čte (vlastní převod) */
    text: Text,
    /** místo v díle („II, 8, 16“), ukáže se po odkrytí */
    misto: Text,
    /** věta odpovídá na otázku bloku */
    odpovida: z.boolean().default(false),
    /** zpětná vazba k této větě: důvod, nikdy jen „správně“ nebo „špatně“ */
    zpetna: Text,
    /** za větou je vynechané místo „…“ */
    vypustka: z.boolean().default(false),
    /** věta otevírá nový odstavec úryvku */
    odstavec: z.boolean().default(false),
    /** původní znění (začátek věty) pro učitele; student ho nevidí */
    original: Text.optional(),
  })
  .strict();

export const BlokUryvek = z
  .object({
    druh: z.literal('uryvek'),
    ...zaklad,
    /** řádek nad úryvkem: kdo píše, kdy a komu */
    uvod: Text,
    /** autor a místo v díle pod řádkem uvod („Augustin, Vyznání II, 8, 16 – II, 9, 17“) */
    dilo: Text,
    vety: z.array(VetaUryvku).min(3).max(14),
    /** „Proč zrovna tahle?“: dva až tři důvody na výběr po první označené větě (nepovinné) */
    duvody: z.array(Text).min(2).max(3).optional(),
    /** věta Co z toho plyne po odkrytí */
    coPlyne: Text,
    /** odkud je převod (vlastní převod z latiny, podle čeho) */
    preklad: Text,
  })
  .strict()
  .refine((b) => {
    const n = b.vety.filter((v) => v.odpovida).length;
    return n >= 1 && n <= 3;
  }, { message: 'Úryvek s otázkou má jednu až tři odpovídající věty (odpovida: true).' })
  .refine((b) => !b.vety.at(-1)?.vypustka, { message: 'Úryvek nekončí výpustkou: poslední věta nemá vypustka: true.' })
  .refine((b) => b.zdroje.length > 0, { message: 'Úryvek s otázkou potřebuje pramen (zdroje).' });


/**
 * Článek (celek 13, K1): námitka a odpověď v pořadí Tomášovy Summy. Nadpis je otázka článku, pod ním „Zdá se, že…“
 * a námitky v původním pořadí; jedna je hlavní (otevřená), ostatní se rozbalují. Student nejdřív vybere nebo napíše
 * vlastní odpověď na hlavní námitku, pak odkryje Naproti tomu a Odpovídám a nakonec odpověď autora právě na tu
 * námitku. Pořadí částí se nemění. Bez `odpovidam` a bez odpovědi k hlavní námitce (Abelárdovo Ano a ne) skončí
 * blok po Naproti tomu. Logika: src/lib/clanek.ts.
 */
export const NamitkaClanku = z
  .object({
    /** krátký název námitky pro rozbalení a odpověď („Stačí rozumět slovu“) */
    nazev: Text.max(60),
    text: Text,
    /** odpověď autora k námitce („K druhému“); u námitky na rozbalení se ukáže až na konci, zavřená */
    odpoved: Text.optional(),
    /** na tuhle námitku odpovídá student; právě jedna */
    hlavni: z.boolean().default(false),
  })
  .strict();

export const BlokClanek = z
  .object({
    druh: z.literal('clanek'),
    ...zaklad,
    /** otázka článku jako nadpis („Je samo sebou známé, že Bůh je?“) */
    nadpis: Text,
    /** autor, dílo a místo, vidět od začátku („Tomáš Akvinský, Summa theologiae I, q. 2, a. 1“) */
    dilo: Text,
    /** věta před námitkami („Zdá se, že…“) */
    zdaSe: Text,
    namitky: z.array(NamitkaClanku).min(1).max(8),
    naprotiTomu: Text,
    odpovidam: Text.optional(),
    /** jiné nadpisy částí pro jiný tvar než Summa (Ano a ne) */
    nazvy: z.object({ naprotiTomu: Text.optional(), odpovidam: Text.optional() }).strict().optional(),
    /** odpovědi na hlavní námitku na výběr; zpětná vazba hodnotí důvod, ne souhlas s autorem */
    moznosti: z.array(z.object({ text: Text.max(140), zpetna: Text }).strict()).min(2).max(4),
    /** možnost „Odpovím po svém“ s polem na psaní a obecnou zpětnou vazbou */
    vlastni: z.object({ zpetna: Text }).strict().optional(),
    /** odkud je převod (vlastní převod z latiny, podle čeho) */
    preklad: Text,
  })
  .strict()
  .refine((b) => b.namitky.filter((n) => n.hlavni).length === 1, { message: 'Článek má právě jednu hlavní námitku (hlavni: true).' })
  .refine((b) => b.zdroje.length > 0, { message: 'Článek potřebuje pramen (zdroje).' })
  .refine((b) => !b.namitky.some((n) => n.odpoved) || !!b.odpovidam, {
    message: 'Odpovědi k námitkám patří za Odpovídám: článek s odpovědí k námitce potřebuje odpovidam.',
  });


/**
 * Dialog (celek 12, K1; podklady docs/podklady/celek-12.md › b › Co musí blok Dialog umět): rozhovor napsaný předem,
 * který se na jednu úroveň větví. Uzel je replika mluvčího (Filozofie, Štěstěna) a dvě až čtyři volby studenta; ke každé
 * volbě odpověď mluvčího s volitelným „proč“ a po ní společný návrat, kterým se rozhovor vrací do jedné linie.
 * Replika je text, nebo citát s místem ({ text, misto }); citát jen z tabulky míst v podkladech.
 */
const Repl = z.union([Text, z.object({ text: Text, misto: Text }).strict()]);

const VolbaDoplnku = z
  .object({
    text: Text,
    odpoved: Repl,
    proc: Text.optional(),
  })
  .strict();

export const VolbaDialogu = z
  .object({
    /** co student odpoví (tlačítko a jeho řádek v přepisu) */
    text: Text,
    /** jak volba stojí v přepisu místo řádku „Ty“ (mlčení: „Mlčíš.“) */
    scena: Text.optional(),
    /** popis děje před odpovědí („Sedne si na kraj lůžka…“) */
    predOdpovedi: Text.optional(),
    /** odpověď mluvčího: 1 až 3 věty, žádné hodnocení správně/špatně */
    odpoved: Repl.optional(),
    /** jiný mluvčí odpovědi (Filozofie přeruší Štěstěnu) */
    mluvci: Text.optional(),
    /** řádek „proč“: důvod odpovědi, místo v díle */
    proc: Text.optional(),
    /** jedna doplňující otázka u volby („A nic jiného?“); hlubší větvení blok nemá */
    doplnek: z.object({ replika: Repl, volby: z.array(VolbaDoplnku).min(2).max(4) }).strict().optional(),
  })
  .strict()
  .refine((v) => v.odpoved || v.doplnek || v.predOdpovedi, { message: 'Volba dialogu potřebuje odpověď, doplněk, nebo popis děje.' });

export const UzelDialogu = z
  .object({
    /** id uzlu v bloku (malá písmena a pomlčky) */
    id: Id,
    /** kdo mluví: jméno, ne jen barva */
    mluvci: Text,
    /** popis děje před replikou (nepovinný) */
    scena: Text.optional(),
    replika: Repl,
    volby: z.array(VolbaDialogu).min(2).max(4),
    /** společná replika po volbě: rozhovor se vrací do jedné linie */
    navrat: Repl,
    /** jediný uzel bloku, jehož volba jde do deníku (výchozí false: nic se neukládá) */
    ukladat: z.boolean().default(false),
    /**
     * Připomenutí uložené odpovědi z dřívějšího bloku (závěr rozhovoru): `blok` je id bloku s uzlem ukladat: true,
     * `uvod` stojí před uloženou odpovědí, `bez` platí, když student nic uloženého nemá.
     */
    pripomen: z.object({ blok: Id, uvod: Text, bez: Text }).strict().optional(),
  })
  .strict();

export const BlokDialog = z
  .object({
    druh: z.literal('dialog'),
    ...zaklad,
    uzly: z.array(UzelDialogu).min(1).max(3),
  })
  .strict()
  .refine((b) => b.uzly.filter((u) => u.ukladat).length <= 1, { message: 'Dialog ukládá nejvýš jeden uzel (ukladat: true).' })
  .refine((b) => new Set(b.uzly.map((u) => u.id)).size === b.uzly.length, { message: 'Id uzlů dialogu se nesmí opakovat.' });

/**
 * Porota (celek 15, K1): student vyslechne žalobu a obhajobu po jednom svědectví a hlasuje před prvním a po každém;
 * na konci výsledek, proč a nepovinně zastánci z dat (žádné statistiky). Jiný soud je jen jiný YAML.
 */
const SvedectviPoroty = z
  .object({
    strana: z.enum(['zaloba', 'obhajoba']),
    /** kdo mluví: role, ne jméno, pokud jméno nenese příběh („Kardinál, který vede slyšení“) */
    kdo: Text,
    text: Text,
    /** odkud svědectví je; v bloku se ukáže v rozbalení „Odkud to víme“ */
    pramen: Text,
  })
  .strict();

export const BlokPorota = z
  .object({
    druh: z.literal('porota'),
    ...zaklad,
    /** právě dvě možnosti hlasování; hlasuje se o rozhodnutí („Má Hus odvolat?“), ne o vině člověka */
    moznosti: z.array(z.object({ id: Id, text: Text }).strict()).length(2),
    svedectvi: z.array(SvedectviPoroty).min(2).max(10),
    /** jak to doopravdy dopadlo */
    vysledek: Text,
    /** proč to tak dopadlo */
    proc: Text,
    /** kdo by hlasoval jak: jen lidé z lide.yaml s větou z pramene, nikdy vymyšlené počty */
    zastanci: z.array(z.object({ moznost: Id, osoba: Id, text: Text }).strict()).max(4).default([]),
    /** `ukladat: false`: nic do deníku ani stavu bloku (jako citlivá Volba) */
    ukladat: z.boolean().default(true),
  })
  .strict()
  .refine((b) => b.moznosti.length !== 2 || b.moznosti[0].id !== b.moznosti[1].id, { message: 'Možnosti Poroty potřebují dvě různá id.' })
  .refine((b) => b.svedectvi.some((s) => s.strana === 'zaloba') && b.svedectvi.some((s) => s.strana === 'obhajoba'), {
    message: 'Porota potřebuje aspoň jedno svědectví žaloby a jedno obhajoby.',
  })
  .refine((b) => b.zastanci.every((z) => b.moznosti.some((m) => m.id === z.moznost)), {
    message: 'Zastánce v Porotě musí stát u jedné z možností (moznost = id možnosti).',
  });

/**
 * Příběh v obrazech (antika-dluh, K2): tři až šest obrazů, kterými student listuje, a před jedním z nich otázka, co by
 * na místě hrdiny udělal. Dál se listuje až po odpovědi. Scény kreslí ScenaObrazu.svelte; nový příběh přidá svoje.
 */
export const BlokObrazy = z
  .object({
    druh: z.literal('obrazy'),
    ...zaklad,
    /** název příběhu nad obrazy; `otazka` je otázka na listu mezi nimi */
    nazev: Text,
    obrazy: z
      .array(
        z
          .object({
            /** kresba ze seznamu SCENY_OBRAZU (src/lib/sceny-obrazu.ts) */
            scena: z.enum(SCENY_OBRAZU),
            titulek: Text.max(40),
            /** co je na kresbě, pro čtečku */
            popis: Text,
            text: Text,
            /** odkaz jinam v atlasu pod textem obrazu */
            odkaz: z.object({ href: z.string().startsWith('/'), text: Text }).strict().optional(),
          })
          .strict(),
      )
      .min(3)
      .max(6),
    /** před kterým obrazem (od 2) stojí otázka */
    pred: z.number().int().min(2),
    moznosti: z.array(z.object({ text: Text, vazba: Text }).strict()).min(2).max(4),
    /** lístek po posledním obrazu */
    zaver: Text,
    /** `ukladat: false`: nic do deníku ani stavu bloku */
    ukladat: z.boolean().default(true),
  })
  .strict()
  .refine((b) => b.pred <= b.obrazy.length, { message: 'Otázka Příběhu v obrazech stojí před některým z obrazů (pred ≤ počet obrazů).' });

/**
 * Obhaj opak (antika-dluh, K2): student řekne svůj názor, dostane opačnou stranu, z pěti důvodů vybere dva nejsilnější
 * a dozví se, co který umí a kde má slabinu. Jen pro otázky, kde mají obě strany slušné důvody: nikdy ne pro otázku,
 * jestli má někdo menší cenu nebo si zaslouží ublížení.
 */
const StranaObhajoby = z
  .object({
    /** krátce, jak stojí na tlačítku: „Zakázat“ */
    nazev: Text.max(40),
    /** postoj jednou větou */
    postoj: Text,
    duvody: z.array(z.object({ text: Text, umi: Text, slabina: Text }).strict()).length(5),
  })
  .strict();

export const BlokObhajoba = z
  .object({
    druh: z.literal('obhajoba'),
    ...zaklad,
    strany: z.array(StranaObhajoby).length(2),
    /** věta nad důvody, když student dostane druhou stranu */
    vyzva: Text,
    /** zpětná vazba k odpovědi na otázku, jestli se názor pohnul */
    moznostiPohybu: z.object({ stejne: Text, trochu: Text, jinak: Text }).strict(),
    /** `ukladat: false`: nic do deníku ani stavu bloku */
    ukladat: z.boolean().default(true),
  })
  .strict()
  .refine((b) => b.strany[0]?.nazev !== b.strany[1]?.nazev, { message: 'Strany Obhaj opak se jmenují stejně.' });

export const Blok = z.union([BlokVolba, BlokUryvek, BlokClanek, BlokDialog, BlokZmena, BlokSpor, BlokRoztrid, BlokArgument, BlokNavrat, BlokSerad, BlokKdoRekl, BlokTipni, BlokKde, BlokDoplnit, BlokPary, BlokPravy, BlokSlabe, BlokKdoBy, BlokVideo, BlokPorota, BlokCestaKnihy, BlokObrazy, BlokObhajoba]);

export type TBlokVolba = z.infer<typeof BlokVolba>;
export type TBlokZmena = z.infer<typeof BlokZmena>;
export type TBlokUryvek = z.infer<typeof BlokUryvek>;
export type TBlokClanek = z.infer<typeof BlokClanek>;
export type TNamitkaClanku = z.infer<typeof NamitkaClanku>;
export type TBlokDialog = z.infer<typeof BlokDialog>;
export type TUzelDialogu = z.infer<typeof UzelDialogu>;
export type TVolbaDialogu = z.infer<typeof VolbaDialogu>;
export type TVetaUryvku = z.infer<typeof VetaUryvku>;
export type TBlokSpor = z.infer<typeof BlokSpor>;
export type TBlokRoztrid = z.infer<typeof BlokRoztrid>;
export type TBlokArgument = z.infer<typeof BlokArgument>;
export type TBlokNavrat = z.infer<typeof BlokNavrat>;
export type TBlokSerad = z.infer<typeof BlokSerad>;
export type TBlokKdoRekl = z.infer<typeof BlokKdoRekl>;
export type TBlokTipni = z.infer<typeof BlokTipni>;
export type TBlokKde = z.infer<typeof BlokKde>;
export type TBlokDoplnit = z.infer<typeof BlokDoplnit>;
export type TBlokPary = z.infer<typeof BlokPary>;
export type TBlokPravy = z.infer<typeof BlokPravy>;
export type TBlokSlabe = z.infer<typeof BlokSlabe>;
export type TBlokKdoBy = z.infer<typeof BlokKdoBy>;
export type TBlokVideo = z.infer<typeof BlokVideo>;
export type TBlokPorota = z.infer<typeof BlokPorota>;
export type TBlokObrazy = z.infer<typeof BlokObrazy>;
export type TBlokObhajoba = z.infer<typeof BlokObhajoba>;
export type TBlokCestaKnihy = z.infer<typeof BlokCestaKnihy>;
export type TZastavkaKnihy = z.infer<typeof ZastavkaKnihy>;
export type TBlok = z.infer<typeof Blok>;
