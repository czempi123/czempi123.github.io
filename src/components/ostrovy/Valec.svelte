<script lang="ts">
  // Válec: kresba na profilu Chrýsippa. Na stole leží postupně válec, kužel a krychle. Student nejdřív tipne, kam se
  // těleso vydá (tlačítkem nebo klepnutím na šipku v kresbě), a pak do něj strčí: potáhne ruku, nebo použije tlačítko.
  // Strčení je pokaždé stejné. Potom totéž s větou v rozhovoru, komu Chrýsippos válcem odpovídal, a námitka na konec.
  // Těleso se pohne jen po strčení, jednou; při omezeném pohybu stojí hned na konci dráhy.
  // Rám Kresba.svelte, geometrie a texty src/lib/valec.ts. Nic se neukládá.
  // Použití v MDX: <Valec id="valec" />
  import { onMount, tick } from 'svelte';
  import Kresba from './Kresba.svelte';
  import KresbaListek from './KresbaListek.svelte';
  import { NADTITULKY_KRESEB, NAZVY_KRESEB } from '../../lib/kresby';
  import { delkaTokenu, omezenyPohyb } from '../../lib/pohyb';
  import { nezlomitelne } from '../../lib/sazba.js';
  import { bodVKresbe, vMezich } from '../../lib/tah';
  import {
    DRAHY, NAMITKA, PLATNO_VALCE, ROZHOVOR, RUKA, SIPKY, TELESA, UDELALO, VETA, VYKLAD, VYZVA, poStrceni, stopa, tvarTelesa,
    type Draha, type IdTelesa,
  } from '../../lib/valec';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 2 }: Props = $props();

  const NAZEV = NAZVY_KRESEB.Valec;
  /** jak dlouho těleso jede (ms) */
  const JEDE = 1700;
  let pohled = $state('valec');
  let faze = $state<'telesa' | 'rozhovor' | 'namitka'>('telesa');
  let i = $state(0);
  let tipy = $state<Draha[]>([]);
  let strceno = $state(false);
  let odpoved = $state<IdTelesa | null>(null);
  let nazor = $state<string | null>(null);
  /** dráha tělesa 0…1 */
  let cas = $state(0);
  let ruka = $state<number>(RUKA.klid);
  let jede = $state(false);
  let panel = $state<HTMLDivElement>();

  let tip = $derived<Draha | null>(tipy[i] ?? null);
  let teleso = $derived<IdTelesa>(faze === 'telesa' ? TELESA[i].id : (odpoved ?? 'valec'));
  let tvar = $derived(tvarTelesa(teleso, cas));
  let lzeStrcit = $derived(faze === 'telesa' && !!tip && !strceno);
  let popis = $derived.by(() => {
    if (faze === 'rozhovor') return ROZHOVOR.uvod;
    if (faze === 'namitka') return VYKLAD[0];
    if (!tip) return TELESA[i].uvod;
    return strceno && !jede ? poStrceni(i, tip) : VYZVA;
  });
  /** tělesa, která už student vyzkoušel */
  let hotova = $derived(faze === 'telesa' ? TELESA.slice(0, strceno && !jede ? i + 1 : i) : TELESA);

  let snimek = 0;
  onMount(() => () => cancelAnimationFrame(snimek));

  async function fokus() {
    await tick();
    panel?.querySelector<HTMLButtonElement>('button:not([aria-pressed])')?.focus({ preventScroll: true });
  }
  function animuj(ms: number, krok: (k: number) => void, konec?: () => void) {
    cancelAnimationFrame(snimek);
    if (omezenyPohyb() || ms <= 0) {
      krok(1);
      konec?.();
      return;
    }
    const start = performance.now();
    const dal = (ted: number) => {
      const k = vMezich((ted - start) / ms, 0, 1);
      krok(k);
      if (k < 1) snimek = requestAnimationFrame(dal);
      else konec?.();
    };
    snimek = requestAnimationFrame(dal);
  }
  /** Ruka dojede k tělesu a těleso se rozjede; ruka se pak vrátí. */
  function pohni(konec?: () => void) {
    jede = true;
    cas = 0;
    const od = ruka;
    animuj(delkaTokenu('--d-presun', 320) * ((RUKA.dotyk - od) / (RUKA.dotyk - RUKA.klid)), (k) => (ruka = od + (RUKA.dotyk - od) * k), () => {
      animuj(JEDE, (k) => {
        cas = 1 - (1 - k) ** 3;
        ruka = RUKA.dotyk - (RUKA.dotyk - RUKA.klid) * Math.min(1, k * 4);
      }, () => {
        jede = false;
        konec?.();
      });
    });
  }

  function tipni(d: Draha) {
    if (strceno || faze !== 'telesa') return;
    tipy[i] = d;
  }
  function strc() {
    if (!lzeStrcit) return;
    strceno = true;
    pohni(fokus);
  }
  function dalsi() {
    if (i < TELESA.length - 1) i += 1;
    else faze = 'rozhovor';
    strceno = false;
    cas = 0;
    fokus();
  }
  function rekni(o: IdTelesa) {
    odpoved = o;
    pohni();
  }
  function namitka() {
    faze = 'namitka';
    fokus();
  }
  function odZacatku() {
    cancelAnimationFrame(snimek);
    faze = 'telesa';
    i = 0;
    tipy = [];
    strceno = false;
    odpoved = null;
    nazor = null;
    cas = 0;
    jede = false;
    ruka = RUKA.klid;
    tick().then(() => panel?.querySelector('button')?.focus({ preventScroll: true }));
  }

  // Tažení ruky: zkratka za tlačítko Strčit. Dotkne se tělesa a to se rozjede; puštěná dřív se vrátí.
  let posun: number | null = null;
  function chyt(e: PointerEvent & { currentTarget: SVGGElement }) {
    if (!lzeStrcit) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    posun = bodVKresbe(e.currentTarget, e).x - ruka;
  }
  function tahni(e: PointerEvent & { currentTarget: SVGGElement }) {
    if (posun === null) return;
    ruka = vMezich(bodVKresbe(e.currentTarget, e).x - posun, RUKA.klid - 20, RUKA.dotyk);
    if (ruka >= RUKA.dotyk) {
      posun = null;
      strc();
    }
  }
  function pust() {
    if (posun === null) return;
    posun = null;
    const od = ruka;
    animuj(delkaTokenu('--d-listek', 240), (k) => (ruka = od + (RUKA.klid - od) * k));
  }

  const { sirka, vyska, stul } = PLATNO_VALCE;
  const nazevTipu = (d: Draha) => DRAHY.find((x) => x.id === d)!.tip;
</script>

{#snippet kus(t: ReturnType<typeof tvarTelesa>)}
  <path class="stin" d={t.stin} />
  <path class="teleso" d={t.obrys} />
  {#each t.plochy as p, j (j)}<path class="teleso teleso--svetle" d={p} />{/each}
  <path class="rysky" d={t.rysky} />
{/snippet}

<div class="valec" data-faze={faze}>
  <Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.Valec} nazev={NAZEV} pohledy={[{ id: 'valec', nazev: NAZEV }]} bind:pohled {popis} viewBox="0 0 {sirka} {vyska}" maPohyb={false}>
    {#snippet kresba()}
      <rect class="stul" x="-100" y={stul} width={sirka + 200} height={vyska - stul} />
      <path class="hrana" d="M-100,{stul} H{sirka + 100}" />

      {#if faze === 'telesa' && !strceno}
        {#each DRAHY.filter((d) => !tip || d.id === tip) as d (d.id)}
          <!-- Klepnutí na šipku je zkratka za tlačítko pod kresbou. -->
          <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
          <g class="sipka" class:sipka--tip={tip === d.id} data-draha={d.id} onclick={() => tipni(d.id)}>
            <path class="sipka__cil" d={SIPKY[d.id].d} />
            <path class="sipka__cara" d={SIPKY[d.id].d} />
            {#if d.id !== 'stane'}<path class="sipka__hrot" d="M0,0 L-10,-5 M0,0 L-10,5" transform="translate({SIPKY[d.id].hrot.x} {SIPKY[d.id].hrot.y}) rotate({SIPKY[d.id].hrot.uhel})" />{/if}
          </g>
        {/each}
      {/if}

      {#if faze !== 'telesa' && !odpoved}
        <!-- Tři odpovědi ještě leží vedle sebe. -->
        {#each TELESA as t, j (t.id)}
          <g transform="translate({70 + j * 96} 62) scale(0.62)">{@render kus(tvarTelesa(t.id, 0))}</g>
        {/each}
      {:else}
        {#if cas > 0}<path class="k-tuzka stopa" d={stopa(teleso, cas)} />{/if}
        <g class="kus" data-teleso={teleso} data-cas={cas.toFixed(2)}>{@render kus(tvar)}</g>
      {/if}

      <!-- Ruka studenta: konec ukazováku je v bodě [0, 0]. -->
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <g class="ruka" class:ruka--tahne={lzeStrcit} transform="translate({ruka.toFixed(1)} {RUKA.y})" onpointerdown={chyt} onpointermove={tahni} onpointerup={pust} onpointercancel={pust}>
        {#if lzeStrcit}<rect class="ruka__cil" x="-80" y="-30" width="90" height="66" />{/if}
        <g class="k-vystrih">
          <path class="ruka__tvar" d="M-150,-13 H-62 Q-52,-19 -40,-17 L-28,-9 H-5 Q1,-9 1,-3.5 Q1,2 -5,2 H-22 Q-17,4 -18,8 Q-19,11 -23,11 Q-20,13 -21,17 Q-23,20 -27,19 Q-26,24 -31,25 H-48 Q-57,23 -62,16 H-150 Z" />
        </g>
        <path class="ruka__cary" d="M-22,2 H-34 M-23,11 H-35 M-27,19 H-36 M-40,-17 Q-30,-13 -26,-4 M-66,-13 V16" />
      </g>
      {#if faze !== 'telesa'}<KresbaListek x={112} y={30} text={VETA} natoceni={-1.5} />{/if}
    {/snippet}

    {#snippet ovladani()}
      <div class="valec__panel" bind:this={panel}>
        {#if faze === 'telesa'}
          {#if !strceno}
            <div class="blok__akce" role="group" aria-label="Tvůj tip">
              {#each DRAHY as d (d.id)}
                <button type="button" class="blok__tl blok__tl--vedlejsi" aria-pressed={tip === d.id} onclick={() => tipni(d.id)}>{d.tip}</button>
              {/each}
            </div>
          {/if}
          {#if tip}
            <div class="blok__akce">
              {#if !strceno || jede}
                <button type="button" class="blok__tl blok__tl--hlavni" onclick={strc} disabled={jede}>Strčit</button>
              {:else}
                <button type="button" class="blok__tl blok__tl--hlavni" onclick={dalsi}>{i < TELESA.length - 1 ? `Zkusit ${TELESA[i + 1].id === 'krychle' ? 'krychli' : 'kužel'}` : 'Zkusit totéž s větou'}</button>
              {/if}
            </div>
          {/if}
        {:else if faze === 'rozhovor'}
          <div class="blok__akce" role="group" aria-label="Tvoje odpověď">
            {#each ROZHOVOR.odpovedi as o (o.id)}
              <button type="button" class="blok__tl blok__tl--vedlejsi" aria-pressed={odpoved === o.id} onclick={() => rekni(o.id)}>{nezlomitelne(o.text)}</button>
            {/each}
          </div>
          <div aria-live="polite">
            {#if odpoved}<p class="valec__vazba">{nezlomitelne(ROZHOVOR.odpovedi.find((o) => o.id === odpoved)!.vazba)}</p>{/if}
          </div>
          {#if odpoved}
            <div class="blok__akce"><button type="button" class="blok__tl blok__tl--hlavni" onclick={namitka}>Co na to Chrýsippos</button></div>
          {/if}
        {:else}
          <p class="valec__vazba">{nezlomitelne(VYKLAD[1])}</p>
          <div class="valec__namitka" role="group" aria-labelledby="{id}-namitka">
            <p class="valec__otazka" id="{id}-namitka">{nezlomitelne(NAMITKA.otazka)}</p>
            <div class="blok__akce">
              {#each NAMITKA.odpovedi as o (o.id)}
                <button type="button" class="blok__tl blok__tl--vedlejsi" aria-pressed={nazor === o.id} onclick={() => (nazor = o.id)}>{o.text}</button>
              {/each}
            </div>
            <div aria-live="polite">
              {#if nazor}<p class="valec__vazba">{nezlomitelne(NAMITKA.odpovedi.find((o) => o.id === nazor)!.vazba)}</p>{/if}
            </div>
          </div>
          <div class="blok__akce"><button type="button" class="blok__tl blok__tl--tiche" onclick={odZacatku}>Od začátku</button></div>
        {/if}

        {#if hotova.length && faze === 'telesa'}
          <dl class="pokusy">
            {#each hotova as t, j (t.id)}
              <div><dt>{t.nazev}</dt><dd>{UDELALO[t.id]}</dd><dd class="pokusy__tip">tip: {nazevTipu(tipy[j]).toLowerCase()}</dd></div>
            {/each}
          </dl>
        {/if}
      </div>
    {/snippet}
  </Kresba>
</div>

<style>
  .valec { max-width: 720px; margin: var(--s-7) auto var(--s-6); }
  /* Otázka stojí hned pod plátnem, tlačítka až pod ní. */
  .valec :global(.kresba) { display: flex; flex-direction: column; max-width: none; margin: 0; }
  .valec :global(.kresba__popis) { order: 1; min-height: 4.5em; }
  .valec :global(.kresba__ovladani) { order: 2; align-items: stretch; }
  @media (min-width: 700px) { .valec :global(.kresba__popis) { min-height: 3em; } }

  .stul { fill: color-mix(in srgb, var(--k-stin) 14%, var(--list)); }
  .hrana { fill: none; stroke: var(--tuzka); stroke-width: 1.2; }
  .stin { fill: var(--k-tma); opacity: .22; }
  .teleso { fill: var(--p); }
  .teleso--svetle { fill: color-mix(in srgb, var(--p) 72%, var(--k-svetlo)); }
  .rysky { fill: none; stroke: var(--k-svetlo); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; opacity: .75; }
  .stopa { stroke-width: 2; }

  .sipka { cursor: pointer; }
  .sipka__cil { fill: none; stroke: transparent; stroke-width: 26; pointer-events: stroke; }
  .sipka__cara, .sipka__hrot { fill: none; stroke: var(--tuzka); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .sipka__cara { stroke-dasharray: 5 6; }
  .sipka[data-draha='stane'] .sipka__cara { stroke-dasharray: none; }
  .sipka--tip { cursor: default; }
  .sipka--tip .sipka__cara, .sipka--tip .sipka__hrot { stroke: var(--pero); stroke-width: 2.6; }

  .ruka { transition-property: none; }
  .ruka--tahne { cursor: grab; touch-action: pan-y; user-select: none; }
  .ruka__cil { fill: transparent; }
  .ruka__tvar { fill: var(--pero); }
  .ruka__cary { fill: none; stroke: var(--list); stroke-width: 1.3; stroke-linecap: round; opacity: .7; }

  .valec__panel { display: grid; gap: var(--s-4); padding-top: var(--s-1); }
  .valec__panel .blok__akce { margin: 0; }
  .valec__panel .blok__tl { text-align: left; }
  .valec__vazba { margin: 0; font-family: var(--font-serif); font-size: var(--fs-listek); line-height: 1.5; color: var(--ink); }
  .valec__namitka { display: grid; gap: var(--s-3); padding-top: var(--s-4); border-top: 1px dashed var(--tuzka); }
  .valec__otazka { margin: 0; font: 600 var(--fs-ovladani) / var(--lh-ovladani) var(--font-sans); color: var(--ink); }

  .pokusy { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--s-3); margin: 0; padding-top: var(--s-3); border-top: 1px dashed var(--tuzka); font-family: var(--font-sans); }
  .pokusy dt { font-size: var(--fs-drobny); color: var(--ink-2); }
  .pokusy dd { margin: 0; font-size: var(--fs-ovladani); font-weight: 600; color: var(--ink); }
  .pokusy .pokusy__tip { font-size: var(--fs-drobny); font-weight: 400; color: var(--ink-2); }
</style>
