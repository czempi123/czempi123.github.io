<script lang="ts">
  // Článek (celek 13, K1; podklady docs/podklady/celek-13-tomas-ockham.md › c › Summa theologiae I, q. 2): námitka
  // a odpověď v pořadí Summy. Nahoře list s otázkou článku, místem v díle, „Zdá se, že…“ a námitkami v původním
  // pořadí: hlavní je otevřená, ostatní na rozbalení. Student nejdřív vybere nebo napíše vlastní odpověď na hlavní
  // námitku („Tohle je moje odpověď“ ji zapíše do deníku a odkryje Naproti tomu a Odpovídám), pak „Ukázat odpověď
  // na námitku N“ odkryje odpovědi k námitkám (k ostatním zavřené) a lístek se zpětnou vazbou k jeho důvodu.
  // Pořadí částí drží src/lib/clanek.ts › castiClanku a blok ho nemění. Nic se nehodnotí; vydrží obnovení stránky.
  // Použití v MDX (obsah v src/content/bloky/cesta9-clanek.yaml, druh: clanek):
  // <Clanek id="cesta9-clanek" />  (volitelně dal={{ href, text }})
  import { onMount, tick } from 'svelte';
  import { VYCHOZI_NADTITULKY } from '../../lib/nadtitulky';
  import { ulozZapis, smazZapis, stavBloku, ulozStavBloku, smazStavBloku } from '../../lib/denik';
  import { odstavce, radek, pismeno } from '../../lib/bloky';
  import {
    PRAZDNY_STAV, VLASTNI, castiClanku, dalsiFaze, hlavniNamitka, konecClanku, kNamitce, lzePotvrdit,
    platnyStavClanku, zapisClanku, zpetnaClanku, type StavClanku,
  } from '../../lib/clanek';
  import type { TBlokClanek } from '../../lib/bloky-schema';
  import RamAktivity from './RamAktivity.svelte';
  import BlokDal from './BlokDal.svelte';
  import type { Dal } from './bloky-typy';

  interface Props {
    id: string;
    blok: Omit<TBlokClanek, 'zdroje' | 'kOvereni' | 'dal'>;
    odkaz: string;
    dal?: Dal;
  }
  let { id, blok, odkaz, dal }: Props = $props();

  let stav = $state<StavClanku>({ ...PRAZDNY_STAV });
  let cerstve = $state(false);
  let oblast = $state<HTMLElement>();
  let telo = $state<HTMLElement>();
  const hlavni = $derived(hlavniNamitka(blok));
  const konec = $derived(konecClanku(blok));
  const potvrzeno = $derived(stav.faze !== 'pokus');
  const odkryte = $derived(castiClanku(blok, stav.faze).filter((c) => c.druh !== 'namitka'));
  const nazevNaproti = $derived(blok.nazvy?.naprotiTomu ?? 'Naproti tomu');
  const nazevOdpovidam = $derived(blok.nazvy?.odpovidam ?? 'Odpovídám');

  onMount(() => {
    const s = platnyStavClanku(stavBloku(id), blok);
    if (s) stav = s;
  });

  function uloz() {
    ulozStavBloku(id, $state.snapshot(stav), { odkaz, otazka: blok.otazka, druh: 'clanek', hotovo: stav.faze === konec });
  }

  function zvol(i: number) {
    if (potvrzeno) return;
    stav = { ...stav, volba: i };
    uloz();
  }

  async function potvrdit() {
    if (!lzePotvrdit(stav)) return;
    stav = { ...stav, faze: dalsiFaze('pokus', blok) };
    if (stav.faze === konec) cerstve = true;
    uloz();
    ulozZapis({ id, otazka: blok.otazka, odpoved: zapisClanku(stav, blok), odkaz, druh: 'clanek' });
    await tick();
    (stav.faze === konec ? oblast : telo)?.focus();
  }

  async function odkrytOdpoved() {
    stav = { ...stav, faze: dalsiFaze(stav.faze, blok) };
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
    document.getElementById(id)?.querySelector<HTMLInputElement>('.moznosti input')?.focus();
  }
</script>

{#snippet vazbaClanku()}
  <p class="blok__zpetna-titulek">Tvoje odpověď</p>
  <p class="tvoje"><span class="blok__ruka">{stav.volba === VLASTNI ? stav.vlastni.trim() : zapisClanku(stav, blok)}</span></p>
  {#each odstavce(zpetnaClanku(stav, blok)) as o, i (i)}<p>{@html o}</p>{/each}
{/snippet}

{#snippet akce()}
  {#if stav.faze === 'pokus'}
    <button class="blok__tl blok__tl--hlavni" type="button" onclick={potvrdit} disabled={!lzePotvrdit(stav)}>Tohle je moje odpověď</button>
  {:else if stav.faze !== konec}
    <button class="blok__tl blok__tl--hlavni" type="button" onclick={odkrytOdpoved}>Ukázat odpověď na námitku {hlavni + 1}</button>
  {:else}
    <BlokDal {dal} />
  {/if}
{/snippet}

<RamAktivity
  {id}
  obdobi={blok.obdobi}
  trida={['clanek', `clanek--${stav.faze}`].join(' ')}
  nadtitulek={blok.nadtitulek ?? VYCHOZI_NADTITULKY.Clanek}
  labelledby={`${id}-nadpis`}
  vazba={stav.faze === konec ? vazbaClanku : undefined}
  {cerstve}
  bind:vazbaPrvek={oblast}
  ulozeno={potvrzeno ? 'Tvoje odpověď je uložená v deníku.' : undefined}
  znovu={potvrzeno ? znovu : undefined}
  hlavni={stav.faze !== konec || dal ? akce : undefined}
>
  {#if blok.scena}
    {#each odstavce(blok.scena) as o, i (i)}<p class="blok__scena" data-cast="scena">{@html o}</p>{/each}
  {/if}

  <article class="clanek-list" data-cast="otazka" aria-labelledby={`${id}-nadpis`}>
    <h3 class="t-h3 clanek-list__nadpis" id={`${id}-nadpis`}>{@html radek(blok.nadpis)}</h3>
    <p class="clanek-list__dilo">{@html radek(blok.dilo)}</p>
    <p class="clanek-list__zda">{@html radek(blok.zdaSe)}</p>
    <ol class="namitky">
      {#each blok.namitky as n, i (i)}
        <li class={['namitka', n.hlavni && 'namitka--hlavni']}>
          {#if n.hlavni}
            <p class="namitka__nazev"><span class="namitka__cislo">Námitka {i + 1}</span> <span class="namitka__tvoje">Na tuhle odpovídáš ty</span></p>
            {#each odstavce(n.text) as o, j (j)}<p class="namitka__text">{@html o}</p>{/each}
          {:else}
            <details class="rozbal">
              <summary><span class="namitka__cislo">Námitka {i + 1}:</span> {@html radek(n.nazev)}</summary>
              {#each odstavce(n.text) as o, j (j)}<p class="namitka__text">{@html o}</p>{/each}
            </details>
          {/if}
        </li>
      {/each}
    </ol>
  </article>

  <div class="tvuj-tah" data-cast="moznosti">
    <h4 class="t-h3 blok__otazka clanek__otazka" id={`${id}-otazka`}>{@html radek(blok.otazka)}</h4>
    <div class="moznosti" role="radiogroup" aria-labelledby={`${id}-otazka`}>
      {#each blok.moznosti as m, i (i)}
        <label class={['vystouple', 'karta', stav.volba === i && 'karta--vybrana vystouple--zvoleno', potvrzeno && 'karta--zamcena', potvrzeno && stav.volba !== i && 'karta--skryta']}>
          <input class="vizualne-skryte" type="radio" name={`${id}-moznost`} value={i} checked={stav.volba === i} onchange={() => zvol(i)} disabled={potvrzeno} />
          <span class="okraj" aria-hidden="true">
            <span class="pismeno">{pismeno(i)}<svg class="kruh" viewBox="0 0 40 38" focusable="false"><path pathLength="1" d="M21 3C10 2 3 9 4 20c1 11 11 16 21 14 9-2 13-10 11-19C34 7 27 2 17 4" /></svg></span>
          </span>
          <span class="text">{@html radek(m.text)}</span>
        </label>
      {/each}
      {#if blok.vlastni}
        <label class={['vystouple', 'karta', stav.volba === VLASTNI && 'karta--vybrana vystouple--zvoleno', potvrzeno && 'karta--zamcena', potvrzeno && stav.volba !== VLASTNI && 'karta--skryta']}>
          <input class="vizualne-skryte" type="radio" name={`${id}-moznost`} value={VLASTNI} checked={stav.volba === VLASTNI} onchange={() => zvol(VLASTNI)} disabled={potvrzeno} />
          <span class="okraj" aria-hidden="true">
            <span class="pismeno">✎<svg class="kruh" viewBox="0 0 40 38" focusable="false"><path pathLength="1" d="M21 3C10 2 3 9 4 20c1 11 11 16 21 14 9-2 13-10 11-19C34 7 27 2 17 4" /></svg></span>
          </span>
          <span class="text">Odpovím po svém</span>
        </label>
      {/if}
    </div>
    {#if stav.volba === VLASTNI && !potvrzeno}
      <label class="blok__popis" for={`${id}-vlastni`}>Tvoje odpověď na námitku {hlavni + 1}</label>
      <textarea class="blok__pole blok__pole--kratke" id={`${id}-vlastni`} rows="3" bind:value={stav.vlastni} oninput={uloz} placeholder="Tady píšeš ty…"></textarea>
    {:else if stav.volba === VLASTNI && stav.faze !== konec}
      <!-- Na konci ji ukáže lístek se zpětnou vazbou; dvakrát pod sebou ne. -->
      <p class="tvoje-vlastni"><span class="blok__ruka">{stav.vlastni.trim()}</span></p>
    {/if}
  </div>

  {#if potvrzeno}
    <div class="clanek-list clanek-list--dal" data-cast="zpetna" role="region" aria-label="Co odpovídá autor" aria-live="polite" tabindex="-1" bind:this={telo}>
      {#each odkryte as c (c.druh === 'odpoved' ? `o${c.i}` : c.druh)}
        {#if c.druh === 'naprotiTomu'}
          <section class="cast">
            <h4 class="cast__nadpis">{nazevNaproti}</h4>
            {#each odstavce(blok.naprotiTomu) as o, j (j)}<p>{@html o}</p>{/each}
          </section>
        {:else if c.druh === 'odpovidam' && blok.odpovidam}
          <section class="cast">
            <h4 class="cast__nadpis">{nazevOdpovidam}</h4>
            {#each odstavce(blok.odpovidam) as o, j (j)}<p>{@html o}</p>{/each}
          </section>
        {:else if c.druh === 'odpoved'}
          {@const n = blok.namitky[c.i]}
          {#if c.hlavni}
            <section class="cast cast--hlavni">
              <h4 class="cast__nadpis">{kNamitce(c.i)} <span class="namitka__tvoje">Na tvou námitku</span></h4>
              {#each odstavce(n.odpoved ?? '') as o, j (j)}<p>{@html o}</p>{/each}
            </section>
          {:else}
            <details class="rozbal cast">
              <summary><span class="cast__nadpis-text">{kNamitce(c.i)}:</span> {@html radek(n.nazev)}</summary>
              {#each odstavce(n.odpoved ?? '') as o, j (j)}<p>{@html o}</p>{/each}
            </details>
          {/if}
        {/if}
      {/each}
      <p class="clanek-list__preklad">{@html radek(blok.dilo)} · {@html radek(blok.preklad)}</p>
    </div>
  {/if}
</RamAktivity>

<style>
  /* Článek leží na čistém listu (co leží, se čte), bez pásky: páska patří lístku zpětné vazby. */
  .clanek-list {
    margin: 0 0 var(--s-5);
    padding: var(--s-5) var(--s-5) var(--s-4);
    background: var(--list);
    box-shadow: var(--lezi);
    font-family: var(--font-serif);
    font-size: var(--fs-text);
    line-height: 1.65;
    color: var(--ink);
  }
  .clanek-list:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  .clanek-list p { margin: 0 0 var(--s-3); }
  .clanek-list__nadpis { margin: 0 0 var(--s-1); }
  .clanek-list__dilo,
  .clanek-list__preklad {
    font-family: var(--font-sans);
    font-size: var(--fs-popisek);
    line-height: var(--lh-popisek);
    color: var(--ink-2);
  }
  .clanek-list .clanek-list__preklad { margin: var(--s-4) 0 0; color: var(--ink-3); }
  .clanek-list__zda { font-style: italic; }
  .namitky { margin: 0; padding: 0; list-style: none; display: grid; gap: var(--s-2); }
  .namitka { padding-left: var(--s-4); border-left: 2px solid var(--linka); }
  .namitka > :last-child, .namitka .rozbal > :last-child { margin-bottom: 0; }
  /* Hlavní námitka: silnější okraj v barvě období a štítek; nejen barvou (štítek je text). */
  .namitka--hlavni { border-left: 4px solid var(--p, var(--ink)); padding-block: var(--s-2); }
  .namitka__nazev { margin-bottom: var(--s-2); display: flex; flex-wrap: wrap; align-items: baseline; column-gap: var(--s-3); }
  .namitka__cislo, .cast__nadpis, .cast__nadpis-text {
    font-family: var(--font-sans);
    font-size: var(--fs-ovladani);
    font-weight: 600;
    color: var(--ink);
  }
  .namitka__tvoje {
    font-family: var(--font-sans);
    font-size: var(--fs-popisek);
    font-weight: 400;
    color: var(--ink-2);
  }
  .rozbal summary {
    display: flex;
    align-items: center;
    gap: var(--s-1);
    min-height: 44px;
    font-family: var(--font-sans);
    font-size: var(--fs-ovladani);
    line-height: var(--lh-ovladani);
    text-decoration: underline;
    text-decoration-color: var(--tuzka);
    text-underline-offset: 0.2em;
    cursor: pointer;
  }
  .rozbal summary:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
  .rozbal[open] summary { margin-bottom: var(--s-2); }
  .clanek-list--dal { display: grid; gap: var(--s-3); }
  .cast > :last-child { margin-bottom: 0; }
  .cast__nadpis { margin: 0 0 var(--s-2); display: flex; flex-wrap: wrap; align-items: baseline; column-gap: var(--s-3); }
  .cast--hlavni { padding-left: var(--s-4); border-left: 4px solid var(--p, var(--ink)); }
  details.cast { padding-left: var(--s-4); border-left: 2px solid var(--linka); }

  .tvuj-tah { margin-bottom: var(--s-5); }
  .clanek__otazka { margin-top: 0; }
  .tvoje { margin: 0 0 var(--s-2); }
  .tvoje-vlastni { margin: var(--s-3) 0 0; }

  /* Možnosti jako ve Volbě s důvodem (Volba.svelte › Kroužkovací arch): vystouplé, zvolená vtlačená s kroužkem perem. */
  .moznosti { display: grid; gap: 14px; margin-bottom: var(--s-4); }
  .karta {
    display: flex;
    align-items: stretch;
    min-height: 58px;
    border-radius: var(--r-ovladani);
    font-family: var(--font-serif);
    font-size: var(--fs-ovladani-l);
    line-height: 1.4;
    color: var(--ink);
    cursor: pointer;
  }
  .karta:has(input:focus-visible) { outline: 2px solid var(--ink); outline-offset: 3px; }
  .karta--zamcena { cursor: default; }
  .karta--skryta { display: none; }
  .okraj { flex: none; display: grid; place-items: center; width: 52px; }
  .pismeno {
    position: relative;
    width: 26px;
    height: 26px;
    display: grid;
    place-items: center;
    font-family: var(--font-ruka);
    font-size: var(--fs-listek);
    color: var(--ruka);
  }
  .kruh {
    position: absolute;
    left: 50%;
    top: 50%;
    translate: -50% -50%;
    width: 40px;
    height: 38px;
    fill: none;
    stroke: var(--pero);
    stroke-width: 1.8;
    stroke-linecap: round;
    overflow: visible;
    opacity: 0;
  }
  .kruh path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset var(--d-tah) var(--k-papir) var(--d-stisk); }
  .karta--vybrana .kruh { opacity: 1; }
  .karta--vybrana .kruh path { stroke-dashoffset: 0; }
  .karta--vybrana .pismeno { color: var(--pero); }
  .text { align-self: center; padding: 14px 16px 14px 2px; }

  @media (max-width: 699px) {
    .clanek-list { padding: var(--s-4) var(--s-4) var(--s-3); }
    .namitka, details.cast, .cast--hlavni { padding-left: var(--s-3); }
  }
</style>
