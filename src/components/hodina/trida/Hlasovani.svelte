<script lang="ts">
  // Hlasování třídy: jeden zapisuje, kolik rukou se zvedlo. Druhý hlas (`predtim`) umí ukázat vedle sebe i první;
  // ukáže ho až tlačítko, aby první výsledek druhý hlas nenapověděl. Neříká, kdo vyhrál.
  // Hlasovat telefonem (větev hlasovani-qr): plátno ukáže kód QR a jen počet hlasů; Ukázat výsledek hlasování zavře
  // a počty zapíše do stejných počítadel, takže srovnání s prvním hlasem i oprava rukou fungují dál.
  import { onMount } from 'svelte';
  import { radek } from '../../../lib/bloky';
  import { hlasu, jsouPocty, nactiStav, smazStav, soucet, ulozStav, type Pocty } from '../../../lib/trida-stav';
  import type { PrvekDruhu } from '../../../lib/vzorove-hodiny';
  import { kolikHlasovalo, napisKod } from '../../../lib/hlasovani';
  import { SLUZBA } from '../../../lib/hlasy-spojeni';
  import { otevriHlasovani, platno, vratSe, zavriHlasovani } from '../../../lib/hlasy-platno.svelte';
  import { kodQrOdkazu, type KodQr } from '../../../lib/qr';
  import Pocitadlo from './Pocitadlo.svelte';
  interface Props { prvek: PrvekDruhu<'hlasovani'> }
  let { prvek }: Props = $props();

  let hlasy = $state<Pocty>({});
  let drive = $state<Pocty | null>(null);
  let srovnat = $state(false);

  onMount(() => {
    hlasy = nactiStav(prvek.id, jsouPocty) ?? {};
    if (prvek.predtim) drive = nactiStav(prvek.predtim, jsouPocty);
    adresa = `${location.origin}/hlas/`;
    if (SLUZBA) vratSe();
  });

  // ─── Hlasování telefonem ───
  let adresa = $state('');
  let qr = $state<KodQr | null>(null);
  let cekam = $state(false);
  /** učitel dal Ukázat výsledek a čeká se na počty ze služby */
  let zaviram = $state(false);
  const bezi = $derived(platno.trida?.prvek === prvek.id && platno.trida.otevreno);

  $effect(() => {
    const kod = platno.kod;
    if (!bezi || !kod) return;
    let plati = true;
    void kodQrOdkazu(`${adresa}#${kod}`).then((q) => { if (plati) qr = q; }).catch(() => { /* zůstane adresa a kód */ });
    return () => { plati = false; };
  });
  $effect(() => {
    const t = platno.trida;
    if (bezi) cekam = false;
    if (!zaviram || t?.prvek !== prvek.id || t.otevreno || !t.pocty) return;
    zaviram = false;
    // Zpátky na ruce bez jediného hlasu nesmí přepsat počty, které učitel zapsal předtím.
    if (t.hlasovalo) { hlasy = t.pocty; ulozStav(prvek.id, hlasy); if (prvek.predtim) drive = nactiStav(prvek.predtim, jsouPocty); }
  });
  $effect(() => { if (platno.chyba) cekam = false; });

  function telefonem() {
    cekam = true;
    srovnat = false;
    void otevriHlasovani(prvek.id, prvek.moznosti.map((m) => m.id));
  }
  function vysledek() {
    zaviram = true;
    zavriHlasovani();
  }

  const n = (id: string, z: Pocty | null = hlasy) => z?.[id] ?? 0;
  const celkem = $derived(soucet(prvek.moznosti.map((m) => n(m.id))));
  const celkemDrive = $derived(soucet(prvek.moznosti.map((m) => n(m.id, drive))));
  const podil = (x: number, z: number) => (z ? `${(x / z) * 100}%` : '0%');

  function nastav(id: string, x: number) {
    hlasy = { ...hlasy, [id]: x };
    ulozStav(prvek.id, hlasy);
  }
  function znovu() {
    hlasy = {};
    srovnat = false;
    smazStav(prvek.id);
  }
</script>

{#if bezi && platno.trida && platno.kod}
  <div class="telefon">
    <figure class="qr">
      {#if qr}<svg viewBox="-4 -4 {qr.strana + 8} {qr.strana + 8}" role="img" aria-label="Kód QR s adresou hlasování" shape-rendering="crispEdges"><path d={qr.d} /></svg>{/if}
    </figure>
    <div class="telefon__text">
      <ul class="volby">{#each prvek.moznosti as m (m.id)}<li>{@html radek(m.text)}</li>{/each}</ul>
      <p class="kod"><span>{adresa.replace(/^https?:\/\//, '')}</span> <strong>{napisKod(platno.kod)}</strong></p>
      <p class="soucet" role="status">{platno.stav === 'pripojeno' ? kolikHlasovalo(platno.trida.hlasovalo, platno.trida.pripojeno) : 'Spojení vypadlo, připojuju se zpátky…'}</p>
      <div class="blok__akce">
        <button type="button" class="blok__tl blok__tl--hlavni" disabled={!platno.trida.hlasovalo || platno.stav !== 'pripojeno'} onclick={vysledek}>Ukázat výsledek</button>
        <button type="button" class="blok__tl blok__tl--tiche" disabled={platno.stav !== 'pripojeno'} onclick={zavriHlasovani}>Zpátky na ruce</button>
      </div>
    </div>
  </div>
{:else}
  <ul class="moznosti">
    {#each prvek.moznosti as m (m.id)}
      <li>
        <span class="text">{@html radek(m.text)}</span>
        <Pocitadlo popis={m.text} n={n(m.id)} zmena={(x) => nastav(m.id, x)} />
        <span class="pruh" aria-hidden="true"><span style:width={podil(n(m.id), celkem)}></span></span>
        {#if srovnat && drive}
          <span class="pruh pruh--drive" aria-hidden="true"><span style:width={podil(n(m.id, drive), celkemDrive)}></span></span>
          <span class="drive">Poprvé {hlasu(n(m.id, drive))}, teď {n(m.id)}.</span>
        {/if}
      </li>
    {/each}
  </ul>
  <div class="blok__akce">
    {#if prvek.predtim && celkemDrive > 0 && !srovnat}
      <button type="button" class="blok__tl blok__tl--hlavni" disabled={!celkem} onclick={() => (srovnat = true)}>Ukázat první hlas</button>
    {/if}
    {#if SLUZBA}<button type="button" class="blok__tl blok__tl--vedlejsi" disabled={cekam} onclick={telefonem}>{cekam ? 'Připravuju kód…' : 'Hlasovat telefonem'}</button>{/if}
    <button type="button" class="blok__tl blok__tl--tiche" disabled={!celkem} onclick={znovu}>Začít znovu</button>
  </div>
  <p class="soucet" role="status">{celkem ? `Dohromady ${hlasu(celkem)}.` : 'Zapiš, kolik rukou se zvedlo.'}</p>
  {#if SLUZBA && platno.chyba}<p class="soucet" role="alert">Hlasování telefonem se nepodařilo spustit. Hlasujte rukama.</p>{/if}
{/if}

<style>
  .moznosti { display: grid; gap: var(--s-5); margin: 0; padding: 0; list-style: none; }
  li { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: var(--s-2) var(--s-4); }
  .text { font-size: var(--fs-titulek); line-height: 1.25; }
  .pruh { grid-column: 1 / -1; height: calc(var(--meritko) * 18px); box-shadow: inset 0 0 0 1px var(--tuzka); }
  .pruh > span { display: block; height: 100%; background: var(--pp); transition: width var(--d-odkryti, 300ms) ease-out; }
  .pruh--drive { height: calc(var(--meritko) * 10px); }
  .pruh--drive > span { background: repeating-linear-gradient(115deg, var(--ink-3) 0 2px, transparent 2px 7px); }
  .drive { grid-column: 1 / -1; font-family: var(--font-sans); font-size: var(--fs-ovladani); color: var(--ink-2); }
  .soucet { margin: var(--s-3) 0 0; font-family: var(--font-sans); font-size: var(--fs-ovladani); color: var(--ink-2); }
  .telefon { display: grid; grid-template-columns: minmax(0, auto) minmax(0, 1fr); align-items: center; gap: var(--s-6); }
  /* Bílé pole i v noci: kód čte fotoaparát z konce třídy. */
  .qr { margin: 0; width: calc(var(--meritko) * 215px); aspect-ratio: 1; background: #fff; box-shadow: 0 0 0 1px var(--tuzka), var(--lezi); }
  .qr svg { display: block; width: 100%; height: 100%; }
  .qr path { fill: #1d1b18; }
  .volby { display: flex; flex-wrap: wrap; gap: var(--s-1) var(--s-5); margin: 0; padding: 0; list-style: none; font-size: var(--fs-titulek); line-height: 1.25; }
  .kod { display: grid; gap: var(--s-1); margin: var(--s-4) 0 0; font-family: var(--font-sans); font-size: var(--fs-ovladani-l); overflow-wrap: anywhere; }
  .kod strong { font-size: var(--fs-h2); line-height: 1.1; letter-spacing: .08em; }
  @media (max-width: 640px) { .telefon { grid-template-columns: minmax(0, 1fr); } .qr { width: min(100%, 260px); box-sizing: border-box; } }
</style>
