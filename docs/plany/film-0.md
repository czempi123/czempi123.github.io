# Větev film-0: zkouška minutového filmu

Stav, kroky a zadání větve `film-0`. Vzniklo 24. 11. 2026 při Uzavření větve `denik-v2` podle `docs/plany/po-auditu.md` › Větve; plán napsal krok Plán 24. 11. 2026. Celá zadání kroků (i hotových P6 a K1) jsou v `docs/plany/film-0-zadani.md`.

## Proč

Katalog aktivit (`docs/plany/po-auditu.md` › Katalog aktivit, řádek Obraz a pohyb) počítá s minutovým filmem: animovanou scénou s titulky. `film-0` je zkouška na jedné scéně, Augustinových hruškách (Vyznání II). Rozhodne, jestli film dostane každý celek. Autor 12. 11. 2026: atlas má hlavně bavit a cvičit různé druhy paměti; video je jeden z nich.

## Co platí

- **Obrat 26. 11. 2026 (autor, po R):** prvek tvoří dvě vlastní videa z YouTube a mezi nimi prostor na zamyšlení; scéna v kódu se nepoužije. Platí oddíl Blok Video. Oddíly 1. Formát až 4 popisují scénu a zůstávají jako záznam; body níž o „žádném cizím videu“ a „bez zvuku“ obrat mění (`docs/rozhodnuti.md`).
- **Žádné cizí video.** Vložené video (YouTube) odporuje pravidlu, že atlas nic nenačítá zvenku, a odkazy stárnou. Scéna je vlastní, v kódu, jako animace jeskyně (`src/components/ostrovy/Jeskyne.svelte`, blok `src/components/bloky/Jeskyne.astro`). Hotové video jako soubor změřené 26. 11. 2026 do repozitáře nejde; vlastní video na autorově kanálu YouTube smí být doplňkem scény (rozhodnutí autora 26. 11. 2026, oddíl Video na YouTube).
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
| K2 | Scéna Augustinových hrušek (osm záběrů, koláž), zastavení s volbou a věta po filmu do deníku, Celý film slovy, oddíl Film v dílně, snímky; velikost ostrovu (`atlas-komponenta`) | Opus 5.5 · high (xhigh při zaseknutí) | hotovo 26. 11. 2026 (oddíl Po K2) |
| Video | Mimo zadání: video téže scény nástrojem Lemo-Opuscar v `Claude outputs/film-0-video/`, měření proti scéně v kódu | Opus 5.5 · high | hotovo 26. 11. 2026 (oddíl Po videu) |
| T | Texty: titulky proti podkladům, popisy obrazu, možnosti a zpětné vazby volby, výzva po filmu, popisek v dílně, popisky rámu (`atlas-psani`) | Opus 5.5 · high | hotovo 26. 11. 2026 (oddíl Po T) |
| V | Video se zvukem jako doplněk scény | Opus 5.5 · high | nahrazeno krokem K3 (obrat 26. 11. 2026) |
| R | Revize větve očima studenta, učitele, filozofa a uživatele čtečky; Zásada aktivit; návrh Video na YouTube; podklady pro rozhodnutí autora (`atlas-revize`) | Opus 5.5 · high | hotovo 26. 11. 2026 (oddíl Po R) |
| O | Opravy po revizi | Opus 5.5 · high | zrušeno: nálezy 1 a 8 až 10 se týkaly scény, 2 až 5 přešly do K3 |
| K3 | Blok Video: dvě videa z YouTube s prostorem na zamyšlení, Video slovy, náhledy, odstranění scény, texty, testy (`atlas-komponenta`, `atlas-psani`) | Opus 5.5 · high (xhigh při zaseknutí) | hotovo 28. 11. 2026 (oddíl Po K3) |
| R2 | Krátká revize bloku Video: student, Zásada aktivit, přepis proti videu, čtečka a klávesnice, soukromí, kritérium 2 až 5 znovu (`atlas-revize`) | Opus 5.5 · high | **na řadě** (Zadání R2) |
| Uzavření | Rozhodnutí autora podle kritéria, zápis do rozhodnutí, plánu středověku, katalogu aktivit a skillu `atlas-komponenta`; archiv plánu; sloučení a GitHub jen se schválením | Opus 5.5 · medium | čeká |

Mezi R2 a Uzavřením si autor blok Video v dílně sám pustí na telefonu i notebooku (a pokud chce, s VoiceOverem) a odpoví na kritérium (oddíl 6).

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

**Ostrov filmu hrušek (K2, 26. 11. 2026):** `FilmHrusky` v `dist/_astro` má 26,3 kB, 9,3 kB gzip (rám i scéna osmi záběrů; zkušební ostrov dvou záběrů měl 6,5 kB gzip). Video je proti tomu asi 12 000× větší.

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
5. **Je další film levný?** (Odpovědi revize na otázky 2 až 5 jsou v oddílu Po R.) Revize R zapíše, kolik kódu je rám (znovu použitelný) a kolik scéna (jedinečná), a odhad, jestli další film vznikne v jednom kroku K.
   *Podklad z K2:* rám je `Film.svelte` (560 řádků, 25,8 kB), `src/lib/film.ts` (131 řádků, 5,6 kB), `bloky/Film.astro` (17 řádků, 1,1 kB) a schéma `BlokFilm` (asi 32 řádků, 1,4 kB): dohromady asi 740 řádků a 34 kB zdroje, napsané jednou. Scéna hrušek je `FilmHrusky.svelte` (318 řádků, 19,2 kB) a `augustin-hrusky.yaml` (59 řádků, 3,7 kB). Sestavený ostrov má 9,3 kB gzip, z toho asi 5 kB rám. Další film je nová scéna asi o 300 řádcích, YAML a jeden řádek v `Film.astro`; K2 ji napsal v jednom kroku. Před ním ale stojí podklady (P6) a po něm texty (T), takže film stojí tři kroky, ne jeden.

**Jak rozhodnout:** pět ano: film dostane každý celek. Otázky 1 až 3 ano, ale 4 nebo 5 ne: film jen tam, kde má celek scénu s pohybem a časem (Augustin, Boëthius ve vězení, Hus v Kostnici), ostatní celky dostanou Příběh v obrazech. Ne u otázky 1 nebo 2: film zůstane v dílně jako ukázka a minutový film z katalogu aktivit vypadne.

**Po obratu (26. 11. 2026):** otázka 4 se ptá, jestli totéž dostane student bez videa (Video slovy, škola s blokovaným YouTube), otázka 5, co stojí další film (scénář, Lemo-Opuscar, nahrání a jeden YAML bloku Video). R2 na ně odpoví znovu.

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

Přesunuto do `docs/plany/film-0-po-p6.md` (podklady, změny ve scénáři, volba citátu).

## Po K1

Přesunuto do `docs/plany/film-0-po-k1.md` (rám, logika, schéma, zkušební film, testy, odchylky).

## Po videu

Přesunuto do `docs/plany/film-0-po-videu.md` (video Lemo-Opuscar, co z něj plyne). Čísla jsou v oddílu 1. Formát.

## Po K2

Přesunuto do `docs/plany/film-0-po-k2.md` (scéna, režie z videa, blok a dílna, testy, odchylky, nad čím K2 váhal).

## Blok Video (od 26. 11. 2026)

Autor po R (26. 11. 2026): prvek tvoří **dvě vlastní videa z YouTube a mezi nimi prostor na zamyšlení**. Část 1 je scéna až po otázku „Proč to udělali?“, pak student napíše svůj odhad a teprve potom pustí část 2, Augustinovu větu a „asi o třicet let později, už jako biskup“, jako rozuzlení. Scéna v kódu a věta za kluka se nepoužijí; z volby zůstává otázka a čtyři tipy (odpověď 3, 28. 11. 2026). Videa na kanálu „Agora filozofický atlas“: část 1 `pf2Y8Qu4nx8` (55,5 s), část 2 `QkHUZwcoXDY` (16,5 s); titulky v nich odpovídají podkladům (oddíl e). Zápis v `docs/rozhodnuti.md`.

- **Průchod.** Na začátku vlastní náhled části 1 (snímek z videa v `public/video/`, ne z YouTube) s hlavním tlačítkem „Pustit video · asi minuta“ a drobným řádkem, že jde o přehrávač YouTube se zvukem. Klepnutí vloží přehrávač na místo náhledu a pod ním se otevře prostor na zamyšlení: otázka „Proč to udělali?“, čtyři tipy klepnutím a pole „Nebo vlastními slovy“; tip nebo vlastní slova a tlačítko odhad uloží do deníku a odemknou část 2. Část 2 má vlastní náhled a tlačítko. Pod ní se odhad ukáže znovu („Tvůj odhad“) a dá se upravit; u tipu i jeho zpětná vazba z dnešní volby. Nic se neznámkuje.
- **Tipy a vlastní slova** (autor 28. 11. 2026). Čtyři tipy jsou dnešní možnosti z `augustin-hrusky.yaml` (Měli hlad, Pro zábavu, Kvůli partě, Lákalo je, že se to nesmí); kdo nechce klepnout, napíše svůj. Zpětná vazba tipu se ukáže až po části 2, protože cituje rozuzlení; vlastní slova zpětnou vazbu nedostanou, jen se ukážou vedle Augustinovy věty.
- **Video slovy.** Pod každou částí rozbalovací přepis: co je vidět a titulky po řadě, u části 2 citát s údajem (Augustin, Vyznání II, 9, 17). Otevření přepisu části 1 otevře prostor na zamyšlení stejně jako klepnutí na video; přepis části 2 je dostupný až po odhadu. Nese čtečku, omezený pohyb, tisk a školu, kde je YouTube blokovaný.
- **Přehrávač** (revize R, nálezy 2 až 5): `https://www.youtube-nocookie.com/embed/<id>?rel=0&playsinline=1&autoplay=1` v `iframe` 16:9 s `title` z YAML („Augustinovy hrušky, část 1“), `allow="autoplay; encrypted-media; picture-in-picture; fullscreen"` a `allowfullscreen`; po vložení fokus na přehrávač. Do klepnutí stránka nepošle nic na YouTube, Google ani `ytimg.com`. Titulky jsou ve videu vypálené; na telefonu se dají číst hlavně na celé obrazovce, a to řekne řádek pod přehrávačem.
- **Stav.** Odhad je zápis v deníku (`<id>`, druh `video`), stav bloku `{ tip, odhad, videl2 }` (tip je číslo nebo nic, odhad vlastní slova; `videl2` od K3: student otevřel část 2, zpětná vazba zůstane). Po obnovení stránky jsou obě části dostupné a odhad je v poli. Začít znovu smaže odhad i zápis a vrátí oba náhledy. Nic se nepřehraje samo; přehrávač spouští jen student, a proto ho Klidný režim ani omezený pohyb neskryjí.
- **Data.** Druh `video` v `src/lib/bloky-schema.ts`: `nazev`, `nadtitulek`, `obdobi`, `zdroje`, `casti` (1 až 2; `youtube` s 11 znaky `[A-Za-z0-9_-]`, `delka` v sekundách, `titulek` pro přehrávač, `nahled` z `public/video/`, `slovy[]` s `obraz`, `titulek` a `citat: true` u záběru s citátem, nepovinný `citat` ve tvaru citátu bez osoby) a `mezi` (`otazka`, `vyzva`, `tipy` 0 až 4 s `text` a `zpetna`, `popisek` pole; právě u dvou částí). `nahled` je id obrázku v `zdroje.yaml › obrazky` (od K3). Blok s jednou částí bez `mezi` použijí filmy osobností (`docs/plany/filmy-osobnosti.md`).
- **Co platí dál:** podklady `docs/podklady/film-0-hrusky.md`, prameny `augustin-vyznani-ii` a `sep-augustine`, místo v dílně (oddíl Film) a cesta do celku 11 (oddíl 5, jen místo `<Film />` bude `<Video />`).

**Otázky pro autora** (prázdná odpověď znamená souhlas s doporučením):

1. **Nastavení videí na YouTube.** Doporučuji obě neveřejná, bez koncové obrazovky a karet, mimo playlist, aby přehrávač nenabídl část 2 dřív, než student napíše odhad.
   Odpověď: Veřejná (autor 28. 11. 2026). Koncovou obrazovku a karty doporučuji v YouTube Studiu přesto vypnout; `rel=0` nabídne na konci části 1 jen videa z kanálu, a to může být část 2.
2. **Názvy videí na YouTube.** Doporučuji „Augustinovy hrušky (1/2)“ a „Augustinovy hrušky (2/2)“, jako se prvek jmenuje v atlasu. Atlas dá přehrávači vlastní popisek tak jako tak.
   Odpověď: Nechat současné názvy (autor 28. 11. 2026).
3. **Prostor na zamyšlení.** Doporučuji pole na odhad vlastními slovy (stačí pár slov), které odemkne část 2. Druhá možnost: čtyři krátké tipy klepnutím, bez zpětné vazby.
   Odpověď: Čtyři tipy s možností napsat vlastní odpověď (autor 28. 11. 2026); zapsáno v Průchodu, Tipech a Datech.
4. **Kód scény.** Doporučuji ho z větve odstranit (`Film.svelte`, `FilmHrusky.svelte`, `src/lib/film.ts`, testy); zůstane v gitu pod značkou `film-0-scena` a dá se kdykoli vrátit.
   Odpověď: Ano, smazat (autor 28. 11. 2026), po značce `film-0-scena`.

## Po T

Přesunuto do `docs/plany/film-0-po-t.md` (texty načisto, co se změnilo, nad čím T váhal).

## Po R

Přesunuto do `docs/plany/film-0-po-r.md` (verdikt po opravách, deset nálezů, odpovědi revize na kritérium). Revize: `docs/revize/film-0-2026-11-26.md` s dodatkem k obratu.

## Po K3

Přesunuto do `docs/plany/film-0-po-k3.md` (co vzniklo, odchylky od oddílu Blok Video, nad čím K3 váhal). V dílně: `http://localhost:4321/dilna/bloky/#augustin-hrusky`; snímky `Claude outputs/film-0-k3/`.

## Zadání R2 (další krok)

Opus 5.5 · high, nový chat v Projektu (Desktop Commander na Macu). Celé znění i v `docs/plany/film-0-zadani.md`.

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok R2 větve film-0: krátká revize bloku Video (dvě videa z YouTube s prostorem na zamyšlení). Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Bloky, Student, kterého se téma bolestně týká, a Technika), v docs/plany/film-0.md tabulku kroků a oddíly Blok Video a 6. Kritérium, docs/plany/film-0-po-k3.md, v docs/plany/po-auditu.md oddíl Zásada a v docs/revize/film-0-2026-11-26.md dodatek a nálezy 2 až 5. Načti skilly atlas-revize, atlas-komponenta a atlas-psani. Podklady (docs/podklady/film-0-hrusky.md) čti jen tam, kde ověřuješ titulek, popis obrazu, zpětnou vazbu nebo citát. Z videa čti jen Claude outputs/film-0-video/film.js (CAPS1, CAPS2) a kontakt.jpg. Archiv nečti.

Projdi blok v dílně (npx astro build, npx astro preview --port 4323 --ignore-lock, /dilna/bloky/#augustin-hrusky) a změny K3 (git diff b279e6b..film-0):
1. Student (16 let, telefon v autobuse): pustí video? Chce tipnout dřív, než se odemkne pokračování? Čte zpětnou vazbu po části 2 a táhne ho otázka na jejím konci? Zpětné vazby a výzvu čti i očima studenta, kterého parta do něčeho dotlačila, a očima věřícího i nevěřícího; zní „Proč by se člověk styděl zůstat slušný?“ jako otázka, nebo jako výčitka?
2. Zásada aktivit (docs/plany/po-auditu.md › Zásada): čtyři otázky, každá s důvodem. Nenechá blok studenta jen dívat se?
3. Přepis proti videu: Video slovy obou částí slovo od slova proti CAPS1 a CAPS2 (i „Vyznání, kniha II“), co je vidět proti kontakt.jpg a videu (dřevoryt), citát a údaj proti podkladům (oddíl e); zpětné vazby proti podkladům (oddíl f), nic, co Augustin neřekl.
4. Čtečka a klávesnice: blok jen klávesnicí (tlačítko, tipy mezerníkem, pole, Uložit odhad, fokus na přehrávač a na tlačítko části 2, Upravit odhad, Začít znovu), aria-pressed, aria-live, title přehrávače, fokus pod pevnou lištou (scripts/kontrola-fokus.mjs na dílně), tisk.
5. Soukromí: bez klepnutí žádný požadavek na youtube.com, youtube-nocookie.com, ytimg.com, googlevideo.com, google.com a doubleclick.net (i po obnovení s uloženým odhadem); náhledy z public/video/ s licencí v Pramenech; co může přehrávač s rel=0 nabídnout na konci veřejné části 1.
6. Technika: 390 a 1440 px ve světlém i tmavém režimu a v Klidném režimu (node scripts/snimky-video.mjs Claude outputs/film-0-r2, montáž), velikost ostrovu Video v dist (gzip), celé npm test na pozadí.
7. Kritérium (oddíl 6) znovu pro blok Video: odpověz za sebe na otázky 2 až 5 s důvodem; otázku 1 nech mně.

Nálezy zapiš podle atlas-revize do docs/revize/film-0-r2-<datum>.md s dopadem a návrhem opravy; drobnosti oprav rovnou (větu najdi v tests/ a test uprav v témže commitu). Na konci: tabulka kroků (R2 hotovo, Uzavření na řadě), oddíl Po R2 (verdikt, nálezy, odpovědi na kritérium, otázky pro mě jen na to, co smím rozhodnout jen já; prázdná odpověď = souhlas) a zadání Uzavření v docs/plany/film-0-zadani.md i v plánu upravené podle R2. Řádek film-0 v docs/plan-vetve.md. Commit ve větvi film-0, na GitHub nic. Plán drž pod 35 kB a nahraj ho do Projektu Claude. Ve zprávě: verdikt, nálezy podle dopadu, nad čím jsi váhal, otázky jen na to, co smím rozhodnout jen já, a celý prompt Uzavření s modelem a úsilím. Zastav se.
```

## Co zůstává na později

- Zvuk (Poslechni si): odložený, autor ho možná namluví sám (rozhodnutí 12. 11. 2026).
- Film v celku 11 (cesta 10) a rozhodnutí o filmech v dalších celcích: po Uzavření podle kritéria.
- VoiceOver s autorem: jako u herna-v1 a denik-v2, při první příležitosti s autorem u Macu.
