<script lang="ts">
  // Dvě kupy sena: hračka na medailonku Jana Buridana. Osel stojí mezi dvěma stejnými kupami a student vybere levou,
  // pravou, nebo počká. Po rozhodnutí se pod kresbou odkryje Vybrat, nebo počkat?: příběh, který Buridan nenapsal,
  // al-Ghazálího dvě datle, Averroova odpověď a otázka pro studenta. Vybrat jde tlačítkem i klepnutím na kupu.
  // Samo se nehýbe nic: osel jen odpoví na tah (rozhlédne se, dojde ke kupě); při omezeném pohybu stojí rovnou na místě.
  // Bez JavaScriptu zůstane kresba, úvodní věta a rozuzlení (bloky/DveKupySena.astro). Nic se neukládá, nenabízí Kam dál.
  // Rám dává Kresba.svelte, stav a texty src/lib/dve-kupy.ts. Na medailonek ji dá pole `kresba` v lide.yaml.
  // Použití v MDX: <DveKupySena id="dve-kupy-sena" obdobi={3} />
  import { tick } from 'svelte';
  import Kresba from './Kresba.svelte';
  import { NADTITULKY_KRESEB, NAZVY_KRESEB, natrzenyPruh } from '../../lib/kresby';
  import { nezlomitelne } from '../../lib/sazba.js';
  import {
    KUPY, MISTO_KUPY, OTAZKY_KUP, PLATNO_KUP, ROZUZLENI, STRED, U_KUPY, ZJISTUJI, CERSTVA,
    jeHladovy, novyStav, pockej, popisKup, vyber, vybira, zjisti, type Kupa, type StavKup,
  } from '../../lib/dve-kupy';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
    /** stránka člověka s datlemi (al-Ghazálí) */
    odkaz: string;
  }
  let { id, obdobi = 3, odkaz }: Props = $props();

  const NAZEV = NAZVY_KRESEB.DveKupySena;
  let pohled = $state('osel');
  let stav = $state<StavKup>(novyStav());
  let volby = $state<HTMLDivElement>();
  let popis = $derived(popisKup(stav));
  let hladovy = $derived(jeHladovy(stav));

  /** Tlačítka se po tahu vymění: fokus přejde na první nové, ať klávesnice nezůstane bez místa. */
  async function tah(novy: StavKup) {
    if (novy === stav) return;
    stav = novy;
    await tick();
    volby?.querySelector('button')?.focus({ preventScroll: true });
  }

  const { sirka, vyska, zem } = PLATNO_KUP;
  const ZEM = natrzenyPruh(0, sirka, zem - 8, vyska, { zub: 1.4, semeno: 5 });
  // Kupa kolem středu [0, 0] na zemi: obrys, stébla uvnitř a stébla, která čouhají ven.
  const KUPA = 'M-47,0 Q-47,-17 -37,-29 L-39,-33 L-31,-36 Q-24,-50 -11,-54 L-9,-60 L-3,-56 Q12,-59 22,-48 L28,-49 L29,-41 Q41,-29 43,-15 L48,-12 L46,0 Z';
  const STEBLA = 'M-36,-8 l13,-9 M-28,-24 l12,5 M-15,-10 l15,-6 M-10,-34 l13,6 M-2,-47 l10,5 M6,-18 l14,5 M10,-36 l13,-5 M22,-22 l13,6 M27,-8 l11,-5 M-22,-40 l9,-5 M-4,-25 l10,-3';
</script>

{#snippet seno(k: Kupa)}
  {@const cerstva = stav.rozlisene && k === CERSTVA}
  {@const stara = stav.rozlisene && k !== CERSTVA}
  <!-- Klepnutí na kupu je zkratka k tlačítku pod kresbou, čtečka a klávesnice mají tlačítko. -->
  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <g class="kupa" class:kupa--jde={vybira(stav)} class:kupa--stara={stara} class:kupa--uzrana={stav.kupa === k} data-kupa={k}
    transform="translate({MISTO_KUPY[k]} {zem})" onclick={() => tah(vyber(stav, k))}>
    <g class="kupa__seno">
      <path class="kupa__tvar k-vystrih" d={KUPA} />
      <path class="kupa__stebla" d={STEBLA} />
      {#if cerstva}
        <g class="chrpy">
          {#each [[-20, -30], [8, -47], [24, -26]] as [x, y] (x)}
            <path class="chrpy__stonek" d="M{x},{y} q-3,8 1,15" />
            <path class="chrpy__kvet" d="M{x},{y + 1} l-7,-3 l3,-1 l-2,-5 l5,2 l1,-5 l3,5 l5,-2 l-2,5 l3,2 z" />
          {/each}
        </g>
      {/if}
    </g>
  </g>
{/snippet}

<div class="dve-kupy obdobi-{obdobi}" data-faze={stav.faze}>
  <Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.DveKupySena} nazev={NAZEV} pohledy={[{ id: 'osel', nazev: NAZEV }]} bind:pohled {popis} viewBox="0 0 {sirka} {vyska}" maPohyb={false}>
    {#snippet kresba()}
      <!-- Večer: osel čekal, až se setmělo. -->
      <g class="vecer" class:vecer--je={hladovy}>
        <rect width={sirka} height={vyska} />
        <path class="k-svetlo" d="M306,20 a17,17 0 1 0 14,28 a14,14 0 0 1 -14,-28 z" />
        <g class="k-svetlo"><circle cx="70" cy="34" r="1.8" /><circle cx="118" cy="62" r="1.4" /><circle cx="262" cy="30" r="1.5" /><circle cx="24" cy="70" r="1.3" /></g>
      </g>
      <path class="zem k-vystrih" class:zem--vecer={hladovy} d={ZEM} />

      {@render seno('leva')}
      {@render seno('prava')}

      {#if stav.kupa}
        <!-- Osel z boku, hlavou v kupě. -->
        <g transform="translate({U_KUPY[stav.kupa]} {zem + 6}) scale({stav.kupa === 'leva' ? 1.12 : -1.12} 1.12)">
          <g class="osel osel--zere">
            <g class="k-vystrih">
              <path class="srst srst--zadni" d="M-14,-34 L-7,-34 L-9,0 L-15,0 Z M17,-34 L25,-34 L24,0 L18,0 Z" />
              <path class="ocas" d="M36,-55 q10,8 6,27" /><path class="tma" d="M39,-30 l6,0 l0,11 l-5,3 z" />
              <path class="srst" d="M-31,-58 Q0,-52 26,-61 Q39,-59 40,-44 L37,-25 L38,0 L31,0 L28,-26 Q4,-19 -18,-27 L-20,0 L-27,0 L-30,-30 Q-38,-44 -31,-58 Z" />
              <path class="srst" d="M-22,-59 Q-38,-66 -50,-57 L-52,-41 L-33,-30 Z" />
            </g>
            <path class="hriva" d="M-23,-59 Q-37,-66 -48,-59" />
            <path class="pruh" d="M-18,-57 L-16,-39" />
            <g class="hlava">
              <path class="srst srst--zadni" d="M-47,-55 Q-41,-75 -29,-79 Q-30,-63 -41,-51 Z" />
              <path class="srst srst--hlava k-vystrih" d="M-42,-56 Q-52,-64 -61,-54 L-77,-34 Q-83,-23 -73,-20 Q-65,-19 -60,-27 L-44,-38 Z" />
              <path class="tlama" d="M-72,-40 L-77,-34 Q-83,-23 -73,-20 Q-65,-19 -61,-26 Q-64,-36 -72,-40 Z" />
              <path class="srst srst--hlava" d="M-52,-57 Q-52,-77 -41,-84 Q-38,-68 -46,-53 Z" />
              <circle class="oko" cx="-60" cy="-46" r="2.2" /><circle class="oko" cx="-75" cy="-27" r="1.1" />
              <path class="steblo" d="M-76,-22 l-9,4 M-73,-21 l-6,8 M-69,-21 l1,8" />
            </g>
            <path class="tma" d="M-27,-5 h7 v5 h-7 z M-15,-4 h6 v4 h-6 z M18,-4 h6 v4 h-6 z M31,-5 h7 v5 h-7 z" />
          </g>
        </g>
      {:else}
        <!-- Osel zepředu, stejně daleko od obou kup. -->
        <g transform="translate({STRED} {zem + 6}) scale(1.12)">
          <g class="osel" class:osel--ceka={stav.faze === 'zjistuj'} class:osel--cicha={stav.faze === 'duvod'} class:osel--hladovy={hladovy}>
            <g class="k-vystrih">
              <path class="srst srst--zadni" d="M-25,-34 L-17,-34 L-18,-3 L-24,-3 Z M25,-34 L17,-34 L18,-3 L24,-3 Z" />
              <path class="srst" d="M-20,-20 Q-30,-32 -26,-50 Q-21,-68 0,-69 Q21,-68 26,-50 Q30,-32 20,-20 L16,-17 L17,0 L8,0 L7,-18 Q0,-15 -7,-18 L-8,0 L-17,0 L-16,-17 Z" />
            </g>
            <path class="tma" d="M-17,-5 h9 v5 h-9 z M17,-5 h-9 v5 h9 z M-24,-6 h6 v4 h-6 z M24,-6 h-6 v4 h6 z" />
            <g class="hlava">
              {#each [1, -1] as s (s)}
                <g transform="scale({s} 1)"><g class="ucho">
                  <path class="srst srst--hlava k-vystrih" d="M4,-91 Q6,-117 21,-129 Q27,-108 13,-86 Z" />
                  <path class="tlama" d="M9,-93 Q11,-111 19,-120 Q21,-106 13,-91 Z" />
                </g></g>
              {/each}
              <path class="srst srst--hlava k-vystrih" d="M-14,-87 Q-11,-97 0,-97 Q11,-97 14,-87 L11,-64 Q13,-46 0,-45 Q-13,-46 -11,-64 Z" />
              <path class="tlama" d="M-11,-62 Q0,-69 11,-62 Q13,-46 0,-45 Q-13,-46 -11,-62 Z" />
              <path class="tma" d="M-6,-98 L-2,-104 L0,-99 L4,-104 L6,-98 L3,-84 L0,-89 L-3,-83 Z" />
              <g class="oci"><circle class="oko" cx="-8" cy="-79" r="2.4" /><circle class="oko" cx="8" cy="-79" r="2.4" /></g>
              <path class="vicka" d="M-12,-79 h8 M4,-79 h8" />
              <circle class="oko" cx="-4" cy="-57" r="1.4" /><circle class="oko" cx="4" cy="-57" r="1.4" />
              <path class="pusa" d="M-4,-50 q4,2 8,0" />
            </g>
          </g>
        </g>
      {/if}

      {#if stav.rozlisene}
        {#each KUPY as k (k.id)}
          <text class="k-popisek popisek-kupy" x={MISTO_KUPY[k.id]} y={vyska - 14} text-anchor="middle">{k.id === CERSTVA ? 'letošní' : 'loňské'}</text>
        {/each}
      {/if}
    {/snippet}

    {#snippet ovladani()}
      <div class="dve-kupy__volby" role="group" aria-labelledby={stav.faze === 'konec' ? undefined : `${id}-otazka`} aria-label={stav.faze === 'konec' ? NAZEV : undefined} bind:this={volby}>
        {#if stav.faze !== 'konec'}<span class="dve-kupy__otazka" id="{id}-otazka">{OTAZKY_KUP[stav.faze]}</span>{/if}
        <div class="blok__akce">
          {#if stav.faze === 'konec'}
            <button type="button" class="blok__tl blok__tl--tiche" onclick={() => tah(novyStav())}>Od začátku</button>
          {:else if stav.faze === 'zjistuj'}
            {#each ZJISTUJI as z (z.id)}
              <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={() => tah(zjisti(stav, z.id))}>{z.nazev}</button>
            {/each}
          {:else}
            {#each KUPY as k (k.id)}
              <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={() => tah(vyber(stav, k.id))}>{k.nazev}</button>
            {/each}
            {#if stav.faze === 'volba'}
              <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={() => tah(pockej(stav))}>Počkat</button>
            {/if}
          {/if}
        </div>
      </div>
    {/snippet}
  </Kresba>

  <!-- Rozuzlení je v sestavené stránce celé; schované je jen tam, kde se dá hrát. -->
  <div class="listek-paska dve-kupy__konec" hidden={stav.faze !== 'konec'}>
    <p class="t-h3 dve-kupy__titulek">{ROZUZLENI.titulek}</p>
    {#each ROZUZLENI.odstavce as o (o)}<p>{nezlomitelne(o)}</p>{/each}
    <p><a class="cin" href={odkaz}>{ROZUZLENI.odkaz.text}</a></p>
    <p class="dve-kupy__pro-tebe">{nezlomitelne(ROZUZLENI.otazka)}</p>
  </div>
</div>

<style>
  .dve-kupy { max-width: 720px; margin: var(--s-7) auto var(--s-6); }
  /* Věta o tom, co se děje, stojí hned pod plátnem a tlačítka až pod ní: nejdřív situace, potom otázka. */
  .dve-kupy :global(.kresba) { display: flex; flex-direction: column; max-width: none; margin: 0; }
  .dve-kupy :global(.kresba__popis) { order: 1; min-height: 4.5em; }
  .dve-kupy :global(.kresba__ovladani) { order: 2; }
  @media (min-width: 700px) { .dve-kupy :global(.kresba__popis) { min-height: 3em; } }

  .dve-kupy { --seno: color-mix(in srgb, #F0C560 90%, var(--tuzka)); --seno-stare: color-mix(in srgb, #F0C560 30%, var(--tuzka)); --inkoust-osla: rgb(36 33 29); }
  .vecer { opacity: 0; transition: opacity var(--d-kamera) ease-out; }
  .vecer--je { opacity: 1; }
  .vecer rect { fill: var(--k-tma); opacity: .82; }

  .zem { fill: var(--listek); transition: fill var(--d-kamera) ease-out; }
  .zem--vecer { fill: color-mix(in srgb, var(--listek) 55%, var(--k-tma)); }
  /* Na telefonu je jednotka kresby menší než pixel: popisek musí zůstat čitelný. */
  .dve-kupy .popisek-kupy { font-size: 14.5px; }
  @media (min-width: 700px) { .dve-kupy .popisek-kupy { font-size: 11px; } }

  .kupa--jde { cursor: pointer; }
  .kupa__seno { transform-origin: 0 0; transition: transform var(--d-kamera) var(--k-papir); }
  .kupa__tvar { fill: var(--seno); stroke: transparent; stroke-width: 2; stroke-linejoin: round; transition: fill var(--d-presun) ease-out; }
  .kupa__stebla { fill: none; stroke: color-mix(in srgb, var(--seno) 55%, var(--inkoust-osla)); stroke-width: 1.5; stroke-linecap: round; opacity: .7; }
  .kupa--stara .kupa__tvar { fill: var(--seno-stare); }
  .kupa--stara .kupa__seno { transform: scale(1.04, .84); }
  .kupa--uzrana .kupa__seno { transform: scale(.94, .8); }
  @media (hover: hover) { .kupa--jde:hover .kupa__tvar { stroke: var(--ink); } }
  .chrpy__stonek { fill: none; stroke: rgb(74 104 60); stroke-width: 1.8; stroke-linecap: round; }
  .chrpy__kvet { fill: #3B57C4; }

  .srst { fill: var(--k-stin); }
  .srst--zadni { fill: color-mix(in srgb, var(--k-stin) 72%, var(--inkoust-osla)); }
  .srst--hlava { fill: color-mix(in srgb, var(--k-stin) 86%, white); }
  .tlama { fill: #EDE4D2; }
  .tma, .oko { fill: var(--inkoust-osla); }
  .ocas, .hriva, .pruh, .pusa, .vicka, .steblo { fill: none; stroke: var(--inkoust-osla); stroke-linecap: round; }
  .ocas { stroke-width: 3; }
  .hriva { stroke-width: 4; }
  .pruh { stroke-width: 2.5; opacity: .7; }
  .pusa { stroke-width: 1.2; }
  .vicka { stroke-width: 2; opacity: 0; }
  .steblo { stroke: var(--seno); stroke-width: 1.8; }

  /* Hladový osel: hlava níž, uši svěšené, oči zavřené. */
  .hlava { transition: transform var(--d-kamera) var(--k-papir); }
  .ucho { transform-origin: 9px -88px; transition: transform var(--d-kamera) var(--k-papir); }
  .osel--hladovy .hlava { transform: translateY(13px); }
  .osel--hladovy .ucho { transform: rotate(68deg); }
  .osel--hladovy .oci { opacity: 0; }
  .osel--hladovy .vicka { opacity: 1; }

  /* Pohyb je jen odpověď na tah a sám skončí: rozhlédnutí z kupy na kupu, cesta ke kupě. */
  :global(.kresba--pohyb) .osel--ceka .hlava { transform-origin: 0 -60px; animation: rozhlizi 2.4s ease-in-out 1; }
  :global(.kresba--pohyb) .osel--cicha .hlava { transform-origin: 0 -60px; animation: rozhlizi 1.2s ease-in-out 1; }
  :global(.kresba--pohyb) .osel--zere { animation: dojde .7s var(--k-papir) 1; }
  @keyframes rozhlizi { 0%, 100% { transform: none; } 20%, 32% { transform: translateX(-7px) rotate(9deg); } 62%, 76% { transform: translateX(7px) rotate(-9deg); } }
  @keyframes dojde { from { transform: translateX(52px); } to { transform: none; } }

  .dve-kupy__volby { display: grid; gap: var(--s-2); }
  .dve-kupy__volby .blok__akce { margin: 0; }
  /* Tři možnosti vedle sebe i na telefonu: žádná není druhořadá. */
  @media (max-width: 480px) { .dve-kupy__volby .blok__tl--vedlejsi { padding-inline: var(--s-3); } }
  .dve-kupy__otazka { font: 600 var(--fs-ovladani) / var(--lh-ovladani) var(--font-sans); color: var(--ink); }

  .dve-kupy__konec { margin-top: var(--s-5); }
  .dve-kupy__konec p { margin: 0 0 var(--s-4); }
  .dve-kupy__konec .dve-kupy__pro-tebe { margin-bottom: 0; font-weight: 600; }
</style>
