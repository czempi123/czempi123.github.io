<script lang="ts">
  import { NAZVY_KRESEB, NADTITULKY_KRESEB } from '../../lib/kresby';
  // Dvě půlky: kresba k Epiktétovu dělení (cesta 5, krok 3). Tři karty z koše Zčásti; každou jde roztrhnout
  // (zatáhnout za půlku ven, karta se natrhává odshora, nebo tlačítkem) na půlku, která je moje dílo, a na půlku, o které rozhoduje někdo nebo něco jiného. U pravé půlky pak student
  // zkouší, co všechno se může stát. Levá se nemění. Přepínač rámu vybírá kartu; co už je roztržené, zůstane.
  // Rám dává Kresba.svelte; nic tu neběží samo, proto kresba nemá tlačítko pohybu. Texty: src/lib/dve-pulky.ts.
  // Podklad: docs/podklady/celek-3-co-mam-v-rukou.md › Tvrzení: Epiktétos (Rukojeť 1 a 5).
  // Použití v MDX: <DvePulky id="dve-pulky-karta" />
  import { tick } from 'svelte';
  import Kresba from './Kresba.svelte';
  import { bodVKresbe } from '../../lib/tah';
  import { KARTY, NAZEV_MOJI, ROZEVRENI, TRHLINA, karta, natrzeni, obrysPulky, okolnost, popisKarty } from '../../lib/dve-pulky';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 2 }: Props = $props();

  const POHLEDY = KARTY.map((k) => ({ id: k.id, nazev: k.nazev }));
  const LEVA = obrysPulky('leva');
  const PRAVA = obrysPulky('prava');
  const VLAKNA = `M${TRHLINA.map(([x, y]) => `${x},${y}`).join(' L')}`;

  let pohled = $state<string>(KARTY[0].id);
  /** které karty už student roztrhl a co má na které zvolené vpravo */
  let roztrzene = $state<Record<string, boolean>>({});
  let zvolene = $state<Record<string, number>>({});

  let k = $derived(karta(pohled));
  let roztrzena = $derived(!!roztrzene[k.id]);
  let index = $derived(zvolene[k.id] ?? 0);
  let vpravo = $derived(okolnost(k, index));

  /** Řádky věty stojí kolem středu půlky. */
  const yRadku = (pocet: number, i: number) => 136 - (pocet - 1) * 9.5 + i * 19;

  /** tažení: za kterou půlku, odkud a jak moc je karta natržená (0 až 1) */
  let drzi = $state<{ strana: 'leva' | 'prava'; x: number } | null>(null);
  let natrh = $state(0);
  const natoc = (strana: 'leva' | 'prava') => (roztrzena || !natrh ? undefined : `rotate(${(strana === 'leva' ? -1 : 1) * natrh * ROZEVRENI}deg)`);

  function chyt(e: PointerEvent, strana: 'leva' | 'prava') {
    if (roztrzena || e.button !== 0) return;
    const g = e.currentTarget as SVGGElement;
    g.setPointerCapture(e.pointerId);
    drzi = { strana, x: bodVKresbe(g, e).x };
  }
  function tahni(e: PointerEvent) {
    if (!drzi) return;
    natrh = natrzeni(drzi.strana, bodVKresbe(e.currentTarget as SVGGElement, e).x - drzi.x);
    if (natrh < 1) return;
    drzi = null;
    natrh = 0;
    roztrzene[k.id] = true;
  }
  /** Puštěná dřív, než se přetrhla: karta se zase složí. */
  function pust() {
    drzi = null;
    natrh = 0;
  }

  async function roztrhni() {
    roztrzene[k.id] = true;
    // Tlačítko zmizí; fokus z klávesnice přejde na první volbu, ať se neztratí.
    await tick();
    document.getElementById(`${id}-okolnost-${index}`)?.focus({ preventScroll: true });
  }
</script>

<Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.DvePulky} nazev={NAZVY_KRESEB.DvePulky} pohledy={POHLEDY} bind:pohled popis={popisKarty(k, roztrzena, index)} maPohyb={false}>
  {#snippet kresba()}
    <!-- Koláž (K7b): karta je výstřižek z listu na tečkovaném papíře; roztržená pravá půlka ustoupí do lístkového
         papíru a k ní patří tužka. Barva období jen na pásce: drží moji půlku. -->
    <text class="k-popisek" x="170" y="32" text-anchor="middle">{k.titulek}</text>

    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <g class="pulka pulka-leva" class:roztrzena class:chycena={!!drzi} style:transform={natoc('leva')}
      onpointerdown={(e) => chyt(e, 'leva')} onpointermove={tahni} onpointerup={pust} onpointercancel={pust}>
      <path class="list k-vystrih" d={LEVA} />
      <path class="vlakna" class:je={roztrzena || natrh > 0} d={VLAKNA} />
      <rect class="paska-karty" class:je={roztrzena} x="22" y="50" width="34" height="9" transform="rotate(-24 39 54)" />
      <text class="stitek" x="100" y="76" text-anchor="middle">{NAZEV_MOJI}</text>
      {#each k.moje as radek, i (i)}
        <text class="veta" x="100" y={yRadku(k.moje.length, i)} text-anchor="middle">{radek}</text>
      {/each}
    </g>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <g class="pulka pulka-prava" class:roztrzena class:chycena={!!drzi} style:transform={natoc('prava')}
      onpointerdown={(e) => chyt(e, 'prava')} onpointermove={tahni} onpointerup={pust} onpointercancel={pust}>
      <path class="list k-vystrih" d={PRAVA} />
      <path class="vlakna" class:je={roztrzena || natrh > 0} d={VLAKNA} />
      <text class="stitek" x="240" y="76" text-anchor="middle">{k.cizi}</text>
      <!-- Nová okolnost na pravou půlku dopadne; levá stojí. -->
      {#key `${k.id}-${index}`}
        <g class:dopad={roztrzena}>
          {#each vpravo.radky as radek, i (i)}
            <text class="veta" x="240" y={yRadku(vpravo.radky.length, i)} text-anchor="middle">{radek}</text>
          {/each}
        </g>
      {/key}
    </g>

    <!-- Kudy trhat: dvě šipky tužkou nad kartou, dokud je celá. -->
    <g class="napoveda" class:pryc={roztrzena || natrh > 0}>
      <path class="k-tuzka k-tuzka--plna" d="M158,218 H112 M119,212 L111,218 L119,224" />
      <path class="k-tuzka k-tuzka--plna" d="M182,218 H228 M221,212 L229,218 L221,224" />
    </g>
  {/snippet}

  {#snippet ovladani()}
    {#if roztrzena}
      <div class="k-volba">
        <span class="k-volba__popisek" id="{id}-co">Co se stane na druhé půlce</span>
        <div class="k-prepinac" role="radiogroup" aria-labelledby="{id}-co">
          {#each k.okolnosti as moznost, i (moznost.id)}
            <label>
              <input type="radio" id="{id}-okolnost-{i}" name="{id}-okolnost" checked={index === i} onchange={() => (zvolene[k.id] = i)} />
              <span>{moznost.nazev}</span>
            </label>
          {/each}
        </div>
      </div>
    {:else}
      <div class="blok__akce">
        <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={roztrhni}>Roztrhnout kartu</button>
      </div>
    {/if}
  {/snippet}
</Kresba>

<style>
  /* Půlky jsou z jednoho listu: dokud je karta celá, mají stejnou barvu i obrys a šev není vidět.
     Text na nich nejde označit: tažení by ho označilo a další tah by prohlížeč vzal jako přenášení textu. */
  .pulka { transform-box: view-box; transform-origin: 170px 200px; transition: transform var(--d-kamera) var(--k-papir); cursor: grab; touch-action: pan-y; -webkit-user-select: none; user-select: none; }
  .pulka.chycena { transition: none; cursor: grabbing; }
  .pulka.roztrzena { cursor: default; touch-action: auto; }
  /* Vlákna: světlejší hrana natrženého papíru. */
  .vlakna { fill: none; stroke: color-mix(in srgb, var(--listek) 70%, var(--tuzka)); stroke-width: 1.6; stroke-linejoin: round; opacity: 0; }
  .vlakna.je { opacity: 1; }
  .napoveda { transition: opacity var(--d-listek); }
  .napoveda.pryc { opacity: 0; }
  :global(.kresba--pohyb) .dopad { animation: pulky-dopad var(--d-listek) var(--k-papir); }
  @keyframes pulky-dopad { from { opacity: 0; transform: translateY(-14px); } }
  .list { fill: var(--list); stroke: var(--list); stroke-width: 1; stroke-linejoin: round; transition: fill var(--d-listek), stroke var(--d-listek); }
  .veta { font-family: var(--font-serif); font-size: 15px; font-style: italic; fill: var(--ink); }
  .stitek { font-family: var(--font-sans); font-size: 11.5px; font-weight: 600; fill: var(--ink-2); opacity: 0; transition: opacity var(--d-listek); }
  .paska-karty { fill: color-mix(in srgb, var(--pp) 60%, transparent); opacity: 0; transition: opacity var(--d-listek); }
  .paska-karty.je { opacity: 1; }

  /* Roztržená: levá půlka zůstane bílá a přilepená páskou, pravá ustoupí do lístkového papíru. */
  .pulka-leva.roztrzena { transform: translate(-9px, -4px) rotate(-2deg); }
  .pulka-prava.roztrzena { transform: translate(9px, 4px) rotate(2deg); }
  .roztrzena .stitek { opacity: 1; }
  .pulka-prava.roztrzena .list { fill: var(--listek); stroke: var(--listek); }
  .pulka-prava.roztrzena .veta { fill: var(--ink-2); }
</style>
