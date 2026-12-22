<script lang="ts">
  // Stín pyramidy: měření ke kapitole Stín na profilu Thaléta. Student táhne slunce po obloze (nebo ho vede posuvníkem),
  // vidí svůj stín a stín pyramidy a klepne na Změřit. Nejdřív hledá chvíli, kdy stín nelže (je dlouhý jako on sám),
  // potom místo, odkud provaz natáhnout. Nakonec slunce zase uvolní a vidí, že poměr obou stínů se nemění.
  // Barvy: slunce v barvě období, student, jeho stín a provaz jeho perem, zbytek papír. Nic se nehýbe samo.
  // Scéna je dvakrát (široká a úzká) z jednoho snippetu; vidět je ta, která patří k šířce okna. Pro čtečku je schovaná,
  // totéž říkají posuvník, hodnoty pod ním a text pod kresbou. Rám Kresba.svelte, počty a texty src/lib/stin.ts.
  // Použití v MDX: <StinPyramidy id="stin-pyramidy" />
  import { tick } from 'svelte';
  import Kresba from './Kresba.svelte';
  import { NADTITULKY_KRESEB, NAZVY_KRESEB, natrzenyPruh } from '../../lib/kresby';
  import {
    ODKUD, PYRAMIDA, SCENY, SLUNCE, UVODNI, VYSKA, delkaStinu, kolikrat, poMereni, poVolbe, polohaSlunce, provaz,
    stejneDlouhy, stinStudenta, uhelZBodu, vMetrech, videtStin, vrchol, vyskaZPole, type Faze, type Odkud, type Scena,
  } from '../../lib/stin';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 1 }: Props = $props();

  const NAZEV = NAZVY_KRESEB.StinPyramidy;
  let pohled = $state('scena');
  let uhel = $state<number>(SLUNCE.vychozi);
  let vyska = $state<number>(VYSKA.vychozi);
  let pole = $state(String(VYSKA.vychozi));
  let faze = $state<Faze>('mer');
  let odkud = $state<Odkud | null>(null);
  let popis = $state(UVODNI);
  /** provaz položený podél stínu studenta po nepovedeném měření; zmizí, jakmile se slunce pohne */
  let zmereno = $state(false);
  let tahne = $state(false);
  let volby = $state<HTMLDivElement>();
  let posuvnik = $state<HTMLInputElement>();

  let zamceno = $derived(faze === 'kolik');
  let mujStin = $derived(stinStudenta(vyska, uhel));
  let jejiStin = $derived(Math.round(delkaStinu(PYRAMIDA.vyska, uhel)));

  function posun(novy: number) {
    if (zamceno || novy === uhel) return;
    uhel = novy;
    zmereno = false;
  }

  /** Bod ukazatele v jednotkách viewBoxu. */
  function tah(e: PointerEvent, s: Scena) {
    const r = (e.currentTarget as SVGElement).ownerSVGElement!.getBoundingClientRect();
    posun(uhelZBodu(s, ((e.clientX - r.left) / r.width) * s.sirka, ((e.clientY - r.top) / r.height) * s.vyska));
  }
  function chyt(e: PointerEvent) {
    if (zamceno) return;
    (e.currentTarget as SVGElement).setPointerCapture(e.pointerId);
    tahne = true;
  }

  function zadejVysku() {
    const v = vyskaZPole(pole);
    if (v !== null) { vyska = v; zmereno = false; }
  }

  async function zmer() {
    popis = poMereni(vyska, uhel);
    if (!stejneDlouhy(uhel)) {
      zmereno = true;
      return;
    }
    uhel = 45;
    zmereno = false;
    faze = 'kolik';
    await tick();
    volby?.querySelector('button')?.focus({ preventScroll: true });
  }

  async function natahni(o: Odkud) {
    odkud = o;
    popis = poVolbe(o, vyska);
    if (o !== 'stred') return;
    faze = 'hotovo';
    await tick();
    posuvnik?.focus({ preventScroll: true });
  }

  async function odZacatku() {
    faze = 'mer';
    odkud = null;
    zmereno = false;
    uhel = SLUNCE.vychozi;
    popis = UVODNI;
    await tick();
    posuvnik?.focus({ preventScroll: true });
  }

  /** Všechno, co scéna kreslí, v jejích jednotkách. */
  function rozvrh(s: Scena, u: number, cm: number) {
    const v = vrchol(s);
    const pul = (PYRAMIDA.zakladna / 2) * s.metr;
    const konec = s.osa + delkaStinu(PYRAMIDA.vyska, u) * s.metr;
    const h = s.clovek170 * (cm / 170);
    return { v, pul, konec, h, slunce: polohaSlunce(s, u), stin: delkaStinu(h, u), hloubka: s.metr * 9 };
  }
  const f = (n: number) => Math.round(n * 10) / 10;
  /** Začátek provazu podle volby. */
  const zacatek = (s: Scena, o: Odkud) => s.osa + (o === 'bliz' ? 1 : o === 'dal' ? -1 : 0) * (PYRAMIDA.zakladna / 2) * s.metr;
  const pisky = {
    siroka: [natrzenyPruh(0, 1000, 372, 540, { zub: 3, krok: 13, semeno: 4 }), natrzenyPruh(0, 1000, 452, 540, { zub: 2.6, krok: 12, semeno: 9 })],
    uzka: [natrzenyPruh(0, 360, 246, 400, { zub: 2, krok: 8, semeno: 4 }), natrzenyPruh(0, 360, 308, 400, { zub: 2, krok: 8, semeno: 9 })],
  };
</script>

{#snippet scena(klic: 'siroka' | 'uzka')}
  {@const s = SCENY[klic]}
  {@const r = rozvrh(s, uhel, vyska)}
  {@const maly = klic === 'uzka'}
  {@const hrana = s.osa + r.pul * 0.3}
  {@const pocatek = odkud ? zacatek(s, odkud) : 0}
  {@const lano = s.zem + r.hloubka + (maly ? 9 : 14)}
  <svg class="stin__scena stin__scena--{klic}" viewBox="0 0 {s.sirka} {s.vyska}" aria-hidden="true" class:stin__scena--mala={maly}>
    <defs>
      <filter id="{id}-{klic}-vystrih" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow class="vrzeny" dx="0" dy="1.5" stdDeviation="1.1" />
      </filter>
    </defs>
    <path class="draha" d="M{f(polohaSlunce(s, SLUNCE.min).x)},{f(polohaSlunce(s, SLUNCE.min).y)} A{s.sx},{s.sy} 0 0 1 {f(polohaSlunce(s, SLUNCE.max).x)},{f(polohaSlunce(s, SLUNCE.max).y)}" />

    <path class="pisek" filter="url(#{id}-{klic}-vystrih)" d={pisky[klic][0]} />

    <!-- Stín pyramidy leží na písku za ní i vedle ní; co je pod pyramidou, přikryje pyramida. -->
    <path class="stin" d="M{f(s.osa)},{f(s.zem - r.hloubka)} L{f(s.osa + r.pul)},{f(s.zem - r.hloubka * 0.2)} L{f(Math.max(r.konec, s.osa))},{f(s.zem)} L{f(s.osa + r.pul * 0.5)},{f(s.zem + r.hloubka)} Z" />

    <!-- Pyramida: osvětlená a odvrácená stěna, spáry vrstev kamene. -->
    <g filter="url(#{id}-{klic}-vystrih)">
      <path class="stena" d="M{r.v.x},{f(r.v.y)} L{f(s.osa - r.pul)},{s.zem} L{f(hrana)},{f(s.zem + r.hloubka)} Z" />
      <path class="stena stena--stin" d="M{r.v.x},{f(r.v.y)} L{f(hrana)},{f(s.zem + r.hloubka)} L{f(s.osa + r.pul)},{s.zem} Z" />
    </g>
    {#each [0.2, 0.34, 0.48, 0.62, 0.76, 0.89] as t (t)}
      {@const y = r.v.y + (s.zem - r.v.y) * t}
      <path class="spara" d="M{f(s.osa - r.pul * t)},{f(y)} L{f(s.osa + r.pul * 0.3 * t)},{f(y + r.hloubka * t)} L{f(s.osa + r.pul * t)},{f(y)}" />
    {/each}

    <path class="pisek pisek--blizko" filter="url(#{id}-{klic}-vystrih)" d={pisky[klic][1]} />

    <!-- Paprsek přes vrchol na konec stínu. Když stín zůstane pod pyramidou, končí na vrcholu. -->
    <path class="paprsek" d="M{f(r.slunce.x)},{f(r.slunce.y)} L{videtStin(uhel) > 0 ? `${f(r.konec)},${s.zem}` : `${r.v.x},${f(r.v.y)}`}" />

    <!-- Přímo pod vrcholem: ukáže se až po správné volbě. -->
    {#if faze === 'hotovo'}
      <path class="olovnice" d="M{r.v.x},{f(r.v.y)} V{lano}" />
      <text class="napis napis--kamen" x={s.osa - (maly ? 7 : 12)} y={f(s.zem - (s.zem - r.v.y) * 0.3)} text-anchor="end">{provaz('stred')} m</text>
    {:else}
      <text class="napis napis--otaznik napis--kamen" x={s.osa - r.pul * 0.13} y={f(s.zem - (s.zem - r.v.y) * 0.26)} text-anchor="middle">?</text>
    {/if}

    <!-- Provaz od zvoleného místa na konec stínu, perem studenta. -->
    {#if odkud}
      {#key odkud}
        <path class="provaz" pathLength="1" d="M{f(pocatek)},{lano} H{f(Math.max(r.konec, pocatek))}" />
        <path class="kolik" d="M{f(pocatek)},{lano - 6} v12" />
      {/key}
      <text class="napis napis--pero" x={f(maly ? Math.max(r.konec, pocatek) : (pocatek + r.konec) / 2)} y={lano + (maly ? 17 : 25)} text-anchor={maly ? 'end' : 'middle'}>{faze === 'hotovo' ? jejiStin : provaz(odkud)} m</text>
    {/if}

    <!-- Student v popředí: výstřižek jeho perem, stín na zemi, stejný sklon paprsku. -->
    <g transform="translate({s.clovekX} {s.clovekY})">
      <path class="muj-stin" d="M{f(-r.h * 0.07)},0 L{f(r.stin * 0.8)},{f(-r.h * 0.035)} Q{f(r.stin)},{f(-r.h * 0.03)} {f(r.stin)},{f(r.h * 0.01)} Q{f(r.stin)},{f(r.h * 0.05)} {f(r.stin * 0.8)},{f(r.h * 0.05)} L{f(r.h * 0.07)},{f(r.h * 0.05)} Z" />
      <path class="paprsek" d="M{f(-r.h * 0.42)},{f(-r.h - r.h * 0.42 * Math.tan((uhel * Math.PI) / 180))} L{f(r.stin)},0" />
      <g class="ja" transform="scale({f(r.h) / 100})">
        <circle cx="0" cy="-91" r="9" />
        <path d="M-9,-79 Q0,-83 9,-79 L13,-44 L8,-43 L6,-60 L7,0 L1.5,0 L0,-36 L-1.5,0 L-7,0 L-6,-60 L-8,-43 L-13,-44 Z" />
      </g>
      {#if zmereno}
        <!-- Vlastní výška položená na zem vedle stínu: kolik chybí nebo přebývá. -->
        <path class="provaz provaz--ja" pathLength="1" d="M0,{maly ? 11 : 16} H{f(r.h)}" />
        <text class="napis napis--pero" x="0" y={maly ? 28 : 36}>ty: {vyska} cm</text>
      {:else}
        <text class="napis napis--pero" x="0" y={maly ? 22 : 30}>tvůj stín: {mujStin} cm</text>
      {/if}
    </g>

    <!-- Slunce: táhne se po dráze. Neviditelný kruh kolem dává prstu aspoň 44 px. -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <g class="slunce" class:slunce--zamcene={zamceno} class:slunce--tahne={tahne} data-cast="slunce"
      onpointerdown={chyt}
      onpointermove={(e) => tahne && tah(e, s)}
      onpointerup={() => (tahne = false)}
      onpointercancel={() => (tahne = false)}
    >
      <circle class="slunce__dotyk" cx={f(r.slunce.x)} cy={f(r.slunce.y)} r={maly ? 28 : 46} />
      <circle class="slunce__kotouc" filter="url(#{id}-{klic}-vystrih)" cx={f(r.slunce.x)} cy={f(r.slunce.y)} r={maly ? 17 : 29} />
    </g>
  </svg>
{/snippet}

<div class="stin-obal">
  <Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.StinPyramidy} nazev={NAZEV} pohledy={[{ id: 'scena', nazev: NAZEV }]} bind:pohled {popis} maPohyb={false}>
    {#snippet platno()}
      {@render scena('siroka')}
      {@render scena('uzka')}
    {/snippet}

    {#snippet ovladani()}
      <div class="stin__panel">
        <div class="k-posuvnik">
          <label for="{id}-slunce">Slunce na obloze</label>
          <input
            id="{id}-slunce"
            type="range" min={SLUNCE.min} max={SLUNCE.max} step={SLUNCE.krok} disabled={zamceno}
            bind:this={posuvnik}
            value={uhel}
            oninput={(e) => posun(Number(e.currentTarget.value))}
            aria-valuetext="{uhel} stupňů nad obzorem, tvůj stín {mujStin} cm"
          />
        </div>
        <label class="stin__vyska">
          <span>Kolik měříš</span>
          <span class="stin__pole">
            <input type="text" inputmode="numeric" maxlength="3" autocomplete="off" bind:value={pole} oninput={zadejVysku} onblur={() => (pole = String(vyska))} />
            cm
          </span>
        </label>
      </div>

      {#if faze === 'mer'}
        <div class="blok__akce">
          <button type="button" class="blok__tl blok__tl--hlavni" onclick={zmer}>Změřit teď</button>
        </div>
      {:else if faze === 'kolik'}
        <div class="stin__odkud" role="group" aria-labelledby="{id}-odkud" bind:this={volby}>
          <span id="{id}-odkud">Odkud natáhneš provaz?</span>
          <div class="blok__akce">
            {#each ODKUD as o (o.id)}
              <button type="button" class="blok__tl blok__tl--vedlejsi" aria-pressed={odkud === o.id} onclick={() => natahni(o.id)}>{o.nazev}</button>
            {/each}
          </div>
        </div>
      {:else}
        <dl class="stin__pomer">
          <div><dt>Tvůj stín</dt><dd>{vMetrech(mujStin)}</dd></div>
          <div><dt>Stín pyramidy</dt><dd>{jejiStin} m</dd></div>
          <div class="stin__stale"><dt>Kolikrát je delší</dt><dd>{kolikrat(vyska)}krát</dd></div>
        </dl>
        <div class="blok__akce">
          <button type="button" class="blok__tl blok__tl--tiche" onclick={odZacatku}>Od začátku</button>
        </div>
      {/if}
    {/snippet}
  </Kresba>
</div>

<style>
  /* Na notebooku kresba vystoupí ze sloupce: stín potřebuje místo, jinak není vidět, jak dlouhý umí být. */
  .stin-obal :global(.kresba__platno--html) { padding: 0; overflow: hidden; }
  .stin__scena { display: block; width: 100%; height: auto; }
  .stin__scena--siroka { display: none; }
  @media (min-width: 1100px) {
    .stin-obal { --sirka: min(1040px, 100vw - 2 * var(--okraj)); width: var(--sirka); margin-left: calc(50% - var(--sirka) / 2); }
    .stin-obal :global(.kresba) { max-width: none; }
    .stin__scena--siroka { display: block; }
    .stin__scena--uzka { display: none; }
  }

  .vrzeny { flood-color: color-mix(in srgb, var(--papir) 30%, rgb(40 30 20)); flood-opacity: .5; }
  .draha { fill: none; stroke: var(--tuzka); stroke-width: 1.5; stroke-dasharray: 1 7; stroke-linecap: round; }
  .pisek { fill: var(--listek); }
  .pisek--blizko { fill: var(--list); }
  .stena { fill: var(--k-svetlo); }
  .stena--stin { fill: var(--k-stin); }
  .spara { fill: none; stroke: var(--tuzka); stroke-width: 1; opacity: .4; }
  .stin { fill: var(--k-tma); }
  .muj-stin { fill: var(--pero); opacity: .42; }
  .ja { fill: var(--pero); }
  .paprsek { fill: none; stroke: var(--p); stroke-width: 1.6; stroke-dasharray: 7 6; stroke-linecap: round; }
  .olovnice { fill: none; stroke: rgb(36 33 29); stroke-width: 2; stroke-dasharray: 2 6; stroke-linecap: round; }
  .provaz { fill: none; stroke: var(--pero); stroke-width: 3.5; stroke-linecap: round; stroke-dasharray: 1; animation: natazeni var(--d-kamera) var(--k-papir); }
  .kolik { stroke: var(--pero); stroke-width: 3; stroke-linecap: round; }
  @keyframes natazeni { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

  .napis { font-family: var(--font-sans); font-size: 20px; font-weight: 600; fill: var(--ink); font-variant-numeric: lining-nums tabular-nums; }
  .napis--pero { fill: var(--pero); }
  /* Na osvětlené stěně, která je světlá ve dne i v noci: tmavý inkoust v obou režimech. */
  .napis--kamen { fill: rgb(36 33 29); }
  .napis--otaznik { font-family: var(--font-titul); font-size: 64px; }
  .stin__scena--mala .napis { font-size: 14px; }
  .stin__scena--mala .napis--otaznik { font-size: 34px; }

  .slunce { cursor: grab; touch-action: none; }
  .slunce--tahne { cursor: grabbing; }
  .slunce--zamcene { cursor: default; }
  .slunce__dotyk { fill: transparent; }
  .slunce__kotouc { fill: var(--pp); }
  @media (hover: hover) {
    .slunce:not(.slunce--zamcene):hover .slunce__kotouc { stroke: var(--ink); stroke-width: 2; }
  }

  .stin__panel { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--s-4); align-items: end; align-self: stretch; }
  .stin__panel .k-posuvnik { margin: 0; }
  .stin__vyska { display: grid; gap: var(--s-1); }
  .stin__pole { display: flex; align-items: center; gap: var(--s-1); min-height: var(--dotyk); font-family: var(--font-sans); font-size: var(--fs-ovladani); color: var(--ink-2); }
  .stin__pole input {
    width: 3.6em; min-height: var(--dotyk); padding: 0 var(--s-2);
    border: 0; border-bottom: 2px solid var(--tuzka); border-radius: 0; background: transparent;
    font: 600 var(--fs-ovladani-l) var(--font-sans); color: var(--pero); text-align: center;
  }
  .stin__pole input:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
  .stin__odkud { display: grid; gap: var(--s-2); }
  .stin__odkud .blok__akce { margin: 0; }
  .stin__vyska > span:first-child, .stin__odkud > span { font: 600 var(--fs-ovladani) / var(--lh-ovladani) var(--font-sans); color: var(--ink); }

  .stin__pomer { display: flex; flex-wrap: wrap; gap: var(--s-2) var(--s-6); margin: 0; font-family: var(--font-sans); }
  .stin__pomer dt { font-size: var(--fs-drobny); color: var(--ink-2); }
  .stin__pomer dd { margin: 0; font-size: var(--fs-titulek); font-weight: 600; color: var(--ink); font-variant-numeric: lining-nums tabular-nums; }
  .stin__stale dd { color: var(--p); }

  @media (prefers-reduced-motion: reduce) { .provaz { animation: none; } }
  :global(:root[data-klidny]) .provaz { animation: none; }
</style>
