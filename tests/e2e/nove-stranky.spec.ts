// Stránky období, směrů, pokusů, úvodů a tradic (větev antika-doplnky, K1): každá na 390 a 1440 px ve světlém
// i tmavém režimu (bez vodorovného posouvání, axe, oddíly z dat), klávesnice, odkazy z Domů, Lidí, medailonku,
// drobečků a týdne, a blok Gýgův prsten, který sdílí stav s portrétem Platóna. Logiku hlídá tests/data/stranky.test.ts.
import { test, expect, type Page, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const STRANKY = [
  { adresa: '/obdobi/pocatky-a-klasicke-recko/', h1: 'Počátky a klasické Řecko.', oddily: ['Co se dělo', 'Mezitím jinde', 'Otázky doby', 'Lidé a směry', 'Cesty', 'Na mapě'] },
  { adresa: '/obdobi/helenismus-a-rim/', h1: 'Helenismus a Řím.', oddily: ['Co se dělo', 'Mezitím jinde', 'Otázky doby', 'Lidé a směry', 'Cesty', 'Na mapě'] },
  // Celek 11, K2: Středověk zatím bez lidí a cest (Augustin přibude v P7, cesta 10 v P8); oddíly doplní P8.
  { adresa: '/obdobi/stredovek/', h1: 'Středověk.', oddily: ['Co se dělo', 'Otázky doby'] },
  { adresa: '/smer/stoicismus/', h1: 'Stoicismus.', oddily: ['Ztroskotání a knihkupectví', 'Tři myšlenky', 'Kdo u koho se učil', 'S kým se přeli'] },
  { adresa: '/smer/epikureismus/', h1: 'Epikureismus.', oddily: ['Škola za plotem', 'Tři myšlenky', 'Kdo u koho se učil', 'S kým se přeli'] },
  { adresa: '/smer/kynismus/', h1: 'Kynismus.', oddily: ['Hůl a hlava', 'Tři myšlenky', 'Kdo u koho se učil', 'S kým se přeli'] },
  { adresa: '/smer/akademie/', h1: 'Platónova Akademie.', oddily: ['Žák, který nesouhlasil', 'Tři myšlenky', 'Kdo u koho se učil', 'S kým se přeli'] },
  { adresa: '/pokus/gyguv-prsten/', h1: 'Gýgův prsten.', oddily: ['Co řekli filozofové'] },
  { adresa: '/pokus/zrcadlo-casu/', h1: 'Zrcadlo času.', oddily: ['Co řekli filozofové'] },
  { adresa: '/co-je-filozofie/', h1: 'Co je filozofie?', oddily: ['Proč hřmí?', 'Čím je filozofie jiná', 'Deset velkých otázek'] },
  // Úvod oddílu z herna-v1, K5: deset klamů ve třech oddílech a závěr.
  { adresa: '/argumentacni-klamy/', h1: 'Argumentační klamy a manipulace.', oddily: ['Triky na lidi', 'Triky s myšlenkou', 'Věta s cizím jménem', 'Proč?'] },
  { adresa: '/nabozenstvi/', h1: 'Co je náboženství?', oddily: ['Posvátné, mýtus, rituál, společenství', 'Jak náboženství zkoumá věda', 'Tradice'] },
  { adresa: '/nabozenstvi/judaismus/', h1: 'Judaismus.', oddily: ['Tóra a smlouva', 'Exil a rozptýlení', 'Rabínská tradice', 'Víra a filozofie', 'Kde a kdy'] },
  // Celek 11, P6N: křesťanství ze šablony tradice (scéna Areopag, Volba, Roztřiď, pět oddílů, mapka);
  // P7: Lidé v atlasu z pole `nabozenstvi` (LideTradice).
  { adresa: '/nabozenstvi/krestanstvi/', h1: 'Křesťanství.', oddily: ['Ježíš z Nazaretu', 'Kdo je můj bližní?', 'Od hrstky k říši', 'Jedna církev, nebo dvě?', 'Víra a filozofie', 'Lidé v atlasu', 'Kde a kdy'] },
  // Celek 14, P6N: islám ze šablony tradice (scéna v jeskyni Hirá, Volba, pět oddílů, mapka Mekka a Medína);
  // Lidé v atlasu přibudou s P7a (pole `nabozenstvi` u Avicenny, Averroa, al-Ghazálího a al-Fárábího).
  { adresa: '/nabozenstvi/islam/', h1: 'Islám.', oddily: ['Korán: přednes', 'Odchod do Medíny', 'Pět pilířů', 'Kdo po prorokovi?', 'Víra a filozofie', 'Kde a kdy'] },
  // Jinde-asie, T1: buddhismus (scéna tří paláců, Roztřiď dva šípy, kresba Rozeber vůz).
  // T3: Lidé v atlasu, Buddha má medailonek.
  { adresa: '/nabozenstvi/buddhismus/', h1: 'Buddhismus.', oddily: ['Dva šípy', 'Čtyři pravdy jako u lékaře', 'Kdo je Nágaséna?', 'Král, který litoval', 'Kudy se to šířilo', 'Lidé v atlasu', 'Kde a kdy'] },
  // Jinde-asie, T2: čínská tradice (scéna stáje, Spor o ovci, Změň jednu věc, Dialog o rybách); lidé z pole `nabozenstvi`.
  { adresa: '/nabozenstvi/cinska-tradice/', h1: 'Čínská tradice.', oddily: ['Jedno slovo na celý život', 'Otec a ovce', 'Starý mistr a prázdno v nádobě', 'Motýl', 'Radost ryb', 'Je to náboženství?', 'Lidé v atlasu', 'Kde a kdy'] },
  // Jinde-asie, T3: hinduismus (scéna soli, Odkryj, Volba o hadovi); Šankara z pole `nabozenstvi`.
  { adresa: '/nabozenstvi/hinduismus/', h1: 'Hinduismus.', oddily: ['Sůl ve vodě', 'Otázka, na kterou možná nezná odpověď ani bůh', 'Karma je čin', 'Provaz a had', 'Kdo se smí učit', 'Hinduismus dnes', 'Lidé v atlasu', 'Kde a kdy'] },
  // Pojmy (design-v2, krok P): stránka pojmu se všemi oddíly a seznam pojmů bez Pramenů (prameny má každý pojem).
  { adresa: '/pojem/ctnost/', h1: 'Ctnost.', oddily: ['Odkud je slovo', 'U koho co', 'Ze života', 'Kde v atlasu stojí'] },
  { adresa: '/pojmy/', h1: 'Slova, která unesou víc.', oddily: [], bezPramenu: true },
];

async function axe(page: Page) {
  const v = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  const popis = v.violations.map((x) => `${x.id}: ${x.help}\n  ${x.nodes.slice(0, 5).map((n) => n.target.join(' ')).join('\n  ')}`);
  expect(popis, popis.join('\n')).toEqual([]);
}

async function pripravBlok(page: Page, id: string, ostrov: string): Promise<Locator> {
  await page.evaluate(() => document.fonts.ready);
  const blok = page.locator(`[id="${id}"]`);
  await blok.scrollIntoViewIfNeeded();
  await expect(page.locator(`astro-island[component-url*="${ostrov}"]`).filter({ has: blok })).not.toHaveAttribute('ssr', /.*/);
  return blok;
}

for (const s of STRANKY) {
  for (const [sirka, vyska] of [[390, 844], [1440, 900]] as const) {
    for (const rezim of ['light', 'dark'] as const) {
      test(`${s.adresa} na ${sirka} px, ${rezim}: nadpis, oddíly, bez posouvání do strany, axe`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: rezim, reducedMotion: 'reduce' });
        await page.setViewportSize({ width: sirka, height: vyska });
        await page.goto(s.adresa);
        await expect(page.locator('h1')).toHaveText(s.h1);
        for (const n of s.oddily) await expect(page.getByRole('heading', { level: 2, name: n, exact: true })).toBeVisible();
        // Drobečky a Prameny jsou na každé stránce.
        await expect(page.getByRole('navigation', { name: 'Kde jsem' })).toBeVisible();
        if (!('bezPramenu' in s)) await expect(page.locator('#prameny')).toBeAttached();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
        await axe(page);
      });
    }
  }
}

test('klávesnice: na každé nové stránce jde první odkaz v obsahu tabulátorem a fokus nezajede pod lištu', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  for (const s of STRANKY) {
    await page.goto(s.adresa);
    let vObsahu = false;
    for (let i = 0; i < 40 && !vObsahu; i++) {
      await page.keyboard.press('Tab');
      vObsahu = await page.evaluate(() => !!document.activeElement?.closest('main') && document.activeElement !== document.querySelector('main'));
    }
    expect(vObsahu, s.adresa).toBe(true);
    await page.waitForTimeout(300);
    const poloha = await page.evaluate(() => {
      const r = document.activeElement!.getBoundingClientRect();
      const lista = document.querySelector('nav.lista');
      const dolni = lista && getComputedStyle(lista).position === 'fixed' ? lista.getBoundingClientRect().top : innerHeight;
      return { ok: r.top >= 0 && r.bottom <= dolni + 1, top: r.top, bottom: r.bottom, dolni, co: document.activeElement!.outerHTML.slice(0, 120) };
    });
    expect(poloha.ok, `${s.adresa} ${JSON.stringify(poloha)}`).toBe(true);
    // Viditelný rámeček fokusu: na prvku, nebo na obalu, který je větší (celá kapsa kolem „Dát sem“ v Roztřiď).
    const fokus = await page.evaluate(() => {
      const a = document.activeElement!;
      const prvky = [a, a.parentElement!, a.parentElement!.parentElement!, ...(a.closest('.kos') ? [a.closest('.kos')!] : [])];
      return { vidi: prvky.some((p) => getComputedStyle(p).outlineStyle !== 'none'), co: document.activeElement!.outerHTML.slice(0, 100) };
    });
    expect(fokus.vidi, `${s.adresa} ${fokus.co}`).toBe(true);
  }
});

test('stránka období: osa kotev z dat, otázky doby s cestami, mapa s odkazem do Mapy a času', async ({ page }) => {
  await page.goto('/obdobi/pocatky-a-klasicke-recko/');
  await expect(page.locator('.osa-udalosti li')).toHaveCount(12);
  await expect(page.locator('.osa-udalosti li').first()).toContainText('Zatmění Slunce nad bitvou u řeky Halys');
  await expect(page.locator('.osa-udalosti')).toContainText('Sókratův proces');
  // Okno do Asie (jinde-asie, T1) nahradilo postranní kartu; Buddha zatím nemá medailonek, karta vede na jeho tradici.
  await expect(page.locator('.jinde')).toHaveCount(0);
  const okno1 = page.locator('#mezitim-jinde');
  await expect(okno1).toContainText('Otrávený šíp');
  await expect(okno1.locator('a[href="/nabozenstvi/buddhismus/"]')).not.toHaveCount(0);
  await expect(okno1).toContainText('Konfucius');
  await expect(page.locator('#otazky-doby').getByRole('link', { name: /Cesta\s*Kdy mám dobrý důvod věřit\?/ })).toHaveAttribute('href', '/cesta/kdy-mam-dobry-duvod-verit/');
  await expect(page.locator('#lide-a-smery').getByRole('link', { name: 'Stoicismus' })).toHaveCount(0); // stoicismus patří do období 2
  await expect(page.locator('#lide-a-smery').getByRole('link', { name: /Kynismus/ })).toHaveAttribute('href', '/smer/kynismus/');
  await expect(page.locator('#lide-a-smery').getByRole('link', { name: /Sókratés/ })).toHaveAttribute('href', '/osobnost/sokrates/');
  await expect(page.locator('#mapa-obdobi svg')).toBeVisible();
  await expect(page.getByRole('link', { name: /Otevřít Mapu a čas v roce 399/ })).toHaveAttribute('href', '/mapa/?rok=-399&osoba=sokrates');
  // Kam dál: období 2 má stránku.
  await expect(page.getByRole('navigation', { name: 'Kam dál' }).getByRole('link').first()).toHaveAttribute('href', '/obdobi/helenismus-a-rim/');
  // Období 2 má okno s vozem krále Milindy; Kam dál vede na stránku středověku sám, bez čárkování (celek 11, K2).
  await page.goto('/obdobi/helenismus-a-rim/');
  await expect(page.locator('#mezitim-jinde')).toContainText('Milinda');
  await expect(page.locator('#mezitim-jinde').getByRole('link', { name: /Rozeber králův vůz/ })).toHaveAttribute('href', '/nabozenstvi/buddhismus/#nagasena');
  const kamDal2 = page.getByRole('navigation', { name: 'Kam dál' });
  await expect(kamDal2.getByRole('link', { name: /Středověk/ })).toHaveAttribute('href', '/obdobi/stredovek/');
  await expect(kamDal2).not.toContainText('připravujeme');
  // Středověk: kotvy od vyplenění Říma po černou smrt (s hidžrou z celku 14, P6N), Mezitím jinde, Kam dál na období 4 je jen „připravujeme“.
  await page.goto('/obdobi/stredovek/');
  // Celek 12 (P7) přidal dvě životní události: Boëthiovu popravu a Hildegardin Rupertsberg;
  // celek 13 (P7a) tři: Proslogion v Becu, Tomášovu slámu a Ockhamův útěk z Avignonu;
  // celek 14 (P6N) hidžru 622, (P7a) čtyři: odchod al-Ghazálího, chalífovu otázku, Průvodce zbloudilých a Averroovo vyhnanství.
  // celek 15 (P7a) čtyři: Kostnický koncil, Husovu smrt, Soissons a Sens.
  await expect(page.locator('.osa-udalosti li')).toHaveCount(22);
  await expect(page.locator('.osa-udalosti li').first()).toContainText('Gótové vyplení Řím');
  // Od celku 15 je poslední událostí Husova smrt 1415, už ne černá smrt 1347.
  await expect(page.locator('.osa-udalosti li').last()).toContainText('Husovo upálení v Kostnici');
  await expect(page.locator('.osa-udalosti')).toContainText('Černá smrt v Evropě');
  await expect(page.locator('#mezitim-jinde')).toContainText('Šankara');
  await expect(page.getByRole('navigation', { name: 'Kam dál' })).toContainText('Období 4 · připravujeme');
  // S Augustinem v datech (celek 11, P7) má období lidi: Kam dál vede na Lidi a směry a do Mapy a času.
  // Od celku 14 (P8) otevírá středověk Mapu a čas v roce 1190 s Averroem v Córdobě. Rok 1190 leží jen v okně
  // období 3, proto adresa obdobi nenese (dřív rok 410 s Augustinem potřeboval obdobi=3, jinak by otevřel Helenismus a Řím).
  const kamDal3 = page.getByRole('navigation', { name: 'Kam dál' });
  // Od celku 15 (K3) vede konec období 3 i na Tvoje středověk.
  await expect(kamDal3.getByRole('link')).toHaveCount(3);
  await expect(kamDal3.getByRole('link', { name: /Tvoje středověk/ })).toHaveAttribute('href', '/denik/stredovek/');
  await expect(kamDal3.getByRole('link', { name: /Mapa a čas/ })).toHaveAttribute('href', '/mapa/?rok=1190&osoba=averroes');
  // S Augustinovým portrétem má období Lidi a směry a mapu stránky.
  await expect(page.locator('#lide-a-smery').getByRole('link', { name: /Augustin/ })).toHaveAttribute('href', '/osobnost/augustin/');
  await expect(page.getByRole('link', { name: /Otevřít Mapu a čas v roce 1190/ })).toHaveAttribute('href', '/mapa/?rok=1190&osoba=averroes');
});

test('křesťanství: Lidé v atlasu z pole nabozenstvi, Augustin odkazem na portrét; portrét vede zpět na křesťanství', async ({ page }) => {
  await page.goto('/nabozenstvi/krestanstvi/');
  const lide = page.locator('#lide');
  // Celek 12 (P7): k Augustinovi přibyli Boëthius a Hildegarda z Bingenu; celek 13 Anselm a Ockham (P7a) a Tomáš (P7b);
  // celek 15 (P7a) Hus a (P7b) Abelárd a Héloïsa, oba na společný portrét s kotvou své karty;
  // medailonky středověku (krok D) šest lidí: Eriugena, Roger Bacon, Duns Scotus, Eckhart, Buridan, Christine de Pizan.
  await expect(lide.getByRole('link')).toHaveCount(15);
  await expect(lide.getByRole('link', { name: /Christine de Pizan/ })).toHaveAttribute('href', '/osobnost/christine-de-pizan/');
  await expect(lide.getByRole('link', { name: /Petr Abelárd/ })).toHaveAttribute('href', '/osobnost/abelard-a-heloisa/#abelard');
  await expect(lide.getByRole('link', { name: /Héloïsa/ })).toHaveAttribute('href', '/osobnost/abelard-a-heloisa/#heloisa');
  await expect(lide.getByRole('link', { name: /Jan Hus/ })).toHaveAttribute('href', '/osobnost/hus/');
  await expect(lide.getByRole('link', { name: /Anselm z Canterbury/ })).toHaveAttribute('href', '/osobnost/anselm/');
  await expect(lide.getByRole('link', { name: /Tomáš Akvinský/ })).toHaveAttribute('href', '/osobnost/tomas-akvinsky/');
  await expect(lide.getByRole('link', { name: /Boëthius/ })).toHaveAttribute('href', '/osobnost/boethius/');
  await expect(lide.getByRole('link', { name: /Augustin/ })).toHaveAttribute('href', '/osobnost/augustin/');
  await expect(lide).toContainText('354–430');
  await expect(page.locator('#cirkev').getByRole('link', { name: 'Augustin' })).toHaveAttribute('href', '/osobnost/augustin/');
  // Judaismus LideTradice nemá: Filón tam dál stojí jen v textu.
  await page.goto('/nabozenstvi/judaismus/');
  await expect(page.locator('#lide')).toHaveCount(0);
  await page.goto('/osobnost/augustin/');
  await expect(page.getByRole('navigation', { name: 'Kam dál' }).getByRole('link', { name: /Křesťanství/ })).toHaveAttribute('href', '/nabozenstvi/krestanstvi/');
  // Filón (medailonek) vede na judaismus z pole nabozenstvi.
  await page.goto('/osobnost/filon-alexandrijsky/');
  await expect(page.getByRole('navigation', { name: 'Kam dál' }).getByRole('link', { name: /Judaismus/ })).toHaveAttribute('href', '/nabozenstvi/judaismus/');
});

test('stránka směru: rodokmen z dat a Stoický týden jako Zkus to žít', async ({ page }) => {
  await page.goto('/smer/stoicismus/');
  const rodokmen = page.locator('#rodokmen');
  await expect(rodokmen).toContainText('Zénón z Kitia');
  await expect(rodokmen.locator('.clanek').filter({ hasText: 'Zénón z Kitia' })).toContainText('Učil se u Kratéta');
  await expect(rodokmen.locator('.clanek').filter({ hasText: 'Marcus Aurelius' })).toContainText('Navázal na texty Epiktéta');
  await expect(rodokmen.getByRole('link', { name: 'Epiktétos' })).toHaveAttribute('href', '/osobnost/epiktetos/');
  await expect(page.locator('#zkus-to-zit').getByRole('link', { name: 'Otevřít stoický týden' })).toHaveAttribute('href', '/tyden/stoicky/');
  await page.goto('/smer/kynismus/');
  await expect(page.locator('#rodokmen .clanek').filter({ hasText: 'Diogenés' }).first()).toContainText('vypráví se');
});

test('odkazy na nové stránky: Domů, Lidé a směry, otázky, medailonek, drobečky profilu a týdne', async ({ page }) => {
  await page.goto('/');
  const pas = page.getByRole('navigation', { name: 'Období', exact: true });
  await expect(pas.getByRole('link', { name: /Počátky a klasické Řecko/ })).toHaveAttribute('href', '/obdobi/pocatky-a-klasicke-recko/');
  await expect(pas.getByRole('link', { name: /Helenismus a Řím/ })).toHaveAttribute('href', '/obdobi/helenismus-a-rim/');
  await expect(pas.getByRole('link', { name: /Středověk/ })).toHaveAttribute('href', '/obdobi/stredovek/');
  await expect(pas.getByRole('link')).toHaveCount(3);
  await expect(page.locator('.na-zacatek').getByRole('link', { name: 'Co je filozofie?' })).toHaveAttribute('href', '/co-je-filozofie/');
  await expect(page.locator('.na-zacatek').getByRole('link', { name: 'Co je náboženství?' })).toHaveAttribute('href', '/nabozenstvi/');

  await page.goto('/otazky/');
  // Od herna-v1 K5 stojí vedle Co je filozofie? druhý lístek: Argumentační klamy a manipulace.
  await expect(page.locator('.uvodni')).toHaveCount(2);
  await expect(page.locator('.uvodni').nth(0)).toHaveAttribute('href', '/co-je-filozofie/');
  await expect(page.locator('.uvodni').nth(1)).toHaveAttribute('href', '/argumentacni-klamy/');

  await page.goto('/lide/');
  await expect(page.locator('#obdobi-2').getByRole('link', { name: /^Stoicismus/ })).toHaveAttribute('href', '/smer/stoicismus/');
  await expect(page.locator('#obdobi-1-nazev').getByRole('link')).toHaveAttribute('href', '/obdobi/pocatky-a-klasicke-recko/');
  await expect(page.locator('.vstupy').getByRole('link', { name: 'Náboženství světa' })).toHaveAttribute('href', '/nabozenstvi/');
  // Směr bez stránky zůstává štítkem bez odkazu.
  await expect(page.locator('#obdobi-1 .smery li').filter({ hasText: 'Sofisté' }).getByRole('link')).toHaveCount(0);

  await page.goto('/osobnost/kleanthes/');
  await expect(page.locator('.nadtitulek').getByRole('link', { name: 'Stoicismus' })).toHaveAttribute('href', '/smer/stoicismus/');
  await expect(page.getByRole('navigation', { name: 'Kde jsem' }).getByRole('link', { name: 'Helenismus a Řím' })).toHaveAttribute('href', '/obdobi/helenismus-a-rim/');

  // Medailonek osoby z tradice se stránkou vede na tradici (odpověď 2 po T2).
  await page.goto('/osobnost/filon-alexandrijsky/');
  await expect(page.locator('.kamdal a[href="/nabozenstvi/judaismus/"]')).toContainText('Judaismus');

  await page.goto('/osobnost/platon/');
  await expect(page.getByRole('navigation', { name: 'Kde jsem' }).getByRole('link', { name: 'Počátky a klasické Řecko' })).toHaveAttribute('href', '/obdobi/pocatky-a-klasicke-recko/');

  await page.goto('/tyden/stoicky/');
  await expect(page.getByRole('navigation', { name: 'Kde jsem' }).getByRole('link')).toHaveText(['Lidé a směry', 'Stoicismus']);

  await page.goto('/cesta/proc-se-bat-smrti/4/');
  await expect(page.getByRole('link', { name: 'myšlenkový pokus Zrcadlo času' })).toHaveAttribute('href', '/pokus/zrcadlo-casu/');
});

test('Gýgův prsten: blok na stránce pokusu sdílí stav s portrétem Platóna a portrét na pokus vede', async ({ page }) => {
  await page.goto('/osobnost/platon/');
  const prsten = await pripravBlok(page, 'platon-gyguv-prsten', 'ZmenJednuVec');
  await prsten.getByRole('radio', { name: 'Nepoužiju ho.' }).check({ force: true });
  await prsten.getByRole('button', { name: 'Rozhodnuto' }).click();
  await prsten.getByRole('radio', { name: 'Nikdo se to nikdy nedozví' }).check({ force: true });
  // Změněná scéna se při přepnutí podmínky rozloží (K4b): počkat, až leží.
  await prsten.locator('.zmenena').evaluate((e) => Promise.all(e.getAnimations().map((a) => a.finished)));
  await prsten.locator('.zmenena').getByRole('radio', { name: 'Nepoužiju ho.' }).check({ force: true });
  await prsten.locator('.zmenena').getByRole('button').click();
  await expect(prsten.getByRole('link', { name: 'Myšlenkový pokus Gýgův prsten' })).toHaveAttribute('href', '/pokus/gyguv-prsten/');

  await page.goto('/pokus/gyguv-prsten/');
  const tamtez = await pripravBlok(page, 'platon-gyguv-prsten', 'ZmenJednuVec');
  // Rozhodnutí z portrétu tu už je: první volba i odpověď v nové podmínce, posun odpovědi.
  await expect(tamtez.getByRole('radio', { name: 'Nepoužiju ho.' }).first()).toBeChecked();
  await expect(tamtez.getByRole('radio', { name: 'Nikdo se to nikdy nedozví' })).toBeChecked();
  await expect(tamtez.getByRole('region', { name: 'Posun odpovědi' })).toContainText('Tvoje odpověď zůstala stejná.');
  // Na stránce pokusu blok nenabízí cestu zpět na sebe.
  await expect(tamtez.getByRole('link', { name: 'Myšlenkový pokus Gýgův prsten' })).toHaveCount(0);
  // Volba předem vede vlastním Kam dál na příběh pod sebou.
  const predem = await pripravBlok(page, 'pokus-gyges-predem', 'Volba');
  await predem.getByText('Záleží na tom, o co by šlo.').click();
  await predem.getByRole('button', { name: 'Tohle je můj tah' }).click();
  await expect(predem.getByRole('link', { name: /Příběh o prstenu/ })).toHaveAttribute('href', '#platon-gyguv-prsten');
});

test('mapka tradice nese jen jména a popisky blízkých míst se nepřekrývají (revize R, nález 4)', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/nabozenstvi/judaismus/');
  const mapa = page.locator('.mista-tradice .minimapa');
  await expect(mapa.locator('.role tspan')).toHaveCount(0);
  await expect(mapa.locator('svg')).toHaveAttribute('aria-label', 'Mapa: Jeruzalém; Babylón; Alexandrie; Javne; Córdoba');
  const boxy = await mapa.locator('.nazev').evaluateAll((el) => el.map((e) => e.getBoundingClientRect().toJSON()));
  for (const [i, a] of boxy.entries()) {
    for (const b of boxy.slice(i + 1)) {
      // Řádky se smějí dotknout (Javne těsně nad shlukem Jeruzalém a Alexandrie, od P7a s Córdobou); počítá se překryv přes 1 px.
      const prekryv = Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
      expect(prekryv).toBe(false);
    }
  }
  await expect(page.locator('.mista-tradice__seznam li')).toContainText(['Jeruzalém · centrum do 70 n. l.', 'Babylón', 'Alexandrie', 'Javne · centrum od 70 n. l.']);
});

test('buddhismus: šipka cizí ruky posílá k dospělému a vůz jde rozebrat', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/nabozenstvi/buddhismus/');
  await expect(page.locator('#buddhismus-dva-sipy')).toContainText('Je to první, nebo druhý šíp?');
  await expect(page.locator('#rozeber-vuz')).toBeVisible();
  // Prameny nesou i to, co není v citátu ani v bloku: lékař z Visuddhimaggy, Milindovy otázky.
  for (const t of ['Cesta očištění', 'Milindovy otázky', 'XIII. skalní edikt']) await expect(page.locator('#prameny')).toContainText(t);
  // Žádný soud o pravdivosti náboženství a žádný kandahárský nápis.
  await expect(page.locator('main')).not.toContainText(/Kandahár|pravé náboženství|vyvrátil/i);
});

test('čínská tradice: ovce neradí mlčet o násilí a rozhovor o rybách dojde až k závěru', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/nabozenstvi/cinska-tradice/');
  await expect(page.locator('#cina-otec-spor')).toContainText('Euthyfrón');
  const ovce = page.locator('#cina-ovce');
  await ovce.scrollIntoViewIfNeeded();
  await ovce.getByText('Nechám si to pro sebe.').click();
  await ovce.getByRole('button', { name: 'Rozhodnuto' }).click();
  await expect(ovce).toContainText('Otec někomu ubližuje');
  // Hned pod aktivitou stojí hlas zevnitř tradice, dospělý a Linka bezpečí.
  await expect(page.locator('#ovce, [data-oddil="Otec a ovce"]').first()).toContainText('řekni to dospělému, kterému věříš');
  await expect(page.locator('main')).toContainText('Linka bezpečí');
  // Rozhovor o rybách: tři tahy a úplný závěr z pramene.
  const ryby = page.locator('#cina-radost-ryb');
  await ryby.scrollIntoViewIfNeeded();
  for (const tah of ['Nejsi ryba. Odkud to víš?', 'O kamarádech přece něco poznám.', 'Uhýbáš.']) await ryby.getByRole('button', { name: tah }).click();
  await expect(ryby).toContainText('Vím to odsud, z mostu nad řekou Chao.');
  // U Lao-c’a stránka i medailonek řeknou, že není jisté, jestli žil; u mísy zazní napřed smutek.
  await expect(page.locator('main')).toContainText('Jestli opravdu žil, se neví.');
  await expect(page.locator('main')).toContainText('Truchlil.');
  await page.goto('/osobnost/lao-c/');
  await expect(page.locator('.jadro__kdo')).toContainText('o kterém se neví, jestli opravdu žil');
  await page.goto('/obdobi/pocatky-a-klasicke-recko/');
  await expect(page.locator('#mezitim-jinde a[href="/nabozenstvi/cinska-tradice/"]')).toBeVisible();
  await expect(page.locator('#mezitim-jinde a[href="/osobnost/konfucius/"]')).not.toHaveCount(0);
  await expect(page.locator('#mezitim-jinde')).not.toContainText('připravujeme');
});

test('hinduismus a okno středověku: devět na břehu, karma neobviňuje a polemika vede k Buddhovi', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/obdobi/stredovek/');
  const okno = page.locator('#mezitim-jinde');
  await expect(okno.locator('.breh__clovek')).toHaveCount(9);
  await expect(okno.getByRole('img', { name: /devět lidí/ })).toBeVisible();
  const volba = page.locator('#okno-desaty');
  await volba.scrollIntoViewIfNeeded();
  await volba.getByText('Devět.', { exact: true }).click();
  await volba.getByRole('button', { name: 'Tohle je můj tah' }).click();
  await expect(volba).toContainText('kolik jich vidíš');
  await expect(okno).toContainText('desátý jsi ty');
  await expect(okno).not.toContainText('připravujeme');
  await okno.locator('a[href="/nabozenstvi/hinduismus/#provaz"]').click();
  await expect(page).toHaveURL(/hinduismus\/#provaz$/);
  // Karma nesmí obvinit toho, komu někdo ubližuje; u původu stojí Linka bezpečí.
  await expect(page.locator('main')).toContainText('je to jeho čin, ne tvůj');
  await expect(page.locator('main')).toContainText('chyba není v tobě');
  await expect(page.locator('main')).toContainText('Linka bezpečí');
  await page.goto('/osobnost/sankara/');
  await expect(page.locator('main a[href="/osobnost/buddha/"]')).not.toHaveCount(0);
  await page.goto('/osobnost/buddha/');
  await expect(page.locator('main a[href="/osobnost/sankara/"]')).not.toHaveCount(0);
});

test('Mapa a čas: karta Mezitím v Asii vede na okno období', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/mapa/?rok=-482');
  await expect(page.locator('.mezitim')).toContainText('Mezitím v Asii');
  await expect(page.locator('.mezitim')).toContainText('Buddha');
  await page.goto('/mapa/?rok=-420');
  await expect(page.locator('.mezitim')).toContainText('Mezitím v Indii');
  await page.locator('.mezitim').getByRole('link', { name: 'Co se tam dělo' }).click();
  await expect(page).toHaveURL(/\/obdobi\/pocatky-a-klasicke-recko\/#mezitim-jinde$/);
  await expect(page.locator('#mezitim-jinde')).toBeInViewport();
});
