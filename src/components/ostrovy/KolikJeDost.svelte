<script lang="ts">
  import { NAZVY_KRESEB, NADTITULKY_KRESEB, natrzenyPruh } from '../../lib/kresby';
  // Kdy je dost?: kresba k Epikúrovu stropu slasti (cesta 6, krok 3). Student lije vodu ze džbánu do poháru: klepne na
  // džbán nebo na tlačítko, a když drží, voda teče dál. Hladina ukazuje, kolik žízně je pryč, ne kolik vody vypil.
  // Čára „dost“ je okraj poháru: co přijde navíc, přeteče a dole roste kaluž, hladina se nehne. Máta změní jen chuť.
  // Rám dává Kresba.svelte; nic tu neběží samo, proto kresba nemá tlačítko pohybu. Proud a přetékání se ukážou jen
  // při lití a jen tam, kde student nemá omezený pohyb; kaluž zůstává i bez pohybu.
  // Stav a texty: src/lib/pohar.ts. Podklad: docs/podklady/celek-2-jak-zit.md › Tvrzení: Epikúros
  // (Dopis Menoikeovi 127–132; Hlavní myšlenky 3 a 18).
  // Použití v MDX: <KolikJeDost id="kolik-je-dost-pohar" />
  import { onDestroy, tick } from 'svelte';
  import Kresba from './Kresba.svelte';
  import { KALUZ_MAX, VYCHOZI_POHAR, chut, dolij, hladina, jeDost, popisPoharu, prepniMatu, type StavPoharu } from '../../lib/pohar';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 2 }: Props = $props();

  const NAZEV = NAZVY_KRESEB.KolikJeDost;
  const POHLEDY = [{ id: 'pohar', nazev: NAZEV }];
  let pohled = $state<string>('pohar');
  let stav = $state<StavPoharu>({ ...VYCHOZI_POHAR });
  /** kolikrát student dolil; každé dolití pustí proud znovu */
  let dolito = $state(0);
  let tlDolit = $state<HTMLButtonElement>();

  /** kolikrát přetekl: podle toho roste kaluž */
  let pretekl = $state(0);
  /** džbán je nakloněný, dokud student lije */
  let lije = $state(false);
  let opakuj: ReturnType<typeof setTimeout> | undefined;
  let narovnej: ReturnType<typeof setTimeout> | undefined;
  /** Držení už dolilo samo: klepnutí, které přijde po puštění, se nepočítá. */
  let drzelo = false;

  /** Pohár v řezu: vnější tvar a vnitřek. Dno vnitřku je ve výšce DNO, okraj poháru je čára „dost“ ve výšce CARA. */
  const POHAR = 'M98,82 H202 L192,200 Q191,209 182,209 H118 Q109,209 108,200 Z';
  const VNITREK = 'M104,82 H196 L186.5,197 Q186,201 181,201 H119 Q114,201 113.5,197 Z';
  const DNO = 201;
  const CARA = 82;
  const PRODLEVA = 420;

  const STUL = natrzenyPruh(0, 340, 206, 240, { zub: 1.4, semeno: 6 });

  let dost = $derived(jeDost(stav));
  let y = $derived(DNO - hladina(stav) * (DNO - CARA));

  function dolit() {
    if (dost) pretekl = Math.min(KALUZ_MAX, pretekl + 1);
    stav = dolij(stav);
    dolito += 1;
    lije = true;
    clearTimeout(narovnej);
    narovnej = setTimeout(() => (lije = false), 720);
  }
  /** Držení džbánu nebo tlačítka lije dál; krátké klepnutí dolije jednou (o to se postará onclick). */
  function drz(e: PointerEvent) {
    if (e.button !== 0) return;
    drzelo = false;
    clearTimeout(opakuj);
    const dal = () => { drzelo = true; dolit(); opakuj = setTimeout(dal, PRODLEVA); };
    opakuj = setTimeout(dal, PRODLEVA);
  }
  const pust = () => clearTimeout(opakuj);
  function klepni() {
    if (drzelo) { drzelo = false; return; }
    dolit();
  }
  onDestroy(() => { clearTimeout(opakuj); clearTimeout(narovnej); });
  async function znovu() {
    stav = { ...VYCHOZI_POHAR };
    dolito = 0;
    pretekl = 0;
    lije = false;
    // Tlačítko zmizí; fokus z klávesnice se vrátí na dolévání.
    await tick();
    tlDolit?.focus({ preventScroll: true });
  }
</script>

<svelte:window onpointerup={pust} onpointercancel={pust} onblur={pust} />

<Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.KolikJeDost} nazev={NAZEV} pohledy={POHLEDY} bind:pohled popis={popisPoharu(stav)} maPohyb={false}>
  {#snippet kresba()}
    <defs>
      <clipPath id="{id}-vnitrek"><path d={VNITREK} /></clipPath>
    </defs>
    <!-- Stůl, na něm kaluž toho, co přeteklo. -->
    <path class="k-listek-papir k-vystrih" d={STUL} />
    <ellipse class="kaluz" class:je={pretekl > 0} cx="150" cy="211" rx="118" ry="9" style:transform="scale({0.45 + (pretekl / KALUZ_MAX) * 0.55})" />

    <!-- Pohár: sklo s obrysem tužkou, za ním je vidět papír. -->
    <path class="sklo k-vystrih" d={POHAR} />
    <path class="vnitrek" d={VNITREK} />

    <!-- Proud leží pod vodou, takže končí na hladině. -->
    {#if dolito > 0}
      {#key dolito}<path class="proud" d="M118,50 C130,50 134,64 134,86 V195" />{/key}
    {/if}

    <g clip-path="url(#{id}-vnitrek)">
      <g class="voda" style:transform="translateY({y}px)">
        <rect class="vodni" x="96" width="108" height="130" />
        <rect class="hladina" x="96" width="108" height="3.5" />
        <!-- Máta mění vodu samu, ne její hladinu. -->
        <g class="mata" class:je={stav.mata}>
          <path class="vlnky"  d="M104,34 q11,-5 22,0 t22,0 t22,0 t22,0 M108,58 q10,-5 20,0 t20,0 t20,0 t20,0 M112,84 q9,-5 18,0 t18,0 t18,0 t18,0" />
          <path class="stonek" d="M132,27 Q148,20 166,9" />
          <path class="lista-maty" d="M140,23 q-10,-1 -13,-10 q11,0 13,10 Z M150,19 q-2,-11 7,-15 q4,10 -7,15 Z M159,14 q9,-4 16,2 q-9,5 -16,-2 Z" />
        </g>
      </g>
    </g>

    <path class="lesk" d="M112,96 L119,186" />

    <!-- Co je navíc, teče přes okraj po obou stranách. -->
    {#if stav.tah === 'navic'}
      {#key dolito}
        <path class="pretok" d="M197,82 Q206,80 205,94 L197,206" />
        <path class="pretok" d="M103,82 Q94,80 95,94 L103,206" />
      {/key}
    {/if}

    <!-- Čára „dost“ stojí na místě, ať je ve vodě cokoli. -->
    <line class="cara" x1="72" y1={CARA} x2="236" y2={CARA} />
    <text class="k-popisek" x="242" y={CARA + 4}>dost</text>

    <!-- Co ještě chybí: míra od hladiny k čáře. U čáry zmizí. -->
    <g class="chybi" class:pryc={dost}>
      <rect class="mira" x="77" y={CARA} width="2" height={DNO - CARA} style:transform="scaleY({1 - hladina(stav)})" />
      <rect class="mira-konec posuv" x="72" y="-1" width="12" height="2" style:transform="translateY({y}px)" />
      <text class="k-popisek posuv" x="66" text-anchor="end" style:transform="translateY({(CARA + y) / 2 + 4}px)">chybí</text>
    </g>

    <!-- Džbán: klepnutí dolije, držení lije dál. Pro klávesnici a čtečku je to tlačítko pod kresbou. -->
    <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
    <g class="dzban" class:lije onpointerdown={drz} onclick={klepni} oncontextmenu={(e) => e.preventDefault()}>
      <rect class="chyt" x="14" y="2" width="96" height="76" />
      <g class="dzban__telo">
        <path class="dzban__ucho" d="M48,24 C22,20 24,56 46,54" />
        <path class="dzban__tvar k-vystrih" d="M48,12 H84 L96,8 Q94,20 86,24 Q98,42 88,64 Q86,68 80,68 H52 Q46,68 44,64 Q36,42 48,24 Z" />
        <path class="dzban__pruh" d="M41.5,42 Q66,48 92.5,42 L92.5,48 Q66,54 41.5,48 Z" />
      </g>
    </g>

    <text class="k-popisek" x="328" y="26" text-anchor="end">{chut(stav)}</text>
  {/snippet}

  {#snippet ovladani()}
    <div class="blok__akce">
      <button type="button" class="blok__tl blok__tl--vedlejsi" bind:this={tlDolit} onpointerdown={drz} onclick={klepni}>Dolít vodu</button>
      {#if dost}
        <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={() => (stav = prepniMatu(stav))}>
          {stav.mata ? 'Vyndat mátu' : 'Přidat mátu'}
        </button>
        <button type="button" class="blok__tl blok__tl--tiche" onclick={znovu}>Od začátku</button>
      {/if}
    </div>
  {/snippet}
</Kresba>

<style>
  /* Voda je modrá ve dne i v noci; barvu období má jen čára „dost“ a pruh na džbánu. */
  .voda, .proud, .pretok, .kaluz { --voda: color-mix(in srgb, #4F8FC4 82%, var(--list)); }
  .voda { transition: transform var(--d-kamera) var(--k-papir); }
  .vodni { fill: var(--voda); }
  .hladina { fill: color-mix(in srgb, var(--voda) 55%, white); }
  .sklo { fill: color-mix(in srgb, var(--k-svetlo) 82%, #4F8FC4); stroke: var(--tuzka); stroke-width: 1.4; stroke-linejoin: round; }
  .vnitrek { fill: var(--papir); }
  .lesk { fill: none; stroke: white; stroke-width: 4; stroke-linecap: round; opacity: .38; }

  .mata { opacity: 0; transition: opacity var(--d-listek); }
  .mata.je { opacity: 1; }
  .vlnky { fill: none; stroke: white; stroke-width: 1.3; stroke-linecap: round; opacity: .5; }
  .stonek { fill: none; stroke: #2F6B3C; stroke-width: 2; stroke-linecap: round; }
  .lista-maty { fill: #5FA867; stroke: #2F6B3C; stroke-width: .8; filter: var(--k-vystrih); }

  .dzban { cursor: pointer; touch-action: manipulation; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }
  .chyt { fill: transparent; }
  .dzban__telo { transform-box: view-box; transform-origin: 86px 24px; transition: transform var(--d-presun) var(--k-papir); }
  .dzban:hover .dzban__telo { transform: rotate(5deg); }
  .dzban.lije .dzban__telo { transform: translate(20px, 18px) rotate(52deg); }
  .dzban__tvar { fill: color-mix(in srgb, #C98A5B 88%, var(--list)); }
  .dzban__ucho { fill: none; stroke: color-mix(in srgb, #A96C42 90%, var(--list)); stroke-width: 7; stroke-linecap: round; }
  .dzban__pruh { fill: var(--pp); }

  /* Čára „dost“: proužek papíru období na okraji poháru. */
  .cara { stroke: var(--p); stroke-width: 3; stroke-linecap: round; }
  .mira, .mira-konec { fill: var(--tuzka); }
  .chybi { transition: opacity var(--d-listek); }
  .chybi.pryc { opacity: 0; }
  .mira { transform-box: view-box; transform-origin: 78px 82px; transition: transform var(--d-kamera) var(--k-papir); }
  .posuv { transition: transform var(--d-kamera) var(--k-papir); }

  .kaluz { fill: var(--voda); opacity: 0; transform-box: fill-box; transform-origin: center; transition: transform var(--d-kamera) var(--k-papir), opacity var(--d-listek); }
  .kaluz.je { opacity: .9; }

  .proud, .pretok { fill: none; stroke: var(--voda); stroke-linecap: round; opacity: 0; }
  .proud { stroke-width: 6; }
  .pretok { stroke-width: 5; }
  /* Proud a přetékání jsou jednorázový děj po klepnutí, ne smyčka; při omezeném pohybu se neukážou. */
  :global(.kresba--pohyb) .proud { animation: proud 760ms ease-out; }
  :global(.kresba--pohyb) .pretok { animation: proud 900ms ease-out 160ms; }
  @keyframes proud {
    0% { opacity: 0; }
    20% { opacity: 1; }
    70% { opacity: .95; }
    100% { opacity: 0; }
  }
</style>
