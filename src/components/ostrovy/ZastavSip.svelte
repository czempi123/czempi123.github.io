<script lang="ts">
  // Zastav šíp: kresba na profilu Zénóna z Eleje. Student šíp vystřelí, za letu ho zastaví a odpoví, jestli se v tom
  // okamžiku hýbe. Každý zastavený okamžik zůstane na proužku pod letem; po třetím je student porovná.
  // Šíp letí jen po výstřelu, jednou, a doletí do terče. Při omezeném pohybu neletí a výstřel ukáže rovnou okamžik.
  // Rám Kresba.svelte, stav a texty src/lib/sip.ts. Nic se neukládá.
  // Použití v MDX: <ZastavSip id="zastav-sip" />
  import { onMount, tick } from 'svelte';
  import Kresba from './Kresba.svelte';
  import { NADTITULKY_KRESEB, NAZVY_KRESEB } from '../../lib/kresby';
  import { omezenyPohyb } from '../../lib/pohyb';
  import {
    DELKA_SIPU, LET, MISTA, OKAMZIKU, PLATNO_SIPU, doletel, hrot, novySip, odpovez, popisSipu, porovnej, sklon, vyskaLetu, vystrel, zastav,
    type StavSipu,
  } from '../../lib/sip';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 1 }: Props = $props();

  const NAZEV = NAZVY_KRESEB.ZastavSip;
  let pohled = $state('sip');
  let stav = $state.raw<StavSipu>(novySip());
  /** poloha šípu za letu */
  let let_ = $state(0);
  let bezPohybu = $state(false);
  let volby = $state<HTMLDivElement>();
  let kde = $derived(stav.faze === 'leti' ? let_ : stav.kde);
  let popis = $derived(popisSipu(stav));
  let stojici = $derived(stav.faze === 'stoji' || stav.faze === 'odpoved');

  let snimek = 0;
  onMount(() => {
    bezPohybu = omezenyPohyb();
    return () => cancelAnimationFrame(snimek);
  });

  async function fokus() {
    await tick();
    volby?.querySelector('button')?.focus({ preventScroll: true });
  }

  function strel() {
    stav = vystrel(stav);
    if (stav.faze !== 'leti') return;
    bezPohybu = omezenyPohyb();
    if (bezPohybu) {
      stav = zastav(stav, MISTA[stav.okamziky.length]);
      fokus();
      return;
    }
    let_ = 0;
    const start = performance.now();
    const f = (ted: number) => {
      let_ = Math.min(1, Math.max(0, (ted - start) / LET));
      if (let_ < 1) snimek = requestAnimationFrame(f);
      else stav = doletel(stav);
    };
    snimek = requestAnimationFrame(f);
  }
  function stuj() {
    cancelAnimationFrame(snimek);
    stav = zastav(stav, let_);
    fokus();
  }
  function rekni(hybe: boolean) { stav = odpovez(stav, hybe); fokus(); }
  function vedleSebe() { stav = porovnej(stav); fokus(); }
  function odZacatku() { stav = novySip(); fokus(); }

  const { sirka, vyska, prouzek, krok } = PLATNO_SIPU;
  const f1 = (x: number) => Math.round(x * 10) / 10;
  const D = DELKA_SIPU;
</script>

<!-- Šíp s hrotem v bodě [0, 0]. -->
{#snippet sip()}
  <path class="sip__drik" d="M{-D + 6},0 H-8" />
  <path class="sip__hrot" d="M0,0 L-13,-5.5 L-10,0 L-13,5.5 Z" />
  <path class="sip__pero" d="M{-D},-6 L{-D + 15},-6 L{-D + 20},0 L{-D + 15},6 L{-D},6 L{-D + 5},0 Z" />
{/snippet}
<!-- Místo, které šíp přesně vyplňuje. -->
{#snippet misto()}<rect class="misto" x={-D - 2} y="-10" width={D + 4} height="20" />{/snippet}

<div class="zastav-sip" data-faze={stav.faze}>
  <Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.ZastavSip} nazev={NAZEV} pohledy={[{ id: 'sip', nazev: NAZEV }]} bind:pohled {popis} viewBox="0 0 {sirka} {vyska}" maPohyb={false}>
    {#snippet kresba()}
      <!-- Luk: tětiva je natažená, dokud šíp stojí na ní. -->
      <path class="tetiva" d="M48,18 L{stav.faze === 'luk' ? '39,75' : '48,66'} L48,114" />
      <path class="luk k-vystrih" d="M48,16 Q60,22 66,40 Q71,54 72,66 Q71,78 66,92 Q60,110 48,116 L46,112 Q56,104 60,90 Q64,78 64,66 Q64,54 60,42 Q56,28 46,20 Z" />
      <!-- Terč z boku. -->
      <g class="k-vystrih"><ellipse class="terc" cx="370" cy="66" rx="17" ry="42" /></g>
      <ellipse class="terc__kruh" cx="367" cy="66" rx="11" ry="28" />
      <ellipse class="terc__stred" cx="364" cy="66" rx="5.5" ry="13" />

      <g class="sip" transform="translate({f1(hrot(kde))} {f1(vyskaLetu(kde))}) rotate({f1(sklon(kde))})">
        {#if stojici}{@render misto()}{/if}
        <g class="k-vystrih">{@render sip()}</g>
      </g>

      <!-- Zastavené okamžiky na stejné ose jako let. -->
      {#each { length: OKAMZIKU } as _, i (i)}
        {@const y = prouzek + i * krok}
        {@const o = stav.okamziky[i]}
        <rect class="prouzek" class:prouzek--je={o !== undefined} x="8" {y} width={sirka - 16} height="32" />
        <text class="k-popisek cislo" x="20" y={y + 21} text-anchor="middle">{i + 1}</text>
        {#if o !== undefined}
          <g class="sip" transform="translate({f1(hrot(o))} {y + 16})">{@render misto()}{@render sip()}</g>
        {/if}
      {/each}
      {#if stav.faze === 'hotovo'}
        {#each stav.okamziky as o, i (i)}
          <path class="svislice" d="M{f1(hrot(o))},{prouzek - 6} V{prouzek + OKAMZIKU * krok}" />
        {/each}
      {/if}
    {/snippet}

    {#snippet ovladani()}
      <div class="zastav-sip__volby" role="group" aria-labelledby={stav.faze === 'stoji' ? `${id}-otazka` : undefined} aria-label={stav.faze === 'stoji' ? undefined : NAZEV} bind:this={volby}>
        {#if stav.faze === 'stoji'}<span class="zastav-sip__otazka" id="{id}-otazka">Hýbe se teď?</span>{/if}
        <div class="blok__akce">
          {#if stav.faze === 'stoji'}
            <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={() => rekni(true)}>Ano, hýbe</button>
            <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={() => rekni(false)}>Ne, stojí</button>
          {:else if stav.faze === 'hotovo'}
            <button type="button" class="blok__tl blok__tl--tiche" onclick={odZacatku}>Od začátku</button>
          {:else if stav.faze === 'odpoved' && stav.okamziky.length >= OKAMZIKU}
            <button type="button" class="blok__tl blok__tl--hlavni" onclick={vedleSebe}>Porovnat okamžiky</button>
          {:else}
            <!-- Jedno tlačítko pro výstřel i zastavení: klávesnice má prst pořád na něm. -->
            <button type="button" class="blok__tl blok__tl--hlavni zastav-sip__tl" onclick={() => (stav.faze === 'leti' ? stuj() : strel())}>
              {stav.faze === 'leti' ? 'Zastavit šíp' : bezPohybu ? 'Ukázat okamžik' : stav.faze === 'luk' ? 'Vystřelit' : 'Vystřelit znovu'}
            </button>
          {/if}
        </div>
      </div>
    {/snippet}
  </Kresba>
</div>

<style>
  .zastav-sip { max-width: 720px; margin: var(--s-7) auto var(--s-6); }
  .zastav-sip :global(.kresba) { max-width: none; margin: 0; }
  .zastav-sip :global(.kresba__popis) { min-height: 6em; }
  @media (min-width: 700px) { .zastav-sip :global(.kresba__popis) { min-height: 4.5em; } }

  .luk { fill: var(--k-stin); }
  .tetiva { fill: none; stroke: var(--tuzka); stroke-width: 1.4; stroke-linejoin: round; }
  .terc { fill: var(--k-svetlo); }
  .terc__kruh { fill: var(--k-stin); }
  .terc__stred { fill: var(--k-svetlo); }

  .sip { transition-property: none; }
  .sip__drik { fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; }
  .sip__hrot { fill: var(--ink); }
  .sip__pero { fill: var(--p); }
  .misto { fill: none; stroke: var(--p); stroke-width: 1.6; stroke-dasharray: 4 4; }
  .prouzek { fill: none; stroke: var(--tuzka); stroke-width: 1; stroke-dasharray: 3 5; }
  .prouzek--je { fill: var(--list); stroke-dasharray: none; stroke: var(--linka); }
  .svislice { fill: none; stroke: var(--pero); stroke-width: 1.6; stroke-dasharray: 2 5; stroke-linecap: round; }

  .zastav-sip .cislo { font-size: 15px; }
  @media (min-width: 700px) { .zastav-sip .cislo { font-size: 12px; } }

  .zastav-sip__volby { display: grid; gap: var(--s-2); }
  .zastav-sip__volby .blok__akce { margin: 0; }
  .zastav-sip__otazka { font: 600 var(--fs-ovladani) / var(--lh-ovladani) var(--font-sans); color: var(--ink); }
  /* Popisek se mění za letu: tlačítko nesmí uskočit pod prstem. */
  .zastav-sip__tl { min-width: 11em; }
</style>
