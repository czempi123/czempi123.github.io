// Logika bloku Porota (celek 15, K1): hlasy studenta před svědectvími a po každém, stopa změn, zápis do deníku
// a věty zpětné vazby. Změna hlasu je stopa, ne chyba: nic se nepočítá jako správně nebo špatně.
import type { TBlokPorota } from './bloky-schema';
import { uryvekArgumentu } from './bloky';

type Porota = Pick<TBlokPorota, 'moznosti' | 'svedectvi'>;

/** hlasy[0] je hlas před prvním svědectvím, hlasy[k] po svědectví k; hodnota je index možnosti (0, nebo 1) */
export type Hlasy = number[];

export interface StavPoroty {
  hlasy: Hlasy;
  /** rozpracovaná volba v aktuálním hlasování (ještě neodevzdaná) */
  vyber: number | null;
}

export const STRANY_POROTY = { zaloba: 'Žaloba', obhajoba: 'Obhajoba' } as const;

/** Kolik svědectví student už slyšel: po prvním hlasu první, po posledním všechna. */
export const odkrytoSvedectvi = (hlasy: Hlasy, pocet: number): number => Math.min(hlasy.length, pocet);

/** Hlasování skončilo: hlas před svědectvími a po každém z nich. */
export const hotovaPorota = (hlasy: Hlasy, pocet: number): boolean => hlasy.length >= pocet + 1;

/** Uložený stav, jen když sedí na blok (počet svědectví se v YAML mohl změnit). */
export function platnyStavPoroty(s: unknown, pocet: number): StavPoroty | null {
  if (!s || typeof s !== 'object') return null;
  const { hlasy, vyber } = s as Partial<StavPoroty>;
  if (!Array.isArray(hlasy) || hlasy.length > pocet + 1 || !hlasy.every((h) => h === 0 || h === 1)) return null;
  if (vyber !== null && vyber !== undefined && vyber !== 0 && vyber !== 1) return null;
  if (!hlasy.length && (vyber === null || vyber === undefined)) return null;
  return { hlasy: [...hlasy], vyber: vyber ?? null };
}

/** Výchozí volba dalšího hlasování: předchozí hlas (ponechat ho je jedno klepnutí), na začátku nic. */
export const vychoziVyber = (hlasy: Hlasy): number | null => (hlasy.length ? hlasy[hlasy.length - 1] : null);

/** Po kterých svědectvích (1…n) se hlas změnil. */
export function zmenyHlasu(hlasy: Hlasy): number[] {
  const z: number[] = [];
  for (let k = 1; k < hlasy.length; k++) if (hlasy[k] !== hlasy[k - 1]) z.push(k);
  return z;
}

const KRAT = ['', 'jednou', 'dvakrát', 'třikrát', 'čtyřikrát', 'pětkrát', 'šestkrát', 'sedmkrát', 'osmkrát', 'devětkrát', 'desetkrát'];
/** „jednou“, „dvakrát“… (počet změn hlasu) */
export const kolikrat = (n: number): string => KRAT[n] ?? `${n}krát`;

/** Výčet čísel „2“, „2 a 5“, „2, 4 a 5“. */
function vycet(cisla: number[]): string {
  if (cisla.length < 2) return cisla.join('');
  return `${cisla.slice(0, -1).join(', ')} a ${cisla[cisla.length - 1]}`;
}

const moznost = (b: Porota, i: number) => `„${b.moznosti[i].text}“`;

/** Zápis do deníku: první a poslední hlas, kolikrát se změnil. */
export function zapisPoroty(b: Porota, hlasy: Hlasy): string {
  const prvni = `Než jsem cokoli slyšel: ${b.moznosti[hlasy[0]].text}.`;
  const posledni = `Po všech svědectvích: ${b.moznosti[hlasy[hlasy.length - 1]].text}.`;
  const z = zmenyHlasu(hlasy);
  const zmeny = z.length
    ? ` Hlas jsem změnil ${kolikrat(z.length)} (po svědectví ${vycet(z)}).`
    : ' Hlas jsem nezměnil.';
  return `${prvni} ${posledni}${zmeny}`;
}

/** Oznámení pro čtečku po odevzdání hlasu. */
export function oznameniHlasu(b: Porota, hlasy: Hlasy): string {
  const k = hlasy.length - 1;
  if (k < 0) return '';
  const kdy = k === 0 ? 'Před svědectvími hlasuješ' : `Po svědectví ${k} hlasuješ`;
  const zmena = k > 0 && hlasy[k] !== hlasy[k - 1] ? ' Hlas se změnil.' : k > 0 ? ' Hlas zůstal.' : '';
  return `${kdy}: ${b.moznosti[hlasy[k]].text}.${zmena}`;
}

/** Celá stopa slovy (popis kresby stopy pro čtečku). */
export function stopaSlovy(b: Porota, hlasy: Hlasy): string {
  return hlasy
    .map((h, k) => `${k === 0 ? 'Před svědectvími' : `Po svědectví ${k}`}: ${b.moznosti[h].text}${k > 0 && h !== hlasy[k - 1] ? ' (změna)' : ''}.`)
    .join(' ');
}

/** Titulek zpětné vazby: odkud kam student došel. */
export function titulekPoroty(b: Porota, hlasy: Hlasy): string {
  const a = hlasy[0];
  const z = hlasy[hlasy.length - 1];
  if (!zmenyHlasu(hlasy).length) return `Tvoje stopa: celou dobu ${moznost(b, a)}.`;
  if (a === z) return `Tvoje stopa: začal jsi u ${moznost(b, a)}, cestou ses přiklonil k ${moznost(b, 1 - a)} a vrátil ses.`;
  return `Tvoje stopa: začal jsi u ${moznost(b, a)} a skončil u ${moznost(b, z)}.`;
}

export interface ZmenaPoroty {
  /** číslo svědectví 1…n */
  k: number;
  strana: string;
  kdo: string;
  uryvek: string;
  /** k čemu se hlas pohnul */
  na: string;
}

/** Svědectví, po kterých se hlas pohnul: kdo a co řekl (úryvek), aby student viděl důvod, ne známku. */
export function zmenyPoroty(b: Porota, hlasy: Hlasy): ZmenaPoroty[] {
  return zmenyHlasu(hlasy).map((k) => {
    const s = b.svedectvi[k - 1];
    return { k, strana: STRANY_POROTY[s.strana], kdo: s.kdo, uryvek: uryvekArgumentu(s.text), na: b.moznosti[hlasy[k]].text };
  });
}

/** Body stopy: sloupec 0 je hlas před svědectvími, sloupec k po svědectví k; x v procentech šířky plochy. */
export function bodyStopy(hlasy: Hlasy, pocet: number): { x: number; y: number }[] {
  const sloupcu = pocet + 1;
  return hlasy.map((h, k) => ({ x: ((k + 0.5) / sloupcu) * 100, y: h === 0 ? 25 : 75 }));
}
