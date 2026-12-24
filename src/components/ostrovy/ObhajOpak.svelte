<script lang="ts">
  // Obhaj opak (antika-dluh, K2): student řekne svůj názor, dostane opačnou stranu a z jejích pěti důvodů vybere dva
  // nejsilnější. Potom se dozví, co který umí a kde má slabinu (zbylé tři na rozbalení), a řekne, jestli se jeho názor
  // pohnul. Nic se nehodnotí. Do deníku názor, dva důvody a pohyb; `ukladat: false` nic neukládá.
  // Jen pro otázky, kde mají obě strany slušné důvody (docs/podklady/antika-dluh-2.md › c) › Myšlenky).
  // Obsah v YAML, stav a zápis v src/lib/obhajoba.ts.
  // Použití v MDX (obsah v src/content/bloky/cicero-telefony.yaml): <ObhajOpak id="cicero-telefony" />
  import { onMount, tick } from 'svelte';
  import { VYCHOZI_NADTITULKY } from '../../lib/nadtitulky';
  import { ulozZapis, smazZapis, stavBloku, ulozStavBloku, smazStavBloku } from '../../lib/denik';
  import { odstavce, radek } from '../../lib/bloky';
  import { odkryti } from '../../lib/pohyb';
  import { DUVODU, NOVA_OBHAJOBA, POHYBY, opak, platnyStavObhajoby, prepniDuvod, stavVyberu, zapisObhajoby, type Pohyb, type StavObhajoby } from '../../lib/obhajoba';
  import type { TBlokObhajoba } from '../../lib/bloky-schema';
  import RamAktivity from './RamAktivity.svelte';
  import BlokDal from './BlokDal.svelte';
  import type { Dal } from './bloky-typy';

  interface Props {
    id: string;
    blok: Omit<TBlokObhajoba, 'zdroje' | 'kOvereni' | 'dal'>;
    odkaz: string;
    dal?: Dal;
  }
  let { id, blok, odkaz, dal }: Props = $props();

  const uklada = $derived(blok.ukladat !== false);
  let stav = $state.raw<StavObhajoby>(NOVA_OBHAJOBA);
  let cerstve = $state(false);
  let ukol = $state<HTMLElement>();
  let oblast = $state<HTMLElement>();
  const druha = $derived(stav.strana === null ? null : blok.strany[opak(stav.strana)]);
  const zbyle = $derived(druha ? druha.duvody.map((d, i) => ({ ...d, i })).filter((d) => !stav.duvody.includes(d.i)) : []);

  onMount(() => {
    if (!uklada) return;
    const s = platnyStavObhajoby(stavBloku(id), blok);
    if (s) stav = s;
  });

  function zmen(nove: Partial<StavObhajoby>) {
    stav = { ...stav, ...nove };
    if (!uklada) return;
    ulozStavBloku(id, stav, { odkaz, otazka: blok.otazka, druh: 'obhajoba', hotovo: stav.hotovo });
    if (stav.hotovo) ulozZapis({ id, otazka: blok.otazka, odpoved: zapisObhajoby(blok, stav), odkaz, druh: 'obhajoba' });
  }
  async function prijmi() {
    if (stav.strana === null) return;
    zmen({ prijato: true });
    await tick();
    ukol?.focus();
  }
  async function obhaj() {
    if (stav.duvody.length < DUVODU) return;
    cerstve = true;
    zmen({ hotovo: true });
    await tick();
    oblast?.focus();
  }
  async function znovu() {
    stav = NOVA_OBHAJOBA;
    cerstve = false;
    if (uklada) {
      smazStavBloku(id);
      smazZapis(id);
    }
    await tick();
    document.getElementById(id)?.querySelector<HTMLElement>('input')?.focus();
  }
</script>

{#snippet duvod(d: { text: string; umi: string; slabina: string })}
  <li class="rozbor">
    <p class="rozbor__text">{@html radek(d.text)}</p>
    <dl class="rozbor__dvojice">
      <div><dt>Co umí</dt><dd>{@html radek(d.umi)}</dd></div>
      <div><dt>Kde má slabinu</dt><dd>{@html radek(d.slabina)}</dd></div>
    </dl>
  </li>
{/snippet}

{#snippet vazbaObhajoby()}
  {#if druha}
    <p class="blok__zpetna-titulek">Tvoje obhajoba strany „{druha.nazev}“</p>
    <ul class="rozbory">{#each stav.duvody as i (i)}{@render duvod(druha.duvody[i])}{/each}</ul>
    <details class="zbyle">
      <summary>A co umí zbylé tři?</summary>
      <ul class="rozbory">{#each zbyle as d (d.i)}{@render duvod(d)}{/each}</ul>
    </details>
  {/if}
{/snippet}

{#snippet pohybNazoru()}
  {#if stav.hotovo && stav.strana !== null}
    <div class="pohyb" data-cast="moznosti" in:odkryti={{ duration: cerstve ? 260 : 0 }}>
      <p class="pohyb__otazka" id={`${id}-pohyb`}>Na začátku stál tvůj názor u strany <strong class="blok__ruka">{blok.strany[stav.strana].nazev}</strong>. A teď?</p>
      <div class="moznosti moznosti--pohyb" role="radiogroup" aria-labelledby={`${id}-pohyb`}>
        {#each POHYBY as p (p.id)}
          <label class={['moznost', 'vystouple', stav.pohyb === p.id && 'vystouple--zvoleno moznost--zvolena']}>
            <input class="vizualne-skryte" type="radio" name={`${id}-pohyb`} value={p.id} checked={stav.pohyb === p.id} onchange={() => zmen({ pohyb: p.id as Pohyb })} />
            <span class="moznost__znak" aria-hidden="true">{stav.pohyb === p.id ? '✓' : ''}</span>
            <span>{p.text}</span>
          </label>
        {/each}
      </div>
      <div aria-live="polite">
        {#if stav.pohyb}{#each odstavce(blok.moznostiPohybu[stav.pohyb]) as o, i (i)}<p class="pohyb__vazba">{@html o}</p>{/each}{/if}
      </div>
    </div>
  {/if}
{/snippet}

{#snippet akce()}
  {#if !stav.prijato}
    <button class="blok__tl blok__tl--hlavni" type="button" onclick={prijmi} disabled={stav.strana === null}>Tohle si myslím</button>
  {:else if !stav.hotovo}
    <button class="blok__tl blok__tl--hlavni" type="button" onclick={obhaj} disabled={stav.duvody.length < DUVODU}>Postavit obhajobu</button>
  {:else}
    <BlokDal {dal} />
  {/if}
{/snippet}

<RamAktivity
  {id}
  obdobi={blok.obdobi}
  trida="obhajoba"
  nadtitulek={blok.nadtitulek ?? VYCHOZI_NADTITULKY.ObhajOpak}
  labelledby={`${id}-otazka`}
  vazba={stav.hotovo ? vazbaObhajoby : undefined}
  vazbaPopisek="Tvoje obhajoba"
  {cerstve}
  bind:vazbaPrvek={oblast}
  poVazbe={pohybNazoru}
  ulozeno={stav.hotovo ? (uklada ? 'Tvoje obhajoba je uložená v deníku.' : 'Tvoje obhajoba se nikam neukládá.') : undefined}
  znovu={stav.prijato ? znovu : undefined}
  hlavni={!stav.hotovo || dal ? akce : undefined}
>
  {#if blok.scena}
    {#each odstavce(blok.scena) as o, i (i)}<p class="blok__scena" data-cast="scena">{@html o}</p>{/each}
  {/if}
  <h3 class="t-h3 blok__otazka" id={`${id}-otazka`} data-cast="otazka">{@html radek(blok.otazka)}</h3>

  {#if !stav.prijato}
    <div class="moznosti" data-cast="moznosti" role="radiogroup" aria-label="Tvůj názor">
      {#each blok.strany as s, i (s.nazev)}
        <label class={['moznost', 'vystouple', stav.strana === i && 'vystouple--zvoleno moznost--zvolena']}>
          <input class="vizualne-skryte" type="radio" name={`${id}-strana`} value={i} checked={stav.strana === i} onchange={() => zmen({ strana: i })} />
          <span class="moznost__znak" aria-hidden="true">{stav.strana === i ? '✓' : ''}</span>
          <span>{@html radek(s.postoj)}</span>
        </label>
      {/each}
    </div>
  {:else if druha && !stav.hotovo}
    <div class="ukol" data-cast="moznosti" role="group" aria-labelledby={`${id}-ukol`} tabindex="-1" bind:this={ukol} in:odkryti>
      <p class="ukol__strana" id={`${id}-ukol`}><span class="ukol__popisek">Tvůj úkol: obhaj stranu</span> <strong>{druha.nazev}</strong></p>
      <p class="ukol__postoj">„{@html radek(druha.postoj)}“</p>
      {#each odstavce(blok.vyzva) as o, i (i)}<p class="ukol__vyzva">{@html o}</p>{/each}
      <div class="duvody">
        {#each druha.duvody as d, i (i)}
          <button
            type="button"
            class="blok__tl blok__tl--vedlejsi duvod"
            aria-pressed={stav.duvody.includes(i)}
            disabled={stav.duvody.length >= DUVODU && !stav.duvody.includes(i)}
            onclick={() => zmen({ duvody: prepniDuvod(stav.duvody, i) })}
          >{@html radek(d.text)}</button>
        {/each}
      </div>
      <p class="ukol__stav" aria-live="polite">{stavVyberu(stav.duvody.length)}</p>
    </div>
  {/if}
</RamAktivity>

<style>
  .moznosti { display: grid; gap: var(--s-3); max-width: 44rem; }
  @container (min-width: 560px) {
    .moznosti { grid-template-columns: 1fr 1fr; }
    .moznosti--pohyb { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  .moznost { display: flex; align-items: center; gap: var(--s-3); min-height: 56px; padding: var(--s-3) var(--s-4); border-radius: var(--r-ovladani); font-family: var(--font-serif); font-size: var(--fs-ovladani-l); line-height: 1.3; color: var(--ink); cursor: pointer; }
  .moznost:has(input:focus-visible) { outline: 2px solid var(--ink); outline-offset: 3px; }
  .moznost--zvolena { font-weight: 600; }
  .moznost__znak { flex: none; display: grid; place-items: center; width: 24px; height: 24px; border: 1.5px solid var(--tuzka); border-radius: 50%; font-family: var(--font-sans); font-size: 14px; color: var(--pero); }
  .moznost--zvolena .moznost__znak { border-color: var(--pero); }

  /* Úkol: cizí strana na vlastním listu, ať je vidět, že to není názor studenta. */
  .ukol { max-width: 44rem; padding: var(--s-4) var(--s-5) var(--s-4); background: var(--list); box-shadow: var(--lezi); border-top: 4px solid var(--p); }
  .ukol:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
  .ukol__strana { margin: 0; font-family: var(--font-sans); font-size: var(--fs-ovladani-l); }
  .ukol__popisek { color: var(--ink-2); }
  .ukol__postoj { margin: var(--s-1) 0 var(--s-3); font-family: var(--font-serif); font-size: var(--fs-text); line-height: 1.4; }
  .ukol__vyzva { margin: 0 0 var(--s-4); font-family: var(--font-serif); font-size: var(--fs-listek); line-height: 1.5; color: var(--ink-2); }
  .duvody { display: grid; gap: var(--s-2); }
  .duvod { justify-content: flex-start; min-width: 0; padding: var(--s-2) var(--s-4); font-weight: 500; text-align: left; }
  .duvod[aria-pressed='true'] { color: var(--pero); font-weight: 600; }
  .ukol__stav { margin: var(--s-3) 0 0; font-family: var(--font-sans); font-size: var(--fs-ovladani); color: var(--ink-2); }

  .rozbory { display: grid; gap: var(--s-4); margin: 0 0 var(--s-3); padding: 0; list-style: none; }
  .rozbor__text { margin: 0 0 var(--s-1); font-weight: 600; color: var(--ink); }
  .rozbor__dvojice { display: grid; gap: var(--s-2) var(--s-5); margin: 0; }
  @container (min-width: 560px) { .rozbor__dvojice { grid-template-columns: 1fr 1fr; } }
  .rozbor dt { font-family: var(--font-sans); font-size: var(--fs-popisek); font-weight: 600; color: var(--ink-2); }
  .rozbor dd { margin: 0; color: var(--ink); }
  .zbyle summary { display: inline-flex; align-items: center; min-height: 44px; font-family: var(--font-sans); font-size: var(--fs-ovladani); color: var(--ink-2); text-decoration: underline; text-decoration-color: var(--tuzka); text-underline-offset: 0.2em; cursor: pointer; }

  .pohyb { margin-top: var(--s-5); }
  .pohyb__otazka { margin: 0 0 var(--s-3); font-family: var(--font-serif); font-size: var(--fs-text); line-height: 1.4; }
  .pohyb__vazba { max-width: 44rem; margin: var(--s-4) 0 0; font-family: var(--font-serif); font-size: var(--fs-listek); line-height: 1.5; }
</style>
