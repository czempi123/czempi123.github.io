// Dluh antiky, P7a: pokus Achilleus a želva a profily Zénóna z Eleje, Démokrita a Pyrrhóna. Průchod studenta jen klávesnicí,
// citát jako odpověď až po vlastním pokusu a hranice Pyrrhónova klidu. Kresby samy hlídá kresby-antika.spec.ts,
// přístupnost, přesah a snímky celých stránek prohlidka.spec.ts.
import { test, expect, type Locator, type Page } from '@playwright/test';

async function blok(page: Page, id: string): Promise<Locator> {
  const b = page.locator(`[id="${id}"]`);
  await b.scrollIntoViewIfNeeded();
  await expect(page.locator(`astro-island:has([id="${id}"])`)).not.toHaveAttribute('ssr', /.*/);
  return b;
}
async function stiskni(l: Locator, klavesa = 'Enter') {
  await l.focus();
  await l.press(klavesa);
}

for (const sirka of [390, 1440]) {
  test.describe(`${sirka} px`, () => {
    test.use({ viewport: { width: sirka, height: 900 }, contextOptions: { reducedMotion: 'reduce' } });

    test('Achilleus a želva: závod, hned za ním slabé místo a dvě Aristotelovy odpovědi', async ({ page }) => {
      await page.goto('/pokus/achilleus-a-zelva/');
      const zavod = await blok(page, 'zavod-s-zelvou');
      for (let i = 0; i < 3; i++) await stiskni(zavod.getByRole('button', { name: 'Doběhnout k želvě' }));
      await stiskni(zavod.getByRole('button', { name: 'Pustit čas' }));
      await expect(zavod.locator('.kresba__popis')).toContainText('Který krok důkazu tedy neplatí?');

      const slabe = await blok(page, 'pokus-achilleus-slabe');
      await expect(slabe).not.toContainText('Když je něco nekonečné dělením');
      await stiskni(slabe.locator('button.veta-arg').nth(1));
      await stiskni(slabe.getByRole('button', { name: 'Zapsat do deníku' }));
      await expect(slabe).toContainText('Když je něco nekonečné dělením, jde to.');
      await expect(page.locator('#hlas-diogenes')).toContainText('začal chodit');
      await expect(page.locator('#hlas-aristoteles .citat')).toContainText('A přece ho dohoní');
    });

    test('Zénón: volba s Zénónovou odpovědí až po studentovi a odkaz na závod', async ({ page }) => {
      await page.goto('/osobnost/zenon-z-eleje/');
      const volba = await blok(page, 'zenon-dukaz-ktery-nesedi');
      await expect(volba).not.toContainText('ještě větší nesmysly');
      await stiskni(volba.getByRole('radio').first(), 'Space');
      await stiskni(volba.getByRole('button').first());
      await expect(volba).toContainText('ještě větší nesmysly');
      await expect(page.locator('#sip a[href="/pokus/achilleus-a-zelva/"]')).toBeVisible();
    });

    test('Démokritos: student mluví za smysly dřív, než si přečte jejich větu', async ({ page }) => {
      await page.goto('/osobnost/demokritos/');
      const dialog = await blok(page, 'demokritos-smysly');
      await expect(dialog).not.toContainText('Ubohý rozume');
      await stiskni(dialog.getByRole('button', { name: 'A jak ses o atomech dozvěděl?' }));
      await expect(dialog).toContainText('Od téhle chvíle věřím jen sobě.');
      const zaDialogem = await page.evaluate(() => {
        const d = document.getElementById('demokritos-smysly')!;
        const c = [...document.querySelectorAll('.citat')].find((x) => x.textContent!.includes('Ubohý rozume'))!;
        return !!(d.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING);
      });
      expect(zaDialogem).toBe(true);
    });

    test('Pyrrhón: prasátko a hranice klidu platí i bez vyzkoušení vah', async ({ page }) => {
      await page.goto('/osobnost/pyrrhon/');
      const z = await blok(page, 'pyrrhon-prasatko');
      await expect(z).not.toContainText('Proč zrovna prasátko');
      await stiskni(z.getByRole('radio').first(), 'Space');
      await stiskni(z.getByRole('button', { name: 'Rozhodnuto' }));
      await stiskni(z.getByRole('radio', { name: 'Do lodi teče' }), 'Space');
      await expect(z).toContainText('Kdo vezme kbelík, pomůže.');
      await expect(page.locator('#vahy-duvodu')).toContainText('Pomáhá tomu, kdo je silnější.');
    });
  });
}

test('otázka 7: Pyrrhón má hlas s citátem a odkaz na profil', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('atlas-denik', JSON.stringify({ verze: 1, zapisy: [], vyzvy: [], navstivene: [], bloky: { 'otazka-jak-poznam-pravdu': { preskoceno: true } }, aktivita: [], cesty: {} })));
  await page.goto('/otazka/jak-poznam-pravdu/');
  await expect(page.locator('#hlas-pyrrhon .citat')).toContainText('Nic není spíš takové než onaké.');
  await expect(page.locator('#hlas-pyrrhon a[href="/osobnost/pyrrhon/"]').first()).toBeAttached();
});
