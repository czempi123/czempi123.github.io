# Větev film-0: zkouška minutového filmu

Stav, kroky a zadání větve `film-0`. Vzniklo 24. 11. 2026 při Uzavření větve `denik-v2` podle `docs/plany/po-auditu.md` › Větve; plán napsal krok Plán 24. 11. 2026. Celá zadání kroků po P6 jsou v `docs/plany/film-0-zadani.md`.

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
| K1 | Oprava testu `herna.spec.ts:302`; rám filmu `Film.svelte`, logika `src/lib/film.ts` s Vitestem, schéma bloku filmu, zkušební film o dvou záběrech v dílně (`atlas-komponenta`) | Opus 5.5 · high (xhigh při zaseknutí) | **na řadě** (Zadání K1) |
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

## Zadání P6 (hotovo)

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

## Zadání K1 (další krok)

Opus 5.5 · high (xhigh při zaseknutí), nový chat. Upraveno po P6: citát ve tvaru `Citat` s `bezOsoby`, titulek do 90 znaků hlídá schéma, kontrola pramenů filmu, sazba citátu nad titulkem na 390 px, zkušební film s citátem.

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok K1 větve film-0: oprava padajícího testu a rám filmu. Přečti CLAUDE.md, docs/styl.md, docs/pouceni.md (oddíly Bloky, Co se skládá z dat a Technika) a v docs/plany/film-0.md tabulku kroků, oddíly 1. Formát, 2. Scénář (jen tabulku), 3. Ovládání, 4. Co student udělá po filmu, 7. Oprava testu a poslední oddíl Po P6. Z podkladů jen oddíl Citáty v docs/podklady/film-0-hrusky.md (tvar citátu). Načti skill atlas-komponenta. Z kódu čti jen src/components/ostrovy/Kresba.svelte (vzor rámu), src/lib/pohyb.ts, jak blok Volba ukládá do deníku (src/lib/denik.ts a ostrov Volby, jen ukládání a Začít znovu), jak src/lib/bloky-schema.ts popisuje jeden blok a schéma Citat v src/lib/schema.ts. Archiv nečti.

1. Nejdřív test (Co platí, Nejdřív zelené kontroly). V tests/e2e/herna.spec.ts test „Seřaď na ose a Kdo to řekl?: dotyk přes CDP na telefonu“ (řádek 302): klepnutí po dotykovém tažení zkoušej na nové stránce, ne s čekáním (docs/pouceni.md › Technika, denik-v2 K1). Přesuň „Klepnutí na dvě karty je prohodí“ na novou stránku ve stejném kontextu telefonu (nebo do vlastního testu), smaž waitForTimeout(500); vzor je tests/e2e/herna-k2.spec.ts. Ověř PW_BEZ_BUILDU=1 npx playwright test tests/e2e/herna.spec.ts po npm run build, a znovu s CI=1. Commit zvlášť.
2. Logika src/lib/film.ts bez DOM: záběry s délkou v sekundách, záběr podle uplynulého času, další, předchozí, od začátku, zastavení s volbou (záběr, za kterým film čeká), co je odemčené po volbě, celková délka. Vitest v tests/unit (nebo kde jsou ostatní jednotkové testy).
3. Schéma bloku filmu v src/lib/bloky-schema.ts: id, nadtitulek, nazev, obdobi, zdroje (id v zdroje.yaml › prameny), zabery[] (titulek nejvýš 90 znaků, hlídá schéma; popis obrazu pro čtečku; delka v sekundách; nepovinně citat ve tvaru Citat ze src/lib/schema.ts s bezOsoby: true, bez id a oCem, zdroj je id pramene), nepovinné zastaveni (po záběru, otázka, moznosti[] s textem a zpětnou vazbou; hrušky budou mít čtyři) a nepovinná veta (výzva a popisek pole). Záběr s citátem má citát i titulek pod ním. Do src/lib/kontroly.ts přidej, že pramen citátu i zdroje filmu existují v zdroje.yaml (pramen augustin-vyznani-ii už tam je). Augustin v datech není (Otázky, bod 1): citát filmu nemá osobu a nejde do zdroje.yaml › citaty.
4. Rám src/components/ostrovy/Film.svelte po vzoru Kresba.svelte: plátno SVG se snippetem záběru (scéna dostane číslo záběru a jestli běží), titulek pod plátnem, ovládání podle oddílu 3 (Pustit / Zastavit / Pokračovat, Předchozí a Další záběr, Od začátku, Začít znovu, Záběr N z M, tečky průběhu), klávesy šipky a K jen s fokusem ve filmu, bez automatického přehrání, zastavení při odrolování a skryté kartě, omezený pohyb jako listování (tlačítko Projít film, záběr ukazuje konec pohybu), aria-live jen po činu studenta, rozbalovací Celý film slovy (popis obrazu, titulek, citát s údajem autor, dílo, místo; záběr za zastavením až po volbě), zastavení s volbou a věta do deníku, stav po obnovení stránky. Na 390 px se pod plátno musí vejít citát o dvou řádcích nad titulkem o dvou řádcích, aniž by ovládání odjelo pod okraj. Blok src/components/bloky/Film.astro, export v src/components/bloky (index), jeden řádek v MDX: <Film id="…" />.
5. Zkušební film o dvou záběrech jen pro rám (src/content/bloky/dilna-film-zkouska.yaml a jednoduchá scéna, třeba dva výstřižky) v dílně src/pages/dilna/bloky/index.mdx v novém oddílu Film za Kresbami. Druhý záběr nese citát filmu hrušek z podkladů (Vyznání II, 9, 17, zdroj augustin-vyznani-ii), aby se ověřila sazba citátu; zastavení se dvěma možnostmi před ním. Titulky zkušebního filmu nesmí tvrdit nic, co není v podkladech. V K2 ho nahradí film hrušek.
6. Testy: e2e test filmu (tests/e2e/film.spec.ts) na 390 a 1440 px, světlý a tmavý režim, axe, klávesnice, žádné přehrání bez stisku, zastavení při omezeném pohybu, zastavení na volbě, deník a Začít znovu, stav po obnovení, cíle 44 px, citát nad titulkem na 390 px bez přetečení; přidej film do pruchod.spec.ts, scripts/slova-cesta.mjs a scripts/snimky-cesta.mjs jen tam, kde procházejí dílnu (atlas-komponenta › Časté pasti). Snímky obou šířek a režimů do Claude outputs/ a prohlédni je.
7. Celé npm test na pozadí s výstupem do souboru (příkaz na Mac musí skončit do minuty), restart náhledu npm run dev.

Na konci: v docs/plany/film-0.md tabulka kroků (K1 hotovo, K2 na řadě), oddíl Po K1 (co vzniklo, odchylky od plánu, nad čím jsi váhal) a zadání K2 z docs/plany/film-0-zadani.md upravené podle K1. Řádek film-0 v docs/plan-vetve.md. Commity ve větvi film-0 česky, na GitHub nic. Nahraj docs/plany/film-0.md do Projektu Claude. Ve zprávě autorovi: co vzniklo, snímky, nad čím jsi váhal, otázky jen na to, co smí rozhodnout jen on, a celý prompt K2 s modelem a úsilím. Zastav se.
```

## Co zůstává na později

- Zvuk (Poslechni si): odložený, autor ho možná namluví sám (rozhodnutí 12. 11. 2026).
- Film v celku 11 (cesta 10) a rozhodnutí o filmech v dalších celcích: po Uzavření podle kritéria.
- VoiceOver s autorem: jako u herna-v1 a denik-v2, při první příležitosti s autorem u Macu.
