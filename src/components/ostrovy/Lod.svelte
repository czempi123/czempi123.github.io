<script lang="ts">
  import { NAZVY_KRESEB, NADTITULKY_KRESEB } from '../../lib/kresby';
  // Loď po prknech: kresba k Théseově lodi (cesta 2, krok 4). Nahoře stojí loď v přístavu, dole před ní je břeh.
  // Student klepne na prkno, které chce vyndat: staré spadne na břeh a na jeho místě se ukáže nové, světlejší. Klepnutí
  // na staré prkno na břehu ho vrátí. Posuvník umí totéž po jednom i po mnoha a je to cesta pro klávesnici.
  // Pohled „Výměna prken“ skládá stará prkna na hromadu, pohled „Druhá loď“ z nich na břehu skládá loď, každé prkno na
  // místě, které mělo. Tlačítkem si student označí, u kterého prkna podle něj přestala být Théseovou.
  // Samy se hýbou jen vlny a jdou zastavit; výměna prkna je přechod a při omezeném pohybu se stav změní hned.
  // Kresba nic neukládá a nenabízí Kam dál.
  // Rám dává Kresba.svelte. Stav, geometrie a texty: src/lib/lod.ts. Podklad: docs/podklady/celek-7-jsem-porad-tentyz.md ›
  // Kresba s pohybem: loď po prknech a druhá loď (Plútarchos, Théseus 23, 1; Hobbes, O tělese II, 11, 7).
  // Použití v MDX: <Lod id="lod-po-prknech" />
  import Kresba from './Kresba.svelte';
  import { natrzenyPruh } from '../../lib/kresby';
  import { BREH, HLADINA, OBRYS_TRUPU, PLATNO, POCET, POHLEDY_LODI, POPISKY_LODI, PRKNA, SIRKA_TRUPU, TRUP_A, TRUP_B, ZEM, nastavPocet, popisHranice, popisLodi, posunPrkna, prehod, stavPosuvniku, type PohledLodi } from '../../lib/lod';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 1 }: Props = $props();

  let pohled = $state<string>('vymena');
  /** vyndaná prkna v pořadí, v jakém šla ven */
  let vyndana = $state<number[]>([]);
  let n = $derived(vyndana.length);
  /** u kolikátého prkna podle studenta přestala být Théseovou */
  let hranice = $state<number | null>(null);
  let popis = $derived(popisLodi(pohled as PohledLodi, n));
  let stav = $derived(stavPosuvniku(n));

  /** Horní řady se kreslí poslední: prkno, které letí na břeh, tak přeletí před trupem, ne za ním. Pořadí je pevné,
      přesun prvku v dokumentu by přechod zrušil. */
  const STARA = [...PRKNA].reverse();

  /** Léta dřeva: dvě čárky kolem středu; ve zkoseném rohu u kýlu jen krátké, ať nepřečnívají. */
  const leta = ({ stred: { x, y }, rada, sloupec }: (typeof PRKNA)[number]) =>
    rada === 2 && (sloupec === 0 || sloupec === 7) ? `M${x - 3},${y - 5} q3,-1 7,0` : `M${x - 9},${y - 4} q6,-2 14,0 M${x - 5},${y + 4} q6,2 13,0`;

  /** vlnovka přes celou hladinu; o jednu vlnu delší na obě strany, aby se dala posouvat ve smyčce */
  // Koláž (K7b): břeh natržený pruh lístku, moře modrý papír, vlny světlou tužkou, prkna výstřižky.
  // Moře, vlny i břeh přesahují plátno o PRESAH na obě strany: při promítání je plátno širší než kresba.
  const PRESAH = 96;
  const BREH_PRUH = natrzenyPruh(-PRESAH, PLATNO.sirka + PRESAH, BREH, PLATNO.vyska, { zub: 2.2, semeno: 4 });
  const VLNA = 24;
  const vlna = (y: number) => {
    let d = `M${-PRESAH - 2 * VLNA},${y} q${VLNA / 4},-3 ${VLNA / 2},0`;
    for (let x = -PRESAH - 2 * VLNA + VLNA / 2; x < PLATNO.sirka + PRESAH + VLNA; x += VLNA / 2) d += ` t${VLNA / 2},0`;
    return d;
  };
</script>

<Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.Lod} nazev={NAZVY_KRESEB.Lod} pohledy={POHLEDY_LODI} bind:pohled {popis} viewBox="0 0 {PLATNO.sirka} {PLATNO.vyska}">
  {#snippet kresba()}
    <!-- Hladina za lodí; samy se hýbou jen vlny. -->
    <rect class="more" x={-PRESAH} y={HLADINA} width={PLATNO.sirka + 2 * PRESAH} height={BREH - HLADINA + 12} />
    <g class="vlny k-hybe">
      <path d={vlna(HLADINA + 6)} />
    </g>

    <!-- Loď v přístavu: na místě vyndaného prkna se ukáže nové. -->
    <g transform="translate({TRUP_A.x} {TRUP_A.y})">
      {#each PRKNA as p (p.i)}
        <path class="nove" class:je={vyndana.includes(p.i)} d={p.tvar} />
      {/each}
    </g>

    <!-- Břeh před přístavem. -->
    <path class="k-listek-papir k-vystrih" d={BREH_PRUH} />
    <text class="k-popisek k-popisek--svetly" x={PLATNO.sirka / 2} y="134" text-anchor="middle">{POPISKY_LODI.pristav}</text>

    <!-- Druhá loď na břehu: čárkovaný obrys a podpěry jsou vidět jen v pohledu Druhá loď. -->
    <g class="druha" class:je={pohled === 'druha'}>
      <g transform="translate({TRUP_B.x} {TRUP_B.y})">
        <path class="podpera" d="M70,58 L62,{ZEM - TRUP_B.y + 4} H72 L80,66 Z M{SIRKA_TRUPU - 70},58 L{SIRKA_TRUPU - 62},{ZEM - TRUP_B.y + 4} H{SIRKA_TRUPU - 72} L{SIRKA_TRUPU - 80},66 Z" />
        <path class="obrys" d={OBRYS_TRUPU} />
      </g>
      <text class="k-popisek" x="12" y={PLATNO.vyska - 6}>{POPISKY_LODI.druha}</text>
    </g>
    <text class="k-popisek hromada" class:je={pohled === 'vymena'} x="12" y={PLATNO.vyska - 6}>{POPISKY_LODI.hromada}</text>

    <!-- Původní prkna: klepnutí vyndá nebo vrátí. Pro klávesnici a čtečku dělá totéž posuvník. -->
    <g transform="translate({TRUP_A.x} {TRUP_A.y})">
      {#each STARA as p (p.i)}
        {@const posun = posunPrkna(p, vyndana, pohled as PohledLodi)}
        <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
        <g class="stare" class:venku={vyndana.includes(p.i)} style:transform="translate({posun.dx}px, {posun.dy}px) rotate({posun.uhel}deg)" style:transform-origin="{p.stred.x}px {p.stred.y}px" onclick={() => (vyndana = prehod(vyndana, p.i))}>
          <path class="stare__tvar" d={p.tvar} />
          <path class="stare__leta" d={leta(p)} />
        </g>
      {/each}
    </g>
  {/snippet}

  {#snippet ovladani()}
    <div class="k-posuvnik">
      <label for="{id}-prkna">Posuň: vyměň prkna</label>
      <input id="{id}-prkna" type="range" min="0" max={POCET} step="1" value={n} oninput={(e) => (vyndana = nastavPocet(vyndana, e.currentTarget.valueAsNumber))} aria-valuetext={stav} />
      <output for="{id}-prkna">{stav}</output>
    </div>
    {#if n > 0 || hranice !== null}
      <div class="blok__akce hranice">
        {#if hranice !== null}<p class="hranice__stav">{popisHranice(hranice)}</p>{/if}
        {#if n > 0 && hranice !== n}
          <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={() => (hranice = n)}>{hranice === null ? 'Tady už to není Théseova loď' : 'Posunout hranici sem'}</button>
        {/if}
      </div>
    {/if}
  {/snippet}
</Kresba>

<style>
  /* Moře je modrý papír a dřevo dřevo, ve dne i v noci stejné: staré tmavé s léty, nové světlé a hladké. */
  .more { fill: color-mix(in srgb, #3F6F94 88%, var(--k-tma)); }

  /* Vlny: jediný pohyb, který běží sám. Posun o jednu vlnu se opakuje beze švu. */
  .vlny path { fill: none; stroke: var(--k-svetlo); stroke-width: 1.4; stroke-linecap: round; opacity: .6; }
  :global(.kresba--pohyb) .vlny { animation: lod-vlny 3.6s linear infinite; }
  @keyframes lod-vlny { to { transform: translateX(24px); } }

  .nove { fill: #E9D3A6; stroke: #6B4B2C; stroke-width: 1; stroke-linejoin: round; opacity: 0; }
  .nove.je { opacity: 1; }
  .stare { cursor: pointer; transform-box: view-box; transition: transform var(--d-kamera) var(--k-papir); }
  .stare__tvar { fill: #8F6B47; stroke: #3B2A1B; stroke-width: 1; stroke-linejoin: round; transition: fill var(--d-stisk); }
  .stare:hover .stare__tvar { fill: #A98157; }
  .stare__leta { fill: none; stroke: #3B2A1B; stroke-width: 1.1; stroke-linecap: round; opacity: .7; }

  .druha { opacity: 0; transition: opacity var(--d-listek); }
  .druha.je { opacity: 1; }
  /* Obrys druhé lodi tužkou, čárkovaně: zatím jen místo, kam se prkna skládají. */
  .obrys { fill: none; stroke: var(--tuzka); stroke-width: 1.4; stroke-dasharray: 4 4; }
  .podpera { fill: var(--ink-3); }
  .hromada { opacity: 0; transition: opacity var(--d-listek); }
  .hromada.je { opacity: 1; }

  .hranice { align-items: center; }
  /* Kde je podle studenta hranice: barvou jeho pera, sazbou tisku (nenapsal to sám). */
  .hranice__stav { margin: 0; font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; color: var(--pero); }
</style>
