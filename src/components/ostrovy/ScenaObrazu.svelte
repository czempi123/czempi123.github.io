<script lang="ts">
  // Scény bloku Příběh v obrazech (antika-dluh, K2): koláž z papíru ve stejném slohu jako kresby. Hrdina má vždy barvu
  // období (--p), ostatní lidé tóny tužky; dřevo, moře a purpur mají barvu látky. Kreslené, žádné cizí obrázky.
  // Nová scéna: jméno do SCENY_OBRAZU (src/lib/sceny-obrazu.ts) a větev tady.
  import { natrzenyPruh } from '../../lib/kresby';
  import { PLATNO_SCENY, type SceneObrazu } from '../../lib/sceny-obrazu';

  interface Props {
    scena: SceneObrazu;
    /** co je na kresbě, pro čtečku */
    popis: string;
  }
  let { scena, popis }: Props = $props();
  const { sirka, vyska } = PLATNO_SCENY;
  const PISEK = natrzenyPruh(0, sirka, 168, vyska, { zub: 2.4, krok: 11, semeno: 5 });
  const ZEM = natrzenyPruh(0, sirka, 190, vyska, { zub: 1.4, krok: 13, semeno: 9 });
  const vlna = (y: number, od = -10) => `M${od},${y} q8,-4 16,0${' t16,0'.repeat(27)}`;
  /** svitky v polici: konce rolí */
  const SVITKY = Array.from({ length: 21 }, (_, i) => ({ x: 9 + (i % 7) * 17, y: 13 + Math.floor(i / 7) * 32, je: ![3, 8, 13, 19].includes(i) }));
  const SLOUPY = [34, 112, 190, 268, 346];
</script>

<!-- Stojící člověk, chodidla v [0, 0], dívá se doprava. -->
{#snippet stoji(trida: string)}
  <g class="stin-papiru">
    <path class="kuze" d="M-7,-5 V0 H0 V-5 Z M3,-5 V0 H10 V-5 Z" />
    <path class={trida} d="M-9,-56 Q0,-61 9,-56 Q14,-38 13,-4 H-13 Q-14,-38 -9,-56 Z" />
    <circle class="kuze" cx="1" cy="-66" r="7.5" />
    <path class="vlasy" d="M-7,-65 Q-7,-75 2,-75 Q9,-74 9,-69 Q2,-71 -1,-66 Q-2,-61 -4,-60 Q-7,-61 -7,-65 Z" />
  </g>
  <path class="zahyb" d="M6,-55 Q-6,-42 -10,-26 M4,-40 Q2,-22 5,-8" />
{/snippet}
<!-- Sedící člověk, sedák ve výšce 24, dívá se doprava. -->
{#snippet sedi(trida: string)}
  <g class="stin-papiru">
    <path class="kuze" d="M20,-5 V0 H29 V-5 Z" />
    <path class={trida} d="M-9,-62 Q0,-67 8,-62 Q12,-48 12,-36 L28,-33 Q31,-20 29,-4 H18 L15,-20 H-11 Q-14,-44 -9,-62 Z" />
    <circle class="kuze" cx="2" cy="-72" r="7.5" />
    <path class="vlasy" d="M-6,-71 Q-6,-81 3,-81 Q10,-80 10,-75 Q3,-77 0,-72 Q-1,-67 -3,-66 Q-6,-67 -6,-71 Z" />
  </g>
  <path class="zahyb" d="M5,-61 Q-5,-48 -8,-34 M12,-36 Q4,-34 -4,-24" />
{/snippet}
{#snippet pytel()}
  <g class="stin-papiru"><path class="purpur" d="M-13,0 Q-17,-14 -5,-18 L-7,-23 H7 L5,-18 Q17,-14 13,0 Z" /></g>
  <path class="provaz" d="M-5,-18 H5" />
{/snippet}
{#snippet police()}
  <g class="stin-papiru"><rect class="drevo" x="0" y="0" width="122" height="102" /></g>
  {#each [4, 36, 68] as y (y)}<rect class="tma" x="4" {y} width="114" height="28" />{/each}
  {#each SVITKY.filter((s) => s.je) as s (`${s.x}-${s.y}`)}
    <circle class="svitek" cx={s.x} cy={s.y + 10} r="7.4" /><circle class="svitek__stred" cx={s.x} cy={s.y + 10} r="2" />
  {/each}
{/snippet}

<svg class="scena" viewBox="0 0 {sirka} {vyska}" role="img" aria-label={popis} data-scena={scena}>
  {#if scena === 'lod-s-purpurem'}
    <circle class="slunce" cx="338" cy="46" r="17" />
    <rect class="more" x="0" y="152" width={sirka} height="78" />
    <path class="vlna" d={vlna(163)} />
    <g transform="translate(0 4)">
      <path class="lano" d="M206,28 L104,142 M206,28 L316,136" />
      <g class="stin-papiru">
        <rect class="drevo" x="203" y="24" width="6" height="124" />
        <path class="plachta" d="M146,40 H268 Q282,78 264,116 Q206,106 150,116 Q164,78 146,40 Z" />
        <rect class="drevo" x="140" y="36" width="134" height="5" />
      </g>
      <path class="zahyb zahyb--plachta" d="M176,42 Q190,78 178,111 M236,42 Q250,78 236,111" />
      <g transform="translate(126 150)">{@render stoji('hrdina')}</g>
      {#each [[164, 151], [190, 151], [234, 151], [260, 151], [177, 133], [247, 133]] as [x, y] (`${x}-${y}`)}<g transform="translate({x} {y})">{@render pytel()}</g>{/each}
      <g class="stin-papiru"><path class="drevo" d="M78,118 Q86,140 108,146 H290 Q314,142 330,116 Q332,166 286,186 H132 Q88,176 78,118 Z" /></g>
      <path class="prkna" d="M92,152 Q200,164 322,148 M102,167 Q200,177 310,164" />
    </g>
    <path class="more more--blizko" d="M0,184 q10,-7 20,0{' t20,0'.repeat(19)} V230 H0 Z" />
    <path class="vlna" d={vlna(204, -4)} /><path class="vlna" d={vlna(218, -12)} />
  {:else if scena === 'breh'}
    <rect class="more" x="0" y="92" width={sirka} height="100" />
    <path class="vlna" d={vlna(103)} /><path class="vlna" d={vlna(122, -4)} />
    <g transform="translate(284 122) rotate(17)">
      <g class="stin-papiru">
        <path class="drevo" d="M-72,-26 Q-60,-4 -40,0 L4,2 L12,-10 L20,4 H52 Q76,-6 82,-30 Q86,14 50,30 H-36 Q-66,18 -72,-26 Z" />
        <path class="drevo" d="M-14,0 L-20,-52 L-15,-46 L-11,-56 L-6,0 Z" />
      </g>
      <path class="prkna" d="M-62,4 Q-20,16 4,14 M28,16 Q58,12 76,-6" />
    </g>
    <path class="purpur skvrna" d="M150,150 Q176,128 220,140 Q262,128 300,146 Q344,150 326,166 Q270,176 226,168 Q172,176 150,150 Z" />
    <path class="more" d="M196,150 q10,-7 20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 t20,0 V156 H196 Z" opacity=".55" />
    <g transform="translate(212 158) rotate(-14) scale(.9)">{@render pytel()}</g>
    <path class="drevo" d="M128,152 l34,-6 l1,5 l-34,6 Z" />
    <path class="pisek stin-papiru" d={PISEK} />
    <path class="drevo" d="M286,196 l58,8 l-1,6 l-58,-8 Z M318,186 l22,24 l-5,4 l-22,-24 Z" />
    <g transform="translate(88 204) scale(1.25)">{@render stoji('hrdina')}</g>
  {:else if scena === 'knihkupec'}
    <path class="zem stin-papiru" d={ZEM} />
    <g transform="translate(254 88) scale(1.08)">{@render police()}</g>
    <path class="markyza stin-papiru" d="M212,38 H400 V66 q-12,12 -24,0 t-24,0 t-24,0 t-24,0 t-24,0 t-24,0 t-24,0 t-20,0 Z" />
    <rect class="drevo" x="216" y="62" width="6" height="140" />
    <!-- Hlas: nahlas čte knihkupec. -->
    <path class="hlas" d="M196,108 q-9,11 0,22 M184,101 q-15,18 0,36 M172,94 q-21,25 0,50" />
    <g class="stin-papiru"><rect class="drevo" x="246" y="186" width="42" height="24" /></g>
    <g transform="translate(262 210) scale(-1.1 1.1)">
      {@render sedi('jiny')}
      <path class="rukav jiny-cara" d="M2,-54 L18,-46 L30,-51" />
      <path class="svitek stin-papiru" d="M24,-66 Q30,-62 28,-54 L34,-40 Q40,-36 36,-32 L44,-35 Q46,-40 42,-44 L36,-60 Q36,-68 30,-69 Z" />
    </g>
    <g class="stin-papiru"><path class="drevo" d="M58,186 H126 V192 H118 V212 H112 V192 H72 V212 H66 V192 H58 Z" /></g>
    <g transform="translate(94 212) scale(1.1)">
      {@render sedi('hrdina')}
      <path class="rukav hrdina-cara" d="M4,-54 L16,-42 L10,-62" />
    </g>
  {:else if scena === 'krates-jde-kolem'}
    <path class="zem stin-papiru" d={ZEM} />
    <g transform="translate(318 96)">{@render police()}</g>
    <path class="markyza stin-papiru" d="M282,44 H400 V72 q-12,12 -24,0 t-24,0 t-24,0 t-24,0 t-22,0 Z" />
    <rect class="drevo" x="286" y="68" width="6" height="134" />
    <g transform="translate(314 208) scale(-1.15 1.15)">
      {@render stoji('jiny')}
      <path class="rukav jiny-cara" d="M4,-50 L22,-52 L40,-58" />
    </g>
    <g transform="translate(224 210) scale(-1.15 1.15)">{@render stoji('hrdina')}</g>
    <!-- Kratés odchází doleva: hůl, mošna, krátký plášť. -->
    <path class="k-stopa" d="M190,214 H118" />
    <g transform="translate(74 212) scale(-1.2 1.2)">
      <path class="kuze noha" d="M-4,-22 L-13,-1 H-6 M5,-22 L13,-2 H20" />
      <g class="stin-papiru">
        <path class="plast" d="M-9,-56 Q0,-61 9,-56 Q14,-40 12,-22 L4,-18 L-2,-22 L-9,-17 L-14,-22 Q-14,-40 -9,-56 Z" />
        <circle class="kuze" cx="1" cy="-66" r="7.5" />
        <path class="vlasy" d="M-7,-65 Q-8,-76 2,-76 Q9,-75 9,-70 Q2,-71 0,-66 Q0,-60 7,-60 Q9,-54 3,-52 Q-5,-53 -7,-65 Z" />
        <path class="drevo" d="M-16,-34 Q-22,-22 -13,-20 Q-3,-20 -5,-34 Z" />
      </g>
      <path class="provaz" d="M-12,-34 L6,-56" />
      <path class="rukav plast-cara" d="M4,-50 L16,-42 L24,-46" />
      <path class="hul" d="M22,-60 L30,2" />
    </g>
  {:else}
    <!-- Malované sloupoví: obrazy na zadní stěně, před nimi sloupy. -->
    <rect class="stena" x="14" y="50" width="372" height="136" />
    {#each [0, 1, 2, 3] as i (i)}
      <g transform="translate({52 + i * 78} 76)">
        <rect class="malba" width="44" height="50" />
        <path class="malba__tvar" d={['M4,46 L14,22 L22,34 L32,14 L40,46 Z', 'M8,46 V20 L22,8 L36,20 V46 Z', 'M4,40 Q14,20 24,34 T40,24 V46 H4 Z', 'M22,8 A14,14 0 1 1 21.9,8 Z M10,46 H34 V40 H10 Z'][i]} />
      </g>
    {/each}
    <path class="kamen stin-papiru" d="M0,186 H400 V200 H0 Z" /><path class="kamen kamen--stin" d="M0,200 H400 V230 H0 Z" />
    <g transform="translate(150 196) scale(1.05)">
      {@render stoji('hrdina')}
      <path class="rukav hrdina-cara" d="M5,-51 L18,-46 L27,-58" />
    </g>
    <g transform="translate(230 198) scale(-1 1)">{@render stoji('jiny')}</g>
    <g transform="translate(306 197) scale(-.96 .96)">{@render stoji('plast')}</g>
    {#each SLOUPY as x (x)}
      <g class="stin-papiru">
        <path class="kamen" d="M{x - 10},44 H{x + 10} L{x + 12},192 H{x - 12} Z" />
        <rect class="kamen" x={x - 15} y="38" width="30" height="8" /><rect class="kamen" x={x - 15} y="188" width="30" height="8" />
      </g>
      <path class="zlab" d="M{x - 4},50 L{x - 5},184 M{x + 3},50 L{x + 4},184" />
    {/each}
    <path class="kamen stin-papiru" d="M4,18 H396 V38 H4 Z" /><path class="zlab" d="M4,28 H396" />
    <g transform="translate(66 226) scale(.98)">
      {@render sedi('jiny')}
    </g>
  {/if}
</svg>

<style>
  .scena {
    --k-svetlo: color-mix(in srgb, var(--na-papiru) 62%, var(--list));
    --k-tma: color-mix(in srgb, var(--tuzka) 25%, black);
    --k-stin: color-mix(in srgb, var(--tuzka) 78%, var(--k-tma));
    display: block;
    width: 100%;
    height: auto;
    background: var(--papir);
  }
  .stin-papiru { filter: drop-shadow(0 1.3px 0.9px rgb(40 30 20 / .4)); }
  .hrdina { fill: var(--p); }
  .jiny { fill: var(--k-stin); }
  .plast { fill: #9A7B55; }
  .kuze { fill: #C98F66; }
  .noha { fill: none; stroke: #C98F66; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; }
  .vlasy { fill: #33241A; }
  .zahyb { fill: none; stroke: var(--k-svetlo); stroke-width: 1.2; stroke-linecap: round; opacity: .55; }
  .zahyb--plachta { stroke: var(--k-stin); opacity: .4; }
  .rukav { fill: none; stroke-width: 7; stroke-linecap: round; stroke-linejoin: round; }
  .hrdina-cara { stroke: var(--p); }
  .jiny-cara { stroke: var(--k-stin); }
  .plast-cara { stroke: #9A7B55; }

  .more { fill: color-mix(in srgb, #3F6F94 88%, var(--k-tma)); }
  .more--blizko { fill: color-mix(in srgb, #3F6F94 72%, var(--k-tma)); }
  .vlna { fill: none; stroke: var(--k-svetlo); stroke-width: 1.3; stroke-linecap: round; opacity: .5; }
  .slunce { fill: var(--k-svetlo); stroke: var(--tuzka); stroke-width: 1; }
  .drevo { fill: #8F6B47; }
  .prkna { fill: none; stroke: #3B2A1B; stroke-width: 1.3; stroke-linecap: round; opacity: .7; }
  .plachta { fill: var(--k-svetlo); }
  .lano, .provaz { fill: none; stroke: #3B2A1B; stroke-width: 1.3; }
  .lano { stroke: var(--tuzka); }
  .purpur { fill: #7A2B5E; }
  .skvrna { opacity: .82; }
  .pisek { fill: #D3B98A; }
  .zem { fill: color-mix(in srgb, var(--k-stin) 30%, var(--list)); }
  .tma { fill: #3B2A1B; }
  .svitek { fill: #EBDDBD; }
  .svitek__stred { fill: #8F6B47; }
  .markyza { fill: #B9694A; }
  .hlas, .k-stopa { fill: none; stroke: var(--tuzka); stroke-width: 1.8; stroke-linecap: round; }
  .k-stopa { stroke-dasharray: 5 7; }
  .hul { fill: none; stroke: #5F4329; stroke-width: 3; stroke-linecap: round; }

  .stena { fill: color-mix(in srgb, var(--k-stin) 38%, var(--list)); }
  .malba { fill: #B9694A; stroke: #EBDDBD; stroke-width: 2; }
  .malba__tvar { fill: #EBDDBD; }
  .kamen { fill: #DDD3C0; }
  .kamen--stin { fill: #B9AE9A; }
  .zlab { fill: none; stroke: #A2977F; stroke-width: 1.2; }
</style>
