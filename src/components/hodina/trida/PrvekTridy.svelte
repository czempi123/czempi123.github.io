<script lang="ts">
  // Prvek vzorové hodiny pro celou třídu: rám bloku (nadtitulek, název, situace, otázka) a v něm jeden z třinácti druhů.
  // Obsah je v src/content/hodiny/<slug>.yaml › prvky. Použití: <PrvekTridy client:load prvek={p} obdobi={1} />
  import { radek } from '../../../lib/bloky';
  import { NADTITULKY_PRVKU, type PrvekProTridu } from '../../../lib/vzorove-hodiny';
  import BlokHlava from '../../ostrovy/BlokHlava.svelte';
  import Hlasovani from './Hlasovani.svelte';
  import Stopy from './Stopy.svelte';
  import Role from './Role.svelte';
  import Prsty from './Prsty.svelte';
  import Stoj from './Stoj.svelte';
  import Vyklad from './Vyklad.svelte';
  import Listek from './Listek.svelte';
  import Zebrik from './Zebrik.svelte';
  import Cara from './Cara.svelte';
  import Popis from './Popis.svelte';
  import Dopis from './Dopis.svelte';
  import Drazba from './Drazba.svelte';
  import Prouzek from './Prouzek.svelte';
  interface Props { prvek: PrvekProTridu; obdobi: number }
  let { prvek, obdobi }: Props = $props();
</script>

<section class={`blok obdobi-${obdobi}`} id={prvek.id} aria-labelledby={`${prvek.id}-otazka`}>
  <BlokHlava nadtitulek={NADTITULKY_PRVKU[prvek.druh]} nazev={prvek.nazev} />
  {#if 'situace' in prvek && prvek.situace}<p class="blok__scena" data-cast="scena">{@html radek(prvek.situace)}</p>{/if}
  <h2 class="blok__otazka t-h3" id={`${prvek.id}-otazka`} data-cast="otazka">{@html radek(prvek.otazka)}</h2>
  {#if prvek.druh === 'hlasovani'}<Hlasovani {prvek} />
  {:else if prvek.druh === 'stopy'}<Stopy {prvek} />
  {:else if prvek.druh === 'role'}<Role {prvek} />
  {:else if prvek.druh === 'prsty'}<Prsty {prvek} />
  {:else if prvek.druh === 'stoj'}<Stoj {prvek} />
  {:else if prvek.druh === 'vyklad'}<Vyklad {prvek} />
  {:else if prvek.druh === 'zebrik'}<Zebrik {prvek} />
  {:else if prvek.druh === 'cara'}<Cara {prvek} />
  {:else if prvek.druh === 'popis'}<Popis {prvek} />
  {:else if prvek.druh === 'dopis'}<Dopis {prvek} />
  {:else if prvek.druh === 'drazba'}<Drazba {prvek} />
  {:else if prvek.druh === 'prouzek'}<Prouzek {prvek} />
  {:else}<Listek {prvek} />{/if}
</section>
