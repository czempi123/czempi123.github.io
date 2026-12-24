<script lang="ts">
  // Příběh v obrazech (antika-dluh, K2): student listuje obrazy (tlačítky, čísly, šipkami nebo tažením do strany) a před
  // jedním z nich odpoví, co by na místě hrdiny udělal. Dokud neodpoví, dál se nedá: co udělal hrdina, se neprozradí.
  // Po posledním obraze lístek s jeho odpovědí a otázkou dál. Do deníku jde odpověď; `ukladat: false` nic neukládá.
  // Nic se nelistuje samo. Obsah v YAML, pořadí listů a stav v src/lib/obrazy.ts, kresby v ScenaObrazu.svelte.
  // Použití v MDX (obsah v src/content/bloky/zenon-ztroskotani.yaml): <PribehVObrazech id="zenon-ztroskotani" />
  import { onMount, tick } from 'svelte';
  import { fly } from 'svelte/transition';
  import { VYCHOZI_NADTITULKY } from '../../lib/nadtitulky';
  import { ulozZapis, smazZapis, stavBloku, ulozStavBloku, smazStavBloku } from '../../lib/denik';
  import { odstavce, radek } from '../../lib/bloky';
  import { delkaTokenu, omezenyPohyb } from '../../lib/pohyb';
  import { krokTahu, mista, nejdal, platnyStavObrazu, popisListu, posunList } from '../../lib/obrazy';
  import type { TBlokObrazy } from '../../lib/bloky-schema';
  import RamAktivity from './RamAktivity.svelte';
  import ScenaObrazu from './ScenaObrazu.svelte';
  import BlokDal from './BlokDal.svelte';
  import type { Dal } from './bloky-typy';

  interface Props {
    id: string;
    blok: Omit<TBlokObrazy, 'zdroje' | 'kOvereni' | 'dal'>;
    odkaz: string;
    dal?: Dal;
  }
  let { id, blok, odkaz, dal }: Props = $props();

  const uklada = $derived(blok.ukladat !== false);
  const listy = $derived(mista(blok));
  let kde = $state(0);
  let volba = $state<number | null>(null);
  /** student už viděl poslední obraz */
  let dosel = $state(false);
  let cerstve = $state(false);
  /** odkud nový list přijede: 1 zprava, −1 zleva */
  let smer = $state(1);
  let tah = $state(0);
  let list = $state<HTMLElement>();

  const misto = $derived(listy[kde]);
  const obraz = $derived(misto.druh === 'obraz' ? blok.obrazy[misto.i] : null);
  const posledni = $derived(listy.length - 1);

  onMount(() => {
    if (!uklada) return;
    const s = platnyStavObrazu(stavBloku(id), blok);
    if (s) ({ kde, volba, dosel } = s);
  });

  function ulozStav() {
    if (uklada) ulozStavBloku(id, { kde, volba, dosel }, { odkaz, otazka: blok.otazka, druh: 'obrazy', hotovo: dosel });
  }
  function jdi(kam: number) {
    const cil = Math.min(nejdal(blok, volba), Math.max(0, kam));
    if (cil === kde) return;
    smer = cil > kde ? 1 : -1;
    kde = cil;
    if (kde === posledni && !dosel) {
      dosel = true;
      cerstve = true;
    }
    ulozStav();
  }
  const listuj = (o: number) => jdi(posunList(blok, kde, o, volba));

  function zvol(i: number) {
    volba = i;
    ulozStav();
    if (uklada) ulozZapis({ id, otazka: blok.otazka, odpoved: `${blok.moznosti[i].text}.`, odkaz, druh: 'obrazy' });
  }
  async function znovu() {
    kde = 0;
    volba = null;
    dosel = false;
    cerstve = false;
    smer = -1;
    if (uklada) {
      smazStavBloku(id);
      smazZapis(id);
    }
    await tick();
    list?.focus();
  }

  function klavesa(e: KeyboardEvent) {
    // Šipky v otázce patří volbě mezi odpověďmi.
    if (e.target instanceof HTMLInputElement) return;
    const o = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!o) return;
    e.preventDefault();
    listuj(o);
  }

  // Tažení do strany: list jde za prstem, po delším tahu se otočí. Klepnutí na odkaz a odpověď zůstává klepnutím.
  let start: number | null = null;
  function chyt(e: PointerEvent) {
    if (e.button !== 0) return;
    start = e.clientX;
  }
  function tahni(e: PointerEvent & { currentTarget: HTMLElement }) {
    if (start === null) return;
    const dx = e.clientX - start;
    if (tah === 0 && Math.abs(dx) < 8) return;
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
    // Na kraji, za který se nedá, list klade odpor.
    const volno = posunList(blok, kde, dx < 0 ? 1 : -1, volba) !== kde;
    tah = dx * (volno ? 0.6 : 0.15);
  }
  function pust(e: PointerEvent) {
    if (start === null) return;
    const o = tah !== 0 && e.type === 'pointerup' ? krokTahu(e.clientX - start) : 0;
    start = null;
    tah = 0;
    if (o) listuj(o);
  }
  const prijezd = (uzel: Element) => fly(uzel, { x: smer * 60, duration: omezenyPohyb() ? 0 : delkaTokenu('--d-list', 400) });
</script>

{#snippet zaver()}
  {#if volba !== null}
    <p class="blok__zpetna-titulek">Na jeho místě: <span class="blok__ruka">{@html radek(blok.moznosti[volba].text)}</span></p>
  {/if}
  {#each odstavce(blok.zaver) as o, i (i)}<p>{@html o}</p>{/each}
{/snippet}

{#snippet akce()}<BlokDal {dal} />{/snippet}

<RamAktivity
  {id}
  obdobi={blok.obdobi}
  trida="obrazy"
  nadtitulek={blok.nadtitulek ?? VYCHOZI_NADTITULKY.PribehVObrazech}
  labelledby={`${id}-nazev`}
  vazba={dosel && kde === posledni ? zaver : undefined}
  vazbaPopisek="Po posledním obraze"
  {cerstve}
  ulozeno={dosel && kde === posledni ? (uklada ? 'Tvoje odpověď je uložená v deníku.' : 'Tvoje odpověď se nikam neukládá.') : undefined}
  znovu={dosel ? znovu : undefined}
  hlavni={dosel && dal ? akce : undefined}
>
  <h3 class="t-h3 blok__otazka" id={`${id}-nazev`} data-cast="otazka">{@html radek(blok.nazev)}</h3>

  <!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
  <div
    class="listy"
    data-cast="moznosti"
    role="group"
    aria-label={popisListu(blok, kde)}
    aria-describedby="{id}-navod"
    tabindex="0"
    bind:this={list}
    onkeydown={klavesa}
    onpointerdown={chyt}
    onpointermove={tahni}
    onpointerup={pust}
    onpointercancel={pust}
  >
    {#key kde}
      <div class="list" class:list--tah={tah !== 0} style:transform={tah ? `translateX(${tah.toFixed(0)}px)` : undefined} in:prijezd|local>
        {#if obraz && misto.druh === 'obraz'}
          <div class="list__obraz"><ScenaObrazu scena={obraz.scena} popis={obraz.popis} /></div>
          <div class="list__text" aria-live="polite">
            <h4 class="list__titulek">{@html radek(obraz.titulek)}</h4>
            {#each odstavce(obraz.text) as o, i (i)}<p>{@html o}</p>{/each}
            {#if obraz.odkaz}<p><a href={obraz.odkaz.href} draggable="false">{obraz.odkaz.text}</a></p>{/if}
          </div>
        {:else}
          <div class="list__otazka">
            <p class="list__dotaz" id={`${id}-otazka`}>{@html radek(blok.otazka)}</p>
            <div class="odpovedi" role="radiogroup" aria-labelledby={`${id}-otazka`}>
              {#each blok.moznosti as m, i (i)}
                <label class={['odpoved', 'vystouple', volba === i && 'vystouple--zvoleno odpoved--zvolena']}>
                  <input class="vizualne-skryte" type="radio" name={`${id}-odpoved`} value={i} checked={volba === i} onchange={() => zvol(i)} />
                  <span class="odpoved__bod" aria-hidden="true"></span>
                  <span>{@html radek(m.text)}</span>
                </label>
              {/each}
            </div>
            <div aria-live="polite">
              {#if volba !== null}{#each odstavce(blok.moznosti[volba].vazba) as o, i (i)}<p class="list__vazba">{@html o}</p>{/each}{/if}
            </div>
          </div>
        {/if}
      </div>
    {/key}
  </div>
  <p class="vizualne-skryte" id="{id}-navod">Listuj šipkami doleva a doprava.</p>

  <div class="listovani" data-cast="akce">
    <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={() => listuj(-1)} disabled={kde === 0}>Zpět</button>
    <ol class="cisla">
      {#each listy as m, i (i)}
        <li>
          <button type="button" class="cislo" aria-current={kde === i ? 'step' : undefined} aria-label={popisListu(blok, i, volba)} disabled={i > nejdal(blok, volba)} onclick={() => jdi(i)}>
            <span class="cislo__znak">{m.druh === 'otazka' ? '?' : m.i + 1}</span>
          </button>
        </li>
      {/each}
    </ol>
    <button type="button" class={['blok__tl', kde === posledni ? 'blok__tl--vedlejsi' : 'blok__tl--hlavni']} onclick={() => listuj(1)} disabled={kde >= nejdal(blok, volba)}>Dál</button>
  </div>
</RamAktivity>

<style>
  .listy { overflow: hidden; touch-action: pan-y; user-select: none; cursor: grab; border-radius: var(--r-papir); background: var(--list); box-shadow: var(--lezi); }
  .listy:active { cursor: grabbing; }
  .listy:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  .list { transition: transform var(--d-listek) var(--k-papir); }
  .list--tah { transition: none; }
  .list__obraz { border-bottom: 1px solid var(--linka); }
  .list__text, .list__otazka { padding: var(--s-4) var(--s-5) var(--s-5); }
  .list__text { min-height: 13.5em; font-family: var(--font-serif); font-size: var(--fs-listek); line-height: 1.5; }
  .list__text p { max-width: 38rem; margin: 0 0 var(--s-2); }
  .list__titulek { margin: 0 0 var(--s-1); font-family: var(--font-sans); font-size: var(--fs-ovladani-l); font-weight: 600; color: var(--p); }
  .list__text a { display: inline-block; padding-block: var(--s-2); }
  .list__dotaz { max-width: 34rem; margin: var(--s-3) 0 var(--s-4); font-family: var(--font-serif); font-size: var(--fs-text); line-height: 1.45; }
  .list__vazba { max-width: 38rem; margin: var(--s-4) 0 0; font-family: var(--font-serif); font-size: var(--fs-listek); line-height: 1.5; }
  .odpovedi { display: grid; gap: var(--s-3); max-width: 34rem; }
  .odpoved { display: flex; align-items: center; gap: var(--s-3); min-height: 52px; padding: var(--s-2) var(--s-4); border-radius: var(--r-ovladani); font-family: var(--font-serif); font-size: var(--fs-ovladani-l); line-height: 1.3; color: var(--ink); cursor: pointer; }
  .odpoved:has(input:focus-visible) { outline: 2px solid var(--ink); outline-offset: 3px; }
  .odpoved--zvolena { font-weight: 600; }
  .odpoved__bod { flex: none; width: 18px; height: 18px; border-radius: var(--r-plne); box-shadow: inset 0 0 0 1.5px var(--tuzka); }
  .odpoved--zvolena .odpoved__bod { background: var(--pero); box-shadow: inset 0 0 0 3px var(--papir); outline: 1.5px solid var(--pero); }
  /* Vedle sebe se vejde obraz i text. */
  @container (min-width: 720px) {
    .list:has(.list__obraz) { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); align-items: center; }
    .list__obraz { border-bottom: 0; border-right: 1px solid var(--linka); }
    .list__text { min-height: 0; }
  }

  .listovani { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--s-2) var(--s-3); margin-top: var(--s-4); }
  .cisla { display: flex; margin: 0; padding: 0; list-style: none; }
  .cislo { display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; background: none; font-family: var(--font-sans); font-size: var(--fs-ovladani); font-weight: 500; color: var(--ink-2); cursor: pointer; }
  .cislo__znak { display: grid; place-items: center; width: 30px; height: 30px; border: 1.5px solid var(--tuzka); border-radius: var(--r-plne); }
  .cislo[aria-current] .cislo__znak { border-color: var(--ink); background: var(--ink); color: var(--na-inkoustu); font-weight: 700; }
  .cislo:disabled { cursor: default; color: var(--ink-3); }
  .cislo:disabled .cislo__znak { border-style: dashed; }
  .cislo:focus-visible { outline: 2px solid var(--ink); outline-offset: -2px; border-radius: var(--r-ovladani); }
  /* Na telefonu čísla nad tlačítky přes celou šířku. */
  @container (max-width: 519px) {
    .cisla { order: -1; flex-basis: 100%; justify-content: space-between; }
  }
</style>
