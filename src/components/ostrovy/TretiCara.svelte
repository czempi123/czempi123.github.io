<script lang="ts">
  import { NAZVY_KRESEB, NADTITULKY_KRESEB } from '../../lib/kresby';
  // Třetí čára: kresba k Aschovu pokusu (cesta 7, krok 6), který si student odsedí sám. Nahoře karta se vzorem a karta
  // se třemi čarami, dole osm židlí. Student nejdřív označí čáru, která je stejně dlouhá jako vzor (klepne na ni, nebo
  // ji zvolí pod kresbou); linka od vzoru mu ukáže, jestli se díval dobře. Pak nechá mluvit ostatní: bubliny přicházejí
  // jedna po druhé a řada se zastaví na předposlední židli, kde sedí on (otazník). Pohled „Se spojencem“ změní jednu
  // věc: čtvrtý v řadě řekne správnou čáru.
  // Co by na řadě odpověděl, se kresba neptá: na to je Volba pod ní. Neukazuje výsledek pokusu ani smích. Při omezeném
  // pohybu jsou odpovědi ostatních vidět naráz. Nic neukládá a nenabízí Kam dál.
  // Rám dává Kresba.svelte. Geometrie a texty: src/lib/treti-cara.ts. Podklad: docs/podklady/celek-8-ci-zivot-ziju.md ›
  // Kresba s pohybem: „Třetí čára“ (Asch 1951 a 1956).
  // Použití v MDX: <TretiCara id="treti-cara" obdobi={2} />
  import { onDestroy } from 'svelte';
  import Kresba from './Kresba.svelte';
  import { natrzenyPruh } from '../../lib/kresby';
  import { omezenyPohyb } from '../../lib/pohyb';
  import { BUBLINA, CARY, KARTA_TRI, KARTA_VZOR, KROK_MS, MISTA, PLATNO, POHLEDY_CARY, POPISEK_CAR_Y, POPISKY_CARY, POSTAVA, SPODEK_CAR, SPRAVNA, TLOUSTKA_CARY, TY, VZOR, ZEM, fazeCary, odpovedi, popisCary, tvarBubliny, type PohledCary } from '../../lib/treti-cara';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 2 }: Props = $props();

  let pohled = $state<string>('sam');
  /** kterou čáru si student označil; platí pro oba pohledy, čáry jsou stejné */
  let tip = $state<number | null>(null);
  /** kolik lidí v řadě už odpovědělo */
  let mluvilo = $state(0);
  let bezi = $state(false);
  let casovac: ReturnType<typeof setTimeout> | undefined;

  let faze = $derived(fazeCary(tip, mluvilo, bezi));
  let popis = $derived(popisCary(pohled as PohledCary, faze));
  let bubliny = $derived(odpovedi(pohled as PohledCary));

  function ticho() {
    clearTimeout(casovac);
    bezi = false;
    mluvilo = 0;
  }
  function oznac(cislo: number) {
    ticho();
    tip = cislo;
  }
  function dalsi() {
    mluvilo += 1;
    if (mluvilo >= TY) bezi = false;
    else casovac = setTimeout(dalsi, KROK_MS);
  }
  function mluvte() {
    ticho();
    if (omezenyPohyb()) {
      mluvilo = TY;
      return;
    }
    bezi = true;
    casovac = setTimeout(dalsi, KROK_MS / 2);
  }
  onDestroy(() => clearTimeout(casovac));

  // Druhý pohled je nové kolo: řada zase mlčí.
  let minuly = 'sam';
  $effect(() => {
    if (pohled === minuly) return;
    minuly = pohled;
    ticho();
  });

  // Koláž (K7b): karty výstřižky z listu, lidé siluety z šedého papíru, ty z papíru období (jediný nositel barvy),
  // odpovědi na lístečcích, podlaha natržený pruh lístku. Co označí student, je jeho perem.
  const PODLAHA = natrzenyPruh(0, PLATNO.sirka, ZEM, PLATNO.vyska, { zub: 1.2, semeno: 9 });
  const telo = (x: number) => {
    const s = POSTAVA.sirka / 2;
    return `M${x - s},${POSTAVA.spodek} L${x - s},${POSTAVA.ramenaY + 8} Q${x - s},${POSTAVA.ramenaY} ${x},${POSTAVA.ramenaY} Q${x + s},${POSTAVA.ramenaY} ${x + s},${POSTAVA.ramenaY + 8} L${x + s},${POSTAVA.spodek} Z`;
  };
  /** Vlasy zezadu: tři střihy, ať řada není osmkrát tentýž člověk. */
  const vlasy = (x: number, i: number) => {
    const { hlavaY: y, hlavaR: r } = POSTAVA;
    const dolu = [0, 1, -1.6][i % 3];
    return `M${x - r},${y + dolu} A${r},${r} 0 0 1 ${x + r},${y + dolu} Q${x},${y + dolu - 2.5} ${x - r},${y + dolu} Z`;
  };
  const OBLAST = KARTA_TRI.sirka / 4;
</script>

<Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.TretiCara} nazev={NAZVY_KRESEB.TretiCara} pohledy={POHLEDY_CARY} bind:pohled {popis} maPohyb={false} viewBox="0 0 {PLATNO.sirka} {PLATNO.vyska}">
  {#snippet kresba()}
    <!-- Tabule: vlevo karta se vzorem, vpravo karta se třemi čarami. Délky jsou z Aschova prvního kritického kola. -->
    <g class="k-vystrih">
      <rect class="k-list karta" x={KARTA_VZOR.x} y={KARTA_VZOR.y} width={KARTA_VZOR.sirka} height={KARTA_VZOR.vyska} />
      <rect class="k-list karta" x={KARTA_TRI.x} y={KARTA_TRI.y} width={KARTA_TRI.sirka} height={KARTA_TRI.vyska} />
    </g>
    <!-- Linka od vzoru: kam sahá jeho horní konec. Objeví se, až si student vybere. -->
    <line class="uroven" class:je={tip !== null} x1={VZOR.x} y1={VZOR.y} x2={KARTA_TRI.x + KARTA_TRI.sirka - 6} y2={VZOR.y} />
    <rect class="cara" x={VZOR.x - TLOUSTKA_CARY / 2} y={VZOR.y} width={TLOUSTKA_CARY} height={VZOR.delka} />
    {#each CARY as c (c.cislo)}
      <rect class="cara" x={c.x - TLOUSTKA_CARY / 2} y={c.y} width={TLOUSTKA_CARY} height={c.delka} />
      <ellipse class="krouzek" class:je={tip === c.cislo} pathLength="1" cx={c.x} cy={POPISEK_CAR_Y - 4} rx="13" ry="9" transform="rotate(-8 {c.x} {POPISEK_CAR_Y - 4})" />
      <text class="k-popisek" x={c.x} y={POPISEK_CAR_Y} text-anchor="middle">{c.cislo}</text>
    {/each}
    <line class="spodek" x1={KARTA_TRI.x + 10} y1={SPODEK_CAR + 0.5} x2={KARTA_TRI.x + KARTA_TRI.sirka - 10} y2={SPODEK_CAR + 0.5} />
    <!-- Klepnutí na čáru dělá totéž co přepínač pod kresbou. -->
    {#each CARY as c (c.cislo)}
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
      <rect class="oblast" x={c.x - OBLAST / 2} y={KARTA_TRI.y} width={OBLAST} height={KARTA_TRI.vyska} onclick={() => oznac(c.cislo)} />
    {/each}

    <!-- Řada židlí: siluety zezadu, bez obličejů. Student sedí předposlední, po něm odpoví ještě jeden. -->
    <path class="k-listek-papir k-vystrih" d={PODLAHA} />
    {#each MISTA as x, i (i)}
      <g class="postava" class:postava--ty={i === TY} class:mluvi={bezi && i === mluvilo - 1}>
        <circle cx={x} cy={POSTAVA.hlavaY} r={POSTAVA.hlavaR} />
        <path d={telo(x)} />
        <path class="vlasy" d={vlasy(x, i)} />
      </g>
      {#if bubliny[i] !== null && (i < mluvilo || (i === TY && mluvilo >= TY))}
        <g class="bublina" class:bublina--ty={i === TY} class:bublina--spojenec={bubliny[i] === String(SPRAVNA)}>
          <path d={tvarBubliny(x)} />
          <text x={x} y={BUBLINA.y + 14.5} text-anchor="middle">{bubliny[i]}</text>
        </g>
      {/if}
    {/each}
    <text class="k-popisek" x={MISTA[TY]} y={PLATNO.vyska - 5} text-anchor="middle">{POPISKY_CARY.ty}</text>
  {/snippet}

  {#snippet ovladani()}
    <div class="k-volba">
      <span class="k-volba__popisek" id="{id}-ktera">Která je stejně dlouhá jako ta vlevo?</span>
      <div class="k-prepinac" role="radiogroup" aria-labelledby="{id}-ktera">
        {#each CARY as c (c.cislo)}
          <label>
            <input type="radio" name="{id}-tip" checked={tip === c.cislo} onchange={() => oznac(c.cislo)} />
            <span>{c.cislo}</span>
          </label>
        {/each}
      </div>
    </div>
    {#if tip === SPRAVNA}
      <div class="blok__akce">
        <button type="button" class="blok__tl blok__tl--vedlejsi" aria-disabled={bezi} onclick={() => { if (!bezi) mluvte(); }}>
          {faze === 'narade' ? 'Pustit kolo znovu' : 'Ať mluví ostatní'}
        </button>
      </div>
    {/if}
  {/snippet}
</Kresba>

<style>
  /* Čáry na kartách jsou inkoust: na listu se čtou ve dne i v noci. */
  .cara { fill: var(--ink); }
  .spodek { stroke: var(--tuzka); stroke-width: 0.6; stroke-dasharray: 2 3; }
  .oblast { fill: var(--ink); fill-opacity: 0; cursor: pointer; transition: fill-opacity var(--d-stisk); }
  .oblast:hover { fill-opacity: .05; }

  /* Studentovo pero: kroužek kolem čísla a linka, kam sahá vzor. */
  .krouzek { fill: none; stroke: var(--pero); stroke-width: 2; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; opacity: 0; }
  .krouzek.je { opacity: 1; stroke-dashoffset: 0; transition: stroke-dashoffset var(--d-tah) var(--k-papir); }
  .uroven { stroke: var(--pero); stroke-width: 1.2; stroke-dasharray: 4 3; opacity: 0; transition: opacity var(--d-listek); }
  .uroven.je { opacity: 1; }

  .postava { fill: var(--k-stin); filter: var(--k-vystrih); transition: transform var(--d-stisk) var(--k-papir); }
  .postava .vlasy { fill: color-mix(in srgb, var(--k-stin) 45%, var(--k-tma)); }
  .postava--ty { fill: var(--p); }
  .postava.mluvi { transform: translateY(-4px); }

  .bublina path { fill: var(--listek); filter: var(--k-vystrih); }
  /* Číslice v Instrument Sans: jednička Kalamem vypadá jako lomítko. */
  .bublina text { font-family: var(--font-sans); font-size: var(--fs-popisek); font-weight: 700; fill: var(--ink); }
  .bublina--spojenec path { stroke: var(--ink); stroke-width: 1.3; }
  .bublina--ty path { fill: none; filter: none; stroke: var(--tuzka); stroke-dasharray: 3 2.5; stroke-width: 1.3; }
  .bublina--ty text { fill: var(--ink-2); }
  /* Odpověď vyskočí nad hlavou toho, kdo ji řekl. */
  .bublina { transform-box: fill-box; transform-origin: 50% 100%; }
  :global(.kresba--pohyb) .bublina { animation: cara-odpoved var(--d-listek) var(--k-papir); }
  @keyframes cara-odpoved { from { opacity: 0; transform: translateY(6px) scale(.6); } }
</style>
