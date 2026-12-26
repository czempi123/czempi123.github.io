<script lang="ts">
  // Den na proužku: každý má na papíře 24 okének, jedno za hodinu včerejška, a krok za krokem z něj odtrhává, co mu vzalo něco
  // jiného. Na plátně se trhá vymyšlený den (`hodin`), aby bylo vidět, co dělat; počty třídy se nikam nezapisují.
  import { radek } from '../../../lib/bloky';
  import { HODIN, hodinSlovy } from '../../../lib/presypaci';
  import type { PrvekDruhu } from '../../../lib/vzorove-hodiny';
  interface Props { prvek: PrvekDruhu<'prouzek'> }
  let { prvek }: Props = $props();

  /** kolik částí je odtržených */
  let kolik = $state(0);
  const konec = $derived(kolik >= prvek.casti.length);
  const zbyva = $derived(HODIN - prvek.casti.slice(0, kolik).reduce((s, c) => s + c.hodin, 0));
  const zustane = $derived(HODIN - prvek.casti.reduce((s, c) => s + c.hodin, 0));
  const popis = $derived(`Proužek vymyšleného dne. ${kolik ? `Odtrženo: ${prvek.casti.slice(0, kolik).map((c) => `${c.nazev} ${hodinSlovy(c.hodin)}`).join(', ')}. ` : ''}V ruce zůstává ${hodinSlovy(zbyva)}.`);
</script>

<p class="krok" aria-live="polite">
  {#if kolik}<strong>{prvek.casti[kolik - 1].nazev}</strong> {@html radek(prvek.casti[kolik - 1].co)}{:else}<strong>Celý den</strong> Drž proužek v ruce. Zatím nic netrhej.{/if}
</p>
<div class="pas" role="img" aria-label={popis}>
  {#each prvek.casti as c, i (c.id)}
    <span class="cast" class:odtrzena={i < kolik} style:flex={c.hodin}>
      <span class="okenka">{#each { length: c.hodin } as _, j (j)}<i></i>{/each}</span>
      <span class="jmeno">{i < kolik ? c.nazev : ''}</span>
    </span>
  {/each}
  <span class="cast cast--moje" class:zustala={konec} style:flex={zustane}>
    <span class="okenka">{#each { length: zustane } as _, j (j)}<i></i>{/each}</span>
    <span class="jmeno">{konec ? prvek.zustane : ''}</span>
  </span>
</div>
{#if !konec}<p class="priklad">Na plátně je vymyšlený den. V ruce mu zůstává {hodinSlovy(zbyva)}.</p>{:else}<p class="zaver" role="status">{@html radek(prvek.zaver)}</p>{/if}
<div class="blok__akce">
  {#if !konec}<button type="button" class="blok__tl blok__tl--hlavni" onclick={() => (kolik += 1)}>Odtrhnout: {prvek.casti[kolik].nazev}</button>{/if}
  <button type="button" class="blok__tl blok__tl--tiche" disabled={!kolik} onclick={() => (kolik = 0)}>Začít znovu</button>
</div>

<style>
  .krok { margin: 0; min-height: 2.7em; font-size: var(--fs-titulek); line-height: 1.35; }
  .krok strong { display: block; font-size: var(--fs-h2); font-weight: 500; line-height: 1.1; }
  .pas { display: flex; margin: var(--s-5) 0 0; padding-bottom: calc(var(--meritko) * 14px); }
  .cast { min-width: 0; transition: transform var(--d-odkryti, 300ms) ease-out; }
  .okenka { display: flex; height: calc(var(--meritko) * 52px); background: var(--listek); border-block: 1.5px solid var(--ink); }
  /* Celý proužek nesmí prozradit, kde se bude trhat: mezi částmi je stejná linka jako mezi okénky. */
  .cast:first-child .okenka { border-left: 1.5px solid var(--ink); }
  .cast:last-child .okenka { border-right: 1.5px solid var(--ink); }
  .cast + .cast .okenka { border-left: 1px solid var(--tuzka); }
  i { flex: 1; }
  i + i { border-left: 1px solid var(--tuzka); }
  .jmeno { display: block; min-height: 2.4em; padding: var(--s-2) 2px 0; font-family: var(--font-sans); font-size: var(--fs-drobny); font-weight: 600; line-height: 1.2; }
  .odtrzena { transform: translateY(calc(var(--meritko) * 14px)) rotate(calc(-1deg * var(--natoceni))); }
  .odtrzena .okenka { background: repeating-linear-gradient(115deg, var(--ink-3) 0 1px, transparent 1px 7px); border-color: var(--tuzka); }
  .odtrzena .jmeno { color: var(--ink-2); }
  .zustala .okenka { background: var(--pp); }
  .priklad { margin: var(--s-3) 0 0; font-family: var(--font-sans); font-size: var(--fs-ovladani); color: var(--ink-2); }
  .zaver { margin: var(--s-4) 0 0; font-size: var(--fs-titulek); line-height: 1.35; }
</style>
