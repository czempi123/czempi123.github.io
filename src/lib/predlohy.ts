// Předlohy k prvku Popiš, neukazuj (vzorové hodiny): jednoduchá čára v barvě textu, stejná na plátně i na papíře.
// Kresba nesmí nést nápis: ten, kdo popisuje, by ho přečetl a bylo by po hádání.
export const PREDLOHY = ['stul'] as const;
export type IdPredlohy = (typeof PREDLOHY)[number];

interface Predloha { viewBox: string; popis: string; kresba: string }

const cara = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const KRESBY: Record<IdPredlohy, Predloha> = {
  stul: {
    viewBox: '0 0 320 220',
    popis: 'Kulatý stůl na třech nohách. Jedna je kratší a podložená dvěma knihami, pod deskou je zásuvka s kulatou úchytkou.',
    kresba: `<g ${cara}>
<ellipse cx="160" cy="58" rx="124" ry="26"/>
<path d="M36 58v12c0 14 55 26 124 26s124-12 124-26V58"/>
<path d="M66 88 48 204h14l22-111"/>
<path d="M150 96v98h16V96"/>
<path d="M236 92l16 80h13l-13-84"/>
<path d="M232 172h52v14h-52zM226 186h60v18h-60z"/>
<path d="M88 94v28h48V96"/>
<circle cx="112" cy="110" r="3.5"/>
<path d="M190 50c10-6 22-6 30 0M196 57c8-4 14-4 20 0"/>
</g>`,
  },
};
export const predloha = (id: IdPredlohy): Predloha => KRESBY[id];
