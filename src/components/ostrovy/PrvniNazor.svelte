<script lang="ts">
  // Tvůj první názor: student odpoví na velkou otázku dřív, než uvidí filozofy. Odpověď jde do deníku;
  // po uložení nebo přeskočení se odkryje zbytek stránky (hlasy, cesty, Změnil se?).
  // Použití na stránce otázky (src/pages/otazka/[otazka].astro):
  // <PrvniNazor client:load slug="jak-poznam-pravdu" otazka="Jak poznám, co je pravda?" odkaz="/otazka/jak-poznam-pravdu/#prvni-nazor" />
  // Zbytek stránky je v prvku #<slug>-po; do odkrytí ho skrývá atribut data-otazka-zavreno na <html>.
  // S možnostmi úvodního případu (stránka jen s hlasy, celek-12 K2): student volí možnost, vlastní slova jsou nepovinná;
  // zápis v deníku nese možnost i slova, volba zůstává ve stavu bloku (po obnovení stránky je zase vybraná).
  import { onMount, tick } from 'svelte';
  import { najdiZapis, ulozZapis, stavBloku, ulozStavBloku } from '../../lib/denik';
  import { klicOtazky } from '../../lib/otazky';
  import BlokHlava from './BlokHlava.svelte';
  import { nezlomitelne } from '../../lib/sazba.js';

  interface Props { slug: string; otazka: string; odkaz: string; moznosti?: string[] }
  let { slug, otazka, odkaz, moznosti = [] }: Props = $props();
  let sMoznostmi = $derived(moznosti.length > 0);
  const PISMENA = 'ABCDEF';
  const klic = klicOtazky(slug);

  let odpoved = $state('');
  let ulozeno = $state(false);
  let upravuji = $state(false);
  let otevreno = $state(false);
  let vyber = $state<number | null>(null);
  let lzeUlozit = $derived(vyber !== null || !!odpoved.trim());

  onMount(() => {
    const z = najdiZapis(klic.prvni);
    const s = stavBloku<{ preskoceno?: boolean; volba?: number; proc?: string }>(klic.stav);
    if (z) {
      const volba = sMoznostmi && typeof s?.volba === 'number' && s.volba < moznosti.length ? s.volba : null;
      vyber = volba;
      odpoved = volba !== null ? (s?.proc ?? '') : z.odpoved;
      ulozeno = true;
    }
    if (z || s?.preskoceno) odkryj(false);
  });

  async function odkryj(fokus: boolean) {
    otevreno = true;
    document.documentElement.removeAttribute('data-otazka-zavreno');
    if (!fokus) return;
    await tick();
    document.getElementById(`${slug}-hlasy-nadpis`)?.focus();
  }

  function uloz() {
    if (!lzeUlozit) return;
    const proc = odpoved.trim();
    const text = vyber !== null ? `„${moznosti[vyber]}“${proc ? ` ${proc}` : ''}` : proc;
    ulozZapis({ id: klic.prvni, otazka: `${otazka} Můj první názor`, odpoved: text, odkaz, druh: 'stanovisko' });
    if (sMoznostmi) ulozStavBloku(klic.stav, { volba: vyber ?? undefined, proc });
    ulozeno = true;
    window.dispatchEvent(new CustomEvent('atlas:prvni-nazor', { detail: { slug } }));
    const prvne = !otevreno;
    upravuji = false;
    if (prvne) odkryj(true);
  }

  function preskoc() {
    ulozStavBloku(klic.stav, { preskoceno: true });
    odkryj(true);
  }
</script>

<section class="blok prvni-nazor" id="prvni-nazor" aria-labelledby={`${slug}-prvni-otazka`}>
  <BlokHlava nadtitulek="Tvůj první názor" />
  <h2 class="t-h3 blok__otazka" id={`${slug}-prvni-otazka`}>Co si o tom myslíš ty?</h2>
  {#if sMoznostmi}
    <p class="blok__popis">Vyber, co je ti nejblíž, dřív, než uvidíš filozofy. Na konci se k&nbsp;odpovědi vrátíš.</p>
    <div class="moznosti" role="radiogroup" aria-labelledby={`${slug}-prvni-otazka`}>
      {#each moznosti as m, i (i)}
        <label class={['vystouple', 'karta', vyber === i && 'karta--vybrana vystouple--zvoleno']}>
          <input class="vizualne-skryte" type="radio" name={`${slug}-prvni-moznost`} value={i} bind:group={vyber} disabled={ulozeno && !upravuji} />
          <span class="pismeno" aria-hidden="true">{PISMENA[i]}</span>
          <span class="text">{nezlomitelne(m)}</span>
        </label>
      {/each}
    </div>
    <label class="blok__popis" for={`${slug}-prvni-pole`}>Proč? Vlastními slovy <span class="nepovinne">Nepovinné</span></label>
  {:else}
    <label class="blok__popis" for={`${slug}-prvni-pole`}>Odpověz dřív, než uvidíš filozofy. Na konci se k&nbsp;odpovědi vrátíš.</label>
  {/if}
  <textarea
    class="blok__pole"
    id={`${slug}-prvni-pole`}
    rows={sMoznostmi ? 2 : 3}
    bind:value={odpoved}
    placeholder="Napiš pár slov…"
    disabled={ulozeno && !upravuji}
  ></textarea>
  <!-- Hlavní čin první (z pole tabulátorem rovnou na Uložit), Přeskočit tiše za ním. -->
  <div class="blok__akce">
    {#if !ulozeno || upravuji}
      <button class="blok__tl blok__tl--hlavni" type="button" onclick={uloz} disabled={!lzeUlozit}>
        {otevreno ? 'Uložit do deníku' : 'Uložit a ukázat filozofy'}
      </button>
      {#if !otevreno}
        <button class="blok__tl blok__tl--tiche" type="button" onclick={preskoc}>Přeskočit</button>
      {/if}
    {:else}
      <p class="blok__ulozeno">Tvůj první názor je uložený v deníku.</p>
      <button class="blok__tl blok__tl--tiche" type="button" onclick={() => (upravuji = true)}>Upravit</button>
    {/if}
  </div>
</section>

<style>
  .prvni-nazor { margin: 0; }
  /* Možnosti úvodního případu: proužky jako ve Volbě, písmeno na okraji, zvolený vtlačený do papíru. */
  .moznosti { display: grid; gap: 12px; margin: 0 0 var(--s-5); }
  .karta {
    display: flex;
    align-items: center;
    min-height: 52px;
    border-radius: var(--r-ovladani);
    font-family: var(--font-serif);
    font-size: var(--fs-ovladani-l);
    line-height: 1.4;
    color: var(--ink);
    cursor: pointer;
  }
  .karta:has(input:focus-visible) { outline: 2px solid var(--ink); outline-offset: 3px; }
  .karta:has(input:disabled) { cursor: default; }
  .pismeno { flex: none; width: 48px; text-align: center; font-family: var(--font-ruka); font-size: var(--fs-listek); color: var(--ruka); }
  .karta--vybrana .pismeno { color: var(--pero); font-weight: 600; }
  .text { padding: 12px 16px 12px 0; }
  .nepovinne { margin-left: var(--s-2); font-weight: 400; color: var(--ink-3); }
</style>
