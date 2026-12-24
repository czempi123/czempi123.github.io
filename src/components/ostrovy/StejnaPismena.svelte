<script lang="ts">
  // Stejná písmena: kresba na profilu Démokrita. Čtyři kartičky s písmeny, klepnutím na dvě se prohodí (šipkami se písmeno
  // posouvá). Pod nimi čekají tři slova s nápovědou; nalezené slovo dostane obrázek. Potom druhá část: tvar, pořadí a poloha.
  // Plátno je z HTML, protože písmena jsou tlačítka. Rám Kresba.svelte, logika a texty src/lib/pismena.ts. Nic se neukládá.
  // Použití v MDX: <StejnaPismena id="stejna-pismena" />
  import { tick } from 'svelte';
  import { flip } from 'svelte/animate';
  import Kresba from './Kresba.svelte';
  import { NADTITULKY_KRESEB, NAZVY_KRESEB } from '../../lib/kresby';
  import { delkaTokenu, omezenyPohyb } from '../../lib/pohyb';
  import { nezlomitelne } from '../../lib/sazba.js';
  import { POPIS_OTOCENI, POPIS_ROZDILU, ROZDILY, SLOVA, START, UVODNI, jeSlovo, popisPismen, prohod, type Slovo } from '../../lib/pismena';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 1 }: Props = $props();

  const NAZEV = NAZVY_KRESEB.StejnaPismena;
  let pohled = $state('pismena');
  let pismena = $state<string[]>([...START]);
  let nalezeno = $state<Slovo[]>([]);
  /** místo prvního vybraného písmena */
  let vybrano = $state<number | null>(null);
  let faze = $state<'slova' | 'rozdily'>('slova');
  let otoceno = $state(false);
  let popis = $state(UVODNI);
  let rada = $state<HTMLDivElement>();
  let panel = $state<HTMLDivElement>();
  let ted = $derived(jeSlovo(pismena));
  let vse = $derived(nalezeno.length === SLOVA.length);

  async function vymen(a: number, b: number) {
    const pismeno = pismena[a];
    pismena = prohod(pismena, a, b);
    vybrano = null;
    const s = jeSlovo(pismena);
    const novy = !!s && !nalezeno.includes(s);
    if (s && novy) nalezeno = [...nalezeno, s];
    popis = popisPismen(pismena, nalezeno, novy);
    // Fokus zůstane na písmeni, se kterým student hýbe.
    await tick();
    rada?.querySelector<HTMLButtonElement>(`[data-pismeno="${pismeno}"]`)?.focus({ preventScroll: true });
  }
  function klepni(i: number) {
    if (vybrano === null) vybrano = i;
    else if (vybrano === i) vybrano = null;
    else vymen(vybrano, i);
  }
  function klavesa(e: KeyboardEvent, i: number) {
    const kam = e.key === 'ArrowLeft' ? i - 1 : e.key === 'ArrowRight' ? i + 1 : -1;
    if (kam < 0 || kam >= pismena.length) return;
    e.preventDefault();
    vymen(i, kam);
  }

  async function rozdily() {
    faze = 'rozdily';
    otoceno = false;
    popis = POPIS_ROZDILU;
    await tick();
    panel?.querySelector('button')?.focus({ preventScroll: true });
  }
  function otoc() {
    otoceno = !otoceno;
    popis = otoceno ? POPIS_OTOCENI : POPIS_ROZDILU;
  }
  async function odZacatku() {
    faze = 'slova';
    pismena = [...START];
    nalezeno = [];
    vybrano = null;
    popis = UVODNI;
    await tick();
    rada?.querySelector('button')?.focus({ preventScroll: true });
  }
  const trvani = () => (omezenyPohyb() ? 0 : delkaTokenu('--d-presun', 320));
</script>

{#snippet obrazek(s: Slovo)}
  <svg class="slovo__obraz" viewBox="0 0 80 48" aria-hidden="true">
    {#if s === 'kost'}
      <path class="svetla" d="M24,20 Q14,20 13,13 Q15,5 23,9 Q27,2 33,8 Q36,14 32,18 L51,26 Q53,21 60,23 Q67,27 62,32 Q67,39 58,41 Q50,41 48,34 L29,25 Q28,28 24,20 Z" transform="rotate(-8 40 24)" />
    {:else if s === 'skot'}
      <path class="tmava" d="M24,12 Q13,11 13,1 Q19,7 28,7 Z M56,12 Q67,11 67,1 Q61,7 52,7 Z" />
      <path class="hneda" d="M26,13 Q15,10 9,17 Q15,24 25,21 Z M54,13 Q65,10 71,17 Q65,24 55,21 Z M26,8 Q40,3 54,8 Q57,22 51,32 L29,32 Q23,22 26,8 Z" />
      <path class="svetla" d="M36,5 Q40,4 44,5 L43,28 L37,28 Z M29,31 Q40,26 51,31 Q54,45 40,46 Q26,45 29,31 Z" />
      <path class="tma" d="M33,17 a2,2 0 1 0 .1,0 Z M47,17 a2,2 0 1 0 .1,0 Z M35,36 a1.8,2.2 0 1 0 .1,0 Z M45,36 a1.8,2.2 0 1 0 .1,0 Z" />
    {:else}
      <path class="voda" d="M8,2 Q20,18 34,24 Q32,36 36,48 L50,48 Q44,34 49,25 Q64,20 74,4 L64,1 Q55,13 42,16 Q26,12 19,0 Z" />
      <path class="vlnky" d="M19,8 Q26,17 36,20 M66,7 Q58,17 46,21 M41,27 Q39,36 43,45" />
    {/if}
  </svg>
{/snippet}

<div class="pismena" data-faze={faze}>
  <Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.StejnaPismena} nazev={NAZEV} pohledy={[{ id: 'pismena', nazev: NAZEV }]} bind:pohled {popis} maPohyb={false}>
    {#snippet platno()}
      {#if faze === 'slova'}
        <div class="rada" class:rada--slovo={!!ted} bind:this={rada}>
          {#each pismena as p, i (p)}
            <div class="rada__misto" animate:flip={{ duration: trvani }}>
              <button type="button" class="pismeno" data-pismeno={p} aria-pressed={vybrano === i} aria-label="{p}, {i + 1}. místo" onclick={() => klepni(i)} onkeydown={(e) => klavesa(e, i)}>{p}</button>
            </div>
          {/each}
        </div>
        <ul class="slova">
          {#each SLOVA as s (s.id)}
            {@const mam = nalezeno.includes(s.id)}
            <li class="slovo" class:slovo--mam={mam} class:slovo--ted={ted === s.id} data-slovo={s.id}>
              {#if mam}{@render obrazek(s.id)}<strong>{s.id}</strong>{:else}<span class="slovo__napoveda">{nezlomitelne(s.napoveda)}</span>{/if}
            </li>
          {/each}
        </ul>
      {:else}
        <ul class="rozdily">
          {#each ROZDILY as r (r.id)}
            <li class="rozdil">
              <span class="rozdil__nazev">{r.nazev}</span>
              <span class="rozdil__par">
                {#if r.id === 'poloha'}
                  <span class="znak znak--tisk">{r.vlevo}</span><span class="rozdil__ne" aria-hidden="true">{otoceno ? '≠' : '='}</span><span class="vizualne-skryte">{otoceno ? 'otočené je p' : 'a totéž d'}</span>
                  <span class="znak znak--tisk znak--toci" class:znak--otoceny={otoceno} aria-hidden="true">{r.vlevo}</span>
                {:else}
                  <span class="znak">{r.vlevo}</span><span class="rozdil__ne" aria-hidden="true">≠</span><span class="vizualne-skryte">není</span><span class="znak">{r.vpravo}</span>
                {/if}
              </span>
            </li>
          {/each}
        </ul>
      {/if}
    {/snippet}

    {#snippet ovladani()}
      {#if vse || faze === 'rozdily'}
        <div class="blok__akce" bind:this={panel}>
          {#if faze === 'slova'}
            <button type="button" class="blok__tl blok__tl--hlavni" onclick={rozdily}>Čím se atomy liší</button>
          {:else}
            <button type="button" class="blok__tl blok__tl--hlavni" onclick={otoc}>{otoceno ? 'Otočit zpátky' : 'Otočit písmeno'}</button>
          {/if}
          <button type="button" class="blok__tl blok__tl--tiche" onclick={odZacatku}>Od začátku</button>
        </div>
      {:else}
        <p class="pismena__stav">Nalezeno {nalezeno.length} ze 3</p>
      {/if}
    {/snippet}
  </Kresba>
</div>

<style>
  .pismena { max-width: 640px; margin: var(--s-7) auto var(--s-6); }
  .pismena :global(.kresba) { max-width: none; margin: 0; }
  .pismena :global(.kresba__popis) { min-height: 6em; }
  @media (min-width: 700px) { .pismena :global(.kresba__popis) { min-height: 4.5em; } }

  .rada { display: grid; grid-template-columns: repeat(4, minmax(0, 88px)); justify-content: center; gap: var(--s-3); padding: var(--s-4) 0 var(--s-5); }
  .pismeno {
    display: grid; place-items: center; width: 100%; aspect-ratio: 4 / 5; min-height: var(--dotyk); padding: 0;
    border: 0; border-radius: 3px; background: var(--plocha); box-shadow: var(--vyst);
    font: 600 clamp(38px, 11vw, 56px) / 1 var(--font-titul); color: var(--ink); cursor: pointer; touch-action: manipulation;
    transition: transform var(--d-stisk) var(--k-stisk);
  }
  @media (hover: hover) { .pismeno:hover { box-shadow: var(--zved); } }
  .pismeno[aria-pressed='true'] { box-shadow: var(--vtla); color: var(--pero); transform: translateY(-5px); }
  .pismeno:focus-visible { outline: 2px solid var(--ink); outline-offset: 4px; }
  .rada--slovo .pismeno { color: var(--p); }

  .slova, .rozdily { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--s-2); }
  .slovo { display: grid; align-content: center; justify-items: center; gap: var(--s-1); min-height: 104px; margin: 0; padding: var(--s-2); border: 1px dashed var(--tuzka); font-family: var(--font-sans); font-size: var(--fs-drobny); line-height: 1.35; text-align: center; color: var(--ink-2); }
  .slovo--mam { border-color: transparent; background: var(--list); box-shadow: var(--lezi-tlak); }
  .slovo--ted { outline: 2px solid var(--p); }
  .slovo strong { font: 600 var(--fs-titulek) / 1.1 var(--font-titul); color: var(--ink); }
  .slovo__obraz { width: min(100%, 92px); height: auto; }
  .svetla { fill: var(--k-svetlo); stroke: var(--tuzka); stroke-width: 1; }
  .hneda { fill: var(--k-stin); }
  .tmava { fill: var(--tuzka); }
  .tma { fill: rgb(36 33 29); }
  .voda { fill: color-mix(in srgb, #4F8FB0 78%, var(--k-stin)); }
  .vlnky { fill: none; stroke: var(--na-papiru); stroke-width: 1.6; stroke-linecap: round; }

  .rozdily { padding: var(--s-4) 0; }
  .rozdil { display: grid; justify-items: center; align-content: start; gap: var(--s-3); margin: 0; }
  .rozdil__nazev { font: 600 var(--fs-ovladani) / 1.3 var(--font-sans); color: var(--ink); }
  .rozdil__par { position: relative; display: flex; align-items: center; justify-content: center; gap: var(--s-2); min-height: 72px; }
  .rozdil__ne { font-family: var(--font-sans); color: var(--ink-2); }
  .znak { font: 600 clamp(26px, 7.4vw, 50px) / 1 var(--font-titul); color: var(--p); }
  /* Bezpatkové d je po otočení přesně p. */
  .znak--tisk { font-family: var(--font-sans); }
  .znak--toci { display: inline-block; color: var(--pero); transform-origin: 50% 60%; transition: transform var(--d-presun) var(--k-papir); }
  .znak--otoceny { transform: rotate(180deg); }
  /* Na telefonu jsou dvojice pod sebou, ať mají místo. */
  @media (max-width: 599px) {
    .rozdily { grid-template-columns: minmax(0, 1fr); gap: 0; padding: 0; }
    .rozdil { grid-template-columns: 5.5em minmax(0, 1fr); align-items: center; justify-items: start; }
    .rozdil + .rozdil { border-top: 1px dashed var(--tuzka); }
    .znak { font-size: 38px; }
  }
  .pismena__stav { margin: 0; font: 600 var(--fs-ovladani) / var(--lh-ovladani) var(--font-sans); color: var(--ink-2); }
</style>
