# Větev film-0: zkouška minutového filmu

Stav, kroky a zadání větve `film-0`. Vzniklo 24. 11. 2026 při Uzavření větve `denik-v2` podle `docs/plany/po-auditu.md` › Větve; plán napsal krok Plán 24. 11. 2026. Celá zadání kroků po P6 jsou v `docs/plany/film-0-zadani.md`.

## Proč

Katalog aktivit (`docs/plany/po-auditu.md` › Katalog aktivit, řádek Obraz a pohyb) počítá s minutovým filmem: animovanou scénou s titulky. `film-0` je zkouška na jedné scéně, Augustinových hruškách (Vyznání II). Rozhodne, jestli film dostane každý celek. Autor 12. 11. 2026: atlas má hlavně bavit a cvičit různé druhy paměti; video je jeden z nich.

## Co platí

- **Žádné cizí video.** Vložené video (YouTube) odporuje pravidlu, že atlas nic nenačítá zvenku, a odkazy stárnou. Scéna je vlastní, v kódu, jako animace jeskyně (`src/components/ostrovy/Jeskyne.svelte`, blok `src/components/bloky/Jeskyne.astro`). Hotové video jako soubor zkouší tahle větev taky (oddíl Formát: měření v K2).
- **Bez zvuku.** Poslechni si je odložené na později (rozhodnutí 12. 11. 2026, `docs/rozhodnuti.md`); film nese titulky.
- **Do minuty**, student ho spustí sám, může zastavit a vrátit se; žádné automatické přehrání. Omezený pohyb (`prefers-reduced-motion`), klávesnice a čtečka mají plnohodnotnou podobu (titulky jako text, popis obrazu).
- **Zásada aktivit** (`docs/plany/po-auditu.md` › Zásada): film nesmí nechat studenta jen dívat se. Po něm přijde otázka nebo čin, který zůstane otevřený.
- **Prameny.** Augustin zatím v datech není a podkladový list k němu neexistuje. Titulky stojí jen na ověřeném překladu (skill `atlas-overeni`, krok P6); Augustinovu přímou řeč jen jako citát z pramene. Nová osoba v datech smí vzniknout jen se souhlasem autora (Otázky, bod 1).
- **Nejdřív zelené kontroly.** Po sloučení denik-v2 (24. 11. 2026) spadl na GitHubu jediný test, `tests/e2e/herna.spec.ts:302` (Seřaď na ose a Kdo to řekl?: dotyk přes CDP na telefonu; po `tap()` na první kartu zůstává `aria-pressed="false"`), na Macu prochází. Opraví se v testu jako první úkol kroku K1 (oddíl 7. Oprava testu).
- **Hotový obsah se nemění.** Zkouška žije v dílně; do celku 11 (cesta 10, `docs/plany/stredovek.md`) se film dostane až s ním.

## Kroky

| Krok | Co | Model · úsilí | Stav |
| --- | --- | --- | --- |
| Plán | Plán větve: formát, scénář, ovládání, co po filmu, kde žije, kritérium, kroky | Opus 5.5 · high | hotovo 24. 11. 2026 |
| P6 | Podklady: Vyznání II (hrušky), český překlad s místy, věk a místo, doba sepsání, co smí být v obraze; znění titulků a citátu (`atlas-overeni`, list `docs/podklady/film-0-hrusky.md`) | Opus 5.5 · high s vyhledáváním | **na řadě** (Zadání P6) |
| K1 | Oprava testu `herna.spec.ts:302`; rám filmu `Film.svelte`, logika `src/lib/film.ts` s Vitestem, schéma bloku filmu, zkušební film o dvou záběrech v dílně (`atlas-komponenta`) | Opus 5.5 · high (xhigh při zaseknutí) | čeká |
| K2 | Scéna Augustinových hrušek (osm záběrů, koláž), zastavení s volbou a věta po filmu do deníku, Celý film slovy, oddíl Film v dílně, snímky; měření videa jako souboru (`atlas-komponenta`) | Opus 5.5 · high (xhigh při zaseknutí) | čeká |
| T | Texty: titulky proti podkladům, popisy obrazu, možnosti a zpětné vazby volby, výzva po filmu, popisek v dílně (`atlas-psani`) | Opus 5.5 · high | čeká |
| R | Revize větve očima studenta, učitele, filozofa a uživatele čtečky; Zásada aktivit; podklady pro rozhodnutí autora (`atlas-revize`) | Opus 5.5 · high | čeká |
| O | Opravy po revizi, celé `npm test`, otázky k rozhodnutí o filmech | Opus 5.5 · high | čeká |
| Uzavření | Rozhodnutí autora podle kritéria, zápis do rozhodnutí, plánu středověku, katalogu aktivit a skillu `atlas-komponenta`; archiv plánu; sloučení a GitHub jen se schválením | Opus 5.5 · medium | čeká |

Mezi O a Uzavřením si autor film v dílně sám pustí na telefonu i notebooku (a pokud chce, s VoiceOverem) a odpoví na kritérium (oddíl 6).

## 1. Formát

Porovnal jsem dvě cesty: animovanou scénu v kódu (Svelte + SVG, jako jeskyně) a vyrenderované video jako soubor v `public/`.

| | Scéna v kódu (Svelte + SVG) | Video jako soubor (WebM nebo MP4) |
| --- | --- | --- |
| Velikost | Zdroj jeskyně má 11 kB; film o osmi záběrech odhaduji na 25–40 kB zdroje, po sestavení a kompresi pod 15 kB | Minuta kreslené animace v šířce 1440 px asi 1,5–4 MB (WebM VP9), MP4 víc; pro tmavý režim druhý soubor. Celé `public/` má dnes 6,6 MB |
| Ostrost na 390 a 1440 px | Vektor: ostrý na každé šířce i na displeji Retina | Na 1440 px s Retinou by potřeboval 2880 px šířky, jinak je rozmazaný; zapečené titulky jsou na 390 px nečitelné, takže titulky musí být zvlášť tak jako tak |
| Světlý a tmavý režim | Tóny kresby (`k-svetlo`, `k-stin`, `k-tma`) a barva období se přepnou samy | Dva soubory a přepínání podle režimu, nebo jeden, který v jednom režimu nesedí |
| Omezený pohyb a Klidný režim | Film se stane listováním po záběrech: každý záběr jako klidný obraz s titulkem, stejný obsah | Video jde jen zastavit; náhradní podobu by stejně musela nést scéna v kódu nebo série obrázků |
| Čtečka | Titulek a popis obrazu jsou skutečný text v DOM; Celý film slovy jako seznam záběrů | Titulky ve WebVTT čtečky čtou nespolehlivě, popis obrazu skoro vůbec; text navíc by vznikal vedle videa |
| Testy | Playwright ověří záběry, titulky, klávesy, omezený pohyb i snímky | Test ověří jen, že se soubor načetl |
| Oprava textu | Změna řádku v YAML | Nové vyrenderování a nový soubor; na Macu chybí `ffmpeg` |
| Pracnost dalších filmů | Rám, časová osa a ovládání jednou; další film je nová scéna a YAML, odhadem jeden krok K | Každý film se stejně musí nakreslit a rozpohybovat, navíc render a dva soubory |

**Volba: scéna v kódu, Svelte + SVG.** Canvas jsem vyřadil: nemá DOM pro testy a čtečku, neumí tokeny barev a musel by sám řešit hustotu pixelů. Video vyhrává jen v jednom: dá se nakreslit mimo kód, třeba v Keynote. Proto ho větev nezahodí bez čísla: na konci K2 se hotová scéna nahraje Playwrightem jako WebM (`recordVideo`, bez `ffmpeg`) na 390 a 1440 px a do tohoto plánu se zapíše skutečná velikost a jak vypadá. Soubor jde do `Claude outputs/`, do repozitáře ne.

**Stavba.** Rám `src/components/ostrovy/Film.svelte` (plátno, titulky, ovládání, zastavení s volbou, Celý film slovy, deník) po vzoru `Kresba.svelte`; čistá logika `src/lib/film.ts` (záběr podle času, délky, další a předchozí záběr, co je odemčené po volbě) s Vitestem; scéna `src/components/ostrovy/FilmHrusky.svelte` dává rámu snippet záběru; obsah (titulky, popisy obrazu, délky záběrů, volba) v YAML bloku `src/content/bloky/augustin-hrusky.yaml`, v MDX jeden řádek `<Film id="augustin-hrusky" />`. Délka záběru je obsah (sekundy v YAML), ne token pohybu; přechod mezi záběry bere `--d-listek` a `--k-papir`. Vzhled koláže jako jeskyně po K7b: natržený list, výstřižky z černého papíru, barvu období (3) nese jedna věc, hrušky.

## 2. Scénář

Asi 55 s, osm záběrů. Sedm běží za sebou; osmý se odemkne až po studentově volbě (oddíl 4). Titulek má na 390 px nejvýš dva řádky (asi 90 znaků) a stojí na obrazovce aspoň 6 s. Znění níž je pracovní: obsah a místo v díle platí, slova titulků a citát dá P6 z ověřeného překladu. Augustin o krádeži vypráví sám, takže vypravěč říká „Augustin vzpomíná“, ne „vypráví se“, a přímá řeč je jen citát.

| Záběr | Délka | Obraz | Pohyb | Titulek (pracovní) | Opora (ověří P6) |
| --- | --- | --- | --- | --- | --- |
| 1 | 6 s | Noční ulice malého města, nízké domy, měsíc; pět výstřižků kluků | kluci přejdou zleva doprava | Thagaste v severní Africe. Šestnáctiletý Augustin se s partou toulá nocí. | Vyznání II, 3, 6 (šestnáct let, Thagaste); II, 4, 9 (noc, hry na ulici) |
| 2 | 7 s | Za vinicí hrušeň obtěžkaná plody | listí se zachvěje | U vinice roste hrušeň. Hrušky nejsou ani pěkné, ani sladké. | II, 4, 9 |
| 3 | 6 s | Mísa hrušek na stole v domě | žádný, jen příchod listu | Doma mají hrušek dost, a lepších. | II, 4, 9 („měl jsem dost a lepších“) |
| 4 | 8 s | Kluci u stromu, třesou větvemi | hrušky padají, strom se kymácí | Přesto jdou strom otřást. | II, 4, 9 |
| 5 | 7 s | Plné náruče, jeden kluk kousne a plivne | kousnutí, hruška odletí | Odnesou celé náruče. Ochutnají sotva pár. | II, 4, 9 |
| 6 | 7 s | Ohrada, prasata | hrušky letí přes plot | Zbytek hodí prasatům. | II, 4, 9 |
| 7 | 6 s | Prázdný strom, parta odchází, jeden výstřižek se ohlédne | ohlédnutí | Proč to udělali? | (otázka vypravěče) |
| | | *zastavení: volba studenta (oddíl 4)* | | | |
| 8 | 8 s | Starší muž píše u lampy; za oknem tatáž hrušeň | plamen lampy | Citát: Augustinova odpověď (sám by to neudělal, nebo že ho lákalo právě to zakázané); pod ním: Augustin to napsal skoro o třicet let později. | II, 8, 16 – II, 9, 17 nebo II, 4, 9; doba sepsání Vyznání (asi 397–400) |

Pohyb v záběru je krátký a jeden (pravidlo střídmosti platí i pro film). Žádný záběr neukazuje Augustinův vymyšlený výraz ani myšlenku; výstřižky nemají tváře. Jména ostatních kluků nepadnou (`docs/styl.md`, pravidlo 6).

## 3. Ovládání

- **Bez automatického přehrání.** Po načtení stojí záběr 1 jako klidný obraz s titulkem a hlavním tlačítkem „Pustit film“ s délkou („asi minuta“).
- **Tlačítka pod plátnem** v řádku `blok__akce`: hlavní Pustit / Zastavit / Pokračovat (jedno tlačítko, mění popisek), vedlejší Předchozí záběr a Další záběr, tiché Od začátku a Začít znovu (smaže volbu a větu v deníku, jako ostatní bloky). Ukazatel „Záběr 3 z 8“ textem, pod ním řada teček jako průběh (ne jako cíle klepnutí; cíle aspoň 44 px jsou tlačítka).
- **Klávesnice:** všechno jde tabulátorem a Enterem nebo mezerníkem na tlačítkách; když je fokus uvnitř filmu, šipka vlevo a vpravo přejde o záběr a K pustí nebo zastaví. Žádná klávesa nefunguje mimo film.
- **Samo se zastaví**, když student odroluje film z obrazovky (IntersectionObserver) nebo přepne kartu (`visibilitychange`), a na zastavení volby.
- **Omezený pohyb:** film nic nepřehrává sám. Tlačítko se jmenuje „Projít film“ a student listuje Další záběr; každý záběr ukazuje konec svého pohybu (hrušky už leží), stejně jako zastavená kresba. Klidný režim film neruší, protože ho spustil student; jen vypne smyčky uvnitř záběrů.
- **Čtečka:** plátno má `role="img"` a `aria-label` s popisem obrazu aktuálního záběru; titulek je skutečný text pod plátnem. `aria-live` hlásí titulek jen po činu studenta (Další, Předchozí), při přehrávání ne, aby čtečka nepřerušovala sama sebe. Pod filmem je rozbalovací „Celý film slovy“: seznam všech záběrů s popisem obrazu a titulkem, čitelný i pro učitele a tisk. Záběr 8 je v něm až po volbě.
- **Stav po obnovení stránky:** film začne od záběru 1, volba a věta z deníku zůstanou a záběr 8 je odemčený.

## 4. Co student udělá po filmu

Podle Zásady aktivit (odnese si, přemýšlí sám, zůstane otevřené, chtěl by):

1. **Hádej a zjisti, uvnitř filmu.** Po záběru 7 se film zastaví na otázce „Proč to udělali?“ a nabídne čtyři možnosti, třeba hlad, nuda, parta, a že to bylo zakázané (znění dá T podle podkladů). Volba se uloží do deníku bez povinného důvodu. Teprve potom se odemkne záběr 8 s Augustinovou vlastní odpovědí. Zpětná vazba ke každé možnosti řekne, co ta odpověď umí vysvětlit a co ne; žádná není špatně a Augustinova není „správná“, je jen jeho.
2. **Otevřené, do deníku: věta za někoho jiného.** Pod filmem: „Kdyby v té partě stál ještě jeden kluk a nechtěl jít, co by řekl, aby ho neměli za zbabělce?“ Pole na jednu větu, uloží se do deníku s nadpisem filmu. Student píše za vymyšlenou postavu, ne o sobě: otázka na vlastní selhání v partě by byla zpověď a ta pole na psaní nemá (`docs/pouceni.md` › Bloky). Kdo chce, přenese si ji na sebe sám.

Tím film plní čtveřici „hádej a zjisti“ (volba) a „vytvoř“ (věta s formou). Odpověď nikdo nehodnotí.

## 5. Kde zkouška žije a jak se dostane do celku 11

- **Dílna:** nový oddíl „Film“ v `src/pages/dilna/bloky/index.mdx` hned za Kresbami s pohybem, s jedním řádkem popisu. Perex dílny se opraví (dnes mluví o sedmi kresbách, je jich třináct, a o filmu nic). Do cest, portrétů ani katalogu hodin film nepřijde.
- **Zápis v deníku** se ukazuje jako zápis z dílny, stejně jako ukázky ostatních bloků.
- **Do celku 11:** krok P6 celku 11 převezme `docs/podklady/film-0-hrusky.md`, a až bude Augustin v datech, přepíše citát filmu na `citat` v `zdroje.yaml` s osobou `augustin`. P8 celku 11 dá řádek `<Film id="augustin-hrusky" />` do prvního kroku cesty 10 („Proč dělám, co nechci?“) místo Příběhu; volba z filmu je tam první čin do 120 slov (pravidla pestrosti, bod 7). Uzavření `film-0` to zapíše do řádku celku 11 v `docs/plany/stredovek.md`.

## 6. Kritérium

Po O si autor film pustí na telefonu i notebooku. Rozhodne podle pěti otázek; každá má odpověď ano, nebo ne:

1. **Chtěl bys ho pustit znovu, nebo ukázat kamarádovi?** (Zásada, bod 4; nejdůležitější.)
2. **Nese film něco, co by text nesl hůř?** Noc, třesení stromem, hrušky letící prasatům: zapamatuješ si scénu líp než odstavec?
3. **Je volba po záběru 7 skutečná otázka?** Chtěl jsi vědět, co odpověděl Augustin, než se záběr 8 odemkl?
4. **Funguje bez pohybu?** S omezeným pohybem a v Celém filmu slovy dostaneš totéž.
5. **Je další film levný?** Revize R zapíše, kolik kódu je rám (znovu použitelný) a kolik scéna (jedinečná), a odhad, jestli další film vznikne v jednom kroku K.

**Jak rozhodnout:** pět ano: film dostane každý celek. Otázky 1 až 3 ano, ale 4 nebo 5 ne: film jen tam, kde má celek scénu s pohybem a časem (Augustin, Boëthius ve vězení, Hus v Kostnici), ostatní celky dostanou Příběh v obrazech. Ne u otázky 1 nebo 2: film zůstane v dílně jako ukázka a minutový film z katalogu aktivit vypadne.

## 7. Oprava testu

První úkol K1, dřív než cokoli dalšího. Test `tests/e2e/herna.spec.ts:302` nejdřív táhne kartu prstem přes CDP a pak na téže stránce klepne `tap()` po 500 ms; Chromium na Linuxu po dotykovém tažení klepnutí dlouho nepovažuje za `click` a jak dlouho, záleží na stroji (`docs/pouceni.md` › Technika, denik-v2 K1: „Klepnutí po tažení zkoušej na nové stránce, ne s čekáním“). Oprava: druhou polovinu (klepnutí na dvě karty je prohodí) přesunout na novou stránku nebo do vlastního testu se stejným kontextem telefonu, `waitForTimeout(500)` smazat. Vzor je oprava `tests/e2e/herna-k2.spec.ts` z K1 větve denik-v2. Pak `PW_BEZ_BUILDU=1 npx playwright test tests/e2e/herna.spec.ts` na Macu i s `CI=1`; skutečné ověření na GitHubu přijde až s pushem po Uzavření.

## Nad čím jsem váhal

- **Video jako soubor.** Mohl by ho kreslit autor sám mimo kód, a to je jediná jeho výhoda. Vyřadil jsem ho kvůli tmavému režimu, ostrosti, čtečce a omezenému pohybu, ale změřím ho na hotové scéně, aby rozhodnutí stálo na čísle.
- **Volba uvnitř filmu, nebo blok Volba pod ním.** Volba pod filmem by použila hotový blok, ale Augustinova odpověď by pak stála v textu, ne ve filmu, a `coUdelal` ve Volbě chce osobu z dat. Zvolil jsem zastavení v rámu filmu: film je pak sám aktivita a další filmy ho můžou mít taky (nepovinné pole v YAML).
- **Otevřená otázka.** Nejsilnější by byla „Udělal jsi někdy v partě něco, co bys sám neudělal?“, ale ta je zpověď. Věta za kluka, který nechtěl jít, nese stejnou myšlenku a nikoho nenutí přiznávat.
- **Titulky pod plátnem, nebo přes obraz.** Pod plátnem: na 390 px by titulek přes obraz zakryl půl záběru a v tmavém režimu by potřeboval vlastní podklad.
- **Augustin v datech.** Citát v `zdroje.yaml` chce osobu z `lide.yaml`, a nová osoba by se hned objevila v mapě, na ose, v herně a v kvízu Co ti zůstalo?, tedy v hotovém obsahu. Proto doporučuji pramen bez osoby (Otázky, bod 1).
- **Oprava testu bez GitHubu.** Na GitHub nic nejde dřív než po Uzavření, takže oprava se na Linuxu ověří jen lokálně s `CI=1`; kdyby i tak padala, R zkusí cloudové prostředí s klonem veřejného repozitáře (`docs/pouceni.md` › Technika).

## Otázky pro autora

Prázdná odpověď znamená souhlas s doporučením.

1. **Augustin jako nová osoba v datech?** Doporučuji zatím ne. Titulky odkážou na vydání překladu v `zdroje.yaml` › prameny (pramen osobu nepotřebuje) a citát bude mít dílo, místo a překlad přímo v YAML filmu. Augustin přijde do `lide.yaml` v celku 11, jak plán středověku počítá.
   Odpověď:
2. **Stažení obrázku?** Doporučuji nic nestahovat: všechny záběry jsou kreslené v kódu jako koláž.
   Odpověď:
3. **Sloučení a GitHub?** Doporučuji po Uzavření a tvém „schvaluji“ sloučit `film-0` do hlavní větve a poslat na GitHub (film je jen v dílně, hotový obsah se nemění). Prázdná odpověď znamená ano, ale vždy až po tvém schválení v Uzavření.
   Odpověď:

## Zadání P6 (další krok)

Opus 5.5 · high s vyhledáváním, nový chat. Zadání dalších kroků (K1, K2, T, R, O, Uzavření) jsou v `docs/plany/film-0-zadani.md`.

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0 (git switch film-0). Krok P6 větve film-0: podklady k minutovému filmu Augustinovy hrušky. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíl Prameny a formulace) a v docs/plany/film-0.md oddíly Co platí, 2. Scénář, 4. Co student udělá po filmu a Otázky pro autora. Načti skill atlas-overeni (a atlas-psani pro znění titulků). Vzor podkladového listu: jeden list z docs/podklady/ (stačí docs/podklady/celek-10.md, jen jeho stavba). Archiv nečti.

Napiš podkladový list docs/podklady/film-0-hrusky.md. Ověř a zapiš se zdrojem:
1. Český překlad Vyznání: které vydání (překladatel, nakladatel, rok), jestli je dohledatelný text knihy II, a místa II, 3, 6; II, 4, 9; II, 8, 16; II, 9, 17 v něm; latinský originál těch míst. Když dostupný český překlad nejde ověřit, napiš vlastní překlad z latiny podle anglického překladu (druh: vlastni, jako u citátů v src/data/zdroje.yaml) a zapiš to.
2. Fakta scény: věk (šestnáct let), Thagaste, rok (asi 370), noc a hry na ulici, vinice a hrušeň, hrušky ani pěkné ani sladké, doma lepší, ochutnali málo, zbytek prasatům, parta (sám by to neudělal). U každého místo v díle.
3. Kdy Augustin Vyznání psal (asi 397–400) a kolik let uplynulo od krádeže; jak to říct jedním titulkem.
4. Co smí být v obraze, aby nebylo anachronické: římské provincie severní Afriky ve 4. století (dům, vinice, ohrada pro prasata, lampa pro záběr 8), bez tváří a bez vymyšlených výrazů.
5. Znění osmi titulků podle tabulky Scénář (nejvýš dva řádky na 390 px, asi 90 znaků) a jeden citát pro záběr 8: Augustinova odpověď na „Proč to udělali?“ (II, 9, 17 sám bych to neudělal, nebo II, 4, 9 lákalo to zakázané); zdůvodni výběr podle atlas-psani › Citáty. Vypravěč neříká „vypráví se“, Augustin vypráví sám („Augustin vzpomíná“).
6. Čtyři možnosti volby „Proč to udělali?“ a co každá z nich vysvětluje a nevysvětluje podle Augustinova vlastního rozboru v knize II (jako podklad pro zpětné vazby v T).
7. Jestli scéna nese něco citlivého pro studenta (krádež v partě, stud) a jak to drží otázka po filmu (věta za kluka, který nechtěl jít).

Augustina nepřidávej do src/data/lide.yaml a citát nepiš do zdroje.yaml › citaty (Otázky pro autora, bod 1). Vydání překladu smíš přidat do zdroje.yaml › prameny (pramen bez osoby), pokud bod 1 autor nezamítl; pusť pak npx vitest run a kontrolu dat. Nic nestahuj.

Na konci: v docs/plany/film-0.md tabulka kroků (P6 hotovo, K1 na řadě), oddíl Po P6 (co se ve scénáři změnilo, nad čím jsi váhal, otázky jen na to, co smí rozhodnout jen autor; prázdná odpověď = souhlas) a celé zadání K1 z docs/plany/film-0-zadani.md upravené podle podkladů. Řádek film-0 v docs/plan-vetve.md. Commit ve větvi film-0, na GitHub nic. Nahraj docs/plany/film-0.md do Projektu Claude. Ve zprávě autorovi: co podklady našly, nad čím jsi váhal, otázky a celý prompt kroku K1 s modelem a úsilím. Zastav se.
```

## Co zůstává na později

- Zvuk (Poslechni si): odložený, autor ho možná namluví sám (rozhodnutí 12. 11. 2026).
- Film v celku 11 (cesta 10) a rozhodnutí o filmech v dalších celcích: po Uzavření podle kritéria.
- VoiceOver s autorem: jako u herna-v1 a denik-v2, při první příležitosti s autorem u Macu.
