<script lang="ts">
  // Minuta ve vzduchu: časovač pro pokus Létající člověk (celek 14, K2). Člověk visí ve vzduchu, ruce a nohy od sebe,
  // oči zakryté páskou. Student zavře oči a nechá běžet minutu; odpočet jde zastavit a pustit. Kolem člověka ubývá
  // oblouk a člověk se jemně vznáší; zastavená minuta, omezený pohyb i sestavená stránka stojí v klidu a zbývající
  // čas ukazuje číslo. Na konci zazní tichý tón (src/lib/ton.ts; student má zavřené oči), člověk sundá pásku a pod kresbou čeká otázka do dalšího kroku pokusu.
  // Čtečka slyší začátek, zastavení a konec (text pod kresbou, aria-live), ne každou sekundu (číslo má roli timer).
  // Nic se neukládá; po obnovení stránky začíná minuta znovu. Rám dává Kresba.svelte (maPohyb={false}: pohyb
  // zastavuje tlačítko odpočtu). Stav, texty a geometrie: src/lib/minuta.ts.
  // Použití v MDX: <Minuta id="minuta-ve-vzduchu" />
  import { onMount } from 'svelte';
  import Kresba from './Kresba.svelte';
  import { NADTITULKY_KRESEB, NAZVY_KRESEB } from '../../lib/kresby';
  import {
    CLOVEK, DELKA_MINUTY, KRUH_MINUTY, PLATNO_MINUTY, casCislem, novaMinuta, podil, popisMinuty, pustit, tik,
    tlacitkoMinuty, zastavit, zbyvaMs, type StavMinuty,
  } from '../../lib/minuta';
  import { pripravTon, zahrajTon } from '../../lib/ton';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
    /** délka v sekundách (výchozí minuta) */
    delka?: number;
  }
  let { id, obdobi = 3, delka = DELKA_MINUTY / 1000 }: Props = $props();

  const NAZEV = NAZVY_KRESEB.Minuta;
  let pohled = $state('minuta');
  // svelte-ignore state_referenced_locally
  const delkaMs = delka * 1000;
  let stav = $state<StavMinuty>(novaMinuta(delkaMs));
  let ted = $state(0);
  let hodiny: ReturnType<typeof setInterval> | undefined;
  let hlavni = $state<HTMLButtonElement | null>(null);
  let znovu = $state<HTMLButtonElement | null>(null);
  /** Kontext zvuku, založený při klepnutí na Začít minutu (jinak by ho Safari nepustil). */
  let zvuk: AudioContext | null = null;

  let zbyva = $derived(stav.faze === 'bezi' ? zbyvaMs(stav, ted) : zbyvaMs(stav, 0));
  let popis = $derived(popisMinuty(stav));
  let napis = $derived(tlacitkoMinuty(stav.faze));

  function natahni() {
    ted = performance.now();
    const dalsi = tik(stav, ted);
    if (dalsi !== stav) {
      stav = dalsi;
      // Minuta doběhla sama: student má zavřené oči, tichý tón mu řekne, že je může otevřít.
      zahrajTon(zvuk);
      dohrano();
    }
  }

  function zastavHodiny() {
    if (hodiny) clearInterval(hodiny);
    hodiny = undefined;
  }

  function dohrano() {
    zastavHodiny();
    // Hlavní tlačítko na konci zmizí: fokus z něj přejde na Začít znovu, ať klávesnice nezůstane ve tmě.
    if (document.activeElement === hlavni || document.activeElement === document.body) queueMicrotask(() => znovu?.focus());
  }

  function hlavniTlacitko() {
    const t = performance.now();
    if (stav.faze === 'bezi') {
      stav = zastavit(stav, t);
      zastavHodiny();
      if (stav.faze === 'konec') dohrano();
      return;
    }
    zvuk ??= pripravTon();
    stav = pustit(stav, t);
    ted = t;
    zastavHodiny();
    hodiny = setInterval(natahni, 200);
  }

  function zacitZnovu() {
    zastavHodiny();
    stav = novaMinuta(delkaMs);
    queueMicrotask(() => hlavni?.focus());
  }

  onMount(() => () => {
    zastavHodiny();
    void zvuk?.close();
  });

  // Člověk z profilu zepředu: trup jako výstřižek, ruce a nohy silné tahy od těla (nedotýkají se ho).
  const { x, hlavaY, hlavaR } = CLOVEK;
  const TRUP = `M${x - 11},${hlavaY + 18} Q${x},${hlavaY + 13} ${x + 11},${hlavaY + 18} L${x + 9},${hlavaY + 62} Q${x},${hlavaY + 66} ${x - 9},${hlavaY + 62} Z`;
  const RUCE = `M${x - 14},${hlavaY + 22} L${x - 54},${hlavaY + 40} M${x + 14},${hlavaY + 22} L${x + 54},${hlavaY + 40}`;
  const NOHY = `M${x - 7},${hlavaY + 68} L${x - 30},${hlavaY + 110} M${x + 7},${hlavaY + 68} L${x + 30},${hlavaY + 110}`;
  const { x: kx, y: ky, r: kr } = KRUH_MINUTY;
  // Vzduch kolem: pár tahů tužkou, nic, oč by se dalo opřít.
  const VZDUCH = [
    'M30,92 q10,-5 20,0 t20,0',
    'M40,150 q10,-5 20,0 t20,0',
    'M270,82 q10,-5 20,0 t20,0',
    'M262,160 q10,-5 20,0 t20,0',
  ];
</script>

<Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.Minuta} nazev={NAZEV} pohledy={[{ id: 'minuta', nazev: NAZEV }]} bind:pohled {popis} viewBox="0 0 {PLATNO_MINUTY.sirka} {PLATNO_MINUTY.vyska}" maPohyb={false}>
  {#snippet kresba()}
    <g class={['scena', `scena--${stav.faze}`]} data-faze={stav.faze}>
      <!-- Svítání: na konci minuty se plátno projasní papírem období. Uvidí to, kdo otevře oči. -->
      <rect class="svitani" x="0" y="0" width={PLATNO_MINUTY.sirka} height={PLATNO_MINUTY.vyska} />
      {#each VZDUCH as d (d)}<path class="k-tuzka k-tuzka--plna vzduch" d={d} />{/each}

      <!-- Kruh minuty: tužkou celý, inkoustem to, co zbývá (začíná nahoře, ubývá po směru hodin). -->
      <circle class="kruh" cx={kx} cy={ky} r={kr} />
      <circle
        class="oblouk"
        cx={kx}
        cy={ky}
        r={kr}
        pathLength="100"
        stroke-dasharray="{(podil(zbyva, delkaMs) * 100).toFixed(2)} 100"
        transform="rotate(-90 {kx} {ky})"
      />

      <!-- Člověk: jediný nositel barvy období. Vznáší se jen, když minuta běží. -->
      <g class="clovek k-hybe">
        <path class="clovek__tah" d={RUCE} />
        <path class="clovek__tah" d={NOHY} />
        <path class="clovek__telo" d={TRUP} />
        <circle class="clovek__telo" cx={x} cy={hlavaY} r={hlavaR} />
        <!-- Páska přes oči: na konci minuty ji člověk sundá, stejně jako student otevře oči. -->
        <g class="paska-pres-oci">
          <rect x={x - hlavaR - 2} y={hlavaY - 4} width={hlavaR * 2 + 4} height="6" rx="1.5" />
          <path d="M{x + hlavaR + 1},{hlavaY - 1} l7,5 l-2,2 Z" />
        </g>
      </g>
    </g>
  {/snippet}

  {#snippet ovladani()}
    <div class="minuta">
      <p class="minuta__cas" role="timer" aria-label="Zbývající čas">{casCislem(zbyva)}</p>
      {#if napis}
        <button
          type="button"
          bind:this={hlavni}
          class={['blok__tl', 'minuta__hlavni', stav.faze === 'bezi' ? 'blok__tl--vedlejsi' : 'blok__tl--hlavni']}
          onclick={hlavniTlacitko}>{napis}</button>
      {/if}
      {#if stav.faze === 'zastaveno' || stav.faze === 'konec'}
        <button type="button" bind:this={znovu} class={['blok__tl', 'blok__tl--tiche', 'minuta__znovu', stav.faze === 'konec' && 'minuta__znovu--sam']} onclick={zacitZnovu}>Začít znovu</button>
      {/if}
    </div>
  {/snippet}
</Kresba>

<style>
  .vzduch { opacity: 0.7; }
  .kruh { fill: none; stroke: var(--tuzka); stroke-width: 1.2; stroke-dasharray: 3 5; }
  .oblouk { fill: none; stroke: var(--ink-2); stroke-width: 2.6; stroke-linecap: round; }
  /* Na začátku a na konci oblouk není: plný kruh by vypadal jako hotová věc, prázdný nic neříká. */
  .scena--pripraveno .oblouk, .scena--konec .oblouk { opacity: 0; }

  .clovek__telo { fill: var(--p); }
  .clovek__tah { fill: none; stroke: var(--p); stroke-width: 8; stroke-linecap: round; }
  .clovek { filter: var(--k-vystrih); }
  /* Páska je černý papír s hranou tužkou: v noci na tmavém papíře nezmizí. */
  .paska-pres-oci { fill: var(--k-tma); stroke: var(--tuzka); stroke-width: 0.6; }
  .scena--konec .paska-pres-oci { opacity: 0; }
  .svitani { fill: var(--pp); opacity: 0; }
  .scena--konec .svitani { opacity: 0.3; }

  /* Pohyb jen při běžící minutě a jen tam, kde ho student nemá omezený. Klidová poloha je výchozí: tak stojí
     zastavená minuta, omezený pohyb i sestavená stránka. Rozepsané vlastnosti: zkratka bez jména animace se při
     sestavení zminifikuje na „none“. */
  :global(.kresba--pohyb) .scena--bezi .clovek {
    animation-name: minuta-vznaseni;
    animation-duration: 3.6s;
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
    animation-direction: alternate;
  }
  /* Oblouk ubývá plynule mezi tiky hodin (200 ms). Při omezeném pohybu není vůbec: čas nese jen číslo. */
  :global(.kresba--pohyb) .scena--bezi .oblouk { transition: stroke-dasharray 0.2s linear; }
  :global(.kresba:not(.kresba--pohyb)) .oblouk { display: none; }
  :global(.kresba--pohyb) :is(.paska-pres-oci, .svitani) { transition: opacity var(--d-listek) var(--k-papir); }
  @keyframes minuta-vznaseni {
    from { transform: translateY(0); }
    to { transform: translateY(-6px); }
  }

  /* Číslo vlevo, hlavní tlačítko vpravo; Začít znovu vždy pod nimi, ať se řádek nezalomí jen v některé fázi. */
  .minuta {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    gap: var(--s-2) var(--s-4);
    width: 100%;
  }
  .minuta__cas { grid-column: 1; grid-row: 1; }
  .minuta__hlavni { grid-column: 2; grid-row: 1; }
  .minuta__znovu { grid-column: 1 / -1; grid-row: 2; justify-self: end; }
  /* Na konci hlavní tlačítko není: Začít znovu zaujme jeho místo. */
  .minuta__znovu--sam { grid-column: 2; grid-row: 1; }
  .minuta__cas {
    margin: 0;
    font-family: var(--font-serif);
    font-size: 2.25rem;
    line-height: 1;
    font-variant-numeric: tabular-nums lining-nums;
    color: var(--ink);
    position: relative;
  }
</style>
