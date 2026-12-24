// Zastav šíp (profil Zénóna z Eleje): let, zastavení a texty kresby. Bez DOM, testy v tests/data/sip.test.ts.
// Podklad: docs/podklady/antika-dluh.md › a), tvrzení 3 a 4 (Aristotelés, Fyzika VI, 9, 239b5–9 a 30–33): letící šíp je
// v každém okamžiku na jednom místě, které přesně vyplňuje; Aristotelés odpovídá, že se čas z okamžiků neskládá.
// Student šíp vystřelí, zastaví ho třikrát a pokaždé odpoví, jestli se v tom okamžiku hýbe. Potom porovná okamžiky.

/** letí: šíp je ve vzduchu; stoji: zastavený, čeká odpověď; terc: nikdo ho nezastavil; hotovo: okamžiky vedle sebe */
export type FazeSipu = 'luk' | 'leti' | 'stoji' | 'odpoved' | 'terc' | 'hotovo';
export interface StavSipu {
  faze: FazeSipu;
  /** poloha hrotu 0 (luk) až 1 (terč) */
  kde: number;
  /** kde ho student zastavil, v pořadí */
  okamziky: number[];
  /** odpověď na poslední okamžik */
  hybe: boolean | null;
}
export const OKAMZIKU = 3;
/** Délka letu v ms: tak pomalu, aby se dal chytit i klávesnicí. */
export const LET = 2600;
/** Kde šíp zastaví, když se kresba nehýbe (omezený pohyb). */
export const MISTA = [0.34, 0.72, 0.52] as const;

export const novySip = (): StavSipu => ({ faze: 'luk', kde: 0, okamziky: [], hybe: null });
export const muzeVystrelit = (s: StavSipu) => s.faze === 'luk' || s.faze === 'terc' || (s.faze === 'odpoved' && s.okamziky.length < OKAMZIKU);
export const vystrel = (s: StavSipu): StavSipu => (muzeVystrelit(s) ? { ...s, faze: 'leti', kde: 0, hybe: null } : s);

/** Zastavení ve chvíli `kde`; u luku a v terči ještě (už) neletí, proto kousek od kraje. */
export function zastav(s: StavSipu, kde: number): StavSipu {
  if (s.faze !== 'leti') return s;
  const k = Math.min(0.94, Math.max(0.06, kde));
  return { ...s, faze: 'stoji', kde: k, okamziky: [...s.okamziky, k] };
}
export const doletel = (s: StavSipu): StavSipu => (s.faze === 'leti' ? { ...s, faze: 'terc', kde: 1 } : s);
export const odpovez = (s: StavSipu, hybe: boolean): StavSipu => (s.faze === 'stoji' ? { ...s, faze: 'odpoved', hybe } : s);
export const porovnej = (s: StavSipu): StavSipu => (s.faze === 'odpoved' && s.okamziky.length >= OKAMZIKU ? { ...s, faze: 'hotovo' } : s);

const PORADI = ['první', 'druhý', 'třetí'];

export function popisSipu(s: StavSipu): string {
  const n = s.okamziky.length;
  switch (s.faze) {
    case 'luk': return 'Zastav šíp uprostřed letu. Najdeš okamžik, ve kterém se hýbe?';
    case 'leti': return 'Šíp letí.';
    case 'terc': return 'Šíp je v terči, takže se cestou hýbat musel. Vystřel znovu a chyť ho při tom.';
    case 'stoji': return `Tohle je ${PORADI[n - 1]} okamžik. Šíp je na jednom místě, které je přesně tak dlouhé jako on.`;
    case 'odpoved':
      if (n >= OKAMZIKU) {
        return `${s.hybe ? 'V jediném okamžiku se nemá kam posunout.' : 'Ani tady ne.'} Zénón by řekl: tak je to v každém okamžiku, a z okamžiků se let skládá. Šíp tedy celou dobu stojí.`;
      }
      return s.hybe
        ? 'Kam se posunul? Kdyby byl jen o kousek dál, byl by to už jiný okamžik. Chyť ho při pohybu ještě jednou.'
        : 'V tomhle okamžiku stojí. Zkus jiný, třeba ho při pohybu přistihneš.';
    case 'hotovo': return 'V žádném okamžiku se nepohnul, a přece je pokaždé jinde. Podle Aristotela se Zénón spletl v tom, že se čas skládá z okamžiků. Kolik okamžiků musíš vidět, aby bylo jasné, že šíp letí?';
  }
}

// ─── Kresba ───────────────────────────────────────────────────────────────────

/** Plátno: nahoře let, pod ním tři proužky se zastavenými okamžiky na stejné ose. */
export const PLATNO_SIPU = { sirka: 400, vyska: 262, let: 66, prouzek: 136, krok: 40 } as const;
export const DELKA_SIPU = 74;
/** o kolik jednotek je střed letu výš než luk */
const OBLOUK = 8;
/** x hrotu: od nataženého luku po terč */
export const hrot = (kde: number) => 112 + kde * (362 - 112);
/** Dráha je mírný oblouk; v proužcích je šíp vodorovně, tam jde jen o místo. */
export const vyskaLetu = (kde: number) => PLATNO_SIPU.let - 4 * OBLOUK * kde * (1 - kde);
export const sklon = (kde: number) => (-Math.atan2(4 * OBLOUK * (1 - 2 * kde), 250) * 180) / Math.PI;
