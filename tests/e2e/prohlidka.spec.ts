// Průchod klíčovými stránkami na šířce 390 a 1440 px ve světlém i tmavém režimu:
// kontrast a přístupnost (axe, WCAG 2 AA), žádné vodorovné posouvání, navigace a snímky obrazovky.
import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { projedStranku } from './strany';

// `preskocit`: stránka otázky skrývá hlasy do prvního názoru; v prohlídce je chceme vidět celé.
const STRANKY: { cesta: string; nazev: string; nadpis: RegExp; preskocit?: string }[] = [
  { cesta: '/', nazev: 'domu', nadpis: /Jak mám/ },
  { cesta: '/lide/', nazev: 'lide', nadpis: /Lidé a směry/ },
  { cesta: '/osobnost/sokrates/', nazev: 'sokrates', nadpis: /Sókratés/ },
  { cesta: '/osobnost/platon/', nazev: 'platon', nadpis: /Platón/ },
  { cesta: '/osobnost/aristoteles/', nazev: 'aristoteles', nadpis: /Aristotelés/ },
  { cesta: '/osobnost/thales/', nazev: 'thales', nadpis: /Thalés/ },
  { cesta: '/osobnost/zenon-z-eleje/', nazev: 'zenon-z-eleje', nadpis: /Zénón z Eleje/ },
  { cesta: '/osobnost/demokritos/', nazev: 'demokritos', nadpis: /Démokritos/ },
  { cesta: '/osobnost/pyrrhon/', nazev: 'pyrrhon', nadpis: /Pyrrhón/ },
  { cesta: '/osobnost/zenon-z-kitia/', nazev: 'zenon-z-kitia', nadpis: /Zénón z Kitia/ },
  { cesta: '/osobnost/chrysippos/', nazev: 'chrysippos', nadpis: /Chrýsippos/ },
  { cesta: '/osobnost/cicero/', nazev: 'cicero', nadpis: /Cicero/ },
  { cesta: '/osobnost/plotinos/', nazev: 'plotinos', nadpis: /Plótínos/ },
  { cesta: '/osobnost/hypatia/', nazev: 'hypatia', nadpis: /Hypatia/ },
  { cesta: '/pokus/karneadova-deska/', nazev: 'pokus-karneadova-deska', nadpis: /Karneadova deska/ },
  { cesta: '/pokus/achilles-a-zelva/', nazev: 'pokus-achilles', nadpis: /Achilles a\s+želva/ },
  { cesta: '/osobnost/protagoras/', nazev: 'protagoras', nadpis: /Prótagorás/ },
  { cesta: '/osobnost/epikuros/', nazev: 'epikuros', nadpis: /Epikúros/ },
  { cesta: '/osobnost/diogenes/', nazev: 'diogenes', nadpis: /Diogenés/ },
  { cesta: '/osobnost/epiktetos/', nazev: 'epiktetos', nadpis: /Epiktétos/ },
  { cesta: '/osobnost/marcus-aurelius/', nazev: 'marcus-aurelius', nadpis: /Marcus Aurelius/ },
  { cesta: '/osobnost/augustin/', nazev: 'augustin', nadpis: /Augustin/ },
  { cesta: '/osobnost/boethius/', nazev: 'boethius', nadpis: /Boëthius/ },
  { cesta: '/osobnost/hildegarda/', nazev: 'hildegarda', nadpis: /Hildegarda z Bingenu/ },
  { cesta: '/osobnost/anselm/', nazev: 'anselm', nadpis: /Anselm z Canterbury/ },
  { cesta: '/osobnost/ockham/', nazev: 'ockham', nadpis: /Vilém Ockham/ },
  { cesta: '/osobnost/hus/', nazev: 'hus', nadpis: /Jan Hus/ },
  { cesta: '/osobnost/tomas-akvinsky/', nazev: 'tomas-akvinsky', nadpis: /Tomáš Akvinský/ },
  { cesta: '/osobnost/avicenna/', nazev: 'avicenna', nadpis: /Avicenna/ },
  { cesta: '/osobnost/averroes/', nazev: 'averroes', nadpis: /Averroes/ },
  { cesta: '/osobnost/maimonides/', nazev: 'maimonides', nadpis: /Maimonides/ },
  { cesta: '/osobnost/al-ghazali/', nazev: 'al-ghazali', nadpis: /al-Ghazálí/ },
  { cesta: '/osobnost/al-farabi/', nazev: 'al-farabi', nadpis: /al-Fárábí/ },
  { cesta: '/pokus/letajici-clovek/', nazev: 'pokus-letajici-clovek', nadpis: /Létající člověk/ },
  { cesta: '/nabozenstvi/islam/', nazev: 'islam', nadpis: /Islám/ },
  { cesta: '/osobnost/seneca/', nazev: 'seneca', nadpis: /Seneca/ },
  { cesta: '/osobnost/herakleitos/', nazev: 'herakleitos', nadpis: /Hérakleitos/ },
  { cesta: '/osobnost/parmenides/', nazev: 'parmenides', nadpis: /Parmenidés/ },
  { cesta: '/osobnost/krates-a-hipparchia/', nazev: 'krates-a-hipparchia', nadpis: /Kratés a Hipparchia/ },
  { cesta: '/osobnost/abelard-a-heloisa/', nazev: 'abelard-a-heloisa', nadpis: /Abelárd a Héloïsa/ },
  { cesta: '/mapa/', nazev: 'mapa', nadpis: /Mapa a čas/ },
  { cesta: '/otazky/', nazev: 'otazky', nadpis: /Deset velkých otázek/ },
  { cesta: '/otazka/jak-poznam-pravdu/', nazev: 'otazka-7', nadpis: /Jak poznám, co je pravda\?/, preskocit: 'otazka-jak-poznam-pravdu' },
  { cesta: '/otazka/jak-zit/', nazev: 'otazka-1', nadpis: /Jak mám žít\?/, preskocit: 'otazka-jak-zit' },
  { cesta: '/otazka/ma-zivot-smysl/', nazev: 'otazka-3', nadpis: /Má život smysl\?/, preskocit: 'otazka-ma-zivot-smysl' },
  { cesta: '/otazka/jsem-svobodny/', nazev: 'otazka-4', nadpis: /Jsem svobodný\?/, preskocit: 'otazka-jsem-svobodny' },
  { cesta: '/otazka/co-je-skutecne/', nazev: 'otazka-6', nadpis: /Co je skutečné\?/, preskocit: 'otazka-co-je-skutecne' },
  { cesta: '/otazka/kdo-vlastne-jsem/', nazev: 'otazka-5', nadpis: /Kdo vlastně jsem\?/, preskocit: 'otazka-kdo-vlastne-jsem' },
  { cesta: '/otazka/co-je-spravne/', nazev: 'otazka-2', nadpis: /Co je správné a co dlužím druhým\?/, preskocit: 'otazka-co-je-spravne' },
  { cesta: '/otazka/jak-spolu-mame-zit/', nazev: 'otazka-8', nadpis: /Jak spolu máme žít\?/, preskocit: 'otazka-jak-spolu-mame-zit' },
  { cesta: '/otazka/je-buh/', nazev: 'otazka-9', nadpis: /Je Bůh\?/, preskocit: 'otazka-je-buh' },
  { cesta: '/cesta/muze-rozum-dokazat-boha/', nazev: 'cesta-9', nadpis: /Může rozum dokázat Boha\?/ },
  { cesta: '/cesta/co-kdyz-si-vira-a-rozum-odporuji/', nazev: 'cesta-36', nadpis: /Co když si víra a rozum odporují\?/ },
  { cesta: '/smer/islamska-filozofie/', nazev: 'smer-falsafa', nadpis: /Islámská filozofie/ },
  { cesta: '/cesta/je-to-co-vidim-cela-skutecnost/', nazev: 'cesta-3', nadpis: /Je to, co vidím, celá skutečnost\?/ },
  { cesta: '/cesta/staci-vedet-co-je-spravne/', nazev: 'cesta-4', nadpis: /Stačí vědět, co je správné\?/ },
  { cesta: '/cesta/proc-se-bat-smrti/', nazev: 'cesta-8', nadpis: /Proč se bát smrti\?/ },
  { cesta: '/cesta/jsem-porad-tentyz-kdyz-se-menim/', nazev: 'cesta-2', nadpis: /Jsem pořád tentýž, když se měním\?/ },
  { cesta: '/denik/stredovek/', nazev: 'tvoje-stredovek', nadpis: /Tvoje středověk/ },
  { cesta: '/tyden/stoicky/', nazev: 'tyden-stoicky', nadpis: /Stoický týden/ },
];
const SIRKY = [
  { sirka: 390, vyska: 844 },
  { sirka: 1440, vyska: 900 },
];
const REZIMY = ['light', 'dark'] as const;

async function pripravit(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForSelector('astro-island[component-url*="Hledani"]:not([ssr])', { state: 'attached' });
  // Líně hydratované ostrovy a obrázky: projeď stránku okamžitým posunem (tests/e2e/strany.ts), ať je vše vykreslené.
  await projedStranku(page, 600, 30);
}

for (const s of STRANKY) {
  for (const { sirka, vyska } of SIRKY) {
    for (const rezim of REZIMY) {
      test(`${s.nazev} · ${sirka} px · ${rezim === 'light' ? 'světlý' : 'tmavý'}`, async ({ page }) => {
        await page.setViewportSize({ width: sirka, height: vyska });
        await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
        if (s.preskocit) {
          await page.addInitScript((klic) => {
            localStorage.setItem('atlas-denik', JSON.stringify({ verze: 1, zapisy: [], vyzvy: [], navstivene: [], bloky: { [klic]: { preskoceno: true } }, aktivita: [], cesty: {} }));
          }, s.preskocit);
        }
        await page.goto(s.cesta);
        await pripravit(page);

        await expect(page.locator('h1')).toContainText(s.nadpis);
        // Režim odpovídá nastavení systému (papír --papir ve dne a v nočním zápisníku).
        // Stránka s náladou (Augustin, K3) míchá papír jen v kapitolách; na začátku stránky je papír z tokenů.
        const pozadi = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
        // Všechny stránky mají pod polem doby týž neutrální list (docs/svety.md).
        const list = ['rgb(245, 243, 236)', 'rgb(27, 27, 29)'];
        expect(pozadi).toBe(list[rezim === 'light' ? 0 : 1]);
        // Žádné vodorovné posouvání stránky.
        const presah = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(presah).toBeLessThanOrEqual(0);
        // Navigace: na telefonu spodní lišta, na notebooku vstupy v hlavičce.
        if (sirka < 900) {
          await expect(page.locator('nav.lista')).toBeVisible();
          await expect(page.locator('nav.vstupy')).toBeHidden();
        } else {
          await expect(page.locator('nav.vstupy')).toBeVisible();
          await expect(page.locator('nav.lista')).toBeHidden();
        }
        // Kontrast a přístupnost podle WCAG 2 AA.
        const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
        const popis = axe.violations.map((v) => `${v.id}: ${v.help}\n  ${v.nodes.slice(0, 5).map((n) => `${n.target.join(' ')} ${n.failureSummary?.split('\n')[1] ?? ''}`).join('\n  ')}`);
        expect(popis, popis.join('\n')).toEqual([]);

        // Na celostránkovém snímku by pevná spodní lišta visela uprostřed; ukážeme ji na konci stránky.
        await page.addStyleTag({ content: 'nav.lista { position: static !important; } .paticka { padding-bottom: 24px !important; }' });
        await page.screenshot({ path: `test-results/snimky/${s.nazev}-${sirka}-${rezim === 'light' ? 'svetly' : 'tmavy'}.png`, fullPage: true });
      });
    }
  }
}

test('ruční přepínač režimu přebije systém a zapamatuje si volbu', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.locator('[data-prepinac-rezimu]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await page.evaluate(() => localStorage.getItem('atlas-rezim'))).toBe('dark');
  await page.goto('/lide/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(27, 27, 29)');
  await page.locator('[data-prepinac-rezimu]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('klávesnice: odkaz Přeskočit na obsah a hledání klávesou /', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/osobnost/sokrates/');
  await page.waitForSelector('astro-island[component-url*="Hledani"]:not([ssr])', { state: 'attached' });
  await page.keyboard.press('Tab');
  await expect(page.locator('.preskocit')).toBeFocused();
  await page.keyboard.press('/');
  const dialog = page.getByRole('dialog', { name: 'Hledání v atlasu' });
  await expect(dialog).toBeVisible();
  await dialog.locator('input').fill('Chairefón');
  await expect(dialog.locator('.pagefind-ui__result').first()).toBeVisible({ timeout: 15_000 });
  await expect(dialog.locator('.pagefind-ui__result-link').first()).toContainText('Chairefón');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
});

// Pagefind neskloňuje (design-v2, krok P): profily nesou české tvary jména, pojmy tvary slova (Zakladni.astro › tvary).
test('hledání v jiném pádě: „Sókrata“ najde profil Sókrata, „ctnosti“ pojem ctnost, „ataraxie“ pojem klid', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/lide/');
  await page.waitForSelector('astro-island[component-url*="Hledani"]:not([ssr])', { state: 'attached' });
  const dialog = page.getByRole('dialog', { name: 'Hledání v atlasu' });
  for (const [dotaz, adresa] of [['Sókrata', '/osobnost/sokrates/'], ['Sókratovi', '/osobnost/sokrates/'], ['ctnosti', '/pojem/ctnost/'], ['ataraxie', '/pojem/klid/']]) {
    await page.keyboard.press('/');
    await expect(dialog).toBeVisible();
    await dialog.locator('input').fill(dotaz);
    await expect(dialog.locator(`.pagefind-ui__result-link[href^="${adresa}"]`).first(), dotaz).toBeVisible({ timeout: 15_000 });
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  }
  // Tvary jsou jen pro index: čtečka ani oko je na stránce nenajdou.
  await page.goto('/osobnost/sokrates/');
  await expect(page.locator('.tvary-hledani')).toBeHidden();
  await expect(page.locator('.tvary-hledani')).toHaveAttribute('aria-hidden', 'true');
});

test('Nejdřív sám: odpověď se odkryje až po pokusu a uloží do deníku', async ({ page }) => {
  await page.goto('/osobnost/sokrates/');
  const blok = page.locator('#sokrates-kdo-je-moudry');
  // Ostrov se hydratuje, až je vidět; bez čekání by klik mohl přijít dřív než skript.
  await blok.scrollIntoViewIfNeeded();
  await expect(page.locator('astro-island[component-url*="Odkryj"]').filter({ has: blok })).not.toHaveAttribute('ssr', /.*/);
  await expect(blok.getByRole('region', { name: 'Srovnání' })).toHaveCount(0);
  await blok.locator('textarea').fill('Moudrý je ten, kdo umí přiznat chybu.');
  await blok.getByRole('button', { name: 'Porovnat se Sókratem' }).click();
  await expect(blok.getByRole('region', { name: 'Srovnání' })).toContainText('kde jeho vědění končí');
  await page.goto('/denik/');
  await expect(page.getByText('Moudrý je ten, kdo umí přiznat chybu.')).toBeVisible();
});

// Obraz bez výstřižku: deska v hlavičce je na telefonu na šířku a potřebuje jiný střed výřezu než na notebooku,
// jinak přijde o hlavu (zdroje.yaml, vyrez a vyrezNaSirku). Výstřižek je celý a výřez nepotřebuje (src/lib/svety.ts).
test('deska osobnosti: obraz má na telefonu vlastní střed výřezu, výstřižek je celý', async ({ page }) => {
  const stred = () => page.locator('.osobnost__deska img').evaluate((img) => getComputedStyle(img).objectPosition);
  for (const [id, uzky, siroky] of [['avicenna', '50% 28%', '50% 30%'], ['krates-a-hipparchia', '50% 40%', '50% 50%']]) {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/osobnost/${id}/`);
    expect(await stred(), `${id} · 390 px`).toBe(uzky);
    await page.setViewportSize({ width: 1440, height: 900 });
    expect(await stred(), `${id} · 1440 px`).toBe(siroky);
  }
  // Pod deskou stojí vedle atributu i popisek obrázku: u rytiny říká, čí je to představa (revize P10).
  await page.goto('/osobnost/marcus-aurelius/');
  await expect(page.locator('.osobnost__deska img')).toHaveAttribute('src', /vystrizky\/marcus\.webp$/);
  await expect(page.locator('.obraz-popisek')).toContainText('Marcus Aurelius na koni.');
  await page.goto('/osobnost/epiktetos/');
  await expect(page.locator('.obraz-popisek')).toContainText('jak si ho představil rytec roku 1715');
});
