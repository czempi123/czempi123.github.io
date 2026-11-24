<script lang="ts">
  // Zkušební scéna rámu filmu (film-0, K1): dva záběry z výstřižků, jen aby šel vyzkoušet rám Film.svelte
  // (přehrávání, pauza, listování, citát nad titulkem). Obsah: src/content/bloky/dilna-film-zkouska.yaml.
  // Záběr 1: noc, měsíc, hrušeň s hruškami (papír období, jediný nositel barvy); tři kluci přijdou zleva
  // a dvě hrušky spadnou. Záběr 2: muž u lampy diktuje písaři, na stěně stín hrušně; plamen (v záběru bez hrušek
  // jediný nositel barvy období) se chvěje.
  // Bez pohybu (listování, omezený pohyb) kreslí každý záběr konec svého pohybu: kluci pod stromem, hrušky v trávě.
  // V K2 ji nahradí FilmHrusky.svelte. Použití: <Film id="dilna-film-zkouska" /> (src/components/bloky/Film.astro).
  import type { ComponentProps } from 'svelte';
  import Film from './Film.svelte';
  import { natrzenyPruh } from '../../lib/kresby';

  type Vlastnosti = Omit<ComponentProps<typeof Film>, 'scena'>;
  let vlastnosti: Vlastnosti = $props();

  const ZEM = natrzenyPruh(0, 340, 196, 240, { zub: 1.4, semeno: 4 });
  const PODLAHA = natrzenyPruh(0, 340, 204, 240, { zub: 1, semeno: 11 });
  /** silueta postavy bez tváře: hlava a tělo; x je střed, y spodek */
  const telo = (x: number, y: number, s = 9, v = 34) =>
    `M${x - s},${y} L${x - s},${y - v + 8} Q${x - s},${y - v} ${x},${y - v} Q${x + s},${y - v} ${x + s},${y - v + 8} L${x + s},${y} Z`;
  const KLUCI = [150, 172, 194];
  const HRUSKY_NA_STROME = [[196, 78], [226, 70], [250, 96], [184, 104], [214, 100]] as const;
  /** spadlé hrušky: kde leží v trávě a odkud spadly (posun nahoru) */
  const SPADLE = [{ x: 205, y: 200, z: 84 }, { x: 246, y: 202, z: 90 }];
</script>

{#snippet hruska(x: number, y: number)}
  <g class="k-pp hruska" transform="translate({x} {y})">
    <circle cx="0" cy="2" r="4.2" />
    <circle cx="0" cy="-2.6" r="2.8" />
  </g>
{/snippet}

<Film {...vlastnosti}>
  {#snippet scena(zaber: number, _pohyb: boolean)}
    {#if zaber === 0}
      <rect class="k-tma" x="0" y="0" width="340" height="240" />
      <circle class="k-svetlo" cx="62" cy="44" r="15" />
      <path class="k-stin k-vystrih" d={ZEM} />
      <!-- Hrušeň: kmen a koruna z šedého papíru, hrušky z papíru období. -->
      <g class="k-vystrih">
        <rect class="k-stin" x="212" y="104" width="12" height="96" />
        <circle class="k-stin" cx="218" cy="84" r="38" />
        <circle class="k-stin" cx="186" cy="98" r="24" />
        <circle class="k-stin" cx="252" cy="98" r="24" />
      </g>
      {#each HRUSKY_NA_STROME as [x, y] (x)}{@render hruska(x, y)}{/each}
      {#each SPADLE as h, i (i)}
        <g transform="translate({h.x} {h.y})">
          <g class="padajici padajici--{i} k-hybe" style:--z="{-h.z}px">{@render hruska(0, 0)}</g>
        </g>
      {/each}
      <!-- Tři kluci bez tváří přijdou zleva pod strom. -->
      <g class="kluci k-hybe">
        {#each KLUCI as x (x)}
          <g class="k-svetlo k-vystrih">
            <circle cx={x} cy={160} r="5" />
            <path d={telo(x, 198)} />
          </g>
        {/each}
      </g>
    {:else}
      <rect class="k-list" x="0" y="0" width="340" height="240" />
      <!-- Stín hrušně na stěně. -->
      <g class="stin-hrusne">
        <rect x="266" y="80" width="8" height="124" />
        <circle cx="270" cy="62" r="30" />
        <circle cx="246" cy="78" r="18" />
        <circle cx="294" cy="78" r="18" />
      </g>
      <path class="k-stin k-vystrih" d={PODLAHA} />
      <!-- Stůl s lampou, muž sedí a diktuje, písař drží tabulku. -->
      <rect class="k-tma k-vystrih" x="118" y="168" width="104" height="8" />
      <rect class="k-tma" x="128" y="176" width="6" height="30" />
      <rect class="k-tma" x="206" y="176" width="6" height="30" />
      <g class="k-tma k-vystrih">
        <ellipse cx="170" cy="162" rx="14" ry="6" />
        <path d="M182,160 L192,156 L186,163 Z" />
      </g>
      <g transform="translate(191 152)">
        <path class="plamen k-pp k-hybe" d="M0,4 C-4,0 -2,-6 0,-11 C2,-6 4,0 0,4 Z" />
      </g>
      <g class="k-tma k-vystrih">
        <circle cx="92" cy="138" r="6" />
        <path d={telo(92, 204, 11, 58)} />
      </g>
      <g class="k-stin k-vystrih">
        <circle cx="244" cy="146" r="5.5" />
        <path d={telo(244, 204, 10, 50)} />
      </g>
      <rect class="k-listek-papir k-vystrih tabulka" x="226" y="164" width="18" height="13" />
    {/if}
  {/snippet}
</Film>

<style>
  .stin-hrusne { fill: var(--k-stin); opacity: .35; }

  /* Pohyb jen při přehrávání (.film--pohyb); bez něj stojí konec pohybu: kluci pod stromem, hrušky v trávě. */
  /* Rozepsané vlastnosti: zkratka bez jména animace se při sestavení zminifikuje na „none“. */
  :global(.film--pohyb) .kluci { animation-name: zkouska-prichod; animation-duration: 3s; animation-timing-function: ease-out; animation-fill-mode: both; }
  :global(.film--pohyb) .padajici { animation-name: zkouska-pad; animation-duration: .7s; animation-timing-function: cubic-bezier(.5, 0, .9, .6); animation-fill-mode: both; }
  :global(.film--pohyb) .padajici--0 { animation-delay: 4s; }
  :global(.film--pohyb) .padajici--1 { animation-delay: 5.2s; }
  :global(.film--pohyb) .plamen { animation-name: zkouska-plamen; animation-duration: .9s; animation-timing-function: ease-in-out; animation-iteration-count: infinite; animation-direction: alternate; }
  .plamen { transform-box: fill-box; transform-origin: 50% 100%; }
  /* Klidný režim film nechá hrát (spustil ho student), jen vypne smyčky uvnitř záběru. */
  :global(:root[data-klidny] .film--pohyb) .plamen { animation-name: none; }
  @keyframes zkouska-prichod { from { transform: translateX(-150px); } to { transform: none; } }
  @keyframes zkouska-pad { from { transform: translateY(var(--z)); } to { transform: none; } }
  @keyframes zkouska-plamen { from { transform: scale(1, 1); } to { transform: scale(.88, 1.12); } }
</style>
