<script lang="ts">
  // Dialog (celek 12, K1; podklady docs/podklady/celek-12.md › b › Co musí blok Dialog umět): rozhovor napsaný předem,
  // bez AI. Mluvčí (Filozofie, Štěstěna) řekne repliku, student odpoví jednou ze dvou až čtyř voleb, mluvčí odpoví
  // podle volby (s nepovinným „proč“) a společným návratem se rozhovor vrací do jedné linie. Další uzel se ukáže až
  // po volbě; přepis zůstává jako scénář hry. „Odpovědět jinak“ vrátí jen jeden uzel. Žádné pole na psaní ani animace
  // psaní: nová replika jen přibude a fokus na ni skočí.
  // Ukládání: nic, kromě uzlu s `ukladat: true` (jeho volba jde do deníku jako zápis druhu `dialog`). Uzel s `pripomen`
  // ukáže uloženou odpověď z dřívějšího bloku. Rozhovor se po obnovení stránky začíná znovu; uložený zápis zůstává.
  // Logika: src/lib/dialog.ts. Použití v MDX (obsah v src/content/bloky/dilna-dialog.yaml, druh: dialog):
  // <Dialog id="dilna-dialog" />
  import { onMount, tick } from 'svelte';
  import { VYCHOZI_NADTITULKY } from '../../lib/nadtitulky';
  import { ulozZapis, smazZapis, najdiZapis } from '../../lib/denik';
  import { odstavce, radek } from '../../lib/bloky';
  import {
    prazdnyStav, zvol, odpovedetJinak, prepisUzlu, cekaNa, nabidka, hotovo, zapisDialogu, ukladanyUzel, type StavDialogu,
  } from '../../lib/dialog';
  import type { TBlokDialog } from '../../lib/bloky-schema';
  import RamAktivity from './RamAktivity.svelte';
  import BlokDal from './BlokDal.svelte';
  import type { Dal } from './bloky-typy';

  interface Props {
    id: string;
    blok: Omit<TBlokDialog, 'zdroje' | 'kOvereni' | 'dal'>;
    odkaz: string;
    dal?: Dal;
  }
  let { id, blok, odkaz, dal }: Props = $props();

  let stav = $state<StavDialogu>(prazdnyStav(blok));
  /** uložené odpovědi z dřívějších bloků podle id bloku (pro uzly s `pripomen`) */
  let pripominky = $state<Record<string, string | null>>({});
  let prepisPrvek = $state<HTMLElement>();
  const uklada = $derived(ukladanyUzel(blok) >= 0);
  const konec = $derived(hotovo(blok, stav));
  const pripominka = (i: number) => {
    const p = blok.uzly[i].pripomen;
    return p ? (pripominky[p.blok] ?? null) : null;
  };

  onMount(() => {
    if (!blok.uzly.some((u) => u.pripomen)) return;
    const nacti = () => {
      const r: Record<string, string | null> = {};
      for (const u of blok.uzly) if (u.pripomen) r[u.pripomen.blok] = najdiZapis(u.pripomen.blok)?.odpoved ?? null;
      pripominky = r;
    };
    nacti();
    // Uložená odpověď může přibýt i na téže stránce (dílna, cesta s oběma bloky): deník ohlásí každou změnu.
    window.addEventListener('atlas-denik', nacti);
    return () => window.removeEventListener('atlas-denik', nacti);
  });

  const uzel = (i: number) => prepisPrvek?.querySelector<HTMLElement>(`[data-uzel="${i}"]`);

  async function vyber(i: number, k: number) {
    const pred = prepisUzlu(blok, stav, i, pripominka(i)).length;
    stav = zvol(blok, stav, i, k);
    const z = zapisDialogu(blok, stav);
    if (z && i === ukladanyUzel(blok)) ulozZapis({ id, otazka: z.otazka, odpoved: z.odpoved, odkaz, druh: 'dialog' });
    await tick();
    // Fokus na novou repliku: první řádek za řádkem studenta (odpověď mluvčího nebo popis děje).
    const radky = uzel(i)?.querySelectorAll<HTMLElement>('.replika');
    (radky?.[pred + 1] ?? radky?.[pred])?.focus();
  }

  async function jinak(i: number) {
    stav = odpovedetJinak(stav, i);
    if (i === ukladanyUzel(blok)) smazZapis(id);
    await tick();
    uzel(i)?.querySelector<HTMLElement>('.dialog__volba')?.focus();
  }

  async function znovu() {
    stav = prazdnyStav(blok);
    if (uklada) smazZapis(id);
    await tick();
    uzel(0)?.querySelector<HTMLElement>('.dialog__volba')?.focus();
  }

  const zacala = $derived(stav.odpovedi.some((o) => o !== null));
</script>

{#snippet akce()}
  <BlokDal {dal} />
{/snippet}

<RamAktivity
  {id}
  obdobi={blok.obdobi}
  trida="dialog"
  nadtitulek={blok.nadtitulek ?? VYCHOZI_NADTITULKY.Dialog}
  labelledby={`${id}-otazka`}
  ulozeno={konec ? (uklada ? 'Tvoje odpověď je uložená v deníku.' : 'Tenhle rozhovor se nikam neukládá.') : undefined}
  znovu={zacala ? znovu : undefined}
  hlavni={konec && dal ? akce : undefined}
>
  {#if blok.scena}
    {#each odstavce(blok.scena) as o, i (i)}<p class="blok__scena" data-cast="scena">{@html o}</p>{/each}
  {/if}
  <h3 class="t-h3 blok__otazka" id={`${id}-otazka`} data-cast="otazka">{@html radek(blok.otazka)}</h3>

  <div class="dialog__list" data-cast="moznosti">
    <div class="dialog__prepis" role="log" aria-live="polite" aria-label="Rozhovor" bind:this={prepisPrvek}>
      {#each blok.uzly.slice(0, stav.dosazeno) as u, i (u.id)}
        {@const ceka = cekaNa(blok, stav, i)}
        {@const radky = prepisUzlu(blok, stav, i, pripominka(i))}
        <div class="dialog__uzel" data-uzel={i}>
          {#each radky as r, j (j)}
            {@const dal = r.druh === 'mluvci' && j > 0 && radky[j - 1].druh === 'mluvci' && (radky[j - 1] as { jmeno: string }).jmeno === r.jmeno}
            {#if r.druh === 'scena'}
              <p class="replika replika--scena" tabindex="-1">{@html radek(r.text)}</p>
            {:else if r.druh === 'ty'}
              <p class="replika replika--ty" tabindex="-1">
                <span class="replika__kdo">Ty</span>
                <span class="replika__text blok__ruka">{@html radek(r.text)}</span>
              </p>
            {:else}
              <div class={['replika', 'replika--mluvci', dal && 'replika--dal']} tabindex="-1">
                <span class={['replika__kdo', dal && 'vizualne-skryte']}>{r.jmeno}</span>
                <p class="replika__text">
                  {#if r.misto}„{@html radek(r.text)}“ <span class="replika__misto">({r.misto})</span>{:else}{@html radek(r.text)}{/if}
                </p>
                {#if r.proc}<p class="replika__proc"><span class="replika__proc-slovo">Proč:</span> {@html radek(r.proc)}</p>{/if}
              </div>
            {/if}
          {/each}
          {#if ceka}
            <div class="dialog__volby" role="group" aria-label={ceka === 'doplnek' ? 'Tvoje odpověď na doplňující otázku' : 'Tvoje odpověď'}>
              {#each nabidka(blok, stav, i) as v, k (k)}
                <button class="vystouple dialog__volba" type="button" onclick={() => vyber(i, k)}>{@html radek(v.text)}</button>
              {/each}
            </div>
          {/if}
          {#if stav.odpovedi[i]}
            <p class="dialog__jinak">
              <button class="blok__tl blok__tl--tiche" type="button" onclick={() => jinak(i)}>Odpovědět jinak</button>
            </p>
          {/if}
        </div>
      {/each}
    </div>
  </div>
</RamAktivity>

<style>
  /* Rozhovor leží na čistém listu jako scénář hry: jméno mluvčího vlevo, replika vpravo; pod 520 px rámu pod sebou. */
  .dialog__list {
    margin: 0 0 var(--s-4);
    padding: var(--s-5) var(--s-5) var(--s-3);
    background: var(--list);
    box-shadow: var(--lezi);
    container-type: inline-size;
  }
  /* Řádek repliky nepřeroste čtenářský sloupec ani na širokém rámu. */
  .dialog__prepis { display: grid; gap: var(--s-2); max-width: calc(var(--ctenarsky-sloupec) + 7.5rem + var(--s-4)); }
  /* Druhá replika téhož mluvčího za sebou: jméno slyší čtečka, na papíře stojí jen jednou. */
  .replika--dal .replika__text { grid-column: 2; }
  .dialog__uzel { display: grid; gap: var(--s-3); }
  .dialog__uzel + .dialog__uzel { padding-top: var(--s-4); border-top: 1px solid var(--linka); }
  .replika {
    display: grid;
    grid-template-columns: 7.5rem 1fr;
    column-gap: var(--s-4);
    align-items: baseline;
    margin: 0;
    border-radius: 2px;
  }
  .replika:focus { outline: none; }
  .replika:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  .replika__kdo {
    font-family: var(--font-sans);
    font-size: var(--fs-popisek);
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--p, var(--ink));
  }
  .replika__text {
    margin: 0;
    font-family: var(--font-serif);
    font-size: var(--fs-text);
    line-height: 1.6;
    color: var(--ink);
  }
  .replika__misto,
  .replika__proc {
    font-family: var(--font-sans);
    font-size: var(--fs-popisek);
    line-height: var(--lh-popisek);
    color: var(--ink-3);
  }
  .replika__misto { white-space: nowrap; }
  .replika__proc { grid-column: 2; margin: var(--s-1) 0 0; color: var(--ink-2); }
  .replika__proc-slovo { font-weight: 600; }
  /* Student: řádek „Ty“ perem studenta (co student zvolí, je v barvě pera). */
  .replika--ty .replika__kdo { color: var(--pero); }
  .replika--ty .replika__text { font-family: var(--font-ruka); font-size: var(--fs-titulek); color: var(--pero); line-height: 1.4; }
  /* Popis děje jako scénická poznámka: kurzíva, bez jména. */
  .replika--scena {
    display: block;
    padding-left: calc(7.5rem + var(--s-4));
    font-family: var(--font-serif);
    font-style: italic;
    font-size: var(--fs-maly);
    line-height: 1.55;
    color: var(--ink-2);
  }
  .dialog__volby {
    display: grid;
    gap: 10px;
    margin: var(--s-2) 0 var(--s-1) calc(7.5rem + var(--s-4));
  }
  .dialog__volba {
    display: block;
    width: 100%;
    min-height: var(--dotyk);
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
  .dialog__volba:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  .dialog__jinak { margin: 0 0 0 calc(7.5rem + var(--s-4)); }
  .dialog__jinak .blok__tl { min-height: var(--dotyk); }

  @container (max-width: 519px) {
    .replika { grid-template-columns: 1fr; row-gap: 2px; }
    .replika__proc, .replika--dal .replika__text { grid-column: 1; }
    .replika--scena { padding-left: 0; }
    .dialog__volby, .dialog__jinak { margin-left: 0; }
  }
  @media (max-width: 699px) {
    .dialog__list { padding: var(--s-4) var(--s-4) var(--s-2); }
  }
</style>
