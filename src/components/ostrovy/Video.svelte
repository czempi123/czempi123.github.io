<script lang="ts">
  // Blok Video (větev film-0, K3; docs/archiv/plany/film-0.md › Blok Video): jedno nebo dvě vlastní videa z YouTube.
  // Každá část má vlastní náhled (snímek z videa v public/video/, nic z YouTube) a hlavní tlačítko. Přehrávač
  // (youtube-nocookie.com, rel=0, playsinline=1, autoplay=1) se vloží až po klepnutí a dostane fokus; do té doby
  // stránka nepošle nic na YouTube ani Google. U dvou částí se po klepnutí na část 1 nebo po otevření Video slovy
  // otevře prostor na zamyšlení: otázka, tipy klepnutím (aria-pressed) a pole Nebo vlastními slovy. Tip nebo vlastní
  // slova uloží odhad do deníku a odemknou část 2 (fokus na její tlačítko). Pod částí 2 stojí Tvůj odhad; po otevření
  // části 2 k němu přibude citát části a zpětná vazba tipu (navazuje na rozuzlení). Odhad jde upravit, Začít znovu
  // smaže stav, zápis i přehrávače. Nic se nepřehraje samo, proto přehrávač Klidný režim ani omezený pohyb neskryjí.
  // Konec videa (Uzavření film-0, nález 1 revize R2): adresa s enablejsapi=1 a origin, po načtení iframu stránka
  // pošle přehrávači {"event":"listening"} (opakuje, dokud neodpoví) a bere zprávy jen z youtube-nocookie.com a jen
  // od vlastního iframe.contentWindow. Stav 0 po přehrávání přehrávač zavře (náhled a „Pustit znovu · …“), aby
  // YouTube nenabídl pokračování mezi Dalšími videi; fokus jde u části 1 na otázku, u části 2 na Tvůj odhad.
  // Když zprávy nepřijdou (blokované, změna u YouTube), přehrávač zůstane jako dřív. Bez skriptu YouTube na stránce.
  // Tisk: bez přehrávače a tlačítek, s náhledem a otevřeným přepisem toho, co je odemčené.
  // Deník: zápis <id> (druh video, nadpis „název: otázka“), stav bloku { tip, odhad, videl2 } (src/lib/video.ts).
  // Blok s jednou částí bez `mezi` (filmy osobností) nic neukládá: náhled, přehrávač, Video slovy, Kam dál.
  // Použití v MDX: <Video id="augustin-hrusky" />  (blok src/components/bloky/Video.astro)
  import { onMount, tick } from 'svelte';
  import { nezlomitelne } from '../../lib/sazba.js';
  import { odstavce, radek } from '../../lib/bloky';
  import { ulozZapis, smazZapis, stavBloku, ulozStavBloku, smazStavBloku } from '../../lib/denik';
  import {
    ALLOW_PREHRAVACE, adresaPrehravace, delkaVidea, platnyStavVidea, odemceno, odpovedOdhadu, nadpisZapisu, maOdhad,
    PRAZDNY_STAV, PUVOD_PREHRAVACE, zpravaPoslouchej, stavZeZpravy, jeZpravaPrehravace, poZprave,
    type StavVidea, type SledovaniVidea,
  } from '../../lib/video';
  import type { TBlokVideo } from '../../lib/bloky-schema';
  import BlokDal from './BlokDal.svelte';
  import type { Dal } from './bloky-typy';

  interface Nahled { src: string; autor: string; licence: string; url: string }
  interface Props {
    id: string;
    blok: Omit<TBlokVideo, 'zdroje' | 'kOvereni' | 'dal'>;
    /** náhledy podle částí: adresa souboru, autor, licence a odkaz na video (zdroje.yaml › obrazky) */
    nahledy: Nahled[];
    odkaz: string;
    dal?: Dal;
  }
  let { id, blok, nahledy, odkaz, dal }: Props = $props();

  /** Řádek pod každou částí: kam klepnutí vede, že slova nese obraz (jde pustit i potichu) a jak číst titulky na telefonu (R2). */
  const RADEK = 'Video běží na YouTube a hraje se zvukem, slova jsou v titulcích přímo v obraze. Na telefonu ho pusť na celou obrazovku, jinak jsou titulky malé.';

  const casti = $derived(blok.casti);
  const tipy = $derived(blok.mezi?.tipy ?? []);

  let stav = $state<StavVidea>({ ...PRAZDNY_STAV });
  /** přehrávač části je vložený (student klepnul) */
  let hraje = $state([false, false]);
  /** přepis části je otevřený */
  let slovy = $state([false, false]);
  /** student otevřel část 1 (přehrávač nebo přepis): otevře se prostor na zamyšlení */
  let otevreno1 = $state(false);
  /** rozepsaný odhad: tip a vlastní slova */
  let vyber = $state<number | null>(null);
  let slova = $state('');
  let upravuji = $state(false);
  /** zpětná vazba právě přibyla (lístek se rozloží); po obnovení stránky leží rovnou */
  let cerstve = $state(false);
  let hlaseni = $state('');

  let prehravace = $state<(HTMLIFrameElement | undefined)[]>([]);
  let spoustece = $state<(HTMLButtonElement | undefined)[]>([]);
  let formularPrvek = $state<HTMLElement>();
  let odhadPrvek = $state<HTMLElement>();
  let upravitTl = $state<HTMLButtonElement>();

  /** původ stránky pro parametr origin přehrávače (až v prohlížeči) */
  let puvod = $state('');
  /** část jednou dohrála a přehrávač se zavřel: tlačítko zní „Pustit znovu“ */
  let dohrano = $state([false, false]);
  /** sledování stavu přehrávačů (mimo vykreslení) a opakované „listening“, dokud přehrávač neodpoví */
  const sledovani: SledovaniVidea[] = [{ hralo: false }, { hralo: false }];
  const odpovedel = [false, false];
  const casovace: (ReturnType<typeof setInterval> | undefined)[] = [undefined, undefined];

  const o = $derived(odemceno(casti.length, stav, otevreno1));
  const lzeUlozit = $derived(vyber !== null || slova.trim() !== '');
  const hotovo = $derived(casti.length === 1 ? hraje[0] || slovy[0] : o.zpetna);
  const muzeZnovu = $derived(maOdhad(stav) || hraje[0] || hraje[1] || otevreno1);
  const udaj = (c: { autor: string; dilo: string; misto: string }) => nezlomitelne(`${c.autor}, ${c.dilo} ${c.misto}`);
  const popisekSpusteni = (i: number) =>
    `${dohrano[i] ? 'Pustit znovu' : i === 0 ? 'Pustit video' : 'Pustit pokračování'} · ${delkaVidea(casti[i].delka)}`;

  // ─── Zprávy přehrávače ──────────────────────────────────────────────────────
  function prestanPoslouchat(i: number) {
    if (casovace[i] !== undefined) clearInterval(casovace[i]);
    casovace[i] = undefined;
  }

  /** iframe se načetl: požádej přehrávač o zprávy; opakuj, dokud neodpoví (nejvýš asi 6 s) */
  function poslouchej(i: number) {
    prestanPoslouchat(i);
    odpovedel[i] = false;
    sledovani[i] = { hralo: false };
    let pokusy = 0;
    const posli = () => {
      const okno = prehravace[i]?.contentWindow;
      if (!okno || odpovedel[i] || ++pokusy > 12) return prestanPoslouchat(i);
      okno.postMessage(zpravaPoslouchej(i + 1), PUVOD_PREHRAVACE);
    };
    posli();
    casovace[i] = setInterval(posli, 500);
  }

  /** část dohrála: zavři přehrávač a dej fokus tam, kde student pokračuje */
  async function dohral(i: number) {
    prestanPoslouchat(i);
    hraje[i] = false;
    dohrano[i] = true;
    await tick();
    if (i === 0) (formularPrvek ?? spoustece[0])?.focus();
    else (odhadPrvek ?? formularPrvek ?? spoustece[1])?.focus();
  }

  function zprava(e: MessageEvent) {
    for (let i = 0; i < 2; i++) {
      if (!hraje[i] || !jeZpravaPrehravace(e.origin, e.source, prehravace[i]?.contentWindow)) continue;
      odpovedel[i] = true;
      const r = poZprave(sledovani[i], stavZeZpravy(e.data));
      sledovani[i] = r.sledovani;
      if (r.konec) dohral(i);
    }
  }

  // ─── Deník ──────────────────────────────────────────────────────────────────
  const meta = () => ({ odkaz, otazka: blok.nazev, druh: 'video' as const, hotovo: true });
  function ulozStav() {
    ulozStavBloku(id, $state.snapshot(stav), meta());
  }

  /** část 2 je otevřená (přehrávač nebo přepis): zpětná vazba a citát vedle odhadu zůstanou i po obnovení */
  function videlCast2() {
    if (stav.videl2 || !maOdhad(stav)) return;
    stav = { ...stav, videl2: true };
    cerstve = true;
    ulozStav();
  }

  // ─── Činy studenta ──────────────────────────────────────────────────────────
  async function pustit(i: number) {
    hraje[i] = true;
    if (i === 0) otevreno1 = true;
    else videlCast2();
    await tick();
    prehravace[i]?.focus();
  }

  /** přepis části se otevřel nebo zavřel (událost toggle může přijít dřív, než bind:open přepíše stav) */
  function prepis(i: number, otevreny: boolean) {
    if (!otevreny) return;
    if (i === 0) otevreno1 = true;
    else videlCast2();
  }

  const prepniTip = (i: number) => (vyber = vyber === i ? null : i);

  async function ulozOdhad() {
    if (!lzeUlozit || !blok.mezi) return;
    const prvni = !maOdhad(stav);
    stav = { tip: vyber, odhad: slova.trim(), videl2: stav.videl2 };
    slova = stav.odhad;
    ulozStav();
    const tip = vyber !== null ? tipy[vyber].text : undefined;
    ulozZapis({ id, otazka: nadpisZapisu(blok.nazev, blok.mezi.otazka), odpoved: odpovedOdhadu(tip, stav.odhad), odkaz, druh: 'video' });
    upravuji = false;
    if (stav.videl2) cerstve = true;
    await tick();
    if (prvni) {
      hlaseni = 'Odhad je uložený v deníku. Pokračování je odemčené.';
      spoustece[1]?.focus();
    } else upravitTl?.focus();
  }

  async function upravit() {
    vyber = stav.tip;
    slova = stav.odhad;
    upravuji = true;
    await tick();
    formularPrvek?.focus();
  }

  async function znovu() {
    prestanPoslouchat(0);
    prestanPoslouchat(1);
    hraje = [false, false];
    dohrano = [false, false];
    slovy = [false, false];
    otevreno1 = false;
    stav = { ...PRAZDNY_STAV };
    vyber = null;
    slova = '';
    upravuji = false;
    cerstve = false;
    hlaseni = '';
    smazStavBloku(id);
    smazZapis(id);
    await tick();
    spoustece[0]?.focus();
  }

  onMount(() => {
    puvod = location.origin;
    window.addEventListener('message', zprava);
    if (blok.mezi) {
      const s = platnyStavVidea(stavBloku(id), tipy.length);
      if (s) {
        stav = s;
        vyber = s.tip;
        slova = s.odhad;
      }
    }
    return () => {
      window.removeEventListener('message', zprava);
      prestanPoslouchat(0);
      prestanPoslouchat(1);
    };
  });
</script>

{#snippet cast(c: (typeof casti)[number], i: number)}
  <div class="video__cast" data-cast="cast-{i + 1}">
    <!-- Náhled leží pod přehrávačem i po klepnutí: v tisku přehrávač zmizí a zůstane obraz. Klepnutí do náhledu
         spustí video jako tlačítko pod ním; klávesnice a čtečka mají tlačítko (náhled není druhá zastávka tabulátoru). -->
    <div class="video__obal">
      <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
      <div class="video__ram" class:video__ram--nahled={!hraje[i]} onclick={() => !hraje[i] && pustit(i)}>
        <img class="video__nahled" src={nahledy[i].src} alt="" width="1280" height="720" loading="lazy" decoding="async" />
        {#if hraje[i]}
          <iframe
            class="video__prehravac"
            bind:this={prehravace[i]}
            src={adresaPrehravace(c.youtube, puvod)}
            title={c.titulek}
            onload={() => poslouchej(i)}
            allow={ALLOW_PREHRAVACE}
            allowfullscreen
            referrerpolicy="strict-origin-when-cross-origin"
          ></iframe>
        {:else}
          <span class="video__play" aria-hidden="true"></span>
        {/if}
      </div>
      {#if !hraje[i]}
        <div class="blok__akce video__spustit-radek">
          <button type="button" class="blok__tl blok__tl--hlavni video__spustit" bind:this={spoustece[i]} onclick={() => pustit(i)}>{popisekSpusteni(i)}</button>
        </div>
      {/if}
    </div>
    <p class="video__radek">{nezlomitelne(RADEK)}</p>
    <details class="video__slovy" data-cast="slovy-{i + 1}" bind:open={slovy[i]} ontoggle={(e) => prepis(i, e.currentTarget.open)}>
      <summary>{casti.length === 2 && i === 1 ? 'Pokračování slovy' : 'Video slovy'}</summary>
      <ol>
        {#each c.slovy as z, j (j)}
          <li>
            <p class="video__slovy-obraz">{nezlomitelne(z.obraz)}</p>
            {#if z.citat && c.citat}
              <blockquote class="video__citat">
                <p>„{nezlomitelne(c.citat.cesky)}“</p>
                <footer class="video__udaj">{udaj(c.citat)}</footer>
              </blockquote>
            {/if}
            {#if z.titulek}<p class="video__slovy-titulek">{nezlomitelne(z.titulek)}</p>{/if}
          </li>
        {/each}
      </ol>
      <!-- Licence náhledu stojí u obrázku (CLAUDE.md › Obsah a zdroje; tests/e2e/obrazky-licence.spec.ts) a odkaz vede na video. -->
      <p class="video__zdroj">{nezlomitelne(`${nahledy[i].autor}.`)} Licence <a href={nahledy[i].url} rel="noopener">{nahledy[i].licence}</a>.</p>
    </details>
  </div>
{/snippet}

{#snippet formular()}
  {#if blok.mezi}
    {@const m = blok.mezi}
    <div class="video__formular" role="group" aria-labelledby="{id}-otazka" tabindex="-1" bind:this={formularPrvek}>
      <p class="t-h3 video__otazka" id="{id}-otazka">{@html radek(m.otazka)}</p>
      <p class="video__vyzva">{@html radek(m.vyzva)}</p>
      {#if tipy.length}
        <div class="video__tipy">
          {#each tipy as t, i (i)}
            <button type="button" class="vystouple video__tip" aria-pressed={vyber === i} onclick={() => prepniTip(i)}>
              <span class="video__znacka" aria-hidden="true"></span>
              <span>{@html radek(t.text)}</span>
            </button>
          {/each}
        </div>
      {/if}
      <label class="blok__popis video__popis" for="{id}-pole">{nezlomitelne(m.popisek)}</label>
      <textarea class="blok__pole blok__pole--kratke" id="{id}-pole" rows="2" bind:value={slova} placeholder="Stačí pár slov…"></textarea>
      <div class="blok__akce">
        <button type="button" class="blok__tl blok__tl--hlavni" onclick={ulozOdhad} disabled={!lzeUlozit}>Uložit odhad</button>
      </div>
    </div>
  {/if}
{/snippet}

<section class="video obdobi-{blok.obdobi}" {id} aria-labelledby="{id}-nazev">
  <span class="paska paska--mala video__paska" aria-hidden="true"></span>
  <header class="video__hlava">
    {#if blok.nadtitulek}<p class="t-nadtitulek video__nadtitulek">{nezlomitelne(blok.nadtitulek)}</p>{/if}
    <h3 class="t-h3 video__nazev" id="{id}-nazev">{@html radek(blok.nazev)}</h3>
  </header>

  {@render cast(casti[0], 0)}

  {#if o.prostor}
    <div class="video__prostor" data-cast="prostor">{@render formular()}</div>
  {/if}

  {#if o.cast2 && casti[1]}
    {@const c2 = casti[1]}
    {@render cast(c2, 1)}
    <div class="video__odhad" data-cast="odhad">
      {#if upravuji}
        {@render formular()}
      {:else}
        <!-- Skupina Tvůj odhad dostane fokus, když část 2 dohraje (přehrávač se zavře). -->
        <div class="video__muj-odhad" role="group" aria-labelledby="{id}-tvuj" tabindex="-1" bind:this={odhadPrvek}>
          <p class="t-popisek video__odhad-titulek" id="{id}-tvuj">Tvůj odhad</p>
          {#if stav.tip !== null}<p class="blok__ruka video__muj">{@html radek(tipy[stav.tip].text)}</p>{/if}
          {#if stav.odhad}<p class="blok__ruka video__muj">{stav.odhad}</p>{/if}
        </div>
        <div class="video__ulozeno">
          <p class="blok__ulozeno">Odhad je uložený v deníku.</p>
          <button type="button" class="blok__tl blok__tl--tiche video__upravit" bind:this={upravitTl} onclick={upravit}>Upravit odhad</button>
        </div>
        {#if o.zpetna}
          {#if c2.citat}
            <blockquote class="video__citat video__citat--vedle" data-cast="citat">
              <p>„{nezlomitelne(c2.citat.cesky)}“</p>
              <footer class="video__udaj">{udaj(c2.citat)}</footer>
            </blockquote>
          {/if}
          {#if stav.tip !== null}
            {@const t = tipy[stav.tip]}
            <div class="listek-paska video__vazba" class:rozlozit={cerstve} data-cast="zpetna">
              {#each odstavce(t.zpetna) as p, j (j)}<p>{@html p}</p>{/each}
            </div>
            {#if tipy.length > 1}
              <details class="video__jinak">
                <summary>A co ostatní tipy?</summary>
                <ul>
                  {#each tipy as jiny, i (i)}
                    {#if i !== stav.tip}
                      <li>
                        <p class="blok__zpetna-titulek">{@html radek(jiny.text)}</p>
                        {#each odstavce(jiny.zpetna) as p, j (j)}<p>{@html p}</p>{/each}
                      </li>
                    {/if}
                  {/each}
                </ul>
              </details>
            {/if}
          {:else if tipy.length}
            <!-- Jen vlastní slova (nález 2 revize R2): zpětnou vazbu nedostanou, ale otázky tipů, se kterými je student porovná. -->
            <details class="video__jinak" data-cast="tipy-vsechny">
              <summary>Co na to říkají tipy?</summary>
              <ul>
                {#each tipy as t, i (i)}
                  <li>
                    <p class="blok__zpetna-titulek">{@html radek(t.text)}</p>
                    {#each odstavce(t.zpetna) as p, j (j)}<p>{@html p}</p>{/each}
                  </li>
                {/each}
              </ul>
            </details>
          {/if}
        {/if}
      {/if}
    </div>
  {/if}

  <p class="vizualne-skryte" aria-live="polite" data-cast="hlaseni">{hlaseni}</p>

  {#if hotovo}<BlokDal {dal} />{/if}

  {#if muzeZnovu}
    <div class="blok__akce video__znovu">
      <button type="button" class="blok__tl blok__tl--tiche" onclick={znovu}>Začít znovu</button>
    </div>
  {/if}
</section>

<style>
  /* List s páskou (jako kresba): náhled 16 : 9, řádek, přepis; mezi částmi prostor na zamyšlení. */
  .video {
    position: relative;
    max-width: 680px;
    margin: var(--s-7) auto var(--s-6);
    padding: 26px var(--s-3) var(--s-3);
    background: var(--list);
    box-shadow: var(--lezi);
    border-radius: var(--r-papir);
    scroll-margin-top: calc(var(--hlavicka) + var(--hodina) + var(--s-4));
  }
  @media (min-width: 700px) {
    .video { padding: 30px var(--s-4) var(--s-4); }
  }
  .video__paska { top: -11px; left: calc(50% - 45px); rotate: calc(-2deg * var(--natoceni)); }
  .video__hlava { margin: 0 0 var(--s-3); }
  .video__nadtitulek { margin: 0 0 var(--s-1); color: var(--p, var(--ink)); }
  .video__nazev { margin: 0; }

  .video__cast + .video__cast,
  .video__prostor + .video__cast { margin-top: var(--s-5); padding-top: var(--s-4); border-top: 1px dashed var(--tuzka); }

  /* Náhled a přehrávač v rámu 16 : 9; klepnutí do náhledu spouští video. */
  .video__ram {
    position: relative;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border-radius: 4px;
    background: var(--plocha);
    box-shadow: inset 0 0 0 1px var(--linka), var(--lezi-tlak);
  }
  .video__nahled { display: block; width: 100%; height: 100%; object-fit: cover; }
  .video__prehravac { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
  .video__prehravac:focus-visible { outline: 3px solid var(--ink); outline-offset: 2px; }
  .video__play {
    position: absolute;
    left: 50%;
    top: 50%;
    translate: -50% -50%;
    width: 64px;
    height: 64px;
    border-radius: var(--r-plne);
    background: var(--papir);
    box-shadow: 0 0 0 2px var(--linka), var(--lezi);
    pointer-events: none;
  }
  .video__play::before {
    content: '';
    position: absolute;
    left: 50%;
    top: 50%;
    translate: -38% -50%;
    width: 22px;
    height: 26px;
    background: var(--ink);
    clip-path: polygon(0 0, 100% 50%, 0 100%);
  }
  .video__spustit-radek { margin-top: var(--s-3); }
  .video__ram--nahled { cursor: pointer; }

  .video__radek { margin: var(--s-2) 0 0; font-family: var(--font-sans); font-size: var(--fs-popisek); line-height: 1.4; color: var(--ink-2); }

  /* Přepis: co je vidět, citát a titulky po řadě. */
  .video summary {
    display: inline-flex;
    align-items: center;
    min-height: var(--dotyk);
    font-family: var(--font-sans);
    font-size: var(--fs-ovladani);
    font-weight: 600;
    text-decoration: underline;
    text-decoration-color: var(--tuzka);
    text-underline-offset: 0.2em;
    cursor: pointer;
  }
  .video summary:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  .video__slovy { margin-top: var(--s-2); }
  .video__slovy ol { margin: var(--s-2) 0 0; padding-left: var(--s-5); display: grid; gap: var(--s-3); }
  .video__slovy li > * { margin: 0 0 var(--s-1); }
  .video__slovy-obraz { font-style: italic; color: var(--ink-2); }
  .video__slovy-titulek { font-family: var(--font-sans); font-weight: 500; color: var(--ink); }
  .video__zdroj { margin: var(--s-3) 0 0; font-family: var(--font-sans); font-size: var(--fs-popisek); color: var(--ink-2); }
  .video__zdroj a { text-decoration-color: var(--tuzka); text-underline-offset: 0.18em; }
  .video__citat { margin: 0 0 var(--s-2); padding: 0 0 0 var(--s-3); border-left: 2px solid var(--p, var(--linka)); }
  .video__citat p { margin: 0; font-family: var(--font-serif); font-style: italic; font-size: calc(var(--meritko) * 18px); line-height: 1.4; color: var(--ink); }
  .video__udaj { margin-top: 2px; font-family: var(--font-sans); font-size: var(--fs-popisek); color: var(--ink-2); }

  /* Prostor na zamyšlení: otázka, tipy klepnutím, pole; zvolený tip má tečku perem a tučný řez. */
  .video__prostor { margin-top: var(--s-5); padding-top: var(--s-4); border-top: 1px dashed var(--tuzka); }
  .video__formular { outline: none; }
  .video__formular:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
  .video__otazka { margin: 0 0 var(--s-2); }
  .video__vyzva { margin: 0 0 var(--s-3); color: var(--ink-2); }
  .video__tipy { display: grid; gap: 12px; margin-bottom: var(--s-4); }
  @media (min-width: 560px) {
    .video__tipy { grid-template-columns: 1fr 1fr; }
  }
  .video__tip {
    display: flex;
    align-items: center;
    gap: var(--s-3);
    min-height: 52px;
    padding: 10px 16px;
    border: 0;
    border-radius: var(--r-ovladani);
    font-family: var(--font-serif);
    font-size: var(--fs-ovladani-l);
    line-height: 1.35;
    text-align: left;
    color: var(--ink);
    cursor: pointer;
  }
  .video__tip:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  .video__znacka { flex: none; width: 18px; height: 18px; border-radius: var(--r-plne); box-shadow: inset 0 0 0 1.5px var(--tuzka); }
  .video__tip[aria-pressed='true'] { font-weight: 600; }
  .video__tip[aria-pressed='true'] .video__znacka { box-shadow: inset 0 0 0 1.5px var(--pero); background: radial-gradient(circle, var(--pero) 0 4px, transparent 4.5px); }

  /* Tvůj odhad pod částí 2: odpověď perem, citát části a lístek se zpětnou vazbou tipu. */
  .video__odhad { margin-top: var(--s-4); }
  .video__odhad-titulek { margin: 0 0 var(--s-1); color: var(--ink-2); }
  .video__muj-odhad { outline: none; }
  .video__muj-odhad:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
  .video__muj { margin: 0 0 var(--s-2); }
  .video__citat--vedle { margin: var(--s-4) 0 var(--s-3); }
  .video__vazba { font-size: calc(var(--meritko) * 18px); line-height: 1.5; }
  .video__vazba p { margin: 0 0 var(--s-3); }
  .video__jinak { margin-top: var(--s-3); }
  .video__jinak ul { margin: var(--s-3) 0 0; padding: 0; list-style: none; display: grid; gap: var(--s-4); }
  .video__jinak li { padding-left: var(--s-4); border-left: 2px solid var(--linka); }
  .video__jinak li > :last-child { margin-bottom: 0; }
  /* Uloženo a Upravit odhad v jednom řádku pod odpovědí; na telefonu se zalomí pod sebe. */
  .video__ulozeno { display: flex; flex-wrap: wrap; align-items: center; column-gap: var(--s-4); }
  .video__ulozeno .blok__ulozeno { margin: 0; }
  .video__znovu { margin-top: var(--s-4); }

  /* Tisk: žádný přehrávač ani tlačítka; náhled a přepis odemčených částí. */
  @media print {
    .video { box-shadow: none; }
    .video__prehravac, .video__play, .video__spustit-radek, .video__radek, .video__znovu, .video__upravit, .video__ulozeno, .video__paska { display: none !important; }
    .video__slovy::details-content { content-visibility: visible; }
    .video__slovy summary { text-decoration: none; }
  }
</style>
