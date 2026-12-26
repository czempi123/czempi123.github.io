<script lang="ts">
  // Popiš, neukazuj: jeden z dvojice má na papíře předlohu, druhý kreslí podle jeho slov. Na plátně jsou fáze s časem
  // a předloha se ukáže až na požádání, když jsou obrázky hotové.
  import { radek } from '../../../lib/bloky';
  import { predloha } from '../../../lib/predlohy';
  import type { PrvekDruhu } from '../../../lib/vzorove-hodiny';
  import Casomira from './Casomira.svelte';
  interface Props { prvek: PrvekDruhu<'popis'> }
  let { prvek }: Props = $props();
  let i = $state(0);
  let ukazat = $state(false);
  const f = $derived(prvek.faze[i]);
  const p = $derived(predloha(prvek.predloha));
</script>

<ol aria-label="Kola">
  {#each prvek.faze as x, j (x.nazev)}
    <li><button type="button" class="vystouple" aria-pressed={j === i} onclick={() => (i = j)}>{x.nazev}</button></li>
  {/each}
</ol>
<p class="co" aria-live="polite">{@html radek(f.co)}</p>
<Casomira minut={f.minut} popis={f.nazev} />
<div class="blok__akce"><button type="button" class="blok__tl blok__tl--vedlejsi" aria-expanded={ukazat} onclick={() => (ukazat = !ukazat)}>{ukazat ? 'Schovat předlohu' : 'Ukázat předlohu'}</button></div>
{#if ukazat}<svg viewBox={p.viewBox} role="img" aria-label={p.popis}>{@html p.kresba}</svg>{/if}

<style>
  ol { display: flex; flex-wrap: wrap; gap: var(--s-3); margin: 0 0 var(--s-4); padding: 0; list-style: none; }
  ol button { min-height: 48px; padding: 10px 16px; font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; color: var(--ink); cursor: pointer; }
  .co { margin: 0; min-height: 3em; font-size: var(--fs-titulek); line-height: 1.35; }
  svg { display: block; width: min(100%, calc(var(--meritko) * 420px)); margin: var(--s-5) auto 0; padding: var(--s-4); background: var(--listek); color: var(--ink); }
</style>
