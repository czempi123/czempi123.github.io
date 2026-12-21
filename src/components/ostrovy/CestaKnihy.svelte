<script lang="ts">
  // Cesta knihy (celek 14, K1): výstřižek staré mapy jako Kde to bylo?, na něm kniha. Student ji chytí a táhne na
  // další zastávku (zakroužkovanou perem); puštěná blízko se zachytí, jinde se vrátí. Bez tažení: tlačítko Další
  // zastávka, klepnutí na zakroužkované místo, nebo na mapě šipky a Enter. Kniha letí obloukem; let jde zastavit
  // (Zastavit pohyb) a při omezeném pohybu kniha skočí rovnou. Pod mapou karta zastávky: rok, kdo a věta, co se tu
  // stalo s otázkou; čtečka ji slyší po každém přesunu. Odbočka (Fustát) vede stranou a kniha se z ní vrací.
  // Ukládá se jen, kam student došel (bez zápisu do deníku). Logika: src/lib/cesta-knihy.ts.
  // Použití v MDX (obsah v src/content/bloky/cesta-knihy.yaml, druh: cesta-knihy):
  // <CestaKnihy id="cesta-knihy" />
  import { onMount, tick, untrack } from 'svelte';
  import { stavBloku, ulozStavBloku, smazStavBloku } from '../../lib/denik';
  import { radek, odstavce } from '../../lib/bloky';
  import { omezenyPohyb, delkaTokenu } from '../../lib/pohyb';
  import {
    useky, prosleUseky, cestaUseku, bodNaUseku, delkaUseku, plynule, stranaPopisku, vZachytu, vetaZastavky,
    platnyStavKnihy, type Bod, type Usek, type ZastavkaOstrova,
  } from '../../lib/cesta-knihy';
  import RamAktivity from './RamAktivity.svelte';
  import BlokDal from './BlokDal.svelte';
  import type { Dal } from './bloky-typy';

  interface BlokKnihy {
    obdobi: number;
    nadtitulek: string;
    nazev: string;
    scena?: string;
    otazka: string;
    kniha: string;
    zaver?: string;
    sirka: number;
    vyska: number;
    pevnina: string;
    meritko: { px: number; km: number };
    zastavky: ZastavkaOstrova[];
  }
  interface Props { id: string; blok: BlokKnihy; dal?: Dal }
  let { id, blok, dal }: Props = $props();

  const pocet = $derived(blok.zastavky.length);
  let n = $state(0);
  // Poloha knihy v jednotkách výřezu; před hydratací stojí na první zastávce.
  let poloha = $state<Bod>(untrack(() => blok.zastavky[0].xy));
  let leti = $state(false);
  let tazeni = $state(false);
  let smiPohyb = $state(false);
  let bezi = $state(true);
  let hlaseni = $state('');
  let svg = $state<SVGSVGElement>();
  let mapa = $state<HTMLElement>();
  let oblast = $state<HTMLElement>();
  let knihaPrvek = $state<SVGGElement>();
  let snimek = 0;

  const ted = $derived(blok.zastavky[n]);
  const dalsi = $derived(blok.zastavky[n + 1] as ZastavkaOstrova | undefined);
  const posledni = $derived(n === pocet - 1);
  const prosle = $derived(prosleUseky(blok.zastavky, n));
  const pristi = $derived(dalsi ? useky(blok.zastavky, n, n + 1) : []);
  // Místa, kudy kniha už prošla (bez běžícího), každé jednou.
  const navstivena = $derived([...new Map(blok.zastavky.slice(0, n).map((z) => [z.nazev, z])).values()].filter((z) => z.nazev !== ted.nazev));
  const stejneMisto = $derived(!!dalsi && dalsi.nazev === ted.nazev);
  const stranaTed = $derived(stranaPopisku(ted.xy, dalsi && !stejneMisto ? dalsi.xy : undefined, blok.sirka));
  const stranaDalsi = $derived(dalsi ? stranaPopisku(dalsi.xy, ted.xy, blok.sirka) : 'vpravo');
  const k = $derived(blok.sirka / 600);
  const ram = (x: number) => ({ x: x * k, y: x * k, width: blok.sirka - 2 * x * k, height: blok.vyska - 2 * x * k });

  onMount(() => {
    smiPohyb = !omezenyPohyb();
    n = platnyStavKnihy(stavBloku(id), pocet);
    poloha = blok.zastavky[n].xy;
    // touch-action na prvku uvnitř SVG Chromium nebere: stránka by se při tažení knihy prstem posouvala.
    // Dotyk na knize proto zastaví posun sám (nepasivní posluchač); jinde na mapě se stránka posouvá dál.
    const bezPosunu = (e: TouchEvent) => { if (blok.zastavky[n + 1]) e.preventDefault(); };
    knihaPrvek?.addEventListener('touchstart', bezPosunu, { passive: false });
    return () => {
      cancelAnimationFrame(snimek);
      knihaPrvek?.removeEventListener('touchstart', bezPosunu);
    };
  });

  /** Let po úsecích; bez pohybu (omezený, zastavený) kniha skočí rovnou. */
  function let_(trasa: Usek[]) {
    cancelAnimationFrame(snimek);
    if (!trasa.length || !smiPohyb || !bezi) {
      leti = false;
      poloha = blok.zastavky[n].xy;
      return;
    }
    const zaklad = delkaTokenu('--d-kamera', 600);
    const delky = trasa.map((u) => zaklad * (0.6 + (1.4 * delkaUseku(u)) / blok.sirka));
    const celkem = delky.reduce((a, b) => a + b, 0);
    if (celkem <= 0) {
      leti = false;
      poloha = blok.zastavky[n].xy;
      return;
    }
    leti = true;
    const start = performance.now();
    const krok = (cas: number) => {
      let t = cas - start;
      let i = 0;
      while (i < trasa.length - 1 && t > delky[i]) t -= delky[i++];
      const hotovo = i === trasa.length - 1 && t >= delky[i];
      poloha = bodNaUseku(trasa[i], hotovo ? 1 : plynule(Math.min(1, t / delky[i])));
      if (hotovo) {
        leti = false;
        poloha = blok.zastavky[n].xy;
      } else snimek = requestAnimationFrame(krok);
    };
    snimek = requestAnimationFrame(krok);
  }

  function prejdi(kam: number, { letem = true } = {}) {
    if (kam < 0 || kam >= pocet || kam === n) return;
    const trasa = letem && Math.abs(kam - n) === 1 ? useky(blok.zastavky, n, kam) : [];
    if (trasa.length) poloha = trasa[0].a;
    n = kam;
    hlaseni = vetaZastavky(blok.zastavky[kam], kam + 1, pocet);
    ulozStavBloku(id, { n: kam });
    let_(trasa);
  }

  const dopredu = () => prejdi(n + 1);
  const zpet = () => prejdi(n - 1);

  // Tlačítko Další zastávka na poslední zastávce zmizí; fokus jde na Konec cesty jako u ostatních bloků
  // (P8 celku 14: jinak spadl na začátek stránky).
  async function tlacitkemDopredu() {
    dopredu();
    if (!posledni) return;
    await tick();
    (oblast ?? mapa)?.focus();
  }

  function prepniPohyb() {
    bezi = !bezi;
    if (!bezi && leti) {
      cancelAnimationFrame(snimek);
      leti = false;
      poloha = blok.zastavky[n].xy;
    }
  }

  // Tažení: souřadnice ukazatele převedené do jednotek výřezu.
  function bodVyrezu(e: PointerEvent): Bod {
    const r = svg!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * blok.sirka, ((e.clientY - r.top) / r.height) * blok.vyska];
  }
  /** Poloměr zachycení: aspoň 28 px na obrazovce, ať se trefí i prst na telefonu. */
  function polomer(): number {
    const r = svg!.getBoundingClientRect();
    return Math.max(36, (28 * blok.sirka) / Math.max(1, r.width));
  }

  function chyt(e: PointerEvent) {
    if (!svg || !dalsi || e.button > 0) return;
    e.preventDefault();
    e.stopPropagation();
    cancelAnimationFrame(snimek);
    leti = false;
    tazeni = true;
    (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    poloha = bodVyrezu(e);
  }
  function tahni(e: PointerEvent) {
    if (!tazeni || !svg) return;
    poloha = bodVyrezu(e);
  }
  function pust(e: PointerEvent) {
    if (!tazeni || !svg) return;
    tazeni = false;
    const bod = bodVyrezu(e);
    if (dalsi && vZachytu(bod, dalsi.xy, polomer())) {
      prejdi(n + 1, { letem: false });
      return;
    }
    // Vedle: kniha se vrátí na zastávku (letem, když smí).
    const zpatky: Usek = { a: bod, b: ted.xy, odbocka: false };
    poloha = bod;
    let_(delkaUseku(zpatky) > 1 ? [zpatky] : []);
  }
  function zrus() {
    if (!tazeni) return;
    tazeni = false;
    poloha = ted.xy;
  }

  function klavesa(e: KeyboardEvent) {
    if (['ArrowRight', 'ArrowDown', 'Enter', ' '].includes(e.key)) {
      e.preventDefault();
      dopredu();
    } else if (['ArrowLeft', 'ArrowUp'].includes(e.key)) {
      e.preventDefault();
      zpet();
    }
  }

  async function znovu() {
    cancelAnimationFrame(snimek);
    leti = false;
    n = 0;
    poloha = blok.zastavky[0].xy;
    hlaseni = `Kniha je zpátky na začátku: ${blok.zastavky[0].nazev}.`;
    smazStavBloku(id);
    await tick();
    mapa?.focus();
  }
</script>

{#snippet vazba()}
  {#if blok.zaver}
    <p class="blok__zpetna-titulek">Konec cesty</p>
    {#each odstavce(blok.zaver) as o, i (i)}<p>{@html o}</p>{/each}
  {/if}
{/snippet}

{#snippet akce()}<BlokDal {dal} />{/snippet}

<RamAktivity
  {id}
  obdobi={blok.obdobi}
  trida="kniha-blok"
  nadtitulek={blok.nadtitulek}
  nazev={blok.nazev}
  labelledby={`${id}-otazka`}
  vazba={posledni && blok.zaver ? vazba : undefined}
  vazbaPopisek="Konec cesty"
  cerstve={false}
  bind:vazbaPrvek={oblast}
  znovu={n > 0 ? znovu : undefined}
  hlavni={posledni && dal ? akce : undefined}
>
  {#if blok.scena}
    {#each odstavce(blok.scena) as o, i (i)}<p class="blok__scena" data-cast="scena">{@html o}</p>{/each}
  {/if}
  <h3 class="t-h3 blok__otazka blok__otazka--mala" id={`${id}-otazka`} data-cast="otazka">{@html radek(blok.otazka)}</h3>
  {#if n === 0}<p class="cesta__napoveda">Chyť knihu a táhni ji do zakroužkovaného města.</p>{/if}

  <!-- Mapa jako jedna plocha: šipky a Enter (role application, ať čtečka pustí šipky dál). -->
  <div
    class={['cesta', tazeni && 'cesta--tazeni']}
    data-cast="moznosti"
    role="application"
    tabindex="0"
    aria-label={`Mapa: ${blok.kniha} ${ted.kde}, ${ted.odbocka ? 'odbočka' : 'zastávka'} ${n + 1} z ${pocet}`}
    aria-describedby={`${id}-klavesy`}
    onkeydown={klavesa}
    bind:this={mapa}
  >
    <svg bind:this={svg} viewBox={`0 0 ${blok.sirka} ${blok.vyska}`} style={`--k:${k}`} aria-hidden="true" focusable="false">
      <use href={blok.pevnina} class="linka linka--1" />
      <use href={blok.pevnina} class="mezera mezera--1" />
      <use href={blok.pevnina} class="linka linka--2" />
      <use href={blok.pevnina} class="mezera mezera--2" />
      <use href={blok.pevnina} class="pevnina" />
      <g class="ram">
        <rect class="ram__vnejsi" {...ram(4)} />
        <rect class="ram__stupnice" {...ram(7)} />
        <rect class="ram__vnitrni" {...ram(9.5)} />
      </g>

      {#each prosle as u, i (i)}<path class={['trasa', u.odbocka && 'trasa--odbocka']} d={cestaUseku(u)} />{/each}
      {#if !leti && !tazeni}{#each pristi as u, i (i)}<path class="trasa trasa--pristi" d={cestaUseku(u)} />{/each}{/if}

      {#each navstivena as z (z.nazev)}
        <g transform={`translate(${z.xy[0]} ${z.xy[1]})`}><g class="mer"><circle r="4" class="bod--prosly" /></g></g>
      {/each}

      {#if dalsi && !stejneMisto}
        <!-- Příští zastávka: kroužek perem; klepnutí sem pošle knihu taky. -->
        <g class="cil" transform={`translate(${dalsi.xy[0]} ${dalsi.xy[1]})`} data-cil={dalsi.nazev} onclick={dopredu} role="presentation">
          <g class="mer">
            <circle r="22" class="cil__plocha" />
            <circle r="11" class="cil__kruh" />
            <circle r="2.6" class="cil__stred" />
            <text class="popisek popisek--cil" x={stranaDalsi === 'vlevo' ? -16 : 16} y="5" text-anchor={stranaDalsi === 'vlevo' ? 'end' : 'start'}>{dalsi.nazev}</text>
          </g>
        </g>
      {/if}

      <g transform={`translate(${ted.xy[0]} ${ted.xy[1]})`} class="ted">
        <g class="mer">
          <circle r="8" class="bod__kruh" /><circle r="3" class="bod__stred" />
          <text class="popisek" x={stranaTed === 'vlevo' ? -14 : 14} y={stejneMisto ? -12 : 20} text-anchor={stranaTed === 'vlevo' ? 'end' : 'start'}>{ted.nazev}</text>
        </g>
      </g>

      <!-- Kniha: chytí se ukazatelem; touch-action jen na ní, stránka kolem se dál posouvá. -->
      <g class="kniha-obal" transform={`translate(${Math.round(poloha[0] * 10) / 10} ${Math.round(poloha[1] * 10) / 10})`}>
        <g
          class={['kniha', dalsi && 'kniha--tahni']}
          onpointerdown={chyt}
          onpointermove={tahni}
          onpointerup={pust}
          onpointercancel={zrus}
          role="presentation"
          data-kniha
          bind:this={knihaPrvek}
        >
          <g class="mer">
            <ellipse cx="0" cy="-2" rx="14" ry="3.2" class="kniha__stin" />
            <path class="kniha__listy" d="M-13 -9 L13 -9 L15 -12 L15 -27 L-11 -27 Z" />
            <rect class="kniha__desky" x="-15" y="-27" width="26" height="18" rx="1.6" />
            <path class="kniha__hrbet" d="M-11 -27 L-11 -9" />
            <path class="kniha__ozdoba" d="M-6 -21 L7 -21 M-6 -17 L4 -17" />
            <circle r="30" cy="-14" class="kniha__plocha" />
          </g>
        </g>
      </g>
    </svg>
  </div>
  <p class="vizualne-skryte" id={`${id}-klavesy`}>Šipkou vpravo nebo Enterem pošleš knihu na další zastávku, šipkou vlevo zpět.</p>
  <p class="cesta__podklad t-popisek">Podklad: Natural Earth.</p>

  <div class="zastavka" data-zastavka={n + 1}>
    <p class="zastavka__poradi t-popisek">{ted.odbocka ? 'Odbočka' : 'Zastávka'} {n + 1} z {pocet}</p>
    <p class="zastavka__misto"><strong>{ted.nazev}</strong> <span class="zastavka__rok">{ted.rok}</span></p>
    {#if ted.kdo}<p class="zastavka__kdo">{ted.kdo}</p>{/if}
    <p class="zastavka__veta">{@html radek(ted.veta)}</p>
  </div>

  <div class="blok__akce cesta__akce">
    {#if !posledni}
      <button type="button" class="blok__tl blok__tl--hlavni" onclick={tlacitkemDopredu}>Další zastávka<span class="vizualne-skryte">: {dalsi?.nazev}</span></button>
    {/if}
    <button type="button" class="blok__tl blok__tl--tiche" onclick={zpet} disabled={n === 0}>Zpět</button>
    {#if smiPohyb}
      <button type="button" class="blok__tl blok__tl--tiche cesta__pohyb" onclick={prepniPohyb} aria-pressed={!bezi}>{bezi ? 'Zastavit pohyb' : 'Pustit pohyb'}</button>
    {/if}
  </div>
  <p class="vizualne-skryte" aria-live="polite">{hlaseni}</p>
</RamAktivity>

<style>
  /* Výstřižek staré mapy jako Kde to bylo? a mini mapa: moře šrafované tužkou, vodní linky, pevnina na lístku.
     Body, popisky a kniha jsou ve skupině .mer, která se na telefonu zvětší (výřez 1000 jednotek je tam asi 350 px). */
  .cesta { position: relative; max-width: 860px; margin: var(--s-3) 0 var(--s-1); --mer: 1.3; }
  .cesta:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
  .cesta__napoveda { margin: 0 0 var(--s-2); font-family: var(--font-ruka); font-size: var(--fs-ruka); line-height: var(--lh-ruka); color: var(--ruka); }
  svg {
    display: block;
    width: 100%;
    height: auto;
    background:
      repeating-linear-gradient(0deg, color-mix(in srgb, var(--tuzka) 38%, transparent) 0 0.7px, transparent 0.7px 6px),
      var(--list);
    background-repeat: repeat, no-repeat;
    box-shadow: var(--lezi);
    overflow: hidden;
  }
  .linka { fill: none; stroke: var(--tuzka); stroke-linejoin: round; }
  .mezera { fill: none; stroke: var(--list); stroke-linejoin: round; }
  .linka--1 { stroke-width: calc(14px * var(--k)); opacity: 0.16; }
  .mezera--1 { stroke-width: calc(11px * var(--k)); }
  .linka--2 { stroke-width: calc(6px * var(--k)); opacity: 0.28; }
  .mezera--2 { stroke-width: calc(3.5px * var(--k)); }
  .pevnina { fill: var(--listek); stroke: var(--ink-2); stroke-width: calc(1px * var(--k)); stroke-linejoin: round; }
  .ram { fill: none; stroke: var(--ink-2); }
  .ram__vnejsi { stroke-width: calc(1.4px * var(--k)); }
  .ram__stupnice { stroke-width: calc(3px * var(--k)); stroke-dasharray: calc(26px * var(--k)) calc(26px * var(--k)); }
  .ram__vnitrni { stroke-width: calc(0.7px * var(--k)); }

  /* Čáry v pixelech obrazovky, ať jsou stejně silné na telefonu i notebooku. */
  .trasa { fill: none; stroke: var(--ink-2); stroke-width: 2.4px; stroke-linecap: round; vector-effect: non-scaling-stroke; }
  .trasa--odbocka { stroke-dasharray: 2px 5px; }
  .trasa--pristi { stroke: var(--pero); stroke-width: 2px; stroke-dasharray: 7px 6px; opacity: 0.85; }

  .mer { transform: scale(var(--mer)); }
  /* Polohu bodů a knihy nese atribut transform; omezený pohyb dává všemu přechod 0,01 ms, a ten by kroužek
     a knihu nechal chvíli na staré zastávce (klepnutí by padlo vedle). Pohyb knihy řídí let, ne přechod. */
  .cil, .ted, .kniha-obal { transition-property: none; }
  .bod--prosly { fill: var(--ink-2); }
  .bod__kruh { fill: var(--list); stroke: var(--p); stroke-width: 2.4; }
  .bod__stred { fill: var(--p); }
  .cil { cursor: pointer; }
  .cil__plocha { fill: transparent; }
  .cil__kruh { fill: none; stroke: var(--pero); stroke-width: 2.2; }
  .cil__stred { fill: var(--pero); }
  .popisek { font-family: var(--font-sans); font-size: 15px; font-weight: 600; fill: var(--ink); paint-order: stroke; stroke: var(--listek); stroke-width: 4px; stroke-linejoin: round; }
  .popisek--cil { font-family: var(--font-ruka); font-size: 17px; font-weight: 400; fill: var(--pero); }

  .kniha { touch-action: none; }
  .kniha--tahni { cursor: grab; }
  .cesta--tazeni .kniha--tahni { cursor: grabbing; }
  .kniha__plocha { fill: transparent; }
  .kniha__stin { fill: var(--ink); opacity: 0.18; }
  .kniha__listy { fill: var(--list); stroke: var(--ink-2); stroke-width: 1; stroke-linejoin: round; }
  .kniha__desky { fill: var(--p); stroke: var(--ink); stroke-width: 1; }
  .kniha__hrbet { stroke: var(--list); stroke-width: 1.4; opacity: 0.7; }
  .kniha__ozdoba { stroke: var(--list); stroke-width: 1.2; stroke-linecap: round; opacity: 0.8; }
  /* Zvednutá kniha při tažení: větší stín (jen transform a opacity). */
  .cesta--tazeni .kniha__stin { opacity: 0.1; }
  .cesta--tazeni .kniha .mer { transform: scale(calc(var(--mer) * 1.12)) translateY(-3px); }

  .cesta__podklad { margin: 0 0 var(--s-3); color: var(--ink-2); }

  .zastavka { border-left: 3px solid var(--p); padding: var(--s-1) 0 var(--s-1) var(--s-3); min-height: 7.5em; }
  .zastavka p { margin: 0; }
  .zastavka__poradi { color: var(--ink-2); }
  .zastavka__misto { font-family: var(--font-sans); font-size: var(--fs-ovladani, 1.05rem); margin-top: var(--s-1) !important; }
  .zastavka__rok { color: var(--ink-2); margin-left: var(--s-1); }
  .zastavka__kdo { color: var(--ink-2); font-style: italic; }
  .zastavka__veta { margin-top: var(--s-2) !important; font-family: var(--font-serif); }

  /* Na telefonu výřez vyjde asi na třetinu: body, popisky a knihu zvětšíme. */
  @container (max-width: 560px) { .cesta { --mer: 2.6; } }
</style>
