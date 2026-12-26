// Katalog zastavení z obsahu a dat atlasu (katalogZastaveni v src/lib/hodiny.ts). Skládá se jednou za sestavení:
// posílá ho endpoint /hodina/katalog.json a stránky vzorových hodin z něj berou názvy a adresy zastavení.
import { adresaPojmu, nazevPojmu, oddilyPojmu } from './pojmy';
import { getCollection } from 'astro:content';
import { osoby } from './data';
import { katalogZastaveni, type Zastaveni } from './hodiny';
import { kdoZilNaMedailonku, medailonky, hraMedailonku } from './stranky-osob';
import { KOMPONENTA_AKTIVITY, otazkaVKatalogu } from './herna/aktivity';
import { ID_KRESBY_MEDAILONKU } from './kresby';
import { jeHra, KOMPONENTA_HRY } from './herna/komponenty';
import { strankyAtlasu } from './stranky-typu';
import { castiStrankyObdobi } from './obdobi-stranka';
import { ODDIL_HLASY_POKUSU, ODDIL_UVOD } from './stranky';
import { chybyHodin, strankaKatalogu, zastaveniHodiny } from './vzorove-hodiny';
import type { StrankaKatalogu } from './hodiny';

let slozeny: Promise<Zastaveni[]> | undefined;
/** Katalog celého atlasu; ve vývoji se skládá pokaždé znovu, ať se projeví změna obsahu. */
export const katalogAtlasu = (): Promise<Zastaveni[]> => (import.meta.env.DEV ? sestav() : (slozeny ??= sestav()));

async function sestav(): Promise<Zastaveni[]> {
  const [cesty, kroky, osobnosti, otazky, bloky, tydny, doHodiny, vzory] = await Promise.all([
    getCollection('cesty'),
    getCollection('kroky'),
    getCollection('osobnosti'),
    getCollection('otazky'),
    getCollection('bloky'),
    getCollection('tydny'),
    getCollection('doHodiny'),
    getCollection('hodiny'),
  ]);
  // Návrat otázku nemá (nabízí ho jen deník, v katalogu není).
  const otazkyBloku = bloky.map((b) => ({
    id: b.id,
    data: { otazka: 'otazka' in b.data ? b.data.otazka : undefined, nadtitulek: 'nadtitulek' in b.data ? b.data.nadtitulek : undefined, druh: b.data.druh },
  }));
  // Medailonky: stránka z dat a malá hra z dat (herna-v1, K4) se stejným id a otázkou jako na stránce
  // (HraOsoby.astro); Kdo žil dřív? jako dřív s druhým člověkem podle pevného pravidla.
  const kdoZil = await kdoZilNaMedailonku();
  const medailonkyKatalogu = await Promise.all(medailonky.map(async (osoba) => {
    const kresba = osoby.get(osoba)!.kresba;
    if (kresba) return { osoba, kdoZil: null, kresba: { id: ID_KRESBY_MEDAILONKU[kresba], jmeno: kresba } };
    const hra = await hraMedailonku(osoba);
    if (!hra || hra.druh === 'kdo-zil') return { osoba, kdoZil: hra ? hra.b : kdoZil(osoba) };
    return { osoba, kdoZil: null, hra: { id: hra.id, typ: KOMPONENTA_AKTIVITY[hra.druh], otazka: otazkaVKatalogu(osoby.get(osoba)!, hra.druh, hra.blok.otazka) } };
  }));
  // Profily s hrou z dat (<HraOsoby> v MDX, herna-v1, T): id, typ a otázka jako na stránce.
  const hryProfilu = new Map<string, { id: string; typ: string; otazka: string }>();
  for (const p of osobnosti.filter((x) => /<HraOsoby\b/.test(x.body ?? ''))) {
    const hra = await hraMedailonku(p.data.osoba);
    if (hra && hra.druh !== 'kdo-zil') hryProfilu.set(p.data.osoba, { id: hra.id, typ: KOMPONENTA_AKTIVITY[hra.druh], otazka: otazkaVKatalogu(osoby.get(p.data.osoba)!, hra.druh, hra.blok.otazka) });
  }
  // Stránky období, směrů, pokusů, úvodů a tradic (K1 větve antika-doplnky): oddíly šablony a text MDX.
  const s = await strankyAtlasu();
  const [obdobi, smery, pokusy, uvody, nabozenstvi, pojmy] = await Promise.all([
    getCollection('obdobi'),
    getCollection('smery'),
    getCollection('pokusy'),
    getCollection('uvody'),
    getCollection('nabozenstvi'),
    getCollection('pojmy'),
  ]);
  const druhBloku = new Map(bloky.map((b) => [b.id, b.data.druh]));
  const hraStranky = (id: string) => {
    const druh = druhBloku.get(id);
    if (!jeHra(druh)) throw new Error(`Katalog hodin: hra „${id}“ ve frontmatteru není hra herny v src/content/bloky.`);
    return { jmeno: KOMPONENTA_HRY[druh], id };
  };
  const stranky: StrankaKatalogu[] = [
    ...(await Promise.all(obdobi.map(async (z) => {
      const c = await castiStrankyObdobi(z);
      return { id: `obdobi-${z.id}`, typ: 'obdobi' as const, nazev: c.o.nazev, stranka: `/obdobi/${z.id}/`, obdobi: c.o.id, body: z.body,
        predTextem: [ODDIL_UVOD],
        // Hra z frontmatteru stojí na konci oddílu Lidé a směry (src/pages/obdobi/[obdobi].astro).
        zaTextem: c.oddily.map((o) => ({ kotva: o.kotva, nazev: o.nazev, ...(o.klic === 'lide' && z.data.hra ? { hra: hraStranky(z.data.hra) } : {}) })) };
    }))),
    ...smery.filter((z) => s.smery.has(z.id)).map((z) => ({ id: `smer-${z.id}`, typ: 'smer' as const, nazev: z.data.nazev, stranka: `/smer/${z.id}/`, obdobi: z.data.obdobi[0], body: z.body })),
    ...pokusy.map((z) => ({ id: `pokus-${z.id}`, typ: 'pokus' as const, nazev: z.data.nazev, stranka: `/pokus/${z.id}/`, obdobi: z.data.obdobi, body: z.body,
      zaTextem: z.data.hlasy.length ? [{ ...ODDIL_HLASY_POKUSU, ...(z.data.hra ? { hra: hraStranky(z.data.hra) } : {}) }] : [] })),
    // Úvody: Co je filozofie? má vlastní adresu, Co je náboženství? stojí na /nabozenstvi/.
    ...uvody.map((z) => ({ id: z.id, typ: 'uvod' as const, nazev: z.data.nazev, stranka: z.id === 'co-je-nabozenstvi' ? '/nabozenstvi/' : `/${z.id}/`, obdobi: null, body: z.body })),
    ...nabozenstvi.map((z) => ({ id: `nabozenstvi-${z.id}`, typ: 'nabozenstvi' as const, nazev: z.data.nazev, stranka: `/nabozenstvi/${z.id}/`, obdobi: null, body: z.body })),
    // Pojmy (design-v2, krok P): celá stránka a její oddíly; text není v MDX, oddíly skládá šablona.
    ...pojmy.map((z) => ({ id: `pojem-${z.id}`, typ: 'pojem' as const, nazev: nazevPojmu(z.data.pojem), stranka: adresaPojmu(z.id), obdobi: z.data.obdobi[0],
      zaTextem: oddilyPojmu(z.data) })),
    // Vzorové hodiny: stránka prvků pro třídu (větev vzorove-hodiny); zastavením jsou i jednotlivé prvky.
    ...vzory.sort((a, b) => a.data.cislo - b.data.cislo).map(strankaKatalogu),
  ];
  const zastaveni = katalogZastaveni({ cesty, kroky, osobnosti, otazky, bloky: otazkyBloku, tydny, medailonky: medailonkyKatalogu, hryProfilu, stranky, doHodiny, osoby });
  // Vzorová hodina smí odkazovat jen na zastavení, které v atlasu je.
  const znama = new Set(zastaveni.map((z) => z.id));
  const chyby = [...chybyHodin(vzory), ...vzory.flatMap((v) => [...zastaveniHodiny(v.data).map((s) => s.id), ...v.data.doma.zastaveni]
    .filter((id) => !znama.has(id)).map((id) => `src/content/hodiny/${v.id}.yaml: zastavení „${id}“ v atlasu není.`))];
  if (chyby.length) throw new Error(`Vzorové hodiny: ${chyby.join(' ')}`);
  return zastaveni;
}
