// Mapa při čtení a nálada stránky (celek 11, K3) na Augustinově portrétu: na 390 a 1440 px ve světlém i tmavém
// režimu posun stránky mění čtenou kapitolu, bod, trasy, popisek a lištu; axe (WCAG 2 AA) na nejtemnějším
// a nejsvětlejším stupni nálady; klávesnice (lišta na telefonu, Escape); mapa nepřekrývá sloupec a s koncem
// kapitol odjede; omezený pohyb (bez tahu, nálada skokem), Klidný režim (bez nálady) a stránka bez míst kapitol.
// Logiku hlídá tests/data/mapa-pri-cteni.test.ts, kontrast tokenů nálady tests/data/kontrast.test.ts.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const SIRKY = [
  { sirka: 390, vyska: 844 },
  { sirka: 1440, vyska: 900 },
];
const REZIMY = ['light', 'dark'] as const;
const KAPITOLY = [
  { kotva: 'hrusky', cislo: '01', kde: 'Thagaste, 370', misto: 'thagaste' },
  { kotva: 'kartago', cislo: '02', kde: 'Kartágo, 373', misto: 'kartago' },
  { kotva: 'milan', cislo: '03', kde: 'Milán, 384', misto: 'milan' },
  { kotva: 'zahrada', cislo: '04', kde: 'Milán, 386', misto: 'milan' },
  { kotva: 'ostia', cislo: '05', kde: 'Ostia, 387', misto: 'ostia' },
  { kotva: 'hippo', cislo: '06', kde: `Hippo Regius, 410`, misto: 'hippo' },
];

async function axe(page: Page) {
  const v = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  const popis = v.violations.map((x) => `${x.id}: ${x.help}\n  ${x.nodes.slice(0, 5).map((n) => `${n.target.join(' ')} ${n.failureSummary?.split('\n')[1] ?? ''}`).join('\n  ')}`);
  expect(popis, popis.join('\n')).toEqual([]);
}
/** Posun tak, aby čára čtení (asi třetina okna pod lištami) ležela kus pod začátkem kapitoly. */
async function kKapitole(page: Page, kotva: string) {
  await page.evaluate((k) => {
    const el = document.getElementById(k)!;
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.2, behavior: 'instant' });
  }, kotva);
}
const nalada = (page: Page) => page.evaluate(() => Number(document.documentElement.style.getPropertyValue('--nalada') || 0));
async function otevrit(page: Page, sirka: number, vyska: number, rezim: 'light' | 'dark', pohyb: 'reduce' | 'no-preference' = 'reduce') {
  await page.setViewportSize({ width: sirka, height: vyska });
  await page.emulateMedia({ colorScheme: rezim, reducedMotion: pohyb });
  await page.goto('/osobnost/augustin/');
  await page.evaluate(() => document.fonts.ready);
}

for (const { sirka, vyska } of SIRKY) {
  for (const rezim of REZIMY) {
    const pr = `${sirka}-${rezim === 'light' ? 'svetly' : 'tmavy'}`;

    test(`posun stránky mění kapitolu na mapě i náladu · ${pr}`, async ({ page }) => {
      const chyby: string[] = [];
      page.on('pageerror', (e) => chyby.push(e.message));
      await otevrit(page, sirka, vyska, rezim);
      const mapa = page.locator('.mapa-cteni');
      const siroka = sirka >= 1100;
      // Před první kapitolou: nic se nečte, papír obyčejný, na notebooku mapa s místy příběhu.
      await expect(page.locator('html')).not.toHaveAttribute('data-nalada', /.*/);
      expect(await nalada(page)).toBe(0);
      await expect(mapa).not.toHaveAttribute('data-aktivni', /.*/);
      // Místa přibývají s příběhem: před první kapitolou na mapě žádné není.
      await expect(mapa.locator('.cteni-misto:visible')).toHaveCount(0);
      if (siroka) await expect(mapa.locator('.mapa-cteni__kde')).toHaveText('Místa příběhu');
      else await expect(mapa.locator('.mapa-cteni__lista')).toBeHidden();

      for (const [i, k] of KAPITOLY.entries()) {
        await kKapitole(page, k.kotva);
        await expect(mapa).toHaveAttribute('data-aktivni', '');
        await expect(page.locator('html')).toHaveAttribute('data-nalada', '');
        const kde = siroka ? mapa.locator('.mapa-cteni__kde') : mapa.locator('.mapa-cteni__lista');
        await expect(kde).toContainText(k.cislo);
        await expect(kde).toContainText(k.kde);
        await expect(mapa.locator(`[data-misto="${k.misto}"]`)).toHaveAttribute('data-stav', 'ted');
        // Na mapě jsou jen místa, kam čtení došlo (Milán dvakrát za sebou je jedno místo).
        if (siroka) await expect(mapa.locator('.cteni-misto:visible')).toHaveCount(new Set(KAPITOLY.slice(0, i + 1).map((x) => x.misto)).size);
        // Trasa vede z místa předchozí kapitoly; dvě kapitoly v Miláně za sebou trasu nemají.
        const ted = mapa.locator('.cteni-trasa[data-stav="ted"]');
        if (i === 0 || k.kotva === 'zahrada') await expect(ted).toHaveCount(0);
        else await expect(ted).toHaveAttribute('data-krok', String(i));
        await expect(mapa.locator('.cteni-trasa[data-stav="drive"]')).toHaveCount(Math.max(0, [0, 0, 1, 2, 2, 3][i]));
      }
      // Nálada: Milán nejtemnější, Ostia nejsvětlejší (hodnoty z frontmatteru, kolem hranic se prolínají).
      await kKapitole(page, 'milan');
      await page.evaluate(() => scrollBy({ top: 200, behavior: 'instant' }));
      await expect.poll(() => nalada(page)).toBeGreaterThan(0.8);
      await kKapitole(page, 'ostia');
      await page.evaluate(() => scrollBy({ top: 150, behavior: 'instant' }));
      await expect.poll(() => nalada(page)).toBeLessThan(0.1);
      // Za poslední kapitolou: nic se nečte a papír je zase obyčejný.
      await page.locator('#doba-a-lide, .doba').first().evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
      await expect(mapa).not.toHaveAttribute('data-aktivni', /.*/);
      await expect.poll(() => nalada(page)).toBe(0);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
      expect(chyby).toEqual([]);
    });

    test(`axe na nejtemnějším a nejsvětlejším stupni nálady a snímky · ${pr}`, async ({ page }) => {
      await otevrit(page, sirka, vyska, rezim);
      for (const [kotva, nazev] of [['milan', 'nejtemnejsi'], ['ostia', 'nejsvetlejsi']] as const) {
        await kKapitole(page, kotva);
        await page.evaluate(() => scrollBy({ top: 200, behavior: 'instant' }));
        // Ostia: počkat, až nálada klesne z Milána (jinak by poll prošel ještě s hodnotou předchozí kapitoly).
        if (kotva === 'milan') await expect.poll(() => nalada(page)).toBeGreaterThanOrEqual(0.84);
        else await expect.poll(() => nalada(page)).toBeLessThan(0.1);
        // Okraje okna na notebooku: vrstva má průhlednost nálady (plynule, bez kroku), na telefonu není.
        const okraj = page.locator('.nalada-okraj');
        // Průhlednost dobíhá přechodem za náladou: čekat, až ji dorovná (revize R: přímé čtení občas chytilo Milán).
        if (sirka >= 1100) {
          const cil = await nalada(page);
          await expect.poll(async () => Number(await okraj.evaluate((e) => getComputedStyle(e).opacity))).toBeCloseTo(cil, 1);
        }
        else await expect(okraj).toBeHidden();
        await axe(page);
        await page.screenshot({ path: `test-results/snimky/mapa-cteni-${nazev}-${pr}.png` });
      }
    });
  }
}

test('notebook: mapa stojí vedle sloupce a s koncem kapitol odjede', async ({ page }) => {
  for (const sirka of [1100, 1280, 1440]) {
    await otevrit(page, sirka, 900, 'light');
    for (const k of ['hrusky', 'zahrada']) {
      await kKapitole(page, k);
      const panel = await page.locator('.mapa-cteni__panel').boundingBox();
      const list = await page.locator(`#${k} .kapitola__list`).boundingBox();
      expect(panel!.x, `${sirka} ${k}`).toBeGreaterThanOrEqual(list!.x + list!.width + 16);
      expect(panel!.x + panel!.width).toBeLessThanOrEqual(sirka);
    }
    // Za poslední kapitolou mapa nepřekryje Dobu a lidi, která je přes celou šířku.
    await page.evaluate(() => {
      const h = document.getElementById('hippo')!;
      scrollTo({ top: h.getBoundingClientRect().bottom + scrollY - 200, behavior: 'instant' });
    });
    // Lepkavá mapa po posunu ještě dojíždí: měří se, dokud nedojede (revize celku 11, nález 8).
    await expect.poll(async () => {
      const panel = await page.locator('.mapa-cteni__panel').boundingBox();
      const konec = await page.locator('#hippo').evaluate((e) => e.getBoundingClientRect().bottom);
      return panel!.y + panel!.height - konec;
    }, { message: `${sirka}: mapa za koncem kapitol` }).toBeLessThanOrEqual(1);
  }
});

test('telefon: lišta mapy jen klávesnicí, Escape zavře a vrátí fokus', async ({ page }) => {
  await otevrit(page, 390, 844, 'light');
  await kKapitole(page, 'kartago');
  const lista = page.locator('.mapa-cteni__lista');
  await expect(lista).toBeVisible();
  const r = await lista.boundingBox();
  expect(r!.height).toBeGreaterThanOrEqual(44);
  // Nad spodní lištou telefonu, ne přes ni.
  const spodni = await page.locator('nav.lista').boundingBox();
  expect(r!.y + r!.height).toBeLessThanOrEqual(spodni!.y);
  // Pod lištou leží pás papíru na celou šířku až ke spodní liště: řádek textu se neusekne vedle lišty (nález 6).
  const pas = await page.locator('.mapa-cteni').evaluate((e) => {
    const b = getComputedStyle(e, '::before');
    const r = e.getBoundingClientRect();
    return { barva: b.backgroundColor, sirka: r.width, dole: r.bottom, nahore: r.top };
  });
  expect(pas.barva).not.toBe('rgba(0, 0, 0, 0)');
  expect(pas.sirka).toBe(390);
  expect(Math.abs(pas.dole - spodni!.y)).toBeLessThanOrEqual(1);
  expect(pas.nahore).toBeLessThan(r!.y);
  await lista.focus();
  await page.keyboard.press('Enter');
  await expect(lista).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.mapa-cteni__panel')).toBeVisible();
  await expect(page.locator('.mapa-cteni [data-misto="kartago"]')).toHaveAttribute('data-stav', 'ted');
  await page.screenshot({ path: 'test-results/snimky/mapa-cteni-rozbalena-390.png' });
  await page.keyboard.press('Escape');
  await expect(lista).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('.mapa-cteni__panel')).toBeHidden();
  await expect(lista).toBeFocused();
  // Klepnutí jinam rozbalenou mapu zavře.
  await lista.click();
  await expect(page.locator('.mapa-cteni__panel')).toBeVisible();
  await page.mouse.click(20, 300);
  await expect(page.locator('.mapa-cteni__panel')).toBeHidden();
});

test('telefon: lišta ustoupí, když pod ní leží blok', async ({ page }) => {
  await otevrit(page, 390, 844, 'light');
  // Blok v kapitole Zahrada: posunout tak, aby ležel u spodní hrany nad spodní lištou.
  const blok = page.locator('#zahrada .blok, #hippo .blok').first();
  await blok.evaluate((e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - innerHeight + 200, behavior: 'instant' }));
  await expect(page.locator('.mapa-cteni')).toHaveAttribute('data-ustup', '');
  await expect(page.locator('.mapa-cteni__lista')).toBeHidden();
});

test('plný pohyb: tužka dotáhne trasu jen čtením dopředu; omezený pohyb nic nehýbe', async ({ page }) => {
  await otevrit(page, 1440, 900, 'light', 'no-preference');
  await kKapitole(page, 'hrusky');
  await expect(page.locator('.mapa-cteni [data-misto="thagaste"]')).toHaveAttribute('data-stav', 'ted');
  await kKapitole(page, 'kartago');
  const trasa = page.locator('.cteni-trasa[data-krok="1"]');
  await expect(trasa).toHaveAttribute('data-tah', '');
  expect(await trasa.locator('.cteni-trasa__cara').evaluate((e) => e.getAnimations().filter((a) => Number(a.effect?.getTiming().duration) > 1).length)).toBe(1);
  // Zpět do Thagaste a znovu do Kartága z Milána (couvání): bez tahu.
  await kKapitole(page, 'milan');
  await expect(page.locator('.mapa-cteni [data-misto="milan"]')).toHaveAttribute('data-stav', 'ted');
  await kKapitole(page, 'kartago');
  await expect(trasa).toHaveAttribute('data-stav', 'ted');
  await expect(trasa).not.toHaveAttribute('data-tah', /.*/);

  await otevrit(page, 1440, 900, 'light', 'reduce');
  await kKapitole(page, 'hrusky');
  await kKapitole(page, 'kartago');
  const bezi = await page.locator('.mapa-cteni').evaluate((e) => e.getAnimations({ subtree: true }).filter((a) => Number(a.effect?.getTiming().duration) > 1).length);
  expect(bezi).toBe(0);
  // Nálada skokem: 40 px před začátkem Hrušek obyčejný papír, 40 px za ním hned hodnota Hrušek (0,45 po kroku 0,02).
  for (const [posun, cekej] of [[-40, 0], [40, 0.46]]) {
    await page.evaluate((p) => {
      const h = document.getElementById('hrusky')!;
      scrollTo({ top: h.getBoundingClientRect().top + scrollY - innerHeight * 0.4 + p, behavior: 'instant' });
    }, posun);
    await expect.poll(() => nalada(page)).toBe(cekej);
  }
});

test('Klidný režim: papír bez nálady; stránka bez míst kapitol nemá mapu ani náladu', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('atlas-klidny', '1'));
  await otevrit(page, 1440, 900, 'light');
  await kKapitole(page, 'milan');
  await expect.poll(() => nalada(page)).toBeGreaterThan(0.5);
  const papir = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(papir).toBe('rgb(238, 232, 218)');
  // Mapa při čtení zůstává i v Klidném režimu (nic se samo nehýbe, trasy jen po posunu).
  await expect(page.locator('.mapa-cteni')).toHaveAttribute('data-aktivni', '');

  await page.goto('/osobnost/diogenes/');
  await expect(page.locator('.mapa-cteni')).toHaveCount(0);
  await expect(page.locator('html')).not.toHaveAttribute('data-nalada', /.*/);
});

// Mapa při čtení u dalších osobností (větev mapa-pri-cteni): mapa jde s kapitolami, nálada zůstává jen Augustinovi,
// přibližný rok kapitoly lišta napíše s „asi“. Na telefonu je text lišty vidět bez rozbalení.
const DALSI = [
  { osoba: 'sokrates', kotva: 'ustup-od-delia', kde: 'Délion, 424 př. n. l.', misto: 'delion' },
  { osoba: 'platon', kotva: 'syrakusy', kde: 'Syrákúsy, asi 366 př. n. l.', misto: 'syrakusy' },
  { osoba: 'aristoteles', kotva: 'delfin', kde: 'Lesbos, asi 345 př. n. l.', misto: 'lesbos' },
  { osoba: 'marcus-aurelius', kotva: 'zapisky', kde: 'Carnuntum, asi 172', misto: 'carnuntum' },
  { osoba: 'seneca', kotva: 'skala', kde: 'Korsika, 41', misto: 'korsika' },
];
for (const d of DALSI) {
  test(`mapa při čtení bez nálady: ${d.osoba}`, async ({ page }) => {
    const chyby: string[] = [];
    page.on('pageerror', (e) => chyby.push(e.message));
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`/osobnost/${d.osoba}/`);
    await kKapitole(page, d.kotva);
    const lista = page.locator('.mapa-cteni__lista');
    await expect(lista).toBeVisible();
    await expect.poll(async () => (await lista.locator('.mapa-cteni__text').textContent())?.replace(/\u00a0/g, ' ')).toBe(d.kde);
    await expect(page.locator(`.mapa-cteni [data-misto="${d.misto}"]`)).toHaveAttribute('data-stav', 'ted');
    await expect(page.locator('html')).not.toHaveAttribute('data-nalada', /.*/);
    expect(chyby).toEqual([]);
  });
}

test('notebook: vedle Mapy při čtení nestojí poznámky pojmů, rozkládají se jako lístky', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/osobnost/sokrates/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.mapa-cteni')).toHaveCount(1);
  await expect(page.locator('.pojem-pozn--listek').first()).toBeAttached();
  await expect(page.locator('.pojem-pozn--okraj')).toHaveCount(0);
});
