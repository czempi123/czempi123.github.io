// Dluh antiky, P7a: pokus Achilles a želva a profily Zénóna z Eleje, Démokrita a Pyrrhóna. P7b: profily Zénóna z Kitia,
// Chrýsippa a Cicerona a pokus Karneadova deska. P7c: profily Plótína a Hypatie. Průchod studenta jen klávesnicí,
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

/** Stojí citát v textu až za blokem? */
const za = (page: Page, id: string, citat: string) => page.evaluate(([i, c]) => {
  const b = document.getElementById(i)!;
  const cit = [...document.querySelectorAll('.citat')].filter((x) => x.textContent!.includes(c));
  return cit.length > 0 && cit.every((x) => !!(b.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING));
}, [id, citat]);

for (const sirka of [390, 1440]) {
  test.describe(`${sirka} px`, () => {
    test.use({ viewport: { width: sirka, height: 900 }, contextOptions: { reducedMotion: 'reduce' } });

    test('Achilles a želva: závod, hned za ním slabé místo a dvě Aristotelovy odpovědi', async ({ page }) => {
      await page.goto('/pokus/achilles-a-zelva/');
      const zavod = await blok(page, 'zavod-s-zelvou');
      for (let i = 0; i < 3; i++) await stiskni(zavod.getByRole('button', { name: 'Doběhnout k želvě' }));
      await stiskni(zavod.getByRole('button', { name: 'Pustit čas' }));
      await expect(zavod.locator('.kresba__popis')).toContainText('Který krok důkazu tedy neplatí?');

      const slabe = await blok(page, 'pokus-achilles-slabe');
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
      await expect(page.locator('#sip a[href="/pokus/achilles-a-zelva/"]')).toBeVisible();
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

    test('Zénón z Kitia: citát o ztroskotání až za obrazy, ztráta věci, ne člověka', async ({ page }) => {
      await page.goto('/osobnost/zenon-z-kitia/');
      const obrazy = await blok(page, 'zenon-ztroskotani');
      await expect(obrazy).toBeVisible();
      expect(await za(page, 'zenon-ztroskotani', 'Teprve když jsem ztroskotal')).toBe(true);
      await expect(page.locator('#lod')).toContainText('Kdo ztratil blízkého člověka, pro toho tahle věta není.');
      const plast = await blok(page, 'zenon-za-plast');
      await expect(plast).not.toContainText('Filozofa je nejlepší chytit za uši');
      await plast.getByRole('textbox').first().fill('Řekni mi, proč tam nemám chodit.');
      await stiskni(plast.getByRole('button', { name: 'Porovnat se Zénónem' }));
      await expect(plast).toContainText('Filozofa je nejlepší chytit za uši');
    });

    test('Chrýsippos: zastánce se ukáže až po odpovědi a po změně odpovědi se vymění', async ({ page }) => {
      await page.goto('/osobnost/chrysippos/');
      const volba = await blok(page, 'chrysippos-termin');
      const strany = page.locator('[data-strany="chrysippos-termin"]');
      await expect(page.locator('.strany__cekani')).toContainText('Nejdřív si nahoře vyber.');
      await expect(strany).toBeHidden();
      await stiskni(volba.getByRole('radio').nth(1), 'Space');
      await stiskni(volba.getByRole('button').first());
      await expect(strany.locator('.strana--tvoje')).toContainText('Za tebou by stál učitel.');
      await expect(page.locator('.strany__cekani')).toBeEmpty();
      const ohlas = page.locator('.strany__cekani + [role="status"]');
      await expect(ohlas).toHaveText('Pod blokem se ukázalo: Na tvé straně. Za tebou by stál učitel.');
      await expect(strany.locator('.strany__jine > .strana')).toHaveCount(1);
      await page.reload();
      await expect(strany.locator('.strana--tvoje')).toContainText('Za tebou by stál učitel.');
      await expect(ohlas).toBeEmpty();
      await page.evaluate(() => {
        const d = JSON.parse(localStorage.getItem('atlas-denik')!);
        d.bloky['chrysippos-termin'].vyber = 0;
        localStorage.setItem('atlas-denik', JSON.stringify(d));
        dispatchEvent(new CustomEvent('atlas-denik'));
      });
      await expect(strany.locator('.strana--tvoje')).toContainText('Za tebou by stál žák.');
      await expect(strany.locator('.strany__stitek')).toHaveCount(1);
      await expect(page.locator('#strceni')).toContainText('Za to, co udělal, může on.');
    });

    test('Cicero: Philův citát až za cizí řečí, chybějící slovo a popravy bez soudu', async ({ page }) => {
      await page.goto('/osobnost/cicero/');
      await blok(page, 'cicero-telefony');
      expect(await za(page, 'cicero-telefony', 'Míváš ve zvyku mluvit pro obě strany')).toBe(true);
      const doplnit = await blok(page, 'cicero-doplnit-autorita');
      await expect(doplnit).not.toContainText('Slavné jméno je autorita');
      const soud = await blok(page, 'cicero-spiklenci');
      await soud.getByRole('textbox').first().fill('Nechal bych je pod stráží.');
      await stiskni(soud.getByRole('button', { name: 'Porovnat s Ciceronem' }));
      await expect(soud).toContainText('před soudem promluvit nesměli');
    });

    test('Karneadova deska: čtyři změny, pak hlasy a hra, žádná rada, čí život váží míň', async ({ page }) => {
      await page.goto('/pokus/karneadova-deska/');
      const deska = await blok(page, 'karneadova-deska');
      await stiskni(deska.getByRole('radio').first(), 'Space');
      await stiskni(deska.getByRole('button', { name: 'Rozhodnuto' }));
      for (const zmena of ['Někdo se dívá', 'Deska je tvoje', 'Doplavali jste k ní oba naráz', 'Drží ji ten, kdo loď potopil']) {
        await expect(deska.getByRole('radio', { name: zmena })).toBeAttached();
      }
      await stiskni(deska.getByRole('radio', { name: 'Doplavali jste k ní oba naráz' }), 'Space');
      await expect(deska).toContainText('jste stejně silní');
      await expect(deska).not.toContainText('záleží míň');
      await expect(page.locator('#hlas-cicero')).toContainText('Jenže kdo by něco takového směl určit?');
      await expect(page.locator('#hlas-karneades')).toContainText('Ublížit druhému je zlo');
      const poradi = await page.evaluate(() => {
        const [h, k] = [document.getElementById('hlas-cicero')!, document.getElementById('karneadova-deska-kdo-by')!];
        return !!(h.compareDocumentPosition(k) & Node.DOCUMENT_POSITION_FOLLOWING);
      });
      expect(poradi).toBe(true);
    });

    test('Plótínos: socha, úryvek o narovnání, slunce až po odpovědi a účty dětí', async ({ page }) => {
      await page.goto('/osobnost/plotinos/');
      const socha = await blok(page, 'socha');
      await stiskni(socha.getByRole('button', { name: 'Odseknout', exact: true }));
      await expect(socha.locator('.kresba__popis')).toContainText('pod ní svítí zlato');
      // Text před sochou neprozradí, kde se dláto zastaví, a text za ní její věty neopakuje.
      const mimoSochu = await page.locator('#prace-na-sobe').evaluate((e) => {
        const kopie = e.cloneNode(true) as HTMLElement;
        kopie.querySelector('[id="socha"]')!.remove();
        // Náhradní text kresby pro prohlížeč bez JavaScriptu student se skriptem nevidí.
        kopie.querySelectorAll('noscript, script, style').forEach((n) => n.remove());
        return kopie.textContent!;
      });
      expect(mimoSochu).not.toMatch(/zlat|není nános|dláto se zastaví/);

      const uryvek = await blok(page, 'plotinos-uryvek-socha');
      await stiskni(uryvek.locator('.veta').nth(3));
      await stiskni(uryvek.getByRole('button', { name: 'Tohle je moje věta' }));
      await stiskni(uryvek.getByRole('button', { name: 'Pokračovat' }));
      await expect(uryvek).toContainText('narovnat křivé znamená, že ta věc zůstane');

      const slunce = await blok(page, 'plotinos-bez-ubytku');
      await expect(slunce).not.toContainText('Plótínos ukázal na slunce');
      await slunce.getByRole('textbox').first().fill('Písničku.');
      await stiskni(slunce.getByRole('button', { name: 'Porovnat s Plótínem' }));
      await expect(slunce).toContainText('Plótínos ukázal na slunce');
      expect(await za(page, 'plotinos-bez-ubytku', 'zpívá kolem sbormistra')).toBe(true);
      await expect(page.locator('#slunce a[href="/osobnost/augustin/#milan"]')).toBeAttached();

      const ucty = await blok(page, 'plotinos-ucty');
      await expect(ucty).not.toContainText('ať mají majetek v pořádku');
      await stiskni(ucty.getByRole('radio').first(), 'Space');
      await stiskni(ucty.getByRole('button').first());
      await expect(ucty).toContainText('ať mají majetek v pořádku');
    });

    test('Hypatia: odkud k ní jezdili, volba před Synésiem, astroláb a protihlas hned za vraždou', async ({ page }) => {
      await page.goto('/osobnost/hypatia/');
      await expect(page.locator('main')).toContainText('Její vlastní slova se nedochovala');
      const kde = await blok(page, 'hypatia-odkud-jezdili');
      await expect(kde).not.toContainText('Kyrén');
      await expect(kde).toContainText('Šipkami posuneš kříž');
      await stiskni(kde.locator('.slepa'));
      await expect(kde).toContainText('Synésios přijel z Kyrény');
      await expect(kde).not.toContainText('Šipkami posuneš kříž');
      await expect(kde).not.toContainText('Hypatia v');

      const volba = await blok(page, 'hypatia-spoluzacka');
      await stiskni(volba.getByRole('radio').nth(1), 'Space');
      await stiskni(volba.getByRole('button').first());
      await expect(volba).toContainText('Klára ví, na čem je');
      expect(await za(page, 'hypatia-spoluzacka', 'Matko, sestro, učitelko.')).toBe(true);

      await expect(page.locator('#hvezda')).toContainText('Synésios s její pomocí navrhl astroláb');
      const astrolab = await blok(page, 'astrolab');
      await stiskni(astrolab.getByRole('button').first());
      await expect(astrolab.locator('.kresba__popis')).toContainText('Kotouč visí');

      const smrt = page.locator('#co-se-rozneslo');
      await expect(smrt).toContainText('V březnu 415 ji cestou domů přepadl a zabil dav křesťanů.');
      await expect(smrt.locator('.citat')).toContainText('Lidem, kdo smýšlejí po Kristu, jsou vraždy a boje úplně cizí.');
      // Do textu nesmí (docs/podklady/antika-dluh-3.md › Její smrt).
      await expect(page.locator('main')).not.toContainText(/Kyrill|vlekl|svlékl|knihovn|protože byla (žena|vědkyně)/);
    });
  });
}

test('otázka 7: Pyrrhón má hlas s citátem a odkaz na profil', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('atlas-denik', JSON.stringify({ verze: 1, zapisy: [], vyzvy: [], navstivene: [], bloky: { 'otazka-jak-poznam-pravdu': { preskoceno: true } }, aktivita: [], cesty: {} })));
  await page.goto('/otazka/jak-poznam-pravdu/');
  await expect(page.locator('#hlas-pyrrhon .citat')).toContainText('Nic není spíš takové než onaké.');
  await expect(page.locator('#hlas-pyrrhon a[href="/osobnost/pyrrhon/"]').first()).toBeAttached();
});

test('živé stránky: u knihkupce nečte Zénón, ale knihkupec', async ({ page }) => {
  await page.goto('/smer/stoicismus/');
  await expect(page.locator('#zalozeni')).toContainText('který zrovna četl nahlas z knihy o Sókratovi');
  await expect(page.locator('#zalozeni')).not.toContainText('asi třicet');
  await page.goto('/osobnost/krates-a-hipparchia/');
  await expect(page.locator('#hrnec-polevky')).toContainText('který zrovna četl nahlas z knihy o Sókratovi');
});

test('bez JavaScriptu je spor o obilí celý', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/osobnost/chrysippos/');
  await expect(page.locator('[data-strany="chrysippos-termin"] .strana')).toHaveCount(2);
  for (const s of await page.locator('[data-strany="chrysippos-termin"] .strana').all()) await expect(s).toBeVisible();
  await ctx.close();
});
