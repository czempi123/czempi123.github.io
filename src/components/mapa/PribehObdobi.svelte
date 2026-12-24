<script lang="ts">
  // Papír s vyprávěním období (Přehrát období): kdy a kde právě jsme, kdo to je, s jakou otázkou přišel a na koho
  // navázal. Leží na místě karty člověka (na telefonu list zespodu), takže mapa vedle něj letí ve volné části.
  // Stav drží MapaACas.svelte; scény skládá src/lib/prehravani.ts z src/data/prehravani.yaml.
  import type { ObdobiV } from '../../lib/mapa-vstup';
  import { TEXTY_PRIBEHU as T, type ScenaV, type OsobaSceny } from '../../lib/prehravani';

  interface Props {
    sceny: ScenaV[];
    i: number;
    obdobi: ObdobiV;
    /** vyprávění jede samo */
    bezi: boolean;
    /** kolik ze scény uběhlo (0 až 1) */
    postup: number;
    /** omezený pohyb nebo Klidný režim: nic se samo nehýbe, zůstává Zpět a Dál */
    bezPohybu: boolean;
    telefon: boolean;
    /** další období, které má vyprávění */
    dalsi?: ObdobiV;
    onprepni: () => void;
    onkrok: (smer: 1 | -1) => void;
    onznovu: () => void;
    ondalsi: () => void;
    onzavrit: () => void;
  }
  let { sceny, i, obdobi, bezi, postup, bezPohybu, telefon, dalsi, onprepni, onkrok, onznovu, ondalsi, onzavrit }: Props = $props();

  let s = $derived(sceny[i]);
  let posledni = $derived(i === sceny.length - 1);
  let telo: HTMLDivElement | undefined = $state();
  // Nová scéna se čte od začátku.
  $effect(() => {
    void s;
    telo?.scrollTo({ top: 0, behavior: 'instant' });
  });
  /** Koho student ve vyprávění potkal, každého jednou. */
  let potkani = $derived([...new Map(sceny.flatMap((x) => x.osoby).map((o): [string, OsobaSceny] => [o.id, o])).values()]);
</script>

<section class="mac__karta pribeh obdobi-{obdobi.id} svet-{obdobi.id}" aria-label="Přehrát období: {obdobi.nazev}">
  <header class="pribeh__pole">
    <button type="button" class="pribeh__zavrit" aria-label={T.zavrit} onclick={onzavrit}>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14" /></svg>
    </button>
    <p class="pribeh__kde">
      <span class="pribeh__rok">{s.kdy}</span>
      <span class="pribeh__misto">{s.nazevMista ?? obdobi.nazev}</span>
    </p>
    {#key s.id}
      <div class="pribeh__obrazy" aria-hidden="true">
        {#if s.druh === 'zastaveni' && !s.osoby.length}
          <svg class="pribeh__ikona" viewBox="0 0 24 24"><use href="/ikony/atributy.svg#books" /></svg>
        {/if}
        {#each s.osoby as o (o.id)}
          {#if o.obraz}
            <img src="/{o.obraz.soubor}" width={o.obraz.sirka} height={o.obraz.vyska} alt="" />
          {:else if o.ikona && s.osoby.length === 1}
            <svg class="pribeh__ikona" viewBox="0 0 24 24"><use href="/ikony/atributy.svg#{o.ikona}" /></svg>
          {/if}
        {/each}
      </div>
    {/key}
  </header>

  <!-- Kdo scénu jen čte, může ji posouvat i klávesami. -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div class="pribeh__telo" bind:this={telo} tabindex="0" role="group" aria-label="Text zastavení">
    <div aria-live="polite">
    {#key s.id}
      <div class="pribeh__scena">
        {#if s.osoby.length}
          <p class="pribeh__kdo">
            {#each s.osoby as o, j (o.id)}{#if j}{' a '}{/if}<strong>{o.jmeno}</strong>{/each}
            {#if s.osoby.length === 1}<span>{s.osoby[0].zivot}</span>{/if}
          </p>
        {/if}
        <h2 class="pribeh__nadpis">{s.nadpis}</h2>
        <p class="pribeh__text">{s.text}</p>
        {#if s.citat}
          <blockquote class="pribeh__citat"><p>„{s.citat.text}“</p><footer>{s.citat.odkud}</footer></blockquote>
        {/if}
        {#if s.navazuje}
          <p class="pribeh__navazuje">
            <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden="true"><path d="M1 12C5 3 12 2 20 6M15 2l5 4-6 3" /></svg>
            <span>{s.navazuje.jak} {#if s.navazuje.stranka}<a href={s.navazuje.stranka}>{s.navazuje.jmeno}</a>{:else}<strong>{s.navazuje.jmeno}</strong>{/if}{#if s.navazuje.poznamka}<small>{s.navazuje.poznamka}</small>{/if}</span>
          </p>
        {/if}
        {#if s.mezitim.length}
          <div class="pribeh__mezitim">
            <p>Mezitím ve světě</p>
            <ul>{#each s.mezitim as m (m.nazev)}<li><span>{m.kdy}</span> {m.nazev}</li>{/each}</ul>
          </div>
        {/if}
        {#if posledni}
          <div class="pribeh__potkani">
            <p>Koho jsme potkali</p>
            <ul>
              {#each potkani as o (o.id)}
                <li class:pribeh__hlavni={o.hlavni}>{#if o.stranka}<a href={o.stranka}>{o.jmeno}</a>{:else}{o.jmeno}{/if}</li>
              {/each}
            </ul>
          </div>
        {:else if s.osoby.some((o) => o.stranka)}
          <p class="pribeh__dal">
            {#each s.osoby as o (o.id)}{#if o.stranka}<a class="pribeh__odkaz" href={o.stranka}>{s.osoby.length > 1 || telefon ? o.jmeno : `Celý příběh: ${o.jmeno}`}</a>{/if}{/each}
          </p>
        {/if}
      </div>
    {/key}
    </div>
  </div>

  <footer class="pribeh__pata">
    <div class="pribeh__postup">
      <span class="pribeh__useky" aria-hidden="true">
        {#each sceny as x, j (x.id)}<span style:--kolik={j < i ? 1 : j > i ? 0 : bezi ? postup : 1}></span>{/each}
      </span>
      <span class="pribeh__pocet"><span class="vizualne-skryte">Zastavení </span>{i + 1} z {sceny.length}</span>
    </div>
    <div class="pribeh__tlacitka">
      <button type="button" class="pribeh__tl" onclick={() => onkrok(-1)} disabled={i === 0}><span aria-hidden="true">‹</span>{T.zpet}</button>
      {#if posledni && !bezi}
        <button type="button" class="pribeh__tl" id="pribeh-prehrat" onclick={onznovu}>{bezPohybu ? T.znovuProjit : T.znovu}</button>
        {#if dalsi}<button type="button" class="pribeh__tl pribeh__tl--hlavni" onclick={ondalsi}>Další období<span aria-hidden="true">›</span></button>{/if}
      {:else}
        {#if !bezPohybu}
          <button type="button" class="pribeh__tl pribeh__tl--hlavni" id="pribeh-prehrat" onclick={onprepni}>
            <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden="true">{#if bezi}<path d="M2.5 1.5h3v11h-3zM8.5 1.5h3v11h-3z" />{:else}<path d="M3 1.5v11l9.5-5.5z" />{/if}</svg>{bezi ? T.zastavit : T.pokracovat}
          </button>
        {/if}
        <button type="button" class="pribeh__tl" class:pribeh__tl--hlavni={bezPohybu} id="pribeh-dal" onclick={() => onkrok(1)} disabled={posledni}>{T.dal}<span aria-hidden="true">›</span></button>
      {/if}
    </div>
  </footer>
</section>

<style>
  .pribeh { display: grid; grid-template-rows: auto minmax(0, 1fr) auto; padding: 0 !important; overflow: hidden !important; font-family: var(--font-sans); color: var(--ink); }

  /* Pole doby: letopočet, místo a člověk jako výstřižek, který z něj vykukuje. */
  .pribeh__pole { position: relative; display: flex; align-items: flex-end; min-height: 176px; padding: 18px 20px 16px 24px; background: var(--zrno-pole) var(--pole); color: var(--na); }
  .pribeh__kde { position: relative; z-index: 1; display: flex; flex-direction: column; gap: 4px; margin: 0; }
  .pribeh__rok { font-family: var(--font-titul); font-size: 38px; font-weight: 500; line-height: 1; font-variant-numeric: lining-nums; white-space: nowrap; }
  .pribeh__misto { font-size: 17px; font-weight: 600; }
  .pribeh__obrazy { position: absolute; right: 62px; bottom: 0; display: flex; align-items: flex-end; height: calc(100% - 14px); }
  .pribeh__obrazy img { width: auto; height: 100%; max-width: 150px; object-fit: contain; object-position: bottom; }
  .pribeh__ikona { width: 96px; height: 96px; margin-bottom: 26px; fill: none; stroke: currentColor; stroke-width: 1.2; stroke-linecap: round; stroke-linejoin: round; }
  .pribeh__zavrit { position: absolute; z-index: 2; top: 8px; right: 8px; display: grid; place-items: center; width: 44px; height: 44px; padding: 0; border: 0; border-radius: 4px; background: none; color: inherit; cursor: pointer; }
  .pribeh__zavrit svg { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }
  .pribeh__zavrit:focus-visible { outline: 2px solid currentColor; outline-offset: -4px; }
  @media (hover: hover) { .pribeh__zavrit:hover { background: color-mix(in srgb, currentColor 16%, transparent); } }

  .pribeh__telo { position: relative; min-height: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; padding: 20px 24px 24px; }
  .pribeh__telo:focus { outline: none; }
  .pribeh__telo:focus-visible { outline: 2px solid var(--ink); outline-offset: -4px; }
  .pribeh__kdo { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px .4em; margin: 0 0 6px; font-size: 16px; }
  .pribeh__kdo strong { font-size: 18px; font-weight: 700; }
  .pribeh__kdo span { margin-left: .3em; font-size: var(--fs-popisek); color: var(--ink-3); font-variant-numeric: lining-nums; }
  .pribeh__nadpis { margin: 0; font-family: var(--font-serif); font-size: 29px; font-weight: 400; line-height: 1.12; letter-spacing: -.01em; text-wrap: balance; }
  .pribeh__text { margin: 12px 0 0; font-family: var(--font-serif); font-size: 18px; line-height: 1.5; }
  .pribeh__citat { margin: 18px 0 0; padding: 2px 0 2px 16px; border-left: 4px solid var(--p); }
  .pribeh__citat p { margin: 0; font-family: var(--font-serif); font-size: 19px; font-style: italic; line-height: 1.4; }
  .pribeh__citat footer { margin-top: 6px; font-size: var(--fs-popisek); color: var(--ink-3); }
  .pribeh__navazuje { display: flex; gap: 10px; margin: 18px 0 0; font-size: 16px; line-height: 1.35; }
  .pribeh__navazuje svg { flex: none; margin-top: 4px; fill: none; stroke: var(--p); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
  .pribeh__navazuje small { display: block; margin-top: 2px; font-size: var(--fs-popisek); color: var(--ink-2); }
  .pribeh a:not(.pribeh__odkaz) { color: var(--ink); font-weight: 600; text-decoration: underline; text-decoration-color: var(--p); text-decoration-thickness: 2px; text-underline-offset: 3px; }
  .pribeh a:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  .pribeh__mezitim { margin-top: 20px; padding-top: 12px; border-top: 1px dashed var(--tuzka); font-size: 14px; line-height: 1.45; }
  .pribeh__mezitim p, .pribeh__potkani p { margin: 0 0 4px; font-size: 13px; font-weight: 600; color: var(--ink-3); }
  .pribeh__mezitim ul { margin: 0; padding: 0; list-style: none; }
  .pribeh__mezitim span { margin-right: .4em; font-weight: 600; font-variant-numeric: lining-nums; white-space: nowrap; }
  .pribeh__potkani { margin-top: 20px; padding-top: 14px; border-top: 1px dashed var(--tuzka); }
  .pribeh__potkani ul { display: flex; flex-wrap: wrap; gap: 0 16px; margin: 0; padding: 0; list-style: none; font-size: 16px; line-height: 40px; }
  .pribeh__potkani a { display: inline-flex; align-items: center; min-height: 40px; font-weight: 500 !important; text-decoration-thickness: 1px !important; }
  .pribeh__hlavni a { font-size: 19px; font-weight: 700 !important; text-decoration-thickness: 2px !important; }
  .pribeh__dal { display: flex; flex-wrap: wrap; gap: 8px; margin: 20px 0 0; }
  .pribeh__odkaz { display: inline-flex; align-items: center; min-height: 44px; padding: 0 14px; border-radius: 4px; background: var(--list); box-shadow: 0 0 0 1px var(--ink-3), 2px 3px 0 0 var(--karton); color: var(--ink); font-size: 15px; font-weight: 600; text-decoration: none; }
  @media (hover: hover) { .pribeh__odkaz:hover { background: var(--pp); } }

  .pribeh__pata { padding: 12px 20px 16px 24px; border-top: 1.5px solid var(--ink); background: var(--zrno) var(--list); }
  .pribeh__postup { display: flex; align-items: center; gap: 12px; }
  .pribeh__useky { flex: 1; display: flex; gap: 3px; }
  .pribeh__useky span { position: relative; flex: 1; height: 5px; overflow: hidden; background: color-mix(in srgb, var(--tuzka) 45%, transparent); }
  .pribeh__useky span::after { content: ''; position: absolute; inset: 0; background: var(--p); transform: scaleX(var(--kolik)); transform-origin: left; }
  .pribeh__pocet { font-size: 13px; font-weight: 600; color: var(--ink-2); font-variant-numeric: lining-nums; white-space: nowrap; }
  .pribeh__tlacitka { display: flex; gap: 8px; margin-top: 10px; }
  .pribeh__tl { flex: 1 1 auto; display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-width: 44px; min-height: 46px; padding: 0 12px; border: 1.5px solid var(--ink); border-radius: 4px; background: var(--list); color: var(--ink); font: 600 var(--fs-ovladani) var(--font-sans); white-space: nowrap; cursor: pointer; }
  .pribeh__tl svg { fill: currentColor; }
  .pribeh__tl--hlavni { flex-grow: 2; background: var(--ink); color: var(--na-inkoustu); }
  .pribeh__tl:disabled { border-style: dashed; border-color: var(--ink-3); background: none; color: var(--ink-3); cursor: default; }
  .pribeh__tl:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  @media (hover: hover) { .pribeh__tl:not(:disabled):not(.pribeh__tl--hlavni):hover { background: var(--listek); } .pribeh__tl--hlavni:hover { text-decoration: underline; text-underline-offset: 4px; } }

  @media (prefers-reduced-motion: no-preference) {
    :global(:root:not([data-klidny])) .pribeh__scena { animation: scena var(--d-listek) var(--k-papir); }
    :global(:root:not([data-klidny])) .pribeh__obrazy { animation: postava 520ms var(--k-papir); }
  }
  @keyframes scena { from { opacity: 0; translate: 0 10px; } }
  @keyframes postava { from { translate: 0 60%; } }

  @media (max-height: 760px) and (min-width: 900px) { .pribeh__pole { min-height: 120px; } .pribeh__rok { font-size: 32px; } }
  @media (max-width: 899px) {
    .pribeh__pole { min-height: 64px; padding: 8px 16px 9px; }
    .pribeh__kde { flex-direction: row; align-items: baseline; gap: 10px; }
    .pribeh__rok { font-size: 26px; }
    .pribeh__misto { font-size: 15px; }
    .pribeh__zavrit { top: 10px; right: 6px; }
    /* Na úzkém poli je vidět jen hlava: obraz začíná nahoře a zbytek ustřihne spodní hrana. */
    .pribeh__pole { overflow: hidden; }
    .pribeh__obrazy { right: 56px; top: 6px; bottom: auto; height: 120px; align-items: flex-start; }
    .pribeh__ikona { width: 44px; height: 44px; margin: 4px 0 0; }
    .pribeh__telo { padding: 12px 16px 16px; }
    .pribeh__kdo strong { font-size: 16px; }
    .pribeh__nadpis { font-size: 23px; }
    .pribeh__text { margin-top: 8px; font-size: 16.5px; line-height: 1.42; }
    .pribeh__citat { margin-top: 12px; }
    .pribeh__citat p { font-size: 17px; }
    .pribeh__pata { padding: 8px 16px 10px; }
    .pribeh__tlacitka { margin-top: 6px; }
    .pribeh__tl { min-height: 44px; }
  }
</style>
