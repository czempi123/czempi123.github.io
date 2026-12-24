<script lang="ts">
  // Počítadlo hlasů: − číslo +. Číslo jde i napsat (třicet hlasů se nenaťuká). Použití: <Pocitadlo popis="Uteču" bind:n />
  import { NEJVIC, pocet } from '../../../lib/trida-stav';
  interface Props { popis: string; n: number; zmena: (n: number) => void }
  let { popis, n, zmena }: Props = $props();
</script>

<span class="pocitadlo">
  <button type="button" aria-label={`Ubrat: ${popis}`} disabled={n <= 0} onclick={() => zmena(pocet(n - 1))}>−</button>
  <input type="text" inputmode="numeric" maxlength="2" aria-label={`Počet: ${popis}`} value={n}
    onfocus={(e) => e.currentTarget.select()} onchange={(e) => { const v = pocet(e.currentTarget.value); e.currentTarget.value = String(v); zmena(v); }} />
  <button type="button" aria-label={`Přidat: ${popis}`} disabled={n >= NEJVIC} onclick={() => zmena(pocet(n + 1))}>+</button>
</span>

<style>
  .pocitadlo { display: inline-flex; align-items: stretch; background: var(--list); box-shadow: inset 0 0 0 1.5px var(--ink); }
  button, input { min-height: 48px; border: 0; background: transparent; color: var(--ink); font-family: var(--font-sans); font-weight: 700; font-size: var(--fs-ovladani-l); text-align: center; }
  button { width: 48px; cursor: pointer; font-size: var(--fs-h3); line-height: 1; }
  button:disabled { color: var(--ink-3); cursor: not-allowed; }
  @media (hover: hover) { button:not(:disabled):hover { background: color-mix(in srgb, var(--pp) 15%, var(--list)); } }
  button:active:not(:disabled) { background: color-mix(in srgb, var(--pp) 28%, var(--list)); }
  input { width: calc(var(--meritko) * 44px); padding: 0; border-inline: 1.5px solid var(--linka); font-variant-numeric: tabular-nums; }
  :is(button, input):focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
</style>
