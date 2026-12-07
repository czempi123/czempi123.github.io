# Redesign v3 (větev `redesign-v3`)

Zadání autora 5. 12. 2026: po designovém průchodu (`docs/plany/design-pruchod.md`, větev `design-pruchod`, na které tahle větev stojí) chce výrazný redesign postavený na skillech `awwwards`, `motionsites-web-builder` a `landing-page-design`, klidně jako samostatnou větev. Smí se měnit vizuální jazyk, typografie, rozvržení i pohyb; pevné zůstávají přístupnost, omezený pohyb, obsah a fungující bloky.

## Směr (awwwards › Art direction)

- **Emoce:** úžas a odvaha ptát se. Archetyp „teplé redakční vydání“: papír a barvy období zůstávají, nově nese stránku typografie.
- **Typografie:** titulní sazba přes celou šířku (`--fs-display` až 176 px, prostrkání −0,045 em), jména a titulky bez vytrženého listu, h1 a h2 větší. Optická velikost Newsreaderu dělá z velkých stupňů titulkový řez.
- **Rytmus:** střídání místností: světlý papír, tmavá místnost období přes celou šířku, rejstřík, tiráž. Oddíly číslované (01, 02, 03).
- **Motiv velkých čísel:** čísla atlasu na Domů, rejstřík otázek, obří obrysové číslo období a cesty.
- **Pohyb:** příchod titulu po řádcích, slova velké věty se vybarvují při posouvání, oddíly Domů se zvednou. Vše jen transform a barva, při omezeném pohybu a v Klidném režimu nic.
- **Lišta:** plovoucí průsvitný pruh s rozostřením, aktivní oddíl v plném inkoustu.

## Kroky

| Krok | Co | Stav |
| --- | --- | --- |
| R1 | Domů, lišta, titulky, Otázky, tiráž, obří čísla období a cesty | hotovo 5. 12. 2026 |
| R2 | Ploché ovládání a čistý papír bez teček | vráceno 5. 12. 2026 (autor: líbí se méně) |
| R3 | Po připomínkách autora: papír zpět (vytržené listy, tečky, vystouplé ovládání), Domů zase volný stůl bez číslovaných oddílů a čísel atlasu, čtyři karty vstupů hned pod úvodem; testy a referenční snímky | hotovo 5. 12. 2026 |
| R4 | Další stránky podle autora (Otázky, profil, krok, Mapa a čas, deník) | čeká na autora |

## Připomínky autora 5. 12. 2026

Redesign má papírový styl zesilovat, ne nahrazovat. Vadí příliš strukturované oddíly (číslování, tabulkový rejstřík, místnosti) a čísla atlasu na Domů („to není pointa“). Atlas není prodejní stránka, ale interaktivní atlas; navigace má být dobrá hned z Domů.

## Co ze skillů nevzít

Písma Geist a Manrope (atlas má vlastní lokální písma), zákaz kurzívy (citace děl), Tailwind stupnice, pozadí s přechodem, vlastní kurzor, plynulé posouvání knihovnou, WebGL.

## Zadání systematického redesignu (R6)

Autor 5. 12. 2026: dosavadní postup nebyl dost systematický; chce redesign veden po prvcích, ne po stránkách. Opus 5.5 · xhigh, skilly `awwwards`, `landing-page-design`, `motionsites-web-builder`, `atlas-komponenta`, `atlas-psani` (jen u popisků).

```text
Systematický redesign vzhledu Atlasu myšlení. Pracuj přímo v repozitáři na mém Macu (/Users/vojtechczempka/Atlas) v nové větvi redesign-v4 z větve design-pruchod. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit), archiv nečti. Nic neposílej na GitHub. Načti skilly awwwards, landing-page-design, motionsites-web-builder a atlas-komponenta a drž se jich v tomto pořadí důležitosti: pravidla atlasu o přístupnosti a omezeném pohybu, pak awwwards (koncept, typografie, rytmus, detaily), pak landing-page-design jen jeho vizuální část B (sazba, stavy prvků B9, náležitosti B10; prodejní část A, čísla, důkazy a „jedna nabídka“ sem nepatří), pak motionsites (podívat se na snímky a opravit nejslabší místa).

Co je pevné: koncept stránek a jejich logické postavení, obsah a texty, fungující bloky a jejich chování, přístupnost (WCAG AA, klávesnice, fokus, 44 px), omezený pohyb a Klidný režim. Atlas není prodejní stránka, ale interaktivní atlas pro středoškoláky: měřítkem je, jak dobře se v něm bloudí, čte a hraje.
Co se smí a má měnit: vizuál všech prvků (tlačítka, odkazy, karty, lístky, pole, štítky, nadpisy, lišty, pozadí, stíny, pohyb). Papírový styl (papír, inkoust, páska, barvy období, vytržené listy, razítka, lístky cest, logo) zesiluj, nenahrazuj. Nedělej příliš strukturované oddíly (číslování 01/02, tabulkové rejstříky, místnosti přes celou šířku) ani čísla atlasu na Domů. Navigace musí být dobrá hned z Domů.

Inspirace z větve redesign-v3 (git log redesign-v3, plán docs/plany/redesign-v3.md): plovoucí lišta, větší titulní sazba, karty vstupů hned pod úvodem, velké jméno v patě, obří obrysová čísla období a cesty, tiskový styl tlačítek. Ber je jako návrhy, ne jako hotové rozhodnutí; tiskový styl tlačítek autor zatím neschválil.

Postup (každý krok commit česky, po každém kroku krátká zpráva se snímky):
1. Soupis. Projdi src/styles/tokens.css, global.css, src/components (ui, rozvrzeni, cesta, osobnost, bloky, ostrovy, mapa, denik, stranka) a dílnu /dilna/bloky/. Sepiš do docs/revize/redesign-v4-soupis.md tabulku všech vizuálních prvků: prvek, kde žije (soubor, třída), kde se používá, stavy (klid, najetí, stisk, fokus, zvoleno, zakázáno, prázdno, chyba), co je slabé podle tří skillů. Seskup je: tlačítka (hlavní, vedlejší, tiché, odkaz, ikonové, přepínače), odkazy v textu a navigaci, karty a lístky (ležící karta, lístek cesty, karta vstupu, pohlednice, kartička pokusu, Kam dál), pole a volby (pole, Volba, Roztřiď, Slož argument…), štítky a nadtitulky, nadpisy a titulky, lišty (hlavička, spodní lišta, lišta kroku, lišta hodiny), pozadí a papír, stíny, pohyb.
2. Design systém. Podle soupisu navrhni jeden ucelený vizuální jazyk a zapiš ho do tokens.css a docs/design.md (oddíl Tokeny, Papír, Stavy prvků, Pohyb): stupnice písma a prostrkání, tlačítka všech variant se všemi stavy, karty a lístky, štítky, pozadí. Než ho rozprostřeš, postav ve /dilna/bloky/ (nebo nové stránce dílny) vzorník všech prvků ve všech stavech a pošli mi snímky vzorníku na 390 a 1440 px ve dne i v noci. Pokud se nevyjádřím, pokračuj podle svého doporučení a napiš, co jsi zvolil.
3. Komponenty po skupinách v pořadí soupisu: tlačítka, odkazy, karty a lístky, pole a volby, štítky, nadpisy, lišty, pozadí. Každá skupina: změna, kontrola ve vzorníku, dotčené testy (npx vitest run, po npm run build PW_BEZ_BUILDU=1 npx playwright test <soubor>), commit.
4. Stránky v pořadí Domů, přehled a krok cesty, profil osoby, medailonek, období, otázka a Otázky, Lidé a směry, Mapa a čas, deník, úvody a tradice, 404. Na každé: snímky před a po (node scripts/snimky-listy.mjs) na 390 a 1440 px ve dne i v noci, podle motionsites oprav vše blokující a dvě nejslabší místa, na Domů a profilu jeden silný moment podle awwwards.
5. Kontrola: strojová kontrola přetečení, nadpisů a malých cílů na všech stránkách, celé npm test jednou na pozadí, referenční snímky obnov (PW_BEZ_BUILDU=1 npx playwright test tests/e2e/snimky.spec.ts --update-snapshots) a prohlédni je. Zápis do docs/plany/redesign-v4.md (stav, rozhodnutí, co zůstalo) a zásadní volby do docs/rozhodnuti.md.

Na konci mi česky a krátce napiš, co se změnilo, se snímky před a po ve dne i v noci, nad čím jsi váhal a hotový prompt dalšího kroku s modelem a úsilím.
```
