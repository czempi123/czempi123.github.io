<script lang="ts">
  // Minutový film (větev film-0): společný rám pro animované scény s titulky (docs/plany/film-0.md › 1. Formát, 3. Ovládání).
  // Rám dává list s páskou, název, plátno SVG, titulek (u záběru s citátem citát s údajem a titulek pod ním),
  // ovládání v drážce (Pustit / Zastavit / Pokračovat, Předchozí a Další záběr, Od začátku, Začít znovu, Záběr N z M,
  // tečky průběhu), zastavení s volbou, větu po filmu do deníku a rozbalovací Celý film slovy.
  // Scéna (prvky SVG jednoho záběru) přichází ze snippetu `scena(zaber, pohyb)` ostrovu konkrétního filmu:
  // `pohyb` je true, když záběr právě hraje (a je zastavený jen pauzou); jinak scéna kreslí konec svého pohybu.
  // Pohyb scény: animace pod :global(.film--pohyb), prvku třída k-hybe (pauzu řeší global.css přes .kresba--bezi).
  // Barvy koláže (k-list, k-pp, k-stin…) dává global.css › Kresba s pohybem: rám nese i třídu kresba.
  // Pravidla: nic se nepřehraje samo; při omezeném pohybu film nic nepřehrává a student listuje (Projít film);
  // film se zastaví při odrolování, skryté kartě a na zastavení; aria-live hlásí jen po činu studenta;
  // klávesy (šipky, K) jen s fokusem ve filmu. Obsah: src/content/bloky/<id>.yaml (druh film, BlokFilm).
  // Deník: volba jako zápis <id>, věta jako zápis <id>-veta (nadpis „název: otázka“), stav bloku { volba, veta, konec }.
  // Po obnovení stránky film začne od záběru 1, volba a věta zůstanou a záběry za zastavením jsou odemčené.
  // Použití v MDX: <Film id="augustin-hrusky" />  (blok src/components/bloky/Film.astro vybere scénu podle id)
  import { onMount, tick, type Snippet } from 'svelte';
  import { omezenyPohyb } from '../../lib/pohyb';
  import { nezlomitelne } from '../../lib/sazba.js';
  import { odstavce, radek } from '../../lib/bloky';
  import { ulozZapis, smazZapis, stavBloku, ulozStavBloku, smazStavBloku } from '../../lib/denik';
  import {
    celkovaDelka, zacatekZaberu, odemcenych, jeOdemceny, dalsiZaber, predchoziZaber, cekaNaVolbu, konecPrehravani,
    zaberZastaveni, posunCasu, delkaSlovy, ukazatelZaberu, platnyStavFilmu,
  } from '../../lib/film';
  import type { TBlokFilm } from '../../lib/bloky-schema';
  import BlokDal from './BlokDal.svelte';
  import type { Dal } from './bloky-typy';

  interface Props {
    id: string;
    blok: Omit<TBlokFilm, 'zdroje' | 'kOvereni' | 'dal'>;
    odkaz: string;
    /** prvky SVG záběru: (index záběru od 0, hraje záběr právě?) */
    scena: Snippet<[number, boolean]>;
    /** rozměr plátna; výchozí 340 × 240 jednotek jako kresby */
    viewBox?: string;
    dal?: Dal;
  }
  let { id, blok, odkaz, scena, viewBox = '0 0 340 240', dal }: Props = $props();

  const zabery = $derived(blok.zabery);
  const pocet = $derived(blok.zabery.length);
  const zast = $derived(blok.zastaveni);

  /** smí se film přehrávat (student nemá omezený pohyb); při sestavení ano, ať stránka ukáže Pustit film */
  let smiPohyb = $state(true);
  let bezi = $state(false);
  /** záběr hraje (animace scény běží nebo stojí jen pauzou); po listování kreslí scéna konec pohybu */
  let pohyb = $state(false);
  let t = $state(0);
  let zaber = $state(0);
  /** mění se s každým novým vstupem do záběru: scéna začne svůj pohyb znovu */
  let klic = $state(0);
  let hlaseni = $state('');
  /** student došel na konec záběru se zastavením (přehráním, nebo Další záběr): otázka je vidět */
  let uZastaveni = $state(false);
  /** film se od začátku (nebo od Od začátku) už hrál: hlavní tlačítko říká Pokračovat, ne Pustit film */
  let zacal = $state(false);

  let volba = $state<number | null>(null);
  let vyber = $state<number | null>(null);
  let veta = $state('');
  let ulozenaVeta = $state('');
  let konec = $state(false);
  /** student s volbou teď pracoval (lístek se rozloží); po obnovení stránky leží rovnou */
  let cerstve = $state(false);

  let koren = $state<HTMLElement>();
  let hlavniTl = $state<HTMLButtonElement>();
  let zastaveniPrvek = $state<HTMLElement>();
  let vazbaPrvek = $state<HTMLElement>();

  const zvoleno = $derived(volba !== null);
  const dostupnych = $derived(odemcenych(pocet, zast, zvoleno));
  const celkem = $derived(celkovaDelka(zabery));
  const indexZastaveni = $derived(zaberZastaveni(pocet, zast));
  const naZastaveni = $derived(cekaNaVolbu(zaber, pocet, zast, zvoleno));
  /** film došel k zastavení a čeká (Pokračovat nejde, dokud student nezvolí) */
  const ceka = $derived(naZastaveni && uZastaveni);
  const naKonci = $derived(zaber === pocet - 1 && t >= celkem - 1e-6);
  const dalsi = $derived(dalsiZaber(zaber, pocet, zast, zvoleno));
  /** Další záběr jde i na záběru se zastavením: přeskočí na otázku */
  const muzeDal = $derived(dalsi !== null || (naZastaveni && !uZastaveni));
  const predchozi = $derived(predchoziZaber(zaber));
  /** otázka zastavení je vidět, až k ní student dojde, a po volbě pořád (se zpětnou vazbou) */
  const zastaveniVidet = $derived(!!zast && (zvoleno || (ceka && !bezi)));
  const vetaVidet = $derived(!!blok.veta && konec);
  const muzeZnovu = $derived(zvoleno || konec || !!ulozenaVeta);

  const aktualni = $derived(zabery[zaber]);
  const udaj = (c: { autor: string; dilo: string; misto: string }) => nezlomitelne(`${c.autor}, ${c.dilo} ${c.misto}`);
  const nadpisDeniku = (otazka: string) => `${blok.nazev}: ${otazka}`;

  const popisekHlavniho = $derived.by(() => {
    if (!smiPohyb) return zaber === 0 && !uZastaveni && !konec && !zvoleno ? 'Projít film' : 'Další záběr';
    if (bezi) return 'Zastavit';
    if (naKonci) return 'Pustit znovu';
    if (zaber === 0 && !zacal) return 'Pustit film';
    return 'Pokračovat';
  });
  const hlavniVypnute = $derived(smiPohyb ? ceka : !muzeDal);

  // ─── Přehrávání ─────────────────────────────────────────────────────────────
  let snimek = 0;
  let posledni = 0;

  function krok(ted: number) {
    // Časová značka snímku může být starší než okamžik stisku: záporný krok nic neposune.
    const dt = Math.max(0, Math.min((ted - posledni) / 1000, 0.25));
    posledni = ted;
    const r = posunCasu(zabery, t, dt, zast, zvoleno);
    t = r.t;
    if (r.zaber !== zaber) vstup(r.zaber);
    if (r.dobehl) {
      zastav();
      dobehl();
    } else snimek = requestAnimationFrame(krok);
  }

  function hraj() {
    if (bezi || !smiPohyb) return;
    if (naKonci) { t = 0; vstup(0); }
    if (ceka) return;
    if (!pohyb) { pohyb = true; klic++; }
    zacal = true;
    bezi = true;
    posledni = performance.now();
    snimek = requestAnimationFrame(krok);
  }

  function zastav() {
    bezi = false;
    if (snimek) cancelAnimationFrame(snimek);
    snimek = 0;
  }

  /** nový záběr: scéna začne znovu (pohyb jen při přehrávání) */
  function vstup(i: number) {
    if (i !== zaber) uZastaveni = false;
    zaber = i;
    pohyb = bezi;
    klic++;
    if (i === pocet - 1 && jeOdemceny(i, pocet, zast, zvoleno) && !konec) {
      konec = true;
      ulozStav();
    }
  }

  /** přehrávání došlo k zastavení nebo na konec */
  function dobehl() {
    if (naZastaveni) dojdiNaZastaveni();
  }

  /** film čeká na volbu: otázka se ukáže a fokus na ni přejde, když byl ve filmu (tlačítko s ním se vypne) */
  async function dojdiNaZastaveni() {
    const meloFokus = !!koren?.contains(document.activeElement) || document.activeElement === document.body;
    zastav();
    t = konecPrehravani(zabery, zast, false);
    uZastaveni = true;
    if (blok.zastaveni) hlaseni = nezlomitelne(`Film čeká na tvou odpověď: ${blok.zastaveni.otazka}`);
    await tick();
    if (meloFokus) zastaveniPrvek?.focus();
  }

  // ─── Činy studenta ──────────────────────────────────────────────────────────
  function ohlas() {
    const z = zabery[zaber];
    const citat = z.citat ? `„${z.citat.cesky}“ ${z.citat.autor}, ${z.citat.dilo} ${z.citat.misto}. ` : '';
    hlaseni = nezlomitelne(`${ukazatelZaberu(zaber, pocet)}. ${citat}${z.titulek}`);
  }

  async function jdiNa(i: number) {
    const sFokusem = koren?.contains(document.activeElement) ? (document.activeElement as HTMLElement) : null;
    t = zacatekZaberu(zabery, i);
    if (i > 0) zacal = true;
    vstup(i);
    ohlas();
    await tick();
    // Tlačítko s fokusem se mohlo vypnout (Další záběr na konci): fokus nezahodit. Prohlížeč ho z vypnutého
    // tlačítka sundá až později, proto se ptáme na vypnutí, ne na document.activeElement.
    if (sFokusem && ((sFokusem as HTMLButtonElement).disabled || !sFokusem.isConnected)) {
      koren?.querySelector<HTMLElement>('.film__ovladani button:not(:disabled)')?.focus();
    }
  }

  function hlavni() {
    if (!smiPohyb) {
      naDalsi();
      return;
    }
    if (bezi) zastav();
    else hraj();
  }
  function naDalsi() {
    if (dalsi !== null) jdiNa(dalsi);
    else if (naZastaveni && !uZastaveni) dojdiNaZastaveni();
  }
  const naPredchozi = () => predchozi !== null && jdiNa(predchozi);
  function odZacatku() {
    uZastaveni = false;
    zacal = false;
    jdiNa(0);
  }

  function klavesa(e: KeyboardEvent) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const cil = e.target as HTMLElement | null;
    // Psaní a volba mají své klávesy: šipky v přepínači, K v poli.
    if (cil?.closest('input, textarea, select, details, [role="radiogroup"]')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); naDalsi(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); naPredchozi(); }
    else if ((e.key === 'k' || e.key === 'K') && smiPohyb && !hlavniVypnute) { e.preventDefault(); hlavni(); }
  }

  // ─── Deník ──────────────────────────────────────────────────────────────────
  const meta = () => ({ odkaz, otazka: blok.nazev, druh: 'film' as const, hotovo: konec });
  function ulozStav() {
    ulozStavBloku(id, { volba, veta: ulozenaVeta, konec }, meta());
  }

  async function potvrd() {
    if (vyber === null || !blok.zastaveni) return;
    volba = vyber;
    cerstve = true;
    ulozStav();
    ulozZapis({ id, otazka: nadpisDeniku(blok.zastaveni.otazka), odpoved: blok.zastaveni.moznosti[volba].text, odkaz, druh: 'film' });
    hlaseni = '';
    await tick();
    vazbaPrvek?.focus();
  }

  function ulozVetu() {
    const v = veta.trim();
    if (!v || !blok.veta) return;
    ulozenaVeta = v;
    ulozStav();
    ulozZapis({ id: `${id}-veta`, otazka: nadpisDeniku(blok.veta.vyzva), odpoved: v, odkaz, druh: 'film' });
  }

  async function znovu() {
    zastav();
    volba = null;
    vyber = null;
    veta = '';
    ulozenaVeta = '';
    konec = false;
    cerstve = false;
    uZastaveni = false;
    zacal = false;
    t = 0;
    vstup(0);
    hlaseni = '';
    smazStavBloku(id);
    smazZapis(id);
    smazZapis(`${id}-veta`);
    await tick();
    hlavniTl?.focus();
  }

  onMount(() => {
    smiPohyb = !omezenyPohyb();
    const s = platnyStavFilmu(stavBloku(id), blok.zastaveni?.moznosti.length ?? 0);
    if (s) {
      volba = s.volba;
      vyber = s.volba;
      ulozenaVeta = s.veta;
      veta = s.veta;
      konec = s.konec;
    }
    // Samo se zastaví, když student film odroluje z obrazovky nebo přepne kartu.
    const pozorovatel = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver((z) => { if (z.some((x) => !x.isIntersecting)) zastav(); })
      : undefined;
    if (koren) pozorovatel?.observe(koren);
    const skryta = () => { if (document.hidden) zastav(); };
    document.addEventListener('visibilitychange', skryta);
    return () => {
      zastav();
      pozorovatel?.disconnect();
      document.removeEventListener('visibilitychange', skryta);
    };
  });
</script>

<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<section
  class="kresba film obdobi-{blok.obdobi}"
  class:kresba--bezi={bezi}
  class:film--pohyb={pohyb}
  class:film--omezeny={!smiPohyb}
  {id}
  aria-labelledby="{id}-nazev"
  data-zaber={zaber + 1}
  bind:this={koren}
  onkeydown={klavesa}
  style:--k-vystrih="url(#{id}-vystrih)"
>
  <span class="paska paska--mala film__paska" aria-hidden="true"></span>
  <header class="film__hlava">
    <p class="t-nadtitulek film__nadtitulek">{blok.nadtitulek ?? 'Pusť si film'}</p>
    <h3 class="t-h3 film__nazev" id="{id}-nazev">{@html radek(blok.nazev)}</h3>
  </header>

  <svg class="film__platno papir" {viewBox} role="img" aria-label={nezlomitelne(aktualni.obraz)}>
    <defs>
      <filter id="{id}-vystrih" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow class="film__vrzeny" dx="0" dy="1.3" stdDeviation="0.9" />
      </filter>
    </defs>
    {#key klic}
      <g class="film__zaber">{@render scena(zaber, pohyb)}</g>
    {/key}
  </svg>

  <!-- Texty všech odemčených záběrů v jedné buňce mřížky: výška drží nejdelší, ovládání pod nimi neposkakuje. -->
  <div class="film__texty" data-cast="titulek">
    {#each zabery as z, i (i)}
      {#if i < dostupnych}
        <div class="film__text" class:film__text--ted={i === zaber}>
          {#if z.citat}
            <blockquote class="film__citat">
              <p>„{nezlomitelne(z.citat.cesky)}“</p>
              <footer class="film__udaj">{udaj(z.citat)}</footer>
            </blockquote>
          {/if}
          <p class="film__titulek">{nezlomitelne(z.titulek)}</p>
        </div>
      {/if}
    {/each}
  </div>

  <div class="film__ovladani">
    <div class="film__prubeh">
      <p class="film__ukazatel" data-cast="ukazatel">{ukazatelZaberu(zaber, pocet)}</p>
      <ol class="film__tecky" aria-hidden="true">
        {#each zabery as _z, i (i)}
          <li class:film__tecka--ted={i === zaber} class:film__tecka--videna={i < zaber} class:film__tecka--zamcena={i >= dostupnych}></li>
        {/each}
      </ol>
    </div>
    <div class="blok__akce film__akce">
      <!-- Při omezeném pohybu je hlavní tlačítko Další záběr: stojí za Předchozím, jako při listování knihou. -->
      {#if !smiPohyb}
        <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={naPredchozi} disabled={predchozi === null}>Předchozí záběr</button>
      {/if}
      <button type="button" class="blok__tl blok__tl--hlavni film__hlavni" bind:this={hlavniTl} onclick={hlavni} disabled={hlavniVypnute}>
        {popisekHlavniho === 'Pustit film' || popisekHlavniho === 'Projít film' ? `${popisekHlavniho} · ${delkaSlovy(celkem)}` : popisekHlavniho}
      </button>
      {#if smiPohyb}
        <!-- Předchozí a Další se zalamují spolu: na 390 i 1440 px stojí vedle sebe pod hlavním tlačítkem nebo za ním. -->
        <span class="film__listovani">
          <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={naPredchozi} disabled={predchozi === null}>Předchozí záběr</button>
          <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={naDalsi} disabled={!muzeDal}>Další záběr</button>
        </span>
      {/if}
    </div>
    <div class="film__tiche">
      <button type="button" class="blok__tl blok__tl--tiche" onclick={odZacatku} disabled={zaber === 0 && t === 0}>Od začátku</button>
      {#if muzeZnovu}
        <button type="button" class="blok__tl blok__tl--tiche" onclick={znovu}>Začít znovu</button>
      {/if}
    </div>
  </div>
  <p class="vizualne-skryte" aria-live="polite" data-cast="hlaseni">{hlaseni}</p>

  {#if zastaveniVidet && blok.zastaveni}
    {@const z = blok.zastaveni}
    <div class="film__zastaveni" data-cast="zastaveni" tabindex="-1" bind:this={zastaveniPrvek} aria-labelledby="{id}-otazka" role="group">
      <p class="t-h3 film__otazka" id="{id}-otazka">{@html radek(z.otazka)}</p>
      {#if volba === null}
        <div class="film__moznosti" role="radiogroup" aria-labelledby="{id}-otazka">
          {#each z.moznosti as m, i (i)}
            <label class={['vystouple', 'film__moznost', vyber === i && 'vystouple--zvoleno film__moznost--vybrana']}>
              <input class="vizualne-skryte" type="radio" name="{id}-moznost" value={i} bind:group={vyber} />
              <span class="film__znacka" aria-hidden="true"></span>
              <span>{@html radek(m.text)}</span>
            </label>
          {/each}
        </div>
        <div class="blok__akce">
          <button type="button" class="blok__tl blok__tl--hlavni" onclick={potvrd} disabled={vyber === null}>Tohle si myslím</button>
        </div>
      {:else}
        <p class="film__tvoje"><span class="t-popisek">Tvoje odpověď:</span> <span class="blok__ruka">{@html radek(z.moznosti[volba].text)}</span></p>
        <div class="listek-paska film__vazba" class:rozlozit={cerstve} tabindex="-1" bind:this={vazbaPrvek} data-cast="zpetna">
          {#each odstavce(z.moznosti[volba].zpetna) as o, i (i)}<p>{@html o}</p>{/each}
        </div>
        <details class="film__jinak">
          <summary>Co kdybys zvolil jinak?</summary>
          <ul>
            {#each z.moznosti as m, i (i)}
              {#if i !== volba}
                <li>
                  <p class="blok__zpetna-titulek">{@html radek(m.text)}</p>
                  {#each odstavce(m.zpetna) as o, j (j)}<p>{@html o}</p>{/each}
                </li>
              {/if}
            {/each}
          </ul>
        </details>
      {/if}
    </div>
  {/if}

  {#if vetaVidet && blok.veta}
    <div class="film__veta" data-cast="veta">
      <p class="t-h3 film__vyzva" id="{id}-vyzva">{@html radek(blok.veta.vyzva)}</p>
      <label class="blok__popis" for="{id}-veta-pole">{nezlomitelne(blok.veta.popisek)}</label>
      <textarea class="blok__pole blok__pole--kratke" id="{id}-veta-pole" rows="2" bind:value={veta} placeholder="Stačí jedna věta…"></textarea>
      <div class="blok__akce">
        <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={ulozVetu} disabled={!veta.trim() || veta.trim() === ulozenaVeta}>Uložit do deníku</button>
      </div>
      {#if ulozenaVeta}<p class="blok__ulozeno">Tvoje věta je uložená v deníku.</p>{/if}
    </div>
  {/if}

  {#if konec}<BlokDal {dal} />{/if}

  <details class="film__slovy" data-cast="slovy">
    <summary>Celý film slovy</summary>
    <ol>
      {#each zabery as z, i (i)}
        {#if i < dostupnych}
          <li>
            <p class="film__slovy-obraz">{nezlomitelne(z.obraz)}</p>
            {#if z.citat}
              <blockquote class="film__citat">
                <p>„{nezlomitelne(z.citat.cesky)}“</p>
                <footer class="film__udaj">{udaj(z.citat)}</footer>
              </blockquote>
            {/if}
            <p>{nezlomitelne(z.titulek)}</p>
            {#if i === indexZastaveni && blok.zastaveni}
              <!-- Když titulek záběru sám je otázkou zastavení, druhé „ptá se: …“ by ji jen zopakovalo. -->
              <p class="film__slovy-zastaveni">{#if z.titulek.trim() === blok.zastaveni.otazka.trim()}{nezlomitelne('Tady se film zastaví a čeká na tvou odpověď.')}{:else}Tady se film zastaví a ptá se: {@html radek(blok.zastaveni.otazka)}{/if}</p>
            {/if}
          </li>
        {/if}
      {/each}
    </ol>
  </details>
</section>

<style>
  /* List s páskou jako kresba (Kresba.svelte); plátno, titulek a ovládání pod sebou. */
  .film {
    position: relative;
    max-width: 520px;
    margin: var(--s-7) auto var(--s-6);
    padding: 26px var(--s-3) var(--s-3);
    background: var(--list);
    box-shadow: var(--lezi);
    border-radius: var(--r-papir);
    scroll-margin-top: calc(var(--hlavicka) + var(--hodina) + var(--s-4));
  }
  @media (min-width: 700px) {
    .film { padding: 30px var(--s-4) var(--s-4); }
  }
  .film__paska { top: -11px; left: calc(50% - 45px); rotate: calc(-2deg * var(--natoceni)); }
  .film__hlava { margin: 0 0 var(--s-3); }
  .film__nadtitulek { margin: 0 0 var(--s-1); color: var(--p, var(--ink)); }
  .film__nazev { margin: 0; }

  .film__platno {
    display: block;
    width: 100%;
    height: auto;
    background-size: 18px 18px;
    box-shadow: inset 0 0 0 1px var(--linka), var(--lezi-tlak);
  }
  .film__vrzeny { flood-color: color-mix(in srgb, var(--papir) 30%, rgb(40 30 20)); flood-opacity: .5; }
  /* Příchod záběru jen při přehrávání (čin studenta); při listování a omezeném pohybu stojí záběr hned. */
  .film--pohyb .film__zaber { animation-name: film-prichod; animation-duration: var(--d-listek); animation-timing-function: var(--k-papir); animation-fill-mode: both; }
  @keyframes film-prichod { from { opacity: 0; } to { opacity: 1; } }
  /* Pauza: zastavený film zastaví všechno v plátně tam, kde je (i příchod záběru a prvky bez k-hybe). */
  .film:not(:global(.kresba--bezi)) .film__platno :global(*) { animation-play-state: paused !important; }
  @media (prefers-reduced-motion: reduce) {
    .film__zaber { animation: none !important; }
  }

  /* Titulky pod plátnem: všechny odemčené v jedné buňce, vidět je jen aktuální. */
  .film__texty { display: grid; margin: var(--s-3) 0 0; }
  .film__text { grid-area: 1 / 1; visibility: hidden; align-self: start; }
  .film__text--ted { visibility: visible; }
  .film__citat { margin: 0 0 var(--s-2); padding: 0 0 0 var(--s-3); border-left: 2px solid var(--p, var(--linka)); }
  .film__citat p { margin: 0; font-family: var(--font-serif); font-style: italic; font-size: calc(var(--meritko) * 18px); line-height: 1.4; color: var(--ink); }
  .film__udaj { margin-top: 2px; font-family: var(--font-sans); font-size: var(--fs-popisek); color: var(--ink-2); }
  .film__titulek { margin: 0; font-family: var(--font-sans); font-size: var(--fs-ovladani-l); line-height: var(--lh-ovladani-l); font-weight: 500; color: var(--ink); }

  /* Ovládání ve vtlačené drážce pod titulkem (jako kresba). */
  .film__ovladani {
    margin: var(--s-3) 0 0;
    padding: var(--s-2) var(--s-3) var(--s-2);
    border-radius: var(--r-ovladani);
    background: var(--papir);
    box-shadow: var(--vtla-mele);
  }
  .film__prubeh { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-1) var(--s-3); }
  .film__ukazatel { margin: 0; font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; color: var(--ink); font-variant-numeric: lining-nums tabular-nums; }
  .film__tecky { display: flex; gap: 6px; margin: 0; padding: 0; list-style: none; }
  .film__tecky li { width: 9px; height: 9px; border-radius: var(--r-plne); box-shadow: inset 0 0 0 1.5px var(--tuzka); }
  .film__tecky .film__tecka--videna { background: var(--ink-3); box-shadow: none; }
  .film__tecky .film__tecka--ted { background: var(--ink); box-shadow: none; }
  .film__tecky .film__tecka--zamcena { box-shadow: none; border: 1.5px dashed var(--tuzka); }
  .film__akce { margin-top: var(--s-2); gap: var(--s-2); }
  .film__tiche { display: flex; flex-wrap: wrap; column-gap: var(--s-4); }
  .film__listovani { display: flex; gap: var(--s-2); }

  /* Zastavení s volbou: otázka, proužky možností, po volbě odpověď perem a lístek se zpětnou vazbou. */
  .film__zastaveni { margin-top: var(--s-5); outline: none; }
  .film__zastaveni:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
  .film__otazka { margin: 0 0 var(--s-3); }
  .film__moznosti { display: grid; gap: 12px; }
  .film__moznost {
    display: flex;
    align-items: center;
    gap: var(--s-3);
    min-height: 52px;
    padding: 10px 16px;
    border-radius: var(--r-ovladani);
    font-family: var(--font-serif);
    font-size: var(--fs-ovladani-l);
    line-height: 1.4;
    color: var(--ink);
  }
  .film__moznost:has(input:focus-visible) { outline: 2px solid var(--ink); outline-offset: 3px; }
  .film__znacka { flex: none; width: 18px; height: 18px; border-radius: var(--r-plne); box-shadow: inset 0 0 0 1.5px var(--tuzka); }
  /* Zvolené: tečka perem a tučný řez, ne jen vtlačený stín. */
  .film__moznost--vybrana { font-weight: 600; }
  .film__moznost--vybrana .film__znacka { box-shadow: inset 0 0 0 1.5px var(--pero); background: radial-gradient(circle, var(--pero) 0 4px, transparent 4.5px); }
  .film__tvoje { margin: 0; }
  .film__tvoje .t-popisek { color: var(--ink-2); }
  .film__vazba { font-size: calc(var(--meritko) * 18px); line-height: 1.5; outline: none; }
  .film__vazba:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
  .film__vazba p { margin: 0 0 var(--s-3); }
  .film__jinak, .film__slovy { margin-top: var(--s-4); }
  .film summary {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-family: var(--font-sans);
    font-size: var(--fs-ovladani);
    font-weight: 600;
    text-decoration: underline;
    text-decoration-color: var(--tuzka);
    text-underline-offset: 0.2em;
    cursor: pointer;
  }
  .film summary:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  .film__jinak ul { margin: var(--s-3) 0 0; padding: 0; list-style: none; display: grid; gap: var(--s-4); }
  .film__jinak li { padding-left: var(--s-4); border-left: 2px solid var(--linka); }
  .film__jinak li > :last-child { margin-bottom: 0; }

  .film__veta { margin-top: var(--s-5); padding-top: var(--s-4); border-top: 1px dashed var(--tuzka); }
  .film__vyzva { margin: 0 0 var(--s-3); }

  .film__slovy ol { margin: var(--s-3) 0 0; padding-left: var(--s-5); display: grid; gap: var(--s-3); }
  .film__slovy li > * { margin: 0 0 var(--s-1); }
  .film__slovy-obraz { font-style: italic; color: var(--ink-2); }
  .film__slovy-zastaveni { font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; color: var(--ink); }
</style>
