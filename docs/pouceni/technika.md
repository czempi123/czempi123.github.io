# Poučení: technika

Co se nepovedlo v kódu, testech, skriptech a nástrojích: rozvržení a pohyb, Playwright, sestavení, zsh a Desktop Commander, stahování pramenů. Čti ji ke kroku, který mění kód, testy nebo skripty bez skillu; se skillem platí jeho reference, na kterou ukazuje značka na konci pravidla.

## Technika

- Blok v čtenářském sloupci profilu má 680 px, v kroku cesty až 960 px. Blok, který jsi viděl jen v cestě nebo v dílně, si v profilu prohlédni na 1440 px (Roztřiď se čtyřmi koši se tam rozsypal).
  → `skills/atlas-osobnost/references/sablona-mdx.md`
- Tmavý obraz (olejomalba) je v duotónu desky skoro černý: zesvětli ho před uložením a zapiš to k obrázku.
  → `skills/atlas-osobnost/references/sablona-mdx.md`
- Po přidání stránky, bloku nebo změně dat restartuj běžící `npm run dev`. Starý náhled ukáže stránku bez obsahu a odkazy na kotvy nikam nevedou.
  → `skills/atlas-komponenta/references/pasti-nastroju.md`
- Playwright před každým během maže `test-results/`. Pracovní skripty patří do `scripts/`, snímky pro autora do `Claude outputs/`.
  → `skills/atlas-komponenta/references/caste-pasti.md`
- Kresba s pohybem: pohyb jde zastavit, při omezeném pohybu kresba stojí a text pod ní říká totéž slovy. V kresbě, která tvrdí „vyměnilo se všechno“, nesmí zůstat nic, co vyměnit nejde (stěžeň, vesla): co není součást modelu, do obrazu nepatří. Na telefonu má jednotka kresby vyjít asi na pixel, jinak popisky nejdou přečíst. Novou kresbu stav na rámu `Kresba.svelte`; pasti (animace pod `.kresba--pohyb`, `transform` v SVG) má skill `atlas-komponenta`. Dojem z barvy nevznikne z barevného pozadí: chce věci známé barvy ve stejném světle (šaty v cestě 1). Kresbu, která má vyvolat dojem, ukaž autorovi dřív, než ji popíšeš jako hotovou.
  → `skills/atlas-komponenta/references/caste-pasti.md`
- Každá kresba s pohybem ukáže po zastavení totéž co při omezeném pohybu, ne zamrzlý začátek smyčky: kdo pohyb zastaví hned po načtení, by jinak obsah nikdy neviděl (celek 9, P10; revize antiky, nález 5). Má na to test; zkoušej Zastavit pohyb hned a pak posuň ovládání (`atlas-komponenta`).
  → `skills/atlas-komponenta/references/caste-pasti.md`
- Chromium nevyfotí najednou stránku vyšší než asi 16 000 px; dlouhé stránky foť po částech (`scripts/snimky-listy.mjs`).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Prvek s fokusem z klávesnice zůstane pod pevnou lištou, když leží ve viditelné části okna: prohlížeč stránku neposune a `scroll-padding` to nespraví. Dorovnává to základní rozvržení. Při revizi zkoušej skutečným tabulátorem na dvou výškách okna a skriptem `scripts/kontrola-fokus.mjs`.
  → `skills/atlas-komponenta/references/caste-pasti.md`
- Studentské věty hlídají testy přesným zněním. Než opravíš větu, najdi ji v `tests/` (`grep -rn`) a test uprav v tomtéž commitu. Věta s jednopísmennou předložkou má v sestavené stránce nezlomitelnou mezeru: `toContainText` ji snese, `textContent.includes` ne. Výpis nezkracuj: průchod cesty bez odkrytí hlídá věty každého kroku až na konci souboru (`cesta8.spec.ts:314`).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Příkaz poslaný na autorův Mac musí skončit do minuty. `npm test` a sestavení pouštěj na pozadí s výstupem do souboru a na výsledek se ptej zvlášť.
  → `skills/atlas-komponenta/references/caste-pasti.md`
- Skript, který něco vkládá do MDX (vyznačení pojmů), musí poznat značku komponenty rozepsanou na víc řádků (`<NejdrivSam client:visible` … `>`): obsah ostrovu jde do `<template>` a skript stránky ho při načtení nevidí. Hlídá to počet tlačítek pojmu proti zdroji v `pojem.spec.ts` (design-v2, P).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Skript, který čeká na první snímek (`requestAnimationFrame`), může přijít pozdě na Enter hned po načtení: čin studenta si potřebný stav vynutí sám (`if (!rozlozeno) rozloz()` v `src/scripts/pojmy.ts`; design-v2, P).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Animace s `both` a průhledností 0 na začátku při omezeném pohybu (0,01 ms) ukáže první snímek prázdný: prvek, který má být tam hned, dostane v `prefers-reduced-motion` `animation: none` (lístek pojmu; design-v2, P).
  → `skills/atlas-komponenta/references/papir-a-pohyb.md`
- Text, který skládá JavaScript (popis pod kresbou), plugin pro nezlomitelné mezery nevidí: doplňuje je rám `Kresba.svelte`. Vzor v testu, který začíná `^`, proto píše za jednopísmennou předložkou `\s`.
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Zkratka `animation` bez jména animace (jméno přijde zvlášť pro každý prvek) se při sestavení zminifikuje na `animation: none`: piš rozepsané vlastnosti (`animation-duration` a další).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- `scripts/kontrola-fokus.mjs` ohlásí stránce klávesu sám (stránka dorovnává jen po fokusu z klávesnice): pole pod lištou, které hlásí, už není planý poplach.
  → `skills/atlas-komponenta/references/pasti-testu.md`
- V zsh se proměnná nerozdělí na slova: `for a in "390 light odkryt"; do node scripts/snimky-cesta.mjs slug $a` předá skriptu jeden argument a skript spadne na `NaN`; piš `${=a}` (interaktivita-v1, K1).
  → `skills/atlas-komponenta/references/pasti-nastroju.md`
- V zsh nepiš `echo =====` (zsh to bere jako příkaz) ani proměnnou s hranatou závorkou v řetězci (`$s[`, glob). Víc kroků nad daty piš jako krátký skript v Pythonu (`python3 - <<'EOF'`). `sed -i` na macOS chce příponu (`sed -i ''`); soubory s hranatými závorkami v cestě (`[cesta]`) upravuj Pythonem.
  → `skills/atlas-komponenta/references/pasti-nastroju.md`
- Test, který čte seznam odkazů podle jmen (`otazka.spec.ts`, `cesta8.spec.ts`, hledání v `prohlidka.spec.ts`), padá s každým novým medailonkem: po vlně pusť celé `npm test` a uprav jen ty, které padnou kvůli novému odkazu. Test Mapy a času nebere `MEDAILONKY[0]`: první osoba v datech nemusí v daném roce žít.
  → `skills/atlas-data/references/caste-pasti.md`
- Adresa hesla IEP nemusí odpovídat jménu (`iep.utm.edu/musonius/`, ne `musonius-rufus`); zapsaný pramen s neexistující adresou se při ověření opraví. Britannica `curl` nepustí, souhrn pod `britannica.com/summary/<jméno>` jde otevřít přes vyhledávání. V zsh na macOS `sed -i` chce příponu: úpravy textu dělej Pythonem.
  → `skills/atlas-overeni/references/pasti-overeni.md`
- Kdo píše věty `kdo` a `proč` z dat, ať nejdřív porovná „proč“ s vztahy a atributem osoby: na stránce stojí pod sebou a opakování je vidět hned (v M2 u osmi osob z jedenácti).
  → `skills/atlas-data/references/caste-pasti.md`
- Věta „kdo“ nebo „proč“, která končí zkratkou „př. n. l.“, se v testu počítá jako věta bez konce (nula vět): přeformuluj ji tak, aby poslední slovo nebyla zkratka letopočtu („který byl roku 63 př. n. l. konzulem“).
  → `skills/atlas-data/references/caste-pasti.md`
- Při hledání vztahu pro osobu, která žádný nemá, hlídej stejná jména: Plútarchos v BEA o Hypatii je Plútarchos z Athén, ne Plútarchos z Chairóneie z dat. Platónova nebo Xenofóntova scéna je vždy `tradovany`; vztah, který pramen opatřuje „may have been“, se nezapisuje.
  → `skills/atlas-data/references/caste-pasti.md`
- Souhrn Britannicy pod `britannica.com/summary/<jméno>` občas vrací 404 (Aspasia, Hypatia); plný článek `britannica.com/biography/<jméno>` jde otevřít přes WebFetch.
  → `skills/atlas-overeni/references/pasti-overeni.md`
- Ostrov, který před hydratací vykreslí jinou větev než po ní (závěr cesty bez zápisu × s ním), musí kotvu bloku nést v obou větvích; jinak odkaz na blok ze sestaveného webu nikam nevede. Kotvy proti `dist/` ověř skriptem (`scripts/hodiny-katalog.mjs`), ne v dev náhledu (hodiny-v1, H1).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Při omezeném pohybu zkracuje `global.css` přechody všech vlastností na 0,01 ms, takže i `visibility` se mění přechodem a skrytý obsah se ukáže až po několika snímcích (axe pak hlásí tlačítka bez textu). Co má být skryté jen do připravení stránky, skrývej přes `display` (hodiny-v1, H3).
  → `skills/atlas-komponenta/references/papir-a-pohyb.md`
- V testu najde `getByLabel('Druh')` i tlačítko s `aria-label` „Přidat do hodiny: Zkus to žít: Druhé ucho“ (podřetězec bez ohledu na velikost písmen), a `locator('details', { hasText })` i text ve sbalených potomcích: pole s krátkým popiskem hledej podle id nebo s `exact`, skupinu podle jejího nadpisu (hodiny-v1, H2).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Krok posunu, který stránku nepohne, je pro klávesu stejný jako žádný: když je cílová poloha výš, než se stránka dá posunout (úsek začíná těsně pod pevnou lištou), couvání na začátku stojí a na předchozí zastavení nikdy nepřejde. Cíle posunu drž v mezích, kam se stránka opravdu dostane (hodiny-v1, H4).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- V Chromiu na Macu šipka dolů na zavřeném `<select>` otevře nabídku a hodnotu nezmění; v testu vybírej klávesnicí napsáním začátku názvu možnosti (`keyboard.type('Ote')`), ne šipkami (hodiny-v1, H4).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Stav, který žije jen v ostrovu (vybraná karta), nezmizí tím, že se změní úložiště pod ním: blok ho při dalším klepnutí uloží celý. Když se má stránka po přepnutí úložiště (konec promítání) chovat podle jiného deníku, načti ji znovu (hodiny-v1, H4).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- `scroll-behavior: smooth` na `<html>` platí i pro skok na kotvu při načtení stránky: kotva daleko dole jede od začátku přes celou stránku a obsah cestou problikne. Kde má příchod být okamžitý, vypni plynulý posun třídou na `<html>` ještě v hlavičce (před skokem) a sundej ji až po události `load`; prohlížeč na kotvu skáče znovu, dokud se stránka načítá (hodiny-v1, O).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Text, který komponenta ukazuje a jiná část webu z něj skládá (výchozí nadtitulek bloku v katalogu hodin), drž v jednom souboru, ze kterého čtou obě, a ověř ho proti sestaveným stránkám; opsaný řetězec se při první změně rozejde (hodiny-v1, O).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Ručně psaný typ pluginu v JSDoc (`sazbaMdast`) se rozešel s typem v knihovně satteri a lokální `npm test` to dřív nepoznal, protože `astro check` nepouštěl: kontroly na GitHubu byly od prvního běhu 2. 10. 2026 červené. Typ cizího pluginu ber z balíčku (`@type {MdastPluginDefinition}`), `npm test` kontrolu typů pouští, a po každém pushi se podívej, jestli kontroly prošly (interaktivita-v1, K0).
  → `skills/atlas-komponenta/references/pasti-nastroju.md`
- Zvýraznění přes dva řádky, mezi kterými stojí popisek (společná léta v Dvou životech), přetne jméno a roky čárkovaným okrajem. Popisky dej nad a pod pruhy a zvýraznění jen mezi ně (interaktivita-v1, K2).
  → `skills/atlas-komponenta/references/pasti-stylu.md`
- Desktop Commander (`write_file`) zapíše escape `\u00a0` v obsahu jako skutečnou nezlomitelnou mezeru. Po zápisu ji v testech a TypeScriptu vrať na escape (`grep -c $'\xc2\xa0'`, Python `replace`), jinak ji další úprava změní na obyčejnou mezeru (interaktivita-v1, K2).
  → `skills/atlas-komponenta/references/pasti-nastroju.md`
- Při omezeném pohybu trvá přechod 0,01 ms, ale poloha se změní až v dalším snímku: test, který měří hned po výběru, vidí starou polohu. Počkej pár snímků a pak ověř, že se poloha už nehýbe (interaktivita-v1, K2).
  → `skills/atlas-komponenta/references/papir-a-pohyb.md`
- Nové stránky v katalogu hodin (34 medailonků) prodlouží cestu tabulátorem ve skladateli: `tabNa` v `hodina-podoby.spec.ts` má strop tisků, a druhý `figcaption` ve sloupci Doby a lidí rozbil přísný lokátor `.doba__osa figcaption` v `mini-mapa.spec.ts` (interaktivita-v1, K2).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- `getAnimations()` vrací při omezeném pohybu i přechody barev s 0,01 ms (`global.css`), a test „nic se nehýbe“ tak padá: počítej jen animace delší než 1 ms. A test přetékání (`scrollWidth > clientWidth`) chytí každé `vizualne-skryte` (šířka 1 px, `overflow: hidden`): vynech je (interaktivita-v1, K3).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Nový druh bloku na stránce cesty musí znát i to, co cestu prochází samo: `pruchod.spec.ts` (`odpovez`), `scripts/slova-cesta.mjs` a `scripts/snimky-cesta.mjs`. V K3 stál Slož argument jen v dílně, a tak na něm spadly až při prvním použití v cestě (interaktivita-v1, T2).
  → `skills/atlas-komponenta/references/caste-pasti.md`
- Blok neukáže odpověď, místo k napadení ani zvýraznění dřív, než se student sám rozhodne: co odkrytí řekne, dej až za volbu. A přeskládání po hydrataci na první obrazovce problikne; co má být skryté, skryje skript před vykreslením hned za obalem, se stejnou funkcí jako ostrov (interaktivita-v1, O).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Pravidlo „nejbližší, kdo s ním nežil“ v datech s přibližnými roky dává i „Dělí je asi 1 rok“: mez pro takovou otázku drž větší než nejistota roků (20 let), a výsledek pravidla si vypiš na všech osobách dřív, než ho přijmeš (interaktivita-v1, O).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Chromium na Linuxu (GitHub) nevyrobí z `tap()` do zhruba 300 ms po dotykovém tažení přes CDP (`Input.dispatchTouchEvent`) žádný `click`, na Macu ano: test prstem ve Slož argument proto po tažení počká 500 ms a ověří výběr karty dřív, než klepne dál. Co na Macu projde a na GitHubu ne, zkoušej na Linuxu s `CI=true` (cloudové prostředí Claude, klon veřejného repozitáře) (interaktivita-v1, Uzavření).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Výběr souboru v testu z klávesnice: `waitForEvent('filechooser')` zapíná zachytávání až s čekáním a Enter bývá rychlejší, takže se výběr otevře nezachycený a test do minuty spadne (na GitHubu dvakrát po sobě, v Linuxu s `CI=1` asi jednou ze tří). Test, který výběr otevírá klávesou, si hned po otevření stránky přidá stálý posluchač `page.on('filechooser', () => {})` (antika-doplnky, Uzavření).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- `scripts/kontrola-fokus.mjs` hlásil odkazy v zavřeném `<details>` (Prameny) jako překryv: Chromium jim dává rozměry. Viditelnost se ověřuje `checkVisibility()` (antika-doplnky, R).
  → `skills/atlas-komponenta/references/stranky-z-dat.md`
- Komponenta s vlastním `<svg>` v tlačítkách (dřív `mapa/Mince.svelte`): lokátor `svg:visible` v ostrovu s mincemi v tlačítkách chytí i je a přísný Playwright spadne. Kresbu hledej podle její třídy (`svg.osa__kresba:visible`; interaktivita-v2, K1).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Restartovaný `npm run dev` vracel 500 na každé stránce (`kamDal` undefined, „perex chybí“): stará mezipaměť obsahu bez výchozích hodnot schématu. Pomohlo `npm run dev -- --force`; sestavení (`npm run build`) tím netrpí (interaktivita-v2, K1).
- Náhled `npm run dev` může nést starý obsah i po restartu s `--force`: smaž `.astro/data-store.json` a ověř v náhledu, co autor uvidí (→ `skills/atlas-komponenta/references/pasti-nastroju.md`).
- Skript komponenty nesmí ani nepřímo importovat `src/lib/mapa.ts` (`node:fs`): sestavení to vytřese, náhled `npm run dev` spadne; skript ověř i v náhledu (→ `skills/atlas-komponenta/references/pasti-ostrovu.md`).
  → `skills/atlas-komponenta/references/pasti-nastroju.md`
- `onDestroy` v ostrovu běží i při sestavení (SSR): `cancelAnimationFrame` v něm shodil sestavení stránky `/mapa`. Úklid po `requestAnimationFrame` patří do funkce, kterou vrací `onMount` (interaktivita-v2, K2).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Stránka má `scroll-behavior: smooth`, takže `scrollTo` v testu se za 40 ms posune jen o pár pixelů a `scrollIntoView` na `astro-island` (`display: contents`) nedělá nic: průchod cesty 1 proto padal asi jednou ze čtyř. Testy berou `pripravitStranku` a `projedStranku` z `tests/e2e/strany.ts` (okamžitý posun, ostrov přes prvního potomka; interaktivita-v2, R).
  → `skills/atlas-komponenta/references/caste-pasti.md`
- Text `vizualne-skryte` je absolutně umístěný: v posuvném panelu bez umístěného předka (karta člověka na telefonu) se umístí vůči stránce a ta dostane svislý posuvník (o 486 px). Oddíl s takovým textem dostane `position: relative`; test nástroje celé obrazovky hlídá přetečení do stran i dolů (interaktivita-v2, K2).
  → `skills/atlas-komponenta/references/pasti-stylu.md`
- Pravidlo v `@container` nemá vyšší váhu než pravidlo mimo něj: záložky otázek zůstaly pod sebou, protože `.vstupy-osoby--otazky ul` přebilo `ul:not(:has(…))`. Selektor uvnitř dotazu začínej stejnou třídou jako výchozí pravidlo (design-v2, K3).
  → `skills/atlas-komponenta/references/pasti-stylu.md`
- Headless Chromium přechod mezi dokumenty na stránky osob (několik stylů navíc) většinou vynechá, už od K2, a náhodně: test letu fotky nebo typu přechodu ověřuje jméno přechodu jen tehdy, když `pagereveal` přechod má, a ostatní (karta, úklid) vždy (design-v2, K3).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Skrytý přepínač (1 px, `vizualne-skryte`) může po posunu ležet přesně na spodní hraně okna a Playwright ho i s `force` hlásí „outside of the viewport“: posuň jeho popisek nejdřív doprostřed (`scrollIntoView({ block: 'center' })`; design-v2, K3).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Vestavěný prohlížeč ve skrytém panelu aplikace nekreslí snímky (`requestAnimationFrame` stojí), takže přechod mezi stránkami v něm po 4 s odpadne a nic neříká o webu. Přechod listu a let fotky ověřuj ve viditelném okně Chromu: `node scripts/overeni-prechodu.mjs` (Playwright s `headless: false`; design-v2, K3 dodatek).
  → `skills/atlas-komponenta/references/pasti-nastroju.md`
- Slib „deska a první odstavec na první obrazovce“ změř dřív, než ho zadáš: na 390 × 844 hlavička profilu odsune úvod pod obrazovku i bez záložek otázek (design-v2, K3 dodatek).
  → `skills/atlas-komponenta/references/pasti-stylu.md`
- Absolutně umístěný kroužek uvnitř mřížky s `place-items: center` (písmeno ve Volbě, číslo kroku na lístku cesty) posune mřížka o kus doleva, když má polohu z insetů a šířku navíc: stalo se dvakrát (K4a, K5) a autor to pokaždé poznal na první pohled. Polohu dávej od středu (`left: 50%; top: 50%; translate: -50% -50%`) a střed hlídej testem proti středu textu (`Range` nad číslem; design-v2, K5).
  → `skills/atlas-komponenta/references/pasti-stylu.md`
- Obsah zavřeného `<details>` je v DOM, ale `getByRole` a `toBeVisible` ho nenajdou (kapitoly deníku): v testu ho hledej třídou, nebo kapitolu otevři. Testy, které čtou zápisy v deníku, přepnou výpis podle data pomůckou `tests/e2e/denik.ts` (`denikPodleData`, `zapisyDeniku`; design-v2, K6 dodatek).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Víc pásek na jedné obrazovce prošlo čtyřmi kontrolními body, protože se snímky posuzovaly jako celé stránky: Pravidlo střídmosti počítej na jedné obrazovce telefonu (design-v2, R).
  → `skills/atlas-komponenta/references/papir-a-pohyb.md`
- Co je na každé stránce stejné (obrys pobřeží mini mapy, jména a roky všech lidí pro Dva životy), patří do jednoho sdíleného souboru; ve vlastnostech ostrovu to stránkám osob přidalo asi 70 kB (design-v2, R).
  → `skills/atlas-komponenta/references/papir-a-pohyb.md`
- Natočení papíru piš jako `rotate: calc(-.6deg * var(--natoceni))`: holé natočení Klidný režim nevypne a v O se jich muselo přepsat 47 (design-v2, O).
  → `skills/atlas-komponenta/references/papir-a-pohyb.md`
- Letopočet z dat se láme všude, kde komponenta zapomene na `nezlomitelne()`, i ve vlastnostech ostrovu: hlídá to test nad celým `dist/` (`letopocty-dist.spec.ts`), ne kontrola jednotlivých stránek (design-v2, O).
  → `skills/atlas-komponenta/references/caste-pasti.md`
- Test, který stav přehrávání vzorkuje z DOM (`MutationObserver`), při zátěži stroje přeskočí krátké zastavení: čte se historie, kterou si komponenta vede sama (`rokyMeziSnimky`; design-v2, O).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- `ui/Pojem.astro` má styly `is:global`: `:global(…)` v nich zůstane v CSS doslova a pravidlo nic nechytí (design-v2, O).
  → `skills/atlas-komponenta/references/pasti-stylu.md`
- Ověření VoiceOverem potřebuje autora u Macu: zapnout čtečku a její ovládání AppleScriptem je nastavení přístupnosti, které Claude sám měnit nesmí; naplánuj ho jako krok s autorem (design-v2, O).
  → `skills/atlas-komponenta/references/pasti-nastroju.md`
- Po sloučení design-v2 padla na GitHubu dvakrát po sobě jedna prohlídka profilu na 390 px: `page.evaluate` v `projedStranku` uvázl na 60 s, pokaždé u jiného profilu (Platón, Kratés a Hipparchia), referenční snímky prošly. V Linuxu s `CI=1` se to ani ve 300 bězích neopakovalo, proto má Playwright na GitHubu jeden opakovaný pokus (`retries`). Když se ve zprávě objeví flaky víckrát, hledej příčinu, ne další pokus (design-v2, Uzavření).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- `getByRole('button', { name: 'Zkontrolovat' })` bez `exact` chytí i „Zkontrolovat odhad“ a „Zkontrolovat pořadí“: v `pruchod.spec.ts` a skriptech cesty stojí větev hry s delším názvem před Slož argument (herna-v1, K2).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Hra, která po činu přesune fokus na lístek zpětné vazby, posune stránku: test „tažení prstem neposouvá stránku“ měří `scrollY` před `touchEnd`, ne po něm (herna-v1, K2).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Věta `proc` z dat může citát opisovat (Démokritos: „podle zvyku… atomy a prázdno“): hra, která ji ukazuje jako nápovědu, to musí poznat při sestavení (`prozrazuje`), jinak se hádá podle stejných slov (herna-v1, K2).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Prvek schovaný ořezem na 1 px (`clip-path`, `width: 1px`) je pro Playwright pořád viditelný a test cílů 44 px ho chytí. Co má být pro myš schované a pro klávesnici po ruce (seznam u pojmu v Párech), skrývej přes `display: none` a ukazuj podle poslední klávesy na ploše: `:focus-visible` po programovém fokusu (`locator.focus()`) Chromium nedává (herna-v1, K3).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Linky linkovaného listu jako pozadí celého listu nesedí pod řádky textu, protože každý řádek má jinou výšku: linky má nést sama věta s výškou řádku jako jejich krokem (herna-v1, K3).
  → `skills/atlas-komponenta/references/pasti-stylu.md`
- Výběr pro řadu stránek, kde se sousedé musí lišit, počítej celou řadu naráz (nejlevnější cesta) a stejné sousedy trestej velkou cenou, ne nekonečnem: tři pevné profily za sebou daly nekonečno všem dalším stránkám a výběr tiše vrátil u každé prvního kandidáta, takže vedle sebe stály tři stejné hry (herna-v1, K4).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Hra skládaná z dat přenáší do stránky věty `proc` cizích lidí („roku 415 n. l.“ u Hypatie pod razítkem): každý text z dat v obalu bloku projde `nezlomitelne()`, i ten, který ve hře z YAML letopočet nikdy neměl (herna-v1, K4).
  → `skills/atlas-komponenta/references/caste-pasti.md`
- Hra na stránce osoby nesmí do hledání: rub s „Antisthenés se učil u Sókrata.“ na sedmi medailoncích vytlačil profil Sókrata z výsledků pro „Sókrata“. Obal hry má `data-pagefind-ignore` (herna-v1, K4).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Odhad obdélníku textu v SVG (`radkyPopisku`) bere jen tělo písmen; prohlížeč měří celý řádek písma. Nový popisek, který se má vyhnout starým, počítej s rezervou na dotahy a ověř testem přes `getBoundingClientRect` na 390 px, kde je písmo mini mapy největší (herna-v1, K4).
  → `skills/atlas-komponenta/references/caste-pasti.md`
- V dílně stojí víc ostrovů téhož druhu (Kdo to řekl? z YAML i z dat) a vzdálené se hydratují až po posunu: čekej na ostrov, ve kterém je blok s daným id, ne na všechny ostrovy toho jména (`scripts/snimky-herna.mjs`, herna-v1, K4).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Prvek přes roh (otisk razítka s `right: -12px`) vystrčí na 390 px stránku o pixel do strany, i když jeho `getBoundingClientRect` leží uvnitř okna: přetečení hledej schováváním potomků jednoho po druhém a test přetečení dělej až po činu studenta, ne jen po načtení (herna-v1, K5).
  → `skills/atlas-komponenta/references/pasti-stylu.md`
- Blok uvnitř oddílu, který se odkrývá až po prvním názoru (`#<slug>-po` na stránce otázky), promítání hodiny neukázalo: zastavení uvnitř skrytého oddílu ho musí odkrýt samo (`hodina-lista.ts › oznacUsek`; herna-v1, R).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Pravidlo kroku cesty `.krok__obsah :global(h2)` dá každému h2 v kroku velikost a okraje nadpisu kroku, i nadtitulku lístku: h2 v komponentě do kroku styluj dvojitou třídou (herna-v1, K5).
  → `skills/atlas-komponenta/references/pasti-stylu.md`
- Klepnutí `tap()` krátce po dotykovém tažení na téže stránce Chromium na Linuxu za klepnutí nepovažuje (žádný `click`) a jak dlouho to trvá, záleží na rychlosti stroje: na GitHubu nestačilo ani 500 ms čekání, které na Macu i v cloudu stačí. Klepnutí po tažení zkoušej na nové stránce, ne s čekáním (denik-v2, K1).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- `--update-snapshots` přepíše jen snímek, který neprošel tolerancí: když se změní jen kousek (schovaný prvek), starý snímek zůstane i s chybou. Po záměrné změně obnovuj referenční snímek s `--update-snapshots=all` a prohlédni ho (denik-v2, K3).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Snímek prvku vyššího než okno (`locator.screenshot`, `toHaveScreenshot` na prvku) ukázal uprostřed odkaz Přeskočit na obsah (pevně vůči oknu), i když fokus neměl: ve snímcích prvků ho schovávej spolu s lištami (`.preskocit`; denik-v2, K3).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Událost `toggle` u `<details>` přijde jako samostatná úloha, ne hned se stiskem: test, který kapitolu zavře a hned obnoví stránku, předběhne uložení stavu (`denik-kapitoly.spec.ts:101` padal od K1 občas, po K4 pokaždé). Před `reload()` počkej, až je stav v úložišti (`expect.poll`) (denik-v2, K4).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- `ontoggle` u `<details>` s `bind:open`: obsluha může běžet dřív, než Svelte přepíše svázaný stav. Co se má stát po otevření, čti z `e.currentTarget.open` (Video slovy otevíralo prostor na zamyšlení až napodruhé; film-0, K3).
  → `skills/atlas-komponenta/references/pasti-ostrovu.md`
- Tlačítka `.blok__tl--hlavni`, `--vedlejsi` a `.vystouple` mají v `::before` a `::after` vrstvy stínu: plocha na klepnutí se přes ně roztáhnout nedá. Klepnutí do náhledu videa dělá obal s `onclick` a klávesnice má tlačítko pod ním (film-0, K3).
  → `skills/atlas-komponenta/references/pasti-stylu.md`
- Obsah zavřeného `<details>` se nevytiskne a `emulateMedia({ media: 'print' })` nespustí `beforeprint`: přepis videa tiskne pravidlo `::details-content { content-visibility: visible; }` v `@media print` a test to ověří (film-0, K3).
  → `skills/atlas-komponenta/references/video.md`
- Líně načítaný obrázek ve snímku prvku: `snimky.spec.ts › pripravit` čeká, až jsou obrázky v prvku celé, jinak by rám vyšel prázdný podle rychlosti stroje (film-0, K3).
  → `skills/atlas-komponenta/references/pasti-testu.md`
- Snímek s jemným zrnem (dřevoryt) se v 1280 × 720 vejde do 120 kB jen s kvalitou JPEG kolem 16 až 25 (`sips -s formatOptions`); rozmazání před kompresí ušetřilo málo a změnilo kresbu (film-0, K3).
  → `skills/atlas-komponenta/references/video.md`
- Obrázek, který blok ukazuje i na stránce bez Pramenů (dílna), nese licenci u sebe: `tests/e2e/obrazky-licence.spec.ts` čte celý `dist/` a náhled videa bez licence na dílně spadl až v celém `npm test`. Náhled části 2, která se vykreslí až po odhadu, v sestaveném HTML není: test ho vynechává a licenci u něj hlídá `video.spec.ts` (film-0, K3).
  → `skills/atlas-komponenta/references/video.md`
- Veřejné video na YouTube s `rel=0` nabídne na konci přehrávače „Další videa“ z kanálu, tedy i pokračování, které má student vidět až po odhadu. Konec pozná stránka bez skriptu YouTube: `enablejsapi=1` a `origin` v adrese, rodič pošle přehrávači `{"event":"listening"}` a čte `onStateChange` nebo `infoDelivery` s `playerState: 0`; zprávy ber jen z `youtube-nocookie.com` a od vlastního iframu (ověřeno se skutečným přehrávačem, `Claude outputs/film-0-r2/konec-api.mjs`). Pokračování patří na kanál jako neveřejné (film-0, R2).
  → `skills/atlas-komponenta/references/video.md`
- Falešný přehrávač z `page.route` na `https://www.youtube-nocookie.com/embed/**` má původ té adresy: kontrolu `e.origin` i `e.source` jde testovat bez sítě. Konec ověř i cizím iframem téhož původu, který rodiči pošle `onStateChange` 0 sám; blok ho nesmí poslechnout (film-0, Uzavření).
  → `skills/atlas-komponenta/references/video.md`
- Konec videa ze zpráv přehrávače ber jen jednou a jen po přehrávání (stav 1 nebo 3): po `onStateChange` 0 chodí i `infoDelivery` s `playerState: 0` a úvodní `initialDelivery` nese stav, který nic neznamená. Logika je v `src/lib/video.ts › poZprave` (film-0, Uzavření).
  → `skills/atlas-komponenta/references/video.md`
- Nové pole bloku s výchozí hodnotou čti v ostrovu tak, aby chybějící pole znamenalo výchozí chování (`!== false`): mezipaměť obsahu drží nezměněné YAML bez něj (→ `skills/atlas-komponenta/references/caste-pasti.md`).
- Vrstvu s `pointer-events: none` kontrola překryvu nepočítá jako lištu a polohu lepkavého prvku po posunu měř v `expect.poll` (→ `skills/atlas-komponenta/references/pasti-testu.md`).
- Vytržený list s dlouhým nadpisem stáhni k nadpisu zlomem tam, kde se láme myšlenka, a natočení ležícího papíru vždy násob `--natoceni` (→ `skills/atlas-komponenta/references/pasti-stylu.md`).
- Server na portu 4322 z jiné kopie repozitáře Playwright tiše převezme: v druhé kopii pusť testy s vlastním portem (→ `skills/atlas-komponenta/references/pasti-testu.md`).
- Referenční snímky jsou zvlášť pro Mac a Linux, linuxové obnoví workflow `snimky-linux.yml`; řádek, který má vyjít celý, potřebuje rezervu (→ `skills/atlas-komponenta/references/pasti-testu.md`).
- Kresba s věcmi na klepnutí má plátno z HTML (`platno` v `Kresba.svelte`) a houpající se prvek se v Playwrightu klepe s `force` (→ `skills/atlas-komponenta/references/vzor-komponenty.md`, `skills/atlas-komponenta/references/pasti-testu.md`).
- Prvek kreslený nad bodem mapy se zkouší na nejsevernější zastávce na 390 px (→ `skills/atlas-komponenta/references/kontrolni-seznam.md`).
- „al-“ a jméno se nespojují znakem U+2060: Pagefind by stránku podle „Ghazálí“ nenašel (celek 14, O) (→ `skills/atlas-komponenta/references/caste-pasti.md`).
- Prvek s `container-type: inline-size` ve flexu potřebuje vlastní šířku, jinak se smrskne na nulu (celek 15, R; → `skills/atlas-komponenta/references/pasti-stylu.md`).
