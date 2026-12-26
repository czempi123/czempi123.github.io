<script lang="ts">
  // Astroláb: kresba na profilu Hypatie. Student nechá kotouč volně viset, natáčí pravítko (tažením, nebo posuvníkem
  // a šipkami po stupni), dokud hvězdu neuvidí oběma dírkami, a zapíše výšku. O půl hodiny později zaměří znovu a ze
  // dvou čísel pozná, jestli hvězda stoupá. V rohu je vidět, co ukazují dírky. Kotouč se zhoupne jen po puštění a hvězda
  // se posune jen po počkání; při omezeném pohybu stojí obojí hned na místě.
  // Rám Kresba.svelte, čísla, texty a tvary src/lib/astrolab.ts. Nic se neukládá.
  // Použití v MDX: <Astrolab id="astrolab" />
  import { onMount, tick } from 'svelte';
  import Kresba from './Kresba.svelte';
  import { NADTITULKY_KRESEB, NAZVY_KRESEB, natrzenyPruh } from '../../lib/kresby';
  import { delkaTokenu, prubeh } from '../../lib/pohyb';
  import { nezlomitelne } from '../../lib/sazba.js';
  import { bodVKresbe, vMezich } from '../../lib/tah';
  import {
    HVEZDA, NAKRIVO, ODPOVEDI, PLATNO_ASTROLABU, VYSKY, ZACATEK_PRAVITKA, ZAVER, houpani, poTazeni, pohled as pohledDirkami, popisFaze, rysky,
    smer, stupne, uhelBodu, vidi, type Faze,
  } from '../../lib/astrolab';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 2 }: Props = $props();

  const NAZEV = NAZVY_KRESEB.Astrolab;
  /** jak dlouho se puštěný kotouč houpe (ms) */
  const HOUPE = 1600;
  let pohled = $state('astrolab');
  let faze = $state<Faze>('drzi');
  let uhel = $state(ZACATEK_PRAVITKA);
  let naklon = $state(NAKRIVO);
  /** kde je hvězda nakreslená; po počkání dojede na druhou výšku */
  let hvezda = $state<number>(VYSKY[0]);
  let mereni = $state<number[]>([]);
  let odpoved = $state<(typeof ODPOVEDI)[number] | null>(null);
  let panel = $state<HTMLDivElement>();

  let meri = $derived(faze === 'prvni' || faze === 'druhe');
  let vyska = $derived(VYSKY[faze === 'drzi' || faze === 'prvni' || faze === 'cekani' ? 0 : 1]);
  let zamereno = $derived(vidi(uhel, vyska));
  let popis = $derived(popisFaze(faze, zamereno, mereni));

  let zrus = () => {};
  onMount(() => () => zrus());
  async function fokus(co: string) {
    await tick();
    panel?.querySelector<HTMLElement>(co)?.focus({ preventScroll: true });
  }

  function povesit() {
    if (faze !== 'drzi') return;
    faze = 'prvni';
    zrus = prubeh(HOUPE, (k) => (naklon = houpani(k)));
    fokus('input');
  }
  function zapis() {
    if (!meri || !zamereno) return;
    mereni = [...mereni, uhel];
    faze = faze === 'prvni' ? 'cekani' : 'porovnani';
    fokus('button');
  }
  function pockej() {
    faze = 'druhe';
    zrus();
    naklon = 0;
    zrus = prubeh(delkaTokenu('--d-otoceni', 900), (k) => (hvezda = VYSKY[0] + (VYSKY[1] - VYSKY[0]) * k));
    fokus('input');
  }
  function odZacatku() {
    zrus();
    faze = 'drzi';
    uhel = ZACATEK_PRAVITKA;
    naklon = NAKRIVO;
    hvezda = VYSKY[0];
    mereni = [];
    odpoved = null;
    fokus('button');
  }

  // Tažení pravítka za kterýkoli konec: zkratka za posuvník.
  let tah: { uhel: number; od: number } | null = null;
  const prst = (e: PointerEvent & { currentTarget: SVGGElement }) => {
    // Plátno je obrázek v kresbě: souřadnice bere z celého SVG, ne z natočeného pravítka.
    const b = bodVKresbe(e.currentTarget, e);
    return uhelBodu(b.x, b.y);
  };
  function chyt(e: PointerEvent & { currentTarget: SVGGElement }) {
    if (!meri) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    tah = { uhel, od: prst(e) };
  }
  function tahni(e: PointerEvent & { currentTarget: SVGGElement }) {
    if (tah) uhel = poTazeni(tah.uhel, tah.od, prst(e));
  }
  const pust = () => (tah = null);

  const { sirka, vyska: vyskaPlatna, cx, cy, r, zaves, obzor, dirky } = PLATNO_ASTROLABU;
  const f = (n: number) => Math.round(n * 10) / 10;
  let bod = $derived(smer(hvezda, PLATNO_ASTROLABU.hvezda));
  /** Kde v pohledu dírkami hvězda je: pět jednotek na stupeň. */
  let vDirce = $derived(vMezich((uhel - hvezda) * 5, -90, 90));
  const DROBNE = [[34, 40], [82, 26], [196, 22], [236, 58], [352, 28], [378, 92], [262, 118], [28, 118], [372, 142], [306, 140]];
</script>

{#snippet hvezdicka(x: number, y: number, k: number)}
  <path class="hvezda" transform="translate({f(x)} {f(y)}) scale({k})" d="M0,-9 L2,-2 L9,0 L2,2 L0,9 L-2,2 L-9,0 L-2,-2 Z" />
{/snippet}

<div class="astrolab" data-faze={faze}>
  <Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.Astrolab} nazev={NAZEV} pohledy={[{ id: 'astrolab', nazev: 'Astroláb proti nočnímu nebi' }]} bind:pohled {popis} viewBox="0 0 {sirka} {vyskaPlatna}" maPohyb={false}>
    {#snippet kresba()}
      <rect class="nebe" x="-100" y="-100" width={sirka + 200} height={vyskaPlatna + 200} />
      {#each DROBNE as [x, y], i (i)}<circle class="drobna" cx={x} cy={y} r={i % 3 ? 1 : 1.5} />{/each}
      <path class="k-stin" d={natrzenyPruh(-20, sirka + 20, obzor, vyskaPlatna + 10, { semeno: 7 })} />

      <!-- Maják v dálce: pozorovatel stojí v Alexandrii. -->
      <path class="majak" d="M262,{obzor + 4} L265,238 H279 L282,{obzor + 4} Z M267,238 L268.500,220 H275.500 L277,238 Z M269.500,220 V211 H274.500 V220 Z M268,211 L272,205 L276,211 Z" />

      <g data-hvezda={f(hvezda)}>{@render hvezdicka(bod.x, bod.y, 1)}</g>
      <text class="k-popisek k-popisek--svetly" x={f(bod.x + 12)} y={f(bod.y + 4)}>{HVEZDA}</text>

      <!-- Kotouč visí za kroužek a houpe se kolem něj. -->
      <path class="snurka" d="M{cx},-10 V{zaves}" />
      <g class="kotouc" data-naklon={f(naklon)} transform="rotate({f(naklon)} {cx} {zaves})">
        <circle class="krouzek" cx={cx} cy={zaves + 7} r="8" />
        <circle class="mosaz k-vystrih" {cx} {cy} {r} />
        <circle class="ryska" {cx} {cy} r={r - 12} />
        <path class="ryska" d="M{cx - r + 12},{cy} H{cx + r - 12} M{cx},{cy - r + 12} V{cy + r - 12}" />
        <circle class="ryska ryska--slaba" cx={cx} cy={cy + 14} r="46" />
        <circle class="ryska ryska--slaba" cx={cx} cy={cy - 12} r="30" />
        <path class="stupne" d={rysky(1)} />
        <path class="stupne stupne--pet" d={rysky(5)} />
        {#each [0, 10, 20, 30, 40, 50, 60, 70, 80, 90] as u (u)}
          {@const b = smer(u, r + 11)}
          <!-- Devadesátka stojí vedle kroužku, na kterém kotouč visí. -->
          <text class="k-popisek k-popisek--svetly" x={u === 90 ? cx - 19 : b.x} y={b.y + 4} text-anchor="middle">{u}</text>
        {/each}

        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <g class="pravitko" class:pravitko--tahne={meri} data-uhel={uhel} transform="rotate({-uhel} {cx} {cy})" onpointerdown={chyt} onpointermove={tahni} onpointerup={pust} onpointercancel={pust}>
          <path class="paprsek" d="M{cx + r + 22},{cy} H{cx + 192}" />
          {#if meri}<rect class="pravitko__cil" x={cx - r - 24} y={cy - 24} width={2 * r + 48} height="48" />{/if}
          <path class="pravitko__tvar k-vystrih" d="M{cx - r + 6},{cy - 5} H{cx + r - 16} L{cx + r - 1},{cy} L{cx + r - 16},{cy + 5} H{cx - r + 6} Z" />
          {#each [-60, 60] as x (x)}
            <rect class="hledi" x={cx + x - 5} y={cy - 11} width="10" height="22" rx="1.5" />
            <circle class="dirka" cx={cx + x} {cy} r="2.8" />
          {/each}
          <path class="oko" d="M{cx - r - 20},{cy} Q{cx - r - 11},{cy - 9} {cx - r - 2},{cy} Q{cx - r - 11},{cy + 9} {cx - r - 20},{cy} Z" />
          <circle class="oko__zornice" cx={cx - r - 10} {cy} r="3.2" />
        </g>
        <circle class="cep" {cx} {cy} r="5" />
      </g>

      {#if faze !== 'drzi'}
        <!-- Co je vidět přes dírky: blízká je celý kruh, vzdálená malý kroužek uprostřed. -->
        <clipPath id="{id}-dirka"><circle cx={dirky.x} cy={dirky.y} r={dirky.r - 4} /></clipPath>
        <circle class="mosaz k-vystrih" cx={dirky.x} cy={dirky.y} r={dirky.r} />
        <circle class="nebe" cx={dirky.x} cy={dirky.y} r={dirky.r - 4} />
        <g clip-path="url(#{id}-dirka)">
          <g data-v-dirce={zamereno && hvezda === vyska}>{@render hvezdicka(dirky.x, dirky.y + vDirce, 1)}</g>
        </g>
        <circle class="hledi__vzdalene" class:hledi__vzdalene--sviti={zamereno} cx={dirky.x} cy={dirky.y} r="15" />
        <text class="k-popisek k-popisek--svetly" x={dirky.x} y={dirky.y + dirky.r + 15} text-anchor="middle">Pohled dírkami</text>
      {/if}
    {/snippet}

    {#snippet ovladani()}
      <div class="astrolab__panel" bind:this={panel}>
        {#if faze === 'drzi'}
          <div class="blok__akce"><button type="button" class="blok__tl blok__tl--hlavni" onclick={povesit}>Nechat ho volně viset</button></div>
        {:else if meri}
          <div class="k-posuvnik">
            <label for="{id}-pravitko">Natoč pravítko</label>
            <input id="{id}-pravitko" type="range" min="0" max="90" step="1" bind:value={uhel} aria-valuetext="{stupne(uhel)}, {pohledDirkami(uhel, vyska)}" />
            <!-- Totéž čte čtečka z posuvníku. -->
            <p class="astrolab__hrot" aria-hidden="true">Hrot: {stupne(uhel)} · {pohledDirkami(uhel, vyska)}</p>
          </div>
          <div class="blok__akce astrolab__zapis">
            <button type="button" class="blok__tl blok__tl--hlavni" onclick={zapis} disabled={!zamereno}>Zapsat výšku</button>
          </div>
        {:else if faze === 'cekani'}
          <div class="blok__akce"><button type="button" class="blok__tl blok__tl--hlavni" onclick={pockej}>Počkat půl hodiny a zaměřit znovu</button></div>
        {:else}
          <div class="blok__akce" role="group" aria-label="Co {HVEZDA} dělá">
            {#each ODPOVEDI as o (o.id)}
              <button type="button" class="blok__tl blok__tl--vedlejsi" aria-pressed={odpoved?.id === o.id} onclick={() => (odpoved = o)}>{o.text}</button>
            {/each}
          </div>
          <div aria-live="polite">
            {#if odpoved}<p class="astrolab__vazba">{nezlomitelne(odpoved.vazba)}</p>{/if}
            {#if odpoved?.id === 'stoupa'}{#each ZAVER as z (z)}<p class="astrolab__vazba">{nezlomitelne(z)}</p>{/each}{/if}
          </div>
          {#if odpoved?.id === 'stoupa'}<div class="blok__akce"><button type="button" class="blok__tl blok__tl--tiche" onclick={odZacatku}>Od začátku</button></div>{/if}
        {/if}

        {#if mereni.length}
          <dl class="mereni">
            {#each mereni as m, j (j)}<div><dt>{j ? 'O půl hodiny později' : 'První měření'}</dt><dd>{stupne(m)}</dd></div>{/each}
          </dl>
        {/if}
      </div>
    {/snippet}
  </Kresba>
</div>

<style>
  .astrolab {
    /* Mosaz přístroje je barva látky, barvu období nese pravítko. */
    --a-mosaz: #C79A4B; --a-ryska: #4E3712; --a-hvezda: #FFD9A0;
    max-width: 720px; margin: var(--s-7) auto var(--s-6);
  }
  /* Pokyn stojí hned pod plátnem, posuvník až pod ním. */
  .astrolab :global(.kresba) { display: flex; flex-direction: column; max-width: none; margin: 0; }
  .astrolab :global(.kresba__popis) { order: 1; min-height: 7.5em; }
  .astrolab :global(.kresba__ovladani) { order: 2; align-items: stretch; }
  @media (min-width: 700px) { .astrolab :global(.kresba__popis) { min-height: 3em; } }

  .nebe { fill: var(--k-tma); }
  .drobna { fill: var(--na-papiru); opacity: .55; }
  .hvezda { fill: var(--a-hvezda); }
  .snurka { fill: none; stroke: var(--k-svetlo); stroke-width: 1.6; }
  .krouzek { fill: none; stroke: var(--a-mosaz); stroke-width: 3.5; }
  .mosaz { fill: var(--a-mosaz); }
  .ryska { fill: none; stroke: var(--a-ryska); stroke-width: 1; opacity: .7; }
  .ryska--slaba { opacity: .3; }
  .stupne { fill: none; stroke: var(--a-ryska); stroke-width: .5; }
  .stupne--pet { stroke-width: 1.2; }

  .kotouc, .pravitko { transition-property: none; }
  .pravitko--tahne { cursor: grab; touch-action: none; user-select: none; }
  .pravitko__cil { fill: transparent; }
  .pravitko__tvar { fill: var(--pp); }
  .hledi { fill: var(--k-svetlo); stroke: var(--pp); stroke-width: 1.5; }
  .dirka { fill: var(--k-tma); }
  .paprsek { fill: none; stroke: var(--na-papiru); stroke-width: 1.2; stroke-dasharray: 3 5; opacity: .75; }
  .oko { fill: var(--na-papiru); }
  .oko__zornice, .cep { fill: var(--k-tma); }
  .hledi__vzdalene { fill: none; stroke: var(--a-mosaz); stroke-width: 5; }
  .hledi__vzdalene--sviti { stroke: var(--a-hvezda); }
  .majak { fill: var(--k-stin); }

  .astrolab__panel { display: grid; gap: var(--s-3); padding-top: var(--s-1); }
  .astrolab__panel .blok__akce { margin: 0; }
  .astrolab__hrot { margin: 0; color: var(--ink-2); font-variant-numeric: lining-nums tabular-nums; }
  .astrolab__vazba { margin: 0; font-family: var(--font-serif); font-size: var(--fs-listek); line-height: 1.5; color: var(--ink); }
  .astrolab__vazba + .astrolab__vazba { margin-top: var(--s-3); }
  .mereni { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--s-3); margin: 0; padding-top: var(--s-3); border-top: 1px dashed var(--tuzka); font-family: var(--font-sans); }
  .mereni dt { font-size: var(--fs-drobny); color: var(--ink-2); }
  .mereni dd { margin: 0; font-size: var(--fs-ovladani); font-weight: 600; color: var(--ink); }
</style>
