<script lang="ts">
  // Film Augustinovy hrušky (film-0, K2): osm záběrů koláže na rámu Film.svelte. Obsah a titulky:
  // src/content/bloky/augustin-hrusky.yaml; podklady docs/podklady/film-0-hrusky.md (d Co smí být v obraze).
  // Noc jen ze tří tónů (k-tma nebe, k-stin domy, zeď, koruna a zem, k-svetlo měsíc a kluci v měsíčním světle);
  // barvu období nese jen hruška (k-pp). Kluci nemají tváře ani jména.
  // Hrušeň je jedna kresba (snippet strom): záběr 2 ji ukáže plnou, záběr 4 zblízka, záběr 7 holou a záběr 8
  // jako stín na zdi. Pod otázkou v záběru 7 zůstane jediná barevná věc, poslední hruška v trávě.
  // Pohyb: v každém záběru jeden krátký, jen transform a opacity, pod :global(.film--pohyb) s rozepsanými
  // vlastnostmi; pauzu řeší rám. Bez pohybu (listování, omezený pohyb, první obraz před Pustit film) kreslí
  // každý záběr konec svého pohybu: kluci došli, hrušky leží v trávě, hozená hruška leží u prasat. Zastavený záběr
  // (Zastavit) kreslí taky konec pohybu, ne zamrzlý okamžik; Pokračovat pustí pohyb záběru znovu.
  // Smyčka (plamen lampy) se pod :root[data-klidny] vypne.
  // Použití v MDX: <Film id="augustin-hrusky" />  (src/components/bloky/Film.astro vybere tuhle scénu podle id)
  import type { ComponentProps } from 'svelte';
  import Film from './Film.svelte';
  import { natrzenyList, natrzenyPruh } from '../../lib/kresby';

  type Vlastnosti = Omit<ComponentProps<typeof Film>, 'scena'>;
  let vlastnosti: Vlastnosti = $props();

  const r1 = (c: number) => Math.round(c * 10) / 10;

  /** Kluk v tunice z profilu, bez tváře: tělo (tunika, ruce, nohy) a hlava. x je střed, y chodidla, s měřítko. */
  function kluk(x: number, y: number, s = 1) {
    const P = (body: number[][]) => 'M' + body.map(([a, b]) => `${r1(x + a * s)},${r1(y + b * s)}`).join(' L') + ' Z';
    return {
      telo: [
        P([[-6, -30], [6, -30], [8, -11], [-8, -11]]),
        P([[-5, -12], [-2, -12], [-3, 0], [-6.5, 0]]),
        P([[2, -12], [5, -12], [6.5, 0], [3, 0]]),
        P([[-6, -29], [-9, -15], [-6.5, -14], [-4, -26]]),
        P([[6, -29], [9, -15], [6.5, -14], [4, -26]]),
      ].join(' '),
      hlava: { cx: r1(x), cy: r1(y - 35 * s), r: r1(5 * s) },
    };
  }

  /** Prase z boku (d = 1 hlavou doprava): tělo, hlava s rypákem, ucho, čtyři nohy. */
  function prase(x: number, y: number, s = 1, d = 1) {
    const X = (a: number) => r1(x + a * s * d);
    const Y = (b: number) => r1(y + b * s);
    const elipsa = (cx: number, cy: number, rx: number, ry: number) =>
      `M${X(cx - rx)},${Y(cy)} a${r1(rx * s)},${r1(ry * s)} 0 1,0 ${r1(2 * rx * s * d)},0 a${r1(rx * s)},${r1(ry * s)} 0 1,0 ${r1(-2 * rx * s * d)},0 Z`;
    const ctyr = (a: number, b: number, w: number, h: number) => `M${X(a)},${Y(b)} L${X(a + w)},${Y(b)} L${X(a + w)},${Y(b + h)} L${X(a)},${Y(b + h)} Z`;
    return [
      elipsa(0, -12, 16, 9),
      elipsa(15, -14, 6.5, 6),
      ctyr(20, -16, 4.5, 5),
      `M${X(12)},${Y(-19)} L${X(15)},${Y(-26)} L${X(18)},${Y(-19)} Z`,
      ctyr(-12, -6, 3.5, 6), ctyr(-6, -6, 3.5, 6), ctyr(5, -6, 3.5, 6), ctyr(10, -6, 3.5, 6),
    ].join(' ');
  }

  // Hrušeň: kmen v počátku (0, 0) u země, koruna ze šesti kruhů nad ním. Měřítko a poloha dává každý záběr.
  const KORUNA = [[0, -96, 34], [-30, -80, 24], [30, -80, 24], [-16, -114, 22], [18, -116, 22], [0, -72, 20]] as const;
  /** hrušky na stromě (souřadnice ve stromě); záběr 2 všechny, záběr 4 ty, které spadnou, záběr 7 jen poslední */
  const PLODY = [[-38, -80], [-22, -66], [-8, -88], [12, -70], [30, -64], [40, -84], [-26, -104], [4, -112], [24, -100], [-12, -126], [18, -130], [-40, -94]] as const;
  const POSLEDNI = PLODY[1];

  // Záběr 1: ulice, domy (zdi bez oken, jen dveře), pět kluků přejde zleva doprava.
  const ULICE = natrzenyPruh(0, 340, 184, 240, { zub: 1.2, semeno: 3 });
  const DOMY = [{ x: 8, s: 74, v: 52 }, { x: 90, s: 92, v: 64 }, { x: 190, s: 70, v: 46 }, { x: 268, s: 80, v: 58 }];
  const KLUCI1 = [190, 214, 240, 263, 290].map((x, i) => kluk(x, 204 + (i % 2) * 4, 1.05));

  // Záběr 2 a 7: vinice v popředí, hrušeň za ní.
  const ZEM2 = natrzenyPruh(0, 340, 196, 240, { zub: 1.4, semeno: 4 });
  const VINICE = natrzenyPruh(0, 340, 224, 240, { zub: 3.2, krok: 9, semeno: 8 });
  const KULY = [18, 58, 98, 138, 178, 218, 258, 298];
  const STROM2 = { x: 236, y: 198, s: 0.95 };

  // Záběr 3: stůl, mísa, hrušky.
  const STENA3 = natrzenyList(4, 4, 332, 232, { zub: 1.4, semeno: 6 });
  const STUL = natrzenyPruh(0, 340, 168, 240, { zub: 0.8, semeno: 12 });
  const MISA_HRUSKY = [[-44, -6, 1.7, -0.3], [-18, -12, 1.8, 0.1], [10, -14, 1.75, -0.15], [36, -8, 1.7, 0.35], [-30, 4, 1.6, 0.2], [22, 4, 1.6, -0.25], [-4, 0, 1.7, 0]] as const;

  // Záběr 4: strom zblízka, tři kluci třesou větvemi, hrušky padají do trávy.
  const ZEM4 = natrzenyPruh(0, 340, 206, 240, { zub: 1.6, semeno: 9 });
  const STROM4 = { x: 176, y: 214, s: 1.55 };
  const KLUCI4 = [kluk(112, 216, 1.6), kluk(240, 216, 1.6), kluk(150, 218, 1.5)];
  /** padající hrušky: kde leží v trávě a odkud spadly (rozdíl proti poloze na stromě) */
  const PADLE4 = PLODY.slice(0, 9).map(([px, py], i) => {
    const sx = STROM4.x + px * STROM4.s, sy = STROM4.y + py * STROM4.s;
    const x = r1(sx + ((i * 37) % 11) - 5), y = 218 + ((i * 53) % 13);
    return { x, y, dx: r1(sx - x), dy: r1(sy - y), zpozdeni: r1(0.7 + ((i * 29) % 9) * 0.22) };
  });
  const ZUSTALY4 = PLODY.slice(9);

  // Záběr 5: náruče hrušek, kousnutí, hruška letí do trávy.
  const ZEM5 = natrzenyPruh(0, 340, 196, 240, { zub: 1.3, semeno: 14 });
  const KLUCI5 = [kluk(76, 214, 1.7), kluk(168, 216, 1.75), kluk(258, 214, 1.7)];
  const NARUC = [[-6, -2], [3, -4], [-1, -10], [8, 2], [-9, 5], [2, 4]] as const;
  const HOZENA5 = { x: 318, y: 212, dx: -142, dy: -66 };

  // Záběr 6: kamenná ohrada, kluci za zdí, prasata, tři hrušky přes zeď.
  const ZEM6 = natrzenyPruh(0, 340, 204, 240, { zub: 1.2, semeno: 16 });
  const ZED = natrzenyList(-6, 132, 176, 76, { zub: 1.2, semeno: 18 });
  const KAMENY = [[6, 142, 34], [44, 140, 40], [88, 142, 30], [122, 140, 38], [-2, 166, 40], [42, 168, 34], [80, 166, 42], [126, 168, 30], [8, 190, 36], [48, 190, 42], [94, 190, 34], [132, 190, 28]] as const;
  const KLUCI6 = [kluk(36, 166, 1.4), kluk(80, 168, 1.4), kluk(124, 166, 1.4)];
  const PRASATA = [prase(214, 222, 1.25, 1), prase(292, 228, 1.3, -1), prase(250, 236, 1.2, 1)];
  const HOZENE6 = [{ x: 236, y: 222, dx: -150, dy: -104, z: 0.4 }, { x: 274, y: 226, dx: -150, dy: -110, z: 1.9 }, { x: 312, y: 220, dx: -186, dy: -102, z: 3.4 }];

  // Záběr 7: tentýž strom holý, parta odchází na pravém okraji, poslední hruška spadne.
  const KLUCI7 = [kluk(302, 204, 0.8), kluk(318, 206, 0.8), kluk(334, 204, 0.8)];
  const POSLEDNI7 = (() => {
    const sx = STROM2.x + POSLEDNI[0] * STROM2.s, sy = STROM2.y + POSLEDNI[1] * STROM2.s;
    const x = r1(sx - 14), y = 201;
    return { x, y, dx: r1(sx - x), dy: r1(sy - y) };
  })();

  // Záběr 8: stěna, stín holé hrušně, stůl s lampou, Augustin diktuje, písař s tabulkou.
  const STENA8 = natrzenyList(4, 4, 332, 232, { zub: 1.4, semeno: 21 });
  const PODLAHA = natrzenyPruh(0, 340, 206, 240, { zub: 1, semeno: 11 });
  const STROM8 = { x: 262, y: 206, s: 1.25 };
  /** sedící postava bez tváře (z profilu, d = 1 tváří doprava); ruka zvednutá k diktování, nebo k tabulce */
  function sedici(x: number, y: number, s = 1, d = 1, ruka: 'diktuje' | 'pise' = 'diktuje') {
    const P = (body: number[][]) => 'M' + body.map(([a, b]) => `${r1(x + a * s * d)},${r1(y + b * s)}`).join(' L') + ' Z';
    const paze = ruka === 'diktuje' ? [[4, -40], [20, -32], [22, -35], [7, -45]] : [[4, -40], [16, -26], [19, -28], [7, -44]];
    return {
      telo: [P([[-9, -48], [7, -48], [9, -22], [26, -22], [27, -14], [24, 0], [18, 0], [19, -12], [-10, -12]]), P(paze)].join(' '),
      hlava: { cx: r1(x + 0.5 * s * d), cy: r1(y - 55 * s), r: r1(6.5 * s) },
    };
  }
  const AUGUSTIN = sedici(96, 206, 1.6, 1, 'diktuje');
  const PISAR = sedici(262, 206, 1.45, -1, 'pise');
</script>

{#snippet hruska(x: number, y: number, s = 1, uhel = 0)}
  <g class="k-pp hruska" transform="translate({x} {y}) rotate({uhel * 57.3}) scale({s})">
    <circle cx="0" cy="2" r="4.2" />
    <circle cx="0" cy="-2.6" r="2.8" />
  </g>
{/snippet}

{#snippet strom(x: number, y: number, s: number, plody: readonly (readonly [number, number])[], tvar = 'k-stin')}
  <g transform="translate({x} {y}) scale({s})">
    <g class="koruna">
      <g class="{tvar} k-vystrih">
        <path d="M-6,0 L-4,-70 L4,-70 L7,0 Z" />
        <path d="M-2,-60 L-26,-82 L-23,-85 L1,-66 Z" />
        <path d="M2,-62 L28,-84 L31,-81 L5,-56 Z" />
        {#each KORUNA as [cx, cy, r] (cx + ' ' + cy)}<circle {cx} {cy} {r} />{/each}
      </g>
      {#each plody as [px, py] (px + ' ' + py)}{@render hruska(px, py)}{/each}
    </g>
  </g>
{/snippet}

{#snippet postava(k: { telo: string; hlava: { cx: number; cy: number; r: number } }, tvar = 'k-svetlo')}
  <g class="{tvar} k-vystrih">
    <path d={k.telo} />
    <circle cx={k.hlava.cx} cy={k.hlava.cy} r={k.hlava.r} />
  </g>
{/snippet}

{#snippet noc(mesic: [number, number])}
  <rect class="k-tma" x="0" y="0" width="340" height="240" />
  <circle class="k-svetlo" cx={mesic[0]} cy={mesic[1]} r="14" />
{/snippet}

<Film {...vlastnosti}>
  {#snippet scena(zaber: number, _pohyb: boolean)}
    {#if zaber === 0}
      <!-- 1 Ulice v noci: domy se zdmi bez oken do ulice, pět kluků jde zleva doprava. -->
      {@render noc([292, 40])}
      {#each DOMY as d (d.x)}
        <g class="k-stin k-vystrih">
          <rect x={d.x} y={190 - d.v} width={d.s} height={d.v} />
          <path d="M{d.x - 4},{190 - d.v} L{d.x + d.s + 4},{190 - d.v} L{d.x + d.s - 6},{178 - d.v} L{d.x + 6},{178 - d.v} Z" />
        </g>
        <rect class="k-tma" x={d.x + d.s * 0.62} y={162} width="11" height="28" />
      {/each}
      <path class="k-stin k-vystrih" d={ULICE} />
      <g class="kluci1 k-hybe">
        {#each KLUCI1 as k, i (i)}{@render postava(k)}{/each}
      </g>
    {:else if zaber === 1}
      <!-- 2 Hrušeň plná hrušek za vinicí; listí se zachvěje. -->
      {@render noc([62, 44])}
      <path class="k-stin k-vystrih" d={ZEM2} />
      <g class="chveni k-hybe">{@render strom(STROM2.x, STROM2.y, STROM2.s, PLODY)}</g>
      {@render vinice()}
    {:else if zaber === 2}
      <!-- 3 Mísa hrušek na stole v domě. -->
      <path class="k-svetlo k-vystrih" d={STENA3} />
      <path class="k-stin k-vystrih" d={STUL} />
      <g transform="translate(170 170)">
        <ellipse class="k-tma" cx="0" cy="-6" rx="62" ry="10" />
        {#each MISA_HRUSKY as [x, y, s, u] (x + ' ' + y)}{@render hruska(x, y - 8, s, u)}{/each}
        <path class="k-tma k-vystrih" d="M-64,-6 C-60,16 -36,26 -18,28 L18,28 C36,26 60,16 64,-6 C40,2 -40,2 -64,-6 Z" />
      </g>
    {:else if zaber === 3}
      <!-- 4 Pod stromem: kluci třesou větvemi, strom se kymácí, hrušky padají. -->
      {@render noc([40, 30])}
      <path class="k-stin k-vystrih" d={ZEM4} />
      <g class="kymaceni k-hybe">{@render strom(STROM4.x, STROM4.y, STROM4.s, ZUSTALY4)}</g>
      {#each PADLE4 as h, i (i)}
        <g transform="translate({h.x} {h.y})">
          <g class="pad k-hybe" style:--dx="{h.dx}px" style:--dy="{h.dy}px" style:animation-delay="{h.zpozdeni}s">{@render hruska(0, 0, 1.4)}</g>
        </g>
      {/each}
      {#each KLUCI4 as k, i (i)}{@render postava(k)}{/each}
    {:else if zaber === 4}
      <!-- 5 Náruče hrušek; prostřední kluk kousne a hrušku zahodí. -->
      {@render noc([300, 36])}
      <path class="k-stin k-vystrih" d={ZEM5} />
      {#each KLUCI5 as k, i (i)}
        {@render postava(k)}
        {#if i !== 1}
          {#each NARUC as [nx, ny] (nx + ' ' + ny)}{@render hruska(k.hlava.cx + 6 + nx, k.hlava.cy + 30 + ny, 1.3)}{/each}
        {:else}
          {#each NARUC.slice(0, 4) as [nx, ny] (nx + ' ' + ny)}{@render hruska(k.hlava.cx + 6 + nx, k.hlava.cy + 30 + ny, 1.3)}{/each}
        {/if}
      {/each}
      <g transform="translate({HOZENA5.x} {HOZENA5.y})">
        <g class="let-x k-hybe" style:--dx="{HOZENA5.dx}px">
          <g class="let-y k-hybe" style:--dy="{HOZENA5.dy}px">
            <g transform="rotate(70)">
              {@render hruska(0, 0, 1.5)}
              <circle class="k-tma kousnuti" cx="4.5" cy="-3" r="3" />
            </g>
          </g>
        </g>
      </g>
    {:else if zaber === 5}
      <!-- 6 Kamenná ohrada, prasata, hrušky přes zeď. -->
      {@render noc([300, 34])}
      {#each KLUCI6 as k, i (i)}{@render postava(k)}{/each}
      <path class="k-stin k-vystrih" d={ZED} />
      {#each KAMENY as [x, y, s] (x + ' ' + y)}
        <path class="kamen" d="M{x + 2},{y} L{x + s - 3},{y + 1} L{x + s},{y + 18} L{x},{y + 19} Z" />
      {/each}
      <path class="k-stin k-vystrih" d={ZEM6} />
      {#each PRASATA as p, i (i)}<path class="k-svetlo k-vystrih" d={p} />{/each}
      {#each HOZENE6 as h, i (i)}
        <g transform="translate({h.x} {h.y})">
          <g class="let-x k-hybe" style:--dx="{h.dx}px" style:animation-delay="{h.z}s">
            <g class="let-y k-hybe" style:--dy="{h.dy}px" style:animation-delay="{h.z}s">{@render hruska(0, 0, 1.4, 1.4)}</g>
          </g>
        </g>
      {/each}
    {:else if zaber === 6}
      <!-- 7 Tentýž strom holý, parta odchází; poslední hruška spadne a zůstane v trávě. -->
      {@render noc([62, 44])}
      <path class="k-stin k-vystrih" d={ZEM2} />
      {@render strom(STROM2.x, STROM2.y, STROM2.s, [])}
      {#each KLUCI7 as k, i (i)}{@render postava(k)}{/each}
      <g transform="translate({POSLEDNI7.x} {POSLEDNI7.y})">
        <g class="posledni k-hybe" style:--dx="{POSLEDNI7.dx}px" style:--dy="{POSLEDNI7.dy}px">{@render hruska(0, 0, 1.5, 1.3)}</g>
      </g>
      {@render vinice()}
    {:else}
      <!-- 8 Stěna, stín holé hrušně, lampa; Augustin diktuje písaři. -->
      <path class="k-svetlo k-vystrih" d={STENA8} />
      <g class="stin-hrusne">{@render strom(STROM8.x, STROM8.y, STROM8.s, [], 'stin')}</g>
      <path class="k-stin k-vystrih" d={PODLAHA} />
      <g class="k-tma k-vystrih">
        <rect x="140" y="170" width="80" height="7" />
        <rect x="148" y="176" width="6" height="32" />
        <rect x="206" y="176" width="6" height="32" />
        <ellipse cx="180" cy="165" rx="13" ry="5.5" />
        <path d="M191,163 L201,159 L196,166 Z" />
      </g>
      <g transform="translate(200 155)">
        <path class="plamen k-svetlo k-hybe" d="M0,4 C-4,0 -2,-6 0,-11 C2,-6 4,0 0,4 Z" />
      </g>
      {@render postava(AUGUSTIN, 'k-tma')}
      {@render postava(PISAR, 'k-stin')}
      <rect class="k-listek-papir k-vystrih" x="222" y="170" width="20" height="14" transform="rotate(-12 232 177)" />
    {/if}
  {/snippet}
</Film>

{#snippet vinice()}
  {#each KULY as x (x)}<rect class="k-stin k-vystrih" x={x} y="208" width="3" height="30" />{/each}
  <path class="k-stin k-vystrih" d={VINICE} />
  {#each KULY as x (x)}
    <g class="k-stin k-vystrih">
      <circle cx={x - 8} cy="218" r="8" />
      <circle cx={x + 6} cy="215" r="9" />
      <circle cx={x + 18} cy="220" r="7" />
    </g>
  {/each}
{/snippet}

<style>
  .stin-hrusne :global(.stin) { fill: var(--k-tma); opacity: .22; }
  .kamen { fill: none; stroke: var(--k-tma); stroke-width: 1.2; opacity: .55; }
  .koruna { transform-box: fill-box; transform-origin: 50% 100%; }

  /* Pohyb jen při přehrávání (.film--pohyb); bez něj stojí konec pohybu. Rozepsané vlastnosti: zkratka bez
     jména animace se při sestavení zminifikuje na „none“. */
  :global(.film--pohyb) .kluci1 { animation-name: hrusky-prichod; animation-duration: 5s; animation-timing-function: cubic-bezier(.3, .1, .5, 1); animation-fill-mode: both; animation-delay: .3s; }
  :global(.film--pohyb) .chveni :global(.koruna) { animation-name: hrusky-chveni; animation-duration: 1.4s; animation-timing-function: ease-in-out; animation-fill-mode: both; animation-delay: 2.6s; }
  :global(.film--pohyb) .kymaceni :global(.koruna) { animation-name: hrusky-kymaceni; animation-duration: 3s; animation-timing-function: ease-in-out; animation-fill-mode: both; animation-delay: .6s; }
  :global(.film--pohyb) .pad { animation-name: hrusky-pad; animation-duration: .6s; animation-timing-function: cubic-bezier(.5, 0, .9, .6); animation-fill-mode: both; }
  :global(.film--pohyb) .let-x { animation-name: hrusky-let-x; animation-duration: 1s; animation-timing-function: linear; animation-fill-mode: both; }
  :global(.film--pohyb) .let-y { animation-name: hrusky-let-y; animation-duration: 1s; animation-timing-function: ease-in-out; animation-fill-mode: both; }
  :global(.film--pohyb) .kousnuti { animation-name: hrusky-kousnuti; animation-duration: .2s; animation-fill-mode: both; animation-delay: 1.6s; }
  /* Záběr 5: hruška nejdřív u úst (kousnutí v 1,6 s), letí v 2,8 s. */
  .let-x:has(.kousnuti), .let-y:has(.kousnuti) { animation-delay: 2.8s; }
  :global(.film--pohyb) .posledni { animation-name: hrusky-pad; animation-duration: .7s; animation-timing-function: cubic-bezier(.5, 0, .9, .6); animation-fill-mode: both; animation-delay: 2.8s; }
  :global(.film--pohyb) .plamen { animation-name: hrusky-plamen; animation-duration: .9s; animation-timing-function: ease-in-out; animation-iteration-count: infinite; animation-direction: alternate; }
  .plamen { transform-box: fill-box; transform-origin: 50% 100%; stroke: var(--tuzka); stroke-width: .8; }
  /* Zastavený záběr kreslí konec svého pohybu jako při omezeném pohybu (docs/pouceni.md › Technika: kdo zastaví hned,
     by jinak viděl prázdnou ulici); Pokračovat pustí pohyb záběru znovu. Smyčka plamene jen stojí. */
  :global(.film--pohyb:not(.kresba--bezi)) :is(.kluci1, .koruna, .pad, .let-x, .let-y, .kousnuti, .posledni) { animation-name: none !important; }
  /* Klidný režim film nechá hrát (spustil ho student), jen vypne smyčku plamene. */
  :global(:root[data-klidny] .film--pohyb) .plamen { animation-name: none; }

  @keyframes hrusky-prichod { from { transform: translateX(-250px); } to { transform: none; } }
  @keyframes hrusky-chveni { 0%, 100% { transform: none; } 20% { transform: rotate(1.6deg); } 45% { transform: rotate(-1.4deg); } 70% { transform: rotate(.8deg); } }
  @keyframes hrusky-kymaceni { 0%, 100% { transform: none; } 12% { transform: rotate(3deg); } 30% { transform: rotate(-3deg); } 48% { transform: rotate(2.6deg); } 66% { transform: rotate(-2.2deg); } 84% { transform: rotate(1deg); } }
  @keyframes hrusky-pad { from { transform: translate(var(--dx), var(--dy)); } to { transform: none; } }
  @keyframes hrusky-let-x { from { transform: translateX(var(--dx)); } to { transform: none; } }
  @keyframes hrusky-let-y { 0% { transform: translateY(var(--dy)); } 35% { transform: translateY(calc(var(--dy) - 40px)); } 100% { transform: none; } }
  @keyframes hrusky-kousnuti { from { opacity: 0; } to { opacity: 1; } }
  @keyframes hrusky-plamen { from { transform: scale(1, 1); } to { transform: scale(.88, 1.12); } }
</style>
