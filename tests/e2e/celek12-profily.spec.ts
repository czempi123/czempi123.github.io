// Profily Boëthia a Hildegardy z Bingenu (celek 12, P7): kapitoly, Mapa při čtení s místy kapitol, obraz,
// Doba a lidé z dat, bloky pro studenta a Kam dál. Prohlídka (axe, přesah, snímky) je v prohlidka.spec.ts.
import { test, expect } from '@playwright/test';

test('Boëthius: rozhovor ve čtyřech otázkách, iluminace na desce, Řím, Ravenna a Pavia na mapě', async ({ page }) => {
  await page.goto('/osobnost/boethius/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Boëthius');
  for (const k of ['kdo-te-vychoval', 'co-jsi-chtel-stihnout', 'proc-ses-jich-zastal', 'co-ti-zustalo']) await expect(page.locator(`#${k}`)).toHaveCount(1);
  await expect(page.locator('.osobnost__deska img[src="/vystrizky/boethius.webp"]').first()).toBeVisible();
  for (const m of ['rim', 'ravenna', 'pavia']) await expect(page.locator(`.mapa-cteni [data-misto="${m}"]`)).toHaveCount(1);
  await expect(page.getByText('Nehledám stěny tvé knihovny').first()).toBeVisible();
  await expect(page.getByText('udělal jsem to i já a celý senát')).toBeVisible();
  // Doba a lidé: koho četl, z dat (Augustin, Aristotelés, Platón).
  for (const j of ['Augustin', 'Aristotelés', 'Platón']) await expect(page.locator('.doba__vztahy').getByText(j, { exact: true }).first()).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Kam dál' }).getByRole('link', { name: /Proč nás něco dojímá/ })).toHaveAttribute('href', '/otazka/proc-nas-neco-dojima/');
  // Odkryj: Pýthagorův nápěv se ukáže až po odpovědi.
  await expect(page.locator('#boethius-napev')).toHaveCount(1);
  await expect(page.getByText('Řekl hudebníkovi, ať změní nápěv')).toBeHidden();
});

test('Hildegarda: čtyři obrazy, iluminace Sciviasu v kapitole, Bermersheim, Disibodenberg a Rupertsberg na mapě', async ({ page }) => {
  await page.goto('/osobnost/hildegarda/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Hildegarda z Bingenu');
  for (const k of ['domov', 'plameny', 'klaster-nad-rynem', 'zavrena-usta']) await expect(page.locator(`#${k}`)).toHaveCount(1);
  await expect(page.locator('#plameny img[src*="hildegarda-scivias"]')).toBeVisible();
  for (const m of ['bermersheim', 'disibodenberg', 'rupertsberg']) await expect(page.locator(`.mapa-cteni [data-misto="${m}"]`)).toHaveCount(1);
  await expect(page.getByText('Duše je totiž souzvučná').first()).toBeVisible();
  await expect(page.getByText('Než rozsudkem zavřete ústa církvi')).toBeVisible();
  await expect(page.getByText('Hildegarda hrob nevykopala')).toBeHidden();
  // Kam dál: profil Boëthia a cesta 12 (P8).
  await expect(page.getByRole('navigation', { name: 'Kam dál' }).locator('a[href="/osobnost/boethius/"]')).toHaveCount(1);
  await expect(page.getByRole('navigation', { name: 'Kam dál' }).locator('a[href="/cesta/kde-je-stesti-kdyz-o-vsechno-prijdu/"]')).toHaveCount(1);
});
