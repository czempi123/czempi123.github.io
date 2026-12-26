<script lang="ts">
  // Co s vzorovou hodinou: Převzít (uloží vlastní kopii do Moje hodiny a otevře ji ve skladateli), Promítat a odkaz pro
  // studenty. Převzetí nic nepřepíše: každé vytvoří novou hodinu, kterou si učitel upraví po svém.
  import { adresaHodiny, type HodinaProStudenty, type UlozenaHodina, type Zastaveni } from '../../lib/hodiny';
  import { ulozHodinu } from '../../lib/hodiny-uloziste';
  import { aktivniHodina, vstupDoHodiny } from '../../lib/pruchod-hodiny';

  interface Props { hodina: Pick<UlozenaHodina, 'nazev' | 'poznamka' | 'zastaveni'>; list: string }
  let { hodina, list }: Props = $props();
  let zprava = $state('');
  let nacita = $state(false);

  function prevzit() {
    const h = ulozHodinu(hodina);
    location.href = `/hodina/nova/?hodina=${encodeURIComponent(h.id)}`;
  }
  async function promitat() {
    nacita = true;
    zprava = '';
    try {
      const katalog = ((await (await fetch('/hodina/katalog.json')).json()) as { zastaveni: Zastaveni[] }).zastaveni;
      const podoby = Object.fromEntries(hodina.zastaveni.flatMap((z) => (z.podoba ? [[z.id, z.podoba]] : []))) as HodinaProStudenty['podoby'];
      const h = aktivniHodina({ nazev: hodina.nazev, zastaveni: hodina.zastaveni.map((z) => z.id), podoby }, katalog, location.pathname, true);
      const cil = vstupDoHodiny(h, undefined, true);
      if (cil) return void (location.href = cil);
      throw new Error('prázdná hodina');
    } catch {
      zprava = 'Hodina se nenačetla. Zkus to znovu, nebo si ji převezmi a promítni odtud.';
      nacita = false;
    }
  }
  async function kopiruj() {
    const odkaz = location.origin + adresaHodiny(hodina);
    try {
      await navigator.clipboard.writeText(odkaz);
      zprava = 'Odkaz pro studenty je zkopírovaný. Tvoje pokyny v něm nejsou.';
    } catch {
      zprava = `Odkaz pro studenty: ${odkaz}`;
    }
  }
</script>

<div class="akce">
  <button type="button" class="blok__tl blok__tl--hlavni" onclick={prevzit}>Převzít hodinu</button>
  <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={promitat} disabled={nacita}>Promítat</button>
  <a class="blok__tl blok__tl--vedlejsi" href={list}>Listy pro studenty</a>
  <button type="button" class="blok__tl blok__tl--vedlejsi" onclick={kopiruj}>Odkaz pro studenty</button>
  <button type="button" class="blok__tl blok__tl--tiche" onclick={() => print()}>Vytisknout plán</button>
</div>
<p class="zprava t-ovladani" role="status">{zprava}</p>

<style>
  .akce { display: flex; flex-wrap: wrap; align-items: center; gap: var(--s-3); }
  .zprava { margin: var(--s-3) 0 0; overflow-wrap: anywhere; }
  .zprava:empty { display: none; }
  @media print { .akce, .zprava { display: none; } }
</style>
