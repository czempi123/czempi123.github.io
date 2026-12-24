<script lang="ts">
  // Kdo ještě stojí? Celá třída vstane; po každé větě si sedne ten, kdo by podepsal. Učitel odkrývá věty po jedné
  // a zapisuje, kolik lidí ještě stojí. Čára ukazuje, kde se třída lámala. Poslední větu předem neprozradí.
  import { onMount, tick } from 'svelte';
  import { radek } from '../../../lib/bloky';
  import { jsouPocty, nactiStav, smazStav, ulozStav, type Pocty } from '../../../lib/trida-stav';
  import type { PrvekDruhu } from '../../../lib/vzorove-hodiny';
  import Pocitadlo from './Pocitadlo.svelte';
  interface Props { prvek: PrvekDruhu<'stoj'> }
  let { prvek }: Props = $props();

  /** kolik vět je odkrytých */
  let kde = $state(0);
  let stoji = $state<Pocty>({});
  let seznam = $state<HTMLElement>();
  const posledni = $derived(kde === prvek.kroky.length);
  const videt = $derived(prvek.kroky.slice(0, kde));
  const nejvic = $derived(Math.max(1, stoji.start ?? 0, ...prvek.kroky.map((k) => stoji[k.id] ?? 0)));

  onMount(() => {
    const s = nactiStav(prvek.id, jsouPocty);
    if (s) {
      const { kde: k = 0, ...zbytek } = s;
      kde = Math.min(prvek.kroky.length, k);
      stoji = zbytek;
    }
  });
  const uloz = () => ulozStav(prvek.id, { ...stoji, kde });
  function nastav(id: string, n: number) {
    stoji = { ...stoji, [id]: n };
    uloz();
  }
  async function dal() {
    // Nová věta začíná počtem z předchozí: učitel jen ubírá ty, kdo si sedli.
    const pred = kde === 0 ? stoji.start : stoji[prvek.kroky[kde - 1].id];
    stoji = { ...stoji, [prvek.kroky[kde].id]: pred ?? 0 };
    kde += 1;
    uloz();
    await tick();
    const posl = seznam?.lastElementChild as HTMLElement | null;
    posl?.focus({ preventScroll: true });
    posl?.scrollIntoView({ block: 'nearest' });
  }
  function znovu() {
    kde = 0;
    stoji = {};
    smazStav(prvek.id);
  }
</script>

<div class="start">
  <span>Na začátku stojí</span>
  <Pocitadlo popis="Na začátku stojí" n={stoji.start ?? 0} zmena={(n) => nastav('start', n)} />
</div>
<ol class="kroky" bind:this={seznam}>
  {#each videt as k, i (k.id)}
    <li tabindex="-1" class:nova={i === kde - 1}>
      <p>{@html radek(k.text)}</p>
      <span class="pruh" aria-hidden="true"><span style:width={`${((stoji[k.id] ?? 0) / nejvic) * 100}%`}></span></span>
      <span class="stoji"><span>Stojí</span><Pocitadlo popis={`Stojí po větě ${i + 1}`} n={stoji[k.id] ?? 0} zmena={(n) => nastav(k.id, n)} /></span>
    </li>
  {/each}
</ol>
{#if posledni}<p class="zaver" role="status">{@html radek(prvek.zaver)}</p>{/if}
<div class="blok__akce">
  {#if !posledni}<button type="button" class="blok__tl blok__tl--hlavni" onclick={dal}>{kde === 0 ? 'První věta' : 'Další věta'}</button>{/if}
  <button type="button" class="blok__tl blok__tl--tiche" disabled={!kde && !Object.keys(stoji).length} onclick={znovu}>Začít znovu</button>
</div>

<style>
  .start, .stoji { display: flex; align-items: center; gap: var(--s-3); font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; }
  .kroky { display: grid; gap: 0; margin: var(--s-4) 0 0; padding: 0; list-style: none; }
  .kroky li { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: var(--s-2) var(--s-4); padding: var(--s-3) 0; border-top: 1px solid var(--linka); }
  .kroky li:focus { outline: none; }
  .kroky li:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
  .kroky p { margin: 0; font-size: var(--fs-listek); line-height: 1.35; color: var(--ink-2); }
  .kroky .nova p { font-size: var(--fs-titulek); color: var(--ink); }
  .pruh { grid-column: 1 / -1; grid-row: 2; height: calc(var(--meritko) * 14px); box-shadow: inset 0 0 0 1px var(--linka); }
  .pruh > span { display: block; height: 100%; background: var(--pp); transition: width var(--d-odkryti, 300ms) ease-out; }
  .zaver { margin: var(--s-4) 0 0; font-size: var(--fs-titulek); line-height: 1.35; }
  @container (max-width: 480px) { .kroky li { grid-template-columns: minmax(0, 1fr); } .pruh { grid-row: auto; } }
</style>
