<script lang="ts">
  // Kolo Štěstěny (cesta 12): kolo s paprsky se pomalu otáčí, postavička na okraji s ním jezdí vysoko nahoru
  // a hluboko dolů. Student ji posouvá po paprsku ke středu (posuvník po čtvrtinách poloměru) a výkyv se zmenšuje;
  // ve středu se postavička jen otáčí na místě. Měřák vpravo ukazuje, kam až ji kolo vynese.
  // Zastavená kresba a omezený pohyb: tři nehybné postavičky na jednom paprsku (okraj, půl, střed) a u každé svislá
  // šipka délky výkyvu; postavička studenta je barevná. Rám dává Kresba.svelte, geometrii a texty src/lib/kolo-stesteny.ts.
  // Podklad: docs/podklady/celek-12.md › c) Kolo Štěstěny. Nic neukládá a nenabízí Kam dál.
  // Použití v MDX: <KoloStesteny id="kolo-stesteny" obdobi={3} />
  import Kresba from './Kresba.svelte';
  import { NAZVY_KRESEB, NADTITULKY_KRESEB } from '../../lib/kresby';
  import {
    KROKY, MERAK_X, MISTA, NABOJ, OTACKA_S, PAPRSKY, POLOMER, POPISKY_KOLA, POPISY_KOLA, POSUVNIK, RAFEK, SIPKA_ODSAZENI,
    SPOLUJEZDCI, STRED, TLACITKO_POHYBU, ZACATEK_UHEL, ZASTAVENE, polohaZastavene, stavPosuvniku, vzdalenost,
  } from '../../lib/kolo-stesteny';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 1 }: Props = $props();

  const POHLEDY = [{ id: 'kolo', nazev: NAZVY_KRESEB.KoloStesteny }];
  let pohled = $state('kolo');
  let stupen = $state(0);
  let d = $derived(vzdalenost(stupen));
  let popis = $derived(POPISY_KOLA[stupen]);

  /** Zastavená kresba: okraj, půl a střed, a postavička studenta, když stojí mezi nimi. */
  let zastavene = $derived(
    [...new Set([...ZASTAVENE.map((z) => z.stupen as number), stupen])]
      .sort((a, b) => a - b)
      .map((s) => ({ s, ...polohaZastavene(s), d: vzdalenost(s), popisek: ZASTAVENE.find((z) => z.stupen === s)?.popisek })),
  );

  const kruh = (r: number) => `M${STRED.x - r},${STRED.y} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0 Z`;
  const RAFEK_D = `${kruh(RAFEK.vnejsi)} ${kruh(RAFEK.vnitrni)}`;
  const UHLY_PAPRSKU = Array.from({ length: PAPRSKY }, (_, i) => (360 / PAPRSKY) * i);
</script>

{#snippet postava(trida: string)}
  <!-- Postavička: obdélník těla a hlava; střed obrysu leží v bodě uchycení, kolem něj se otáčí. -->
  <g class="postava {trida} k-vystrih">
    <circle cx="0" cy="-7.4" r="3.7" />
    <path d="M-4,-3 h8 l1.5,14 h-11 z" />
  </g>
{/snippet}

<Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.KoloStesteny} nazev={NAZVY_KRESEB.KoloStesteny} pohledy={POHLEDY} bind:pohled {popis} tlacitkoPohybu={TLACITKO_POHYBU}>
  {#snippet kresba()}
    <g style="--otacka: {OTACKA_S}s; --zacatek: {ZACATEK_UHEL}deg; --stred: {STRED.x}px {STRED.y}px">
      <!-- Kolo: ráfek a paprsky z tmavého papíru, pod nimi světlý výstřižek, ať se kolo čte i v noci. -->
      <circle class="k-list k-vystrih" cx={STRED.x} cy={STRED.y} r={RAFEK.vnejsi + 3} />
      <g class="kolo k-hybe">
        {#each UHLY_PAPRSKU as u (u)}
          <rect class="k-stin" x={STRED.x - 1.75} y={STRED.y - RAFEK.vnitrni} width="3.5" height={RAFEK.vnitrni} transform="rotate({u} {STRED.x} {STRED.y})" />
        {/each}
        <path class="k-tma rafek" fill-rule="evenodd" d={RAFEK_D} />

        <!-- Spolujezdci na okraji a postavička studenta: jen když se kolo točí. -->
        <g class="pohyblive">
          {#each SPOLUJEZDCI as a (a)}
            <g transform="rotate({a} {STRED.x} {STRED.y})">
              <g transform="translate({STRED.x} {STRED.y - POLOMER})">
                <g class="protitoc k-hybe" style="--a: {a}deg">{@render postava('k-stin spolujezdec')}</g>
              </g>
            </g>
          {/each}
          <g transform="translate({STRED.x} {STRED.y})">
            <g class="rameno" style="transform: translateY({-d}px)">
              <g class="protitoc k-hybe" style="--a: 0deg">{@render postava('k-pp ja')}</g>
            </g>
          </g>
        </g>
      </g>
      <circle class="k-tma rafek" cx={STRED.x} cy={STRED.y} r={NABOJ} />

      <!-- Měřák vpravo: kam až kolo postavičku vynese a kam ji shodí; tečka jede s ní. -->
      <g class="pohyblive merak">
        <line class="k-tuzka k-tuzka--plna merak__cara" x1={MERAK_X} x2={MERAK_X} y1={STRED.y - POLOMER} y2={STRED.y + POLOMER} style="transform: scaleY({d / POLOMER})" />
        <g style="transform: translateY({-d}px)"><path class="k-tuzka k-tuzka--plna merak__hrot" d="M{MERAK_X - 4},{STRED.y + 4} L{MERAK_X},{STRED.y} L{MERAK_X + 4},{STRED.y + 4}" /></g>
        <g style="transform: translateY({d}px)"><path class="k-tuzka k-tuzka--plna merak__hrot" d="M{MERAK_X - 4},{STRED.y - 4} L{MERAK_X},{STRED.y} L{MERAK_X + 4},{STRED.y - 4}" /></g>
        <circle class="merak__bod k-hybe" cx={MERAK_X - 8} cy={STRED.y} r="3" style="--r: {d}" />
        <text class="k-popisek" x={MERAK_X} y="236" text-anchor="middle">{POPISKY_KOLA.merak}</text>
      </g>

      <!-- Zastavená kresba a omezený pohyb: postavičky na paprsku doprava a svislé šipky výkyvu. -->
      <g class="staticke">
        {#each zastavene as z (z.s)}
          <g transform="translate({z.x} {z.y})">{@render postava(z.s === stupen ? 'k-pp ja' : 'k-stin')}</g>
          {#if z.d > 0}
            <path class="k-tuzka k-tuzka--plna sipka" d="M{z.x + SIPKA_ODSAZENI},{z.y - z.d + 1} V{z.y + z.d - 1} M{z.x + SIPKA_ODSAZENI - 3.5},{z.y - z.d + 5} L{z.x + SIPKA_ODSAZENI},{z.y - z.d + 1} L{z.x + SIPKA_ODSAZENI + 3.5},{z.y - z.d + 5} M{z.x + SIPKA_ODSAZENI - 3.5},{z.y + z.d - 5} L{z.x + SIPKA_ODSAZENI},{z.y + z.d - 1} L{z.x + SIPKA_ODSAZENI + 3.5},{z.y + z.d - 5}" />
          {/if}
          {#if z.popisek}
            <text class="k-popisek" x={z.d > 0 ? z.x + SIPKA_ODSAZENI : z.x} y={z.d > 0 ? z.y - z.d - 6 : z.y - 17} text-anchor="middle">{z.popisek}</text>
          {/if}
        {/each}
      </g>
    </g>
  {/snippet}

  {#snippet ovladani()}
    <div class="k-posuvnik">
      <label for="{id}-stupen">{POSUVNIK}</label>
      <input id="{id}-stupen" type="range" min="0" max={KROKY} step="1" bind:value={stupen} aria-valuetext={MISTA[stupen]} />
      <output for="{id}-stupen">{stavPosuvniku(stupen)}</output>
    </div>
  {/snippet}
</Kresba>

<style>
  /* Kolo se točí po směru hodin kolem svého středu; začíná natočené o čtvrt otáčky (paprsek doprava). */
  .kolo { transform-origin: var(--stred); transform: rotate(var(--zacatek)); }
  /* Postavičky drží hlavu nahoře: otáčí se proti kolu kolem vlastního středu. */
  .protitoc { transform-box: fill-box; transform-origin: center; transform: rotate(calc(0deg - var(--zacatek) - var(--a, 0deg))); }
  .rameno { transition: transform var(--d-kamera) var(--k-papir); }
  .postava { stroke: none; }
  /* Tmavý ráfek a náboj mají hranu tužkou: v noci by tmavý papír na tmavém zmizel. */
  .rafek { stroke: var(--tuzka); stroke-width: 1; }
  .merak__cara { transform-origin: var(--stred-merak, 300px 120px); transition: transform var(--d-kamera) var(--k-papir); }
  .merak__cara, .merak__hrot { stroke-width: 1.6; }
  .merak > g { transition: transform var(--d-kamera) var(--k-papir); }
  .merak__bod { fill: var(--tuzka); }
  .sipka { stroke-width: 1.5; }

  /* Točí se jen tam, kde to student nemá omezené, a jen dokud kolo nezastaví; jinak tři postavičky na paprsku. */
  .pohyblive { display: none; }
  :global(.kresba--pohyb.kresba--bezi) .pohyblive { display: inline; }
  :global(.kresba--pohyb.kresba--bezi) .staticke { display: none; }
  :global(.kresba--pohyb.kresba--bezi) .kolo { animation: kolo var(--otacka) linear infinite; }
  :global(.kresba--pohyb.kresba--bezi) .protitoc { animation: protitoc var(--otacka) linear infinite; }
  /* Tečka měřáku: nahoru a dolů za půl otáčky; začíná v půli cesty dolů, jako postavička na paprsku doprava. */
  :global(.kresba--pohyb.kresba--bezi) .merak__bod { animation: bod calc(var(--otacka) / 2) ease-in-out calc(var(--otacka) / -4) infinite alternate; }

  @keyframes kolo {
    from { transform: rotate(var(--zacatek)); }
    to { transform: rotate(calc(var(--zacatek) + 360deg)); }
  }
  @keyframes protitoc {
    from { transform: rotate(calc(0deg - var(--zacatek) - var(--a, 0deg))); }
    to { transform: rotate(calc(-360deg - var(--zacatek) - var(--a, 0deg))); }
  }
  @keyframes bod {
    from { transform: translateY(calc(var(--r) * -1px)); }
    to { transform: translateY(calc(var(--r) * 1px)); }
  }
</style>
