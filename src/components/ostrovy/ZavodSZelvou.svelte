<script lang="ts">
  // Závod s želvou: kresba k pokusu Achilleus a želva. Student posílá Achillea tam, kde želva stojí teď; ona mezitím
  // popoleze. Po každém doběhu se kamera desetkrát přiblíží kolem místa, kde by se potkali, takže obrázek vypadá pořád
  // stejně a náskok nikdy nezmizí. Od třetího doběhu jde pustit čas: dvanáct skutečných vteřin, v desáté jsou vedle sebe.
  // Čas jde zastavit a posunout posuvníkem; při omezeném pohybu skočí doběh i čas rovnou na konec.
  // Rám Kresba.svelte, počty a texty src/lib/zavod.ts. Nic se neukládá.
  // Použití v MDX: <ZavodSZelvou id="zavod-s-zelvou" />
  import { onMount, tick } from 'svelte';
  import Kresba from './Kresba.svelte';
  import { NADTITULKY_KRESEB, NAZVY_KRESEB, natrzenyPruh } from '../../lib/kresby';
  import { delkaTokenu, omezenyPohyb } from '../../lib/pohyb';
  import {
    CAS_OD, CELA_DRAHA, DOBEHU, KONEC_CASU, PLATNO, achilleus, casDobehu, casTextem, delka, mezi, naPlatne, naskokPo,
    popisCasu, popisDobehu, sekundy, vyrezDobehu, zelva, znacky, type Vyrez,
  } from '../../lib/zavod';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 1 }: Props = $props();

  const NAZEV = NAZVY_KRESEB.ZavodSZelvou;
  const DOBEH_MS = 900;
  let pohled = $state('zavod');
  /** kolik doběhů má Achilleus za sebou */
  let n = $state(0);
  let faze = $state<'dobehy' | 'cas'>('dobehy');
  let t = $state(0);
  let vyrez = $state.raw<Vyrez>(vyrezDobehu(0));
  /** běží právě pohyb (nohy se hýbou) */
  let bezi = $state(false);
  let ovladac = $state<HTMLDivElement>();

  let popis = $derived(faze === 'dobehy' ? popisDobehu(n) : popisCasu(t));
  let a = $derived(naPlatne(vyrez, achilleus(t)));
  let z = $derived(naPlatne(vyrez, zelva(t)));
  /** místa, na která Achilleus dobíhal; na celé dráze se tísní před stým metrem */
  let praporky = $derived(Array.from({ length: n }, (_, i) => ({ i: i + 1, x: naPlatne(vyrez, zelva(casDobehu(i))) })).filter((p) => p.x > -10));
  let naskok = $derived(zelva(t) - achilleus(t));

  let snimek = 0;
  onMount(() => () => cancelAnimationFrame(snimek));

  /** Pustí krok(0 až 1) po dobu ms, pak hotovo(). */
  function animuj(ms: number, krok: (k: number) => void, hotovo: () => void) {
    const start = performance.now();
    const f = (ted: number) => {
      const k = Math.min(1, Math.max(0, (ted - start) / ms));
      krok(k);
      if (k < 1) snimek = requestAnimationFrame(f);
      else hotovo();
    };
    snimek = requestAnimationFrame(f);
  }
  function zastavPohyb() {
    cancelAnimationFrame(snimek);
    bezi = false;
  }

  /** Klepnutí uprostřed doběhu ho dokončí hned a začne další. */
  function dobeh() {
    if (n >= DOBEHU) return;
    zastavPohyb();
    const od = casDobehu(n);
    const blizko = vyrezDobehu(n);
    n += 1;
    const po = casDobehu(n);
    const dal = vyrezDobehu(n);
    vyrez = blizko;
    if (omezenyPohyb()) {
      t = po;
      vyrez = dal;
      return;
    }
    bezi = true;
    animuj(DOBEH_MS, (k) => (t = od + (po - od) * k), () => {
      bezi = false;
      t = po;
      animuj(delkaTokenu('--d-kamera', 600), (k) => (vyrez = mezi(blizko, dal, k * k * (3 - 2 * k))), () => (vyrez = dal));
    });
  }

  function bez(od: number) {
    bezi = true;
    animuj((KONEC_CASU - od) * 1000, (k) => (t = od + (KONEC_CASU - od) * k), () => (bezi = false));
  }
  async function pustCas() {
    zastavPohyb();
    faze = 'cas';
    if (omezenyPohyb()) {
      vyrez = CELA_DRAHA;
      t = KONEC_CASU;
    } else {
      const odkud = vyrez;
      t = 0;
      animuj(delkaTokenu('--d-kamera', 600), (k) => (vyrez = mezi(odkud, CELA_DRAHA, k * k * (3 - 2 * k))), () => { vyrez = CELA_DRAHA; bez(0); });
    }
    await tick();
    ovladac?.querySelector('button')?.focus({ preventScroll: true });
  }
  function prepniCas() {
    if (bezi) return zastavPohyb();
    if (omezenyPohyb()) { t = t >= KONEC_CASU ? 0 : KONEC_CASU; return; }
    vyrez = CELA_DRAHA;
    bez(t >= KONEC_CASU ? 0 : t);
  }
  function posun(cas: number) {
    zastavPohyb();
    vyrez = CELA_DRAHA;
    t = cas;
  }
  async function odZacatku() {
    zastavPohyb();
    faze = 'dobehy';
    n = 0;
    t = 0;
    vyrez = vyrezDobehu(0);
    await tick();
    ovladac?.querySelector('button')?.focus({ preventScroll: true });
  }

  const { sirka, vyska, zem } = PLATNO;
  const DRAHA = natrzenyPruh(0, sirka, zem - 4, vyska, { zub: 1.3, semeno: 6 });
  const f = (x: number) => Math.round(x * 10) / 10;
</script>

<div class="zavod" data-faze={faze}>
  <Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.ZavodSZelvou} nazev={NAZEV} pohledy={[{ id: 'zavod', nazev: NAZEV }]} bind:pohled {popis} viewBox="0 0 {sirka} {vyska}" maPohyb={false}>
    {#snippet kresba()}
      <path class="draha k-vystrih" d={DRAHA} />
      {#each znacky(vyrez) as m (m.metr)}
        <path class="metr" class:metr--hlavni={m.hlavni} d="M{f(naPlatne(vyrez, m.metr))},{zem + 26} v{m.hlavni ? 9 : 5}" />
      {/each}
      {#if faze === 'cas'}
        {#each [0, 50, 100] as m (m)}
          <text class="k-popisek" x={f(naPlatne(vyrez, m))} y={zem + 50} text-anchor="middle">{m} m</text>
        {/each}
      {/if}

      {#each praporky as p (p.i)}
        <g class="praporek" transform="translate({f(p.x)} {zem})"><path class="praporek__zerd" d="M0,2 V-20" /><path class="praporek__list" d="M0,-20 l11,4 l-11,4 z" /></g>
      {/each}

      <!-- Náskok: tužkou nad oběma. -->
      {#if naskok > 1e-7}
        <path class="k-tuzka k-tuzka--plna" d="M{f(a)},36 v8 M{f(a)},40 H{f(z)} M{f(z)},36 v8" />
        <text class="k-popisek naskok" x={f(Math.max(74, Math.min(sirka - 74, (a + z) / 2)))} y="27" text-anchor="middle">náskok {delka(faze === 'dobehy' && !bezi ? naskokPo(n) : naskok)}</text>
      {/if}

      <!-- Želva leze blíž k nám, Achilleus běží za ní: když jsou vedle sebe, vidíme oba. -->
      <g class="bezec" class:bezec--bezi={bezi} transform="translate({f(a)} {zem})">
        <g class="k-vystrih">
          <path class="noha noha--zadni" d="M-20,-28 L-31,-16 L-43,-19" />
          <path class="ruka" d="M-15,-44 L-26,-37 L-32,-45" />
          <path class="telo" d="M-22,-49 Q-14,-53 -9,-46 L-14,-26 Q-19,-23 -25,-27 Z" />
          <path class="noha noha--predni" d="M-18,-28 L-6,-19 L-7,-2 L-1,-1" />
          <path class="ruka" d="M-13,-45 L-6,-35 L3,-40" />
          <circle class="hlava" cx="-9" cy="-56" r="6.5" />
          <path class="chochol" d="M-3,-63 Q-13,-71 -22,-61 Q-24,-55 -21,-50 Q-19,-58 -12,-62 Z" />
        </g>
      </g>
      <g class="zelva" class:zelva--leze={bezi} transform="translate({f(z)} {zem + 16})">
        <g class="k-vystrih">
          <path class="zelva__kuze" d="M8,-6 L5,1 L13,1 L15,-6 Z M29,-6 L30,1 L38,1 L35,-6 Z M36,-12 Q44,-20 51,-17 Q56,-13 51,-9 L38,-5 Z M4,-6 L-1,-3 L6,-3 Z" />
          <path class="zelva__krunyr" d="M2,-5 Q6,-25 22,-25 Q38,-25 41,-5 Z" />
        </g>
        <path class="zelva__stity" d="M12,-6 L15,-16 L28,-16 L31,-6 M15,-16 L11,-20 M28,-16 L32,-20" />
        <circle class="zelva__oko" cx="49" cy="-14" r="1.2" />
      </g>
    {/snippet}

    {#snippet ovladani()}
      <div class="zavod__panel" bind:this={ovladac}>
        <dl class="zavod__cisla">
          {#if faze === 'dobehy'}
            <div><dt>Doběhů</dt><dd>{n}</dd></div>
            <div><dt>Čas od startu</dt><dd>{casTextem(n)}</dd></div>
            <div><dt>Náskok želvy</dt><dd class="zavod__naskok">{delka(naskokPo(n))}</dd></div>
          {:else}
            <div><dt>Čas od startu</dt><dd>{sekundy(t)}</dd></div>
            <div><dt>Achilleus</dt><dd class="zavod__naskok">{Math.round(achilleus(t))} m</dd></div>
            <div><dt>Želva</dt><dd>{Math.round(zelva(t))} m</dd></div>
          {/if}
        </dl>
        {#if faze === 'cas'}
          <div class="k-posuvnik">
            <label for="{id}-cas">Posuň čas</label>
            <input id="{id}-cas" type="range" min="0" max={KONEC_CASU} step="0.1" value={t} oninput={(e) => posun(Number(e.currentTarget.value))}
              aria-valuetext="{sekundy(t)}, Achilleus na {Math.round(achilleus(t))}. metru, želva na {Math.round(zelva(t))}. metru" />
          </div>
        {/if}
        <div class="blok__akce">
          {#if faze === 'dobehy'}
            {#if n < DOBEHU}<button type="button" class="blok__tl blok__tl--hlavni" onclick={dobeh}>Doběhnout k želvě</button>{/if}
            {#if n >= CAS_OD}<button type="button" class="blok__tl {n < DOBEHU ? 'blok__tl--vedlejsi' : 'blok__tl--hlavni'}" onclick={pustCas}>Pustit čas</button>{/if}
          {:else}
            <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={prepniCas}>{bezi ? 'Zastavit čas' : t >= KONEC_CASU ? 'Pustit znovu' : 'Pustit čas'}</button>
            <button type="button" class="blok__tl blok__tl--tiche" onclick={odZacatku}>Od začátku</button>
          {/if}
        </div>
      </div>
    {/snippet}
  </Kresba>
</div>

<style>
  .zavod { max-width: 720px; margin: var(--s-7) auto var(--s-6); }
  .zavod :global(.kresba) { max-width: none; margin: 0; }
  .zavod :global(.kresba__popis) { min-height: 4.5em; }
  .zavod { --inkoust: rgb(36 33 29); }

  .draha { fill: var(--listek); }
  .metr { fill: none; stroke: var(--tuzka); stroke-width: 1; }
  .metr--hlavni { stroke-width: 1.8; }
  .praporek__zerd { fill: none; stroke: var(--tuzka); stroke-width: 1.4; stroke-linecap: round; }
  .praporek__list { fill: var(--tuzka); }
  /* Polohu nese atribut transform: přechod 0,01 ms při omezeném pohybu by ji zdržel. */
  .bezec, .zelva, .praporek { transition-property: none; }

  .noha, .ruka { fill: none; stroke: var(--p); stroke-linecap: round; stroke-linejoin: round; }
  .noha { stroke-width: 6.5; }
  .ruka { stroke-width: 4.6; }
  .noha--zadni { stroke: color-mix(in srgb, var(--p) 78%, var(--inkoust)); }
  .telo, .hlava { fill: var(--p); }
  .chochol { fill: var(--ink); }
  .zelva__krunyr { fill: var(--k-stin); }
  .zelva__kuze { fill: color-mix(in srgb, var(--k-stin) 55%, var(--k-svetlo)); }
  .zelva__stity { fill: none; stroke: var(--inkoust); stroke-width: 1.3; stroke-linecap: round; opacity: .6; }
  .zelva__oko { fill: var(--inkoust); }

  .bezec--bezi .noha { transform-origin: -19px -28px; animation: krok .36s ease-in-out infinite alternate; }
  .bezec--bezi .noha--zadni { animation-direction: alternate-reverse; }
  .zelva--leze .k-vystrih { transform-origin: 20px 0; animation: leze .5s ease-in-out infinite alternate; }
  @keyframes krok { from { transform: rotate(16deg); } to { transform: rotate(-38deg); } }
  @keyframes leze { from { transform: rotate(-1.5deg); } to { transform: rotate(1.5deg); } }

  /* Na telefonu je jednotka kresby menší než pixel: popisek musí zůstat čitelný. */
  .zavod .k-popisek { font-size: 15px; font-variant-numeric: lining-nums tabular-nums; }
  @media (min-width: 700px) { .zavod .k-popisek { font-size: 11px; } }

  .zavod__panel { display: grid; gap: var(--s-3); align-self: stretch; }
  .zavod__panel .blok__akce, .zavod__panel .k-posuvnik { margin: 0; }
  .zavod__cisla { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--s-2) var(--s-3); margin: var(--s-1) 0 0; font-family: var(--font-sans); }
  .zavod__cisla dt { font-size: var(--fs-drobny); color: var(--ink-2); }
  .zavod__cisla dd { margin: 0; font-size: var(--fs-titulek); font-weight: 600; color: var(--ink); font-variant-numeric: lining-nums tabular-nums; }
  .zavod__cisla .zavod__naskok { color: var(--p); }

  @media (prefers-reduced-motion: reduce) { .bezec--bezi .noha, .zelva--leze .k-vystrih { animation: none; } }
</style>
