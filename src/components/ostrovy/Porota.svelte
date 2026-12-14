<script lang="ts">
  // Porota (celek 15, K1): student hlasuje dřív, než cokoli uslyší, pak vyslechne žalobu a obhajobu po jednom
  // svědectví a po každém hlasuje znovu (předchozí hlas je předvybraný, ponechat ho je jedno klepnutí). Hlasy kreslí
  // stopu tužkou se dvěma pruhy: změna hlasu je šikmý tah, ne chyba. Bez časovače. Na konci lístek: stopa slovy,
  // po kterých svědectvích se hlas pohnul, jak to doopravdy dopadlo a proč, nepovinně zastánci z dat (jen lidé
  // s větou z pramene, žádné počty). Do deníku první a poslední hlas; `ukladat: false` nic neukládá.
  // Použití v MDX (obsah v src/content/bloky/kostnice.yaml): <Porota id="kostnice" />
  import { onMount, tick } from 'svelte';
  import { VYCHOZI_NADTITULKY } from '../../lib/nadtitulky';
  import { ulozZapis, smazZapis, stavBloku, ulozStavBloku, smazStavBloku } from '../../lib/denik';
  import { odstavce, radek } from '../../lib/bloky';
  import { odkryti } from '../../lib/pohyb';
  import {
    STRANY_POROTY, bodyStopy, hotovaPorota, odkrytoSvedectvi, oznameniHlasu, platnyStavPoroty, stopaSlovy,
    titulekPoroty, vychoziVyber, zapisPoroty, zmenyPoroty, type Hlasy,
  } from '../../lib/porota';
  import type { TBlokPorota } from '../../lib/bloky-schema';
  import RamAktivity from './RamAktivity.svelte';
  import BlokFilozof from './BlokFilozof.svelte';
  import BlokDal from './BlokDal.svelte';
  import type { ClovekBloku, Dal } from './bloky-typy';

  interface Zastance { moznost: string; text: string; clovek: ClovekBloku }
  interface Props {
    id: string;
    blok: Omit<TBlokPorota, 'zdroje' | 'kOvereni' | 'dal' | 'zastanci'> & { zastanci?: unknown };
    zastanci?: Zastance[];
    odkaz: string;
    dal?: Dal;
  }
  let { id, blok, zastanci = [], odkaz, dal }: Props = $props();

  const pocet = $derived(blok.svedectvi.length);
  const uklada = $derived(blok.ukladat !== false);
  let hlasy = $state<Hlasy>([]);
  let vyber = $state<number | null>(null);
  let oznameni = $state('');
  /** student s blokem teď pracoval: nové svědectví a lístek se pohnou (po obnovení stránky leží rovnou) */
  let ziva = $state(false);
  let cerstve = $state(false);
  let oblast = $state<HTMLElement>();

  const odkryto = $derived(odkrytoSvedectvi(hlasy, pocet));
  const hotovo = $derived(hotovaPorota(hlasy, pocet));
  /** které hlasování právě běží: 0 před svědectvími, k po svědectví k */
  const kolo = $derived(hlasy.length);
  const body = $derived(bodyStopy(hlasy, pocet));
  const zmeny = $derived(hotovo ? zmenyPoroty(blok, hlasy) : []);
  const posledni = $derived(hlasy.length ? hlasy[hlasy.length - 1] : null);
  const jakoTy = $derived(posledni === null ? [] : zastanci.filter((z) => z.moznost === blok.moznosti[posledni].id));
  const jinak = $derived(posledni === null ? [] : zastanci.filter((z) => z.moznost !== blok.moznosti[posledni].id));
  const meta = (h: boolean) => ({ odkaz, otazka: blok.otazka, druh: 'porota' as const, hotovo: h });

  onMount(() => {
    if (!uklada) return;
    const s = platnyStavPoroty(stavBloku(id), blok.svedectvi.length);
    if (s) ({ hlasy, vyber } = s);
  });

  function ulozStav() {
    if (uklada) ulozStavBloku(id, { hlasy, vyber }, meta(hotovaPorota(hlasy, pocet)));
  }

  function zvoleno() {
    ziva = true;
    ulozStav();
  }

  async function hlasuj() {
    if (vyber === null || hotovo) return;
    ziva = true;
    hlasy = [...hlasy, vyber];
    oznameni = oznameniHlasu(blok, hlasy);
    const konec = hotovaPorota(hlasy, pocet);
    vyber = konec ? null : vychoziVyber(hlasy);
    ulozStav();
    if (konec) {
      cerstve = true;
      if (uklada) ulozZapis({ id, otazka: blok.otazka, odpoved: zapisPoroty(blok, hlasy), odkaz, druh: 'porota' });
    }
    await tick();
    if (konec) oblast?.focus();
    else document.getElementById(`${id}-svedectvi-${hlasy.length}`)?.focus();
  }

  async function znovu() {
    hlasy = [];
    vyber = null;
    oznameni = '';
    cerstve = false;
    if (uklada) {
      smazStavBloku(id);
      smazZapis(id);
    }
    await tick();
    document.getElementById(id)?.querySelector<HTMLElement>('input')?.focus();
  }

  const nazevKola = (k: number) => (k === 0 ? 'Jak bys hlasoval, než cokoli uslyšíš?' : `Jak hlasuješ po svědectví ${k}?`);
</script>

{#snippet vazbaPoroty()}
  <p class="blok__zpetna-titulek">{titulekPoroty(blok, hlasy)}</p>
  {#if zmeny.length}
    <p>Hlas se pohnul po {zmeny.length === 1 ? 'tomhle svědectví' : 'těchhle svědectvích'}:</p>
    <ul class="zmeny">
      {#each zmeny as z (z.k)}
        <li><span class="zmeny__kdo">{z.k} · {z.strana} · {@html radek(z.kdo)}:</span> „{@html radek(z.uryvek)}“ <span class="zmeny__na">Tvůj hlas: {z.na}</span></li>
      {/each}
    </ul>
  {:else}
    <p>Žádné svědectví tvůj hlas nepohnulo. Které z nich se ti odbývalo nejhůř?</p>
  {/if}
  <h4 class="blok__zpetna-titulek vysledek__nadpis">Jak to dopadlo</h4>
  {#each odstavce(blok.vysledek) as o, i (i)}<p>{@html o}</p>{/each}
  <h4 class="blok__zpetna-titulek vysledek__nadpis">Proč</h4>
  {#each odstavce(blok.proc) as o, i (i)}<p>{@html o}</p>{/each}
  {#each [{ lide: jakoTy, jako: true }, { lide: jinak, jako: false }] as skupina (skupina.jako)}
    {#each skupina.lide as z (z.clovek.jmeno)}
      <BlokFilozof filozof={z.clovek} nadpis={`${skupina.jako ? 'Jako ty by hlasoval' : 'Jinak by hlasoval'}${z.clovek.zena ? 'a' : ''} ${z.clovek.jmeno}`}>
        {#each odstavce(z.text) as o, i (i)}<p>{@html o}</p>{/each}
      </BlokFilozof>
    {/each}
  {/each}
{/snippet}

{#snippet akce()}
  {#if !hotovo}
    <button class="blok__tl blok__tl--hlavni" type="button" onclick={hlasuj} disabled={vyber === null}>
      {kolo === pocet ? 'Vynést rozhodnutí' : 'Hlasuju'}
    </button>
  {:else}
    <BlokDal {dal} />
  {/if}
{/snippet}

<RamAktivity
  {id}
  obdobi={blok.obdobi}
  trida={['porota', ziva && 'porota--ziva'].filter(Boolean).join(' ')}
  nadtitulek={blok.nadtitulek ?? VYCHOZI_NADTITULKY.Porota}
  labelledby={`${id}-otazka`}
  vazba={hotovo ? vazbaPoroty : undefined}
  vazbaPopisek="Rozhodnutí"
  {cerstve}
  bind:vazbaPrvek={oblast}
  ulozeno={hotovo ? (uklada ? 'Tvůj první a poslední hlas jsou uložené v deníku.' : 'Tvoje hlasy se nikam neukládají.') : undefined}
  znovu={hlasy.length ? znovu : undefined}
  hlavni={!hotovo || dal ? akce : undefined}
>
  {#if blok.scena}
    {#each odstavce(blok.scena) as o, i (i)}<p class="blok__scena" data-cast="scena">{@html o}</p>{/each}
  {/if}
  <h3 class="t-h3 blok__otazka" id={`${id}-otazka`} data-cast="otazka">{@html radek(blok.otazka)}</h3>

  {#if odkryto}
    <ol class="svedectvi" data-cast="moznosti" aria-label="Svědectví">
      {#each blok.svedectvi.slice(0, odkryto) as s, i (i)}
        <li
          class={['svedectvi__karta', `svedectvi__karta--${s.strana}`]}
          id={`${id}-svedectvi-${i + 1}`}
          tabindex="-1"
          aria-labelledby={`${id}-svedectvi-${i + 1}-hlava`}
          in:odkryti={{ duration: ziva ? 260 : 0 }}
        >
          <p class="svedectvi__hlava" id={`${id}-svedectvi-${i + 1}-hlava`}>
            <span class="svedectvi__strana">{STRANY_POROTY[s.strana]}</span>
            <span class="svedectvi__cislo">Svědectví {i + 1} z {pocet}</span>
          </p>
          <p class="svedectvi__kdo">{@html radek(s.kdo)}</p>
          <blockquote class="svedectvi__text">
            {#each odstavce(s.text) as o, j (j)}<p>{@html o}</p>{/each}
          </blockquote>
          <details class="svedectvi__pramen">
            <summary>Odkud to víme</summary>
            <p>{@html radek(s.pramen)}</p>
          </details>
        </li>
      {/each}
    </ol>
  {/if}

  {#if hlasy.length}
    <figure class="stopa" data-cast="moznosti" style:--sloupcu={pocet + 1}>
      <figcaption class="stopa__popisek">Tvoje stopa</figcaption>
      <div class="stopa__mrizka" aria-hidden="true">
        <span class="stopa__pruh stopa__pruh--a">{blok.moznosti[0].text}</span>
        <span class="stopa__pruh stopa__pruh--b">{blok.moznosti[1].text}</span>
        <div class="stopa__plocha">
          {#each Array(pocet + 1) as _, k (k)}
            <span class="stopa__sloupec" style:left={`${((k + 0.5) / (pocet + 1)) * 100}%`}></span>
          {/each}
          <svg class="stopa__tah" viewBox="0 0 100 100" preserveAspectRatio="none" focusable="false">
            <polyline points={body.map((b) => `${b.x},${b.y}`).join(' ')} vector-effect="non-scaling-stroke" />
          </svg>
          {#each body as b, k (k)}
            <span class={['stopa__bod', k > 0 && hlasy[k] !== hlasy[k - 1] && 'stopa__bod--zmena']} style:left={`${b.x}%`} style:top={`${b.y}%`}></span>
          {/each}
        </div>
        <div class="stopa__osa">
          {#each Array(pocet + 1) as _, k (k)}
            <span style:left={`${((k + 0.5) / (pocet + 1)) * 100}%`}>{k === 0 ? 'před' : k}</span>
          {/each}
        </div>
      </div>
      <p class="vizualne-skryte">{stopaSlovy(blok, hlasy)}</p>
    </figure>
  {/if}

  {#if !hotovo}
    <fieldset class="hlas" data-cast="moznosti">
      <legend class="blok__popis hlas__otazka">{nazevKola(kolo)}</legend>
      <div class="hlas__moznosti">
        {#each blok.moznosti as m, i (m.id)}
          <label class={['vystouple', 'hlas__moznost', vyber === i && 'vystouple--zvoleno hlas__moznost--zvolena']}>
            <input class="vizualne-skryte" type="radio" name={`${id}-hlas`} value={i} bind:group={vyber} onchange={zvoleno} />
            <span class="hlas__znacka" aria-hidden="true">{vyber === i ? '✓' : ''}</span>
            <span>{@html radek(m.text)}</span>
          </label>
        {/each}
      </div>
      {#if kolo === 0}<p class="hlas__napoveda">Po každém svědectví můžeš hlas změnit.</p>{/if}
    </fieldset>
  {/if}
  <p class="vizualne-skryte" aria-live="polite">{oznameni}</p>
</RamAktivity>

<style>
  /* Svědectví jako výpovědi u soudu: žaloba odsazená zleva, obhajoba zprava (v úzkém rámu pod sebou bez odsazení).
     Obě strany mají stejný papír i inkoust, aby vzhled žádnou nezvýhodnil; stranu říká štítek. */
  .svedectvi { list-style: none; margin: 0 0 var(--s-5); padding: 0; display: grid; gap: var(--s-4); }
  .svedectvi__karta {
    position: relative;
    padding: var(--s-4) var(--s-5) var(--s-2);
    background: var(--list);
    box-shadow: var(--lezi);
    border-radius: var(--r-papir);
    border-top: 3px solid var(--tuzka);
  }
  .svedectvi__karta:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  /* Řádek výpovědi do čtenářské šířky; v širokém rámu žaloba vlevo, obhajoba vpravo jako dvě strany sálu. */
  .svedectvi__karta { max-width: 44rem; }
  @container (min-width: 560px) {
    .svedectvi__karta--zaloba { margin-right: max(14%, calc(100% - 44rem)); }
    .svedectvi__karta--obhajoba { margin-left: max(14%, calc(100% - 44rem)); }
  }
  .svedectvi__hlava {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    column-gap: var(--s-3);
    margin: 0 0 var(--s-2);
    font-family: var(--font-sans);
    font-size: var(--fs-popisek);
    color: var(--ink-2);
  }
  .svedectvi__strana { font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ink); }
  .svedectvi__kdo { margin: 0 0 var(--s-1); font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; }
  .svedectvi__text { margin: 0; font-family: var(--font-serif); font-size: var(--fs-listek); line-height: 1.5; }
  .svedectvi__text :global(p) { margin: 0 0 var(--s-2); }
  .svedectvi__pramen summary {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    font-family: var(--font-sans);
    font-size: var(--fs-ovladani);
    color: var(--ink-2);
    text-decoration: underline;
    text-decoration-color: var(--tuzka);
    text-underline-offset: 0.2em;
    cursor: pointer;
  }
  .svedectvi__pramen p { margin: 0 0 var(--s-3); font-family: var(--font-sans); font-size: var(--fs-ovladani); color: var(--ink-2); }

  /* Stopa hlasů: dva pruhy (možnosti), sloupec na každé hlasování, body perem studenta spojené tahem. */
  .stopa { max-width: 44rem; margin: 0 0 var(--s-5); }
  .stopa__popisek { margin-bottom: var(--s-2); font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 500; color: var(--ink-2); }
  .stopa__mrizka {
    display: grid;
    grid-template-columns: minmax(0, max-content) 1fr;
    grid-template-rows: 32px 32px auto;
    column-gap: var(--s-3);
  }
  .stopa__pruh {
    grid-column: 1;
    align-self: center;
    max-width: 9em;
    font-family: var(--font-sans);
    font-size: var(--fs-ovladani);
    line-height: 1.2;
    color: var(--ink-2);
  }
  .stopa__pruh--a { grid-row: 1; }
  .stopa__pruh--b { grid-row: 2; }
  .stopa__plocha {
    position: relative;
    grid-column: 2;
    grid-row: 1 / 3;
    border-block: 1px solid var(--linka);
    background: linear-gradient(var(--linka), var(--linka)) center / 100% 1px no-repeat;
  }
  .stopa__sloupec { position: absolute; top: 0; bottom: 0; width: 0; border-left: 1px dotted var(--tuzka); }
  .stopa__tah { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
  .stopa__tah polyline { fill: none; stroke: var(--pero); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .stopa__bod {
    position: absolute;
    width: 12px;
    height: 12px;
    translate: -50% -50%;
    border-radius: 50%;
    background: var(--pero);
  }
  /* Změna hlasu: bod s prstýnkem, aby nestála jen na šikmém tahu. */
  .stopa__bod--zmena { box-shadow: 0 0 0 3px var(--list), 0 0 0 4.5px var(--pero); }
  .stopa__osa { position: relative; grid-column: 2; grid-row: 3; height: 22px; }
  .stopa__osa span {
    position: absolute;
    top: 4px;
    translate: -50% 0;
    font-family: var(--font-sans);
    font-size: var(--fs-popisek);
    color: var(--ink-2);
  }

  /* Hlasování: dvě vystouplé možnosti vedle sebe, zvolená vtlačená s ✓. */
  .hlas { margin: 0; padding: 0; border: 0; min-width: 0; }
  .hlas__otazka { padding: 0; }
  .hlas__moznosti { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; max-width: 36rem; }
  .hlas__moznost {
    display: flex;
    align-items: center;
    gap: var(--s-2);
    min-height: 56px;
    padding: 12px 14px;
    border-radius: var(--r-ovladani);
    font-family: var(--font-serif);
    font-size: var(--fs-ovladani-l);
    line-height: 1.3;
    color: var(--ink);
    cursor: pointer;
  }
  .hlas__moznost:has(input:focus-visible) { outline: 2px solid var(--ink); outline-offset: 3px; }
  .hlas__moznost--zvolena { font-weight: 600; }
  .hlas__znacka {
    flex: none;
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border: 1.5px solid var(--tuzka);
    border-radius: 50%;
    font-family: var(--font-sans);
    font-size: 14px;
    color: var(--pero);
  }
  .hlas__moznost--zvolena .hlas__znacka { border-color: var(--pero); }
  .hlas__napoveda { margin: var(--s-3) 0 0; font-family: var(--font-sans); font-size: var(--fs-ovladani); color: var(--ink-2); }

  .zmeny { margin: 0 0 var(--s-3); padding-left: var(--s-4); }
  .zmeny li { margin-bottom: var(--s-2); }
  .zmeny__kdo { font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 600; }
  .zmeny__na { display: block; font-family: var(--font-sans); font-size: var(--fs-ovladani); color: var(--ink-2); }
  .vysledek__nadpis { margin-top: var(--s-4); }
</style>
