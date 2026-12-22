// Cesta knihy (celek 14, K1): část pro sestavení. Výřez mapy podle zastávek (ne podle období), body zastávek
// v pixelech výřezu a texty z dat. Obrys pobřeží jde do sdíleného souboru /podklad/<klíč>.svg
// (src/pages/podklad/[klic].svg.ts), ať ho stránka nenese dvakrát (v SVG i ve vlastnostech ostrovu).
import { getCollection } from 'astro:content';
import { mistaPodleId, osoby } from './data';
import { podklad, vyrezPodleMist, type Vyrez } from './mapa';
import { klicVyrezu } from './podklad-sdileny';
import { rokZastavky, slovVety, type ZastavkaOstrova } from './cesta-knihy';
import { nezlomitelne } from './sazba.js';
import type { TBlokCestaKnihy } from './bloky-schema';

/** Rozměr výřezu: široký pruh od Córdoby po Bucharu; na telefonu se zmenší celý. */
export const SIRKA_CESTY = 1000;
export const VYSKA_CESTY = 520;
/** Kniha stojí nad bodem zastávky: nad nejsevernější nechá výřez o tolik stupňů víc, ať ji na telefonu neuřízne okraj. */
const MISTO_NAD_KNIHOU = 2;

/** Chyby obsahu proti datům: místa, osoby a délka vět. */
export function chybyCestyKnihy(id: string, b: TBlokCestaKnihy): string[] {
  const chyby: string[] = [];
  b.zastavky.forEach((z, i) => {
    const kde = `Blok „${id}“, zastávka ${i + 1}`;
    if (!mistaPodleId.has(z.misto)) chyby.push(`${kde}: místo „${z.misto}“ není v mista.yaml.`);
    if (z.osoba && !osoby.has(z.osoba)) chyby.push(`${kde}: osoba „${z.osoba}“ není v lide.yaml.`);
    if (slovVety(z.veta) > 25) chyby.push(`${kde}: věta má ${slovVety(z.veta)} slov, nejvýš 25.`);
  });
  return chyby;
}

export function vyrezCestyKnihy(b: Pick<TBlokCestaKnihy, 'zastavky'>): Vyrez {
  const body = [...new Set(b.zastavky.map((z) => z.misto))].map((m) => mistaPodleId.get(m)!.souradnice as [number, number]);
  const [delka, sirka] = body.reduce((a, b) => (b[1] > a[1] ? b : a));
  const nad: [number, number] = [delka, sirka + MISTO_NAD_KNIHOU];
  return vyrezPodleMist([...body, nad], SIRKA_CESTY, VYSKA_CESTY);
}

/** Výřezy všech bloků Cesta knihy pro sdílené soubory obrysu. */
export async function vyrezyCestKnihy(): Promise<Map<string, Vyrez>> {
  const bloky = (await getCollection('bloky')).map((b) => b.data).filter((b): b is TBlokCestaKnihy => b.druh === 'cesta-knihy');
  return new Map(bloky.map((b) => {
    const v = vyrezCestyKnihy(b);
    return [klicVyrezu(v), v];
  }));
}

/** Co dostane ostrov: výřez, odkaz na obrys, měřítko a zastávky v pixelech. */
export function mapaCestyKnihy(b: TBlokCestaKnihy) {
  const v = vyrezCestyKnihy(b);
  const p = podklad(v);
  const zastavky: ZastavkaOstrova[] = b.zastavky.map((z) => {
    const m = mistaPodleId.get(z.misto)!;
    const o = z.osoba ? osoby.get(z.osoba) : undefined;
    return {
      nazev: m.nazev,
      kde: m.kde ?? m.nazev,
      xy: p.bod(m.souradnice as [number, number]),
      rok: rokZastavky(z.rok, z.priblizne),
      kdo: o ? o.jmeno : z.kdo ? nezlomitelne(z.kdo) : undefined,
      veta: nezlomitelne(z.veta),
      odbocka: !!z.odbocka,
    };
  });
  return { sirka: v.sirka, vyska: v.vyska, pevnina: `/podklad/${klicVyrezu(v)}.svg#p`, meritko: p.meritko, zastavky };
}
