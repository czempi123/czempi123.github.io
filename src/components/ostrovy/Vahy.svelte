<script lang="ts">
  // Váhy: kresba na profilu Pyrrhóna. Student klepnutím pokládá důvody na dvě misky a zkouší je srovnat. V první situaci
  // to jde a „Zatím nevím“ je poctivá odpověď. Ve druhé se někomu ubližuje: každý zvážený důvod je další den, ten leží
  // na misce Ozvat se a váhy se při stejném počtu důvodů nesrovnají. Druhá situace se otevře až po odpovědi na první.
  // Důvody jsou přepínače (aria-pressed), rameno se jen dorovná po tahu; při omezeném pohybu stojí hned na místě.
  // Rám Kresba.svelte, situace, váhy a texty src/lib/vahy.ts. Nic se neukládá.
  // Použití v MDX: <Vahy id="vahy" />
  import { tick } from 'svelte';
  import { Tween } from 'svelte/motion';
  import { cubicOut } from 'svelte/easing';
  import Kresba from './Kresba.svelte';
  import { NADTITULKY_KRESEB, NAZVY_KRESEB } from '../../lib/kresby';
  import { delkaTokenu, omezenyPohyb } from '../../lib/pohyb';
  import { nezlomitelne } from '../../lib/sazba.js';
  import {
    DNY, PLATNO_VAH, dnu, konecRamene, naklon, popisVah, rozdil, situace, stejne, type IdSituace, type Odpoved, type Strana,
  } from '../../lib/vahy';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 2 }: Props = $props();

  const NAZEV = NAZVY_KRESEB.Vahy;
  const STRANY: Strana[] = ['leva', 'prava'];
  let pohled = $state('vahy');
  let ktera = $state<IdSituace>('snimek');
  let polozene = $state<string[]>([]);
  /** kolik důvodů student už položil; sundání nic nevrací, den uběhl */
  let tahu = $state(0);
  let odpoved = $state<Odpoved | null>(null);
  let panel = $state<HTMLDivElement>();

  let s = $derived(situace(ktera));
  let dny = $derived(dnu(s, tahu));
  let popis = $derived(popisVah(s, polozene, dny));
  let vyrovnano = $derived(stejne(s, polozene));
  const uhel = new Tween(0, { easing: cubicOut });

  function dorovnej() {
    uhel.set(naklon(rozdil(s, polozene, dny)), { duration: omezenyPohyb() ? 0 : delkaTokenu('--d-kamera', 600) });
  }
  function poloz(d: string) {
    if (polozene.includes(d)) polozene = polozene.filter((x) => x !== d);
    else {
      polozene = [...polozene, d];
      tahu += 1;
    }
    odpoved = null;
    dorovnej();
  }
  async function zacni(k: IdSituace) {
    ktera = k;
    polozene = [];
    tahu = 0;
    odpoved = null;
    dorovnej();
    await tick();
    panel?.querySelector('button')?.focus({ preventScroll: true });
  }

  const { sirka, vyska, stred, cep, zaves } = PLATNO_VAH;
  const f = (x: number) => Math.round(x * 10) / 10;
  const naMisce = (strana: Strana) => s.duvody.filter((d) => d.strana === strana && polozene.includes(d.id));
</script>

<div class="vahy" data-situace={ktera}>
  <Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.Vahy} nazev={NAZEV} pohledy={[{ id: 'vahy', nazev: s.nazev }]} bind:pohled {popis} viewBox="0 0 {sirka} {vyska}" maPohyb={false}>
    {#snippet kresba()}
      <!-- Stojan -->
      <g class="k-vystrih">
        <path class="stojan" d="M{stred - 4},{cep} L{stred + 4},{cep} L{stred + 6},200 L{stred + 34},212 L{stred - 34},212 L{stred - 6},200 Z" />
      </g>
      {#each STRANY as strana (strana)}
        {@const k = konecRamene(strana, uhel.current)}
        <g class="miska" transform="translate({f(k.x)} {f(k.y)})">
          <path class="zaves" d="M0,0 L-44,{zaves} M0,0 L44,{zaves}" />
          <!-- Položené důvody jako složené lístky, dny křivdy jako batohy vedle nich. -->
          {#each naMisce(strana) as d, i (d.id)}
            <rect class="listek" x={strana === 'leva' && dny ? -36 : -19} y={zaves - 13 * (i + 1)} width="38" height="11" />
          {/each}
          {#if strana === 'leva'}
            {#each { length: dny } as _, i (i)}
              <g class="batoh" transform="translate({12 + (i % 2) * 15} {zaves - 1 - Math.floor(i / 2) * 16})">
                <path d="M-6,0 V-9 Q-6,-14 0,-14 Q6,-14 6,-9 V0 Z" /><path class="batoh__kapsa" d="M-3.5,-2 V-6 H3.5 V-2 Z" />
              </g>
            {/each}
          {/if}
          <path class="miska__dno k-vystrih" d="M-50,{zaves} H50 Q42,{zaves + 19} 0,{zaves + 19} Q-42,{zaves + 19} -50,{zaves} Z" />
        </g>
      {/each}
      <g class="rameno" transform="rotate({f(-uhel.current)} {stred} {cep})">
        <path class="stojan k-vystrih" d="M{stred - 122},{cep - 2} Q{stred},{cep - 13} {stred + 122},{cep - 2} L{stred + 122},{cep + 3} Q{stred},{cep + 5} {stred - 122},{cep + 3} Z" />
        <path class="jazycek" d="M{stred - 4},{cep - 6} L{stred},{cep - 32} L{stred + 4},{cep - 6} Z" />
      </g>
      <!-- Ryska: kde jazýček stojí, když jsou misky stejně těžké. -->
      <path class="ryska" d="M{stred},4 v8" />
      <circle class="cep" cx={stred} cy={cep} r="4.5" />
    {/snippet}

    {#snippet ovladani()}
      <div class="vahy__panel" bind:this={panel}>
        {#if ktera === 'batoh'}
          <p class="dny"><span class="dny__nazev">Batoh zmizel</span>
            {#each DNY as d, i (d)}<span class="den" class:den--byl={i < dny}>{d}{#if i < dny}<span class="vizualne-skryte"> ano</span>{/if}</span>{/each}
          </p>
        {/if}
        <div class="misky">
          {#each STRANY as strana (strana)}
            <div class="misky__sloupec" role="group" aria-labelledby="{id}-{strana}">
              <span class="misky__nazev" id="{id}-{strana}">{s.misky[strana]}</span>
              {#each s.duvody.filter((d) => d.strana === strana) as d (d.id)}
                <button type="button" class="blok__tl blok__tl--vedlejsi duvod" aria-pressed={polozene.includes(d.id)} onclick={() => poloz(d.id)}>{nezlomitelne(d.text)}</button>
              {/each}
            </div>
          {/each}
        </div>

        {#if vyrovnano}
          <div class="vahy__odpoved" role="group" aria-labelledby="{id}-otazka">
            <span class="misky__nazev" id="{id}-otazka">{s.otazka}</span>
            <div class="blok__akce">
              {#each s.odpovedi as o (o.id)}
                <button type="button" class="blok__tl blok__tl--vedlejsi" aria-pressed={odpoved?.id === o.id} onclick={() => (odpoved = o)}>{o.nazev}</button>
              {/each}
            </div>
            <div aria-live="polite">{#if odpoved}<p class="vahy__vazba">{nezlomitelne(odpoved.vazba)}</p>{/if}</div>
          </div>
        {/if}
        {#if odpoved || ktera === 'batoh'}
          <div class="blok__akce">
            {#if ktera === 'snimek'}
              <button type="button" class="blok__tl blok__tl--hlavni" onclick={() => zacni('batoh')}>Zvážit něco jiného</button>
            {:else}
              <button type="button" class="blok__tl blok__tl--tiche" onclick={() => zacni('snimek')}>Od začátku</button>
            {/if}
          </div>
        {/if}
      </div>
    {/snippet}
  </Kresba>
</div>

<style>
  .vahy { max-width: 720px; margin: var(--s-7) auto var(--s-6); }
  /* Situace se čte dřív než důvody: text stojí hned pod plátnem. */
  .vahy :global(.kresba) { display: flex; flex-direction: column; max-width: none; margin: 0; }
  .vahy :global(.kresba__popis) { order: 1; min-height: 6em; }
  .vahy :global(.kresba__ovladani) { order: 2; align-items: stretch; }
  @media (min-width: 700px) { .vahy :global(.kresba__popis) { min-height: 3em; } }

  .stojan { fill: var(--k-stin); }
  .cep { fill: var(--k-svetlo); }
  .jazycek { fill: var(--p); }
  .ryska { fill: none; stroke: var(--ink); stroke-width: 2; stroke-linecap: round; }
  .zaves { fill: none; stroke: var(--tuzka); stroke-width: 1.4; }
  .miska, .rameno, .batoh { transition-property: none; }
  .miska__dno { fill: var(--p); }
  .listek { fill: var(--k-svetlo); stroke: var(--pero); stroke-width: 1.5; }
  .batoh path { fill: var(--ink); }
  .batoh .batoh__kapsa { fill: var(--list); }

  .vahy__panel { display: grid; gap: var(--s-4); padding-top: var(--s-1); }
  .vahy__panel .blok__akce { margin: 0; }
  .misky { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--s-3); }
  .misky__sloupec { display: grid; grid-auto-rows: 1fr; grid-template-rows: auto; gap: var(--s-2); }
  .misky__nazev { font: 600 var(--fs-ovladani) / var(--lh-ovladani) var(--font-sans); color: var(--ink); }
  .duvod { justify-content: flex-start; min-width: 0; padding: var(--s-2) var(--s-3); font-weight: 500; text-align: left; }
  .duvod[aria-pressed='true'] { color: var(--pero); font-weight: 600; }

  .vahy__odpoved { display: grid; gap: var(--s-2); padding-top: var(--s-3); border-top: 1px dashed var(--tuzka); }
  .vahy__vazba { margin: var(--s-2) 0 0; font-family: var(--font-serif); font-size: var(--fs-listek); line-height: 1.5; color: var(--ink); }

  .dny { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-1) var(--s-2); margin: 0; font-family: var(--font-sans); font-size: var(--fs-drobny); color: var(--ink-2); }
  .dny__nazev { font-weight: 600; color: var(--ink); }
  .den { position: relative; min-width: 2.4em; padding: 2px 6px; border: 1px dashed var(--tuzka); text-align: center; }
  .den--byl { border-style: solid; background: var(--ink); color: var(--na-inkoustu); font-weight: 600; }
</style>
