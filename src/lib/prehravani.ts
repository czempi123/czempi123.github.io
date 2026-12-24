// Přehrát období (Mapa a čas): vyprávění po zastaveních. Obsah je v src/data/prehravani.yaml, tady je schéma,
// kontroly proti datům (sestavení stránky se jinak zastaví), složení scén pro ostrov a časování.
// Čisté funkce bez DOM; ostrov src/components/mapa/MapaACas.svelte a PribehObdobi.svelte, testy tests/data/prehravani.test.ts.
import { z } from 'astro/zod';
import { kdeVRoce, naAstro, type OsobaMapy } from './cas-mapy';
import { rok as rokText } from './casy';
import { VYSTRIZKY, VYSTRIZKY_OSOB } from './svety';
import type { TCitat, TOsoba, TUdalost, TVztah } from './schema';

const Id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const Rok = z.number().int().refine((r) => r !== 0, 'Rok nula neexistuje.');
const Text = z.string().trim().min(1);

const Ramec = z.object({ rok: Rok, nadpis: Text, text: Text, udalosti: z.array(Id).default([]) }).strict();
const Zastaveni = z
  .object({
    id: Id,
    rok: Rok,
    osoby: z.array(Id).max(2),
    misto: Id,
    nadpis: Text,
    text: Text,
    citat: Id.optional(),
    navazuje: Id.optional(),
    udalosti: z.array(Id).default([]),
    zdroje: z.array(Id).min(1),
  })
  .strict();
export const PribehObdobi = z.object({ obdobi: z.number().int().min(1).max(8), uvod: Ramec, sceny: z.array(Zastaveni).min(3), zaver: Ramec }).strict();
export const Pribehy = z.array(PribehObdobi).min(1);
export type TPribeh = z.infer<typeof PribehObdobi>;

/** Nejdelší text zastavení: víc se na telefon vedle mapy nevejde a mapa by čekala přes čtvrt minuty. */
export const NEJDELSI_TEXT = 250;

/** Data, proti kterým se vyprávění kontroluje a ze kterých se skládá. */
export interface DataPribehu {
  osoby: ReadonlyMap<string, TOsoba>;
  mista: ReadonlyMap<string, { nazev: string; kde?: string }>;
  vztahy: readonly TVztah[];
  udalosti: readonly TUdalost[];
  citaty: ReadonlyMap<string, TCitat>;
  prameny: ReadonlyMap<string, unknown>;
  obdobi: readonly { id: number; okno: { od: number; do: number } }[];
}

const vztahMezi = (d: DataPribehu, kdo: readonly string[], nekoho: string) =>
  d.vztahy.find((v) => v.od === nekoho && kdo.includes(v.k)) ?? d.vztahy.find((v) => v.k === nekoho && kdo.includes(v.od) && v.typ === 'polemika');

/** Chyby vyprávění proti datům; prázdné pole = sedí. */
export function chybyPribehu(pribehy: readonly TPribeh[], d: DataPribehu): string[] {
  const chyby: string[] = [];
  for (const p of pribehy) {
    const ob = d.obdobi.find((o) => o.id === p.obdobi);
    if (!ob) { chyby.push(`Období ${p.obdobi} neexistuje.`); continue; }
    const roky = [p.uvod, ...p.sceny, p.zaver].map((s) => s.rok);
    roky.forEach((r, i) => {
      if (r < ob.okno.od || r > ob.okno.do) chyby.push(`Období ${p.obdobi}: rok ${r} leží mimo okno.`);
      if (i && naAstro(r) <= naAstro(roky[i - 1])) chyby.push(`Období ${p.obdobi}: rok ${r} nejde po roce ${roky[i - 1]}.`);
    });
    for (const s of [p.uvod, p.zaver, ...p.sceny]) {
      if (s.text.length > NEJDELSI_TEXT) chyby.push(`„${s.nadpis}“: text má ${s.text.length} znaků, nejvýš ${NEJDELSI_TEXT}.`);
      for (const u of s.udalosti) if (!d.udalosti.some((x) => x.id === u)) chyby.push(`„${s.nadpis}“: událost „${u}“ není v udalosti.yaml.`);
    }
    const videno = new Set<string>();
    for (const s of p.sceny) {
      const kde = `Období ${p.obdobi}, zastavení „${s.id}“`;
      if (videno.has(s.id)) chyby.push(`${kde} je dvakrát.`);
      videno.add(s.id);
      if (!d.mista.has(s.misto)) chyby.push(`${kde}: místo „${s.misto}“ není v mista.yaml.`);
      for (const id of s.osoby) {
        const o = d.osoby.get(id);
        if (!o) { chyby.push(`${kde}: osoba „${id}“ není v lide.yaml.`); continue; }
        const poloha = kdeVRoce(o as OsobaMapy, s.rok);
        if (!poloha) chyby.push(`${kde}: ${id} v roce ${s.rok} nežije.`);
        else if (poloha.misto !== s.misto) chyby.push(`${kde}: mapa ukáže ${id} v roce ${s.rok} v místě „${poloha.misto}“, ne „${s.misto}“.`);
      }
      if (s.citat) {
        const c = d.citaty.get(s.citat);
        if (!c) chyby.push(`${kde}: citát „${s.citat}“ není v zdroje.yaml.`);
        else if (!c.osoba || !s.osoby.includes(c.osoba)) chyby.push(`${kde}: citát „${s.citat}“ patří jiné osobě.`);
      }
      if (s.navazuje) {
        if (!d.osoby.has(s.navazuje)) chyby.push(`${kde}: osoba „${s.navazuje}“ není v lide.yaml.`);
        else if (!vztahMezi(d, s.osoby, s.navazuje)) chyby.push(`${kde}: vztah k „${s.navazuje}“ není ve vztahy.yaml.`);
      }
      for (const zdroj of s.zdroje) if (!d.prameny.has(zdroj)) chyby.push(`${kde}: pramen „${zdroj}“ není v zdroje.yaml.`);
    }
    // Hlavní postavy období vyprávění nesmí vynechat (docs/svety.md › Hlavní postavy).
    const vypravene = new Set(p.sceny.flatMap((s) => s.osoby));
    for (const o of d.osoby.values()) if (o.hlavni && o.obdobi === p.obdobi && !vypravene.has(o.id)) chyby.push(`Období ${p.obdobi}: hlavní postava „${o.id}“ ve vyprávění chybí.`);
  }
  return chyby;
}

// ─── Scény pro ostrov ────────────────────────────────────────────────────────

export interface OsobaSceny {
  id: string;
  jmeno: string;
  zivot: string;
  hlavni: boolean;
  stranka?: string;
  /** výstřižek z public/vystrizky; bez něj stojí ikona atributu */
  obraz?: { soubor: string; sirka: number; vyska: number };
  ikona?: string;
}
export interface ScenaV {
  id: string;
  druh: 'uvod' | 'zastaveni' | 'zaver';
  rok: number;
  /** „585 př. n. l.“ */
  kdy: string;
  misto?: string;
  nazevMista?: string;
  osoby: OsobaSceny[];
  nadpis: string;
  text: string;
  citat?: { text: string; odkud: string };
  /** na koho navázal: popisek („Učil se u“), člověk a poznámka ze vztahu; `misto` = odkud vede čára na mapě */
  navazuje?: { jak: string; jmeno: string; kdo: string; stranka?: string; poznamka?: string; misto?: string };
  /** co se stalo ve světě od minulého zastavení */
  mezitim: { nazev: string; kdy: string }[];
}
export interface PribehV { obdobi: number; sceny: ScenaV[] }

/** Popisek vztahu ze strany toho, kdo navazuje. */
export function jakNavazuje(typ: TVztah['typ'], zena = false): string {
  return {
    ucitel: zena ? 'Učila se u' : 'Učil se u',
    'vliv-textem': 'Navazuje na',
    'znali-se': zena ? 'Znala se s' : 'Znal se s',
    polemika: zena ? 'Přela se s' : 'Přel se s',
  }[typ];
}

/**
 * Jméno v pádu za popiskem: „Učil se u Platóna“, „Navazuje na Platóna“ (4. pád životných je jako 2.).
 * Bez jmeno2 a u „Přel se s“ stojí jméno za dvojtečkou, ať se nemusí skloňovat.
 */
function skladba(v: Pick<TVztah, 'typ'>, zena: boolean, druhy: Pick<TOsoba, 'jmeno' | 'jmeno2' | 'zena'>): { jak: string; jmeno: string } {
  const jak = jakNavazuje(v.typ, zena);
  const druhyPad = druhy.jmeno2 && !druhy.zena && (v.typ === 'ucitel' || v.typ === 'vliv-textem');
  return druhyPad ? { jak, jmeno: druhy.jmeno2! } : { jak: v.typ === 'ucitel' ? (zena ? 'Její učitel:' : 'Jeho učitel:') : `${jak}:`, jmeno: druhy.jmeno };
}

/** Složí scény období: texty, obrazy, vztah z dat a kotvy, které se od minulého zastavení staly. */
export function slozPribeh(p: TPribeh, d: DataPribehu, adresa: (osoba: string) => string | undefined, zivot: (o: TOsoba) => string, nbsp: (t: string) => string = (t) => t): PribehV {
  const osobaSceny = (id: string): OsobaSceny => {
    const o = d.osoby.get(id)!;
    return {
      id, jmeno: o.jmeno, zivot: zivot(o), hlavni: !!o.hlavni, stranka: adresa(id),
      obraz: VYSTRIZKY_OSOB[id] ?? (o.obrazek ? VYSTRIZKY[o.obrazek] : undefined), ikona: o.atribut?.ikona,
    };
  };
  const mistoSceny = new Map<string, string>();
  const vypravene = new Set([p.uvod, ...p.sceny, p.zaver].flatMap((s) => s.udalosti));
  let predchozi = p.uvod.rok;
  const mezitim = (r: number) => {
    const out = d.udalosti
      .filter((u) => u.druh === 'kotva' && u.obdobi.includes(p.obdobi) && !vypravene.has(u.id) && naAstro(u.od) > naAstro(predchozi) && naAstro(u.od) <= naAstro(r))
      .sort((a, b) => a.od - b.od)
      .map((u) => ({ nazev: nbsp(u.nazev), kdy: rokText(u.od) }));
    predchozi = r;
    return out;
  };
  const ramec = (druh: 'uvod' | 'zaver'): ScenaV => {
    const s = p[druh];
    return { id: druh, druh, rok: s.rok, kdy: rokText(s.rok), osoby: [], nadpis: nbsp(s.nadpis), text: nbsp(s.text), mezitim: druh === 'uvod' ? [] : mezitim(s.rok) };
  };
  const sceny: ScenaV[] = [ramec('uvod')];
  for (const s of p.sceny) {
    const c = s.citat ? d.citaty.get(s.citat)! : undefined;
    const v = s.navazuje ? vztahMezi(d, s.osoby, s.navazuje)! : undefined;
    const kdo = v ? d.osoby.get(v.od === s.navazuje ? v.k : v.od)! : undefined;
    const druhy = s.navazuje ? d.osoby.get(s.navazuje)! : undefined;
    // Čára vede odtud, kde ho student ve vyprávění potkal, jinak z místa, kde ten člověk naposledy působil.
    const konec = druhy ? Math.min(s.rok, (druhy.zemrel?.rok ?? druhy.aktivni?.do ?? s.rok) - 1) : s.rok;
    const odkud = druhy ? mistoSceny.get(druhy.id) ?? kdeVRoce(druhy as OsobaMapy, konec === 0 ? -1 : konec)?.misto : undefined;
    sceny.push({
      id: s.id, druh: 'zastaveni', rok: s.rok, kdy: rokText(s.rok), misto: s.misto, nazevMista: d.mista.get(s.misto)!.nazev,
      osoby: s.osoby.map(osobaSceny), nadpis: nbsp(s.nadpis), text: nbsp(s.text),
      citat: c ? { text: nbsp(c.cesky), odkud: [c.autor !== d.osoby.get(s.osoby[0])?.jmeno ? c.autor : '', c.dilo].filter(Boolean).join(', ') } : undefined,
      navazuje: v && druhy ? { ...skladba(v, !!kdo?.zena, druhy), kdo: druhy.jmeno, stranka: adresa(druhy.id), poznamka: v.poznamka && nbsp(v.poznamka), misto: odkud } : undefined,
      mezitim: mezitim(s.rok),
    });
    for (const id of s.osoby) mistoSceny.set(id, s.misto);
  }
  sceny.push(ramec('zaver'));
  return { obdobi: p.obdobi, sceny };
}

// ─── Časování ────────────────────────────────────────────────────────────────

/** Jak dlouho mapa letí a rok běží, základ na rozkoukání a čas na jeden znak (klidné čtení). Testy násobí `tempo`. */
export const TEMPO = { let: 1800, zaklad: 3500, znak: 58 };

/** Jak dlouho scéna stojí, aby se dala v klidu přečíst (ms). */
export function dobaSceny(s: Pick<ScenaV, 'text' | 'nadpis' | 'citat' | 'mezitim' | 'navazuje'>): number {
  const znaku = s.nadpis.length + s.text.length + (s.citat?.text.length ?? 0) + (s.navazuje ? 30 : 0) + s.mezitim.reduce((n, m) => n + m.nazev.length, 0);
  return TEMPO.zaklad + znaku * TEMPO.znak;
}

/** Texty ovládání na jednom místě (testy hlídají přesné znění). */
export const TEXTY_PRIBEHU = {
  prehrat: 'Přehrát období',
  projit: 'Projít období',
  pokracovat: 'Pokračovat',
  zastavit: 'Zastavit',
  zpet: 'Zpět',
  dal: 'Dál',
  zavrit: 'Zavřít přehrávání',
  znovu: 'Přehrát znovu',
  znovuProjit: 'Projít znovu',
} as const;
