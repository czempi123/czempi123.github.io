<script lang="ts">
  // Hlasování třídy: jeden zapisuje, kolik rukou se zvedlo. Druhý hlas (`predtim`) umí ukázat vedle sebe i první;
  // ukáže ho až tlačítko, aby první výsledek druhý hlas nenapověděl. Neříká, kdo vyhrál.
  import { onMount } from 'svelte';
  import { radek } from '../../../lib/bloky';
  import { hlasu, jsouPocty, nactiStav, smazStav, soucet, ulozStav, type Pocty } from '../../../lib/trida-stav';
  import type { PrvekDruhu } from '../../../lib/vzorove-hodiny';
  import Pocitadlo from './Pocitadlo.svelte';
  interface Props { prvek: PrvekDruhu<'hlasovani'> }
  let { prvek }: Props = $props();

  let hlasy = $state<Pocty>({});
  let drive = $state<Pocty | null>(null);
  let srovnat = $state(false);

  onMount(() => {
    hlasy = nactiStav(prvek.id, jsouPocty) ?? {};
    if (prvek.predtim) drive = nactiStav(prvek.predtim, jsouPocty);
  });

  const n = (id: string, z: Pocty | null = hlasy) => z?.[id] ?? 0;
  const celkem = $derived(soucet(prvek.moznosti.map((m) => n(m.id))));
  const celkemDrive = $derived(soucet(prvek.moznosti.map((m) => n(m.id, drive))));
  const podil = (x: number, z: number) => (z ? `${(x / z) * 100}%` : '0%');

  function nastav(id: string, x: number) {
    hlasy = { ...hlasy, [id]: x };
    ulozStav(prvek.id, hlasy);
  }
  function znovu() {
    hlasy = {};
    srovnat = false;
    smazStav(prvek.id);
  }
</script>

<ul class="moznosti">
  {#each prvek.moznosti as m (m.id)}
    <li>
      <span class="text">{@html radek(m.text)}</span>
      <Pocitadlo popis={m.text} n={n(m.id)} zmena={(x) => nastav(m.id, x)} />
      <span class="pruh" aria-hidden="true"><span style:width={podil(n(m.id), celkem)}></span></span>
      {#if srovnat && drive}
        <span class="pruh pruh--drive" aria-hidden="true"><span style:width={podil(n(m.id, drive), celkemDrive)}></span></span>
        <span class="drive">Poprvé {hlasu(n(m.id, drive))}, teď {n(m.id)}.</span>
      {/if}
    </li>
  {/each}
</ul>
<div class="blok__akce">
  {#if prvek.predtim && celkemDrive > 0 && !srovnat}
    <button type="button" class="blok__tl blok__tl--hlavni" disabled={!celkem} onclick={() => (srovnat = true)}>Ukázat první hlas</button>
  {/if}
  <button type="button" class="blok__tl blok__tl--tiche" disabled={!celkem} onclick={znovu}>Začít znovu</button>
</div>
<p class="soucet" role="status">{celkem ? `Dohromady ${hlasu(celkem)}.` : 'Zapiš, kolik rukou se zvedlo.'}</p>

<style>
  .moznosti { display: grid; gap: var(--s-5); margin: 0; padding: 0; list-style: none; }
  li { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: var(--s-2) var(--s-4); }
  .text { font-size: var(--fs-titulek); line-height: 1.25; }
  .pruh { grid-column: 1 / -1; height: calc(var(--meritko) * 18px); box-shadow: inset 0 0 0 1px var(--tuzka); }
  .pruh > span { display: block; height: 100%; background: var(--pp); transition: width var(--d-odkryti, 300ms) ease-out; }
  .pruh--drive { height: calc(var(--meritko) * 10px); }
  .pruh--drive > span { background: repeating-linear-gradient(115deg, var(--ink-3) 0 2px, transparent 2px 7px); }
  .drive { grid-column: 1 / -1; font-family: var(--font-sans); font-size: var(--fs-ovladani); color: var(--ink-2); }
  .soucet { margin: var(--s-3) 0 0; font-family: var(--font-sans); font-size: var(--fs-ovladani); color: var(--ink-2); }
</style>
