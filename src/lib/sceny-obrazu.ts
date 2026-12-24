// Scény, které umí nakreslit ScenaObrazu.svelte (blok Příběh v obrazech). Schéma bloku jiné jméno nepustí.
export const SCENY_OBRAZU = ['lod-s-purpurem', 'breh', 'knihkupec', 'krates-jde-kolem', 'sloupovi'] as const;
export type SceneObrazu = (typeof SCENY_OBRAZU)[number];
export const PLATNO_SCENY = { sirka: 400, vyska: 230 } as const;
