<script lang="ts">
  // Úryvek s otázkou (celek 11, K1; podklady docs/podklady/celek-11.md › d › Co musí blok umět): úryvek z pramene
  // složený z vět v toku odstavce, nad ním kdo, kdy a komu píše. Student klepne na větu, která podle něj odpovídá
  // na otázku, a potvrdí ji. Pak nepovinně „Proč zrovna tahle?“ z nabídky důvodů (žádné pole na psaní) a zpětná vazba
  // k jeho větě na lístku. Další věty může zkoušet dál, každá má vlastní zpětnou vazbu s důvodem; nic se neboduje.
  // „Ukázat odpovídající věty“ zvýrazní odpovídající věty, u vět ukáže místo v díle a přidá Co z toho plyne.
  // Do deníku jde jen první potvrzená věta (Návrat, „dřív a teď“). Latina (`original`) je jen v datech pro učitele.
  // Věty jsou prvky s rolí button (span v toku odstavce, ne <button>: tlačítko se nezalomí přes řádek); Tab jde
  // po větách, Enter nebo mezerník větu označí. Logika: src/lib/uryvek.ts.
  // Použití v MDX (obsah v src/content/bloky/augustin-uryvek-oprava.yaml, druh: uryvek):
  // <Uryvek id="augustin-uryvek-oprava" />
  import { onMount, tick } from 'svelte';
  import { VYCHOZI_NADTITULKY } from '../../lib/nadtitulky';
  import { ulozZapis, smazZapis, stavBloku, ulozStavBloku, smazStavBloku } from '../../lib/denik';
  import { odstavce, radek } from '../../lib/bloky';
  import {
    PRAZDNY_STAV, fazeUryvku, platnyStavUryvku, potvrd, zkus, zapisUryvku, zacatekVety, ukazatMisto, odstavceUryvku,
    type StavUryvku,
  } from '../../lib/uryvek';
  import type { TBlokUryvek } from '../../lib/bloky-schema';
  import RamAktivity from './RamAktivity.svelte';
  import BlokDal from './BlokDal.svelte';
  import type { Dal } from './bloky-typy';

  interface Props {
    id: string;
    blok: Omit<TBlokUryvek, 'zdroje' | 'kOvereni' | 'dal'>;
    odkaz: string;
    dal?: Dal;
  }
  let { id, blok, odkaz, dal }: Props = $props();

  let stav = $state<StavUryvku>({ ...PRAZDNY_STAV });
  let cerstve = $state(false);
  let oblast = $state<HTMLElement>();
  let duvodyPrvek = $state<HTMLElement>();
  const maDuvody = $derived(!!blok.duvody?.length);
  const faze = $derived(fazeUryvku(stav, maDuvody));
  const odstavceVet = $derived(odstavceUryvku(blok.vety));
  const ukazana = $derived(faze === 'zkouseni' || faze === 'odkryto' ? stav.posledni : null);
  const prvni = $derived(stav.potvrzeno ? stav.vyber : null);

  onMount(() => {
    const s = platnyStavUryvku(stavBloku(id), blok.vety.length, blok.duvody?.length ?? 0);
    if (s) stav = s;
  });

  function uloz() {
    ulozStavBloku(id, $state.snapshot(stav), { odkaz, otazka: blok.otazka, druh: 'uryvek', hotovo: stav.potvrzeno });
  }

  async function oznac(i: number) {
    if (faze === 'duvod') return;
    if (faze === 'cteni') {
      stav = zkus(stav, i);
      uloz();
      return;
    }
    stav = zkus(stav, i);
    cerstve = true;
    uloz();
  }

  function klavesa(e: KeyboardEvent, i: number) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      oznac(i);
    }
  }

  async function potvrdit() {
    if (stav.vyber === null) return;
    stav = potvrd(stav);
    cerstve = true;
    uloz();
    ulozZapis({ id, otazka: blok.otazka, odpoved: zapisUryvku(blok.vety[stav.vyber!]), odkaz, druh: 'uryvek' });
    await tick();
    if (maDuvody) duvodyPrvek?.querySelector<HTMLElement>('input')?.focus();
    else oblast?.focus();
  }

  async function poDuvodu() {
    stav = { ...stav, duvodHotovo: true };
    cerstve = true;
    uloz();
    await tick();
    oblast?.focus();
  }

  async function odkryt() {
    stav = { ...stav, odkryto: true };
    cerstve = true;
    uloz();
    await tick();
    oblast?.focus();
  }

  async function znovu() {
    stav = { ...PRAZDNY_STAV };
    cerstve = false;
    smazStavBloku(id);
    smazZapis(id);
    await tick();
    document.getElementById(id)?.querySelector<HTMLElement>('.veta')?.focus();
  }

  const stisknuta = (i: number) => (stav.potvrzeno ? stav.oznacene.includes(i) : stav.vyber === i);
</script>

{#snippet vazbaUryvku()}
  {#if ukazana !== null}
    {@const v = blok.vety[ukazana]}
    <p class="blok__zpetna-titulek">{@html radek(zacatekVety(v.text))}</p>
    {#if ukazana === prvni && stav.duvod !== null && blok.duvody}
      <p class="tvuj-duvod"><span class="t-popisek">Tvůj důvod:</span> <span class="blok__ruka">{blok.duvody[stav.duvod]}</span></p>
    {/if}
    {#each odstavce(v.zpetna) as o, i (i)}<p>{@html o}</p>{/each}
    {#if faze === 'odkryto'}
      <p class="blok__zpetna-titulek plyne">Co z toho plyne</p>
      {#each odstavce(blok.coPlyne) as o, i (i)}<p>{@html o}</p>{/each}
    {/if}
  {/if}
{/snippet}

{#snippet kazdaVeta()}
  {#if faze === 'odkryto'}
    <details class="ostatni" data-cast="zpetna">
      <summary>Co říká každá věta?</summary>
      <ul>
        {#each blok.vety as v, i (i)}
          <li class={[v.odpovida && 'ostatni--odpovida']}>
            <p class="blok__zpetna-titulek">{@html radek(zacatekVety(v.text))} <span class="t-popisek misto-v-seznamu">{v.misto}</span></p>
            {#each odstavce(v.zpetna) as o, j (j)}<p>{@html o}</p>{/each}
          </li>
        {/each}
      </ul>
    </details>
  {/if}
{/snippet}

{#snippet akce()}
  {#if faze === 'cteni'}
    <button class="blok__tl blok__tl--hlavni" type="button" onclick={potvrdit} disabled={stav.vyber === null}>Tohle je moje věta</button>
  {:else if faze === 'duvod'}
    <button class="blok__tl blok__tl--hlavni" type="button" onclick={poDuvodu}>Pokračovat</button>
  {:else if faze === 'zkouseni'}
    <button class="blok__tl blok__tl--hlavni" type="button" onclick={odkryt}>Ukázat odpovídající věty</button>
  {:else}
    <BlokDal {dal} />
  {/if}
{/snippet}

<RamAktivity
  {id}
  obdobi={blok.obdobi}
  trida={['uryvek', faze === 'odkryto' && 'uryvek--odkryto'].filter(Boolean).join(' ')}
  nadtitulek={blok.nadtitulek ?? VYCHOZI_NADTITULKY.Uryvek}
  labelledby={`${id}-otazka`}
  vazba={ukazana !== null ? vazbaUryvku : undefined}
  {cerstve}
  bind:vazbaPrvek={oblast}
  poVazbe={kazdaVeta}
  ulozeno={stav.potvrzeno ? 'Tvoje první věta je uložená v deníku.' : undefined}
  znovu={stav.potvrzeno ? znovu : undefined}
  hlavni={faze !== 'odkryto' || dal ? akce : undefined}
>
  {#if blok.scena}
    {#each odstavce(blok.scena) as o, i (i)}<p class="blok__scena" data-cast="scena">{@html o}</p>{/each}
  {/if}
  <h3 class="t-h3 blok__otazka" id={`${id}-otazka`} data-cast="otazka">{@html radek(blok.otazka)}</h3>

  <div class="uryvek-list" data-cast="moznosti">
    <p class="uryvek-list__uvod">{@html radek(blok.uvod)}</p>
    <figure class="uryvek-list__figura">
      <blockquote class="uryvek-list__text" aria-label="Úryvek">
        {#each odstavceVet as odst, k (k)}
          <p>
            {#each odst as i (i)}
              {@const v = blok.vety[i]}
              <span
                class={[
                  'veta',
                  stisknuta(i) && 'veta--zkousena',
                  (stav.potvrzeno ? prvni === i : stav.vyber === i) && 'veta--vybrana',
                  ukazana === i && 'veta--ted',
                  faze === 'odkryto' && v.odpovida && 'veta--odpovida',
                ]}
                role="button"
                tabindex={faze === 'duvod' ? -1 : 0}
                aria-pressed={stisknuta(i)}
                aria-disabled={faze === 'duvod' ? 'true' : undefined}
                data-veta={i}
                onclick={() => oznac(i)}
                onkeydown={(e) => klavesa(e, i)}
              >{@html radek(v.text)}{#if faze === 'odkryto' && v.odpovida}<span class="vizualne-skryte"> (odpovídá na otázku)</span>{/if}</span>{#if faze === 'odkryto' && ukazatMisto(blok.vety, i)}<span class="misto">&nbsp;({v.misto})</span>{/if}{#if v.vypustka}{' '}<span class="vypustka"><span aria-hidden="true">…</span><span class="vizualne-skryte">vynechané místo</span></span>{/if}{' '}
            {/each}
          </p>
        {/each}
      </blockquote>
      <figcaption class="uryvek-list__dilo">{@html radek(blok.dilo)}</figcaption>
    </figure>
  </div>

  {#if faze === 'cteni'}
    <p class="uryvek__pokyn t-popisek" data-cast="pokyn">Klepni na větu, která podle tebe odpovídá.</p>
  {:else if faze === 'zkouseni'}
    <p class="uryvek__pokyn t-popisek" data-cast="pokyn">Klepni i na další věty: ke každé je zpětná vazba.</p>
  {/if}

  {#if faze === 'duvod' && blok.duvody}
    <fieldset class="duvody" data-cast="duvod" bind:this={duvodyPrvek}>
      <legend class="blok__popis">Proč zrovna tahle? <span class="nepovinne">Nepovinné</span></legend>
      {#each blok.duvody as d, i (i)}
        <label class={['vystouple', 'duvod', stav.duvod === i && 'vystouple--zvoleno duvod--zvoleny']}>
          <input
            class="vizualne-skryte"
            type="radio"
            name={`${id}-duvod`}
            value={i}
            checked={stav.duvod === i}
            onchange={() => { stav = { ...stav, duvod: i }; uloz(); }}
          />
          <span class="duvod__znak" aria-hidden="true">{stav.duvod === i ? '✓' : ''}</span>
          <span>{@html radek(d)}</span>
        </label>
      {/each}
    </fieldset>
  {/if}
</RamAktivity>

<style>
  /* Úryvek leží na čistém listu (co leží, se čte), jen bez pásky: páska patří lístku zpětné vazby. */
  .uryvek-list {
    margin: 0 0 var(--s-4);
    padding: var(--s-5) var(--s-5) var(--s-4);
    background: var(--list);
    box-shadow: var(--lezi);
  }
  .uryvek-list__uvod {
    margin: 0 0 var(--s-3);
    font-family: var(--font-sans);
    font-size: var(--fs-popisek);
    line-height: var(--lh-popisek);
    color: var(--ink-2);
  }
  .uryvek-list__figura { margin: 0; }
  .uryvek-list__text { margin: 0; padding: 0; border: 0; }
  .uryvek-list__text p {
    margin: 0 0 var(--s-3);
    font-family: var(--font-serif);
    font-size: var(--fs-text);
    line-height: 1.75;
    color: var(--ink);
  }
  .uryvek-list__dilo {
    margin-top: var(--s-3);
    font-family: var(--font-sans);
    font-size: var(--fs-popisek);
    color: var(--ink-3);
  }
  /* Věta v toku odstavce: zalamuje se jako text. Najetí ukáže linku tužkou, zkoušená věta je podtržená perem,
     tvoje první věta silněji. Věta, jejíž zpětnou vazbu čteš, leží na barvě lístku. */
  .veta {
    cursor: pointer;
    border-radius: 2px;
    text-decoration-line: underline;
    text-decoration-color: transparent;
    text-decoration-thickness: 1.5px;
    text-underline-offset: 0.24em;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
    transition: text-decoration-color var(--d-stisk) var(--k-stisk), background-color var(--d-stisk) var(--k-stisk);
  }
  .veta:hover { text-decoration-color: var(--tuzka); }
  .veta:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
  .veta[aria-disabled='true'] { cursor: default; }
  .veta--zkousena { text-decoration-color: var(--pero); text-decoration-style: dotted; text-decoration-thickness: 2px; }
  .veta--zkousena:hover { text-decoration-color: var(--pero); }
  .veta--vybrana { text-decoration-color: var(--pero); text-decoration-style: solid; text-decoration-thickness: 2.5px; }
  .veta--ted { background-color: var(--listek); }
  /* Po odkrytí: odpovídající věty zvýrazněné barvou období (nejen barvou: čtečka slyší „odpovídá na otázku“). */
  .veta--odpovida { background-color: color-mix(in srgb, var(--p) 20%, transparent); }
  .misto {
    font-family: var(--font-sans);
    font-size: var(--fs-popisek);
    color: var(--ink-3);
    white-space: nowrap;
  }
  .vypustka { color: var(--ink-3); }
  .uryvek__pokyn { margin: 0 0 var(--s-4); color: var(--ink-2); }

  .duvody { margin: 0 0 var(--s-4); padding: 0; border: 0; display: grid; gap: 10px; }
  .duvody legend { padding: 0; }
  .nepovinne { margin-left: var(--s-2); font-weight: 400; color: var(--ink-3); }
  .duvod {
    display: flex;
    align-items: center;
    gap: var(--s-2);
    min-height: var(--dotyk);
    padding: 8px 14px;
    border-radius: var(--r-ovladani);
    font-family: var(--font-serif);
    font-size: var(--fs-ovladani-l);
    line-height: 1.35;
    color: var(--ink);
    cursor: pointer;
  }
  .duvod:has(input:focus-visible) { outline: 2px solid var(--ink); outline-offset: 3px; }
  .duvod__znak { flex: none; width: 1.1em; font-family: var(--font-ruka); color: var(--pero); }
  .tvuj-duvod { margin: 0 0 var(--s-2); }
  .tvuj-duvod .t-popisek { color: var(--ink-2); }
  .plyne { margin-top: var(--s-4); }

  .ostatni { margin-top: var(--s-4); }
  .ostatni summary {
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
  .ostatni ul { margin: var(--s-3) 0 0; padding: 0; list-style: none; display: grid; gap: var(--s-4); }
  .ostatni li { padding-left: var(--s-4); border-left: 2px solid var(--linka); }
  .ostatni li.ostatni--odpovida { border-left-color: var(--p); border-left-width: 4px; }
  .ostatni li > :last-child { margin-bottom: 0; }
  .misto-v-seznamu { margin-left: var(--s-2); font-weight: 400; color: var(--ink-3); }

  @media (max-width: 699px) {
    .uryvek-list { padding: var(--s-4) var(--s-4) var(--s-3); }
  }
</style>
