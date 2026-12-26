<script lang="ts" module>
  export interface OtazkaHlasu { otazka: string; moznosti: { id: string; text: string }[]; obdobi: number }
</script>

<script lang="ts">
  // Telefon studenta při hlasování třídy: kód z adresy nebo z pole, pak otázka, která právě běží na plátně, a možnosti.
  // Hlas jde do zavření hlasování změnit. Výsledek ukáže až plátno. Do deníku se nic nezapisuje.
  // Použití: <Hlas client:load /> na /hlas/
  import { onMount } from 'svelte';
  import { radek } from '../../lib/bloky';
  import { ctiKod, novaZnacka, type ProTelefon } from '../../lib/hlasovani';
  import { SLUZBA, spoj, type Spojeni, type StavSpojeni } from '../../lib/hlasy-spojeni';

  let kod = $state<string | null>(null);
  let pole = $state('');
  let spatne = $state(false);
  let stav = $state<StavSpojeni>('pripojuju');
  let ted = $state<ProTelefon | null>(null);
  let otazky = $state<Record<string, OtazkaHlasu> | null>(null);
  let chybaOtazek = $state(false);
  let spojeni: Spojeni | null = null;

  const otazka = $derived(ted?.prvek && otazky ? otazky[ted.prvek] ?? null : null);
  const mimo = $derived(stav === 'konec' || stav === 'neni');

  /** Náhodná značka telefonu pro jednu místnost: druhé načtení kódu nedá druhý hlas. */
  function znacka(k: string): string {
    try {
      const x = JSON.parse(localStorage.getItem('atlas-hlas') ?? 'null');
      if (x?.kod === k && typeof x.z === 'string') return x.z;
    } catch { /* bez úložiště platí značka do zavření stránky */ }
    const z = novaZnacka();
    try { localStorage.setItem('atlas-hlas', JSON.stringify({ kod: k, z })); } catch { /* nic */ }
    return z;
  }
  async function nactiOtazky() {
    chybaOtazek = false;
    try {
      const r = await fetch('/hlas/otazky.json');
      if (!r.ok) throw new Error(String(r.status));
      otazky = await r.json();
    } catch { chybaOtazek = true; }
  }
  function vstup(k: string) {
    spojeni?.zavri();
    kod = k;
    ted = null;
    stav = 'pripojuju';
    if (!otazky) void nactiOtazky();
    spojeni = spoj(k, { t: 'telefon', z: znacka(k) }, (z) => { if (z.t === 'otazka') ted = z; }, (s) => { stav = s; });
  }
  function odesli(e: SubmitEvent) {
    e.preventDefault();
    const k = ctiKod(pole);
    spatne = !k;
    if (k) { history.replaceState(null, '', `#${k}`); vstup(k); }
  }
  function zAdresy() {
    const k = ctiKod(location.hash);
    if (k && k !== kod) vstup(k);
  }
  onMount(() => {
    zAdresy();
    addEventListener('hashchange', zAdresy);
    return () => { removeEventListener('hashchange', zAdresy); spojeni?.zavri(); };
  });
  function zvol(volba: string) {
    if (ted?.prvek && ted.otevreno) spojeni?.posli({ t: 'hlas', prvek: ted.prvek, volba });
  }
</script>

{#if !SLUZBA}
  <h1 class="t-h2">Hlasování</h1>
  <p>Tady se zatím hlasovat nedá.</p>
{:else if !kod || mimo}
  <h1 class="t-h2">Hlasování</h1>
  {#if stav === 'konec' || stav === 'neni'}<p role="status">Tohle hlasování už neběží. Opiš kód, který je teď na plátně.</p>{/if}
  <form onsubmit={odesli}>
    <label for="hlas-kod">Kód z plátna</label>
    <input id="hlas-kod" type="text" bind:value={pole} autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="9" aria-invalid={spatne} aria-describedby={spatne ? 'hlas-chyba' : undefined} />
    {#if spatne}<p class="chyba" id="hlas-chyba" role="alert">Kód má šest písmen a číslic. Zkontroluj ho podle plátna.</p>{/if}
    <button class="blok__tl blok__tl--hlavni" type="submit">Vstoupit</button>
  </form>
{:else if ted?.prvek && otazka}
  <div class={`obdobi-${otazka.obdobi}`}>
    <h1 class="t-h2">{@html radek(otazka.otazka)}</h1>
    {#if ted.otevreno}
      <ul class="moznosti">
        {#each otazka.moznosti as m (m.id)}
          <li><button type="button" class="moznost" aria-pressed={ted.muj === m.id} disabled={stav !== 'pripojeno'} onclick={() => zvol(m.id)}>{@html radek(m.text)}</button></li>
        {/each}
      </ul>
    {/if}
    <p class="veta" role="status">
      {#if stav !== 'pripojeno'}Spojení vypadlo, připojuju tě zpátky…
      {:else if !ted.otevreno}Hlasování skončilo. Podívej se na plátno.
      {:else if ted.muj}Tvůj hlas je zapsaný. Dokud se hlasuje, můžeš ho změnit.
      {:else}Hlasuješ beze jména. Ani učitel neuvidí, kdo jak hlasoval.{/if}
    </p>
  </div>
{:else}
  <h1 class="t-h2">Hlasování</h1>
  <p class="veta" role="status">
    {#if chybaOtazek}Otázku se nepodařilo načíst.
    {:else if ted?.prvek && otazky}Tahle stránka je starší než hodina. Načti ji znovu.
    {:else if stav !== 'pripojeno'}Připojuju tě ke třídě…
    {:else}Jsi připojený. Otázka se tu objeví, až ji učitel pustí.{/if}
  </p>
  {#if chybaOtazek}<button class="blok__tl blok__tl--hlavni" type="button" onclick={nactiOtazky}>Zkusit znovu</button>{/if}
{/if}

<style>
  h1 { margin: 0 0 var(--s-4); }
  form { display: grid; justify-items: start; gap: var(--s-3); margin-top: var(--s-4); }
  label { font-family: var(--font-sans); font-weight: 600; }
  input { width: min(100%, 11ch); box-sizing: content-box; min-height: 52px; padding: 4px 14px; border: 0; background: var(--list); box-shadow: inset 0 0 0 1.5px var(--ink); color: var(--ink); font: 600 28px/1.2 var(--font-sans); letter-spacing: .12em; text-transform: uppercase; }
  .chyba { margin: 0; }
  .moznosti { display: grid; gap: var(--s-4); margin: 0; padding: 0; list-style: none; }
  .moznost { width: 100%; min-height: 72px; padding: var(--s-4) var(--s-5); border: 0; background: var(--list); box-shadow: inset 0 0 0 1.5px var(--ink); color: var(--ink); font: 600 22px/1.25 var(--font-sans); text-align: left; cursor: pointer; }
  @media (hover: hover) { .moznost:not(:disabled, [aria-pressed="true"]):hover { background: color-mix(in srgb, var(--pp) 12%, var(--list)); } }
  .moznost[aria-pressed="true"] { background: var(--pp); color: var(--na-pp); box-shadow: inset 0 0 0 3px var(--ink); }
  .moznost[aria-pressed="true"]::after { content: ' ✓'; }
  .moznost:disabled { cursor: not-allowed; box-shadow: inset 0 0 0 1.5px var(--ink-3); }
  :is(.moznost, input):focus-visible { outline: 3px solid var(--ink); outline-offset: 4px; }
  .veta { margin: var(--s-5) 0; font-family: var(--font-sans); color: var(--ink-2); }
</style>
