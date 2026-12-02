<script lang="ts">
  import { NAZVY_KRESEB, NADTITULKY_KRESEB } from '../../lib/kresby';
  // Řetěz: kresba k Vyznání VIII, 5, 10 (cesta 10, krok 4; celek 11, K1). Člověk se natahuje ke dveřím, kam chce,
  // a od kotníku mu vede řetěz. Posuvníkem student přidává články: chtění, touha, zvyk, nutnost. Až nutnost se
  // zachytí o kůl a řetěz drží. Sám se hýbe jen člověk (natahuje se a vrací); pohyb jde zastavit a zastavená kresba
  // i kresba při omezeném pohybu stojí v klidové poloze: člověk nakloněný ke dveřím. Nový článek se objeví přechodem.
  // Text pod kresbou říká totéž slovy. Kresba nic neukládá a nenabízí Kam dál. Rám dává Kresba.svelte.
  // Geometrie a texty: src/lib/retez.ts. Podklad: docs/podklady/celek-11.md › d, úryvek 2.
  // Použití v MDX: <Retez id="retez" obdobi={3} />
  import Kresba from './Kresba.svelte';
  import { natrzenyPruh } from '../../lib/kresby';
  import { CLANKY, DVERE, KOTNIK, KUL, PLATNO, POCET, POPISEK_DVERI, POSTAVA, ZEM, POPISEK_CLANKU_Y, stredPopisku, drzi, popisRetezu, stupenRetezu } from '../../lib/retez';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 3 }: Props = $props();

  let pohled = $state('retez');
  let n = $state(1);
  let popis = $derived(popisRetezu(n));
  let stupen = $derived(stupenRetezu(n));

  const ZEMINA = natrzenyPruh(0, PLATNO.sirka, ZEM, PLATNO.vyska, { zub: 1.2, semeno: 11 });
  // Postava z profilu: hlava, trup a noha vykročená ke dveřím; ruka natažená dopředu.
  const { x, spodek, hlavaY, hlavaR, ramenaY, sirka } = POSTAVA;
  const s = sirka / 2;
  const TRUP = `M${x - s},${spodek - 34} L${x - s},${ramenaY + 7} Q${x - s},${ramenaY} ${x},${ramenaY} Q${x + s},${ramenaY} ${x + s},${ramenaY + 7} L${x + s},${spodek - 34} Z`;
  const NOHY = `M${x - s + 1},${spodek - 36} L${x - 16},${spodek} L${x - 8},${spodek} L${x},${spodek - 22} L${x + 2},${spodek} L${x + 10},${spodek} L${x + s - 1},${spodek - 36} Z`;
  const RUKA = `M${x - s + 2},${ramenaY + 6} L${x - 34},${ramenaY + 14} L${x - 34},${ramenaY + 20} L${x - s + 2},${ramenaY + 16} Z`;
</script>

<Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.Retez} nazev={NAZVY_KRESEB.Retez} pohledy={[{ id: 'retez', nazev: NAZVY_KRESEB.Retez }]} bind:pohled {popis} viewBox="0 0 {PLATNO.sirka} {PLATNO.vyska}">
  {#snippet kresba()}
    <!-- Dveře, kam chce: světlý výstřižek v tmavém otvoru. -->
    <rect class="k-tma k-vystrih ram-dveri" x={DVERE.x - 5} y={DVERE.y - 5} width={DVERE.sirka + 10} height={DVERE.vyska + 5} />
    <rect class="k-svetlo" x={DVERE.x} y={DVERE.y} width={DVERE.sirka} height={DVERE.vyska} />
    <text class="k-popisek" x={POPISEK_DVERI.x} y={POPISEK_DVERI.y} text-anchor="middle">{POPISEK_DVERI.text}</text>

    <path class="k-listek-papir k-vystrih" d={ZEMINA} />

    <!-- Kůl v zemi: zachytí se o něj až poslední článek. -->
    <rect class="kul k-vystrih" x={KUL.x} y={KUL.y} width={KUL.sirka} height={KUL.vyska} />

    <!-- Řetěz od kotníku: články se přidávají posuvníkem. -->
    <circle class="pouto" cx={KOTNIK.x} cy={KOTNIK.y} r="4.5" />
    <line class="pouto" x1={KOTNIK.x + 4} y1={KOTNIK.y - 1} x2={CLANKY[0].x + 2} y2={CLANKY[0].y + CLANKY[0].vyska / 2} />
    {#each CLANKY as c (c.n)}
      <g class={['clanek', c.n > n && 'clanek--skryty', c.n === POCET && drzi(n) && 'clanek--drzi']} data-clanek={c.n}>
        <rect x={c.x} y={c.y} width={c.sirka} height={c.vyska} rx={c.vyska / 2} />
        <text class="k-popisek" x={stredPopisku(c)} y={POPISEK_CLANKU_Y} text-anchor="middle">{c.nazev}</text>
      </g>
    {/each}

    <!-- Člověk: jediný nositel barvy období. Natahuje se ke dveřím a vrací se. -->
    <g class="postava-obal">
      <g class="postava k-hybe">
        <path d={NOHY} />
        <path d={TRUP} />
        <path d={RUKA} />
        <circle cx={x - 2} cy={hlavaY} r={hlavaR} />
      </g>
    </g>
  {/snippet}

  {#snippet ovladani()}
    <div class="k-posuvnik">
      <label for="{id}-clanky">Přidávej články</label>
      <input id="{id}-clanky" type="range" min="1" max={POCET} step="1" bind:value={n} aria-valuetext={stupen} />
      <output for="{id}-clanky">{stupen}</output>
    </div>
  {/snippet}
</Kresba>

<style>
  .kul { fill: var(--k-stin); }
  /* Hrana tužkou: tmavý rám dveří v noci nezmizí. */
  .ram-dveri { stroke: var(--tuzka); stroke-width: 0.8; }
  /* Železo je inkoust: čte se ve dne i v noci. */
  .pouto { fill: none; stroke: var(--ink-2); stroke-width: 3; stroke-linecap: round; }
  .clanek rect { fill: none; stroke: var(--ink-2); stroke-width: 3.2; }
  .clanek text { font-weight: 600; }
  .clanek {
    transition: opacity var(--d-listek) var(--k-papir), transform var(--d-listek) var(--k-papir);
  }
  .clanek--skryty { opacity: 0; transform: translateY(-8px); }
  /* Zachycený článek: silnější tah, řetěz drží. */
  .clanek--drzi rect { stroke: var(--ink); stroke-width: 3.8; }

  .postava { fill: var(--p); filter: var(--k-vystrih); }
  /* Klidová poloha: nakloněný ke dveřím. Stojí tak zastavená kresba, omezený pohyb i sestavená stránka. */
  .postava { transform-box: fill-box; transform-origin: 60% 100%; transform: rotate(-5deg); }
  /* Rozepsané vlastnosti: zkratka bez jména animace se při sestavení zminifikuje na „none“. */
  :global(.kresba--pohyb) .postava { animation-duration: 3.2s; animation-timing-function: ease-in-out; animation-iteration-count: infinite; animation-name: retez-tah; }
  :global(.kresba--pohyb:not(.kresba--bezi)) .postava { animation-name: none; }
  @keyframes retez-tah {
    0%, 100% { transform: rotate(0deg); }
    55%, 70% { transform: rotate(-9deg); }
  }
</style>
