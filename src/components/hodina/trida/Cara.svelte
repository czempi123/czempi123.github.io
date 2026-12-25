<script lang="ts">
  // Čára v místnosti: třída se rozestaví mezi dva kraje a jeden zapíše, kolik lidí stojí na kterém z pěti míst.
  // Každá karta má vlastní řadu teček a hotové řady zůstávají pod tou, která je na řadě, takže je vidět, jak se třída mezi kartami pohnula.
  // Další kartu odkryje až učitel. Druhé kolo (`predtim`) umí ukázat i první.
  import { onMount } from 'svelte';
  import { radek } from '../../../lib/bloky';
  import { jsouMista, MIST, nactiStav, smazStav, soucet, ulozStav } from '../../../lib/trida-stav';
  import type { PrvekDruhu } from '../../../lib/vzorove-hodiny';
  import Pocitadlo from './Pocitadlo.svelte';
  interface Props { prvek: PrvekDruhu<'cara'> }
  let { prvek }: Props = $props();

  const NIKDO: number[] = Array(MIST).fill(0);
  let mista = $state<Record<string, number[]>>({});
  let drive = $state<Record<string, number[]> | null>(null);
  let srovnat = $state(false);
  /** která karta je na řadě; předchozí stojí pod ní */
  let i = $state(0);
  const karta = $derived(prvek.karty[i]);
  const ted = $derived(mista[karta.id] ?? NIKDO);
  const pred = $derived(drive?.[karta.id] ?? NIKDO);
  const nazvy = $derived([`Úplně u kraje ${prvek.vlevo}`, `Blíž ke kraji ${prvek.vlevo}`, 'Uprostřed', `Blíž ke kraji ${prvek.vpravo}`, `Úplně u kraje ${prvek.vpravo}`]);

  onMount(() => {
    mista = nactiStav(prvek.id, jsouMista) ?? {};
    // Po obnovení stránky pokračuje u poslední karty, ke které už něco zapsal.
    i = Math.max(0, prvek.karty.findLastIndex((k) => k.id in mista));
    if (prvek.predtim) drive = nactiStav(prvek.predtim, jsouMista);
  });

  function nastav(misto: number, n: number) {
    mista = { ...mista, [karta.id]: ted.map((x, j) => (j === misto ? n : x)) };
    ulozStav(prvek.id, mista);
  }
  function znovu() {
    mista = {};
    i = 0;
    srovnat = false;
    smazStav(prvek.id);
  }
</script>

{#snippet tecky(rada: number[], popis: string)}
  <span class="rada" role="img" aria-label={`${popis}: ${rada.map((n, j) => `${nazvy[j]} ${n}`).join(', ')}`}>
    {#each rada as n, j (j)}<span class="misto">{#each { length: n } as _, t (t)}<i></i>{/each}</span>{/each}
  </span>
{/snippet}

<p class="veta" aria-live="polite">{@html radek(karta.text)}</p>
<div class="cara">
  {#if srovnat}<p class="kolo">Poprvé</p>{@render tecky(pred, 'Poprvé stálo')}<p class="kolo">Teď</p>{/if}
  {@render tecky(ted, 'Stojí')}
  <p class="kraje"><span>{prvek.vlevo}</span><span>{prvek.vpravo}</span></p>
</div>
<ol class="pocty" aria-label="Kolik lidí kde stojí">
  {#each ted as n, j (j)}<li><Pocitadlo popis={nazvy[j]} {n} zmena={(x) => nastav(j, x)} /></li>{/each}
</ol>
<div class="blok__akce">
  {#if i < prvek.karty.length - 1}<button type="button" class="blok__tl blok__tl--hlavni" onclick={() => (i += 1)}>Další karta</button>{/if}
  {#if prvek.predtim && soucet(pred) > 0 && !srovnat}
    <button type="button" class="blok__tl blok__tl--hlavni" disabled={!soucet(ted)} onclick={() => (srovnat = true)}>Ukázat první kolo</button>
  {/if}
  <button type="button" class="blok__tl blok__tl--tiche" disabled={!i && !Object.keys(mista).length} onclick={znovu}>Začít znovu</button>
</div>
{#if i > 0}
  <ol class="drive" aria-label="Předchozí karty">
    {#each prvek.karty.slice(0, i) as k (k.id)}
      <li><p>{@html radek(k.text)}</p>{@render tecky(mista[k.id] ?? NIKDO, 'Stálo')}</li>
    {/each}
  </ol>
{/if}

<style>
  .drive { display: grid; gap: var(--s-3); margin: var(--s-5) 0 0; padding: var(--s-4) 0 0; border-top: 1px dashed var(--tuzka); list-style: none; }
  .drive p { margin: 0; font-size: var(--fs-listek); color: var(--ink-2); }
  .veta { margin: 0 0 var(--s-4); font-size: var(--fs-h2); line-height: 1.1; }
  .rada, .pocty { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: var(--s-2); }
  /* Tečka je člověk; stojí na čáře a řadí se nad sebe. */
  .misto { display: flex; flex-wrap: wrap-reverse; align-content: flex-start; justify-content: center; gap: 4px; min-height: calc(var(--meritko) * 14px); padding-bottom: 5px; }
  .cara .misto { min-height: calc(var(--meritko) * 56px); }
  .rada { border-bottom: 4px solid var(--ink); }
  .drive .rada { border-bottom: 1.5px solid var(--ink-3); }
  i { width: calc(var(--meritko) * 12px); height: calc(var(--meritko) * 12px); border-radius: 50%; background: var(--pp); }
  .drive i { width: calc(var(--meritko) * 8px); height: calc(var(--meritko) * 8px); }
  .kolo { margin: var(--s-3) 0 0; font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; }
  .kraje { display: flex; justify-content: space-between; gap: var(--s-4); margin: var(--s-2) 0 var(--s-4); font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 700; }
  .kraje span:last-child { text-align: right; }
  .pocty { margin: 0; padding: 0; list-style: none; }
  .pocty li { display: grid; justify-items: center; min-width: 0; }
  /* Pět počítadel vedle sebe se na telefon nevejde: číslo pak stojí mezi + a −. */
  @container (max-width: 800px) {
    .pocty :global(.pocitadlo) { flex-direction: column-reverse; }
    .pocty :global(.pocitadlo input) { width: 48px; border-inline: 0; border-block: 1.5px solid var(--linka); }
  }
</style>
