<script lang="ts">
  // Rozeber vůz: kresba k rozhovoru krále Milindy s mnichem Nágasénou (okno Mezitím jinde a stránka Buddhismus).
  // Vůz stojí na kozách. Student z něj odebírá kola, nápravu, oj a korbu: kus spadne na zem a na jeho místě zůstane
  // čárkovaný obrys. Po každém kusu odpoví, jestli je to pořád vůz; teprve pak jde odebrat další. V druhém pohledu
  // zkusí totéž se sebou. Cedulka se jménem zůstane viset, i když už na ní není co držet.
  // Klepnout jde na kus v kresbě i na tlačítko pod ní; tlačítka jsou cesta pro klávesnici a čtečku.
  // Samo se nehýbe nic, kresba nic neukládá a nenabízí Kam dál. Rám dává Kresba.svelte.
  // Texty a stav: src/lib/rozeber-vuz.ts. Podklad: docs/podklady/jinde-asie.md (Milindovy otázky II, 1, 1).
  // Použití v MDX: <RozeberVuz id="rozeber-vuz" />
  import { tick } from 'svelte';
  import Kresba from './Kresba.svelte';
  import { NADTITULKY_KRESEB, NAZVY_KRESEB, natrzenyPruh } from '../../lib/kresby';
  import { nezlomitelne } from '../../lib/sazba.js';
  import { POHLEDY, PRAZDNY, ROZHOVOR, ceka, jeHotovo, odeber, odpovez, pohledVozu, popisVozu, zbyva, type IdPohledu, type Stav } from '../../lib/rozeber-vuz';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 1 }: Props = $props();

  let pohled = $state<string>('vuz');
  let stavy = $state<Record<IdPohledu, Stav>>({ vuz: PRAZDNY, ja: PRAZDNY });
  let akce = $state<HTMLDivElement>();

  let p = $derived(pohledVozu(pohled));
  let s = $derived(stavy[p.id]);
  let cekaNa = $derived(ceka(s));
  let hotovo = $derived(jeHotovo(p, s));
  let popis = $derived(popisVozu(p, s));

  const venku = (kus: string) => s.venku.includes(kus);

  /** Po klávesnici přejde fokus na první tlačítko nové řady (kusy × odpovědi); po klepnutí ne, rámeček by mátl. */
  async function zmen(novy: Stav, klavesnice: boolean) {
    if (novy === s) return;
    stavy[p.id] = novy;
    await tick();
    if (klavesnice) akce?.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
  }
  const vyndej = (kus: string, klavesnice = false) => zmen(odeber(p, s, kus), klavesnice);

  async function naSebe(klavesnice: boolean) {
    pohled = 'ja';
    await tick();
    if (klavesnice) akce?.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
  }

  const PRESAH = 96;
  const ZEM = natrzenyPruh(-PRESAH, 340 + PRESAH, 170, 292, { zub: 2.2, semeno: 7 });

  // Kam kus spadne: posun a otočení kolem vlastního středu.
  interface Dil { kus: string; tvary: { d: string; trida: string }[]; stred: [number, number]; dolu: [number, number, number] }
  const kruh = (x: number, y: number, r: number) => `M${x - r},${y} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;
  const paprsky = (x: number, y: number, r: number) => Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4 + 0.2;
    return `M${(x + Math.cos(a) * 6).toFixed(1)},${(y + Math.sin(a) * 6).toFixed(1)} L${(x + Math.cos(a) * r).toFixed(1)},${(y + Math.sin(a) * r).toFixed(1)}`;
  }).join(' ');
  const kolo = (x: number, y: number) => [
    { d: paprsky(x, y, 32), trida: 'loukot' },
    { d: kruh(x, y, 34), trida: 'rafek' },
    { d: kruh(x, y, 6.5), trida: 'hlava' },
  ];

  /** V pořadí kreslení: vzadu druhé kolo, vpředu první. */
  const VUZ: Dil[] = [
    { kus: 'kola', tvary: kolo(196, 118), stred: [196, 118], dolu: [-101, 96, 20] },
    { kus: 'oj', tvary: [{ d: 'M216,101 H112 Q74,101 40,70 L34,58 L28,61 L34,75 Q72,110 112,110 H216 Z', trida: 'drevo-oj' }, { d: 'M22,52 L40,46 L43,54 L25,60 Z', trida: 'drevo-oj' }], stred: [125, 86], dolu: [110, 170, 0] },
    { kus: 'korba', tvary: [{ d: 'M124,102 H232 L230,90 Q210,88 200,72 Q188,46 150,42 Q132,41 128,58 Z', trida: 'drevo-korba' }, { d: 'M130,66 Q168,58 197,72 L201,79 Q168,66 129,75 Z', trida: 'k-pp' }, { d: 'M120,101 H236 V108 H120 Z', trida: 'drevo-naprava' }], stred: [178, 76], dolu: [97, 122, -3] },
    { kus: 'naprava', tvary: [{ d: 'M150,131 L212,109 L215,117 L153,139 Z', trida: 'drevo-naprava' }], stred: [182, 124], dolu: [-12, 64, 20] },
    { kus: 'kola', tvary: kolo(166, 129), stred: [166, 129], dolu: [-122, 86, -12] },
  ];
  const JA: Dil[] = [
    { kus: 'telo', tvary: [{ d: 'M170,24 a25,27 0 1 1 -0.1,0 Z', trida: 'postava' }, { d: 'M160,74 H180 V86 Q214,90 220,122 L224,166 H116 L120,122 Q126,90 160,86 Z', trida: 'postava' }], stred: [170, 100], dolu: [14, 125, 90] },
    { kus: 'vzpominky', tvary: [
      { d: 'M50,46 L92,40 L98,82 L56,88 Z', trida: 'foto' }, { d: 'M55,50 L88,45.5 L92,71 L59,76 Z', trida: 'foto__svet' }, { d: 'M59,76 L68,62 L76,69 L83,58 L92,71 Z', trida: 'foto__kopce' },
      { d: 'M62,96 L103,102 L97,143 L56,137 Z', trida: 'foto' }, { d: 'M65,101 L98,106 L94,131 L61,126 Z', trida: 'foto__svet' }, { d: 'M74,121 a5,5 0 1 1 .1,0 Z M86,123 a5,5 0 1 1 .1,0 Z', trida: 'foto__lide' },
    ], stred: [77, 92], dolu: [-22, 146, 86] },
    { kus: 'povaha', tvary: [{ d: 'M262,92 C246,78 240,68 246,59 C251,52 259,54 262,61 C265,54 273,52 278,59 C284,68 278,78 262,92 Z', trida: 'k-pp' }], stred: [262, 74], dolu: [30, 128, 8] },
    { kus: 'jmeno', tvary: [{ d: 'M144,112 H198 V136 H144 Z', trida: 'jmenovka' }], stred: [171, 124], dolu: [96, 143, -6] },
  ];
  let dily = $derived(p.id === 'vuz' ? VUZ : JA);
</script>

<Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.RozeberVuz} nazev={NAZVY_KRESEB.RozeberVuz} pohledy={POHLEDY.map(({ id, nazev }) => ({ id, nazev }))} bind:pohled {popis} viewBox="0 0 340 290" maPohyb={false}>
  {#snippet kresba()}
    <path class="k-listek-papir k-vystrih" d={ZEM} />
    {#if p.id === 'vuz'}
      <!-- Kozy, na kterých vůz stojí: díky nim nespadne, když přijde o kola. -->
      <path class="koza" d="M136,109 L126,172 M136,109 L148,172 M130,146 H143 M222,109 L212,172 M222,109 L234,172 M216,146 H229" />
    {/if}

    <!-- Cedulka se jménem visí dál, i když pod ní nic nezbylo. -->
    <path class="k-tuzka k-tuzka--plna" d="M292,-4 V14" />
    <g data-cast="jmeno">
      <path class="k-list k-vystrih" d="M262,14 H322 V40 H262 Z" />
      <text class="cedulka" x="292" y="32" text-anchor="middle">„{p.jmeno}“</text>
    </g>

    {#each dily as dil, i (`${p.id}-${i}`)}
      <g class="obrys" class:je={venku(dil.kus)}>
        {#each dil.tvary as t, j (j)}{#if t.trida !== 'loukot' && !t.trida.startsWith('foto__')}<path d={t.d} />{/if}{/each}
      </g>
    {/each}
    {#each dily as dil, i (`${p.id}-${i}`)}
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
      <g
        class="kus k-vystrih"
        class:venku={venku(dil.kus)}
        class:lze={!cekaNa && !venku(dil.kus)}
        data-kus={dil.kus}
        style:transform={venku(dil.kus) ? `translate(${dil.dolu[0]}px, ${dil.dolu[1]}px) rotate(${dil.dolu[2]}deg)` : 'none'}
        style:transform-origin="{dil.stred[0]}px {dil.stred[1]}px"
        onclick={() => vyndej(dil.kus)}
      >
        {#each dil.tvary as t, j (j)}<path class={t.trida} d={t.d} />{/each}
        {#if dil.kus === 'jmeno'}<text class="jmenovka__text" x="171" y="129" text-anchor="middle">jméno</text>{/if}
      </g>
    {/each}
  {/snippet}

  {#snippet ovladani()}
    <div class="rozeber" bind:this={akce}>
      {#if cekaNa}
        <p class="rozeber__otazka" id="{id}-otazka">{nezlomitelne(p.otazka)}</p>
        <div class="rozeber__rada" role="group" aria-labelledby="{id}-otazka">
          <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={(e) => zmen(odpovez(s, true), e.detail === 0)}>Ano, pořád</button>
          <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={(e) => zmen(odpovez(s, false), e.detail === 0)}>Ne, už ne</button>
        </div>
      {:else if !hotovo}
        <p class="rozeber__otazka" id="{id}-otazka">Odeber</p>
        <div class="rozeber__rada" role="group" aria-labelledby="{id}-otazka">
          {#each zbyva(p, s) as k (k.id)}
            <button type="button" class="blok__tl blok__tl--vedlejsi" data-odeber={k.id} onclick={(e) => vyndej(k.id, e.detail === 0)}>{k.koho}</button>
          {/each}
        </div>
      {/if}
      {#if hotovo && p.id === 'vuz'}
        <figure class="rozhovor">
          <blockquote>
            {#each ROZHOVOR.vety as v, i (i)}<p><span class="rozhovor__kdo">{v.kdo}:</span> „{nezlomitelne(v.text)}“</p>{/each}
          </blockquote>
          <figcaption>{nezlomitelne(ROZHOVOR.misto)}</figcaption>
        </figure>
        <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={(e) => naSebe(e.detail === 0)}>Zkusit totéž se sebou</button>
      {/if}
      {#if s.odpovedi.length > 0 && !cekaNa}
        <button type="button" class="blok__tl blok__tl--tiche" onclick={(e) => zmen(PRAZDNY, e.detail === 0)}>Od začátku</button>
      {/if}
    </div>
  {/snippet}
</Kresba>

<style>
  /* Dřevo je dřevo, ve dne i v noci stejné (jako u lodi). Každý kus má jiný tón, ať je poznat i na zemi. */
  .kus { transition: transform var(--d-kamera) var(--k-papir); transform-box: view-box; }
  .kus.lze { cursor: pointer; }
  .rafek { fill: none; stroke: #6F4A2A; stroke-width: 6; }
  .loukot { fill: none; stroke: #8F6B47; stroke-width: 3.2; stroke-linecap: round; }
  .hlava { fill: #3B2A1B; stroke: #C79A63; stroke-width: 2; }
  .drevo-oj { fill: #A97B49; stroke: #3B2A1B; stroke-width: 1; stroke-linejoin: round; }
  .drevo-korba { fill: #D3A972; stroke: #3B2A1B; stroke-width: 1; stroke-linejoin: round; }
  .drevo-naprava { fill: #4A3220; stroke: #C79A63; stroke-width: .8; stroke-linejoin: round; }
  @media (hover: hover) {
    .kus.lze:hover { filter: brightness(1.12) var(--k-vystrih); }
  }
  .koza { fill: none; stroke: var(--ink-3); stroke-width: 3; stroke-linecap: round; }

  /* Postava: papírový panák, na něm jmenovka, vedle fotky a srdce. */
  .postava { fill: #C9B28F; stroke: #3B2A1B; stroke-width: 1; }
  .foto { fill: #FBF7EE; stroke: #3B2A1B; stroke-width: .8; }
  .foto__svet { fill: #A9C3D1; }
  .foto__kopce { fill: #5E7F63; }
  .foto__lide { fill: #6F4A2A; }
  .jmenovka { fill: #FBF7EE; stroke: #3B2A1B; stroke-width: 1; }
  .jmenovka__text { font-family: var(--font-sans); font-size: 13px; font-weight: 600; fill: #2A1D12; }

  /* Na místě odebraného kusu zůstane obrys tužkou. */
  .obrys { opacity: 0; transition: opacity var(--d-listek); }
  .obrys.je { opacity: 1; }
  .obrys path { fill: none; stroke: var(--tuzka); stroke-width: 1.4; stroke-dasharray: 4 4; stroke-linejoin: round; }
  .cedulka { font-family: var(--font-serif); font-size: 17px; fill: var(--ink); }

  .rozeber { display: grid; justify-items: start; gap: var(--s-2); width: 100%; }
  .rozeber__otazka { margin: var(--s-1) 0 0; font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; color: var(--ink); }
  .rozeber__rada { display: flex; flex-wrap: wrap; gap: var(--s-2); }
  .rozhovor { margin: 0; padding: var(--s-2) 0 var(--s-1); }
  .rozhovor blockquote { margin: 0; }
  .rozhovor p { margin: 0; font-family: var(--font-serif); font-size: var(--fs-maly); line-height: 1.5; color: var(--ink); }
  .rozhovor__kdo { font-family: var(--font-sans); font-size: var(--fs-drobny); font-weight: 600; color: var(--ink-2); }
  .rozhovor figcaption { margin-top: var(--s-1); font-family: var(--font-sans); font-size: var(--fs-drobny); color: var(--ink-2); }
</style>
