<script lang="ts">
  // Časomíra pro práci ve dvojici a psaní: velké číslo, spustit, zastavit, přidat minutu. Běží podle hodin počítače,
  // ne podle počtu tiků, takže nezpomalí v jiné kartě. Konec řekne slovem, nebliká a nepípá.
  import { onDestroy } from 'svelte';
  import { minuty } from '../../../lib/trida-stav';
  interface Props { minut: number; popis: string }
  let { minut, popis }: Props = $props();

  let zbyva = $state(0);
  let konec = $state<number | null>(null);
  let hotovo = $state(false);
  let tik: ReturnType<typeof setInterval> | undefined;

  // Jiná fáze (jiný popis nebo délka) začíná od svého času.
  $effect(() => {
    void popis;
    zastav();
    zbyva = minut * 60;
    hotovo = false;
  });
  onDestroy(() => clearInterval(tik));

  function zastav() {
    clearInterval(tik);
    konec = null;
  }
  function prepocitej() {
    if (konec === null) return;
    zbyva = Math.max(0, Math.round((konec - Date.now()) / 1000));
    if (zbyva === 0) {
      zastav();
      hotovo = true;
    }
  }
  function prepni() {
    if (konec !== null) return zastav();
    if (zbyva === 0) zbyva = minut * 60;
    hotovo = false;
    konec = Date.now() + zbyva * 1000;
    tik = setInterval(prepocitej, 250);
  }
  function pridej() {
    zbyva += 60;
    hotovo = false;
    if (konec !== null) konec += 60_000;
  }
</script>

<div class="casomira">
  <p class="cas" class:konec={hotovo} role="timer" aria-label={`Zbývá, ${popis}`}>{minuty(zbyva)}</p>
  <div class="tl">
    <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={prepni}>{konec !== null ? 'Zastavit' : hotovo ? 'Spustit znovu' : 'Spustit čas'}</button>
    <button type="button" class="blok__tl blok__tl--tiche" onclick={pridej}>Přidat minutu</button>
  </div>
  <p class="zprava" role="status">{hotovo ? 'Čas vypršel. Dořekněte větu.' : ''}</p>
</div>

<style>
  .casomira { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-3) var(--s-5); margin-top: var(--s-4); }
  .cas { margin: 0; min-width: 4ch; font-family: var(--font-serif); font-size: var(--fs-h1); line-height: 1; font-variant-numeric: tabular-nums; }
  .konec { text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 8px; text-decoration-color: var(--cervena-tuzka); }
  .tl { display: flex; flex-wrap: wrap; gap: var(--s-3); }
  .zprava { flex-basis: 100%; margin: 0; font-family: var(--font-sans); font-size: var(--fs-ovladani-l); font-weight: 600; }
  .zprava:empty { display: none; }
</style>
