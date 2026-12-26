<script lang="ts">
  // Opora výkladu: krátké body, které učitel odkrývá, jak vypráví. Víc na plátně není, vypráví učitel; co k bodu říct,
  // má jen v plánu hodiny (pole `ucitel` do prohlížeče studenta nejde).
  import { radek } from '../../../lib/bloky';
  import type { PrvekProTridu } from '../../../lib/vzorove-hodiny';
  interface Props { prvek: PrvekProTridu<'vyklad'> }
  let { prvek }: Props = $props();
  let kolik = $state(1);
  const konec = $derived(kolik >= prvek.body.length);
</script>

<ol aria-live="polite">
  {#each prvek.body.slice(0, kolik) as b, i (b)}<li class:nova={i === kolik - 1}>{@html radek(b)}</li>{/each}
</ol>
<div class="blok__akce">
  <button type="button" class="blok__tl blok__tl--hlavni" disabled={konec} onclick={() => (kolik += 1)}>Další bod</button>
  <button type="button" class="blok__tl blok__tl--tiche" disabled={kolik === 1} onclick={() => (kolik = 1)}>Začít znovu</button>
</div>

<style>
  ol { display: grid; gap: var(--s-4); margin: 0; padding: 0; list-style: none; }
  li { padding-left: var(--s-4); border-left: 6px solid var(--linka); font-size: var(--fs-h3); line-height: 1.2; color: var(--ink-2); }
  :global(html.promitani) li { font-size: var(--fs-h2); }
  .nova { border-left-color: var(--pp); color: var(--ink); }
</style>
