<script lang="ts">
  // Prsty: všichni naráz ukážou nula až pět prstů, jeden zapíše, kolik lidí ukázalo kolik. Sloupce ukazují rozptyl třídy.
  // Druhé kolo (`predtim`) umí vedle sebe ukázat i první. Průměr se nepočítá: zajímavé je, kde se třída rozešla.
  import { onMount } from 'svelte';
  import { radek } from '../../../lib/bloky';
  import { jsouPoctyKaret, nactiStav, smazStav, soucet, ulozStav } from '../../../lib/trida-stav';
  import type { PrvekDruhu } from '../../../lib/vzorove-hodiny';
  import Pocitadlo from './Pocitadlo.svelte';
  interface Props { prvek: PrvekDruhu<'prsty'> }
  let { prvek }: Props = $props();

  const NIC = [0, 0, 0, 0, 0, 0];
  let i = $state(0);
  let pocty = $state<Record<string, number[]>>({});
  let drive = $state<Record<string, number[]> | null>(null);
  let srovnat = $state(false);
  const karta = $derived(prvek.karty[i]);
  const ted = $derived(pocty[karta.id] ?? NIC);
  const pred = $derived(drive?.[karta.id] ?? NIC);
  const nejvic = $derived(Math.max(1, ...ted, ...(srovnat ? pred : [])));

  onMount(() => {
    pocty = nactiStav(prvek.id, jsouPoctyKaret) ?? {};
    if (prvek.predtim) drive = nactiStav(prvek.predtim, jsouPoctyKaret);
  });

  function nastav(prst: number, n: number) {
    pocty = { ...pocty, [karta.id]: ted.map((x, j) => (j === prst ? n : x)) };
    ulozStav(prvek.id, pocty);
  }
  function znovu() {
    pocty = {};
    srovnat = false;
    smazStav(prvek.id);
  }
</script>

{#if prvek.karty.length > 1}
  <ol class="karty" aria-label="Karty">
    {#each prvek.karty as k, j (k.id)}
      <li><button type="button" class="vystouple" aria-pressed={j === i} aria-label={`Karta ${j + 1}: ${k.text}`} onclick={() => (i = j)}>{j + 1}</button></li>
    {/each}
  </ol>
{/if}
<p class="veta" aria-live="polite">{@html radek(karta.text)}</p>
<ol class="sloupce">
  {#each ted as n, prst (prst)}
    <li>
      <span class="graf" aria-hidden="true">
        {#if srovnat}<span class="drive" style:height={`${(pred[prst] / nejvic) * 100}%`}></span>{/if}
        <span class="ted" style:height={`${(n / nejvic) * 100}%`}></span>
      </span>
      <b class="prst">{prst}</b>
      <Pocitadlo popis={`${prst} prstů`} {n} zmena={(x) => nastav(prst, x)} />
      {#if srovnat}<span class="cislo">poprvé {pred[prst]}</span>{/if}
    </li>
  {/each}
</ol>
<p class="kraje"><span>0 · {prvek.nula}</span><span>5 · {prvek.pet}</span></p>
<div class="blok__akce">
  {#if prvek.predtim && soucet(pred) > 0 && !srovnat}
    <button type="button" class="blok__tl blok__tl--hlavni" disabled={!soucet(ted)} onclick={() => (srovnat = true)}>Ukázat první kolo</button>
  {/if}
  <button type="button" class="blok__tl blok__tl--tiche" disabled={!Object.keys(pocty).length} onclick={znovu}>Začít znovu</button>
</div>

<style>
  .karty { display: flex; flex-wrap: wrap; gap: var(--s-3); margin: 0 0 var(--s-4); padding: 0; list-style: none; }
  .karty button { width: 48px; height: 48px; font-family: var(--font-sans); font-size: var(--fs-ovladani-l); font-weight: 700; color: var(--ink); cursor: pointer; }
  .veta { margin: 0 0 var(--s-5); font-size: var(--fs-h2); line-height: 1.1; }
  .sloupce { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: var(--s-3); margin: 0; padding: 0; list-style: none; }
  .sloupce li { display: flex; flex-direction: column; align-items: center; gap: var(--s-2); min-width: 0; }
  .graf { display: flex; align-items: flex-end; justify-content: center; gap: 4px; width: 100%; height: calc(var(--meritko) * 120px); border-bottom: 1.5px solid var(--ink); }
  .graf > span { flex: 0 1 42%; transition: height var(--d-odkryti, 300ms) ease-out; }
  .ted { background: var(--pp); }
  .drive { background: repeating-linear-gradient(115deg, var(--ink-3) 0 2px, transparent 2px 7px); }
  .prst { font-family: var(--font-serif); font-size: var(--fs-h3); font-weight: 500; line-height: 1; }
  .cislo { font-family: var(--font-sans); font-size: var(--fs-drobny); color: var(--ink-2); }
  .kraje { display: flex; justify-content: space-between; margin: var(--s-3) 0 0; font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; }
  /* Šest počítadel vedle sebe se vejde až od asi 1000 px plochy bloku; jinak stojí číslo mezi + a −. */
  .sloupce :global(.pocitadlo) { flex-direction: column-reverse; }
  .sloupce :global(.pocitadlo input) { width: 48px; border-inline: 0; border-block: 1.5px solid var(--linka); }
  @container (max-width: 420px) {
    .sloupce { gap: 2px; }
    .sloupce :global(.pocitadlo :is(button, input)) { width: 44px; }
  }
</style>
