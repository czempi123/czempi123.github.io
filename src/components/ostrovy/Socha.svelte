<script lang="ts">
  // Socha: kresba na profilu Plótína. Na soše z hlíny visí postupně šest hotových vět. Student u každé rozhodne, jestli
  // je to nános: přitáhne dláto, klepne na kus, nebo použije tlačítko. Závist, výmluva a zbabělost odpadnou a pod nimi
  // je zlato; ticho, smutek a jiná řeč dláto zastaví. Na konci tvář nevznikne, zůstane otázka, kdo určí, co je nános.
  // Vlastní text se nepíše. Kus se pohne jen po činu studenta, při omezeném pohybu leží hned na zemi.
  // Rám Kresba.svelte, cedulky, texty a tvary src/lib/socha.ts. Nic se neukládá.
  // Použití v MDX: <Socha id="socha" />
  import { onMount, tick } from 'svelte';
  import Kresba from './Kresba.svelte';
  import KresbaListek from './KresbaListek.svelte';
  import { NADTITULKY_KRESEB, NAZVY_KRESEB, natrzenyPruh } from '../../lib/kresby';
  import { delkaTokenu, prubeh } from '../../lib/pohyb';
  import { nezlomitelne } from '../../lib/sazba.js';
  import { bodVKresbe, vMezich } from '../../lib/tah';
  import {
    CEDULKY, DLATO, NAMITKA, PLATNO_SOCHY, PODSTAVEC, SKLADY, SOCHA, STIN_SOCHY, VRYP, VYKLAD, hrouda, naZem, osvetleni, otazkaCedulky, popisKonce,
    poUderu, vazbaKusu, type IdCedulky, type StavKusu,
  } from '../../lib/socha';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 2 }: Props = $props();

  const NAZEV = NAZVY_KRESEB.Socha;
  let pohled = $state('socha');
  let i = $state(0);
  let konec = $state(false);
  let stavy = $state<Partial<Record<IdCedulky, StavKusu>>>({});
  let nazor = $state<string | null>(null);
  let dlato = $state<{ x: number; y: number }>({ ...DLATO });
  /** pád posledního odseknutého kusu 0…1 */
  let pad = $state(1);
  let seka = $state(false);
  let panel = $state<HTMLDivElement>();

  let c = $derived(CEDULKY[i]);
  let stav = $derived(stavy[c.id]);
  let lzeSekat = $derived(!konec && !seka && (!stav || (stav === 'nechano' && !!c.nanos)));
  let popis = $derived(konec ? popisKonce(stavy) : stav && !seka ? vazbaKusu(c, stav) : otazkaCedulky(i));
  let naZemi = $derived(CEDULKY.filter((k) => stavy[k.id] === 'odseknuto').map((k) => k.id));

  let zrus = () => {};
  onMount(() => () => zrus());

  async function fokus() {
    await tick();
    panel?.querySelector<HTMLButtonElement>('.blok__tl--hlavni, button')?.focus({ preventScroll: true });
  }
  /** Dláto dojede ke kusu, kus odpadne nebo dláto odskočí, a dláto se vrátí. */
  function sekni() {
    if (!lzeSekat) return;
    const vysledek = poUderu(c);
    const od = { ...dlato };
    const cil = { x: c.x + c.r * 0.6, y: c.y + c.r * 0.4 };
    seka = true;
    zrus = prubeh(delkaTokenu('--d-presun', 320), (k) => (dlato = { x: od.x + (cil.x - od.x) * k * k, y: od.y + (cil.y - od.y) * k * k }), () => {
      stavy[c.id] = vysledek;
      if (vysledek === 'odseknuto') pad = 0;
      zrus = prubeh(delkaTokenu('--d-kamera', 600), (k) => {
        if (vysledek === 'odseknuto') pad = k * k;
        const zpet = 1 - (1 - k) ** 3;
        dlato = { x: cil.x + (DLATO.x - cil.x) * zpet, y: cil.y + (DLATO.y - cil.y) * zpet };
      }, () => {
        seka = false;
        fokus();
      });
    });
  }
  function nechej() {
    if (seka || stav) return;
    stavy[c.id] = 'nechano';
    fokus();
  }
  async function dalsi() {
    if (i < CEDULKY.length - 1) i += 1;
    else konec = true;
    await tick();
    panel?.querySelector('button')?.focus({ preventScroll: true });
  }
  function odZacatku() {
    zrus();
    i = 0;
    konec = false;
    stavy = {};
    nazor = null;
    pad = 1;
    seka = false;
    dlato = { ...DLATO };
    tick().then(() => panel?.querySelector('button')?.focus({ preventScroll: true }));
  }

  // Tažení dláta: zkratka za tlačítko Odseknout. Puštěné dřív se vrátí.
  let posun: { x: number; y: number } | null = null;
  function chyt(e: PointerEvent & { currentTarget: SVGGElement }) {
    if (!lzeSekat) return;
    zrus();
    e.currentTarget.setPointerCapture(e.pointerId);
    const b = bodVKresbe(e.currentTarget, e);
    posun = { x: b.x - dlato.x, y: b.y - dlato.y };
  }
  function tahni(e: PointerEvent & { currentTarget: SVGGElement }) {
    if (!posun) return;
    const b = bodVKresbe(e.currentTarget, e);
    dlato = { x: vMezich(b.x - posun.x, 20, sirka - 20), y: vMezich(b.y - posun.y, 20, zem) };
    if (Math.hypot(dlato.x - c.x, dlato.y - c.y) < c.r) {
      posun = null;
      sekni();
    }
  }
  function pust() {
    if (!posun) return;
    posun = null;
    const od = { ...dlato };
    zrus = prubeh(delkaTokenu('--d-listek', 240), (k) => (dlato = { x: od.x + (DLATO.x - od.x) * k, y: od.y + (DLATO.y - od.y) * k }));
  }

  const { sirka, vyska, zem } = PLATNO_SOCHY;
  const f = (n: number) => Math.round(n * 10) / 10;
  function misto(id: IdCedulky, x: number, y: number): string {
    const k = naZemi.indexOf(id);
    if (k < 0) return `translate(${x} ${y})`;
    const cil = naZem(k);
    const p = id === c.id && !konec ? pad : 1;
    return `translate(${f(x + (cil.x - x) * Math.sqrt(p))} ${f(y + (cil.y - y) * p)}) rotate(${f(cil.uhel * p)}) scale(${f(1 - 0.25 * p)})`;
  }
</script>

<div class="socha" data-konec={konec}>
  <Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.Socha} nazev={NAZEV} pohledy={[{ id: 'socha', nazev: 'Socha bez tváře, dláto a cedulky' }]} bind:pohled {popis} viewBox="0 0 {sirka} {vyska}" maPohyb={false}>
    {#snippet kresba()}
      <path class="zem" d={natrzenyPruh(-20, sirka + 20, zem, vyska + 10, { semeno: 4 })} />
      <path class="podstavec k-vystrih" d={PODSTAVEC} />
      <path class="telo k-vystrih" d={SOCHA} />
      <clipPath id="{id}-obrys"><path d={SOCHA} /></clipPath>
      <path class="stin" clip-path="url(#{id}-obrys)" d={STIN_SOCHY} />
      <path class="sklady" d={SKLADY} />

      <!-- Zlato je pod každým kusem; vidět je, až když kus odpadne. -->
      <g clip-path="url(#{id}-obrys)">
      {#each CEDULKY as k, j (k.id)}
        {#if stavy[k.id] === 'odseknuto'}
          <g transform="translate({k.x} {k.y})">
            <path class="dulek" d={hrouda(k.r * 1.04, j + 3)} />
            <path class="zlato" d={hrouda(k.r * 0.86, j + 3)} />
            <path class="lesk" d="M{f(-k.r * 0.45)},{f(-k.r * 0.1)} L{f(k.r * 0.1)},{f(-k.r * 0.5)} M{f(-k.r * 0.2)},{f(k.r * 0.2)} L{f(k.r * 0.4)},{f(-k.r * 0.25)}" />
          </g>
        {/if}
      {/each}
      </g>
      {#each CEDULKY as k, j (k.id)}
        {@const svetlo = osvetleni(k.r)}
        <!-- Klepnutí na kus je zkratka za tlačítko pod kresbou. -->
        <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
        <g class="kus" class:kus--ted={k.id === c.id && lzeSekat} class:kus--patri={stavy[k.id] === 'narazilo'} data-kus={k.id} data-stav={stavy[k.id] ?? 'visi'}
          transform={misto(k.id, k.x, k.y)} onclick={() => k.id === c.id && sekni()}>
          {#if k.id === c.id && lzeSekat}<circle class="kus__cil" r="30" />{/if}
          <path class="kus__hlina" d={hrouda(k.r, j + 1)} />
          <path class="kus__svetlo" d={hrouda(svetlo.d, j + 6)} transform="translate({svetlo.x} {svetlo.y})" />
          {#if stavy[k.id] === 'narazilo'}<path class="zlato" d={VRYP} />{/if}
        </g>
      {/each}

      {#if !konec}
        <!-- Provázek od cedulky ke kusu, o kterém se rozhoduje. -->
        {#if stav !== 'odseknuto'}<path class="provazek" d="M{c.x},{c.y - c.r + 3} Q{(c.x + 200) / 2 + (c.x < 200 ? -14 : 14)},{(c.y + 32) / 2} {c.x < 200 ? 190 : 210},32" />{/if}
        <KresbaListek x={200} y={21} text={c.text} natoceni={i % 2 ? 1 : -1} semeno={i + 2} />
      {/if}

      <!-- Dláto: hrot je v bodě [0, 0]. -->
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <g class="dlato" class:dlato--tahne={lzeSekat} transform="translate({f(dlato.x)} {f(dlato.y)}) rotate(38)" onpointerdown={chyt} onpointermove={tahni} onpointerup={pust} onpointercancel={pust}>
        {#if lzeSekat}<rect class="dlato__cil" x="-10" y="-26" width="112" height="52" />{/if}
        <g class="k-vystrih">
          <path class="dlato__ocel" d="M0,-1 L12,-6 H46 V6 H12 L0,3 Z" />
          <path class="dlato__drevo" d="M44,-8 Q66,-13 86,-9 Q92,-8 92,0 Q92,8 86,9 Q66,13 44,8 Z" />
        </g>
        <path class="dlato__cara" d="M12,-6 V6 M54,-9 V9" />
      </g>
    {/snippet}

    {#snippet ovladani()}
      <div class="socha__panel" bind:this={panel}>
        {#if !konec}
          <div class="blok__akce">
            {#if !stav || seka}
              <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={sekni} disabled={seka}>Odseknout</button>
              <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={nechej} disabled={seka}>Nechat být</button>
            {:else}
              <button type="button" class="blok__tl blok__tl--hlavni" onclick={dalsi}>{i < CEDULKY.length - 1 ? 'Další cedulka' : 'Podívat se na sochu'}</button>
              {#if lzeSekat}<button type="button" class="blok__tl blok__tl--vedlejsi" onclick={sekni}>Přece jen odseknout</button>{/if}
            {/if}
          </div>
          <p class="socha__kolik">Cedulka {i + 1} z {CEDULKY.length}</p>
        {:else}
          <p class="socha__vazba">{nezlomitelne(VYKLAD)}</p>
          <div class="socha__namitka" role="group" aria-labelledby="{id}-namitka">
            <p class="socha__otazka" id="{id}-namitka">{nezlomitelne(NAMITKA.otazka)}</p>
            <div class="blok__akce">
              {#each NAMITKA.odpovedi as o (o.id)}
                <button type="button" class="blok__tl blok__tl--vedlejsi" aria-pressed={nazor === o.id} onclick={() => (nazor = o.id)}>{nezlomitelne(o.text)}</button>
              {/each}
            </div>
            <div aria-live="polite">
              {#if nazor}
                <p class="socha__vazba">{nezlomitelne(NAMITKA.odpovedi.find((o) => o.id === nazor)!.vazba)}</p>
                <p class="socha__vazba">{nezlomitelne(NAMITKA.zaver)}</p>
              {/if}
            </div>
          </div>
          <div class="blok__akce"><button type="button" class="blok__tl blok__tl--tiche" onclick={odZacatku}>Od začátku</button></div>
        {/if}
      </div>
    {/snippet}
  </Kresba>
</div>

<style>
  .socha {
    /* Barvy látky: suchá hlína, vlhká hrouda, zlato a ocel. Barvu období nese rukojeť dláta. */
    --s-hlina: #C9B49A; --s-hrouda: #8A6748; --s-zlato: #E3AE34; --s-lesk: #FFF1BF; --s-ocel: #8E979C; --s-cara: #6B5038;
    max-width: 720px; margin: var(--s-7) auto var(--s-6);
  }
  /* Otázka stojí hned pod plátnem, tlačítka až pod ní. */
  .socha :global(.kresba) { display: flex; flex-direction: column; max-width: none; margin: 0; }
  .socha :global(.kresba__popis) { order: 1; min-height: 9em; }
  .socha :global(.kresba__ovladani) { order: 2; align-items: stretch; }
  @media (min-width: 700px) { .socha :global(.kresba__popis) { min-height: 4.5em; } }

  .zem { fill: color-mix(in srgb, var(--k-stin) 30%, var(--list)); }
  .podstavec { fill: var(--k-stin); }
  .telo { fill: var(--s-hlina); }
  .sklady { fill: none; stroke: var(--s-cara); stroke-width: 1.4; stroke-linecap: round; opacity: .55; }
  .stin { fill: var(--s-cara); opacity: .16; }
  .dulek { fill: var(--s-cara); opacity: .8; }
  .kus__svetlo { fill: var(--s-lesk); opacity: .14; }
  .kus--patri .kus__svetlo { opacity: .22; }
  .zlato { fill: var(--s-zlato); }
  .lesk { fill: none; stroke: var(--s-lesk); stroke-width: 1.8; stroke-linecap: round; }

  .kus, .dlato { transition-property: none; }
  .kus__hlina { fill: var(--s-hrouda); }
  .kus--patri .kus__hlina { fill: color-mix(in srgb, var(--s-hlina) 82%, var(--s-hrouda)); }
  .kus--ted { cursor: pointer; }
  .kus--ted .kus__hlina { stroke: var(--s-lesk); stroke-width: 2; }
  .kus__cil, .dlato__cil { fill: transparent; }
  .provazek { fill: none; stroke: var(--ink); stroke-width: 1.3; stroke-linecap: round; pointer-events: none; }

  .dlato { pointer-events: none; }
  .dlato--tahne { pointer-events: auto; cursor: grab; touch-action: none; user-select: none; }
  .dlato__ocel { fill: var(--s-ocel); }
  .dlato__drevo { fill: var(--p); }
  .dlato__cara { fill: none; stroke: var(--k-svetlo); stroke-width: 1.4; opacity: .7; }

  .socha__panel { display: grid; gap: var(--s-3); padding-top: var(--s-1); }
  .socha__panel .blok__akce { margin: 0; }
  .socha__panel .blok__tl { text-align: left; }
  .socha__kolik { margin: 0; font-family: var(--font-sans); font-size: var(--fs-drobny); color: var(--ink-2); }
  .socha__vazba { margin: 0; font-family: var(--font-serif); font-size: var(--fs-listek); line-height: 1.5; color: var(--ink); }
  .socha__vazba + .socha__vazba { margin-top: var(--s-3); }
  .socha__namitka { display: grid; gap: var(--s-3); padding-top: var(--s-4); border-top: 1px dashed var(--tuzka); }
  .socha__otazka { margin: 0; font: 600 var(--fs-ovladani) / var(--lh-ovladani) var(--font-sans); color: var(--ink); }
</style>
