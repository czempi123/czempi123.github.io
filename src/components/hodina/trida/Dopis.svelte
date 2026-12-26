<script lang="ts">
  // Dopis sám sobě: na plátně oslovení, začátky vět a čas; píše se na papír z listů pro studenty. Nic se neukládá.
  import { radek } from '../../../lib/bloky';
  import type { PrvekDruhu } from '../../../lib/vzorove-hodiny';
  import Casomira from './Casomira.svelte';
  interface Props { prvek: PrvekDruhu<'dopis'> }
  let { prvek }: Props = $props();
</script>

<div class="papir">
  <p class="osloveni">{@html radek(prvek.osloveni)}</p>
  <ul>{#each prvek.vety as v (v)}<li>{@html radek(v)}</li>{/each}</ul>
  <p class="otevrit">{@html radek(prvek.otevrit)}</p>
</div>
<Casomira minut={prvek.minut} popis={prvek.nazev} />

<style>
  .papir { padding: var(--s-4) var(--s-5); background: var(--listek); }
  .osloveni { margin: 0 0 var(--s-3); font-size: var(--fs-h3); line-height: 1.2; }
  ul { display: grid; gap: var(--s-3); margin: 0; padding: 0; list-style: none; }
  li { padding-bottom: var(--s-2); border-bottom: 1.5px solid var(--tuzka); font-size: var(--fs-titulek); line-height: 1.25; }
  .otevrit { margin: var(--s-3) 0 0; font-family: var(--font-sans); font-size: var(--fs-ovladani-l); font-weight: 600; }
</style>
