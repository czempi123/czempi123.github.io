// Řeky a jezera na mini mapách (22. 12. 2026): ve vnitrozemí není na obrysu pobřeží co ukázat a mapa Jana Husa byla
// prázdné plátno. Data src/data/podklad/reky.json jsou výběr z Natural Earth s českými jmény (scripts/podklad-reky.py).
// Kreslí se do sdíleného souboru /podklad/<klíč>.svg vedle obrysu pobřeží; jména řek umístí src/lib/orientace.ts.
// Jen při sestavení (geometrie se do prohlížeče posílá hotová).
import { geoPath } from 'd3-geo';
import vodstvo from '../data/podklad/reky.json';
import { projekce, zjednodusena, type Vyrez } from './mapa';

type Bod = [number, number];

export interface Vodstvo {
  /** cesty SVG podle stupně důležitosti: veletoky, velké řeky, menší řeky (prázdné, když na výřezu nejsou) */
  reky: [string, string, string];
  jezera: string;
}

/** Nejvyšší stupeň řek, který výřez unese: čím podrobnější mapa, tím menší řeky. */
export const stupenRek = (v: Pick<Vyrez, 'meritko'>): 1 | 2 | 3 => (v.meritko >= 3000 ? 3 : v.meritko >= 1400 ? 2 : 1);

const cary = (stupen: number) => ({
  type: 'MultiLineString' as const,
  coordinates: vodstvo.reky.filter((r) => r.stupen === stupen).flatMap((r) => r.cary) as Bod[][],
});

const hotove = new Map<string, Vodstvo>();
/**
 * Cesty řek a jezer pro výřez; stejný výřez (výchozí egejský) se počítá jednou. Velká mapa (/mapa/) dostane všechny
 * stupně, i s rezervou kolem výřezu a jemněji (`velka`): přibližuje se a menší řeky ukáže až zblízka (Mapa.svelte).
 */
export function vodstvoVyrezu(v: Vyrez, velka?: { rezerva: [number, number] }): Vodstvo {
  const klic = JSON.stringify([v, velka]);
  const drive = hotove.get(klic);
  if (drive) return drive;
  const cesta = geoPath(zjednodusena(projekce(v, velka?.rezerva ?? 20), velka ? 0.4 : 0.9) as any).digits(1);
  const nej = velka ? 3 : stupenRek(v);
  const p = projekce(v, 1e6);
  const [rx, ry] = velka?.rezerva ?? [0, 0];
  // Jezera jako mnohoúhelníky přímo v pixelech: na pořadí bodů pak nezáleží a drobná se vynechají.
  const jezera = vodstvo.jezera.flatMap((j) => {
    const xy = (j.obrys as Bod[]).map((b) => p(b) as Bod);
    const x = xy.map((b) => b[0]);
    const y = xy.map((b) => b[1]);
    const mimo = Math.max(...x) < -rx || Math.min(...x) > v.sirka + rx || Math.max(...y) < -ry || Math.min(...y) > v.vyska + ry;
    if (mimo || Math.max(...x) - Math.min(...x) + Math.max(...y) - Math.min(...y) < (velka ? 1.5 : 8)) return [];
    return [`M${xy.map((b) => `${b[0].toFixed(1)} ${b[1].toFixed(1)}`).join('L')}Z`];
  });
  const out: Vodstvo = {
    reky: [1, 2, 3].map((s) => (s <= nej ? cesta(cary(s)) ?? '' : '')) as Vodstvo['reky'],
    jezera: jezera.join(''),
  };
  hotove.set(klic, out);
  return out;
}

export interface TokReky {
  nazev: string;
  stupen: number;
  /** souvislé úseky uvnitř výřezu v jednotkách výřezu */
  useky: Bod[][];
}

/** Pojmenované řeky ve výřezu jako lomené čáry (pro umístění jmen podél toku). */
export function tokyRek(v: Vyrez): TokReky[] {
  const p = projekce(v, 1e6);
  const uvnitr = ([x, y]: Bod) => x > 16 && x < v.sirka - 16 && y > 16 && y < v.vyska - 16;
  return vodstvo.reky.filter((r) => r.stupen <= stupenRek(v)).flatMap((r) => {
    const useky: Bod[][] = [];
    for (const c of r.cary as Bod[][]) {
      let usek: Bod[] = [];
      for (const b of c) {
        const xy = p(b) as Bod;
        if (uvnitr(xy)) usek.push(xy);
        else { if (usek.length > 1) useky.push(usek); usek = []; }
      }
      if (usek.length > 1) useky.push(usek);
    }
    return useky.length ? [{ nazev: r.nazev, stupen: r.stupen, useky }] : [];
  });
}
