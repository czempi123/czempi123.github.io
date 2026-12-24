<script lang="ts">
  // Průvodce atlasem (/pruvodce/): nejdřív představení, potom ukázka, ve které si student všechno vyzkouší.
  // 1 Agora (co to je a pro koho), 2 Co tu najdeš (mozaika pěti částí, každá vede na svou stránku). Ukázka: 3 Otázka (odpoví dřív než Sókratés), 4 Lidé a doby
  // (přepíná tři lidi a s nimi barvu stránky), 5 Mapa a čas (posouvá rok a vidí, kdo žije), 6 Můj deník (jeho odpověď už
  // v něm leží). 7 Kudy dál. Texty: src/lib/pruvodce.ts.
  // Použití: src/pages/pruvodce.astro. Ukládá odpověď do deníku (ID_ZAPISU) a příznak KLIC_PRUVODCE.
  import { onMount, tick } from 'svelte';
  import { stavBloku, ulozStavBloku, ulozZapis } from '../../lib/denik';
  import { nezlomitelne } from '../../lib/sazba.js';
  import { rok as rokText } from '../../lib/casy';
  import { naAstro, zAstro, obdobiProRok } from '../../lib/cas-mapy';
  import { POLE } from '../../lib/svety';
  import {
    ADRESA, CASTI, ID_ZAPISU, JMEN_NEJVYS, KLIC_PRUVODCE, OTAZKA_ZAPISU, PRAVIDLA, PREDSTAVENI, ROKY, ROK_NA_ZACATKU, UKAZKA, VOLBY, ZASTAVENI,
    jeVolba, textZapisu, zastaveniZKotvy, type Volba,
  } from '../../lib/pruvodce';

  interface Vystrizek { soubor: string; sirka: number; vyska: number }
  interface Props {
    sokrates: Vystrizek;
    tvareDob: { jmeno: string; svet: 1 | 2 | 3; vystrizek: Vystrizek }[];
    dilky: { otazky: string[]; lide: Vystrizek[]; cesta: Vystrizek; mapa: { sirka: number; vyska: number; pevnina: string; mista: { nazev: string; xy: [number, number] }[] } };
    jini: { osoba: string; jmeno: string; svet: 1 | 2 | 3; titul: string; kdy: string; text: string; citat?: string; href: string; vystrizek: Vystrizek }[];
    lide: { id: string; jmeno: string; od: number; do: number; href: string; vystrizek?: Vystrizek }[];
    obdobi: { id: number; okno: { od: number; do: number } }[];
    cesta: { href: string; nazev: string; minut?: number };
  }
  let { sokrates, tvareDob, dilky, jini, lide, obdobi, cesta }: Props = $props();

  let krok = $state(0);
  let volba = $state<Volba | null>(null);
  let duvod = $state('');
  let kdo = $state(0);
  let rok = $state(ROK_NA_ZACATKU);
  let koren: HTMLElement;
  let nadpis = $state<HTMLElement>();

  // Rozvržení scény podle zastavení (třída scena--…).
  const ROZVRZENI = ['doby', 'casti', 'postava', 'postava', 'tvare', 'denik', 'smery'];
  const PRIBEH = nezlomitelne('Představ si athénské vězení roku 399 př. n. l. Soud tě poslal na smrt, i když podle tebe jsi nic špatného neudělal. Přátelé mají připravené peníze, loď a úkryt. Stačí dnes v noci vyjít ze dveří.');
  const jiny = $derived(jini[kdo]);
  // Napřed lidé s výstřižkem: jejich tváře stojí vedle.
  const zijici = $derived(lide.filter((o) => rok >= o.od && rok <= o.do).sort((a, b) => Number(!!b.vystrizek) - Number(!!a.vystrizek)));
  const tvare = $derived(zijici.filter((o) => o.vystrizek).slice(0, 3));
  const dobaRoku = $derived(obdobiProRok(obdobi, rok));
  const svet = $derived(krok === 2 ? '1' : krok === 3 ? String(jiny.svet) : krok === 4 ? String(dobaRoku) : krok === 5 ? 'tvuj' : '0');

  // Barva stránky podle zastavení: atribut data-svet na <html> jako na Domů, nová barva se rozlije z tečky zastavení.
  let hotovo = false;
  $effect(() => {
    const novy = svet;
    const html = document.documentElement;
    if (html.dataset.svet === novy) { hotovo = true; return; }
    const klid = html.hasAttribute('data-klidny') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    koren.querySelectorAll('.rozliv').forEach((e) => e.remove());
    koren.style.backgroundColor = '';
    if (hotovo && !klid) {
      const tecka = koren.querySelector('[aria-current="step"]')?.getBoundingClientRect();
      koren.style.backgroundColor = getComputedStyle(koren).backgroundColor;
      const rozliv = document.createElement('div');
      rozliv.className = 'rozliv';
      rozliv.style.setProperty('--x', `${(tecka?.left ?? 0) + 8}px`);
      rozliv.addEventListener('animationend', () => { rozliv.remove(); koren.style.backgroundColor = ''; });
      koren.prepend(rozliv);
    }
    hotovo = true;
    html.dataset.svet = novy;
    const barva = novy === '0' ? getComputedStyle(html).getPropertyValue('--papir').trim() : POLE[novy === 'tvuj' ? 'tvuj' : Number(novy)];
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', barva));
  });

  onMount(() => {
    try { localStorage.setItem(KLIC_PRUVODCE, '1'); } catch { /* úložiště nedostupné: Domů průvodce nabídne znovu */ }
    const s = stavBloku<{ volba?: unknown; duvod?: unknown }>(ID_ZAPISU);
    if (jeVolba(s?.volba)) volba = s.volba;
    if (typeof s?.duvod === 'string') duvod = s.duvod;
    krok = zastaveniZKotvy(location.hash);
  });

  const cely = (j: Props['jini'][number]) => (j.citat ? `${j.text} „${j.citat}“` : j.text);
  function uloz() {
    if (!volba) return;
    ulozStavBloku(ID_ZAPISU, { volba, duvod });
    ulozZapis({ id: ID_ZAPISU, otazka: OTAZKA_ZAPISU, odpoved: textZapisu(volba, duvod), odkaz: ADRESA, druh: 'volba' });
  }
  function odpovez(v: Volba) {
    volba = v;
    uloz();
  }
  async function jdi(i: number) {
    krok = i;
    // Zastavení drží v adrese, aby se student od filozofa vrátil tam, kde skončil; Zpět z průvodce vede ven, ne po zastaveních.
    history.replaceState(history.state, '', i ? `#${i + 1}` : location.pathname);
    await tick();
    scrollTo({ top: 0, behavior: 'instant' });
    nadpis?.focus({ preventScroll: true });
  }
</script>

{#snippet obraz(v: Vystrizek, trida: string)}
  <img class={trida} src={`/${v.soubor}`} alt="" width={v.sirka} height={v.vyska} />
{/snippet}
{#snippet dal(text: string)}
  <button class="tl" type="button" onclick={() => jdi(krok + 1)}>{text}<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M4 10h12m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" /></svg></button>
{/snippet}
{#snippet preskoc()}
  <button class="preskoc" type="button" onclick={() => jdi(ZASTAVENI.length - 1)}>Přeskočit průvodce</button>
{/snippet}
<!-- Text, který se kliknutím mění, drží výšku nejdelší podoby: obrazovka pod ním neposkočí. -->
{#snippet mira(texty: string[])}
  {#each texty as t (t)}<p class="vypraveni mira" aria-hidden="true">{t}</p>{/each}
{/snippet}
{#snippet pravidlo(i: number)}
  <p class="pravidlo"><span>{PRAVIDLA[i]}</span></p>
{/snippet}

<section class="pruvodce" class:pruvodce--list={svet === '0'} aria-label="Průvodce atlasem" bind:this={koren}>
  <div class="scena stranka scena--{ROZVRZENI[krok]}">
    {#if krok === 0}
      <div class="text">
        <p class="nad">Jak to tu chodí · asi tři minuty</p>
        <h1 bind:this={nadpis} tabindex="-1">Vítej v&nbsp;Agoře.</h1>
        {#each PREDSTAVENI as t (t)}<p class="vypraveni">{nezlomitelne(t)}</p>{/each}
        <div class="akce">{@render dal('Co tu najdeš')}{@render preskoc()}</div>
      </div>
      <ul class="doby" aria-label="Lidé ze tří dob">
        {#each tvareDob as t (t.jmeno)}<li class="svet-{t.svet}">{@render obraz(t.vystrizek, 'z-doby')}<span>{t.jmeno}</span></li>{/each}
      </ul>
    {:else if krok === 1}
      <div class="text">
        <p class="nad">Pět částí Agory</p>
        <h1 bind:this={nadpis} tabindex="-1">Co tu najdeš.</h1>
      </div>
      <ul class="casti">
        {#each CASTI as c (c.id)}
          <li class="dilek dilek--{c.id}" class:svet-1={c.id === 'cesty'} class:svet-2={c.id === 'mapa'} class:svet-3={c.id === 'lide'} class:svet-tvuj={c.id === 'denik'}>
            <a href={c.href}><b>{c.nazev}</b><span>{nezlomitelne(c.text)}</span></a>
            <div class="vyjev" aria-hidden="true">
              {#if c.id === 'otazky'}
                {#each dilky.otazky as o (o)}<p class="prouzek">{o}</p>{/each}
              {:else if c.id === 'lide'}
                {#each dilky.lide as v (v.soubor)}{@render obraz(v, '')}{/each}
              {:else if c.id === 'cesty'}
                <svg viewBox="0 0 300 90" class="kroky"><path d="M8 74C60 74 60 22 112 22S168 62 216 62 262 30 292 16" />{#each [[8, 74], [60, 48], [112, 22], [166, 45], [216, 62]] as [x, y], i (x)}<circle cx={x} cy={y} r={i < 2 ? 8 : 6} class:hotovy={i < 2} />{/each}</svg>
                {@render obraz(dilky.cesta, '')}
              {:else if c.id === 'mapa'}
                <svg viewBox="0 0 {dilky.mapa.sirka} {dilky.mapa.vyska}" preserveAspectRatio="xMidYMid slice"><path d={dilky.mapa.pevnina} />{#each dilky.mapa.mista as m (m.nazev)}<circle cx={m.xy[0]} cy={m.xy[1]} r="7" /><text x={m.xy[0] + 13} y={m.xy[1] + 6}>{m.nazev}</text>{/each}</svg>
              {:else}
                <p class="listek ruka-studenta">Možná jo.<br />Ale proč?</p>
              {/if}
            </div>
          </li>
        {/each}
      </ul>
      <div class="text text--dal">
        <p class="vypraveni">{nezlomitelne('Nejlíp je to vidět na příkladu. Čeká tě jedna noc ve vězení a jedno rozhodnutí.')}</p>
        <div class="akce">{@render dal('Ukázat na příkladu')}{@render preskoc()}</div>
      </div>
    {:else if krok === UKAZKA}
      <div class="text">
        <p class="nad">Ukázka: odpověz dřív než Sókratés</p>
        <h1 bind:this={nadpis} tabindex="-1">Utečeš?</h1>
        <div class="stoh" aria-live="polite">
          {@render mira([PRIBEH])}
          <p class="vypraveni">{volba ? nezlomitelne(VOLBY[volba].odpoved) : PRIBEH}</p>
        </div>
        <div class="akce" role="group" aria-label="Tvoje odpověď">
          {#each Object.entries(VOLBY) as [id, v] (id)}
            <button class="tl tl--volba" type="button" aria-pressed={volba === id} onclick={() => odpovez(id as Volba)}>{v.text}</button>
          {/each}
        </div>
        {#if volba}{@render pravidlo(0)}{/if}
        <div class="akce">{#if volba}{@render dal('Co udělali jiní')}{/if}{@render preskoc()}</div>
      </div>
      {@render obraz(sokrates, 'postava')}
    {:else if krok === 3}
      <div class="text">
        <fieldset class="kdo">
          <legend class="nad">Před podobnou volbou stáli i jiní</legend>
          {#each jini as j, i (j.osoba)}
            <label><input type="radio" name="pruvodce-kdo" value={i} bind:group={kdo} /><span>{j.jmeno}</span></label>
          {/each}
        </fieldset>
        <div aria-live="polite">
          <h1 bind:this={nadpis} tabindex="-1">{jiny.titul}</h1>
          <p class="kdy">{jiny.jmeno} · {jiny.kdy}</p>
          <div class="stoh">
            {@render mira(jini.map(cely))}
            <p class="vypraveni">{cely(jiny)}</p>
          </div>
        </div>
        {@render pravidlo(1)}
        <div class="akce">{@render dal('Kdo žil kdy')}<a class="tl tl--obrys" href={jiny.href}>Celý příběh<span class="vizualne-skryte">: {jiny.jmeno}</span></a>{@render preskoc()}</div>
      </div>
      {#key jiny.osoba}{@render obraz(jiny.vystrizek, `postava postava--${jiny.osoba}`)}{/key}
    {:else if krok === 4}
      <div class="text">
        <p class="nad">Posuň rok a sleduj, kdo přichází a kdo odchází</p>
        <h1 class="rok" bind:this={nadpis} tabindex="-1">{rokText(rok)}</h1>
        <label class="posuvnik">
          <span class="vizualne-skryte">Rok</span>
          <input type="range" min={naAstro(ROKY[0])} max={naAstro(ROKY[1])} value={naAstro(rok)} aria-valuetext={rokText(rok)} oninput={(e) => { rok = zAstro(Number(e.currentTarget.value)); }} />
        </label>
        <div class="zijici">
          {#if zijici.length}
            <p class="kdy">Právě žijí</p>
            <ul>{#each zijici.slice(0, JMEN_NEJVYS) as o (o.id)}<li><a href={o.href}>{o.jmeno}</a></li>{/each}{#if zijici.length > JMEN_NEJVYS}<li class="dalsi">a ještě {zijici.length - JMEN_NEJVYS}</li>{/if}</ul>
          {:else}
            <p class="kdy">V tomhle roce nežije nikdo, koho atlas zná.</p>
          {/if}
        </div>
        {@render pravidlo(2)}
        <div class="akce">{@render dal('Kam se ukládá, co napíšu')}<a class="tl tl--obrys" href={`/mapa/?rok=${rok}`}>Otevřít mapu<span class="vizualne-skryte"> v tomhle roce</span></a>{@render preskoc()}</div>
      </div>
      <div class="tvare" aria-hidden="true">
        {#each tvare as o (o.id)}{@render obraz(o.vystrizek!, 'tvar')}{/each}
      </div>
    {:else if krok === 5}
      <div class="text">
        <p class="nad">Zůstává v tomhle prohlížeči</p>
        <h1 bind:this={nadpis} tabindex="-1">Tvůj deník.</h1>
        <p class="vypraveni">{volba
          ? nezlomitelne('Tvoje první odpověď už v něm leží. Přibudou k ní další a časem se můžeš podívat, jestli pořád platí.')
          : nezlomitelne('Ukládá se do něj, co v atlasu odpovíš a napíšeš. Časem se můžeš podívat, jestli to pořád platí.')}</p>
        {@render pravidlo(3)}
        <div class="akce">{@render dal('Kudy dál')}<a class="tl tl--obrys" href="/denik/">Otevřít deník</a></div>
      </div>
      <div class="stranka-deniku">
        {#if volba}
          <p class="otazka">{nezlomitelne(OTAZKA_ZAPISU)}</p>
          <p class="ruka-studenta zapis">{VOLBY[volba].text}</p>
          <label class="proc" for="pruvodce-duvod">Proč? Stačí jedna věta.</label>
          <textarea id="pruvodce-duvod" class="blok__pole blok__pole--kratke" rows="3" maxlength="400" bind:value={duvod} oninput={uloz}></textarea>
          <p class="stav" aria-live="polite">{duvod.trim() ? 'Uloženo v deníku' : ''}</p>
        {:else}
          <p class="otazka">{nezlomitelne(OTAZKA_ZAPISU)}</p>
          <p class="prazdno">Tady zatím nic není.</p>
          <button class="tl" type="button" onclick={() => jdi(UKAZKA)}>Odpovědět na první otázku</button>
        {/if}
      </div>
    {:else}
      <div class="text">
        <p class="nad">Průvodce tady končí</p>
        <h1 bind:this={nadpis} tabindex="-1">Kudy dál?</h1>
        <p class="vypraveni">{nezlomitelne('Pořadí je na tobě. K průvodci se vrátíš odkazem Jak to tu chodí dole na každé stránce.')}</p>
      </div>
      <ul class="smery">
        <li><a class="smer smer--hlavni" href={cesta.href}><b>Vydat se na první cestu</b><span>{cesta.nazev}{#if cesta.minut}{' '}Asi {cesta.minut}&nbsp;minut.{/if}</span></a></li>
        <li><a class="smer" href="/otazky/"><b>Vybrat si otázku</b><span>Deset velkých otázek. Začni tou, která tě zaujme.</span></a></li>
        <li><a class="smer" href="/lide/"><b>Potkat filozofa</b><span>Jejich životy, přátelství a spory.</span></a></li>
        <li><a class="smer" href="/mapa/"><b>Rozložit mapu</b><span>Kdo žil kdy, kde a s kým.</span></a></li>
        <li class="ucitel"><a href="/hodina/vzory/">Učím a hledám hotovou hodinu</a></li>
      </ul>
    {/if}
  </div>
  <nav class="zastaveni" aria-label="Zastavení průvodce">
    <div class="svet-ornament" aria-hidden="true"></div>
    <ol class="stranka">
      {#each ZASTAVENI as z, i (z)}
        <li><button type="button" aria-current={i === krok ? 'step' : undefined} onclick={() => jdi(i)}><span>{z}</span></button></li>
      {/each}
    </ol>
  </nav>
</section>

<style>
  .pruvodce {
    position: relative; isolation: isolate; overflow: hidden; display: grid; grid-template-rows: 1fr auto;
    min-height: max(460px, calc(100svh - var(--hlavicka)));
    /* Mezera mezi řádky a velikost písma se řídí i výškou okna: každá obrazovka se na počítači od 600 px výšky vejde celá. */
    --m: clamp(10px, 2.2svh, 24px); --pismo: clamp(17px, min(1.6vw, 2.8svh), 23px); background: var(--zrno-pole) var(--pole); color: var(--na);
  }
  .pruvodce--list { background-image: var(--zrno); }
  /* Bez přechodu: pravidlo omezeného pohybu v global.css dává všemu přechod 0,01 ms a odsazení předchozí scény by na snímek zůstalo. */
  .scena, .text, h1, .stoh, .akce { transition-property: none; }
  .scena { position: relative; display: grid; align-items: center; width: 100%; }
  .text { position: relative; z-index: 2; min-width: 0; padding-block: var(--m); }
  .text p { margin: 0; }
  .nad, .kdy { font: 600 var(--fs-maly) / 1.4 var(--font-sans); color: var(--na2); }
  h1 { width: max-content; max-width: 100%; margin: .14em 0 0 -.03em; font-size: clamp(56px, min(10vw, 15svh), 160px); line-height: .92; letter-spacing: -.035em; color: var(--na); outline: none; }
  .kdo + div h1 { margin-top: .2em; }
  h1.rok { font-size: clamp(46px, min(8vw, 14svh), 124px); font-variant-numeric: lining-nums tabular-nums; }
  .text .vypraveni { max-width: 36rem; margin-top: var(--m); font-size: var(--pismo); line-height: 1.4; text-wrap: pretty; }
  .stoh { display: grid; align-items: start; }
  .stoh > * { grid-area: 1 / 1; }
  .mira { visibility: hidden; }
  .akce { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-3); min-height: 52px; margin-top: var(--m); }

  .tl {
    display: inline-flex; align-items: center; justify-content: center; gap: var(--s-2); min-height: 52px; padding: 0 24px; border: 0; border-radius: 0;
    background: var(--kus); color: var(--nakus); font: 600 var(--fs-ovladani-l) / 1.2 var(--font-sans); text-decoration: none; cursor: pointer;
    transition: translate 250ms cubic-bezier(.22, 1, .36, 1);
  }
  .tl--obrys, .tl--volba { background: transparent; box-shadow: inset 0 0 0 2px var(--na); color: var(--na); }
  .tl--volba { min-width: 132px; }
  .tl--volba[aria-pressed='true'] { background: var(--kus); box-shadow: none; color: var(--nakus); }
  @media (hover: hover) { .tl:hover { translate: 0 -3px; } }
  .preskoc { min-height: var(--dotyk); padding: 0 var(--s-2); border: 0; background: none; color: var(--na); font: 500 var(--fs-maly) / 1.3 var(--font-sans); text-decoration: underline; text-underline-offset: 5px; cursor: pointer; }
  .pruvodce :is(a, .tl, .preskoc):focus-visible { outline: 3px solid var(--na); outline-offset: 3px; }

  /* Pravidlo atlasu: proužek papíru přilepený přes výstřižek, jeden na každém zastavení. Leží mimo tok textu. */
  .text .pravidlo { position: absolute; z-index: 3; right: var(--s-6); bottom: var(--s-5); rotate: calc(-1.4deg * var(--natoceni)); filter: drop-shadow(0 6px 10px rgb(0 0 0 / .3)); }
  .scena--denik .text .pravidlo { position: static; margin-top: var(--m); filter: none; }
  .pravidlo span { display: inline-block; padding: 9px 18px 11px; background: var(--vystr); color: var(--na-vystr); clip-path: var(--strih-2); font-size: clamp(20px, 2vw, 28px); font-weight: 500; line-height: 1.2; }

  .postava { position: absolute; z-index: 1; right: var(--s-6); bottom: -4svh; width: auto; max-width: 44%; height: min(100%, 820px); object-fit: contain; object-position: 100% 100%; pointer-events: none; filter: drop-shadow(0 2px 1px rgb(0 0 0 / .22)) drop-shadow(0 14px 16px rgb(0 0 0 / .26)); }

  .kdo { display: flex; flex-wrap: wrap; gap: var(--s-2); min-width: 0; margin: 0 0 var(--m); padding: 0; border: 0; }
  .kdo legend { margin-bottom: 6px; padding: 0; }
  .kdo label { position: relative; }
  .kdo input { position: absolute; inset: 0; z-index: 1; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
  .kdo span { display: flex; align-items: center; min-height: var(--dotyk); padding: 0 16px; box-shadow: inset 0 0 0 1.5px var(--na); font: 600 var(--fs-ovladani) / 1.2 var(--font-sans); }
  .kdo :checked + span { background: var(--kus); box-shadow: none; color: var(--nakus); }
  .kdo :focus-visible + span { outline: 3px solid var(--na); outline-offset: 3px; }
  .text .kdy { margin-top: calc(var(--m) * .7); }
  .text .kdy + .stoh .vypraveni { margin-top: calc(var(--m) * .5); }

  .posuvnik { display: block; max-width: 36rem; margin-top: calc(var(--m) * .6); }
  .posuvnik input { display: block; width: 100%; height: 44px; margin: 0; background: transparent; appearance: none; cursor: ew-resize; }
  .posuvnik input::-webkit-slider-runnable-track { height: 3px; background: var(--na); }
  .posuvnik input::-moz-range-track { height: 3px; background: var(--na); }
  .posuvnik input::-webkit-slider-thumb { width: 30px; height: 30px; margin-top: -13.5px; border: 0; border-radius: 50%; background: var(--kus); box-shadow: 0 0 0 3px var(--pole), 0 0 0 5px var(--na); appearance: none; }
  .posuvnik input::-moz-range-thumb { width: 30px; height: 30px; border: 0; border-radius: 50%; background: var(--kus); box-shadow: 0 0 0 3px var(--pole), 0 0 0 5px var(--na); }
  .posuvnik input:focus-visible { outline: 3px solid var(--na); outline-offset: 3px; }
  /* Výška drží, ať tlačítka pod seznamem při posouvání neskáčou. */
  .zijici { max-width: 40rem; min-height: 158px; }
  .zijici ul { display: flex; flex-wrap: wrap; gap: 6px; margin: var(--s-2) 0 0; padding: 0; list-style: none; }
  .zijici a { display: flex; align-items: center; min-height: 36px; padding: 0 12px; box-shadow: inset 0 0 0 1.5px var(--na); color: var(--na); font: 600 var(--fs-maly) / 1.2 var(--font-sans); text-decoration: none; }
  @media (hover: hover) { .zijici a:hover { background: var(--kus); color: var(--nakus); } }
  .tvare { position: absolute; z-index: 1; right: var(--s-6); bottom: 0; display: flex; align-items: flex-end; justify-content: flex-end; width: 40%; height: 100%; pointer-events: none; }
  .tvar { flex: 0 1 auto; width: auto; min-width: 0; max-width: 62%; height: auto; max-height: 62svh; margin: 0 0 -8px -5%; object-fit: contain; object-position: 50% 100%; filter: drop-shadow(0 2px 1px rgb(0 0 0 / .22)) drop-shadow(0 10px 12px rgb(0 0 0 / .26)); }

  .tvar:only-child { max-width: 90%; }
  .dalsi { display: flex; align-items: center; min-height: 36px; padding: 0 6px; font: 500 var(--fs-maly) / 1.2 var(--font-sans); color: var(--na2); }

  /* List deníku: neutrální papír na inkoustovém poli, odpověď studentovým perem. */
  .stranka-deniku { position: relative; z-index: 2; min-width: 0; margin-block: var(--m); padding: clamp(20px, 4svh, 48px) var(--s-6) var(--m) calc(var(--s-6) + 28px); background: var(--list) linear-gradient(90deg, transparent 33px, color-mix(in srgb, var(--cervena-tuzka) 45%, transparent) 33px 34.5px, transparent 34.5px); color: var(--ink); clip-path: var(--strih-1); rotate: calc(1.2deg * var(--natoceni)); }
  .stranka-deniku p { margin: 0; }
  .otazka { font-size: var(--fs-titulek); line-height: 1.25; }
  .stranka-deniku .zapis { margin-top: var(--s-3); color: var(--pero); font-size: clamp(30px, 3vw, 42px); line-height: 1.3; }
  .proc { display: block; margin: var(--s-4) 0 var(--s-3); font: 500 var(--fs-ovladani) / 1.4 var(--font-sans); color: var(--ink-2); }
  .stranka-deniku textarea { margin: 0; }
  .stranka-deniku textarea:focus-visible { outline-color: var(--ink); }
  .stranka-deniku .stav { min-height: 1.5em; margin-top: var(--s-2); font: 500 var(--fs-maly) / 1.5 var(--font-sans); color: var(--ink-2); }
  .prazdno { padding-block: var(--s-4); color: var(--ink-2); }
  .stranka-deniku .tl { background: var(--ink); color: var(--na-inkoustu); }
  .stranka-deniku .tl:focus-visible { outline-color: var(--ink); }

  .smery { position: relative; z-index: 2; display: grid; gap: var(--s-3); margin: 0; padding: var(--m) 0; list-style: none; }
  .smer { display: flex; flex-direction: column; justify-content: flex-end; gap: 6px; height: 100%; padding: 18px 20px; background: var(--list); box-shadow: inset 0 0 0 1.5px var(--ink); color: var(--ink); text-decoration: none; transition: translate 250ms cubic-bezier(.22, 1, .36, 1); }
  .smer b { font-size: clamp(22px, 2vw, 28px); font-weight: 500; line-height: 1.12; }
  .smer span { font: 500 var(--fs-maly) / 1.4 var(--font-sans); }
  .smer--hlavni { background: var(--ink); color: var(--na-inkoustu); }
  @media (hover: hover) { .smer:hover { translate: 0 -3px; } .smer:hover b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: .14em; } }
  .ucitel a { display: inline-flex; align-items: center; min-height: var(--dotyk); color: var(--ink); font: 600 var(--fs-maly) / 1.3 var(--font-sans); text-underline-offset: 5px; }

  /* Představení: tři doby vedle sebe, každá na svém poli a s jedním člověkem. */
  .doby { position: absolute; inset: 0 0 0 auto; z-index: 1; display: grid; grid-template-columns: repeat(3, 1fr); width: 44%; margin: 0; padding: 0; list-style: none; }
  .doby li { position: relative; background: var(--zrno-pole) var(--pole); }
  .doby .z-doby { position: absolute; bottom: 0; left: 50%; width: auto; max-width: none; height: min(52svh, 520px); translate: -50% 0; filter: drop-shadow(0 2px 1px rgb(0 0 0 / .22)) drop-shadow(0 12px 14px rgb(0 0 0 / .26)); }
  .doby span { position: absolute; top: var(--s-5); left: 0; right: 0; padding-inline: 6px; color: var(--na); font: 600 var(--fs-ovladani) / 1.3 var(--font-sans); text-align: center; }

  /* Co tu najdeš: mozaika kusů papíru, na každém kousek toho, co v té části je. Barvu doby nese jen dílek s věcí z té doby. */
  .casti { position: relative; z-index: 2; display: grid; gap: 8px; margin: 0; padding: 0; list-style: none; }
  .dilek { --pozadi: var(--zrno-pole) var(--pole); position: relative; isolation: isolate; min-width: 0; min-height: 210px; overflow: hidden; background: var(--pozadi); color: var(--na); clip-path: var(--strih-1); }
  .dilek:nth-child(even) { clip-path: var(--strih-2); }
  .dilek--otazky { --pozadi: var(--zrno) var(--list); --na: var(--ink); }
  .dilek a { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 6px; height: 100%; padding: var(--s-4); color: inherit; text-decoration: none; }
  .dilek b { font-size: clamp(28px, 2.5vw, 38px); font-weight: 500; letter-spacing: -.02em; line-height: 1; }
  .dilek span { max-width: 19rem; font-size: 17px; line-height: 1.35; text-wrap: pretty; }
  .dilek a:focus-visible { outline: 3px solid var(--na); outline-offset: -8px; }
  .vyjev { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
  .vyjev :global(img) { position: absolute; bottom: 0; width: auto; max-width: none; filter: drop-shadow(0 2px 1px rgb(0 0 0 / .22)) drop-shadow(0 10px 12px rgb(0 0 0 / .26)); }
  .vyjev p { margin: 0; }
  .prouzek { position: absolute; padding: 6px 14px 8px; background: var(--ink); color: var(--papir); clip-path: var(--strih-2); font-size: clamp(22px, min(2.2vw, 3.8svh), 34px); font-weight: 500; line-height: 1.15; white-space: nowrap; }
  .prouzek:nth-child(1) { right: 6%; bottom: 40%; rotate: calc(3deg * var(--natoceni)); }
  .prouzek:nth-child(2) { left: 5%; bottom: 23%; rotate: calc(-2.5deg * var(--natoceni)); }
  .prouzek:nth-child(3) { right: 5%; bottom: 6%; rotate: calc(1.5deg * var(--natoceni)); }
  .dilek--lide .vyjev { display: flex; align-items: flex-end; justify-content: flex-end; padding-right: 3%; }
  .dilek--lide .vyjev :global(img) { position: static; height: 66%; }
  .dilek--lide .vyjev :global(img:first-child) { height: 56%; margin-right: -14px; }
  .dilek--cesty .vyjev :global(img) { right: 3%; bottom: -14%; height: 70%; }
  .kroky { position: absolute; left: var(--s-4); bottom: var(--s-4); width: 46%; overflow: visible; fill: var(--pole); stroke: var(--na); stroke-width: 3; }
  .kroky path { fill: none; stroke-dasharray: 2 8; stroke-linecap: round; }
  .kroky .hotovy { fill: var(--na); }
  /* Mapa začíná až pod textem, aby se pobřeží a jména měst nepotkala s písmem. */
  .dilek--mapa svg { position: absolute; inset: 84px 0 0; width: 100%; height: calc(100% - 84px); border-top: 1.5px solid color-mix(in srgb, var(--na) 55%, var(--pole)); }
  .dilek--mapa path { fill: color-mix(in srgb, var(--na) 17%, var(--pole)); stroke: color-mix(in srgb, var(--na) 55%, var(--pole)); stroke-width: 1.2; }
  .dilek--mapa circle { fill: var(--na); }
  .dilek--mapa text { fill: var(--na); font: 600 19px var(--font-sans); }
  .vyjev .listek { position: absolute; right: 7%; bottom: -4%; width: 72%; height: 56%; padding: 14px 12px 0 44px; background: var(--vystr) repeating-linear-gradient(transparent 0 33px, rgb(40 60 120 / .2) 33px 34px); color: #1F3F9A; clip-path: var(--strih-1); font-size: 27px; line-height: 34px; white-space: nowrap; rotate: calc(-4deg * var(--natoceni)); }
  @media (hover: hover) { .dilek:hover b { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: .14em; } }

  /* Zastavení: pás s tečkami jako osa dob na Domů. */
  .zastaveni { position: relative; z-index: 3; padding-top: var(--s-2); background: var(--pas, var(--ink)); color: var(--napas, var(--papir)); }
  :global(:root:is([data-svet='0'], [data-svet='tvuj'])) .zastaveni .svet-ornament { display: none; }
  ol { display: grid; grid-template-columns: repeat(7, 1fr); margin-block: 0; padding-block: 0 var(--s-2); list-style: none; }
  li { min-width: 0; }
  ol button { position: relative; display: block; width: 100%; min-height: 62px; padding: 30px 10px 0 0; border: 0; background: none; color: inherit; font: 500 15px / 1.2 var(--font-sans); text-align: left; cursor: pointer; }
  ol button::before { content: ""; position: absolute; left: 0; right: 0; top: 16px; border-top: 2px solid; }
  ol li:last-child button::before { right: calc(100% - 14px); }
  ol button::after { content: ""; position: absolute; left: 0; top: 10px; width: 14px; height: 14px; border-radius: 50%; background: currentColor; transition: scale 350ms cubic-bezier(.22, 1, .36, 1); transform-origin: 0 50%; }
  ol button[aria-current] { font-weight: 700; }
  ol button[aria-current]::after { scale: 1.6; }
  ol button:focus-visible { outline: 3px solid currentColor; outline-offset: 2px; }
  @media (hover: hover) { ol button:not([aria-current]):hover::after { scale: 1.3; } }

  .pruvodce :global(.rozliv) { display: none; }
  @media (prefers-reduced-motion: no-preference) {
    :global(:root:not([data-klidny])) .pruvodce :global(.rozliv) { display: block; position: absolute; inset: 0; z-index: 0; background: var(--zrno-pole) var(--pole); animation: rozliv 850ms cubic-bezier(.22, 1, .36, 1) both; }
    :global(:root:not([data-klidny])) :is(.postava, .tvar) { animation: prijde 700ms cubic-bezier(.22, 1, .36, 1) both; }
  }
  @keyframes rozliv { from { clip-path: circle(0 at var(--x) 100%); } to { clip-path: circle(150% at var(--x) 100%); } }
  @keyframes prijde { from { opacity: 0; translate: 0 8%; } }

  @media (min-width: 900px) {
    .text { max-width: 56%; }
    .scena:is(.scena--postava, .scena--tvare) .text { position: static; }
    .scena--doby .text { max-width: 52%; }
    .scena--doby h1 { font-size: clamp(56px, min(7.4vw, 15svh), 124px); }
    .scena:is(.scena--denik, .scena--smery) { grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: var(--s-7); }
    .scena:is(.scena--denik, .scena--smery) .text { max-width: none; }
    .scena:is(.scena--denik, .scena--smery) h1 { font-size: clamp(56px, min(8vw, 15svh), 128px); }
    .smery { grid-template-columns: 1fr 1fr; }
    .smer { min-height: clamp(120px, 21svh, 190px); }
    .ucitel { grid-column: 1 / -1; }
  }
  @media (min-width: 1100px) {
    /* Mozaika přes celou scénu: nadpis s tlačítkem je její první dílek. */
    .scena--casti { grid-template: minmax(min-content, 1.12fr) minmax(170px, 1fr) / repeat(12, minmax(0, 1fr)); gap: 8px; padding-block: 8px var(--m); }
    .casti { display: contents; }
    .dilek { min-height: 0; height: 100%; }
    .dilek--cesty span { max-width: 14rem; }
    .dilek--cesty .vyjev :global(img) { height: 84%; }
    .dilek--otazky { grid-area: 1 / 6 / auto / span 4; }
    .dilek--lide { grid-area: 1 / 10 / auto / span 3; }
    .dilek--cesty { grid-area: 2 / 1 / auto / span 4; }
    .dilek--mapa { grid-area: 2 / 5 / auto / span 5; }
    .dilek--denik { grid-area: 2 / 10 / auto / span 3; }
    .scena--casti .text { grid-area: 1 / 1 / auto / span 5; align-self: start; max-width: none; padding: 4px var(--s-4) 0 0; }
    .scena--casti .text--dal { align-self: end; padding: 0 var(--s-4) var(--m) 0; }
    .scena--casti h1 { font-size: clamp(48px, min(6.4vw, 10.5svh), 96px); }
  }
  @media (min-width: 600px) and (max-width: 1099px) {
    .casti { grid-template-columns: 1fr 1fr; }
    .dilek { min-height: 260px; }
    .dilek--otazky { grid-column: 1 / -1; }
    .scena--casti .text { max-width: none; }
  }
  /* Telefon: člověk nahoře vpravo za nadpisem, text dole; pás jen tečky s názvem zvoleného zastavení. */
  @media (max-width: 899px) {
    .pruvodce { min-height: calc(100svh - var(--hlavicka) - var(--spodni-lista) - env(safe-area-inset-bottom, 0px)); }
    .scena { align-items: end; }
    .text { padding-block: var(--s-3); }
    /* Výstřižek se vejde do místa, které nad textem zbude; spodek zmizí v poli. */
    .scena--postava .text { position: relative; padding-top: max(64px, calc(100svh - 650px)); }
    .scena--postava .text::before { content: ""; position: absolute; z-index: -1; inset: 0 calc(50% - 50vw); background: linear-gradient(transparent, var(--pole) max(110px, calc(100svh - 580px))); }
    .text .pravidlo { right: auto; left: 0; top: 4px; bottom: auto; }
    .scena--tvare .text { position: relative; }
    .scena--tvare .text .pravidlo { top: -52px; }
    .pravidlo span { padding: 6px 14px 8px; font-size: 19px; }
    .postava { top: var(--s-2); bottom: auto; right: var(--s-3); max-width: 62vw; height: min(36svh, 320px); object-position: 100% 0; }
    h1 { font-size: clamp(48px, min(17vw, 9.5svh), 110px); }
    h1.rok { font-size: clamp(42px, 12.5vw, 90px); }
    .tvare { position: relative; right: 0; order: -1; width: 100%; height: clamp(84px, calc(100svh - 540px), 24svh); margin-top: var(--s-2); justify-content: flex-end; }
    .tvar, .tvar:only-child { max-width: 32%; max-height: 100%; margin: 0 var(--s-2) 0 0; }
    /* Jména v jednom řádku, který se posouvá do strany: seznam neroste a tlačítka drží místo. */
    .zijici { min-height: 78px; }
    .zijici ul { flex-wrap: nowrap; margin-inline: calc(50% - 50vw); padding: 2px calc(50vw - 50%); overflow-x: auto; scrollbar-width: none; }
    .zijici li { flex: none; min-width: auto; }
    .zijici :is(a, .dalsi) { min-height: var(--dotyk); }
    .stranka-deniku { margin-top: 0; padding: var(--s-5) var(--s-4) var(--s-4) 48px; }
    .scena--doby { grid-template-rows: clamp(96px, calc(100svh - 580px), 30svh) 1fr; }
    .scena--doby h1 { font-size: clamp(44px, 13vw, 100px); }
    .doby { position: relative; order: -1; inset: auto; width: auto; height: 100%; margin-inline: calc(50% - 50vw); overflow: hidden; }
    .doby .z-doby { height: calc(100% - 32px); }
    .doby span { top: var(--s-2); font-size: var(--fs-maly); }
    .text--dal { padding-top: 0; }
    .smery { padding-top: 0; }
    ol { grid-template-columns: repeat(7, auto); justify-content: space-between; }
    ol button { min-width: var(--dotyk); min-height: 52px; padding-top: 26px; font-size: 13px; }
    ol button::before { display: none; }
    ol button:not([aria-current]) span { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  }
</style>
