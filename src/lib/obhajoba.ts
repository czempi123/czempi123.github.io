// Obhaj opak (antika-dluh, K2): student řekne svoji stranu, dostane opačnou a z pěti důvodů vybere dva nejsilnější.
// Bez DOM, testy v tests/data/obhajoba.test.ts. Nic se nehodnotí: každý důvod něco umí a někde má slabinu.
import type { TBlokObhajoba } from './bloky-schema';

type Obhajoba = Pick<TBlokObhajoba, 'strany' | 'moznostiPohybu'>;
/** Kolik důvodů si student bere do obhajoby. */
export const DUVODU = 2;
export type Pohyb = 'stejne' | 'trochu' | 'jinak';
export const POHYBY: { id: Pohyb; text: string; zapis: string }[] = [
  { id: 'stejne', text: 'Stojí, kde stál', zapis: 'Po obhajobě se můj názor nepohnul.' },
  { id: 'trochu', text: 'Trochu se pohnul', zapis: 'Po obhajobě se můj názor trochu pohnul.' },
  { id: 'jinak', text: 'Přešel na druhou stranu', zapis: 'Po obhajobě můj názor přešel na druhou stranu.' },
];

export const opak = (strana: number): number => 1 - strana;

/** Přidá důvod, nebo ho vrátí. Třetí se nepřidá: nejdřív je potřeba jeden pustit. */
export function prepniDuvod(vybrane: readonly number[], i: number): number[] {
  if (vybrane.includes(i)) return vybrane.filter((x) => x !== i);
  return vybrane.length < DUVODU ? [...vybrane, i] : [...vybrane];
}
export const stavVyberu = (n: number): string => (n < DUVODU ? `Vybráno ${n} ze ${DUVODU}.` : `Vybráno ${n} ze ${DUVODU}. Chceš jiný? Nejdřív jeden pusť.`);

export interface StavObhajoby { strana: number | null; prijato: boolean; duvody: number[]; hotovo: boolean; pohyb: Pohyb | null }
export const NOVA_OBHAJOBA: StavObhajoby = { strana: null, prijato: false, duvody: [], hotovo: false, pohyb: null };

export function platnyStavObhajoby(s: unknown, b: Obhajoba): StavObhajoby | null {
  if (!s || typeof s !== 'object') return null;
  const { strana, prijato, duvody, hotovo, pohyb } = s as Partial<StavObhajoby>;
  if (strana !== 0 && strana !== 1) return null;
  const pocet = b.strany[opak(strana)].duvody.length;
  if (!Array.isArray(duvody) || duvody.length > DUVODU || new Set(duvody).size !== duvody.length) return null;
  if (!duvody.every((i) => Number.isInteger(i) && i >= 0 && i < pocet)) return null;
  const konec = prijato === true && hotovo === true && duvody.length === DUVODU;
  return { strana, prijato: prijato === true, duvody: [...duvody], hotovo: konec, pohyb: konec && POHYBY.some((p) => p.id === pohyb) ? pohyb! : null };
}

/** Zápis do deníku: odkud student vyšel, čím hájil opak a jestli se jeho názor pohnul. */
export function zapisObhajoby(b: Obhajoba, s: StavObhajoby): string {
  if (s.strana === null) return '';
  const druha = b.strany[opak(s.strana)];
  const duvody = s.duvody.map((i) => `„${druha.duvody[i].text}“`).join(' a ');
  const zapis = `Můj názor: ${b.strany[s.strana].nazev}. Opak hájily důvody ${duvody}`;
  const pohyb = POHYBY.find((p) => p.id === s.pohyb);
  return pohyb ? `${zapis} ${pohyb.zapis}` : zapis;
}
