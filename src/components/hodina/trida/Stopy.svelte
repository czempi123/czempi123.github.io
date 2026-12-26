<script lang="ts">
  // Stopy: třída smí otevřít jen několik z nabízených stop, a tak se musí shodnout, která by zprávu nejspíš vyvrátila.
  // Po poslední se u otevřených ukáže, co nález znamená; ostatní zůstanou zavřené, dokud je někdo neodkryje.
  import { onMount, tick } from 'svelte';
  import { radek } from '../../../lib/bloky';
  import { jeSeznam, nactiStav, smazStav, ulozStav } from '../../../lib/trida-stav';
  import type { PrvekDruhu } from '../../../lib/vzorove-hodiny';
  interface Props { prvek: PrvekDruhu<'stopy'> }
  let { prvek }: Props = $props();

  let otevrene = $state<string[]>([]);
  let vse = $state(false);
  let oblast = $state<HTMLElement>();
  const zbyva = $derived(Math.max(0, prvek.kolik - otevrene.length));
  const konec = $derived(zbyva === 0);

  onMount(() => (otevrene = (nactiStav(prvek.id, jeSeznam) ?? []).filter((id) => prvek.stopy.some((s) => s.id === id)).slice(0, prvek.kolik)));

  async function otevri(id: string) {
    if (konec || otevrene.includes(id)) return;
    otevrene = [...otevrene, id];
    ulozStav(prvek.id, otevrene);
    await tick();
    oblast?.querySelector<HTMLElement>(`[data-stopa="${id}"]`)?.focus();
  }
  function znovu() {
    otevrene = [];
    vse = false;
    smazStav(prvek.id);
  }
</script>

<blockquote class="zprava"><p>{@html radek(prvek.zprava)}</p></blockquote>
<p class="kolik" role="status">{konec ? 'Víc stop otevřít nejde. Co z nich plyne?' : `Můžete otevřít ještě ${zbyva === 1 ? 'jednu stopu' : zbyva < 5 ? `${zbyva} stopy` : `${zbyva} stop`}.`}</p>
<ol class="stopy" bind:this={oblast}>
  {#each prvek.stopy as s (s.id)}
    {@const je = otevrene.includes(s.id)}
    <li>
      {#if je || vse}
        <div class="stopa stopa--otevrena" tabindex="-1" data-stopa={s.id}>
          <p class="otazka">{@html radek(s.otazka)}</p>
          <p class="odpoved">{@html radek(s.odpoved)}</p>
          {#if konec}<p class="vyznam">{@html radek(s.vyznam)}</p>{/if}
        </div>
      {:else}
        <button type="button" class="stopa vystouple" disabled={konec} onclick={() => otevri(s.id)}>
          <span class="otazka">{@html radek(s.otazka)}</span>
          <span class="stitek">{konec ? 'Zůstala zavřená' : 'Otevřít stopu'}</span>
        </button>
      {/if}
    </li>
  {/each}
</ol>
{#if konec}<p class="zaver">{@html radek(prvek.zaver)}</p>{/if}
<div class="blok__akce">
  {#if konec && !vse}<button type="button" class="blok__tl blok__tl--vedlejsi" onclick={() => (vse = true)}>Ukázat i zavřené</button>{/if}
  <button type="button" class="blok__tl blok__tl--tiche" disabled={!otevrene.length} onclick={znovu}>Začít znovu</button>
</div>

<style>
  .zprava { max-width: 34em; margin: 0 0 var(--s-5); padding: var(--s-4) var(--s-5); border-radius: 18px 18px 18px 3px; background: color-mix(in srgb, var(--pp) 14%, var(--list)); font-family: var(--font-sans); font-size: var(--fs-ovladani-l); line-height: 1.5; }
  .zprava p { margin: 0; }
  .kolik { margin: 0 0 var(--s-4); font-family: var(--font-sans); font-size: var(--fs-ovladani-l); font-weight: 600; }
  .stopy { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, calc(var(--meritko) * 240px)), 1fr)); gap: var(--s-4); margin: 0; padding: 0; list-style: none; }
  li { display: grid; }
  .stopa { display: flex; flex-direction: column; justify-content: space-between; gap: var(--s-3); width: 100%; min-height: calc(var(--meritko) * 120px); padding: var(--s-4); text-align: left; color: var(--ink); }
  button.stopa { cursor: pointer; }
  button.stopa:disabled { cursor: not-allowed; }
  .stopa--otevrena { justify-content: flex-start; background: var(--listek); border-top: 6px solid var(--pp); }
  .stopa--otevrena:focus { outline: none; }
  .stopa--otevrena:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
  .stopa p { margin: 0; }
  .otazka { font-size: var(--fs-listek); line-height: 1.35; font-weight: 600; }
  .stopa--otevrena .otazka { font-family: var(--font-sans); font-size: var(--fs-ovladani); color: var(--ink-2); }
  .odpoved { font-size: var(--fs-titulek); line-height: 1.3; }
  .vyznam { padding-top: var(--s-3); border-top: 1px dashed var(--tuzka); font-size: var(--fs-listek); line-height: 1.5; }
  .stitek { align-self: flex-start; padding: 6px 12px; background: var(--ink); color: var(--na-inkoustu); font-family: var(--font-sans); font-size: var(--fs-drobny); font-weight: 600; }
  button:disabled .stitek { background: transparent; color: var(--ink-3); padding-inline: 0; }
  .zaver { margin: var(--s-5) 0 0; font-size: var(--fs-titulek); line-height: 1.35; }
</style>
