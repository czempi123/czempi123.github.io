<script lang="ts">
  // Břitva: hračka k Ockhamově břitvě (cesta 9, krok 6; celek 13, K2). Vysvětlení visí na tyči jako visačky
  // na provázcích, v řetízcích pod sebou. Klepnutím student visačku odřízne: co vysvětlení nepotřebuje, spadne dolů
  // mezi odříznuté, co potřebuje, břitva nepřeřízne a text pod kresbou řekne proč. Odříznutá visačka se klepnutím
  // vrátí. Ve třetím případě visí dva předpoklady, které si odporují: břitva uřízne kterýkoli z nich, ne oba.
  // Pod plátnem se po prvním řezu objeví hlas z pramene (Ockham; Tomáš, když student odřízne Boha).
  // Samo se hýbe jen houpání visaček na provázcích; jde zastavit, zastavená kresba i kresba při omezeném pohybu
  // visí rovně. Řez, pád a odskok jsou odpověď na čin studenta. Nic se neukládá, kresba nenabízí Kam dál.
  // Rám dává Kresba.svelte (plátno z HTML: visačky jsou tlačítka). Texty a pravidla: src/lib/britva.ts.
  // Podklad: docs/podklady/celek-13-tomas-ockham.md › c (a. 3, námitka 2) a › d (břitva v Ockhamových slovech).
  // Použití v MDX: <Britva id="britva" obdobi={3} />
  import { tick } from 'svelte';
  import { flip } from 'svelte/animate';
  import Kresba from './Kresba.svelte';
  import { NADTITULKY_KRESEB, NAZVY_KRESEB } from '../../lib/kresby';
  import { delkaTokenu, omezenyPohyb } from '../../lib/pohyb';
  import { nezlomitelne } from '../../lib/sazba.js';
  import { PRIPADY, hlasBritvy, jeHotovo, lezi, pocitadlo, popisBritvy, pripad, urizni, visi, vrat, type IdPripadu, type Tah, type Uriznute } from '../../lib/britva';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 3 }: Props = $props();

  const POHLEDY = PRIPADY.map((p) => ({ id: p.id, nazev: p.nazev }));
  let pohled = $state<string>('telefon');
  let stavy = $state<Record<IdPripadu, Uriznute>>({ telefon: [], strom: [], zakony: [] });
  /** poslední tah studenta a pohled, ve kterém byl: nový pohled začíná bez něj, text řekne, co je vidět */
  let posledni = $state<{ pohled: string; tah: Tah } | null>(null);
  /** roving tabindex: která visačka a který odříznutý kus má zastávku tabulátoru */
  let aktivniVisi = $state(0);
  let aktivniLezi = $state(0);
  let ulVisi = $state<HTMLUListElement>();
  let ulLezi = $state<HTMLUListElement>();
  let britva = $state<SVGSVGElement>();

  let p = $derived(pripad(pohled as IdPripadu));
  let uriznute = $derived(stavy[p.id]);
  let naProvazku = $derived(visi(p, uriznute));
  let dole = $derived(lezi(p, uriznute));
  let hlas = $derived(hlasBritvy(p, uriznute));
  let hotovo = $derived(jeHotovo(p, uriznute));
  let tah = $derived(posledni?.pohled === pohled ? posledni.tah : null);
  let popis = $derived(popisBritvy(p, uriznute, tah));
  /** zastávka tabulátoru i po odříznutí poslední visačky v řadě nebo po přepnutí pohledu */
  let zastavkaVisi = $derived(Math.min(aktivniVisi, naProvazku.length - 1));
  let zastavkaLezi = $derived(Math.min(aktivniLezi, Math.max(0, dole.length - 1)));

  const delkaPresunu = () => (omezenyPohyb() ? 0 : delkaTokenu('--d-presun', 320));

  /** Odskok visačky, kterou břitva nepřeřízla, a švih břitvy po řezu: odpověď na čin, ne smyčka. */
  function odskok(prvek: Element | null | undefined) {
    if (!prvek || omezenyPohyb() || !('animate' in prvek)) return;
    prvek.animate(
      [{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(-2px)' }, { transform: 'translateX(0)' }],
      { duration: delkaTokenu('--d-listek', 240) * 1.5, easing: 'ease-out' },
    );
  }
  function svih() {
    if (!britva || omezenyPohyb()) return;
    britva.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(-28deg)' }, { transform: 'rotate(0deg)' }], {
      duration: delkaTokenu('--d-presun', 320),
      easing: 'cubic-bezier(.55, 0, 1, .45)',
    });
  }

  async function odriznout(qid: string, i: number, prvek: HTMLElement, klavesnice: boolean) {
    const vysledek = urizni(p, uriznute, qid);
    posledni = { pohled, tah: vysledek.tah };
    if (vysledek.tah.vysledek === 'drzi') {
      odskok(prvek);
      return;
    }
    stavy[p.id] = vysledek.uriznute;
    svih();
    // Fokus z klávesnice zůstane na visačce, která se posunula na uvolněné místo.
    aktivniVisi = Math.min(i, naProvazku.length - 1);
    await tick();
    // Jen po klávesnici: po klepnutí myší by rámeček fokusu vypadal jako zvolená visačka.
    if (klavesnice && !prvek.isConnected) {
      ulVisi?.querySelectorAll<HTMLButtonElement>('button')[aktivniVisi]?.focus({ preventScroll: true });
    }
  }

  async function vratit(qid: string, i: number, klavesnice: boolean) {
    const vysledek = vrat(uriznute, qid);
    stavy[p.id] = vysledek.uriznute;
    posledni = { pohled, tah: vysledek.tah };
    await tick();
    if (!klavesnice) return;
    if (dole.length > 0) {
      aktivniLezi = Math.min(i, dole.length - 1);
      ulLezi?.querySelectorAll<HTMLButtonElement>('button')[aktivniLezi]?.focus({ preventScroll: true });
    } else {
      aktivniVisi = Math.max(0, naProvazku.findIndex((q) => q.id === qid));
      ulVisi?.querySelectorAll<HTMLButtonElement>('button')[aktivniVisi]?.focus({ preventScroll: true });
    }
  }

  async function odZacatku() {
    stavy[p.id] = [];
    posledni = null;
    aktivniVisi = 0;
    aktivniLezi = 0;
    await tick();
    ulVisi?.querySelector<HTMLButtonElement>('button')?.focus({ preventScroll: true });
  }

  /** Šipky, Home a End mezi visačkami (a mezi odříznutými kusy): jedna zastávka tabulátoru na seznam. */
  function sipky(e: KeyboardEvent, seznam: HTMLUListElement | undefined, delka: number, nastav: (i: number) => void, i: number) {
    let n = i;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % delka;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + delka) % delka;
    else if (e.key === 'Home') n = 0;
    else if (e.key === 'End') n = delka - 1;
    else return;
    e.preventDefault();
    nastav(n);
    seznam?.querySelectorAll<HTMLButtonElement>('button')[n]?.focus();
  }
</script>

<Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.Britva} nazev={NAZVY_KRESEB.Britva} pohledy={POHLEDY} bind:pohled {popis}>
  {#snippet platno()}
    <div class="britva">
      <p class="britva__jev">{nezlomitelne(p.jev)}</p>

      <div class="britva__tyc">
        <span class="britva__pocet" data-cast="pocet">{pocitadlo(p, uriznute)}</span>
        <!-- Břitva: zavírací holicí břitva z papíru, čepel v barvě období. Po řezu švihne. -->
        <svg class="britva__britva" bind:this={britva} viewBox="0 0 72 28" aria-hidden="true">
          <path class="britva__cepel" d="M4,7 H40 Q44,7 44,11 V21 H16 Q6,21 4,13 Z" />
          <path class="britva__hrbet" d="M4,7 H41" />
          <rect class="britva__strenka" x="40" y="11" width="30" height="7" rx="3.5" />
          <circle class="britva__cep" cx="43.5" cy="14.5" r="1.7" />
        </svg>
      </div>

      <ul class="britva__visi" bind:this={ulVisi} aria-label="Visí na provázcích">
        {#each naProvazku as q, i (q.id)}
          <li class="britva__provazek" animate:flip={{ duration: delkaPresunu }} style:--i={p.predpoklady.findIndex((x) => x.id === q.id)}>
            <button
              type="button"
              class="britva__visacka k-hybe"
              data-predpoklad={q.id}
              tabindex={i === zastavkaVisi ? 0 : -1}
              onfocus={() => (aktivniVisi = i)}
              onclick={(e) => odriznout(q.id, i, e.currentTarget, e.detail === 0)}
              onkeydown={(e) => sipky(e, ulVisi, naProvazku.length, (n) => (aktivniVisi = n), i)}
            >
              <span class="vizualne-skryte">Odříznout</span>
              {nezlomitelne(q.text)}
            </button>
          </li>
        {/each}
      </ul>

      <div class="britva__zem" class:britva__zem--prazdna={dole.length === 0}>
        <p class="britva__zem-popisek" id="{id}-dole">Odříznuto{#if dole.length > 0}<span class="britva__vratis"> · klepnutím vrátíš</span>{/if}</p>
        {#if dole.length > 0}
          <ul class="britva__lezi" bind:this={ulLezi} aria-labelledby="{id}-dole">
            {#each dole as q, i (q.id)}
              <li class="britva__kus" style:--i={i}>
                <button
                  type="button"
                  class="britva__odrezek"
                  data-predpoklad={q.id}
                  tabindex={i === zastavkaLezi ? 0 : -1}
                  onfocus={() => (aktivniLezi = i)}
                  onclick={(e) => vratit(q.id, i, e.detail === 0)}
                  onkeydown={(e) => sipky(e, ulLezi, dole.length, (n) => (aktivniLezi = n), i)}
                >
                  <span class="vizualne-skryte">Vrátit na provázek</span>
                  {nezlomitelne(q.text)}
                </button>
              </li>
            {/each}
          </ul>
        {/if}
      </div>

      {#if hlas}
        {#key hlas.id}
          <figure class="britva__hlas" data-hlas={hlas.id}>
            <blockquote class="britva__citat"><p>„{nezlomitelne(hlas.citat)}“</p></blockquote>
            <figcaption class="britva__kdo">{nezlomitelne(hlas.kdo)} <cite>{nezlomitelne(hlas.misto)}</cite></figcaption>
          </figure>
        {/key}
      {/if}
    </div>
  {/snippet}

  {#snippet ovladani()}
    {#if uriznute.length > 0}
      <div class="blok__akce">
        <button type="button" class="blok__tl blok__tl--tiche" onclick={odZacatku}>Od začátku</button>
      </div>
    {/if}
  {/snippet}
</Kresba>

<style>
  .britva { display: grid; gap: var(--s-3); font-family: var(--font-sans); }

  /* Co se stalo: lísteček nad tyčí. */
  .britva__jev {
    justify-self: center;
    max-width: 30em;
    margin: 0;
    padding: var(--s-2) var(--s-3);
    background: var(--listek);
    box-shadow: 0 0 0 1px var(--linka), var(--lezi);
    font-family: var(--font-serif);
    font-size: var(--fs-drobny);
    line-height: 1.45;
    color: var(--ink);
    text-align: center;
    rotate: calc(-0.6deg * var(--natoceni));
  }

  /* Tyč z kartonu, na ní počítadlo a břitva. */
  .britva__tyc {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 30px;
    margin-bottom: -6px;
    border-bottom: 5px solid var(--karton);
    box-shadow: 0 1px 0 0 var(--tuzka);
  }
  .britva__pocet {
    padding-bottom: 4px;
    font-size: var(--fs-drobny);
    font-weight: 600;
    color: var(--ink-2);
    font-variant-numeric: lining-nums tabular-nums;
  }
  .britva__britva { width: 72px; height: 28px; margin-bottom: 2px; transform-origin: 60% 52%; }
  .britva__cepel { fill: var(--p); }
  .britva__hrbet { fill: none; stroke: var(--ink); stroke-width: 1.6; stroke-linecap: round; }
  .britva__strenka { fill: var(--ink); }
  .britva__cep { fill: var(--papir); }

  /* Visačky v řetízcích: první řada visí z tyče, další z visačky nad sebou. */
  .britva__visi {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: var(--s-3);
    row-gap: 16px;
    margin: 0;
    padding: 18px 0 0;
    list-style: none;
  }
  .britva__provazek { position: relative; display: flex; justify-content: center; margin: 0; }
  .britva__provazek::before {
    content: "";
    position: absolute;
    left: 50%;
    top: -18px;
    width: 1.5px;
    height: 18px;
    margin-left: -0.75px;
    background: var(--tuzka);
  }

  /* Visačka z kartonu (jazyk visaček činu, global.css › .cin): papír lístku, obrys tužkou, hrana kartonu, nahoře
     dírka na provázek. Vystupuje, takže se na ni klepe; po najetí se zhoupne a obrys ztmavne. */
  .britva__visacka {
    position: relative;
    display: block;
    width: 100%;
    min-height: 64px;
    padding: 20px var(--s-2) var(--s-2);
    border: 0;
    border-radius: 10px 10px 4px 4px;
    background: var(--listek);
    box-shadow: 0 0 0 1px var(--tuzka), 1.5px 2.5px 0 0 var(--karton);
    font: inherit;
    font-size: var(--fs-drobny);
    font-weight: 600;
    line-height: 1.3;
    color: var(--ink);
    text-align: center;
    cursor: pointer;
    transform-origin: 50% 0;
    transition: transform var(--d-stisk) var(--k-stisk), box-shadow var(--d-stisk) var(--k-stisk);
  }
  .britva__visacka::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 7px;
    width: 8px;
    height: 8px;
    margin-left: -4px;
    border-radius: 50%;
    background: var(--papir);
    box-shadow: inset 0 0 0 1.5px var(--tuzka);
  }
  @media (hover: hover) {
    .britva__visacka:hover { transform: translateY(-1px); box-shadow: 0 0 0 1.5px var(--ink), 2px 4px 0 0 var(--karton); }
  }
  .britva__visacka:active { transform: translateY(1px); box-shadow: 0 0 0 1.5px var(--ink); }
  .britva__visacka:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }

  /* Houpání na provázku: jediné, co se hýbe samo. Zastavené a při omezeném pohybu visí rovně. */
  :global(.kresba--pohyb) .britva__visacka.k-hybe {
    animation: houpani 3.4s ease-in-out infinite alternate;
    animation-delay: calc(var(--i, 0) * -0.9s);
  }
  :global(.kresba--pohyb:not(.kresba--bezi)) .britva__visacka.k-hybe { animation: none; }
  :global(:root[data-klidny]) .britva__visacka.k-hybe { animation: none; }
  @keyframes houpani {
    from { rotate: calc(-1.6deg * var(--natoceni)); }
    to { rotate: calc(1.6deg * var(--natoceni)); }
  }

  /* Dole: odříznuté kusy leží na zemi, klepnutím se vrátí na provázek. */
  .britva__zem {
    display: grid;
    gap: var(--s-2);
    min-height: 56px;
    padding-top: var(--s-2);
    border-top: 1.5px dashed var(--tuzka);
  }
  .britva__zem-popisek {
    margin: 0;
    font-size: var(--fs-drobny);
    font-weight: 600;
    color: var(--ink-2);
  }
  .britva__lezi {
    display: flex;
    flex-wrap: wrap;
    gap: var(--s-2);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .britva__kus { margin: 0; }
  .britva__odrezek {
    display: block;
    min-height: 44px;
    max-width: 16em;
    padding: 6px 12px;
    border: 0;
    border-radius: 4px;
    background: var(--list);
    box-shadow: 0 0 0 1px var(--tuzka), 1px 1.5px 0 0 var(--karton);
    font: inherit;
    font-size: var(--fs-drobny);
    line-height: 1.3;
    color: var(--ink-2);
    text-align: left;
    text-decoration: line-through;
    text-decoration-color: var(--tuzka);
    cursor: pointer;
    rotate: calc((var(--i, 0) * 1.1deg - 1.4deg) * var(--natoceni));
    transition: transform var(--d-stisk) var(--k-stisk);
  }
  @media (hover: hover) {
    .britva__odrezek:hover { transform: translateY(-1px); box-shadow: 0 0 0 1.5px var(--ink), 1.5px 2.5px 0 0 var(--karton); color: var(--ink); }
  }
  .britva__odrezek:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  :global(.kresba--pohyb) .britva__odrezek { animation: dopad var(--d-presun) var(--k-dopad); }
  @keyframes dopad {
    from { opacity: 0; transform: translateY(-24px); }
    to { opacity: 1; transform: none; }
  }

  /* Hlas z pramene pod zemí. */
  .britva__hlas {
    margin: 0;
    padding: var(--s-2) var(--s-3);
    border-left: 3px solid var(--p);
    background: var(--list);
  }
  :global(.kresba--pohyb) .britva__hlas { animation: objev var(--d-listek) ease-out; }
  @keyframes objev { from { opacity: 0; } to { opacity: 1; } }
  .britva__citat { margin: 0; }
  .britva__citat p {
    margin: 0;
    font-family: var(--font-serif);
    font-size: var(--fs-ovladani);
    font-style: italic;
    line-height: 1.45;
    color: var(--ink);
  }
  .britva__kdo { margin: var(--s-1) 0 0; font-size: var(--fs-drobny); line-height: 1.4; color: var(--ink-2); }
  .britva__kdo cite { display: block; font-style: normal; }
  .britva__vratis { font-weight: 400; }

  @media (prefers-reduced-motion: reduce) {
    .britva__odrezek, .britva__hlas { animation: none !important; }
  }
</style>
