// Přehrát období: vyprávění po zastaveních na mapě. Jede samo, jde zastavit, odložit a zase vzít; při omezeném pohybu
// a v Klidném režimu scény obrací student. Obsah a složení scén hlídá tests/data/prehravani.test.ts.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const N = '\u00a0';
const rokAdresy = (page: Page) => Number(new URL(page.url()).searchParams.get('rok'));
const papir = (page: Page) => page.locator('.pribeh');
const tlacitko = (page: Page, name: string) => papir(page).getByRole('button', { name, exact: true });

async function otevri(page: Page, adresa: string, { sirka = 1440, vyska = 900, pohyb = true, tempo = 1 } = {}) {
  await page.setViewportSize({ width: sirka, height: vyska });
  await page.emulateMedia({ reducedMotion: pohyb ? 'no-preference' : 'reduce' });
  await page.addInitScript((t) => { (window as unknown as { atlasPrehravaniObdobi: object }).atlasPrehravaniObdobi = { tempo: t }; }, tempo);
  await page.goto(adresa);
  await expect(page.locator('.mapa .podklad')).toBeVisible();
  await expect(page.locator('astro-island[component-url*="/MapaACas"]')).not.toHaveAttribute('ssr', /.*/);
}
async function axe(page: Page) {
  // Přechody scény doběhnou, ať axe neměří poloprůhledný text.
  await page.waitForFunction(() => document.querySelector('.pribeh')!.getAnimations({ subtree: true }).every((a) => a.playState !== 'running'));
  const v = await new AxeBuilder({ page }).include('.mac').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(v.violations.map((x) => `${x.id}: ${x.nodes.slice(0, 4).map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
}

test('vyprávění jede samo od úvodu do závěru a řekne, kdo s čím přišel', async ({ page }) => {
  await otevri(page, '/mapa/?rok=-424', { tempo: 0.004 });
  await page.locator('#obdobi-prehrat').click();
  // Zrychlené scény se střídají po desetinách vteřiny, proto se tady čte až závěr; úvod hlídají ostatní testy.
  await expect(papir(page).getByRole('heading')).toHaveText('Otázky zůstaly', { timeout: 20_000 });
  await expect(papir(page).locator('.pribeh__pocet')).toContainText('14 z 14');
  await expect(tlacitko(page, 'Přehrát znovu')).toBeVisible();
  expect(rokAdresy(page)).toBe(-323);
  // Závěr připomene všechny, které student potkal, a nabídne další období.
  await expect(papir(page).locator('.pribeh__potkani li')).toHaveCount(12);
  await expect(papir(page).locator('.pribeh__hlavni')).toHaveCount(6);
  await papir(page).getByRole('button', { name: 'Další období' }).click();
  await expect(papir(page).getByRole('heading')).toHaveText('Západní Řím končí', { timeout: 20_000 });
  // Jedno přehrání je v historii jeden záznam: Zpět vrátí mapu bez vyprávění.
  await page.goBack();
  await expect(papir(page)).toHaveCount(0);
});

test('klávesnicí: spustit, zastavit, Dál a Zpět; mapa ukáže člověka scény a čáru od toho, na koho navázal', async ({ page }) => {
  await otevri(page, '/mapa/?rok=-424');
  await page.locator('#obdobi-prehrat').focus();
  await page.keyboard.press('Enter');
  const tl = page.locator('#pribeh-prehrat');
  await expect(tl).toBeFocused();
  await expect(tl).toHaveText('Zastavit');
  await page.keyboard.press('Enter');
  await expect(tl).toHaveText('Pokračovat');
  // Zastavené vyprávění čeká.
  await page.waitForTimeout(600);
  await expect(papir(page).locator('.pribeh__pocet')).toContainText('1 z 14');
  await page.locator('#pribeh-dal').focus();
  for (let i = 0; i < 11; i++) await page.keyboard.press('Enter');
  await expect(papir(page).getByRole('heading')).toHaveText('Je skutečné jen to, co vidíš?');
  await expect(papir(page).locator('.pribeh__navazuje')).toContainText('Učil se u Sókrata');
  await page.keyboard.press('Enter');
  await expect(papir(page)).toContainText('Aristotelés');
  await expect(papir(page).locator('.pribeh__rok')).toHaveText(`344${N}př.${N}n.${N}l.`);
  expect(rokAdresy(page)).toBe(-344);
  const lesbos = page.locator('[data-listek="lesbos"]');
  await expect(lesbos).toHaveClass(/listek--vybrany/);
  await expect(lesbos).toContainText('Aristotelés');
  await expect(page.locator('.pribeh-stopa path')).toHaveCount(1);
  await expect(page.locator('.pribeh-stopa text')).toHaveText('Platón');
  await page.keyboard.press('Enter');
  // Na závěru tlačítko Dál zmizí a fokus zůstane v ovládání.
  await expect(tl).toHaveText('Přehrát znovu');
  await expect(tl).toBeFocused();
  await tlacitko(page, 'Zpět').click();
  await expect(papir(page)).toContainText('Aristotelés');
  await page.getByRole('button', { name: 'Zavřít přehrávání' }).click();
  await expect(papir(page)).toHaveCount(0);
  await expect(page.locator('#obdobi-prehrat')).toBeFocused();
});

test('vlastní cesta vyprávění odloží a Pokračovat ho vrátí na stejné místo', async ({ page }) => {
  await otevri(page, '/mapa/?rok=-424');
  await page.locator('#obdobi-prehrat').click();
  for (let i = 0; i < 9; i++) await page.locator('#pribeh-dal').click();
  await expect(papir(page).getByRole('heading')).toHaveText('Víš to, nebo si to jen myslíš?');
  // Klepnutí na místo a na člověka: otevře se jeho karta, vyprávění se schová.
  await page.locator('[data-listek="athenes"] .listek__hlava').click();
  await page.locator('[data-listek="athenes"] .listek__clovek', { hasText: 'Sókratés' }).click();
  await expect(papir(page)).toHaveCount(0);
  await expect(page.locator('#karta-jmeno')).toHaveText('Sókratés');
  const ucho = page.locator('#obdobi-prehrat');
  await expect(ucho).toHaveText('Pokračovat');
  await ucho.click();
  await expect(papir(page).getByRole('heading')).toHaveText('Víš to, nebo si to jen myslíš?');
  await expect(page.locator('#karta-jmeno')).toHaveCount(0);
  // Posunutá mapa vyprávění jen zastaví.
  await expect(tlacitko(page, 'Zastavit')).toBeVisible();
  await page.getByRole('button', { name: 'Přiblížit mapu' }).click();
  await expect(tlacitko(page, 'Pokračovat')).toBeVisible();
  // Posuvník roku je vlastní cesta, jiné období vyprávění ukončí.
  await page.getByRole('slider').focus();
  await page.keyboard.press('ArrowRight');
  await expect(papir(page)).toHaveCount(0);
  await expect(ucho).toHaveText('Pokračovat');
});

for (const druh of ['omezeny', 'klidny'] as const) {
  test(`${druh}: nic se samo nehýbe, scény obrací student`, async ({ page }) => {
    if (druh === 'klidny') await page.addInitScript(() => localStorage.setItem('atlas-klidny', '1'));
    await otevri(page, '/mapa/?rok=-424', { sirka: 390, vyska: 844, pohyb: druh === 'klidny', tempo: 0.01 });
    await expect(page.locator('#obdobi-prehrat')).toHaveText('Projít období');
    await page.locator('#obdobi-prehrat').click();
    await expect(page.locator('#pribeh-dal')).toBeFocused();
    await expect(page.locator('#pribeh-prehrat')).toHaveCount(0);
    await page.waitForTimeout(500);
    await expect(papir(page).getByRole('heading')).toHaveText('Kdo hází blesky?');
    await page.keyboard.press('Enter');
    await expect(papir(page).getByRole('heading')).toHaveText('Z čeho je všechno?');
    const anim = await page.locator('.mac').evaluate((e) => e.getAnimations({ subtree: true }).filter((a) => Number(a.effect?.getTiming().duration) > 1).length);
    expect(anim).toBe(0);
  });
}

for (const { sirka, vyska } of [{ sirka: 390, vyska: 844 }, { sirka: 1440, vyska: 900 }]) {
  for (const rezim of ['light', 'dark'] as const) {
    test(`všechny scény tří období se vejdou, člověk je na mapě vidět, axe · ${sirka} ${rezim}`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.emulateMedia({ colorScheme: rezim });
      for (const rok of [-424, 100, 1200]) {
        await otevri(page, `/mapa/?rok=${rok}`, { sirka, vyska, pohyb: false });
        await page.locator('#obdobi-prehrat').click();
        const pocet = Number((await papir(page).locator('.pribeh__pocet').textContent())!.match(/z (\d+)/)![1]);
        for (let i = 0; i < pocet; i++) {
          const v = await page.evaluate(() => {
            const p = document.querySelector('.pribeh')!;
            const osa = document.querySelector('.mac__posuvnik')!.getBoundingClientRect();
            const jmena = [...p.querySelectorAll('.pribeh__kdo strong')].map((e) => e.textContent!);
            const l = document.querySelector('.listek--vybrany')?.getBoundingClientRect();
            const telo = p.querySelector('.pribeh__telo')!;
            return {
              nadpis: p.querySelector('h2')!.textContent, jmena,
              listek: l && { vpravo: l.right, dole: l.bottom, vlevo: l.left, text: document.querySelector('.listek--vybrany')!.textContent },
              okraj: [p.getBoundingClientRect().left, osa.top], pretok: telo.scrollWidth - telo.clientWidth,
              stranka: document.documentElement.scrollWidth - innerWidth,
              male: [...p.querySelectorAll('button')].filter((b) => { const r = b.getBoundingClientRect(); return r.width < 44 || r.height < 44; }).length,
            };
          });
          expect(v.pretok, v.nadpis!).toBeLessThanOrEqual(0);
          expect(v.stranka, v.nadpis!).toBeLessThanOrEqual(0);
          expect(v.male, v.nadpis!).toBe(0);
          if (v.jmena.length) {
            expect(v.listek, v.nadpis!).toBeTruthy();
            for (const j of v.jmena) expect(v.listek!.text, v.nadpis!).toContain(j);
            expect(v.listek!.vlevo, v.nadpis!).toBeGreaterThanOrEqual(0);
            expect(v.listek!.vpravo, v.nadpis!).toBeLessThanOrEqual(sirka === 390 ? 390 : v.okraj[0]);
            expect(v.listek!.dole, v.nadpis!).toBeLessThanOrEqual(v.okraj[1]);
          }
          if ([0, 4, pocet - 1].includes(i)) await axe(page);
          if (i < pocet - 1) await page.locator('#pribeh-dal').click();
        }
      }
    });
  }
}

test('hlavní postava má na mapě jméno napřed a výrazný štítek, ostatní místa zůstávají tichá', async ({ page }) => {
  for (const sirka of [1440, 390]) {
    await otevri(page, '/mapa/?rok=-360', { sirka, vyska: 860, pohyb: false });
    const athenes = page.locator('[data-listek="athenes"]');
    await expect(athenes).toHaveClass(/listek--hlavni/);
    await expect(athenes.locator('.listek__kdo')).toContainText('Platón');
    const [jmeno, mesto] = [await athenes.locator('.listek__kdo').boundingBox(), await athenes.locator('.listek__nazev').boundingBox()];
    expect(jmeno!.y).toBeLessThan(mesto!.y);
    const pole = (id: string) => page.locator(`[data-listek="${id}"] .listek__pole`).evaluate((e) => getComputedStyle(e).backgroundColor);
    await expect(page.locator('[data-listek="elida"]')).not.toHaveClass(/listek--hlavni/);
    expect(await pole('elida')).not.toBe(await pole('athenes'));
  }
});
