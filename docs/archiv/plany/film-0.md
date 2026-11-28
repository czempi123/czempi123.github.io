# Větev film-0: zkouška minutového filmu

Stav, kroky a zadání větve `film-0`. Vzniklo 24. 11. 2026 při Uzavření větve `denik-v2` podle `docs/plany/po-auditu.md` › Větve; plán napsal krok Plán 24. 11. 2026. Celá zadání kroků (i hotových P6 a K1) jsou v `docs/plany/film-0-zadani.md`.

## Proč

Katalog aktivit (`docs/plany/po-auditu.md` › Katalog aktivit, řádek Obraz a pohyb) počítá s minutovým filmem: animovanou scénou s titulky. `film-0` je zkouška na jedné scéně, Augustinových hruškách (Vyznání II). Rozhodne, jestli film dostane každý celek. Autor 12. 11. 2026: atlas má hlavně bavit a cvičit různé druhy paměti; video je jeden z nich.

## Co platí

- **Obrat 26. 11. 2026 (autor, po R):** prvek tvoří dvě vlastní videa z YouTube a mezi nimi prostor na zamyšlení; scéna v kódu se nepoužije. Platí oddíl Blok Video. Oddíly 1. Formát až 4 popisují scénu a zůstávají jako záznam v `docs/plany/film-0-scena.md`; body níž o „žádném cizím videu“ a „bez zvuku“ obrat mění (`docs/rozhodnuti.md`).
- **Žádné cizí video.** Vložené video (YouTube) odporuje pravidlu, že atlas nic nenačítá zvenku, a odkazy stárnou. Scéna je vlastní, v kódu, jako animace jeskyně (`src/components/ostrovy/Jeskyne.svelte`, blok `src/components/bloky/Jeskyne.astro`). Hotové video jako soubor změřené 26. 11. 2026 do repozitáře nejde; vlastní video na autorově kanálu YouTube smí být doplňkem scény (rozhodnutí autora 26. 11. 2026, oddíl Video na YouTube).
- **Bez zvuku.** Poslechni si je odložené na později (rozhodnutí 12. 11. 2026, `docs/rozhodnuti.md`); film nese titulky.
- **Do minuty**, student ho spustí sám, může zastavit a vrátit se; žádné automatické přehrání. Omezený pohyb (`prefers-reduced-motion`), klávesnice a čtečka mají plnohodnotnou podobu (titulky jako text, popis obrazu).
- **Zásada aktivit** (`docs/plany/po-auditu.md` › Zásada): film nesmí nechat studenta jen dívat se. Po něm přijde otázka nebo čin, který zůstane otevřený.
- **Prameny.** Augustin zatím v datech není. Titulky a citát stojí na podkladovém listu `docs/podklady/film-0-hrusky.md` (P6, vlastní převody z latiny; český překlad knihy II ověřit nešlo); Augustinovu přímou řeč jen jako citát z pramene. Nová osoba v datech smí vzniknout jen se souhlasem autora (`docs/plany/film-0-scena.md` › Otázky pro autora, bod 1).
- **Nejdřív zelené kontroly.** Po sloučení denik-v2 (24. 11. 2026) spadl na GitHubu jediný test, `tests/e2e/herna.spec.ts:302` (Seřaď na ose a Kdo to řekl?: dotyk přes CDP na telefonu; po `tap()` na první kartu zůstává `aria-pressed="false"`), na Macu prochází. Opraví se v testu jako první úkol kroku K1 (`docs/plany/film-0-scena.md` › 7. Oprava testu).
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
| R2 | Krátká revize bloku Video: student, Zásada aktivit, přepis proti videu, čtečka a klávesnice, soukromí, kritérium 2 až 5 znovu (`atlas-revize`) | Opus 5.5 · high | hotovo 28. 11. 2026 (oddíl Po R2) |
| Uzavření | Opravy po R2 (konec videa, tipy u vlastních slov); rozhodnutí autora podle kritéria, zápis do rozhodnutí, plánu středověku, katalogu aktivit a skillu `atlas-komponenta`; archiv plánu; sloučení a GitHub jen se schválením | Opus 5.5 · high (kvůli opravám v kódu) | hotovo 28. 11. 2026 (oddíl Po Uzavření); sloučení čeká na „schvaluji“ |

Mezi R2 a Uzavřením si autor blok Video v dílně sám pustí na telefonu i notebooku (a pokud chce, s VoiceOverem) a odpoví na kritérium (oddíl 6).

## Scéna v kódu (záznam)

Oddíly 1. Formát, 2. Scénář, 3. Ovládání, 4. Co student udělá po filmu, 7. Oprava testu a plánové Nad čím jsem váhal a Otázky pro autora popisují scénu v kódu před obratem 26. 11. 2026. Přesunuty 28. 11. 2026 (R2) do `docs/plany/film-0-scena.md`, aby plán pro Projekt zůstal pod 35 kB.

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

## Po R2

Krok R2 28. 11. 2026, revize `docs/revize/film-0-r2-2026-11-28.md`. Commit ve větvi `film-0`, na GitHubu nic. Snímky a montáže: `Claude outputs/film-0-r2/` (390 a 1440 px, den, noc a Klidný režim; `konec-64s.png` je skutečný přehrávač na konci části 1).

**Verdikt: po opravách.** Přepis sedí s videem slovo od slova, zpětné vazby stojí na podkladech a nikoho nesoudí, blok jde celý projít klávesnicí i bez videa a do klepnutí nic nepošle na YouTube ani Google. Opravy jsou dvě a malé; patří do kroku Uzavření (bod 1).

**Nálezy**

1. **[důležité] Na konci části 1 nabídne přehrávač YouTube část 2** („Další videa“ s náhledem diktátu u lampy), dřív než student tipne. Oprava: stránka pozná konec videa ze zpráv přehrávače (bez skriptu YouTube; ověřeno se skutečným přehrávačem), zavře ho a dá fokus na otázku; k tomu část 2 na YouTube jako neveřejná (otázka 2).
2. **[důležité] Kdo odhad napíše vlastními slovy, nedostane po části 2 žádnou otázku dál.** Oprava: bez tipu rozbalení „Co na to říkají tipy?“ se všemi čtyřmi zpětnými vazbami.
3. **[drobné, opraveno] Řádek pod videem** zní teď „Video běží na YouTube a hraje se zvukem, slova jsou v titulcích přímo v obraze. Na telefonu ho pusť na celou obrazovku, jinak jsou titulky malé.“ Kdo nemá sluchátka, ví, že může pustit potichu. `scripts/snimky-video.mjs` umí `--klidny`.

„Proč by se člověk styděl zůstat slušný?“ zní jako otázka, ne výčitka: je ve třetí osobě a ptá se na mechanismus, který Augustin sám popsal. Zůstává.

**Odpovědi revize na kritérium** (otázka 1 je tvoje)

2. **Ano.** Ticho na holém stromě, dopad poslední hrušky a přestávka mezi částmi text nenese: odstavec se dočte, video se musí zastavit.
3. **Ano, po opravě 1.** Pokračování odemkne jen odhad; čtyři tipy jsou rovnocenné stopy z Augustinova rozboru a nikde nestojí, která je jeho.
4. **Ano.** Video slovy dává titulky slovo od slova a popis obrazu, otevře prostor na zamyšlení a Pokračování slovy nese citát. Chybí jen hudba a ticho.
5. **Ano.** Další film nepotřebuje kód: podklady, scénář, video, nahrání, dva náhledy a jeden YAML. Ostrov má 4,4 kB gzip a oprava 1 platí pro všechny filmy.

**Otázky pro autora** (prázdná odpověď znamená souhlas s doporučením):

1. **Kritérium, otázka 1:** chtěl bys blok Video pustit znovu, nebo ho ukázat kamarádovi? Pusť si ho v dílně na telefonu i notebooku (`http://localhost:4321/dilna/bloky/#augustin-hrusky`; po R2 restartuj `npm run dev`). Prázdná odpověď tady znamená, že Uzavření rozhodne podle odpovědí revize.
   Odpověď:
2. **Část 2 na YouTube jako neveřejná.** Doporučuji v YouTube Studiu přepnout jen část 2 (`QkHUZwcoXDY`) na Neveřejné; část 1 může zůstat veřejná. Neveřejné video přehrávač mezi „Další videa“ nenabídne ani při pauze, kam oprava v kódu nedosáhne.
   Odpověď:
3. **Sloučení a GitHub:** napiš „schvaluji“, pokud má Uzavření po zelených testech sloučit `film-0` do `main` a poslat ho na GitHub. Bez toho se zastaví před sloučením.
   Odpověď:

## Zadání Uzavření (další krok)

Opus 5.5 · high, nový chat v Projektu (Desktop Commander na Macu). Před ním si blok pusť a odpověz na otázky v Po R2. Zadání R2 (hotové) je v `docs/plany/film-0-zadani.md`.

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander), větev film-0. Krok Uzavření větve film-0. Přečti CLAUDE.md, v docs/pouceni.md oddíl Technika (jen body s „film-0“), v docs/plany/film-0.md tabulku kroků, oddíly Blok Video, 5. Kde zkouška žije, 6. Kritérium a Po R2 s mými odpověďmi a v docs/revize/film-0-r2-2026-11-28.md nálezy 1 a 2. Načti skill atlas-komponenta. Archiv nečti.

1. Opravy po R2 (atlas-komponenta). Nález 1a: adresa přehrávače s enablejsapi=1 a origin stránky; po načtení přehrávače mu pošli {"event":"listening","id":1,"channel":"widget"}; zprávy ber jen z https://www.youtube-nocookie.com a jen od vlastního iframe.contentWindow; při stavu 0 (onStateChange 0 nebo infoDelivery s playerState 0) přehrávač zavři (náhled a „Pustit znovu · …“), u části 1 dej fokus skupině s otázkou, u části 2 na Tvůj odhad; když zprávy nepřijdou, zůstane dnešní chování. Ověřovací skript se skutečným přehrávačem je v Claude outputs/film-0-r2/konec-api.mjs. Nález 2: bez tipu ukaž po otevření části 2 pod citátem rozbalení „Co na to říkají tipy?“ se všemi čtyřmi zpětnými vazbami. Logiku zpráv do src/lib/video.ts s Vitestem; do tests/e2e/video.spec.ts: falešný přehrávač z page.route pošle onStateChange 0 → iframe zmizí a fokus je na otázce; zpráva z cizího původu nic nezavře; průchod jen s vlastními slovy. Snímky node scripts/snimky-video.mjs "Claude outputs/film-0-uzavreni" (i s --klidny), prohlédni je. Oprava 1a platí, ať jsem o části 2 na YouTube odpověděl jakkoli.
2. Rozhodnutí: podle pravidla v oddílu 6 (pět ano / jen kde je scéna / jen dílna) zapiš rozhodnutí o filmech do docs/rozhodnuti.md s datem a mými odpověďmi. Když některá odpověď chybí, rozhodni podle odpovědí revize (Po R2) a napiš to.
3. Podle rozhodnutí: v docs/plany/po-auditu.md › Katalog aktivit řádek Obraz a pohyb (minutový film jako hotový formát: blok Video, dvě části s prostorem na zamyšlení, nebo s poznámkou, kde se používá, nebo vypustit); v docs/plany/stredovek.md řádek celku 11 a rozpis aktivit (blok Video hrušek v prvním kroku cesty 10 jako <Video id="augustin-hrusky" />, podklady docs/podklady/film-0-hrusky.md převezme P6 celku 11, citát přejde do zdroje.yaml s osobou augustin) a u celků 12 až 15 film podle rozhodnutí.
4. Skill atlas-komponenta: krátký oddíl Video (Video.svelte a src/lib/video.ts, YAML bloku, přehrávač až po klepnutí, konec videa přes zprávy přehrávače, prostor na zamyšlení, Video slovy, náhledy s licencí, další video na kanálu jako neveřejné, co stojí další film) do skills/atlas-komponenta/ a stejné znění do skillu v účtu Claude navrhni nástrojem propose_skills (jen změny jako edits).
5. Poučení z větve, která ještě nejsou v docs/pouceni.md, tam zapiš.
6. Plán docs/plany/film-0.md, docs/plany/film-0-zadani.md a oddělené oddíly docs/plany/film-0-po-*.md a docs/plany/film-0-scena.md přesuň do docs/archiv/plany/; v docs/plan-vetve.md řádek film-0 (hotovo, odkaz do archivu) a Další větve v pořadí (na řadě uklid-v1).
7. Celé npm test na pozadí; když je zelené a v Po R2 u otázky 3 stojí „schvaluji“, slouč film-0 do main (git switch main, git merge --no-ff film-0), pusť znovu npm test a pošli main na GitHub (push dělej sám); po pushi zkontroluj, že kontroly na GitHubu prošly, hlavně tests/e2e/video.spec.ts a tests/e2e/herna.spec.ts. Bez „schvaluji“ se zastav před sloučením.
8. Nahraj docs/plan-vetve.md a změněné plány do Projektu Claude a smaž z Projektu docs/plany/film-0.md (je v archivu).

Ve zprávě autorovi: co opravy změnily (se snímky), rozhodnutí o filmech, co se kde změnilo, stav GitHubu a celý prompt dalšího kroku (uklid-v1, plán větve; Fable 5.2 · high) s modelem a úsilím. Zastav se.
```

## Po Uzavření

Krok Uzavření 28. 11. 2026 (Opus 5.5 · high), ve větvi `film-0`; odpovědi v Po R2 prázdné.

- **Opravy:** konec videa ze zpráv přehrávače (`src/lib/video.ts`: `adresaPrehravace(id, puvod)`, `zpravaPoslouchej`, `stavZeZpravy`, `jeZpravaPrehravace`, `poZprave`): po dohrání se přehrávač zavře, tlačítko zní „Pustit znovu · …“, fokus jde u části 1 na otázku, u části 2 na Tvůj odhad. Ověřeno falešným přehrávačem ve `video.spec.ts` i skutečným (`node scripts/video-konec.mjs`: zavřel se 6 s po přetočení na 50 s). Bez tipu pod citátem „Co na to říkají tipy?“ se čtyřmi zpětnými vazbami. Snímky `Claude outputs/film-0-uzavreni/` (stavy 5-konec a 6-slova přibyly do `scripts/snimky-video.mjs`).
- **Rozhodnutí** (`docs/rozhodnuti.md`, 28. 11. 2026): pět ano (otázka 1 z revize, „spíš ano“), film dostane každý celek jako blok Video o dvou částech; scénu vybírá autor. Kdyby autor u otázky 1 řekl ne, platí „jen dílna“.
- **Zapsáno:** `docs/plany/po-auditu.md` (Katalog aktivit, Větve, Video a zvuk), `docs/plany/stredovek.md` (řádek celku 11, odrážka Film u celku 11, rozpis aktivit s návrhy scén 12 až 15, zadání Z; oddíl Obsah období přesunut do `docs/plany/stredovek-obsah.md` kvůli 35 kB), skill `atlas-komponenta` › Video (`skills/` a návrh do účtu), `docs/pouceni.md`.
- **Otevřené:** část 2 (`QkHUZwcoXDY`) přepnout v YouTube Studiu na Neveřejné (autor); slovo „schvaluji“ ke sloučení a GitHubu.

## Zadání dalšího kroku: plán větve uklid-v1

Fable 5.2 · high, nový chat v Projektu (Desktop Commander na Macu).

```
Na Macu (/Users/vojtechczempka/Atlas, Desktop Commander). Krok Plán větve uklid-v1 (fáze 3 po auditu: úklid skillů a plánů před celkem 11). Nejdřív git status a git branch --show-current: když je film-0 sloučená do main, pracuj z main; když sloučená není (chybí moje „schvaluji“), zastav se a zeptej se, jestli plán psát z film-0, nebo nejdřív sloučit. Přečti CLAUDE.md, v docs/pouceni.md jen nadpisy oddílů s počty řádků (soubor se bude dělit), v docs/plan-vetve.md řádek uklid-v1 a Další větve v pořadí, v docs/plany/po-auditu.md oddíly Fáze 3: úklid, Katalog aktivit, Pravidla pestrosti a Kurikulum (14. 11. 2026), v docs/plany/kurikulum.md jen sedm otázek kontroly kurikula a tvar plánu celku, a skill atlas-obdobi › Tvar plánu. Archiv nečti.

1. Změř, co se má uklidit: velikost každého skills/*/SKILL.md a jeho references/ (wc -c), docs/pouceni.md po oddílech, plány v docs/plany/ (které jsou nad 35 kB nebo mají dlouhé oddíly Po …) a rozdíl mezi skills/ a skilly v účtu Claude (atlas-zkouska v repozitáři chybí, atlas-komponenta má v repozitáři body navíc).
2. Napiš plán docs/plany/uklid-v1.md v tvaru plánu větve: Proč; Co platí (SKILL.md do 8 kB, zbytek do references/ s odkazem; nic se neztratí, jen přesune; pravidla z docs/pouceni.md jdou do skillu, kam patří; texty pro studenty se nemění; soubory pro Projekt pod 35 kB); Kroky s modelem a úsilím, u každého co přesně se přesouvá a kam: S1 atlas-cesta a atlas-psani (katalog aktivit a pravidla pestrosti jako reference, rytmus vět), S2 atlas-obdobi a atlas-revize (rozpis aktivit jako povinná část plánu období, film v každém celku s krokem na video mezi P6 a P8 podle docs/rozhodnuti.md 28. 11. 2026, sedm otázek kontroly kurikula), S3 ostatní skilly do 8 kB, P docs/pouceni.md na tři části, D plány a CLAUDE.md, R kontrola, že se žádné pravidlo neztratilo (seznam pravidel před a po), Uzavření se sloučením a návrhy skillů do účtu nástrojem propose_skills; dál Nad čím jsem váhal, Co rozhodnout (prázdná odpověď znamená souhlas), Co zůstává na později a plné zadání prvního kroku s modelem a úsilím.
3. git switch -c uklid-v1 z main (nebo podle odpovědi v kroku 0), nový řádek a stav v docs/plan-vetve.md, commit česky. V Projektu Claude nahraj docs/plany/uklid-v1.md a docs/plan-vetve.md. Na GitHub nic.

Zastav se a ve zprávě napiš, co plán navrhuje, kde jsi váhal, otázky pro mě a celý prompt prvního kroku s modelem a úsilím.
```

## Co zůstává na později

- Zvuk (Poslechni si): odložený, autor ho možná namluví sám (rozhodnutí 12. 11. 2026).
- Film v celku 11 (cesta 10): zapsaný v `docs/plany/stredovek.md`; filmy celků 12 až 15 podle rozhodnutí 28. 11. 2026.
- VoiceOver s autorem: jako u herna-v1 a denik-v2, při první příležitosti s autorem u Macu.
