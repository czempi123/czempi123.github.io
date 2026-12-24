<script lang="ts">
  // Role ve dvojici: fáze rozmluvy s časomírou a dvě karty s důvody. Karty má třída na papíře (listy pro studenty),
  // na plátně jsou schované, dokud si o ně učitel neřekne.
  import { radek } from '../../../lib/bloky';
  import type { PrvekDruhu } from '../../../lib/vzorove-hodiny';
  import Casomira from './Casomira.svelte';
  interface Props { prvek: PrvekDruhu<'role'> }
  let { prvek }: Props = $props();
  let i = $state(0);
  let karty = $state(false);
  const f = $derived(prvek.faze[i]);
</script>

<div class="faze">
  <ol aria-label="Fáze rozmluvy">
    {#each prvek.faze as x, j (x.nazev)}
      <li><button type="button" class="vystouple" aria-current={j === i ? 'step' : undefined} aria-pressed={j === i} onclick={() => (i = j)}>{x.nazev}</button></li>
    {/each}
  </ol>
  <p class="co" aria-live="polite">{@html radek(f.co)}</p>
  <Casomira minut={f.minut} popis={f.nazev} />
</div>
<div class="blok__akce"><button type="button" class="blok__tl blok__tl--vedlejsi" aria-expanded={karty} onclick={() => (karty = !karty)}>{karty ? 'Schovat karty rolí' : 'Ukázat karty rolí'}</button></div>
{#if karty}<div class="karty">
  {#each prvek.strany as s (s.id)}
    <section class="karta-role" aria-label={s.jmeno}>
      <h3>{s.jmeno}</h3>
      <p>{@html radek(s.veta)}</p>
      <ul>{#each s.duvody as d (d)}<li>{@html radek(d)}</li>{/each}</ul>
    </section>
  {/each}
</div>{/if}

<style>
  .faze ol { display: flex; flex-wrap: wrap; gap: var(--s-3); margin: 0 0 var(--s-4); padding: 0; list-style: none; }
  .faze button { min-height: 48px; padding: 10px 16px; font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; color: var(--ink); cursor: pointer; }
  .co { margin: 0; min-height: 3em; font-size: var(--fs-titulek); line-height: 1.35; }
  .karty { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, calc(var(--meritko) * 260px)), 1fr)); gap: var(--s-4); margin-top: var(--s-5); }
  .karta-role { padding: var(--s-4) var(--s-5); background: var(--listek); border-top: 6px solid var(--pp); }
  .karta-role h3 { margin: 0 0 var(--s-2); font-size: var(--fs-h3); line-height: 1.15; }
  .karta-role p { margin: 0 0 var(--s-3); font-size: var(--fs-listek); color: var(--ink-2); }
  .karta-role ul { display: grid; gap: var(--s-2); margin: 0; padding-left: 1.1em; font-size: var(--fs-listek); line-height: 1.4; }
</style>
