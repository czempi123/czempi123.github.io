<script lang="ts">
  import { NAZVY_KRESEB, NADTITULKY_KRESEB } from '../../lib/kresby';
  // Strhni masku: kresba k Senekovu obrazu z Dopisů Luciliovi 24, 13 (cesta 33, krok 4). Velká tragická maska zakrývá
  // tvář a student ji strhne: zatáhne za ni prstem nebo myší, nebo stiskne tlačítko. Kdo zatáhne málo, tomu se maska
  // vrátí na tvář. Strhnutá zůstane ležet vedle, aby šly porovnat velikosti, a jde nasadit zpátky.
  // Pohled „První maska“: pod ní je tvář menší. Pohled „Druhá maska“: tvář skoro stejně velká, kresba tedy neslibuje,
  // že všechno je menší, než se zdá. Text pod nasazenou maskou nic neprozradí. Nic tu neběží samo (maPohyb={false}).
  // Rám dává Kresba.svelte; nic se neukládá. Stav, geometrie a texty: src/lib/maska.ts.
  // Podklad: docs/podklady/celek-10.md › h) Kresba „Maska“. Použití v MDX: <Maska id="maska" />
  import Kresba from './Kresba.svelte';
  import { bodVKresbe, vMezich, type Bod } from '../../lib/tah';
  import { MASKA_CESTY, MASKA_VEDLE, PLATNO, POHLEDY_MASKY, POPISKY, TVARE, TVAR_STRED, jeStrzena, popisMasky, tvar, type PohledMasky } from '../../lib/maska';

  interface Props {
    id: string;
    /** barva období (1–8) */
    obdobi?: number;
  }
  let { id, obdobi = 2 }: Props = $props();

  let pohled = $state<string>('mensi');
  let t = $derived(tvar(TVARE[pohled as PohledMasky].rx, TVARE[pohled as PohledMasky].ry));
  /** která maska už je dole */
  let strzene = $state<Record<string, boolean>>({});
  let strzena = $derived(!!strzene[pohled]);
  let popis = $derived(popisMasky(pohled as PohledMasky, strzena));

  /** tažení: kde ji student chytil a o kolik ji zatím odtáhl */
  let chycena = $state<Bod | null>(null);
  let tah = $state<Bod>({ x: 0, y: 0 });
  const zaklad = $derived(strzena ? { x: MASKA_VEDLE.dx, y: MASKA_VEDLE.dy } : { x: 0, y: 0 });
  let poloha = $derived({
    x: vMezich(zaklad.x + tah.x, -40, PLATNO.sirka - TVAR_STRED.x - 40),
    y: vMezich(zaklad.y + tah.y, -60, 70),
  });
  /** maska se při odtahování naklání tak, jak bude ležet vedle */
  let naklon = $derived(vMezich(poloha.x / MASKA_VEDLE.dx, -0.6, 1.2) * MASKA_VEDLE.natoceni);

  function chyt(e: PointerEvent) {
    if (e.button !== 0) return;
    const g = e.currentTarget as SVGGElement;
    g.setPointerCapture(e.pointerId);
    chycena = bodVKresbe(g, e);
  }
  function tahni(e: PointerEvent) {
    if (!chycena) return;
    const b = bodVKresbe(e.currentTarget as SVGGElement, e);
    tah = { x: b.x - chycena.x, y: b.y - chycena.y };
  }
  function pust() {
    if (!chycena) return;
    strzene[pohled] = jeStrzena(poloha.x, poloha.y);
    chycena = null;
    tah = { x: 0, y: 0 };
  }
</script>

<Kresba {id} {obdobi} nadtitulek={NADTITULKY_KRESEB.Maska} nazev={NAZVY_KRESEB.Maska} pohledy={POHLEDY_MASKY} bind:pohled {popis} maPohyb={false} viewBox="0 0 {PLATNO.sirka} {PLATNO.vyska}">
  {#snippet kresba()}
    <!-- Koláž (K7b): tvář světlý výstřižek, maska z papíru období (jediný nositel barvy), tkanice tužkou. -->
    {#key pohled}
      <!-- Tvář: obyčejná, s vlasy a ušima. Stojí pořád na místě. -->
      <g class="tvar k-vystrih" transform="translate({TVAR_STRED.x} {TVAR_STRED.y})">
        {#each t.usi as u, i (i)}<ellipse class="k-svetlo" cx={u.cx} cy={u.cy} rx={u.rx} ry={u.ry} />{/each}
        <ellipse class="k-svetlo" cx="0" cy="0" rx={t.rx} ry={t.ry} />
        <path class="k-tma" d={t.vlasy} />
        {#each t.oci as o, i (i)}<circle class="k-tma" cx={o.cx} cy={o.cy} r={o.r} />{/each}
        {#each t.oboci as d, i (i)}<path class="tvar__cara" d={d} />{/each}
        <path class="tvar__cara" d={t.nos} />
        <path class="tvar__cara" d={t.usta} />
      </g>

      <!-- Maska: střed nad tváří; tažením se odtáhne, tlačítko pod kresbou dělá totéž. -->
      <g transform="translate({TVAR_STRED.x} {TVAR_STRED.y})">
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <g class="maska k-vystrih" class:strzena class:chycena={!!chycena} style:transform="translate({poloha.x}px, {poloha.y}px) rotate({naklon}deg)"
          onpointerdown={chyt} onpointermove={tahni} onpointerup={pust} onpointercancel={pust}>
          {#each MASKA_CESTY.tkanice as d, i (i)}<path class="maska__tkanice" d={d} />{/each}
          {#each MASKA_CESTY.kudrny as [x, y], i (i)}<circle class="maska__vlasy" cx={x} cy={y} r="11" />{/each}
          <path class="k-pp" d={MASKA_CESTY.obrys} />
          <path class="maska__stin" d={MASKA_CESTY.stin} />
          <path class="maska__ret" d={MASKA_CESTY.ret} />
          {#each MASKA_CESTY.oci as d, i (i)}<path class="k-tma" d={d} />{/each}
          {#each MASKA_CESTY.oboci as d, i (i)}<path class="maska__cara maska__oboci" d={d} />{/each}
          {#each MASKA_CESTY.vrasky as d, i (i)}<path class="maska__cara maska__nos" d={d} />{/each}
          <path class="maska__cara maska__nos" d={MASKA_CESTY.nos} />
          <path class="k-tma" d={MASKA_CESTY.usta} />
        </g>
      </g>

      <!-- Kudy zatáhnout: šipka tužkou, dokud maska drží. -->
      <g class="napoveda" class:pryc={strzena || !!chycena}>
        <path class="k-tuzka" d="M184,112 H268" />
        <path class="k-tuzka k-tuzka--plna" d="M260,105 L269,112 L260,119" />
        <text class="k-popisek" x="226" y="100" text-anchor="middle">zatáhni</text>
      </g>

      <g class="stitky" class:je={strzena && !chycena}>
        <text class="k-popisek" x={POPISKY.tvar} y={POPISKY.y} text-anchor="middle">tvář</text>
        <text class="k-popisek" x={POPISKY.maska} y={POPISKY.y} text-anchor="middle">maska</text>
      </g>
    {/key}
  {/snippet}

  {#snippet ovladani()}
    <div class="blok__akce">
      <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={() => (strzene[pohled] = !strzena)}>
        {strzena ? 'Nasadit masku zpátky' : 'Strhnout masku'}
      </button>
    </div>
  {/snippet}
</Kresba>

<style>
  .tvar__cara { fill: none; stroke: var(--k-tma); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
  .maska__cara { fill: none; stroke: var(--k-tma); stroke-width: 2.4; stroke-linecap: round; }
  .maska__nos { stroke-width: 1.8; }
  .maska__tkanice { fill: none; stroke: var(--tuzka); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

  .maska__vlasy { fill: color-mix(in srgb, var(--p) 45%, var(--k-tma)); }
  .maska__stin { fill: var(--k-tma); opacity: .16; }
  .maska__ret { fill: color-mix(in srgb, var(--p) 62%, white); }
  .maska__oboci { stroke-width: 4; }

  .maska {
    transform-box: view-box;
    transform-origin: 0 0;
    transition: transform var(--d-kamera) var(--k-papir);
    cursor: grab;
    touch-action: pan-y;
  }
  .maska.chycena { transition: none; cursor: grabbing; }
  .napoveda, .stitky { transition: opacity var(--d-listek); }
  .napoveda { pointer-events: none; }
  .napoveda.pryc, .stitky { opacity: 0; }
  .stitky.je { opacity: 1; }
</style>
