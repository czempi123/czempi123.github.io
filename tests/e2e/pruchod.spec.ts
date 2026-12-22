// Hlavní průchod všemi hotovými cestami, od prvního kroku po Dokončit cestu, bez jediného nepovinného pole:
// žádné „Proč“, žádná reflexe ve Sporu, žádné „Co se změnilo“. Hlídá, že nové dobrovolné části průchod
// nezdržují: další krok je po každém bloku hned po ruce, reflexe zůstává zavřená a deník po cestě nic nenabízí.
import { test, expect, type Page, type Locator } from '@playwright/test';
import { pripravitStranku } from './strany';
import { denikPodleData } from './denik';

// Deník řadí zápisy v kapitolách podle cest; tady se čte výpis podle data (K6 dodatek).
test.beforeEach(({ page }) => denikPodleData(page));

const CESTY = [
  { slug: 'kdy-mam-dobry-duvod-verit', kroku: 7, pravidlo: 'cesta1-moje-pravidlo', spor: 'cesta1-meritko-spor', zacatek: 'Krok 2 · Jak bys to zjišťoval ty?' },
  { slug: 'kolik-je-dost', kroku: 7, pravidlo: 'cesta6-moje-pravidlo', spor: 'cesta6-kynici-spor', zacatek: 'Krok 2 · Nutné, přirozené, prázdné' },
  { slug: 'co-mam-ve-svych-rukou', kroku: 8, pravidlo: 'cesta5-moje-pravidlo', spor: 'cesta5-aristoteles-spor', zacatek: 'Krok 2 · Tři koše' },
  { slug: 'je-to-co-vidim-cela-skutecnost', kroku: 8, pravidlo: 'cesta3-moje-pravidlo', spor: 'cesta3-aristoteles-spor', zacatek: 'Krok 2 · Odkud to vím?' },
  { slug: 'staci-vedet-co-je-spravne', kroku: 8, pravidlo: 'cesta4-moje-pravidlo', spor: 'cesta4-vedel-to', zacatek: 'Krok 2 · Co ti tehdy chybělo?' },
  { slug: 'proc-se-bat-smrti', kroku: 9, pravidlo: 'cesta8-moje-pravidlo', spor: 'cesta8-epikuros-plutarchos', zacatek: 'Krok 1 · Dopis' },
  { slug: 'jsem-porad-tentyz-kdyz-se-menim', kroku: 8, pravidlo: 'cesta2-moje-pravidlo', spor: 'cesta2-seneca-plutarchos', zacatek: 'Krok 1 · Loď' },
  // Cesta 10 (celek 11): video v kroku 1 je čtení (blok Video není section.blok), citlivá Volba v kroku 3 nic nezapíše.
  { slug: 'proc-delam-co-nechci', kroku: 8, pravidlo: 'cesta10-moje-pravidlo', spor: 'cesta10-vule-spor', zacatek: 'Krok 3 · Kdo si troufne?', zaver: /Jakou větou odejdeš/ },
  // Cesta 12 (celek 12): začíná Dialogem (uložený uzel „Co je člověk?“ ve 3. kroku), citlivá Volba v kroku 6 nic nezapíše,
  // závěr je odpověď podruhé (zaver: odpoved).
  { slug: 'kde-je-stesti-kdyz-o-vsechno-prijdu', kroku: 7, pravidlo: 'cesta12-moje-odpoved', spor: 'cesta12-spor', zacatek: 'Krok 3 · Co je člověk?', zaver: /Odpověz Filozofii podruhé/ },
  // Cesta 9 (celek 13): bez Sporu (střet nese Článek v kroku 4), dvakrát Slož argument, Najdi slabé místo, Břitva
  // jako kresba bez bloku; závěr je otázka (zaver: otazka).
  { slug: 'muze-rozum-dokazat-boha', kroku: 8, pravidlo: 'cesta9-moje-otazka', spor: '', zacatek: 'Krok 1 · Jen přemýšlením', zaver: /Jakou otázku si z cesty odnášíš/ },
  // Cesta 36 (celek 14): Cesta knihy v kroku 2 tlačítkem po zastávkách, Volba „Jen pro tebe“ v kroku 5 nic nezapíše,
  // závěr je dopis (zaver: dopis) a počáteční tah je Volba v kroku 3.
  { slug: 'co-kdyz-si-vira-a-rozum-odporuji', kroku: 8, pravidlo: 'cesta36-muj-dopis', spor: 'cesta36-bavlna', zacatek: 'Krok 3 · Dvě věty, které se hádají', zaver: /Napiš mu krátký dopis/ },
];

// Společná příprava (tests/e2e/strany.ts): okamžitý posun, ostrovy do okna přes prvního potomka.
const pripravit = (page: Page) => pripravitStranku(page);

/** Udělá v bloku jen to, co je k němu potřeba; nepovinná pole nechá být. Vrací druh bloku. */
async function odpovez(blok: Locator): Promise<string> {
  const tlacitko = (nazev: string | RegExp) => blok.getByRole('button', { name: nazev });
  if (await tlacitko(/^Další zastávka/).count()) {
    // Cesta knihy (celek 14): tlačítkem po zastávkách až do cíle, bez tažení.
    for (let i = 0; i < 12 && (await tlacitko(/^Další zastávka/).count()); i++) await tlacitko(/^Další zastávka/).click();
    return 'cesta-knihy';
  }
  if (await tlacitko('Tohle je můj tah').count()) {
    await blok.locator('.karta').nth(1).click();
    await tlacitko('Tohle je můj tah').click();
    return 'volba';
  }
  if (await tlacitko('Tohle je moje odpověď').count()) {
    // Článek: první odpověď na hlavní námitku, odkrýt Naproti tomu a Odpovídám, pak odpověď na námitku.
    await blok.getByRole('radio').first().check({ force: true });
    await tlacitko('Tohle je moje odpověď').click();
    const naNamitku = tlacitko(/^Ukázat odpověď na námitku/);
    if (await naNamitku.count()) await naNamitku.click();
    await expect(blok.locator('.blok__vazba')).toBeVisible();
    return 'clanek';
  }
  if (await blok.locator('.dialog__volba').count()) {
    // Dialog: v každém uzlu první volba, dokud rozhovor na nějakou čeká (doplňující otázka taky).
    for (let i = 0; (await blok.locator('.dialog__volba').count()) > 0 && i < 12; i++) await blok.locator('.dialog__volba').first().click();
    return 'dialog';
  }
  if (await tlacitko('Tohle je moje věta').count()) {
    // Úryvek s otázkou: první věta, důvod přeskočit, odkrýt odpovídající věty.
    await blok.locator('.veta').first().click();
    await tlacitko('Tohle je moje věta').click();
    if (await tlacitko('Pokračovat').count()) await tlacitko('Pokračovat').click();
    await tlacitko('Ukázat odpovídající věty').click();
    await expect(blok.locator('.veta--odpovida').first()).toBeVisible();
    return 'uryvek';
  }
  if (await tlacitko('Mám roztříděno').count()) {
    const sem = blok.getByRole('button', { name: /^Dát sem kartu/ });
    for (let i = 0; (await sem.count()) > 0 && i < 20; i++) await sem.nth(i % 3).click({ force: true });
    await tlacitko('Mám roztříděno').click();
    return 'roztrid';
  }
  if (await blok.locator('.hlas__moznost').count()) {
    // Porota: první možnost předem, pak předvybraný hlas po každém svědectví, nakonec Vynést rozhodnutí.
    await blok.locator('.hlas__moznost').first().click();
    for (let i = 0; i < 12 && (await blok.locator('.hlas__moznost').count()); i++) await blok.locator('.blok__pata .blok__tl--hlavni').click();
    await expect(blok.getByRole('region', { name: 'Rozhodnutí' })).toBeVisible();
    return 'porota';
  }
  if (await tlacitko('Tady stojím').count()) {
    await blok.getByRole('radio').nth(1).check({ force: true });
    await tlacitko('Tady stojím').click();
    await blok.locator('.skala').getByRole('radio').nth(3).check({ force: true });
    await tlacitko('Zapsat konečnou polohu').click();
    // Reflexe je po ruce, ale zavřená, a další krok je vidět bez ní.
    await expect(blok.locator('details.reflexe')).toHaveJSProperty('open', false);
    return 'spor';
  }
  if (await tlacitko('Rozhodnuto').count()) {
    await blok.getByRole('radio').first().check({ force: true });
    await tlacitko('Rozhodnuto').click();
    await blok.locator('.cip').first().click();
    await blok.locator('.zmenena').getByRole('radio').nth(1).check({ force: true });
    await blok.locator('.zmenena .blok__tl--hlavni').click();
    return 'zmena';
  }
  if (await tlacitko('Zkontrolovat pořadí').count()) {
    // Seřaď na ose: prohazovat karty a kontrolovat, po třech kontrolách Ukázat pořadí (nebo dřív sedí).
    for (let i = 0; i < 12 && (await tlacitko('Zkontrolovat pořadí').count()); i++) {
      if (await tlacitko('Ukázat pořadí').count()) { await tlacitko('Ukázat pořadí').click(); break; }
      const karty = blok.locator('.karta-osy');
      await karty.nth(i % 2).click();
      await karty.nth(2).click();
      if (await tlacitko('Zkontrolovat pořadí').isEnabled()) await tlacitko('Zkontrolovat pořadí').click();
    }
    await expect(blok.locator('.karta-osy__rok').first()).toBeVisible();
    return 'serad';
  }
  if (await blok.locator('.razitko-odpoved').count()) {
    // Kdo to řekl?: razítka po řadě, dokud karta nesedí, pak Další karta; po poslední kartě nic nezbývá.
    for (let i = 0; i < 40; i++) {
      if (await tlacitko('Další karta').count()) { await tlacitko('Další karta').click(); continue; }
      const volne = blok.locator('.razitko-odpoved:not(:disabled)');
      if (!(await volne.count())) break;
      await volne.first().click();
    }
    await expect(blok.getByRole('region', { name: 'Otočené karty' })).toBeVisible();
    return 'kdo-rekl';
  }
  if (await tlacitko('Zkontrolovat odhad').count()) {
    // Tipni si: dva odhady posuvníkem, pak Ukázat, jak to bylo (nebo dřív sedí).
    const vstup = blok.locator('.pravitko__vstup');
    for (const n of ['0', '1']) {
      if (!(await tlacitko('Zkontrolovat odhad').count())) break;
      await vstup.evaluate((e: HTMLInputElement, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }, n);
      if (await tlacitko('Zkontrolovat odhad').isEnabled()) await tlacitko('Zkontrolovat odhad').click();
    }
    if (await tlacitko('Ukázat, jak to bylo').count()) await tlacitko('Ukázat, jak to bylo').click();
    await expect(blok.locator('.pravitko__pravda')).toBeVisible();
    return 'tipni';
  }
  if (await blok.locator('.slepa').count()) {
    // Kde to bylo?: klepnutí do slepé mapy položí špendlík.
    await blok.locator('.slepa').click({ position: { x: 30, y: 30 } });
    return 'kde';
  }
  if (await blok.locator('.vystrizky .vystrizek').count()) {
    // Doplň citát: každý lístek jednou do mezery, dokud věta nesedí.
    const listky = blok.locator('.vystrizky .vystrizek');
    for (let i = 0; i < 3 && (await listky.count()); i++) await listky.nth(i).click();
    return 'doplnit';
  }
  if (await blok.locator('.par-listek').count()) {
    // Páry: pojem a situace po řadě, dokud se nenabídne Ukázat páry (nebo nesedí všechno).
    for (let i = 0; i < 30; i++) {
      if (await tlacitko('Ukázat páry').count()) { await tlacitko('Ukázat páry').click(); break; }
      const pojem = blok.locator('.par-listek--pojem:not(:disabled)');
      if (!(await pojem.count())) break;
      await pojem.first().click();
      await blok.locator('.par-listek--situace:not(:disabled)').nth(i % 2).click();
    }
    await expect(blok.getByRole('region', { name: 'Spojené páry' })).toBeVisible();
    return 'pary';
  }
  if (await blok.locator('.razitko-verdikt').count()) {
    // Pravý, nebo podvržený?: první razítko na každém ústřižku, pak Další ústřižek; nakonec souhrn s opravami.
    for (let i = 0; i < 20; i++) {
      if (await tlacitko('Další ústřižek').count()) { await tlacitko('Další ústřižek').click(); continue; }
      const r = blok.locator('.razitko-verdikt:not(:disabled)');
      if (!(await r.count())) break;
      await r.first().click();
    }
    await expect(blok.locator('.souhrn')).toBeVisible();
    return 'pravy';
  }
  if (await blok.locator('.veta-arg').count()) {
    // Najdi slabé místo: přeškrtnout první premisu a zapsat, bez nepovinného „Proč“.
    await blok.locator('button.veta-arg').first().click();
    await tlacitko('Zapsat do deníku').click();
    await expect(blok.getByRole('region', { name: 'Kdo stál s tebou' })).toBeVisible();
    return 'slabe';
  }
  if (await blok.locator('.razitko-volby').count()) {
    // Kdo by to řekl?: první filozof a zapsat, bez nepovinného „Proč“.
    await blok.locator('.razitko-volby').first().click();
    await tlacitko('Zapsat do deníku').click();
    await expect(blok.getByRole('region', { name: 'Atlas by vybral' })).toBeVisible();
    return 'kdo-by';
  }
  if (await tlacitko('Zkontrolovat').count()) {
    // Slož argument: karty z hromádky po řadě do řádků, kontrola, chybějící věta, volba bez nepovinného „Proč“.
    const radky = blok.locator('[data-radek]');
    for (let i = 0; i < (await radky.count()); i++) {
      await blok.locator('[data-hromadka] button[data-karta]').first().click();
      await radky.nth(i).locator('.radek__sem').click();
    }
    await tlacitko('Zkontrolovat').click();
    await tlacitko('Ukázat chybějící větu').click();
    await blok.locator('label.moznost').first().click();
    await tlacitko('Tohle bych napadl').click();
    return 'argument';
  }
  // Odkryj: vlastní pokus a porovnání.
  await blok.getByRole('textbox').first().fill('Zkouším to po svém.');
  await blok.locator('.blok__tl--hlavni').first().click();
  return 'odkryj';
}

for (const c of CESTY) {
  test(`celý průchod bez nepovinných polí · ${c.slug}`, async ({ page }) => {
    test.setTimeout(90_000);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const chyby: string[] = [];
    page.on('pageerror', (e) => chyby.push(e.message));
    const druhy: string[] = [];

    await page.goto(`/cesta/${c.slug}/`);
    await page.getByRole('link', { name: 'Začít cestu' }).click();
    for (let n = 1; n < c.kroku; n++) {
      await expect(page).toHaveURL(`/cesta/${c.slug}/${n}/`);
      await pripravit(page);
      const bloky = page.locator('.krok__obsah section.blok');
      const pocet = await bloky.count();
      if (pocet) {
        // Krok se dvěma bloky (odhad a čtení pokusu v cestě 3): první blok vede k textu pod sebou, další krok nabízí až poslední.
        for (let i = 0; i < pocet - 1; i++) {
          druhy.push(await odpovez(bloky.nth(i)));
          const niz = bloky.nth(i).getByRole('navigation', { name: 'Kam dál' }).getByRole('link');
          await expect(niz).toHaveAttribute('href', /^#/);
          await expect(niz).not.toHaveText(/Další krok/);
        }
        const blok = bloky.nth(pocet - 1);
        druhy.push(await odpovez(blok));
        const odkaz = blok.getByRole('navigation', { name: 'Kam dál' }).getByRole('link');
        if ((await odkaz.count()) && (await odkaz.getAttribute('href'))?.startsWith('#')) {
          // Pod blokem je ještě text s kresbou (šaty v cestě 1): blok vede k němu, dál vede lišta.
          await expect(odkaz).not.toHaveText(/Další krok/);
          await odkaz.click();
          await page.locator('.cesta-lista').getByRole('link', { name: /Další krok/ }).click();
        } else {
          // Po posledním bloku se rozsvítí Další krok v liště (K5) a je jedním klepnutím dosažitelný.
          await expect(odkaz).toHaveCount(0);
          const dal = page.locator('.cesta-lista [data-dalsi-krok]');
          await expect(dal).toHaveClass(/blok__tl--hlavni/);
          await dal.click();
        }
      } else {
        druhy.push('pribeh');
        await page.locator('.cesta-lista').getByRole('link', { name: /Další krok/ }).click();
      }
    }

    // Poslední krok: počáteční odpověď vedle pravidla; nepovinná otázka zůstane prázdná.
    await expect(page).toHaveURL(`/cesta/${c.slug}/${c.kroku}/`);
    await pripravit(page);
    // Hra herny pod Závěrem cesty (Pravý, nebo podvržený? v cestě 1, herna-v1, T) se odehraje jako v jiných krocích.
    const hry = page.locator('.krok__obsah section.blok:has(.razitko-verdikt, .veta-arg, .razitko-volby, .razitko-odpoved, .karta-osy, .pravitko, .slepa, .vystrizky, .par-listek)');
    for (let i = 0; i < (await hry.count()); i++) druhy.push(await odpovez(hry.nth(i)));
    const panel = page.getByRole('region', { name: 'Na začátku a teď' });
    await expect(panel.locator('.zacatek')).toContainText(c.zacatek);
    await expect(panel.locator('.zacatek .cast').first()).not.toBeEmpty();
    // Cesta 10 končí větou na odchod, cesta 12 odpovědí podruhé, ostatní pravidlem (pravidlo pestrosti 9).
    await panel.getByRole('textbox', { name: 'zaver' in c ? c.zaver : /Napiš svoje pravidlo/ }).fill('Moje pravidlo po cestě.');
    await expect(panel.getByRole('textbox', { name: /Co se změnilo/ })).toBeVisible();
    // Pod závěrem sebehodnocení (herna-v1, K5): dvě nepovinná pole, průchod je nechá prázdná.
    const sebe = page.getByRole('region', { name: 'Kam tě cesta dovedla?' });
    await expect(sebe.getByRole('textbox')).toHaveCount(2);
    await page.getByRole('link', { name: 'Dokončit cestu' }).click();
    await expect(page).toHaveURL(`/cesta/${c.slug}/#hotovo`);
    await expect(page.getByRole('status')).toContainText('Cestu jsi prošel celou.');

    // Každá cesta má vlastní pokus, Spor i nový případ; průchod žádný blok nevynechal.
    if (c.spor) expect(druhy).toContain('spor');
    // Přídavky herny v cestách (herna-v1, T): průchod je zná a odehraje.
    if (c.slug === 'kdy-mam-dobry-duvod-verit') expect(druhy).toContain('pravy');
    if (c.slug === 'kolik-je-dost') expect(druhy).toContain('slabe');
    if (c.slug === 'proc-delam-co-nechci') expect(druhy).toEqual(expect.arrayContaining(['uryvek', 'kdo-by', 'zmena']));
    if (c.slug === 'kde-je-stesti-kdyz-o-vsechno-prijdu') expect(druhy.filter((d) => d === 'dialog')).toHaveLength(5);
    if (c.slug === 'muze-rozum-dokazat-boha') expect(druhy).toEqual(expect.arrayContaining(['clanek', 'slabe', 'argument']));
    if (c.slug === 'co-kdyz-si-vira-a-rozum-odporuji') expect(druhy).toEqual(expect.arrayContaining(['cesta-knihy', 'roztrid', 'spor', 'zmena', 'kdo-rekl']));
    expect(druhy.filter((d) => d !== 'pribeh').length).toBeGreaterThanOrEqual(c.kroku - 3);
    expect(chyby).toEqual([]);

    const d = await page.evaluate(() => JSON.parse(localStorage.getItem('atlas-denik') ?? '{}'));
    const zapis = (id: string) => d.zapisy.find((z: { id: string }) => z.id === id);
    expect(zapis(c.pravidlo).odpoved).toBe('Moje pravidlo po cestě.');
    // Citlivá Volba (ukladat: false) nezapíše nic: ani zápis, ani stav bloku.
    if (c.slug === 'proc-delam-co-nechci') {
      expect(zapis('cesta10-sam-bych-nesel')).toBeUndefined();
      expect(d.bloky['cesta10-sam-bych-nesel']).toBeUndefined();
    }
    if (c.slug === 'kde-je-stesti-kdyz-o-vsechno-prijdu') {
      expect(zapis('cesta12-ty')).toBeUndefined();
      expect(d.bloky['cesta12-ty']).toBeUndefined();
    }
    // Nic nepovinného se nezapsalo: Spor má jen polohy, otázka o změně, sebehodnocení a návrat v deníku nejsou.
    if (c.spor) {
      expect(zapis(c.spor).odpoved).toMatch(/^Na začátku: [^.]+\. Po argumentech: [^.]+\.$/);
      expect(d.bloky[c.spor].reflexe).toBeNull();
    }
    expect(d.zapisy.some((z: { id: string }) => /-zmena$|-navrat$|-umim$|-nejsem$/.test(z.id))).toBe(false);
    expect(d.zapisy.every((z: { odpoved: string }) => !/Proč:|Co mě (posunulo|udrželo)/.test(z.odpoved))).toBe(true);
    expect(Date.now() - Date.parse(d.cesty[c.slug].dokonceno)).toBeLessThan(120_000);

    // Deník hned po cestě nic nenabízí; zápisy z cesty v něm jsou.
    await page.goto('/denik/');
    await expect(page.locator('.kapitoly')).toContainText('Moje pravidlo po cestě.');
    await expect(page.getByRole('region', { name: 'Návrat', exact: true })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Zkusit' })).toHaveCount(0);
  });
}
