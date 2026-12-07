# Designová revize atlasu (5. 12. 2026, větev `design-pruchod`)

Revize celého hotového webu třemi čočkami, o které autor požádal: `awwwards` (čtyři kritéria poroty a závěrečný seznam), `landing-page-design` (část B: typografie, stavy prvků, náležitosti webu) a `motionsites-web-builder` (podívat se na snímky, opravit vše blokující a dvě nejslabší místa každé stránky). Kde skill odporuje pravidlům atlasu (`docs/design.md`, `CLAUDE.md`), platí atlas; seznam toho, co jsme ze skillů vědomě nevzali, je na konci.

**Co jsem prošel:** strojová kontrola 151 stránek (přehledy a první tři kroky všech cest, všech 47 stránek osob, pojmy, období, směry, pokusy, tradice, deník, hodina, týden, 404) na 390 a 1440 px; snímky čtrnácti typů stránek na obou šířkách ve světlém i tmavém režimu (`Claude outputs/pred`, `revize`, `po`, mimo git).

## Hodnocení podle kritérií poroty Awwwards

| Kritérium | Váha | Před | Po | Proč |
| --- | --- | --- | --- | --- |
| Design | 40 % | 8,0 | 8,5 | Silný a vlastní jazyk (papír, inkoust, páska, barva období), tři písma s jasnou rolí, oba režimy rovnocenné. Srážely ho drobnosti: prázdná půlka listu na Domů, šablonovité karty rozcestníku, citáty všechny s páskou, holá obálka cesty. |
| Použitelnost | 20 % | 8,0 | 8,5 | Klávesnice, fokus, omezený pohyb, Klidný režim, 44 px cíle a axe v testech. Chyběl náhled při sdílení odkazu, nadtitulky měly 11 px a prázdný deník končil podtrženým odkazem. Zůstává hierarchie nadpisů (nález 5). |
| Kreativita | 20 % | 8,5 | 8,5 | Mapa a čas, otočení listu, lístky cest s pahýlem, razítka lidí, nálada stránky. Na to se nesahalo. |
| Obsah | 20 % | 9,0 | 9,0 | Vyprávění, citáty s pramenem, otázky, které se studenta týkají. Mimo rozsah designové revize. |
| **Vážený průměr** | | **8,3** | **8,6** | Práh „Site of the Day“ je 8,0. |

## Závěrečný seznam Awwwards a náležitosti webu (landing-page-design B9, B10)

| Položka | Stav |
| --- | --- |
| První dojem do 3 s | ✓ Domů: nadpis na vytrženém listu s pruhem, po úpravě bez prázdné půlky listu |
| Typografie, hierarchie | ✓ Newsreader, Instrument Sans, Kalam; nadtitulky zvětšené na 12 až 13 px |
| Barva, střídmost | ✓ palety období, kontrast hlídá `kontrast.test.ts` |
| Bílé místo, rytmus oddílů | ✓ střídání 680 a 960 px, stůl, pás, rozcestník; drobné výjimky v nálezu 6 |
| Pohyb s účelem | ✓ jen po činu studenta, omezený pohyb, Klidný režim |
| Konzistence (stíny, zaoblení, stavy) | ✓ po sjednocení ležících karet na `.lezi-odkaz` |
| Vlastní 404, favicon, `og:image` | ✓ 404 a favicon byly; `og:image` doplněný |
| Odkaz na přeskočení, sémantika, alt | ✓ `.preskocit`, `main`, `nav`; žádný obrázek bez alt |
| Stavy prvků (najetí, stisk, fokus, prázdný stav, chyba) | ✓ po úpravě prázdného deníku; chyba hodiny má vlastní stránku |
| 390 px bez přetečení | ✓ strojová kontrola nenašla přetečení na žádné stránce |
| Přístupnost nadpisů | ✗ skoky h1 → h3 (nález 5) |

## Nálezy podle dopadu

1. **Opraveno · Citáty na dlouhých stránkách měly každý pásku** (Argumentační klamy, Co je filozofie, tradice, směry, pokusy, úvod období). Pravidlo střídmosti připouští jednu pásku na obrazovku a na stránkách osob se citáty uchycují střídavě. Nový obal `ui/UchytCitaty.astro` dává citátům stejné uchycení (sponka, špendlík, roh, rukou na okraji) i na těchto stránkách.
2. **Opraveno · Bez náhledu při sdílení.** Odkaz poslaný ve zprávě nebo v Teams neměl obrázek. `public/og.png` (1200 × 630, hlavička Domů) a `og:image`, `twitter:card` v `Zakladni.astro`.
3. **Opraveno · Nadtitulky 11 px** (kicker nad nadpisy na 99 stránkách). Token `--fs-nadtitulek` 12 až 13 px místo 11 až 12 px; na telefonu se čtou bez přimhouření.
4. **Opraveno · Prázdný deník končil podtrženým odkazem.** Hlavní tlačítko jako na Domů (stav „prázdno“ je začátek, ne slepá ulička).
5. **Navrženo · Hierarchie nadpisů.** V krocích cest, na medailoncích a na stránkách úvodů stojí nadpis bloku (`h3`) hned pod `h1` bez `h2` (144 výskytů). Čtečka obrazovky skok ohlásí; axe ho jako „best practice“ v testech nehlídá. Bloky mají `h3` napevno ve 32 souborech, proto oprava patří do vlastního kroku (zadání níž).
6. **Ponecháno · Široký pás Lidé a mini mapa na stránce období** s jedním člověkem a jedním místem (Středověk). S celky 12 až 15 se zaplní.
7. **Opraveno v první vlně:** hlavička Domů, rozcestník, obálka a Kam dál přehledu cesty, natočení ležících karet v Klidném režimu (`docs/archiv/plany/design-pruchod.md`).

## Co jsme ze skillů vědomě nevzali

Písma Geist a Manrope a zákaz kurzívy (atlas má vlastní tři písma a kurzívu v citacích děl), Tailwind stupnice a mezery (atlas má tokeny), plovoucí průhledná lišta se sklem (papír, ne sklo), odhalování oddílů a slogan rozsvěcovaný slovo po slově při posouvání (pohyb jen po činu studenta), přechod barvy v nadpisu (inkoust je plný), vlastní kurzor a plynulé posouvání (zbytečná závislost a horší přístupnost), „jedna nabídka a jedna akce“ (atlas není prodejní stránka; Domů má přesto jediný hlavní začátek).

## Zadání kroku pro nález 5

Opus 5.5 · medium, skill `atlas-komponenta`.

```text
Hierarchie nadpisů v Atlasu myšlení (nález 5 v docs/revize/design-pruchod.md). Pracuj přímo v repozitáři na mém Macu ve větvi design-pruchod. Čti jen to, co krok potřebuje (CLAUDE.md › Co číst a jak šetřit), archiv nečti. Bloky (src/components/bloky, src/components/ostrovy) mají nadpis rámu napevno jako h3; v kroku cesty, na medailonku a na stránce úvodu ale stojí přímo pod h1. Navrhni a proveď jedno řešení pro všechny bloky (například vlastnost uroven v RamAktivity, kterou krok cesty a medailonek nastaví na 2, a výchozí 3 jinde), bez změny vzhledu. Doplň kontrolu pořadí nadpisů do testu prohlídky (h1, pak nejvýš o jednu úroveň níž) a pusť dotčené testy, celé npm test jednou na pozadí. Commit česky. Na konci napiš, co se změnilo a kde jsi váhal.
```
