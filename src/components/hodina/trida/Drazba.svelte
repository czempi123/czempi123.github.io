<script lang="ts">
  // Dražba důvodů: skupiny mají na papíře stejně mincí a přihazují na důvody, které jdou na řadu po jednom. Na plátně se zapíše
  // jen cena, ne kupec: nikdo tu nevyhrává. Co byl který důvod zač, se odkrývá po jednom až po prodeji posledního.
  import { onMount, tick } from 'svelte';
  import { radek } from '../../../lib/bloky';
  import { jsouPocty, nactiStav, smazStav, ulozStav, type Pocty } from '../../../lib/trida-stav';
  import type { PrvekDruhu } from '../../../lib/vzorove-hodiny';
  import Pocitadlo from './Pocitadlo.svelte';
  interface Props { prvek: PrvekDruhu<'drazba'> }
  let { prvek }: Props = $props();

  let ceny = $state<Pocty>({});
  /** který důvod se draží; rovná se počtu důvodů, když je prodáno všechno */
  let kde = $state(0);
  /** kolik koupených důvodů už je odkrytých */
  let odkryto = $state(0);
  let seznam = $state<HTMLElement>();
  const n = $derived(prvek.duvody.length);
  const prodano = $derived(kde >= n);
  const videt = $derived(prvek.duvody.slice(0, kde));
  const nejvic = $derived(Math.max(1, ...prvek.duvody.map((d) => ceny[d.id] ?? 0)));

  onMount(() => {
    const s = nactiStav(prvek.id, jsouPocty);
    if (!s) return;
    const { kde: k = 0, odkryto: o = 0, ...zbytek } = s;
    kde = Math.min(n, k);
    odkryto = Math.min(n, o);
    ceny = zbytek;
  });
  const uloz = () => ulozStav(prvek.id, { ...ceny, kde, odkryto });
  function nastav(id: string, x: number) {
    ceny = { ...ceny, [id]: x };
    uloz();
  }
  function dal() {
    kde += 1;
    uloz();
  }
  async function odkryj() {
    odkryto += 1;
    uloz();
    await tick();
    const li = seznam?.children[odkryto - 1] as HTMLElement | undefined;
    li?.focus({ preventScroll: true });
    // na plátně musí být vidět všechny důvody najednou, jinak se nedá říct, za který padlo nejvíc
    if (document.documentElement.classList.contains('promitani')) seznam?.scrollIntoView({ block: 'start' });
    else li?.scrollIntoView({ block: 'nearest' });
  }
  function znovu() {
    ceny = {};
    kde = 0;
    odkryto = 0;
    smazStav(prvek.id);
  }
</script>

{#if !prodano}
  <div class="drazi" aria-live="polite">
    <p class="poradi">Důvod {kde + 1} z {n}</p>
    <p class="veta">{@html radek(prvek.duvody[kde].text)}</p>
  </div>
  <div class="cena"><span>Prodáno za</span><Pocitadlo popis={`Cena důvodu ${kde + 1}`} n={ceny[prvek.duvody[kde].id] ?? 0} zmena={(x) => nastav(prvek.duvody[kde].id, x)} /></div>
{/if}
{#if kde > 0}
  <ol class="koupeno" class:koupeno--konec={prodano} aria-label="Prodané důvody" bind:this={seznam}>
    {#each videt as d, i (d.id)}
      <li tabindex="-1" class:nova={i === odkryto - 1}>
        <p>{@html radek(d.text)}</p>
        <b class="kolik">{ceny[d.id] ?? 0}<span class="vizualne-skryte"> mincí</span></b>
        <span class="pruh" aria-hidden="true"><span style:width={`${((ceny[d.id] ?? 0) / nejvic) * 100}%`}></span></span>
        {#if i < odkryto}<strong class="zac">{d.odhaleni}</strong>{#if i === odkryto - 1}<p class="vyznam">{@html radek(d.vyznam)}</p>{/if}{/if}
      </li>
    {/each}
  </ol>
{/if}
{#if odkryto >= n}<p class="zaver" role="status">{@html radek(prvek.zaver)}</p>{/if}
<div class="blok__akce">
  {#if !prodano}
    <button type="button" class="blok__tl blok__tl--hlavni" onclick={dal}>{kde === n - 1 ? 'Konec dražby' : 'Další důvod'}</button>
  {:else if odkryto < n}
    <button type="button" class="blok__tl blok__tl--hlavni" onclick={odkryj}>{odkryto ? 'Odkrýt další' : 'Co jste koupili'}</button>
  {/if}
  <button type="button" class="blok__tl blok__tl--tiche" disabled={!kde && !Object.keys(ceny).length} onclick={znovu}>Začít znovu</button>
</div>

<style>
  .poradi { margin: 0 0 var(--s-2); font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; color: var(--ink-2); }
  .veta { margin: 0; font-size: var(--fs-h2); line-height: 1.1; }
  .cena { display: flex; align-items: center; gap: var(--s-3); margin-top: var(--s-4); font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; }
  .koupeno { margin: var(--s-5) 0 0; padding: 0; list-style: none; }
  .koupeno--konec { margin-top: 0; }
  li { display: grid; grid-template-columns: minmax(0, 1fr) minmax(90px, 26%) 2.5ch; align-items: center; gap: 0 var(--s-4); padding: var(--s-2) 0; border-top: 1px solid var(--linka); }
  li:focus { outline: none; }
  li:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
  li p { margin: 0; font-size: var(--fs-listek); line-height: 1.35; }
  .kolik { grid-column: 3; grid-row: 1; text-align: right; font-family: var(--font-sans); font-size: var(--fs-ovladani-l); font-variant-numeric: tabular-nums; }
  .pruh { grid-column: 2; grid-row: 1; height: calc(var(--meritko) * 12px); box-shadow: inset 0 0 0 1px var(--linka); }
  .pruh > span { display: block; height: 100%; background: var(--pp); transition: width var(--d-odkryti, 300ms) ease-out; }
  .zac, .vyznam { grid-column: 1 / -1; }
  .zac { font-family: var(--font-sans); font-size: var(--fs-ovladani); }
  .vyznam { color: var(--ink-2); }
  .nova { padding-inline: var(--s-3); background: var(--listek); }
  .zaver { margin: var(--s-4) 0 0; font-size: var(--fs-titulek); line-height: 1.35; }
  /* na široké desce stojí jméno v řádku s větou, aby se šest důvodů vešlo na projektor */
  @container (min-width: 820px) {
    .koupeno--konec li { grid-template-columns: minmax(0, 1fr) 10em minmax(90px, 20%) 2.5ch; }
    .koupeno--konec .zac { grid-column: 2; grid-row: 1; }
    .koupeno--konec .pruh { grid-column: 3; }
    .koupeno--konec .kolik { grid-column: 4; }
  }
  @container (max-width: 480px) { li { grid-template-columns: minmax(0, 1fr) 2.5ch; } .kolik { grid-column: 2; } .pruh { grid-column: 1 / -1; grid-row: 2; } }
</style>
