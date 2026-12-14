// Profily Anselma z Canterbury a Viléma Ockhama (celek 13, P7a): kapitoly, Mapa při čtení s místy kapitol, citáty,
// Doba a lidé z dat, malá aktivita z dat (Kde to bylo?, Pravý, nebo podvržený?) a Kam dál. Prohlídka (axe, přesah,
// snímky na 390 a 1440 px ve světlém i tmavém režimu) je v prohlidka.spec.ts.
import { test, expect, type Page, type Locator } from '@playwright/test';

async function ostrov(page: Page, id: string, nazev: string): Promise<Locator> {
  await page.evaluate(() => document.fonts.ready);
  const blok = page.locator(`[id="${id}"]`);
  await blok.evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await expect(page.locator(`astro-island[component-url*="${nazev}"]`).filter({ has: blok })).not.toHaveAttribute('ssr', /.*/);
  return blok;
}

async function tabNa(page: Page, cil: Locator, max: number) {
  for (let i = 0; i < max; i++) {
    if (await cil.evaluate((e) => e === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  await expect(cil).toBeFocused();
}

test('Anselm: čtyři kapitoly od Aosty po Canterbury, tabulky v úvodu, Gaunilův ostrov až po odpovědi', async ({ page }) => {
  await page.goto('/osobnost/anselm/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Anselm z Canterbury');
  for (const k of ['pres-alpy', 'modlitba', 'ostrov', 'proti-sve-vuli']) await expect(page.locator(`#${k}`)).toHaveCount(1);
  for (const m of ['aosta', 'bec', 'canterbury']) await expect(page.locator(`.mapa-cteni [data-misto="${m}"]`)).toHaveCount(1);
  await expect(page.getByText('jediný argument, který by k důkazu nepotřeboval nic než sám sebe').first()).toBeVisible();
  await expect(page.getByText('věřím, abych porozuměl').first()).toBeVisible();
  await expect(page.getByText('uteč na chvíli od svých zaměstnání')).toBeVisible();
  // Odkryj: Anselmova odpověď kritikovi se ukáže až po odpovědi studenta.
  await expect(page.locator('#anselm-namitka')).toHaveCount(1);
  await expect(page.getByText('Anselm se neurazil')).toBeHidden();
  // Malá aktivita z dat: Kde to bylo? s klášterem Bec.
  await expect(page.locator('#anselm-kde-bec')).toHaveCount(1);
  // Doba a lidé: koho četl (Augustin, Boëthius) a kdo se s ním přel (Tomáš Akvinský).
  for (const j of ['Augustin', 'Boëthius', 'Tomáš Akvinský']) await expect(page.locator('.doba__vztahy').getByText(j, { exact: true }).first()).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Kam dál' }).locator('a[href="/osobnost/ockham/"]')).toHaveCount(1);
});

test('Ockham: útěk z Avignonu, Oxford, Avignon a Mnichov na mapě, papež až po odpovědi studenta', async ({ page }) => {
  await page.goto('/osobnost/ockham/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Vilém Ockham');
  for (const k of ['ctihodny-zacatecnik', 'udani', 'u-cisare']) await expect(page.locator(`#${k}`)).toHaveCount(1);
  for (const m of ['oxford', 'avignon', 'mnichov']) await expect(page.locator(`.mapa-cteni [data-misto="${m}"]`)).toHaveCount(1);
  await expect(page.getByText('V noci 26. května 1328')).toBeVisible();
  await expect(page.getByText('je znamením mnoha věcí').first()).toBeVisible();
  // V Avignonu nebyl ve vězení (SEP 1.2): text to říká, a ne naopak.
  await expect(page.getByText('Ve vězení nebyl.')).toBeVisible();
  await expect(page.getByText('podle něj byl kacíř', { exact: false })).toBeHidden();
  await expect(page.locator('.doba__vztahy').getByText('Aristotelés', { exact: true }).first()).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Kam dál' }).locator('a[href="/otazka/co-je-skutecne/"]')).toHaveCount(1);
});

test('Ockham: Pravý, nebo podvržený? jen klávesnicí, zlidovělá břitva neřekl, po obnovení zůstane odkrytá', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/osobnost/ockham/');
  const pv = await ostrov(page, 'ockham-britva-pravy', 'PravyNeboPodvrzeny');
  await expect(pv).toContainText('Entity se nemají množit nad nutnost.');
  // Původ se ukáže až po razítku.
  await expect(pv).not.toContainText('1639');
  await page.locator('#u-cisare').focus();
  await tabNa(page, pv.locator('button.razitko-verdikt--nerekl').first(), 40);
  await page.keyboard.press('Enter');
  await expect(pv).toContainText('1639');
  await page.reload();
  const pv2 = await ostrov(page, 'ockham-britva-pravy', 'PravyNeboPodvrzeny');
  await expect(pv2).toContainText('1639');
});

// Portrét Tomáše Akvinského (celek 13, P7b): námitka a odpověď, kapitoly od Roccasekky po Fossanovu, blok Článek
// v kapitole Summa, Volba a dvě Odkryj, Kdo žil dřív? s Ockhamem. Průchod Článkem s myší je v clanek.spec.ts.
test('Tomáš: pět kapitol, Mapa při čtení, Volba a sláma až po odpovědi studenta, Doba a lidé a Kam dál', async ({ page }) => {
  await page.goto('/osobnost/tomas-akvinsky/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Tomáš Akvinský');
  for (const k of ['roccasecca', 'kolin', 'summa', 'slama', 'fossanova']) await expect(page.locator(`#${k}`)).toHaveCount(1);
  for (const m of ['roccasecca', 'kolin', 'rim', 'neapol', 'fossanova']) await expect(page.locator(`.mapa-cteni [data-misto="${m}"]`)).toHaveCount(1);
  await expect(page.getByText('nemůže nikdo soudit, dokud nevyslechne důvody obou stran').first()).toBeVisible();
  for (const id of ['tomas-rodina', 'tomas-nemy-vul', 'tomas-clanek', 'tomas-proc-prestal', 'kdo-tomas-akvinsky-ockham-poradi']) await expect(page.locator(`[id="${id}"]`)).toHaveCount(1);
  // Albertova odpověď a Reginaldovo naléhání se ukážou až po pokusu studenta.
  await expect(page.getByText('bučení toho vola')).toBeHidden();
  await expect(page.getByText('Reginald naléhal, ať pokračuje')).toBeHidden();
  for (const j of ['Aristotelés', 'Boëthius', 'Anselm z Canterbury']) await expect(page.locator('.doba__vztahy').getByText(j, { exact: true }).first()).toBeVisible();
  const kamDal = page.getByRole('navigation', { name: 'Kam dál' });
  for (const h of ['/osobnost/anselm/', '/osobnost/ockham/']) await expect(kamDal.locator(`a[href="${h}"]`)).toHaveCount(1);
  // Profily Anselma a Ockhama vedou zpátky na portrét.
  for (const p of ['/osobnost/anselm/', '/osobnost/ockham/']) {
    await page.goto(p);
    await expect(page.getByRole('navigation', { name: 'Kam dál' }).locator('a[href="/osobnost/tomas-akvinsky/"]')).toHaveCount(1);
  }
});

test('Tomáš: Článek v kapitole Summa a Mapa při čtení jen klávesnicí na telefonu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/osobnost/tomas-akvinsky/');
  const clanek = await ostrov(page, 'tomas-clanek', 'Clanek');
  await expect(clanek.locator('.namitka--hlavni')).toContainText('vysvětlit i bez Boha');
  await expect(clanek).not.toContainText('Odpovídám');
  await clanek.getByRole('radio').first().focus();
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowDown');
  await expect(clanek.getByRole('radio').nth(1)).toBeChecked();
  await page.keyboard.press('Tab');
  await expect(clanek.getByRole('button', { name: 'Tohle je moje odpověď' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(clanek).toContainText('Naproti tomu');
  await expect(clanek).toContainText('pěti cestami');
  await clanek.getByRole('button', { name: 'Ukázat odpověď na námitku 2' }).focus();
  await page.keyboard.press('Enter');
  await expect(clanek.locator('.blok__vazba')).toBeFocused();
  await expect(clanek.locator('.blok__vazba')).toContainText('Tímhle směrem jde i Tomáš');
  // Mapa při čtení: u kapitoly Sláma ukazuje Neapol, lišta se otevře Enterem a zavře Escapem.
  await page.locator('#slama').evaluate((e) => scrollTo({ top: e.getBoundingClientRect().top + scrollY - innerHeight * 0.2, behavior: 'instant' }));
  const lista = page.locator('.mapa-cteni__lista');
  await expect(lista).toBeVisible();
  await lista.focus();
  await page.keyboard.press('Enter');
  await expect(lista).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.mapa-cteni [data-misto="neapol"]').first()).toHaveAttribute('data-stav', 'ted');
  await page.keyboard.press('Escape');
  await expect(lista).toHaveAttribute('aria-expanded', 'false');
  await expect(lista).toBeFocused();
});
