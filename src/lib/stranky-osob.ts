// Stránky osob v atlasu: profily a portréty z kolekce `osobnosti` a medailonky z dat (`medailonek: true` v lide.yaml).
// Jediné místo, kde se obojí skládá dohromady; Lidé a směry, Doba a lidé, cesty, otázky i Mapa a čas berou adresu odsud,
// takže nový medailonek se v odkazech objeví všude sám.
import { getCollection } from 'astro:content';
import { adresaOsoby } from './adresa-osoby';
import { data } from './data';
import { druziKdoZilDriv } from './dvojice';
import { aktivityStranekOsob, obsahAktivity, type Aktivita, type DruhAktivity, type KontextAktivit, type ObsahAktivity } from './herna/aktivity';

/** id osob, které mají stránku medailonku (pořadí jako v lide.yaml). */
export const medailonky: string[] = data.lide.filter((o) => o.medailonek).map((o) => o.id);

/** adresaOsoby nad profily z kolekce i medailonky z dat. */
export async function adresaStranekOsob(): Promise<(osoba: string) => string | undefined> {
  return adresaOsoby(await getCollection('osobnosti'), medailonky);
}

/**
 * Adresa člověka v okně Mezitím jinde a u hlasu velké otázky (větev jinde-asie): vlastní stránka, a dokud ji nemá, stránka jeho náboženství
 * (Buddha → /nabozenstvi/buddhismus/). Jinde v atlasu zůstává člověk bez stránky bez odkazu.
 */
export async function adresaNeboTradice(): Promise<(osoba: string) => string | undefined> {
  const adresa = await adresaStranekOsob();
  const tradice = new Set((await getCollection('nabozenstvi')).map((t) => t.id));
  return (id) => {
    const viry = data.lide.find((o) => o.id === id)?.nabozenstvi ?? [];
    const vira = viry.find((n) => tradice.has(n));
    return adresa(id) ?? (vira ? `/nabozenstvi/${vira}/` : undefined);
  };
}

/**
 * Druhý člověk bloku Kdo žil dřív? na medailonku: osoba s profilem nebo portrétem bez vztahu s osobou stránky,
 * jejíž život se s ní nepřekrývá, nejbližší podle poloviny života, každá nejvýš na třech medailoncích
 * (druziKdoZilDriv, přidělení v pořadí lide.yaml). Stránka medailonku i katalog hodin berou dvojici odsud.
 */
export async function kdoZilNaMedailonku(): Promise<(id: string) => string | null> {
  const zname = new Set((await getCollection('osobnosti')).flatMap((p) => [p.data.osoba, ...(p.data.dalsi ?? [])]));
  const osoby = data.lide.filter((o) => o.medailonek);
  const druzi = druziKdoZilDriv(osoby, data.lide, data.vztahy, (x) => zname.has(x));
  return (id) => druzi.get(id) ?? null;
}

// ─── Malá aktivita na stránce osoby (herna-v1, K4) ───────────────────────────

/** Citáty, které atlas už použil samostatně: hlasy velkých otázek (2) a <Citat id> v textech (1). */
const otazkyRaw = import.meta.glob('../content/otazky/*.{md,mdx}', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const textyRaw = import.meta.glob('../content/**/*.mdx', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
function vahyCitatu(): Map<string, number> {
  const vaha = new Map<string, number>();
  for (const t of Object.values(textyRaw)) for (const m of t.matchAll(/<Citat id="([a-z0-9-]+)"/g)) vaha.set(m[1], 1);
  for (const t of Object.values(otazkyRaw)) for (const m of t.matchAll(/citat: ?"?([a-z0-9-]+)/g)) vaha.set(m[1], 2);
  return vaha;
}

let kontext: Promise<KontextAktivit & { profily: Set<string>; pevne: Set<string> }> | undefined;
/** Kontext výběru aktivit nad daty atlasu: stránky osob, Kdo žil dřív? na medailoncích, váhy citátů. */
export function kontextAktivit(): Promise<KontextAktivit & { profily: Set<string>; pevne: Set<string> }> {
  kontext ??= (async () => {
    const osobnosti = await getCollection('osobnosti');
    const profily = new Set(osobnosti.flatMap((p) => [p.data.osoba, ...(p.data.dalsi ?? [])]));
    // Profil s <HraOsoby> v MDX (herna-v1, T) dostane hru z dat jako medailonek; ostatní mají svou aktivitu v MDX.
    const sHrou = new Set(osobnosti.filter((p) => /<HraOsoby\b/.test(p.body ?? '')).flatMap((p) => [p.data.osoba, ...(p.data.dalsi ?? [])]));
    const pevne = new Set([...profily].filter((id) => !sHrou.has(id)));
    const bez = new Map(osobnosti.flatMap((p) => {
      const m = (p.body ?? '').match(/<HraOsoby\b[^>]*\bbez="([^"]+)"/);
      return m ? [[p.data.osoba, new Set(m[1].split(/[\s,]+/) as DruhAktivity[])] as const] : [];
    }));
    // Citáty v textu profilu: na kartičku hry na téže stránce nejdou.
    const citatyProfilu = new Map(osobnosti.flatMap((p) => {
      const ids = new Set([...(p.body ?? '').matchAll(/<Citat id="([a-z0-9-]+)"/g)].map((m) => m[1]));
      if (p.data.citat) ids.add(p.data.citat);
      return [p.data.osoba, ...(p.data.dalsi ?? [])].map((o) => [o, ids] as const);
    }));
    const adresa = await adresaStranekOsob();
    const kdoZil = await kdoZilNaMedailonku();
    const vaha = vahyCitatu();
    return {
      lide: data.lide,
      vztahy: data.vztahy,
      citaty: data.zdroje.citaty,
      mista: new Map(data.mista.map((m) => [m.id, m])),
      maStranku: (id: string) => !!adresa(id),
      kdoZil,
      znama: (id: string) => profily.has(id),
      vahaCitatu: (id: string) => vaha.get(id) ?? 0,
      naStrance: (osoba: string, citat: string) => !!citatyProfilu.get(osoba)?.has(citat),
      bez: (osoba: string) => bez.get(osoba),
      profily,
      pevne,
    };
  })();
  return kontext;
}

let vyber: Promise<Map<string, Aktivita | null>> | undefined;
/** Vybraná malá aktivita každé stránky osoby (aktivityStranekOsob); u profilu s aktivitou v MDX null. */
export function aktivityOsob(): Promise<Map<string, Aktivita | null>> {
  vyber ??= kontextAktivit().then((k) => aktivityStranekOsob(k, k.pevne));
  return vyber;
}

/** Hra medailonku sestavená z dat (obsahAktivity), nebo null. Kdo má pole `kresba`, hraje na stránce místo ní svou kresbu. */
export async function hraMedailonku(id: string): Promise<ObsahAktivity | null> {
  const a = (await aktivityOsob()).get(id);
  const o = data.lide.find((x) => x.id === id)!;
  if (!a || o.kresba) return null;
  return obsahAktivity(o, a, await kontextAktivit());
}
