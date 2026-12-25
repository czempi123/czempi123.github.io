<script lang="ts">
  // Žebřík „A proč?“: pod vybranou větou přibývá příčka za každou odpověď. Odpověď jde zapsat pár slovy, nebo jen říct.
  // Když už třída dál nemůže, vybere, kde se zastavila. Žebříky ke všem větám zůstanou, ať jde porovnat jejich konce.
  import { onMount, tick } from 'svelte';
  import { radek } from '../../../lib/bloky';
  import { jsouZebriky, nactiStav, smazStav, ulozStav, type StavZebriku } from '../../../lib/trida-stav';
  import type { PrvekDruhu } from '../../../lib/vzorove-hodiny';
  interface Props { prvek: PrvekDruhu<'zebrik'> }
  let { prvek }: Props = $props();

  const PRAZDNY: StavZebriku = { odpovedi: [] };
  /** kolik příček musí být, než jde říct, že dál to nejde */
  const NEJMIN = 2;
  let i = $state(0);
  let stav = $state<Record<string, StavZebriku>>({});
  let konci = $state(false);
  let priciky = $state<HTMLElement>();
  const zacatek = $derived(prvek.zacatky[i]);
  const z = $derived(stav[zacatek.id] ?? PRAZDNY);
  const plny = $derived(z.odpovedi.length >= prvek.nejvic);
  const ukazKonce = $derived(konci || plny || !!z.konec);

  onMount(() => (stav = nactiStav(prvek.id, jsouZebriky) ?? {}));

  function uloz(novy: StavZebriku) {
    stav = { ...stav, [zacatek.id]: novy };
    ulozStav(prvek.id, stav);
  }
  function vyber(j: number) {
    i = j;
    konci = false;
  }
  async function dal() {
    konci = false;
    uloz({ odpovedi: [...z.odpovedi, ''] });
    await tick();
    const pole = priciky?.querySelector<HTMLInputElement>('li:last-child input');
    pole?.focus({ preventScroll: true });
    pole?.scrollIntoView({ block: 'nearest' });
  }
  function znovu() {
    stav = {};
    konci = false;
    smazStav(prvek.id);
  }
</script>

{#if prvek.zacatky.length > 1}
  <ul class="zacatky" aria-label="Kde začít">
    {#each prvek.zacatky as x, j (x.id)}
      <li><button type="button" class="vystouple" aria-pressed={j === i} onclick={() => vyber(j)}>{x.text}</button></li>
    {/each}
  </ul>
{/if}
<div class="zebrik">
  <p class="veta" aria-live="polite">{@html radek(zacatek.text)}</p>
  <ol bind:this={priciky}>
    {#each z.odpovedi as o, j (`${zacatek.id}-${j}`)}
      <li>
        <span class="proc">A proč?</span>
        <input type="text" maxlength="60" aria-label={`Odpověď na ${j + 1}. proč`} placeholder="Protože…" value={o}
          onchange={(e) => uloz({ ...z, odpovedi: z.odpovedi.map((p, k) => (k === j ? e.currentTarget.value : p)) })} />
      </li>
    {/each}
  </ol>
</div>
{#if ukazKonce}
  <fieldset>
    <legend>Kde jste se zastavili?</legend>
    <div class="konce">
      {#each prvek.konce as k (k.id)}
        <button type="button" class="vystouple" aria-pressed={z.konec === k.id} onclick={() => uloz({ ...z, konec: k.id })}>{k.text}</button>
      {/each}
    </div>
  </fieldset>
{/if}
{#if z.konec}<p class="zaver" role="status">{@html radek(prvek.zaver)}</p>{/if}
<div class="blok__akce">
  {#if !plny && !z.konec}<button type="button" class="blok__tl blok__tl--hlavni" onclick={dal}>A proč?</button>{/if}
  {#if !ukazKonce && z.odpovedi.length >= NEJMIN}<button type="button" class="blok__tl blok__tl--vedlejsi" onclick={() => (konci = true)}>Dál už to nejde</button>{/if}
  <button type="button" class="blok__tl blok__tl--tiche" disabled={!Object.keys(stav).length} onclick={znovu}>Začít znovu</button>
</div>

<style>
  .zacatky, .konce { display: flex; flex-wrap: wrap; gap: var(--s-3); margin: 0; padding: 0; list-style: none; }
  .zacatky { margin-bottom: var(--s-5); }
  :is(.zacatky, .konce) button { min-height: 48px; padding: 10px 16px; text-align: left; font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; color: var(--ink); cursor: pointer; }
  .veta { margin: 0; font-size: var(--fs-h2); line-height: 1.1; }
  /* Dvě štěřiny po stranách, každá odpověď je příčka mezi nimi. */
  ol { margin: var(--s-4) 0 0; padding: 0; list-style: none; border-inline: 6px solid var(--pp); }
  ol:empty { display: none; }
  li { min-width: 0; }
  ol li { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: var(--s-3) var(--s-4); padding: var(--s-2) var(--s-4); border-bottom: 6px solid var(--pp); }
  .proc { font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 700; color: var(--ink-2); }
  input { width: 100%; min-height: 48px; padding: 0; border: 0; background: transparent; color: var(--ink); font-family: var(--font-serif); font-size: var(--fs-titulek); }
  input::placeholder { color: var(--ink-3); opacity: 1; }
  input:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
  fieldset { min-width: 0; margin: var(--s-5) 0 0; padding: 0; border: 0; }
  legend { margin-bottom: var(--s-3); padding: 0; font-size: var(--fs-titulek); font-weight: 600; }
  .zaver { margin: var(--s-5) 0 0; font-size: var(--fs-titulek); line-height: 1.35; }
  @container (max-width: 480px) { ol li { grid-template-columns: minmax(0, 1fr); gap: 0; } }
</style>
