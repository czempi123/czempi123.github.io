# Větev film-0: zkouška minutového filmu

Stav, kroky a zadání větve `film-0`. Vzniklo 24. 11. 2026 při Uzavření větve `denik-v2` podle `docs/plany/po-auditu.md` › Větve; plán napsal krok Plán 24. 11. 2026. Celá zadání kroků (i hotových P6 a K1) jsou v `docs/plany/film-0-zadani.md`.

## Proč

Katalog aktivit (`docs/plany/po-auditu.md` › Katalog aktivit, řádek Obraz a pohyb) počítá s minutovým filmem: animovanou scénou s titulky. `film-0` je zkouška na jedné scéně, Augustinových hruškách (Vyznání II). Rozhodne, jestli film dostane každý celek. Autor 12. 11. 2026: atlas má hlavně bavit a cvičit různé druhy paměti; video je jeden z nich.

## Co platí

- **Žádné cizí video.** Vložené video (YouTube) odporuje pravidlu, že atlas nic nenačítá zvenku, a odkazy stárnou. Scéna je vlastní, v kódu, jako animace jeskyně (`src/components/ostrovy/Jeskyne.svelte`, blok `src/components/bloky/Jeskyne.astro`). Hotové video jako soubor zkouší tahle větev taky (oddíl Formát: měření v K2).
- **Bez zvuku.** Poslechni si je odložené na později (rozhodnutí 12. 11. 2026, `docs/rozhodnuti.md`); film nese titulky.
- **Do minuty**, student ho spustí sám, může zastavit a vrátit se; žádné automatické přehrání. Omezený pohyb (`prefers-reduced-motion`), klávesnice a čtečka mají plnohodnotnou podobu (titulky jako text, popis obrazu).
- **Zásada aktivit** (`docs/plany/po-auditu.md` › Zásada): film nesmí nechat studenta jen dívat se. Po něm přijde otázka nebo čin, který zůstane otevřený.
- **Prameny.** Augustin zatím v datech není. Titulky a citát stojí na podkladovém listu `docs/podklady/film-0-hrusky.md` (P6, vlastní převody z latiny; český překlad knihy II ověřit nešlo); Augustinovu přímou řeč jen jako citát z pramene. Nová osoba v datech smí vzniknout jen se souhlasem autora (Otázky, bod 1).
- **Nejdřív zelené kontroly.** Po sloučení denik-v2 (24. 11. 2026) spadl na GitHubu jediný test, `tests/e2e/herna.spec.ts:302` (Seřaď na ose a Kdo to řekl?: dotyk přes CDP na telefonu; po `tap()` na první kartu zůstává `aria-pressed="false"`), na Macu prochází. Opraví se v testu jako první úkol kroku K1 (oddíl 7. Oprava testu).
- **Hotový obsah se nemění.** Zkouška žije v dílně; do celku 11 (cesta 10, `docs/plany/stredovek.md`) se film dostane až s ním.

## Kroky

| Krok | Co | Model · úsilí | Stav |
| --- | --- | --- | --- |
| Plán | Plán větve: formát, scénář, ovládání, co po filmu, kde žije, kritérium, kroky | Opus 5.5 · high | hotovo 24. 11. 2026 |
| P6 | Podklady: Vyznání II (hrušky), český překlad s místy, věk a místo, doba sepsání, co smí být v obraze; znění titulků a citátu (`atlas-overeni`, list `docs/podklady/film-0-hrusky.md`) | Opus 5.5 · high s vyhledáváním | hotovo 24. 11. 2026 (oddíl Po P6) |
| K1 | Oprava testu `herna.spec.ts:302`; rám filmu `Film.svelte`, logika `src/lib/film.ts` s Vitestem, schéma bloku filmu, zkušební film o dvou záběrech v dílně (`atlas-komponenta`) | Opus 5.5 · high (xhigh při zaseknutí) | hotovo 25. 11. 2026 (oddíl Po K1) |
| K2 | Scéna Augustinových hrušek (osm záběrů, koláž), zastavení s volbou a věta po filmu do deníku, Celý film slovy, oddíl Film v dílně, snímky; měření videa jako souboru (`atlas-komponenta`) | Opus 5.5 · high (xhigh při zaseknutí) | **na řadě** (Zadání K2) |
| Video | Mimo zadání: video téže scény nástrojem Lemo-Opuscar v `Claude outputs/film-0-video/`, měření proti scéně v kódu | Opus 5.5 · high | hotovo 26. 11. 2026 (oddíl Po videu) |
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

**Video změřené (26. 11. 2026), místo odhadu v tabulce.** Odhad 1,5–4 MB za minutu nesedí ani zdaleka. Mimo zadání větve vzniklo skutečné video téže scény: dřevoryt (černý blok, řezy světla, modré jen hrušky), osm záběrů podle Scénáře a titulků z podkladů P6, se zvukem (vlastní hudba a ruchy ze syntézy, bez hlasu). Vyrobil ho nástroj Lemo-Opuscar (knihovna stylů filmu v kódu, render v Chromiu a `ffmpeg`, vše na Macu) v `Claude outputs/film-0-video/`; v repozitáři nic není. Dvě části, mezi které atlas vloží volbu.

| | Video (změřeno) | Scéna v kódu (změřeno na zkušebním filmu z K1) |
| --- | --- | --- |
| Velikost | Část 1: 55,5 s, 73 MB; část 2: 16,5 s, 38 MB; dohromady 111 MB (H.264, 1920 × 1080, CRF 32, 10,5 a 18,6 Mbit/s). Zmenšené na 1280 × 720 má část 1 pořád 26 MB. Celé `public/` má 6,6 MB | Vlastní ostrov `FilmZkouska` (rám a scéna dvou záběrů): 17 kB, 6,5 kB gzip; sdílené části (Svelte, deník, bloky) web načítá i bez filmu |
| Proč tolik | Jemné řezy dřevorytu a pohyb kamery mění každý snímek; nižší kvalita ve výřezu 1:1 nebyla vidět, ale menší soubor bez rozmazání nevyšel | — |
| 390 px | Titulky jsou vypálené v obraze 54 px na 1920: na telefonu vyjdou asi na 11 px, přečíst se dají jen zblízka; postavy jsou malé, kousnutí v záběru 5 skoro nevidět | Titulek je text pod plátnem v plné velikosti |
| 1440 px | Ostré na běžném displeji; na Retině (potřeba 2880 px) lehce měkké | Vektor, ostrý všude |
| Tmavý režim | Jeden vzhled (černý tisk na papíře), s režimem se nemění | Přepne se sám |
| Oprava textu | Nový render obou částí a mux: asi 5 minut na Macu, nový soubor | Řádek v YAML |
| Co šlo | Atmosféra, kterou SVG koláž neunese: noc vyřezaná nožem, zvuk, hudba utne na holém stromě a v tichu spadne poslední hruška | — |

**Závěr měření:** volba „scéna v kódu“ platí. Video je 17 000× větší než ostrov, neumí tmavý režim, omezený pohyb ani čtečku a nese zvuk, který atlas zatím nemá (Co platí). Rozhodnutí 26. 11. 2026 v `docs/rozhodnuti.md`. Měření Playwrightem (`recordVideo`) v K2 už není potřeba: dělal by čísla pro soubor, o kterém je rozhodnuto; K2 zapíše jen velikost sestaveného ostrovu `FilmHrusky`.

**Stavba.** Rám `src/components/ostrovy/Film.svelte` (plátno, titulky, ovládání, zastavení s volbou, Celý film slovy, deník) po vzoru `Kresba.svelte`; čistá logika `src/lib/film.ts` (záběr podle času, délky, další a předchozí záběr, co je odemčené po volbě) s Vitestem; scéna `src/components/ostrovy/FilmHrusky.svelte` dává rámu snippet záběru; obsah (titulky, popisy obrazu, délky záběrů, volba) v YAML bloku `src/content/bloky/augustin-hrusky.yaml`, v MDX jeden řádek `<Film id="augustin-hrusky" />`. Délka záběru je obsah (sekundy v YAML), ne token pohybu; přechod mezi záběry bere `--d-listek` a `--k-papir`. Vzhled koláže jako jeskyně po K7b: natržený list, výstřižky z černého papíru, barvu období (3) nese jedna věc, hrušky.

## 2. Scénář

Asi 55 s, osm záběrů. Sedm běží za sebou; osmý se odemkne až po studentově volbě (oddíl 4). Titulek má na 390 px nejvýš dva řádky (asi 90 znaků) a stojí na obrazovce aspoň 6 s. Titulky a citát jsou podle podkladů P6 (`docs/podklady/film-0-hrusky.md`, oddíly d a e); konečné znění dá T. Augustin o krádeži vypráví sám, takže vypravěč jednou řekne „Augustin vzpomíná“, ne „vypráví se“, mluví v přítomném čase a přímá řeč je jen citát.

| Záběr | Délka | Obraz | Pohyb | Titulek (pracovní) | Opora (ověří P6) |
| --- | --- | --- | --- | --- | --- |
| 1 | 6 s | Noční ulice malého města (Thagaste; v popisu obrazu), nízké domy bez oken do ulice, měsíc; skupinka výstřižků kluků v tunikách | kluci přejdou zleva doprava | Augustin vzpomíná: severní Afrika, kolem roku 370. Je mu skoro šestnáct. | Vyznání II, 3, 5 (Thagaste); II, 3, 6 a II, 6, 12 (šestnáctý rok života) |
| 2 | 7 s | Za vinicí hrušeň plná malých, obyčejných plodů | listí se zachvěje | S partou zůstává venku do hluboké noci, jako obvykle. U vinice roste hrušeň. | II, 4, 9 |
| 3 | 6 s | Hliněná mísa hrušek na stole v domě | žádný, jen příchod listu | Hrušky nelákají vzhledem ani chutí. Lepších má Augustin doma dost. | II, 4, 9; II, 6, 12 |
| 4 | 8 s | Kluci u stromu, třesou větvemi | hrušky padají, strom se kymácí | Přesto jdou hrušeň otřást. | II, 4, 9 |
| 5 | 7 s | Plné náruče, jeden kluk kousne a hrušku zahodí | kousnutí, hruška odletí | Odnesou celé náruče. Pár jich snědí. | II, 4, 9; II, 6, 12 |
| 6 | 7 s | Ohrada z kamene nebo proutí, prasata | hrušky letí přes plot | Zbytek hodí prasatům. | II, 4, 9; II, 6, 12 |
| 7 | 6 s | Prázdný strom, parta odchází | spadne poslední hruška | Proč to udělali? | (otázka vypravěče) |
| | | *zastavení: volba studenta (oddíl 4)* | | | |
| 8 | 8 s | Dospělý muž u olejové lampy diktuje písaři s voskovou tabulkou; na stěně stín hrušně | plamen lampy | Citát: „Když se řekne ‚Pojďme, udělejme to!‘, stydíme se nebýt nestoudní.“ (Augustin, Vyznání II, 9, 17); pod ním: Augustin to napsal asi o třicet let později, už jako biskup. | II, 9, 17; Vyznání asi 396–400 (SEP) |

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

1. **Hádej a zjisti, uvnitř filmu.** Po záběru 7 se film zastaví na otázce „Proč to udělali?“ a nabídne čtyři možnosti: hlad, zábava, parta, a že se to nesmí (pracovní znění a co každá vysvětluje: `docs/podklady/film-0-hrusky.md` › f; konečné znění dá T). Volba se uloží do deníku bez povinného důvodu. Teprve potom se odemkne záběr 8 s Augustinovou vlastní odpovědí. Zpětná vazba ke každé možnosti řekne, co ta odpověď umí vysvětlit a co ne; žádná není špatně a Augustinova není „správná“, je jen jeho.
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

## Po P6

Podklady jsou v `docs/podklady/film-0-hrusky.md` (24. 11. 2026). Tabulka Scénář už má jejich znění; konečná slova titulků, popisy obrazu a zpětné vazby dá T.

**Co podklady našly a co se ve scénáři změnilo:**

- **Český překlad ověřit nešlo.** Existují tři (M. Levý, Kalich, od 1990 pět vydání; M. Kyralová, P. Mareš a O. Koupil, 2015; J. Šubrt, latinsko-český, OIKOYMENH 2019), ale text knihy II není volně dostupný. Všechny převody jsou proto vlastní, z latiny podle anglického překladu J. G. Pilkingtona (1887), jako ostatní citáty atlasu. Do `zdroje.yaml` › prameny přibyly `augustin-vyznani-ii` (latinský text a překlad s místy) a `sep-augustine` (život a datace); `npx vitest run` s kontrolou dat: 1666 zelených.
- **Věk:** Augustin píše o „šestnáctém roce“ života, tedy mezi patnáctými a šestnáctými narozeninami. Titulek říká „Je mu skoro šestnáct“, ne „šestnáctiletý“. Plán středověku (celek 11) má ještě „šestnáctiletý“; opraví ho P6 celku 11 podle těchto podkladů.
- **Titulek 1:** „Augustin vzpomíná: severní Afrika, kolem roku 370.“ Jméno Thagaste příběh nenese, přešlo do popisu obrazu. Noc a hry venku „jako obvykle“ přešly do titulku 2.
- **Hrušky** „nelákají vzhledem ani chutí“ (II, 4, 9), ne „nejsou pěkné“: o kus dál je Augustin nazve krásnými jako Boží dílo (II, 6, 12). V obraze mají být obyčejné, ne lesklé.
- **Záběr 5:** kluk hrušku zahodí, neplivne (II, 6, 12 „otrhané jsem zahodil“; plivnutí pramen nemá).
- **Záběr 7:** bez ohlédnutí. Dávalo historickému klukovi pochybnost, o které pramen mlčí, a student by v něm viděl kluka z otázky po filmu. Místo toho spadne poslední hruška.
- **Záběr 8:** Augustin knihy diktoval, a psal v Hippo, ne v Thagaste. Obraz proto ukáže muže u lampy, který diktuje písaři, a místo hrušně za oknem stín hrušně na zdi. Odstup je „asi o třicet let“ (krádež 369/370, Vyznání asi 396–400 podle SEP), ne „skoro“; přibylo „už jako biskup“.
- **Citát** není ani jeden z navržených, ale třetí věta téhož odstavce: „Když se řekne ‚Pojďme, udělejme to!‘, stydíme se nebýt nestoudní.“ (II, 9, 17). Odpovídá na „Proč?“, kdežto „sám bych to neudělal“ jen na „s kým“. A „lákalo to zakázané“ Augustin o pět odstavců dál sám omezí: sám by ho zakázané nelákalo. Věta „pojďme“ je poslední slovo jeho rozboru a otázka po filmu na ni přímo navazuje.
- **Volba:** Měli hlad. / Pro zábavu. / Kvůli partě. / Lákalo je, že se to nesmí. Ke každé podklady říkají, co vysvětluje a co podle Augustina ne (oddíl f). Augustin nakonec přizná, že uzel nerozplete (II, 10, 18), a to drží, že žádná možnost není „správná“.
- **Citlivost:** scéna je dost malá a otázka po filmu dost vzdálená (věta za vymyšlenou postavu), aby nebyla zpovědí. Okolí krádeže v knize II je o sexualitě; film z něj nebere nic.

**Nad čím jsem váhal:**

- *Citát „pojďme“, nebo „sám bych to neudělal“.* Druhý je jednodušší a zná ho víc lidí. Ale jako odpověď na „Proč?“ nestačí a jeho obsah řekne zpětná vazba možnosti Kvůli partě. „Nestoudní“ zní knižně; „drzí“ by ztratilo hru se studem.
- *„Skoro šestnáct“.* Učitel může znát „v šestnácti“ z učebnice; latina ale říká šestnáctý rok a „skoro“ to drží, aniž by to znělo jako oprava.
- *„Augustin vzpomíná:“ s dvojtečkou a přítomný čas.* Druhá možnost byla minulý čas ve všech titulcích. Přítomný čas je kratší a film v něm běží; „vzpomíná“ jednou na začátku stačí, aby bylo jasné, odkud scéna je.
- *Diktování.* Opora je jen sekundární a neotevřená (G. Wills); obraz proto nic netvrdí nápisem a titulek říká „napsal“, což platí i pro nadiktovanou knihu.
- *Chlubení se činy, které neudělal (II, 3, 7).* Je to tentýž stud jako u hrušek a pro celek 11 silný příběh, ale souvislost je sexuální. Do filmu nepatří; rozhodne P6 celku 11.

**Otázky pro autora:** žádné nové. Body 1 až 3 výš zůstaly prázdné, takže platí doporučení: Augustin bez záznamu v datech, nic nestaženo, sloučení až po Uzavření.

## Po K1

Krok K1 25. 11. 2026. Zkušební film o dvou záběrech je v dílně: `http://localhost:4321/dilna/bloky/#dilna-film-zkouska`.

**Co vzniklo:**

- **Oprava testu** (samostatný commit): v `tests/e2e/herna.spec.ts` klepnutí na dvě karty Seřaď na ose a cíle 44 px jdou na novou stránku ve stejném kontextu telefonu, `waitForTimeout(500)` je pryč (vzor `herna-k2.spec.ts`). Na Macu prošlo 15 z 15, s `CI=1` taky. Skutečné ověření na GitHubu přijde s pushem po Uzavření.
- **Logika** `src/lib/film.ts` s testy `tests/data/film.test.ts` (21): celková délka, začátek záběru, záběr podle času, co je odemčené, konec přehrávání (zastavení, nebo konec filmu), další a předchozí záběr, čekání na volbu, jeden krok přehrávání (`posunCasu`), délka slovy („asi minuta“, „16 sekund“), ukazatel, platný stav z deníku.
- **Schéma** `BlokFilm` v `src/lib/bloky-schema.ts`: `nazev`, `nadtitulek`, `obdobi`, `zdroje`, `zabery[]` (`titulek` nejvýš 90 znaků, `obraz` pro čtečku, `delka` 6–15 s, nepovinný `citat`), nepovinné `zastaveni` (`po`, `otazka`, `moznosti[]` s `text` a `zpetna`) a `veta` (`vyzva`, `popisek`). Schéma hlídá i: zastavení před posledním záběrem, film nejvýš 60 s, pramen citátu je ve `zdroje` filmu. Citát má tvar `Citat` ze `schema.ts` bez `id` a `oCem`, vždy `bezOsoby: true` (ze `schema.ts` se proto exportují i holá pole `CitatPole`). `kontrolaFilmu` v `src/lib/kontroly.ts` hlídá prameny filmu i citátů proti `zdroje.yaml`; volá ji sestavení (`bloky/_kontrola.ts`) a test všech bloků.
- **Rám** `src/components/ostrovy/Film.svelte`: list s páskou, plátno SVG se snippetem `scena(zaber, pohyb)`, pod ním citát s údajem a titulek, drážka s ovládáním (Pustit film · délka / Zastavit / Pokračovat / Pustit znovu, Předchozí a Další záběr, Od začátku, Začít znovu, Záběr N z M, tečky; zamčený záběr má čárkovanou tečku), zastavení s volbou („Tohle si myslím“, lístek se zpětnou vazbou, „Co kdybys zvolil jinak?“), věta po filmu, rozbalovací Celý film slovy. Šipky a K jen s fokusem ve filmu (ne v poli a ve volbě). Samo se zastaví při odrolování (IntersectionObserver) a skryté kartě. `aria-live` hlásí záběr, citát a titulek jen po Další, Předchozí a Od začátku, a otázku, když na ni film dojde. Deník: volba jako zápis `<id>`, věta jako `<id>-veta`, oba s nadpisem „název filmu: otázka“; stav bloku `{ volba, veta, konec }`.
- **Blok** `src/components/bloky/Film.astro`, export v `bloky/index.ts`, v MDX `<Film id="…" />`; Prameny stránky znají i Film (`src/lib/prameny-stranky.ts`).
- **Zkušební film** `src/content/bloky/dilna-film-zkouska.yaml` se scénou `src/components/ostrovy/FilmZkouska.svelte`: záběr 1 noc, měsíc, hrušeň, tři kluci přijdou a dvě hrušky spadnou; zastavení se dvěma možnostmi (Kvůli partě, Lákalo je, že se to nesmí); záběr 2 muž u lampy diktuje písaři, stín hrušně, citát II, 9, 17 nad titulkem „Augustin to napsal asi o třicet let později, už jako biskup.“; věta za kluka, který nechtěl jít. Oddíl Film v dílně za Kresbami.
- **Testy** `tests/e2e/film.spec.ts` (8): na 390 a 1440 px ve světlém i tmavém režimu jen klávesnicí (Projít film → otázka s fokusem → volba → druhý záběr šipkou → věta → Celý film slovy), axe, cíle 44 px, deník, obnovení a Začít znovu; nic se nepřehraje bez stisku, Pustit, K a pauza, klávesy mimo film nic nedělají, odrolování a skrytá karta film zastaví, Další záběr na zastavení přeskočí na otázku a Pokračovat čeká na volbu; přehrávání dojede na zastavení samo a hlášení při něm mlčí; omezený pohyb listuje a záběr ukazuje konec pohybu; na 390 px citát nejvýš o dvou řádcích nad titulkem nejvýš o dvou řádcích a od horní hrany plátna po spodek ovládání se film vejde mezi hlavičku a spodní lištu.
- **Snímky** v `Claude outputs/film-0-k1/`: začátek a konec filmu, obě šířky a oba režimy. **Dokumenty:** Film v `docs/design.md`, záznam v `docs/rozhodnuti.md` (25. 11. 2026).

**Odchylky od plánu:**

- **`id` není pole schématu.** Id bloku je jméno souboru YAML jako u všech bloků; pole navíc by schéma `strict` odmítlo.
- **Pole `obraz`, ne „popis“.** Krátké a nesplete se s popisem pod kresbou.
- **Omezený pohyb nemá vedle sebe dvě tlačítka Další.** Hlavní tlačítko je Projít film, pak Další záběr, a stojí za Předchozím záběrem; Pustit a klávesa K tam nejsou.
- **Otázka zastavení se neukáže hned na záběru zastavení**, ale až k ní student dojde: záběr dohraje do konce, nebo na něm stiskne Další záběr (přeskočí na otázku). Jinak by u zkušebního filmu (zastavení za prvním záběrem) stála otázka pod filmem hned po načtení.
- **Pauza zastaví všechny animace v plátně**, nejen `k-hybe`: rám to dělá sám, scéna nemusí nic hlídat.
- **Průchod cest, `slova-cesta.mjs` a `snimky-cesta.mjs` jsem neměnil:** dílnu neprocházejí (berou jen `.krok__obsah section.blok`). Až film přijde do cesty 10 (celek 11, P8), potřebuje `odpovez` větev pro „Tohle si myslím“ a obě skripty totéž. Film nemá třídu `.blok`, takže je dnes nenajdou vůbec.
- **Perex dílny** („sedm kreseb“, bez filmu) jsem nechal na K2, jak má v zadání.

**Nad čím jsem váhal:**

- *První obraz před Pustit film ukazuje konec pohybu záběru 1* (kluci už stojí pod stromem, dvě hrušky v trávě), protože bez pohybu kreslí scéna konec. Je to stejné pravidlo jako u kreseb a při omezeném pohybu nutné. Pro film hrušek by ale klidný obraz před prvním stiskem mohl ukázat začátek (prázdnou ulici). Šlo by to jedním parametrem snippetu navíc; nechávám na K2 podle toho, jak bude první záběr vypadat.
- *Nadtitulek „Pusť si film“* jako výchozí; YAML ho může přepsat. T ho může změnit.
- *„Tohle si myslím“* na potvrzení volby místo „Tohle je můj tah“: otázka je odhad, ne tah. Konečné slovo dá T.
- *Plamen lampy v barvě období* ve zkušebním záběru 2: ve světlém režimu nebyl na stěně z listu vidět. V záběru bez hrušek je jediným nositelem barvy; ve filmu hrušek to K2 vyřeší vlastní scénou.
- *Fokus při vypnutí tlačítka.* Když se tlačítko s fokusem vypne (Další záběr na posledním záběru, Pustit na zastavení), rám fokus přesune na první živé tlačítko v drážce, nebo na otázku zastavení; prohlížeč by ho jinak zahodil na začátek stránky.
- *Zpětná vazba na lístku je natočená* jako ve Volbě (`.listek-paska`), i když má tři věty; pravidlo „text delší než dvě věty se nenatáčí“ se tak porušuje stejně jako u Volby. Nechávám na revizi R.

**Otázky pro autora:** žádné nové.

## Po videu

26. 11. 2026, mimo kroky větve. Autor nechal nástrojem Lemo-Opuscar (skill v Claude Code) vyrobit video téže scény: dřevoryt, osm záběrů podle Scénáře, titulky a citát z podkladů P6, vlastní hudba a ruchy, bez hlasu, dvě části s místem pro volbu. Je v `Claude outputs/film-0-video/` (`hrusky-cast-1.mp4`, `hrusky-cast-2.mp4`, `TREATMENT.md`, `kontakt.jpg`, zdroj s `build.sh`); v repozitáři nic.

**Co z toho plyne:** čísla jsou v oddílu 1. Formát a rozhodnutí v `docs/rozhodnuti.md` (26. 11. 2026). Scéna v kódu zůstává, video do atlasu nejde. Zadání K2 se změnilo v bodu 6: místo nahrávání videa Playwrightem jen velikost ostrovu a dvě režijní věci převzaté z videa.

**Nad čím jsem váhal:**

- *Video jako doplněk pro učitele* (projekce ve třídě, odkaz v `ucitel/`). Odkaz by musel vést na soubor mimo repozitář, a ten by atlas načítal zvenku. Nechávám ho jako autorův materiál mimo atlas; jestli ho chce mít v učitelském listu, je to jeho rozhodnutí.
- *Zmenšené video* (720p, 26 MB za první část) problém nevyřeší: pořád řádově víc než celý web a titulky na telefonu ještě menší.

**Otázky pro autora:** poznámky ke zhlédnutí videa zatím nepřišly (bod 3 zadání zůstal prázdný). Kdyby z nich plynulo něco pro scénu v kódu, zapíše se to do K2.

## Zadání K2 (další krok)

Opus 5.5 · high (xhigh při zaseknutí), nový chat. Upraveno po K1: jména polí YAML, scéna jako snippet `scena(zaber, pohyb)` a výběr scény v `Film.astro`, testy podle K1, rozhodnutí o prvním obrazu.

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok K2 větve film-0: scéna Augustinových hrušek. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Bloky a Technika), v docs/plany/film-0.md oddíly 1. Formát, 2. Scénář, 3. Ovládání, 4. Co student udělá po filmu, 5. Kde zkouška žije a poslední oddíl Po K1, a v docs/podklady/film-0-hrusky.md oddíly d) Co smí být v obraze, e) Titulky a citát, f) Volba a Citáty. Načti skilly atlas-komponenta a atlas-psani. Z kódu čti src/components/ostrovy/Film.svelte (jen úvodní komentář a Props), src/lib/film.ts, src/components/bloky/Film.astro, src/components/ostrovy/FilmZkouska.svelte (vzor scény), src/content/bloky/dilna-film-zkouska.yaml (vzor YAML) a jako vzor koláže src/components/ostrovy/Jeskyne.svelte (výstřižky, natržený list, src/lib/kresby.ts). Archiv nečti.

1. src/content/bloky/augustin-hrusky.yaml (druh film, obdobi 3, zdroje augustin-vyznani-ii a sep-augustine): osm záběrů s titulek (nejvýš 90 znaků), obraz (popis pro čtečku, odpovídá kresbě) a delka podle Scénáře a podkladů (6–15 s, celkem do 60 s; hlídá schéma BlokFilm), zastaveni po: 7 se čtyřmi možnostmi a zpětnými vazbami (pracovní znění, doladí T; žádná nesmí citovat ani soudit), veta (výzva a popisek), citát záběru 8 ve tvaru z dilna-film-zkouska.yaml (bezOsoby, dílo, místo, original, preklad, zdroj).
2. Scéna src/components/ostrovy/FilmHrusky.svelte na rámu Film.svelte (snippet scena(zaber, pohyb) jako ve FilmZkouska.svelte): osm záběrů koláží (natržený list, výstřižky bez tváří, barvu období 3 nese jen hrušky), v každém záběru jeden krátký pohyb, jen transform a opacity, animace pod :global(.film--pohyb) s rozepsanými vlastnostmi; pauzu řeší rám. Bez pohybu (listování, omezený pohyb) kreslí záběr konec svého pohybu. Rozhodni, jestli klidný obraz před prvním Pustit film ukáže začátek záběru 1 místo konce (Po K1 › Nad čím jsem váhal) a zapiš proč. Noc ve světlém i tmavém režimu jen z tónů k-svetlo, k-stin, k-tma; smyčky (plamen) vypnout pod :root[data-klidny]. Na telefonu jednotka kresby asi pixel.
3. src/components/bloky/Film.astro: import FilmHrusky a řádek pro augustin-hrusky, seznam SCENY. Dílna: zkušební film z K1 nahraď filmem hrušek (dilna-film-zkouska.yaml a FilmZkouska.svelte smaž, odkaz v Film.astro taky), popis oddílu Film jednou větou, perex dílny oprav (dnes „sedm kreseb“, je jich třináct, a film chybí). Zápis v deníku jako u ostatních ukázek z dílny.
4. Testy tests/e2e/film.spec.ts přepiš na film hrušek (id augustin-hrusky; hydratace ostrovu FilmHrusky): všech osm záběrů s titulkem a obrazem, k zastavení se při omezeném pohybu dojde Projít film a šestkrát Další záběr, záběr 8 a jeho řádek v Celém filmu slovy až po volbě, omezený pohyb, Zastavit hned po Pustit ukáže konec pohybu, citát o dvou řádcích nad titulkem na 390 px, referenční snímek prvku (atlas-komponenta › Papír); testy z K1 na rám (klávesy jen ve filmu, odrolování, skrytá karta, cíle 44 px, deník a obnovení) ponech. tests/data/film.test.ts: schéma ověř na augustin-hrusky.yaml. Celé npm test na pozadí.
5. Snímky: každý záběr na 390 a 1440 px ve světlém i tmavém režimu jako montáž (node scripts/snimky-montaz.mjs; jednotlivé záběry přes scripts/snimky-prvek.mjs s POHYB=1, nebo deníkem s volbou v DENIK) do Claude outputs/; prohlédni je a oprav, co nesedí (ořez, přesah textu, nečitelné na 390 px, výstřižek, který v noci zmizí).
6. Velikost sestaveného ostrovu FilmHrusky (dist/_astro, raw a gzip) zapiš do plánu › 1. Formát vedle změřeného videa. Video se znovu neměří (rozhodnutí 26. 11. 2026). Z videa si vezmi režii, ne vzhled: hrušeň ve 2, 4 a 7 je tentýž strom, kterému ubývá plodů, a pod otázkou zůstane jediná barevná hruška na zemi (kontaktní list Claude outputs/film-0-video/kontakt.jpg).
7. Do docs/plany/film-0.md podklad pro kritérium, bod 5: kolik řádků a kB je rám (Film.svelte, film.ts, Film.astro, schéma) a kolik scéna (FilmHrusky.svelte, yaml), a odhad, co by stál další film.

Na konci: tabulka kroků (K2 hotovo, T na řadě), oddíl Po K2 a zadání T z docs/plany/film-0-zadani.md upravené podle K2 (T ladí i popisky rámu: nadtitulek „Pusť si film“, „Tohle si myslím“, „Jeho věta“). Řádek film-0 v docs/plan-vetve.md. Restart náhledu npm run dev. Commity ve větvi film-0, na GitHub nic. Nahraj docs/plany/film-0.md do Projektu Claude. Ve zprávě autorovi: odkaz na film v náhledu (http://localhost:4321/dilna/bloky/#augustin-hrusky), montáž snímků, čísla videa proti scéně, nad čím jsi váhal, otázky jen na to, co smí rozhodnout jen on, a celý prompt T s modelem a úsilím. Zastav se.
```

## Co zůstává na později

- Zvuk (Poslechni si): odložený, autor ho možná namluví sám (rozhodnutí 12. 11. 2026).
- Film v celku 11 (cesta 10) a rozhodnutí o filmech v dalších celcích: po Uzavření podle kritéria.
- VoiceOver s autorem: jako u herna-v1 a denik-v2, při první příležitosti s autorem u Macu.
