<script lang="ts">
  // Kdo je na tvé straně: oddíl posledního kroku cesty. Text píše autor v MDX (obal src/components/bloky/Strany.astro):
  // <Strany blok="cesta2-je-to-ona"> Úvod. <Strana odpoved="A">…</Strana> … </Strany>
  // Po načtení ostrov přečte z deníku, co student v bloku zvolil (src/lib/strany.ts), a oddíl přeskládá:
  // co patří všem, zůstane, kde je; odpověď studenta stojí na místě první odpovědi pod štítkem „Na tvé straně“
  // a ostatní odpovědi jsou pod sbaleným „Kdo hájil jiné odpovědi“. Nic se neškrtá a nic se neukládá.
  // Sestavená stránka je celá: bez JavaScriptu, bez zápisu nebo bez odstavce k odpovědi se nic nemění.
  // Se zápisem skryje cizí odpovědi už skript před vykreslením (skriptStranPredem), ostrov je pak ukáže sbalené.
  // Nadpis oddílu (a s ním kotva) stojí mimo ostrov, takže odkazy z přípravy hodiny platí v obou stavech.
  import { onMount, type Snippet } from 'svelte';
  import { stavBloku } from '../../lib/denik';
  import { odpovedStudenta, rozvrhOddilu, kodyStrany, JINE_ODPOVEDI, NA_TVE_STRANE, type PopisStran } from '../../lib/strany';

  interface Props {
    /** id bloku cesty, k jehož odpovědím text oddílu patří */
    blok: string;
    popis: PopisStran;
    /** Oddíl na stejné stránce jako blok: věta, která stojí místo něj, dokud student v bloku neodpoví. */
    cekani?: string;
    children?: Snippet;
  }
  let { blok, popis, cekani, children }: Props = $props();
  let obal = $state<HTMLElement>();
  let ceka = $state(false);
  /** Oddíl se objeví nad touhle větou bez přesunu fokusu; čtečka se to musí dozvědět. */
  let oznameni = $state('');

  /** Přeskládá oddíl podle odpovědi v deníku; vrací, jestli se něco změnilo. */
  function preskladej(): boolean {
    const koren = obal?.querySelector<HTMLElement>(':scope > astro-slot') ?? obal;
    if (!koren) return false;
    const potomci = [...koren.children] as HTMLElement[];
    const rozvrh = rozvrhOddilu(
      potomci.map((e) => (e.dataset.odpoved !== undefined ? kodyStrany(e.dataset.odpoved) : null)),
      odpovedStudenta(popis, stavBloku(blok)),
    );
    if (!rozvrh) return false;
    const stitek = document.createElement('p');
    stitek.className = 't-nadtitulek strany__stitek';
    stitek.textContent = NA_TVE_STRANE;
    const tvoje = rozvrh.tvoje.map((i) => potomci[i]);
    for (const e of tvoje) e.classList.add('strana--tvoje');
    const poradi: HTMLElement[] = [...rozvrh.pred.map((i) => potomci[i]), stitek, ...tvoje];
    if (rozvrh.jine.length) {
      const jine = document.createElement('details');
      jine.className = 'strany__jine';
      const souhrn = document.createElement('summary');
      souhrn.textContent = JINE_ODPOVEDI;
      jine.append(souhrn, ...rozvrh.jine.map((i) => potomci[i]));
      poradi.push(jine);
    }
    poradi.push(...rozvrh.po.map((i) => potomci[i]));
    koren.append(...poradi);
    obal!.dataset.preskladano = '';
    return true;
  }

  /** Vrátí oddíl do pořadí, jak ho napsal autor. */
  function vratPuvodni(koren: HTMLElement, puvodni: HTMLElement[]): void {
    koren.append(...puvodni);
    for (const e of puvodni) e.classList.remove('strana--tvoje');
    for (const e of [...koren.children]) if (!puvodni.includes(e as HTMLElement)) e.remove();
    delete obal!.dataset.preskladano;
  }

  /** Oddíl hned pod blokem: přeskládá se pokaždé, když student odpověď zapíše, změní nebo smaže. */
  function sledujBlok(): () => void {
    const koren = obal!.querySelector<HTMLElement>(':scope > astro-slot') ?? obal!;
    const puvodni = [...koren.children] as HTMLElement[];
    let posledni: string | null = null;
    let poprve = true;
    const podleDeniku = () => {
      const odpoved = odpovedStudenta(popis, stavBloku(blok));
      if (odpoved !== posledni) {
        vratPuvodni(koren, puvodni);
        preskladej();
        posledni = odpoved;
        // Po načtení stránky mlčí: oddíl si student přečte v pořadí, ohlašuje se jen změna, kterou právě udělal.
        if (!poprve) oznameni = odpoved === null ? '' : `Pod blokem se ukázalo: ${NA_TVE_STRANE}. ${obal!.querySelector('.strana--tvoje')?.textContent?.trim().split('. ')[0] ?? ''}.`;
      }
      poprve = false;
      ceka = odpoved === null;
    };
    podleDeniku();
    addEventListener('atlas-denik', podleDeniku);
    return () => removeEventListener('atlas-denik', podleDeniku);
  }

  onMount(() => {
    const uklid = cekani ? sledujBlok() : undefined;
    if (!cekani) preskladej();
    // Skript před vykreslením (Strany.astro) skryl cizí odpovědi atributem hidden; teď už stojí pod „Kdo hájil
    // jiné odpovědi“ (nebo se nic nepřeskládalo), takže se ukážou.
    if (obal?.hasAttribute('data-predem')) {
      for (const e of obal.querySelectorAll<HTMLElement>('[data-odpoved][hidden]')) e.hidden = false;
      delete obal.dataset.predem;
    }
    return uklid;
  });
</script>

<div class={['strany', ceka && 'strany--ceka']} data-strany={blok} bind:this={obal}>{@render children?.()}</div>
{#if cekani}
  <p class="strany__cekani">{ceka ? cekani : ''}</p>
  <p class="vizualne-skryte" role="status">{oznameni}</p>
{/if}

<style>
  /* Odpověď studenta (K4b): linka v inkoustu období, nad ní štítek „Na tvé straně“ s tečkou jako rodina aktivit v rámu.
     Ostatní odpovědi pod odkazem jako „Co kdybys zvolil jinak?“ ve Volbě, s čárkovanou linkou tužkou. */
  .strany :global(.strany__stitek) {
    display: flex;
    align-items: center;
    gap: var(--s-2);
    margin: 0 0 var(--s-2);
    font-family: var(--font-sans);
    font-size: var(--fs-popisek);
    font-weight: 600;
    letter-spacing: 0;
    text-transform: none;
    color: var(--p);
  }
  .strany :global(.strany__stitek)::before { content: ""; flex: none; width: 9px; height: 9px; border-radius: 50%; background: var(--p); }
  .strany :global(.strana--tvoje) { margin-bottom: var(--s-4); padding-left: var(--s-4); border-left: 3px solid var(--p); }
  .strany :global(.strana--tvoje > :last-child) { margin-bottom: 0; }
  .strany :global(.strana--tvoje:has(+ .strana--tvoje)) { margin-bottom: 0; padding-bottom: var(--s-4); }
  .strany :global(.strany__jine) { margin: 0 0 var(--s-5); }
  .strany :global(.strany__jine > summary) {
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
  .strany :global(.strany__jine[open] > summary) { margin-bottom: var(--s-3); }
  .strany :global(.strany__jine > .strana) { padding-left: var(--s-4); border-left: 1.5px dashed var(--tuzka); }
  .strany :global(.strany__jine > .strana + .strana) { margin-top: var(--s-4); }
  .strany :global(.strany__jine > .strana > :last-child) { margin-bottom: 0; }
  /* Oddíl na stránce bloku čeká na odpověď; věta místo něj je poznámka tužkou. V tisku je oddíl vždycky celý. */
  @media screen { .strany--ceka { display: none; } }
  .strany__cekani { margin: 0 0 var(--s-5); padding-left: var(--s-4); border-left: 1.5px dashed var(--tuzka); font-family: var(--font-sans); font-size: var(--fs-ovladani); color: var(--ink-2); }
  .strany__cekani:empty { display: none; }
  @media print { .strany__cekani { display: none; } }
  /* Bez přeskládání vypadá oddíl jako dřív: obaly odpovědí nemají vlastní okraje. */
</style>
