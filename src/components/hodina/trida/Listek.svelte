<script lang="ts">
  // Lístek na odchod: začátky vět, které každý dopíše na papír, a čas. V prohlížeči se nic nepíše ani neukládá.
  import { radek } from '../../../lib/bloky';
  import type { PrvekDruhu } from '../../../lib/vzorove-hodiny';
  import Casomira from './Casomira.svelte';
  interface Props { prvek: PrvekDruhu<'listek'> }
  let { prvek }: Props = $props();
</script>

<ul>{#each prvek.vety as v (v)}<li>{@html radek(v)}</li>{/each}</ul>
<Casomira minut={prvek.minut} popis={prvek.nazev} />

<style>
  ul { display: grid; gap: var(--s-4); margin: 0 0 var(--s-5); padding: 0; list-style: none; }
  li { padding-bottom: var(--s-3); border-bottom: 1.5px solid var(--tuzka); font-size: var(--fs-h3); line-height: 1.25; }
</style>
