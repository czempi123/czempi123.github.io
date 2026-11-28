# Rozhodnutí

Zásadní rozhodnutí projektu, nejnovější nahoře. Každé má datum, rozhodnutí a stručný důvod. Změna rozhodnutí se zapisuje jako nový záznam, starý zůstává.

Starší záznamy (29. 9. – 3. 10. 2026: základ projektu a celky 1 až 3) jsou v `docs/archiv/rozhodnuti-2026-09-29-az-2026-10-03.md`. Co z nich platí pořád, drží `CLAUDE.md`, `docs/styl.md`, `docs/design.md`, `docs/pouceni.md` a skilly.

## 28. 11. 2026: Filmy po zkoušce film-0 (Uzavření)

| Rozhodnutí | Důvod |
| --- | --- |
| **Autor 28. 11. 2026 před plánem `uklid-v1`: „schvaluji“.** `film-0` je sloučená do `main` (lokálně; push na GitHub čeká na pokyn autora). Konflikty sloučení se `sokrates-opravy` byly jen v `docs/plan-vetve.md` a v tomto souboru: zůstaly záznamy obou větví | Sloučení smí rozhodnout jen autor (`CLAUDE.md` › Git) |
| **Odpovědi autora v Po R2 (28. 11. 2026) zůstaly prázdné.** Otázka 1 kritéria (pustit znovu, ukázat kamarádovi) se proto bere z revize R2 (Zásada aktivit, bod 4: „spíš ano“); otázka 2 je souhlas s doporučením (část 2 `QkHUZwcoXDY` přepne autor v YouTube Studiu na Neveřejné); u otázky 3 nestojí „schvaluji“, takže `film-0` čeká na sloučení | Pravidlo plánu: prázdná odpověď znamená souhlas s doporučením, u otázky 1 rozhodnutí podle revize; sloučení a GitHub jen se slovem autora (`CLAUDE.md` › Git) |
| **Kritérium (oddíl 6 plánu `film-0`): pět ano.** 1 spíš ano (revize), 2 ano, 3 ano po opravě konce videa, 4 ano, 5 ano. **Minutový film dostane každý celek**, jako hotový formát blok Video | Video nese ticho, pohyb a pauzu mezi částmi, které text nenese; prostor na zamyšlení je skutečná otázka; Video slovy dává totéž bez videa; další film nepotřebuje kód (revize `docs/revize/film-0-r2-2026-11-28.md`) |
| Podoba filmu v celku: **dvě části s prostorem na zamyšlení** (scéna do zvratu, otázka, tipy a vlastní slova, rozuzlení). Jedna část bez prostoru jen u filmů osobností na profilech (`docs/plany/filmy-osobnosti.md`) | Zásada aktivit: film nesmí nechat studenta jen dívat se; čin mezi částmi je to, co z filmu dělá aktivitu |
| Scénu filmu každého celku vybírá autor z návrhů a scénář píše s Claudem; teprve pak se video zadá (pravidlo filmů osobností z 26. 11. 2026). Návrhy scén celků 12 až 15 jsou v `docs/plany/stredovek.md` › Rozpis aktivit; podklady celku (P6) je smějí změnit | Styl filmu má odpovídat energii scény, ne jednotné sérii (autor, 26. 11. 2026) |
| Pokračování (část 2) každého filmu patří na kanál jako neveřejné; blok zavře přehrávač, když video dohraje (zprávy přehrávače, `src/lib/video.ts`) | Veřejné pokračování nabídne YouTube na konci části 1 mezi „Dalšími videi“ (revize R2, nález 1) |
| **Kdyby autor u otázky 1 odpověděl ne**, platí třetí větev kritéria: blok Video zůstane v dílně jako ukázka a minutový film z katalogu aktivit vypadne. Zapíše se jako nový záznam | Otázka 1 je podle plánu nejdůležitější a smí ji rozhodnout jen autor |

## 28. 11. 2026: Uzavření větve sokrates-opravy

| Rozhodnutí | Důvod |
| --- | --- |
| Odkryj s prázdným polem má vedlejší tlačítko „Odklopit bez odpovědi“; po prvním znaku je hlavní tlačítko s původním textem. Platí pro všechny bloky Odkryj | Autor schválil návrh z kroku O; revize ho četla jako pokyn bez výčitky |
| Kdo žil dřív? stojí na všech devíti portrétech nad Dobou a lidmi, i na Senekově stránce hned pod řádkem s Linkou bezpečí | Autor: nechat podle doporučení; stejné místo na všech portrétech |
| `NejdrivSam.svelte` zůstává v repozitáři, i když ho nic nepoužívá | Autor: nechat; smazání smí rozhodnout jen on |

## 28. 11. 2026: Blok Video postavený (film-0 K3)

| Rozhodnutí | Důvod |
| --- | --- |
| **Autor (28. 11. 2026):** videa zůstávají veřejná a se svými názvy; mezi částmi čtyři tipy klepnutím a pole „Nebo vlastními slovy“; kód scény smazaný, zůstává pod značkou `film-0-scena` (61ba74f) | Odpovědi 1 až 4 v `docs/plany/film-0.md` › Blok Video |
| Odhad (tip, vlastní slova, nebo obojí) je jeden zápis v deníku (`augustin-hrusky`, druh `video`); stav bloku `{ tip, odhad, videl2 }` | Plán počítal s `{ tip, odhad }`; `videl2` drží zpětnou vazbu a citát pod částí 2 i po obnovení, když už je student viděl |
| Zpětná vazba tipu a Augustinova věta se pod částí 2 ukážou až po jejím otevření (klepnutí na přehrávač nebo Pokračování slovy), ne hned po uložení odhadu | Zpětná vazba cituje rozuzlení; „Nic neodkrývej dřív, než se student rozhodne“ (`atlas-komponenta`) platí i pro to, co ještě neviděl |
| Odhad se upravuje pod částí 2 (Upravit odhad); prostor na zamyšlení nad částí 2 po uložení zmizí | Jedno místo na psaní; dvě pole se stejným obsahem nad sebou by se rozcházela |
| Náhledy jsou vlastní snímky z videí v `public/video/` zapsané jako obrázky v `zdroje.yaml › obrazky` (autor, licence CC BY-NC-SA 4.0 jako obsah atlasu, odkaz na video) a patří do Pramenů stránky; licence stojí i na konci přepisu každé části, protože dílna Prameny nemá; blok Video bere prameny i náhledy i na profilu | Obrázky jen s licencí zapsanou u obrázku (`CLAUDE.md`); filmy osobností budou na profilech |
| Kvalita JPEG náhledů 25 a 16 (sips): zrno dřevorytu je jemné a při vyšší kvalitě se do 120 kB nevešlo | Limit 120 kB ze zadání; v 1280 × 720 je rozdíl vidět jen při zvětšení |

## 26. 11. 2026: Blok Video místo scény v kódu (film-0, po R)

| Rozhodnutí | Důvod |
| --- | --- |
| **Autor:** prvek tvoří dvě vlastní videa z kanálu YouTube: nejdřív část 1, pak prostor na zamyšlení s otázkou „Proč to udělali?“, pak část 2 jako rozuzlení. Scéna v kódu (`Film.svelte`, `FilmHrusky.svelte`), čtyři možnosti se zpětnou vazbou a věta za kluka se nepoužijí | Autor po revizi R: „To, co máš nyní nepoužijeme. Max to proč to udělali můžeme použít jako odrazový můstek.“ Mění záznam „scéna v kódu zůstává hlavní podobou“ (26. 11. 2026, K2) |
| Přehrávač až po klepnutí na vlastní náhled, do té doby žádný požadavek na YouTube, Google ani `ytimg.com`; `youtube-nocookie.com`, celá obrazovka povolená; část 2 až po odhadu studenta | Soukromí a pravidlo, že atlas nic nenačítá zvenku bez činu studenta; revize R, nálezy 2 až 5 |
| Pod každou částí Video slovy (co je vidět, titulky, citát s údajem) | Video neumí čtečku, tmavý režim ani omezený pohyb a ve škole může být YouTube blokovaný; přepis nese totéž textem |
| Blok Video slouží i filmům osobností (jedna část bez prostoru na zamyšlení) | Přehrávač měl postavit krok V; staví ho K3 pro oba plány |
| Krok O a V se ruší, místo nich K3 a krátká revize R2 | Nálezy 1 a 8 až 10 se týkaly scény, nálezy 2 až 5 přešly do K3 |

## 26. 11. 2026: Scéna Augustinových hrušek a vlastní video na YouTube (film-0 K2)

| Rozhodnutí | Důvod |
| --- | --- |
| **Autor:** vlastní video vyrobené pro atlas smí být na autorově kanálu YouTube a atlas ho smí nabídnout; mění se tím řádek „video jako soubor ne, ani jako doplněk“ z měření níž, ne pravidlo o souborech v repozitáři | Pravidlo „žádné cizí video“ míří na dlouhá cizí videa, ne na krátké filmy, které vzniknou pro atlas; YouTube unese velikost, kterou GitHub Pages neunesou |
| Video je doplněk scény v kódu, ne náhrada: přehrávač se načte až po klepnutí (do té doby žádný požadavek na YouTube), z `youtube-nocookie.com`, část 2 až po volbě; návrh kroku V v `docs/plany/film-0.md` › Video na YouTube | Scéna nese tmavý režim, omezený pohyb, čtečku a volbu uprostřed; student bez klepnutí YouTube nepotká a soukromí zůstává jako dosud |
| Klidný obraz před Pustit film a obraz po Zastavit ukazují konec pohybu záběru; Pokračovat pustí pohyb záběru znovu | Stejné pravidlo jako u kreseb (`docs/pouceni.md` › Technika): kdo zastaví hned, viděl by prázdnou ulici; omezený pohyb ukazuje totéž |
| Hrušeň je jedna kresba pro záběry 2, 4, 7 a stín v 8; barvu období nese jen hruška, v záběru 8 žádná | Režie převzatá z videa: student pozná tentýž strom, kterému ubývá plodů, a pod otázkou zůstane jediná barevná věc |

## 26. 11. 2026: Video Augustinových hrušek proti scéně v kódu (film-0, měření)

| Rozhodnutí | Důvod |
| --- | --- |
| Do atlasu jde jen scéna v kódu (`FilmHrusky.svelte` na rámu `Film.svelte`); video jako soubor ne, ani jako doplněk vedle scény | Změřené video (Lemo-Opuscar, dřevoryt, dvě části) má 111 MB proti 6,5 kB gzip ostrovu, 17× víc než celé `public/`; titulky v obraze vyjdou na telefonu asi na 11 px; neumí tmavý režim, omezený pohyb ani čtečku; oprava textu je nový render. Podrobnosti v `docs/plany/film-0.md` › 1. Formát |
| Video zůstává v `Claude outputs/film-0-video/` jako autorův materiál, ne v repozitáři ani na GitHub Pages | Soubory přes 50 MB by repozitář trvale zvětšily; autor si video může pustit ve třídě z vlastního počítače mimo atlas |
| Zvuk filmu dál čeká (rozhodnutí 12. 11. 2026 platí) | Video ukázalo, kolik zvuk filmu dá (ticho na holém stromě, dopad poslední hrušky), ale atlas zvuk zatím nemá a otázka patří k Poslechni si |
| Z videa si K2 smí vzít režii, ne vzhled: hrušeň jako tentýž strom ve 2, 4 a 7, kterému ubývá plodů, a jediná barevná hruška na zemi pod otázkou | Obojí funguje v koláži beze změny rámu a drží pravidlo „barvu období nese jedna věc“ |
| Měření videa Playwrightem (`recordVideo`) v K2 odpadá | O souboru je rozhodnuto skutečným videem; K2 zapíše jen velikost sestaveného ostrovu |

## 25. 11. 2026: Rám minutového filmu (film-0 K1)

| Rozhodnutí | Důvod |
| --- | --- |
| Film je blok z YAML (`druh: film`, `BlokFilm`), rám `ostrovy/Film.svelte` dostane scénu snippetem `scena(zaber, pohyb)`; obal `bloky/Film.astro` vybírá ostrov scény podle id (`<Film id="…" />`) | Astro neumí hydratovat komponentu vybranou za běhu; jeden řádek v MDX zůstane a nový film přidá jen ostrov a řádek v obalu |
| Citát filmu má tvar `Citat` bez `id` a `oCem`, vždy `bezOsoby: true`; pramen citátu musí být i ve `zdroje` filmu (schéma), existenci pramenů hlídá `kontrolaFilmu` v `src/lib/kontroly.ts` | Augustin zatím v datech není (plán › Otázky, bod 1); Prameny stránky se skládají ze `zdroje` bloku |
| Otázka zastavení se ukáže, až k ní student dojde: přehráním záběru do konce, nebo tlačítkem Další záběr na tom záběru (přeskočí na otázku); ne už po načtení | Zkušební film má zastavení hned za prvním záběrem; „film stojí na záběru zastavení“ by otázku ukázal dřív, než student cokoli viděl |
| Při omezeném pohybu je hlavní tlačítko Projít film / Další záběr (za Předchozím), Pustit ani K nejsou | Film nic nepřehrává (plán › 3); dvě tlačítka Další by stála vedle sebe |
| Titulky všech odemčených záběrů leží v jedné buňce mřížky, vidět je jen aktuální | Výška pod plátnem drží nejdelší text, ovládání při listování neposkakuje pod prstem |
| Rám nese i třídu `kresba` a stav `kresba--bezi` | Barvy koláže (`k-list`, `k-pp`, `k-stin`…) a pauza `k-hybe` z `global.css` platí pro film beze změny; rám navíc zastaví všechny animace v plátně |
| Volba ve filmu se potvrzuje „Tohle si myslím“, ne „Tohle je můj tah“ | Otázka „Proč to udělali?“ je odhad, ne tah; průchod cest (`odpovez`) by navíc film zaměnil s Volbou |

## 22. 11. 2026: Vystřižené citáty (denik-v2 K4)

| Rozhodnutí | Důvod |
| --- | --- |
| Nůžky má každý citát ze `zdroje.yaml`, který student vidí celý: list i kompaktní citát (`Citat.astro`), den týdne, rub Kdo to řekl?, hotový Doplň citát, hlasy her po zapsání, původ v Pravý, nebo podvržený? po verdiktu. Všude stejná značka `ui/Nuzky.svelte` s `data-vystrihnout`; stav a uložení řeší jeden skript `src/scripts/vystrihnout.ts`, který nůžky z ostrovů najde pozorovatelem změn | Plán › 3; jedno místo logiky, ostrov jen vykreslí tlačítko až po odkrytí |
| Bez nůžek zůstává líc Kdo to řekl?, ústřižek Pravého, souhrn série, vysvětlení a kartička Co ti zůstalo?, kartička citátu a Prameny | Líc a ústřižek by prozradily odpověď; v kvízu je citát součást věty vysvětlení; ostatní jsou už ve sbírce, nebo nejsou znění |
| V kapitole deníku nemá výstřižek pásku, na stránce Moje sbírka jen první (nejnovější) | Páska v deníku patří Návratu (design-v2, R); pravidlo střídmosti: nejvýš jedna na obrazovce telefonu |
| Papír výstřižku má barvu období stránky, odkud student citát vystřihl (jako kapitoly deníku), ne období autora | Výstřižek nese i odkaz zpět na tu stránku; citát ze stránky otázky je bez období |
| Poznámka „Proč sis ho vystřihl?“ se otevře tlačítkem (Enter uloží, Escape zruší), nejvýš 200 znaků | Stále otevřená pole by ze sbírky udělala formulář |
| Plná sbírka (300): nůžky nic nevystřihnou a pod citátem řeknou proč s odkazem na Moje sbírka; věta zmizí, jakmile se místo uvolní | Plán › 3 Limit; tichý výpadek nejstaršího zrušil už K1 |
| Tisk sbírky: lístky po dvou na A4, čárkovaný střih místo stínu a papíru období, poznámka perem v barvě, bez lišt, drobečků, pásky a tlačítek (`html[data-tisk='sbirka']`); žádné `@page` | Tiskárna šetří barvu; `@page` by platilo i pro tisk Moje filozofie |

## 22. 11. 2026: Kartičky v deníku (denik-v2 K3)

| Rozhodnutí | Důvod |
| --- | --- |
| Hromádka na dnes si pamatuje, které kartičky student dostal (`bloky['karticky/dnes']`); obnovení stránky nerozdá novou pětku, vyndaná kartička se do pětky počítá dál. Menší hromádka (víc nebylo na řadě) se doplní kartičkou přidanou během dne | Pětka je strop na den, ne na jedno otevření stránky; tlačítko obnovit by jinak bylo nekonečné Ještě pět |
| Do kartiček má zápis jen s vlastními slovy studenta: odpověď, pravidlo, sebehodnocení, důvod volby („Proč:“), důvod ve Sporu. Volba bez důvodu, Změň jednu věc a Roztřiď (jen volby a karty) ho nemají (`zapisSTextem`) | Plán: ne u Volby bez důvodu (otázka na bolestnou chvíli); kartička bez vlastních slov by se ptala na volbu, ne na myšlenku |
| Kartička z vlastního zápisu má Vím a Zopakuj si jako ostatní | Otázka 2 pro autora zůstala bez odpovědi = souhlas s doporučením |
| Tečka na ikoně Deníku svítí dál jen pro Návrat | Otázka 1 pro autora zůstala bez odpovědi = souhlas s doporučením |
| Na stránku deníku jdou z kvízu jen id, podnět (případ hlasů téže otázky jednou), zadání, text správné možnosti, vysvětlení a odkaz zpět; z pojmů název, vysvětlení, příklad a místa výskytů (`src/components/denik/_karticky-data.ts`) | Celý katalog kvízu má 77 kB; data kartiček asi 57 kB JSON |

## 21. 11. 2026: Opravy po revizi větve herna-v1 (O)

| Rozhodnutí | Důvod |
| --- | --- |
| Seřaď na ose ukazuje napovědu pod jménem od začátku (z YAML, jinak první věta `proc`); „zkus to jinak“ jmenuje obrácenou dvojici | Revize R: student měl jen jména a roky stály o obrazovku výš; autor (Po R, otázka 1) souhlas |
| Šňůra visí vodorovně až od 860 px rámu; v čtenářském sloupci stránky (680 px) svisle | Pět karet s napovědou vedle sebe mělo po 109 px šířky, šest až sedm řádků dělených slov; svisle se napovědy čtou jako věty |
| Citát má nepovinné pole `oCem`; rub Kdo to řekl? z dat ho ukáže nad vztahem a vybraný citát bez něj zastaví sestavení. Nabídka citátů se podle `oCem` nefiltruje | Filtr by přeskládal půlku medailonků (citáty všech kandidátů jdou do `pouzite`) a Aristotelés by zůstal bez hry; kontrola při sestavení drží týž požadavek bez přeskládání |
| Tipni si na stránce osoby jen z četby přes lidský život; dlouhý život vypadl | Revize R: kvíz o letech bez vztahu. Řada se tím přeskládala u Chairefónta až Aspasie a Zénón z Eleje s Démokritem mají vedle sebe dvě Kdo to řekl? (jinou hru jim data nedají) |
| Parmenidés má zase Kdo žil dřív? se Sókratem | Revize R a autor (otázka 4): Sókratova věta o soudci s Parmenidem nesouvisí |
| Kdo by to řekl? na otázce 1: v lístku Diogenés s D. L. VI, 58 (nový citát `dl-vi-58-osli`), Antisthenés jen mezi možnostmi; Aristotelés s větou, že stud patří jen ke špatnému činu, který člověk udělal sám (EN IV, 9, 1128b21–29) | Revize R a autor (otázka 2); obojí ověřeno na Perseu (Hicks, Rackham) |
| Pravý, nebo podvržený? v cestě 1: Prótagorás „Člověk je měřítkem všech věcí.“ (připsání `clovek-meritkem`, druh pravý) místo Marca | Revize R a autor (otázka 3); citát tak stojí v cestě 1 v kroku 5 a ve hře, třetí výskyt je profil Prótagory |
| VoiceOver s autorem se přesouvá do Uzavření | Autorův Mac se během O odpojil; postup zůstává v plánu (Po R) |

## 21. 11. 2026: Přídavky herny v antice, Do hodiny ve všech cestách, hry v profilech (herna-v1 T)

| Rozhodnutí | Důvod |
| --- | --- |
| Na stránce období a otázky stojí hra ve frontmatteru (`hra: <id>`) a šablona ji dá pod Lidé a směry, resp. pod Proč to tak viděli (`HraStranky.astro`); katalog hodin ji zná jako zastavení na konci toho oddílu | Text MDX těch stránek je jen úvodní scéna: hra by stála nad lidmi, které student na stránce ještě nepotkal, a na stránce otázky dokonce před Tvým prvním názorem |
| Doplň citát není na konci kapitoly Soud, ale na konci kapitoly Muž z agory (Menón 98a) | Soud cituje 36a, 36d a 38a (38a i jako motto) a jediná další věta ze soudu, Obrana 35c i se třemi syny, nese stránku klamů, na kterou vede Kam dál cesty 1 |
| Najdi slabé místo není v cestě 8, ale v cestě Kolik je dost?, krok 6 (Epikúrův argument o bohatství, Hlavní myšlenky 15 a VS 68) | V cestě 8 už týž Epikúrův argument napadá Slož argument i Odkryj (krok 3) a zrcadlo s Nagelovou námitkou (krok 4): třetí škrtání by opakovalo scénu |
| Pravý, nebo podvržený? stojí v posledním kroku cesty 1 před Závěrem cesty, s Kam dál na pravidlo | Za závěrem by hra držela krok nedokončený i s napsaným pravidlem (lišta, pahýl lístku); jako poslední nový případ před pravidlem dává smysl i obsahem |
| Hry z dat v profilech jen u Aristotela, Parmenida a Epiktéta (`bez="kde"`); ostatní profily mají dál Kdo žil dřív? | Výpis výběru pro všechny profily: u Platóna by Kde to bylo? zkoušelo kapitolu Třikrát do Syrákús a Kdo to řekl? by stálo vedle stejné hry u Aristotela; Seneca končí kapitolou o smrti s řádkem pomoci; Prótagorás by se ptal na Thurioi, které profil nezmiňuje; Hérakleitos, Diogenés a Epikúros by dostali větu, která s jejich myšlenkou nesouvisí nebo nese příběh někoho jiného; Sókratés má nově Doplň citát |
| Profil s hrou bere citáty až po medailoncích, citát z vlastního textu na kartu nejde a autor díla (Platón u Sókratovy věty) mezi razítka nejde | Medailonky mají tytéž karty jako po K4 (ověřeno výpisem) a hra nezkouší, co student o obrazovku výš četl |
| Štítek času cest 1 a 6 je 17 a 21 minut (bylo 14 a 19) | Přepočet skriptem `scripts/slova-cesta.mjs` po přidání bloku; čas cesty 1 zahrnuje i sebehodnocení z K5 |

## 19. 11. 2026: Do hodiny, sebehodnocení, Argumentační klamy a manipulace (herna-v1 K5)

| Rozhodnutí | Důvod |
| --- | --- |
| Karta Do hodiny má vlastní kolekci `src/content/do-hodiny/<slug cesty>.yaml` (dvě pole: `dvojice`, `trida`), ne druh v kolekci bloků; do posledního kroku ji vloží jeden řádek `<DoHodiny />` a id je `cestaN-do-hodiny` | Zadání chce YAML k cestě; karta není blok pro studenta (nemá stav, deník ani rám aktivity), a v unii bloků by ji musel znát každý kód, který bloky prochází |
| Karta je na stránce skrytá přes `display: none` a vidí ji jen promítání (`html.promitani`); není v hledání ani ve slovech cesty. V přípravě hodiny je to zastavení „Do hodiny“ s názvem otázky pro třídu a s otázkou do dvojice pod ním, v tisku taky | Student ji vidět nemá; učitel ji potřebuje číst, když hodinu skládá, a třída na plátně |
| Sebehodnocení vkládá obal Závěru cesty (`bloky/ZaverCesty.astro`), takže ho mají všechny cesty bez úpravy textu; závěr je ve všech deseti cestách poslední v textu kroku, karta Stoického týdne zůstává pod sebehodnocením | Odpověď 6 před P6: jedna komponenta za Závěrem cesty; vložení do šablony kroku by ho posunulo pod kartu týdne |
| Otázky sebehodnocení jsou „Co už umím“ a „Co mi ještě není jasné“, nadpis „Kam tě cesta dovedla?“ | Zadání znělo „v čem si jistý nejsem“; texty atlasu nenesou rod studenta, a tak je druhá otázka bez rodu se stejným smyslem |
| Sebehodnocení jsou dva samostatné zápisy deníku (`<slug>-umim`, `<slug>-nejsem`, druh `sebehodnoceni`) s odkazem na kotvu pod závěrem; Moje filozofie je ukáže u velké otázky cesty pod Na začátku × Teď, zápisník u cesty | Prázdné pole zápis smaže; nic se nesčítá ani nehodnotí. Dva zápisy se dají smazat a číst každý zvlášť |
| Stránka Argumentační klamy a manipulace je úvod oddílu (`src/content/uvody/argumentacni-klamy.mdx`, `/argumentacni-klamy/`) se scénou z Euthydéma, třemi oddíly (Triky na lidi, Triky s myšlenkou, Věta s cizím jménem), deseti klamy a závěrem; Najdi slabé místo stojí za prvním oddílem, Pravý, nebo podvržený? za třetím | Odpověď 7 před P6; bloky uprostřed, každý u klamů, které cvičí (autorita a většina; podvržený citát) |
| U klamů autority a většiny stojí v textu jen vyprávění, citáty Cicerona, Sókrata z Gorgia a Kritóna přinese až blok Najdi slabé místo | Tentýž citát dvakrát na jedné stránce by se četl jako opakování a blok by prozradil, kdo co škrtl |
| Z Otázek vede na stránku druhý lístek vedle Co je filozofie?, z cesty 1 řádek v Kam dál přehledu z nového pole `kamDal` ve frontmatteru cesty | Text cesty se nemění (odpověď 7) |
| Otisk razítka „neřekl to“ jde na telefonu přes roh ústřižku jen o 2 px (dřív 12 px) | Na 390 px vystrčil stránku o pixel do strany, i v dílně od K3 |

## 17. 11. 2026: Stránky osob a mapa (herna-v1 K4)

| Rozhodnutí | Důvod |
| --- | --- |
| Malou hru vybírá atlas jen pro medailonky; profily a portréty mají dál svou ručně napsanou Kdo žil dřív? v MDX a výběr ji bere jako pevnou, medailonky kolem se jí vyhnou | Hotový text se nepřepisuje (plán po auditu, fáze 5); dvojice v profilech jsou vybrané ručně a hlídají je testy profilů. Thalés vedle Hérakleita má Kdo žil dřív? taky, protože jinou hru data nedají |
| Výběr počítá celou řadu stránek naráz (nejlevnější cesta se sousedy různými) se silou kandidáta z dat a semínkem z id; Kdo žil dřív? je záloha se silou 1 | Hladový výběr stránku po stránce se zasekl na třech sousedech, kteří mají jen Kdo to řekl? a Kdo žil dřív?; řada naráz dá 9, 9, 9 a 7 her každého druhu |
| Kdo to řekl? na medailonku nese větu člověka, se kterým měl ten ze stránky vztah, ne jeho vlastní; rub nahoře řekne vztah z dat („Theofrastos se učil u Aristotela.“) | Vlastní věta na vlastní stránce by byla hádání jména (Pointa není paměť) a medailonky vlastní citáty skoro nemají. Přednost mají citáty, které atlas už použil samostatně (hlasy otázek, pak citáty v textu); citát se jménem, s vypuštěným místem nebo delší než 25 slov na kartu nejde a na dvou stránkách se neopakuje |
| Tipni si z dlouhého života páruje osobu se známým člověkem narozeným později, se kterým žila aspoň dvacet let zároveň (Gorgiás a Diogenés) | Překryv o rok by s roky „asi“ byl past (poučení z Kdo žil dřív?) |
| Místa dostala v datech 6. pád (`kde` v `mista.yaml`, všech 55) | Věty her a výprav se skládají z dat („Musonius Rufus se narodil ve Volsiniích.“); ruční text by se s daty rozešel |
| Výpravy jsou v `src/data/vypravy.yaml` (otázky z P6), odpověď skládají data (pobyt, rodiště) a YAML smí přidat jednu ověřenou větu; splněná výprava zůstane splněná (localStorage `atlas-vypravy`) a lístek se ukazuje i v celé mapě, dokud není vybraný jiný člověk | Odpověď z dat nemůže tvrdit něco jiného než mapa; lístek nad kartou cizího člověka by kartu odsunul a míchal dvě věci |
| Přehrát období je u pásu: Přehrát období, během běhu Zastavit, po zastavení Pokračovat a skoky o deset let zpět a dál; při omezeném pohybu a v Klidném režimu jen skoky. Na telefonu jen značky (název pro čtečku), cíl 44 px kolem pilulky 32 px | Zadání: po zastavení totéž co při omezeném pohybu. Pás na telefonu je úzký; pilulka drží výšku tlačítka Přehled |
| Trasy na mini mapě: oblouk vpravo ve směru cesty (tam a zpět na dvou stranách), opakovaná cesta jeden oblouk s více roky, rok jen kde se nepotká s popisky; oblouk bez místa pro rok zůstane bez roku | Rok příchodu stojí i v řádku role u místa, takže vynechaný rok nic neschová |
| Styly komponent jsou vždy v souborech (`inlineStylesheets: 'never'`) a skript fokusu nad lištou je modul | Stránky osob nesly v `<style>` asi 13 kB, které se opakovaly (písma, mini mapa, Kam dál, Prameny); medailonek klesl z 68,6 na 60,5 kB HTML. Stránka teď načítá víc souborů CSS (medailonek 11 místo 4), které si prohlížeč uloží |

## 17. 11. 2026: Páry, Pravý, nebo podvržený?, Najdi slabé místo, Kdo by to řekl? (herna-v1 K3)

| Rozhodnutí | Důvod |
| --- | --- |
| Páry ukazují pod pojmem první větu jeho vysvětlení z kolekce `pojmy`; pár vedle dostane větu, co situace ukazuje, bez jména pojmu | Pointa není paměť: student hledá situaci podle významu, ne podle slova, které si pamatuje; jméno pojmu ve „zkus to jinak“ by pár prozradilo |
| Páry hodnotí každý pár hned (správný se zamkne s čarou, vedle se ukáže čárkovaně s lístkem); po třech párech vedle Ukázat páry | Zadání chce „zkus to jinak“ u páru, který nesedí; hodnocení až po všech by nevědělo, ke kterému páru větu říct. Tři pokusy jako Seřaď na ose |
| Výběr ze seznamu u pojmu se ukáže jen při ovládání klávesnicí (`data-klavesnice` na ploše, sundá ho ukazatel) | Myši a prstu by řádek se seznamem při klepnutí na pojem roztáhl lístek a situace by uskočily; `:focus-visible` po programovém fokusu Chromium nedává, tak rozhoduje poslední klávesa |
| Pravý, nebo podvržený? má jeden otisk na ústřižek a pak původ (bez „zkus to jinak“), jako Kde to bylo? | Druhý pokus u dvou razítek je jen druhé razítko; podstatné je, odkud věta je a jak si ji ověřit |
| Oprava stojí jako proužek přímo na ústřižku a v souhrnu u každé věty; titulek lístku řekne podle druhu záznamu „Takhle to neřekl.“, „Napsal opak.“, „Neřekl to. Je to věta jiného autora.“ | Zadání: podvržená věta nikdy nestojí bez opravy na téže obrazovce; na telefonu by lístek mohl být pod ohybem |
| Pod ústřižkem razítko člověka, kterému se věta připisuje, s první větou `proc` | Student uvažuje, jestli věta sedí k tomu, čím se ten člověk zabýval; u „Vím, že nic nevím“ tak uvidí, že myšlenka je Sókratova, slova ne |
| Najdi slabé místo ukáže hlasy až po zápisu, ne po škrtu; u volby „drží mi“ zastánce a kdo by argument napadl | Nic se neodkrývá dřív, než se student rozhodne (pouceni, Bloky); každá odpověď má zastánce |
| Hlasy proti stoickému argumentu v dílně jsou Aristotelovy a říkají, kdo by větu škrtl, ne že s Epiktétem vedl spor | Aristotelés žil před stoiky; spojovací věta netvrdí spor, který nebyl |
| Linky listu nese každá věta (`--radek` 2,45 × `--fs-text`), ne celý list | Linky přes celý list neseděly pod řádky textu na žádné šířce; řádek 2,45 em je zároveň cíl aspoň 44 px |
| Kdo by to řekl? zapíše do deníku „Můj výběr: … Proč: …“ a lístek začíná „Tvůj výběr“, pak „Atlas by vybral…“ a „Kdo by větu odmítl“; žádné „sedí“ | Názorový formát nemá správnou odpověď; zápis i škrt („Škrtám větu…“) jsou bez rodu |
| Nadtitulky názorových formátů: „Tvůj škrt“ (Najdi slabé místo) a „Dnešní věta“ (Kdo by to řekl?); znalostní Páry a Pravý, nebo podvržený? mají „Hra“ | Zadání: názorové formáty mají vlastní slovo; obě slova říkají, co student drží v ruce |

## 17. 11. 2026: Pointa není paměť, Tipni si, Kde to bylo?, Doplň citát (herna-v1 K2)

| Rozhodnutí | Důvod |
| --- | --- |
| Kdo to řekl? ukazuje u razítka první větu `proc` z dat a pokyn „Nemusíš to vědět: hledej, čí myšlence věta sedí.“; věta, která citát opisuje (dva společné kořeny za sebou), zastaví sestavení | Zásada Pointa není paměť (autor, 17. 11. 2026); Démokritova věta `proc` je skoro citát, hádalo by se podle stejných slov |
| Seřaď na ose ukáže po správném pořadí mezi sousedy vztah z dat, jinak „mohli se potkat“; kdo žil v jiné tradici, jen „žili ve stejné době“ | Odkrytí má říct, kdo na koho navázal; u Konfucia by „mohli se potkat“ tvrdilo víc, než víme, a „nevěděli o sobě“ taky |
| Pětice v dílně je řetěz Sókratés, Antisthenés, Diogenés, Kratés, Zénón z Kitia (čtyři vztahy učitel a žák, jeden tradovaný); Konfucius z dílny vypadl | Zadání K2: řetěz vlivu z podkladů, aspoň dva vztahy na šňůře |
| Tipni si odhaduje v lidských životech (75 let, jako Dva životy), 0 znamená „mohli se potkat“; „sedí“ u současníků jen 0, jinak nejvýš o život nebo čtvrtinu vedle; po dvou odhadech Ukázat, jak to bylo | Roky nejsou učivo; mez větší než nejistota „asi“ (pouceni); „zkus to jinak“ jen tam, kde jde zkusit znovu |
| Kde to bylo? je jeden tah: klepnutí rovnou odkryje místo, vzdálenost slovem a větu z dat o pobytu; „sedí“ do 250 km, bez „zkus to jinak“ | Zadání K2 (vzdálenost jen slovem, bez bodů); pointa je, proč tam člověk byl, ne druhý pokus o bod |
| Doplň citát nechá záměnu v mezeře, dokud ji student nevymění, a po správném slově ukáže, co by tvrdily všechny záměny | Nejde o to trefit slovo: rozdíl v myšlence je to, co si student odnese; nic se neodkryje dřív, než sám zvolí |

## 17. 11. 2026: Herní jádro, Seřaď na ose a Kdo to řekl? (herna-v1 K1)

| Rozhodnutí | Důvod |
| --- | --- |
| Hry herny mají nadtitulek „Hra“ a pod ním název formátu; obsah v YAML (druhy `serad`, `kdo-rekl`) | Rodina aktivit nad rámem je u všech bloků slovo, ne název; formát pak student pozná podle názvu a autor ho v YAML může přepsat |
| Zamíchání se semínkem z id bloku (a citátu), počítané stejně při sestavení i po hydrataci; Seřaď na ose nikdy nezačne hotové a nejvýš polovina dvojic na začátku sedí | Stejné pořadí po obnovení stránky (plán, K1); náhodná změna by šla proti zákazu automaticky se měnících prvků |
| Po špatné kontrole Seřaď na ose ukáže značky u všech dvojic (✓ sedí, ⇄ obráceně) a větu o první obrácené dvojici; Zkontrolovat čeká na změnu pořadí; Ukázat pořadí po třech kontrolách | Zadání K1 („které dvojice sedí“); kontrola bez změny by jen přidávala pokusy |
| Kdo to řekl? ukládá jen tipy a běžící kartu; zkusené razítko zůstane zakázané, karta se otočí až po trefě | Znalostní hra bez bodů: do deníku jen stav (plán, Co platí); nic se neodkryje dřív, než student sám trefí |
| Herní pohyb (rozdání, otočení, otisk) v Klidném režimu stojí na konci, i když jiný pohyb bloků po činu studenta v něm zůstává | Zadání K1 a plán (Co platí: omezený pohyb a Klidný režim vypnou zamíchání i otočení) |

## 15. 11. 2026: Pojmy (design-v2 P)

Odpovědi po K7b byly prázdné, tedy souhlas s doporučeními (trasy v mini mapě ne teď, zapsané v `docs/navraty.md`). Podklady `docs/podklady/pojmy-antika.md`.

| Rozhodnutí | Důvod |
| --- | --- |
| Pojmy nesou česká slova, která student v textu opravdu čte (klid, štěstí, neovládnutí, protipříklad, rozum); řecké slovo (ataraxia, eudaimonia, akrasia, elenchos, logos) je v původu a v tvarech pro hledání | Řecké termíny v textech antiky nestojí ani jednou; hotové texty se teď nemění (12. 11. 2026) |
| 26 pojmů, vyznačených 57krát na 31 stránce; jen první výskyt na stránce, nejvýš jeden pojem v odstavci, ne v nadpisu, odkazu, citátu, bloku ani v obsahu ostrovu; kde stránka slovo vykládá sama, nevyznačuje se | Zadání P; lístek vedle výkladu by ho jen opakoval |
| Pojem je tlačítko s popisem (aria-describedby), ne odkaz; na stránku pojmu vede „Celý pojem“ ve vysvětlení | Čtečka slyší slovo a vysvětlení hned, bez odchodu ze stránky |
| Poznámka na okraji stojí od 1100 px tam, kde vedle listu zbývá aspoň 190 px; překážky jsou všechno, co do okraje zasahuje (citát rukou na okraji, širší blok, další kapitola); co se vedle svého odstavce nevejde, zůstane lístkem po klepnutí | Plátno a bod 6 (okraj žije); poznámka smí pokračovat podél aktivity pod listem, protože ta do okraje nesahá |
| Komponenta je Astro se sdíleným skriptem (`src/scripts/pojmy.ts`), ne ostrov ve Svelte | Pojem stojí uprostřed věty v MDX; ostrov by na každé stránce přidal hydrataci kvůli jednomu tlačítku |
| Stránka pojmu je šablona z dat (oddíly Odkud je slovo, U koho co, Ze života, Kde v atlasu stojí, Prameny); seznam `/pojmy/` vede z patičky každé stránky | Zadání P; patička je na všech stránkách, Otázky by vedly jen odtud |
| Pagefind dostal české tvary v neviditelném odstavci uvnitř `main` (`hidden`, `aria-hidden`, váha 3): u osob 2., 3. a 7. pád ze `jmeno2`, u pojmů tvary z dat | Pagefind češtinu neskloňuje; meta pole se neprohledávají |

## 15. 11. 2026: Kresby jako koláž (design-v2 K7b)

Odpovědi po K7a a po K6 dodatku byly prázdné, tedy souhlas s doporučeními. Pravidla koláže jsou z plátna (Po D4 › Kresby jako koláž); tohle jsou volby, které plátno nechalo otevřené.

| Rozhodnutí | Důvod |
| --- | --- |
| Rám kresby: ležící list s malou páskou, plátno z tečkovaného papíru, pod ním vtlačená drážka s přepínačem pohledů, ovládáním a Zastavit pohyb, popis pod drážkou | Zadání K7b; pořadí tabulátoru (pohled, ovládání, pohyb) zůstalo, jak ho drží testy |
| Světlo a tma mají dál tři tóny `k-svetlo`, `k-stin`, `k-tma`, ale z tužky a listu, ne z desky období; drží pořadí světlý > střední > tmavý i v noci | Jeskyně, noc venku a tma před narozením stojí na rozdílu světla a tmy; list je v noci tmavý, takže samotné „tytéž tokeny“ by stěnu a stíny v noci slily |
| Nositel barvy období (`k-pp`) je ve dne papír období a v noci inkoust období | Papír období má na nočním papíře 2,1 až 2,8 : 1; inkoust je zesvětlený pro noc už od D2 |
| Postavy, které musí být vidět i v noci (vítr, břeh, tvář pod maskou, pohár), jsou ze světlého tónu, ne z listu; černý papír na tečkovaném papíře má hranu tužkou | Výstřižek z listu je v noci skoro stejně tmavý jako papír pod ním |
| Obraz ke kapitole tam, kde ho nese kresba: Prótagorás 01 pravítko (atribut, Měřítko všech věcí), Platón 02 nová ikona čtverce na úhlopříčce | Bod 9 z Vizuálních zlepšení; jen kapitoly, ve kterých kresba stojí |

## 15. 11. 2026: Kapitoly v Můj deník po obdobích

Připomínka autora 15. 11. 2026 (deník bude dlouhá stránka, potřebuje jedno další členění); odpověď 5 po K7a prázdná, tedy souhlas s doporučením. Postaveno v kroku K6 dodatek větve `design-v2`.

| Rozhodnutí | Důvod |
| --- | --- |
| Pod Moje filozofie stojí kapitoly po obdobích jako rozbalovací lístky; Návrat, připomenutí zálohy a Moje filozofie nahoře, výzvy, týdny, pero a záloha s přenosem dole jednou pro celý deník | Období je osm, odpovídají pásu období a Tvoje antika; podle cest by kapitol bylo časem desítky |
| Záznamy ze stránek velkých otázek (a z období, které ještě nemá stránku) jsou v kapitole Napříč obdobími na konci | Otázka nepatří jednomu období; nic ze zápisů nesmí zmizet |
| Otevřená je kapitola, kde student naposledy byl, a ty, které si nechal otevřené; stav a řazení záznamů jsou v `localStorage` pod `atlas-denik-kapitoly`, ne v exportu deníku | Je to nastavení pohledu, ne studentova práce |
| V kapitole se záznamy řadí podle cest (nadpis cesty je řádek), výpis podle data je přepínač, který platí pro všechny kapitoly | Zadání autora; jeden přepínač se pamatuje snáz než osm |

## 14. 11. 2026: Kurikulum: odpovědi autora a dělení souborů

Autor 14. 11. 2026: „Se vším v co rozhodnout souhlasím.“ Otázky jsou v `docs/plany/kurikulum.md` › Co rozhodnout.

| Rozhodnutí | Důvod |
| --- | --- |
| Věta pilíře zůstává, jak je v `CLAUDE.md` | Autor souhlasil |
| Každé období má vyznačené jádro (zhruba tři hodiny) a rozšíření; texty se nekrátí | Dějiny filozofie mají podle ŠVP jednu hodinu týdně; jádro říká, kudy jít, když je málo času |
| Každá nová cesta má aspoň jednu společnou aktivitu a kartu Do hodiny | Největší mezera proti kurikulu i vizi: v deseti cestách není nic pro dva a víc lidí |
| Lístek z cesty pro učitele: student sám vybere, co odevzdá; deník se neodevzdává nikdy | Učitel potřebuje podklad, deník zůstává soukromý |
| Stránka Argumentační klamy a manipulace vznikne v `herna-v1`, ne až ve F5 | Výstup RVP G, látka semináře a nejkratší cesta k digitální kompetenci |
| Větev `trida-v1` přijde po středověku, před zkouškou se čtenáři; karta Do hodiny a sebehodnocení vzniknou dřív v `herna-v1` | Ať se obsah nezastaví |
| Kurikulum nemá zvláštní zadání; úkoly jsou zapsané v `docs/plany/po-auditu.md` › Kurikulum a převezmou je plány větví `herna-v1`, `uklid-v1`, celků a `trida-v1` | Autor nemá spouštět nic navíc |
| Soubor, který se nedá nahrát do Projektu Claude vcelku, se v repozitáři rozdělí na víc souborů (pod 35 kB). `docs/plan.md` je proto rozdělený na tři: strategie zůstává, katalog zadání, Plány větví a Další větve v pořadí jsou v `docs/plan-vetve.md`, kritika prototypu a volba techniky v `docs/plan-vychodiska.md` | Autor: zasekávání na nahrávání ho hodně zdržuje |

## 14. 11. 2026: Vize jako nosný pilíř a kurikulum

Podklad: zadání autora ze 14. 11. 2026, Strategie vzdělávací politiky ČR do roku 2030+, [RVP G, úplné znění ze září 2021](https://edu.gov.cz/wp-content/uploads/2021/09/001_RVP_GYM_uplne_zneni.pdf), ŠVP 4 (2022) a ŠVP 8 (2021) Gymnázia Třinec; plán `docs/plany/kurikulum.md`, list pro učitele `ucitel/kurikulum.md`.

| Rozhodnutí | Důvod |
| --- | --- |
| Nosný pilíř atlasu, nadřazený úplně všemu: student si z něj má opravdu odnést něco do života. Před každým celkem, aktivitou i revizí stojí nultá otázka „Co si z toho student odnese do života?“ | Autor: je to duše celé aplikace od začátku; atlas je doplněk výuky a tohle je jeho hlavní myšlenka |
| Atlas je didaktická pomůcka pro výuku a drží požadavky na výuku v pořadí Strategie 2030+, RVP G, ŠVP; při rozporu má přednost dokument, který stojí výš | Autor; práce potrvá déle, proto se počítá už se Strategií 2030+ |
| RVP G se bere v úplném znění ze září 2021, ne ve znění z roku 2007 | Autor odkaz 14. 11. 2026 opravil; znění 2021 je pro gymnázia závazné od 1. 9. 2025 a přidalo digitální kompetenci, filozofická část je stejná |
| ŠVP Gymnázia Třinec (ŠVP 4 z roku 2022 a ŠVP 8 z roku 2021) je nejnižší vrstva. Mění rozhodnutí brány F0 „gymnázium bez konkrétního ŠVP“: atlas se dál staví podle RVP G, ŠVP slouží jako zkouška v konkrétní škole | Autor tam chce učit. ŠVP 8 platí jen pro nižší stupeň, vyšší stupeň se v ZSV učí podle ŠVP 4, takže pro filozofii stačí jedno mapování |
| Student si má při práci s atlasem osvojovat klíčové kompetence; každý nový celek projde sedmi otázkami kontroly kurikula (`docs/plany/kurikulum.md`) | Autor; kompetence chtějí Strategie i RVP G |
| Hotové části se podle kurikula smějí vrátit do plánu jako revize, ale nejdřív se dodělá design. Hotový obsah se dál nemění do fáze 5; nálezy k antice jsou v `docs/navraty.md` se zdrojem K | Autor; platí pořadí z 12. 11. 2026 |
| Do zbylých kroků `design-v2` kurikulum nic nepřidává | Karta Do hodiny, sebehodnocení a práce pro třídu jsou nové funkce a patří do herny a do větve `trida-v1` |
| Šest otázek v `docs/plany/kurikulum.md` › Co rozhodnout (věta pilíře, jádro a rozšíření, společná aktivita v každé nové cestě, lístek z cesty pro učitele, Argumentační klamy do `herna-v1`, `trida-v1` po středověku) čeká na odpověď autora | Jsou to návrhy, ne rozhodnutí |

## 12. 11. 2026: Po auditu celého atlasu

Podklad: `docs/revize/audit-2026-11-12.md`, `docs/revize/recenze-obsahu-2026-11-12.md`, `docs/revize/recenze-mapa-denik-2026-11-12.md`, plán `docs/plany/po-auditu.md` a odpovědi autora z 12. 11. 2026 („U otázek souhlasím, může to tak být“).

| Rozhodnutí | Důvod |
| --- | --- |
| Nejdřív se dodělá design (`design-v2`) v plném rozsahu, včetně mapy jako výstřižku, kreseb jako koláže a pojmů; návrh auditu zmenšit K7 neplatí | Kresby jsou to nejzábavnější, co atlas má, a mají vypadat nejlíp |
| Hotový obsah se teď nemění. Revize obsahu je samostatná fáze 5, až bude atlas celý; postřehy se do té doby sbírají v `docs/navraty.md` (kde, co, jedna věta) | Autor chce nejdřív dokončit projekt; opravovat antiku po kouskách by stálo víc než jedna revize podle zápisníku |
| Zkoušku dělá zatím autor sám proklikáváním; zkouška se čtenáři přijde s revizí obsahu ve fázi 5. `noindex` zůstává | Autor zatím nemá čtenáře; audit doporučoval zkoušku hned |
| Závěrečná práce počká, až bude projekt hotový | Autor: není to naléhavé |
| Průchod atlasem má být hlavně zábavný a pestrý (text, interaktivní lekce, videa, zvuk, testy, hry; různé druhy paměti); stejná aktivita na každé stránce není cíl | Zábava drží pozornost a vede k přemýšlení o tom, co student čte |
| Každá aktivita projde čtyřmi otázkami: odnese si něco, přemýšlí sám, zůstává otevřená, chtěl by ji udělat, i kdyby nemusel | Aktivita nesmí studenta nechat jen přijímat; má vést k vlastnímu názoru, hodnotám a kritickému myšlení |
| Pořadí fází: 1 design (`design-v2`), 2 herna (`herna-v1`, `denik-v2`, `film-0` jen s filmem), 3 úklid (`uklid-v1`) před celkem 11, 4 období 3 až 8 s rozpisem aktivit, 5 revize obsahu, zkouška se čtenáři, zrušení `noindex`, závěrečná práce | Nové formáty a pravidla pestrosti mají být hotové dřív, než vznikne středověk |
| Do `design-v2` přibývá D5 (herní prvky a vizuální zlepšení na plátně), dodatek K3 ke stránkám osob, K4 se dělí na K4a (společný rám aktivity a první bloky) a K4b, K7 na K7a (mapa) a K7b (kresby); K5 dostane tichý Další krok, K6 deník jako zápisník a Moje filozofie | Vizuální zlepšení a funkce mapy a deníku z recenzí (`docs/archiv/plany/design-v2.md` › Po auditu) |
| Deník jako zápisník se sbírkou (razítka, pahýly lístků, vystřižené citáty) už v K6 | Odpověď 1 po auditu |
| Kvíz Co ti zůstalo? a kartičky bez bodů, jen „víš“ a „zopakuj si“ s odkazem zpět | Odpověď 2; jde o znalost, ne o názor, a zásada bez bodů za názory zůstává |
| Při stavbě herny dostane každý nový formát jedno místo v antice jako přídavek; hotový text se nepřepisuje | Odpověď 3; formát se vyzkouší na skutečném obsahu |
| Zvuk (Poslechni si) se odkládá na později; autor ho možná namluví sám, rozhodne se až pak. `film-0` zkouší jen animovanou scénu a D5 nenavrhuje přehrávač zvuku | Odpověď 4 (autor 12. 11. 2026, druhá zpráva) |
| Žádné odkazy na cizí videa; místo nich vlastní krátké animované scény v kódu | Odpověď 5; atlas nic nenačítá zvenku a odkazy stárnou |
| Klidný režim jako přepínač v záhlaví (krátké přechody, čistý papír), krok O | Odpověď 6; pro čtenáře, kterým zdobení ztěžuje čtení |
| Tichá tečka u ikony Deník, když čeká Návrat (K6). Mění rozhodnutí z 2. 10. 2026, že Návrat nabízí jen deník a jinde nic | Odpověď 7 (výslovné ano); bez tečky Návrat uvidí jen ten, kdo deník otevře sám |
| Pravidla pestrosti (14 bodů, `docs/plany/stredovek.md` › Po auditu) platí od celku 11; do skillů je zapíše až `uklid-v1`, `CLAUDE.md` se teď nemění | Jedno místo pro pravidla, žádné udržování na dvou místech |
| Odpovědi po K3 v `design-v2.md`: souhlas se všemi doporučeními | Autor 12. 11. 2026 |

## 7. 11. 2026: Úprava designu před středověkem

| Rozhodnutí | Důvod |
| --- | --- |
| Úprava designu (styl scrapbooku s prvky neumorfismu, krátké vysvětlení pojmu po najetí na slovo) proběhne ve větvi `design-v2` ještě před prvním celkem středověku | Autor to tak chtěl už 1. 11. 2026; plán středověku ji omylem zařadil až za celek 11. Nové šablony a bloky středověku tak vzniknou rovnou v novém stylu |

## 6. 11. 2026: Interaktivita-v2, krok O (opravy po revizi R)

| Rozhodnutí | Důvod |
| --- | --- |
| Pobyt s „do“ a bez „od“ platí od osmnácti let, nebo od konce předchozího pobytu s časem, je-li pozdější, až do roku „do“; u člověka bez rodiště v datech od narození (Epikúros na Samu). Data se nemění | Odpověď 1 po R; dřív platil jen v roce „do“, takže Epiktétos v Římě nebyl a Anaxagorás šel do vyhnanství před Athénami. Nová data by chtěla zdroj u každého místa a rozhodnutí z 2. 10. 2026 je zatím nepřidává |
| Příchod na takový pobyt je v Životě na mapě odvozená zastávka (místo a role bez roku a věku) a mapa k němu nekreslí tečkovanou cestu (`prichodOdvozeny` v `Poloha`) | Rok příchodu data neříkají; stejné pravidlo jako u působiště bez času |
| „Asi“ nese rok zastávky, který pochází z přibližného pobytu: ze začátku pobytu, kam člověk přišel, nebo z konce pobytu, odkud se vrátil; věk u takového roku také („Assos · pobyt · asi 347 př. n. l. · asi 37 let“). `kdeVRoce` vrací `priblizne` a `zacatek` pobytu | Odpověď 3; mini mapa a karta o tomtéž roce říkaly jednou „asi“ a jednou nic. Rok návratu po přesném pobytu „asi“ nedostane (Platón v Athénách 360 po Syrákúsách 361) |
| Návrat do rodiště má roli „zpátky doma“ (řádek i oznámení pro čtečku); první zastávka zůstává „rodiště · … · narodil se“ | Odpověď 4; „rodiště · 431 př. n. l.“ se čte jako rok narození |
| Osa hlasů přes přelom letopočtu má vždy značku „1 n. l.“ (přednost před sousedy); sousední značky blíž než šest písmen nebo s mezerou mezi popisky pod dvě písmena odpadnou; když pak osa nemá rok př. n. l., dostane nejstarší kulatou stovku, která se vejde. Každá kresba má aspoň dvě značky | Odpověď 2; na telefonu stáli Epiktétos a Marcus Aurelius bez letopočtu a „Co je správné?“ měla jedinou značku |
| Druhá věta po volbě je jedna a zaokrouhlená jako první: „Nejdál od sebe tu žili Aristotelés a Epiktétos: dělí je asi 380 let.“ Popis osy pro čtečku má „asi“ u přibližného roku | Odpověď 6; „asi 376“ a dvakrát „To je … lidských životů“ zněly jako šablona |
| Jeden slovník rolí míst `ROLE_MISTA` v `src/lib/cas-mapy.ts` pro kartu člověka a Život na mapě; mini mapa bere `ROLE_UDALOSTI` (u místa s rokem „narození“ a „smrt“, jinak totéž: „studium“, „vojenské tažení“) | Odpověď 6; na stránce Aristotela stálo nad sebou „studia“ a „studium“ |
| Testy cest berou společnou přípravu stránky z `tests/e2e/strany.ts` (`pripravitStranku`, `projedStranku`): okamžitý posun a ostrovy do okna přes prvního potomka | Odpověď 6; plynulý posun dělal průchod cesty 1 nespolehlivým a stejná smyčka byla v šesti dalších souborech |
| Skill `atlas-obdobi` začíná dluhem předchozího období vůči architektuře; co antice chybí, je v referenci jako první otázka plánu středověku | Odpověď 5; co s dluhem udělat, rozhodne autor v P12 |

## 6. 11. 2026: Interaktivita-v2, krok S (skill atlas-obdobi)

| Rozhodnutí | Důvod |
| --- | --- |
| Plán období žije v `docs/plany/<slug>.md` ve tvaru plánu větve, s celky jako budoucími větvemi; každý celek pak dostane vlastní větev a plán | Plán i architektura znají jen plány větví; `docs/plan.md` je už dlouhý a Projekt Claude ho drží celý |
| U nových osob v plánu období prázdná odpověď souhlas není (stejně jako u sloučení, GitHubu, obrázků a mazání) | Nové osoby smí podle CLAUDE.md rozhodnout jen autor |
| Strop hlasů na ose hlasů se nestanoví; nad sedm hlasů nebo přes tisíc let rozpětí chce skill výpis rozvržení (`scripts/osa-hlasu-rady.ts`) a kontrolu na 390 px, strop rozhodne revize středověku | Středověk osu natáhne o tisíc let; jak se antika stlačí, ukáže až skutečná data |

## 5. 11. 2026: Interaktivita-v2, krok K2 (Přehrát život)

| Rozhodnutí | Důvod |
| --- | --- |
| Oddíl Život na mapě v kartě člověka mají lidé s aspoň dvěma různými místy za život (27 z 50); zastávky vznikají z `kdeVRoce` rok po roku, nová zastávka při každé změně místa (návrat do Athén je nová zastávka) | Odpověď 6 (souhlas); pravidlo stejné jako mapa, takže zastávky nikdy neodporují tomu, kde mapa člověka ukazuje |
| Zastávka, na kterou člověka přesune jen pravidlo „od osmnácti na působiště bez času“, nese v kartě místo a roli bez roku a věku („Athény · působení“); v přehrávání stojí jako ostatní | Rok a věk příchodu by tvrdily, co v datech není (Prótagorás „asi 18 let“ v Athénách). Návrat hned po pobytu s časem má rok jistý (Sókratés z Potidaie 431) |
| Ovládání stojí nad seznamem zastávek: Předchozí, Přehrát (během běhu Zastavit) a Další; Předchozí a Další mají `aria-disabled`, ne `disabled`, a stojí vždy | Na telefonu by pod osmi zastávkami bylo ovládání až po posunutí panelu; vypnuté tlačítko by na kraji života vzalo fokus klávesnici |
| Přehrání: život za 10 s a 1 s zastavení na každé zastávce (Aristotelés 18 s); Přehrát po Zastavit pokračuje z daného roku, z roku smrti jede od narození | Odpověď 6; zastavení a pokračování je běžné chování přehrávače |
| Historie: první posun roku při přehrávání založí jeden záznam, dál se adresa jen přepisuje (nejvýš pětkrát za vteřinu) a na konci nese rok, kde přehrávání skončilo; Zpět vrátí rok před přehráním | Plán: „jeden záznam navíc“; záznam na začátku drží výchozí stav, který by přepisování jinak smazalo |
| Přehrávání zastaví posuvník (i tažení okna), pás období, výběr jiného člověka, zavření karty, klepnutí na zastávku, Předchozí a Další, Zpět i zapnutí omezeného pohybu; kamera drží období člověka, dokud rok leží v jeho okně | Zadání K2 |
| Při omezeném pohybu tlačítko Přehrát chybí a nic se samo nespouští; zastávky, Předchozí a Další zůstávají | Odpověď 6 |
| Odkaz „Přehrát život na mapě“ pod mini mapou v Době a lidech vede na `/mapa/?rok=<narození>&osoba=<id>&zivot=1` (adresa ze `zapisAdresu`); mapa příznak `zivot` přečte, dá fokus na Přehrát (při omezeném pohybu na Další zastávka) a z adresy ho smaže. Ve společném profilu za osobu stránky | Odpověď 7: připravit, nespouštět |
| Žádná nová data; seznam lidí se zastávkami a tenkých tras vypisuje `scripts/zivot-na-mape-vypis.ts` (plán, Po K2) | Odpověď 8 |

## 5. 11. 2026: Interaktivita-v2, krok K1 (osa hlasů)

| Rozhodnutí | Důvod |
| --- | --- |
| Osa hlasů stojí na začátku oddílu Proč to tak viděli na všech osmi stránkách otázek; seznam hlasů pod ní zůstává, jen zvolený hlas dostane štítek „Tobě nejblíž“ | Odpovědi autora 1 až 5 prázdné (souhlas s doporučením) |
| Měřítko v poměru let od začátku nejstaršího po konec nejmladšího života, mince v polovině života; za posledním hlasem zlom a „dnes“ s „asi N let“ (od tisíce let na padesátky) | Odpověď 3; dnešek v měřítku by stlačil antiku do první třetiny |
| Skok a volba jsou oddělené: mince na ose jsou odkazy na hlas v seznamu, volba je řada tlačítek s mincí a jménem pod osou (`aria-pressed`) a „Nikdo z nich“; změna klepnutím na jiné, zrušení tlačítkem Začít znovu | Na telefonu se pod sedm mincí v 230 px tlačítko se jménem nevejde; jedna věc na prvek je jednodušší i pro čtečku |
| Kresba je SVG ve třech šířkách (360, 640, 960 jednotek), mezi kterými přepíná dotaz na šířku obalu; úzká kresba nemá jména pod mincemi, nesou je tlačítka volby se stejnou mincí | Stojí i bez JavaScriptu a po hydrataci nic neposkočí; jména by na telefonu daly pět řádků mincí |
| Volba je stav bloku `otazka-<slug>-osa` (`{ volba }` s id osoby nebo „nikdo“) bez pole pro důvod; id, které na stránce není, se čte jako žádná volba | Odpověď 4 |
| Věty po volbě jsou jen z dat: „Od Epikúra tě dělí asi 2 300 let. To je víc než 30 lidských životů. Na tuhle otázku přesto odpovídáš podobně jako on.“ a „Nejdál od sebe tu žili … Dělí je …“; plánované „a přesto si odpovídají“ vypadlo | Dvojice nejvzdálenějších hlasů spolu nemluvila: věta by tvrdila rozhovor, který nebyl (`docs/pouceni.md`, spojovací věta) |
| Rok dneška je `ROK_DNES` v `src/lib/casy.ts` (2026) | Zadání K1: jedno místo, ne natvrdo na víc místech |
| Tvoje antika: volba stojí u otázky nad mysliteli z cest jako „Na stránce otázky je ti nejblíž Epikúros.“ s důvodem z hlasu; „Nikdo z nich“ se tam neukáže a otázku sám nepřidá | 1. pád z dat drží každé jméno (3. pád v datech není; „ses postavil k Senekovi“ by potřeboval nový údaj); „nikdo“ by v přehledu zněl jako „chybí ti“ |
| V přípravě hodiny je osa zastavení `b:<slug>-osa` (druh blok, komponenta `OsaHlasu`, nadtitulek „Kdy žili“, jen celá podoba); na plátně zůstane osa a otázka, tlačítka, značka a věty se neukážou. Hlasy za ní mají pořadí o jedno dál | Odpověď 5: třída hlasuje zvednutím ruky |

## 3. 11. 2026: Antika-doplnky, krok O (opravy po revizi)

| Rozhodnutí | Důvod |
| --- | --- |
| Pokus Proč hřmí?: za filozofii stojí Anaximandrův výklad hromu podle Seneky (Naturales quaestiones II, 18, 1), ne záblesk na mraku z IEP | Odpověď za filozofii musí nést důvod, se kterým se dá přít; autor nechal odpověď po R prázdnou (souhlas) |
| Marcus Aurelius je na stránce otázky 2 zastánce vrácení mobilu (Hovory VIII, 59) | Student, který slib dodrží, neměl mezi šesti hlasy zastánce |
| Úvody oddílů mají pole `zdroje` pro prameny výkladu mimo citáty a bloky | Seneca by jinak v Pramenech stránky Co je filozofie? chyběl |
| Náboženská tradice má pole `tradice` (judaismus: `zidovska`); medailonek osoby téže tradice dostane v Kam dál kartu tradice místo druhého člověka | Odpověď 2 po T2: odkaz z dat, ne ruční; Kam dál má tři místa a Lidé a směry zůstávají v drobečcích |
| Mapka Kde a kdy u tradice nese jen jména míst; role a roky jsou v seznamu pod ní. Sdílená mini mapa profilů se nemění | Odpověď 5 po R; popisky blízkých míst (Javne, Jeruzalém) se křížily; popisek západnějšího bodu jde doleva podle pravidla, které už v mapce bylo |
| Kam dál na Co je náboženství? vede do vzniku stránky otázky 9 na otázku 6 Co je skutečné? | Odpověď 4 po R; karta „Je Bůh?“ vedla na řádek přehledu bez stránky |

## 1. 11. 2026: Antika-doplnky, krok K2 (Tvoje antika)

| Rozhodnutí | Důvod |
| --- | --- |
| Tvoje antika je vlastní stránka `/denik/antika/`, ne oddíl deníku; vstup z Můj deník (tichý odkaz nahoře, jen když v deníku něco je) a z Kam dál stránky období 2 | Na stránku jde odkázat z období 2 i z budoucích stránek; deník zůstává seznamem a přehled po otázkách je jiný druh čtení. Odpověď 9 před prvním krokem nechávala volbu na K2 |
| Přehled je po velkých otázkách: nahoře studentova odpověď (Na začátku × Teď), pod ní pravidla z cest, pod nimi myslitelé. Otázka bez ničeho se neukáže, prázdný deník dostane jednu větu a odkaz do první cesty | Zadání K2 a odpověď 9: jen z toho, co student udělal, žádné „chybí ti“ |
| Teď je tentýž zápis jako Změnil se? na stránce otázky (`otazka-<slug>-ted`, `druh: stanovisko`); Moje stanovisko kvůli tomu umí nepovinný `druh` | Jedna odpověď na jednu otázku, ať ji student přepíše kdekoli; formát deníku a export (verze 1) se nemění |
| Myslitele k odpovědím ve Volbě a Změň jednu věc říká nový atribut `osoby` u `<Strana>` (id z `lide.yaml`, kontrola při sestavení); u Sporu strany bloku | Z textu oddílů jména spolehlivě vyčíst nejdou: jsou ve skloňování a mezi nimi jsou lidé, kteří v datech nejsou (Hobbes, Asch, Stockdale, Diotima). Atribut je u odstavce, který o myslitelích mluví, takže se nerozejde s textem |
| Důvod u myslitele je text cesty k odpovědi, kterou student zvolil (odstavec Kdo je na tvé straně, u Sporu postoj a první argument strany). Hlas na stránce otázky jen doplní, kde důvod chybí | První odstavce hlasů jsou často úvodem k citátu („Seneca to napsal příteli…“, „Tvůj případ je starší…“) a samy nestojí; text cesty mluví přímo o studentově odpovědi. Hlas, jehož první věta ukazuje na něco nad sebou, se nepoužije |
| Odstavec Kdo je na tvé straně stojí jako důvod jen u prvního myslitele z atributu; stejný důvod se u otázky neopakuje | Odstavec začíná prvním jmenovaným („máš na své straně Epikúra… A Seneca…“); pod druhým by student četl větu o někom jiném |
| Myslitelé jdou v pořadí podle počtu setkání a při shodě podle toho, kde se student s kým potkal dřív; tři jsou vidět hned, ostatní pod „A další filozofové“. Čísla se nikde neukazují | „Nejblíž“ potřebuje pořadí, ale procenta ani skóre do atlasu nepatří |
| Bloky mimo cesty (Spor v portrétu Platóna, Gýgův prsten, pokusy) a Moje stanovisko u myšlenek profilů do Tvoje antika nevstupují | Nemají jednoznačnou velkou otázku; dají se přidat, až budou mít pole s otázkou (viz Co rozhodnout po K2) |

## 1. 11. 2026: Antika-doplnky, krok T2 (texty náboženství)

| Rozhodnutí | Důvod |
| --- | --- |
| Odpovědi po P6N nechal autor prázdné: pokus s pěti jevy bez správného koše, Durkheim a Otto s citátem, Eliade bez citátu a bez fašistické minulosti, mýtus jako posvátné vyprávění, scéna Jochanana ben Zakkaje bez rakve a Hillel uvnitř stránky, sedm citátů judaismu, holokaust jednou větou bez otázky, Filón s odkazem, Maimonides a Buber bez odkazu, Spinoza ne | Prázdná odpověď znamená souhlas s doporučením |
| Čtyři měřítka religionistů jsou srovnání v Roztřiď (`srovnani`), zpětná vazba každé karty je podle koše (`kdyz`) | Student uvidí hranice religionistů až po vlastním třídění a každá karta odpoví na to, kam ji dal, ne na „správný koš“ |
| Co je náboženství? má scénu Hostina s mrtvým (votivní reliéf, Met 254966) jako příklad posvátného, rituálu a společenství | Stránka bez scény by čtyři pojmy jen vyjmenovala; reliéf je ze stejné doby jako období 1 a 2 a popiska muzea nese vše, co text tvrdí |
| Judaismus dostal korunu na Tóru (Met 239512) u příběhu Hillela; pojítko Miriam Foa (633650) se nepoužilo | Pojítko je vyšívaný pás 368 × 19 cm a na desce 4 : 3 by z něj zbyl úzký proužek; koruna je v odpovědi 10 po P6N rezerva |
| Judaismus má oddíl Víra a filozofie (Filón, Maimonides, Buber) a Kam dál na otázku 8 místo řádku otázky 9 | Jména bez stránky potřebovala vlastní místo, ne vsuvku do exilu; otázka 9 stránku nemá, otázka 8 ano a Jr 29,7 na ni navazuje |
| `SeznamTradic` přijme krátký text nad kartami (slot) | Ostatní tradice jsou jmenované bez odkazu a bez slibu, jak chtělo zadání; jinde než nad kartami by nedávaly smysl |

## 1. 11. 2026: Antika-doplnky, krok T1 (texty filozofické části)

| Rozhodnutí | Důvod |
| --- | --- |
| Odpovědi po K1 nechal autor prázdné: pět odpovědí v Co je filozofie? jako seznam s Odkryj, vstup z Domů tichým řádkem, směr v hlavičce profilu zatím ne. Na stránky směrů proto vedou Kam dál profilů (Epikúros, Diogenés, Kratés a Hipparchia, Platón, Epiktétos, Marcus Aurelius, Seneca) | Prázdná odpověď znamená souhlas s doporučením |
| Stránka otázky má nové pole `kamDal` (Kam dál pod Změnil se?); otázky 2 a 8 v něm vedou na pokus, kapitoly a směry, kde se o nich mluví | K otázkám 2 a 8 nevede žádná cesta a plán chtěl, aby stránky odkázaly na místa, kde téma v atlasu je; myšlenka hlasu odkazy neumí |
| Cesta 6, krok 4: citát `seneca-ep-18-9` a věty o chlebu a vodě nahradil návrat k `menoikeus-130` z minulého kroku (bez druhého výskytu citátu) | Odpověď 8 po P6 chtěla `menoikeus-130`; stejný citát ve dvou sousedních krocích by student četl dvakrát za sebou (P6 to označil za slabinu) |
| Thalés v datech: `kdo` a `proc` už neříkají „první filozof“ ani „místo mýtu“ | Aristotelés ho nazývá zakladatelem „tohoto druhu filozofie“ a sám váhá, jestli je voda jako počátek nová (podklady a, řádek 4) |
| Theofrastos je Aristotelův žák (`ucitel`, Diogenés Laertios V, 36), přibyl vztah Chrýsippos → Karneadés (`vliv-textem`, IV, 62) | Odpověď 7 po P6; Dva životy u Theofrasta a Karneada teď ukážou učitele a čteného autora místo náhodného současníka |
| Staženy čtyři obrázky z Metu (amfora, Chrýsippos, prsten s Hermem, zrcadlo); tetradrachma, hlava neznámého filozofa a soška Dia staženy nejsou | Autor povolil sedm (odpověď 10 po P6), ale jen čtyři mají na stránce scénu, ke které popisek sedí; zbylé tři by byly ozdoba |

## 1. 11. 2026: Antika-doplnky, krok K1 (šablony nových stránek)

| Rozhodnutí | Důvod |
| --- | --- |
| Odpovědi před prvním krokem, po P6 a po P6N nechal autor prázdné: platí doporučení z plánu větve (jedna větev, Co je filozofie? na `/co-je-filozofie/`, stránky období podle slugu, plné stránky jen čtyř směrů, Gýgův prsten a Zrcadlo jako tytéž bloky, náboženství na `/nabozenstvi/` a `/nabozenstvi/judaismus/`, citát s polem `tradice`, místa `jeruzalem`, `babylon`, `javne` bez Sinaje) | Prázdná odpověď znamená souhlas (plán větve, Co rozhodnout) |
| Co je filozofie? má s Co je náboženství? malou vlastní kolekci `uvody`, ne holou stránku v MDX | Jedna šablona dá hlavičku, Prameny a zápis návštěvy, katalog hodin z ní bere zastavení jako ze všech ostatních stránek; holá stránka by to potřebovala zvlášť a katalog by ji neviděl |
| Stránka období se skládá z dat (osa kotev, otázky doby, lidé a směry, cesty, mapa); píše se jen perex, scéna, odstavec ke každé otázce doby a Mezitím jinde. Prázdný oddíl se neukáže | Plán větve › Obsah, oddíl 2; středověk pak dostane stránku bez nové šablony |
| Na mapě stránky období je u každého člověka s profilem nebo portrétem jedno místo (poslední působení, jinak rodiště), nejvýš dvě jména u místa; medailonky ne | S medailonky a se všemi místy působení se popisky v egejském výřezu překrývaly přes sebe (snímek K1) |
| Směr má stránku, právě když má ve frontmatteru `perex` a text; ostatních devět zůstává štítkem. Text směru skládá stránku z komponent jako profil (`Oddil`, `Myslenky`, `Rodokmen`, karta Zkus to žít, `KamDal`) | Odkaz se objeví sám, jakmile stránka vznikne; T1 píše stejným postupem jako profil |
| Rodokmen směru: všichni členové a jejich učitelé a žáci zvenku; vliv přes texty jen uvnitř směru; polemiky ne | S četbou zvenku by do stoického rodokmenu patřil Epikúros a Hérakleitos a z rodokmenu by byl seznam četby |
| Blok nebo kresba z jiné stránky stojí na stránce pokusu se stejným id. V přípravě hodiny zůstává zastavení tam, kde blok stojí poprvé (Gýgův prsten u Platóna, Zrcadlo v cestě 8); stránka pokusu je zastavení celá | Jeden stav a jeden zápis v deníku (odpověď 6 před prvním krokem); katalog nesmí mít dvě zastavení se stejným id |
| Portrét Platóna vede na pokus vlastním Kam dál bloku Gýgův prsten (`dal` v MDX), ne pátou kartou v Kam dál | Kam dál profilu má nejvýš čtyři karty a Platón je má; odkaz u bloku je tam, kde o pokus jde |
| Citát má právě jedno z polí `osoba`, `tradice` a `bezOsoby: true`; zapsané jsou zatím `jr-29-7` (tradice judaismus) a `durkheim-uvod` (bez osoby) | Odpověď 9 po P6N; dva citáty dokazují obě nové podoby schématu, ostatní dopíše T2 |
| Nové stránky patří v hlavičce webu do sekce Lidé (období, směr, náboženství) nebo Otázky (pokus, Co je filozofie?); hlavička a spodní lišta se nemění. Na Domů je pod třemi vstupy tichý řádek Na začátek: Co je filozofie? · Co je náboženství? | Zadání K1, bod 5; Domů má dál jeden začátek a tři vstupy |
| Drobečky Stoického týdne vedou přes stránku stoicismu podle nového pole `smer` v datech týdne | Rozhodnutí z 26. 10. 2026 („dokud nevznikne stránka směru“) |

## 31. 10. 2026: Interaktivita v1, krok O (opravy po revizi)

| Rozhodnutí | Důvod |
| --- | --- |
| Slož argument má po kontrole tři zastavení: zpětná vazba a „Ukázat chybějící větu“; skrytý předpoklad a volba; po volbě zpětná vazba k ní, „Kde se dá argument napadnout“ a silnější okraj řádku. Stav `odkryto` vydrží obnovení | Nález 1 revize R: student volil podle zvýraznění a otázka zpětné vazby měla odpověď o řádek výš |
| Na plátně v podobě „jen otázka a možnosti“ oddíl Kde se dá argument napadnout chybí (`data-cast="napadnout"`) | Je to výklad pro toho, kdo blok prochází sám; třída má diskutovat bez něj |
| `bezDuvodu` ve schématu Slož argument; v cestě 8 `true`, v dílně pole zůstává | Nález 6: námitku student píše o pár odstavců níž v Odkryj |
| „Začít znovu“ i ve Slož argument; Kdo žil dřív? má dál „Zkusit znovu“ | Nález 8. Kdo žil dřív? je odhad a tlačítko dává nový odhad, nemaže zápis: tam „zkusit“ sedí |
| Kdo žil dřív? na medailoncích: známá osoba bez vztahu, kterou s osobou stránky dělí aspoň 20 let, nejbližší podle poloviny života, každá nejvýš na třech medailoncích (v pořadí `lide.yaml`) | Nález 2. Mez 20 let je navíc proti doporučení revize: bez ní vyšlo „Dělí je asi 1 rok“ (Anaxagorás a Platón, Antisthenés a Kratés), a to je s přibližnými roky past, ne odpověď |
| Dva životy: za učitelem a žákem `vliv-textem` (koho osoba četla, pak kdo četl ji, nejbližší s vlastní stránkou), teprve pak současník | Nález 4: Seneca → Kleanthés, Cicero → Platón, Hypatia → Plótínos místo náhodného současníka |
| Věta o lidských životech: do 50 let žádná, 50–74 „skoro jeden“, pak „asi k“, „víc než k“, „skoro k + 1“ podle zbytku | Nález 5: 56 let nebylo „asi jeden lidský život“ |
| Probliknutí: skript hned za obalem Strany skryje cizí odpovědi (`hidden`) před vykreslením; odpověď počítá `odpovedStudenta` vložená jako text (pomůcky z `bloky.ts` dostane parametrem), pojistka je 4 s po načtení ukáže, kdyby se ostrov nehydratoval | Nález 3; pravidlo odpovědi zůstává jedno, jako u hlavního tlačítka na Domů |
| Nabídka Druhý život za `</figure>` ve společném obalu `#dva-zivoty` | Nález 9: `figcaption` je poslední potomek `figure` |

## 31. 10. 2026: Interaktivita v1, krok R (revize větve)

| Rozhodnutí | Důvod |
| --- | --- |
| Čas na štítku cesty se zastánci je čas studenta, který bloky prochází: viditelný text po odpovědích ze `slova-cesta.mjs`, zaokrouhlený na minuty. Cesta 2 34 min, cesta 7 28, cesta 33 28; cesty 8 (35) a 34 (28) beze změny | Štítek čte student před cestou, kterou projde s odpověďmi; kdo bloky přeskočí, čte víc, ale nic neovládá. Zadání R chtělo rozhodnout (Po T1) |
| Cesta 8, krok 9 zůstává ve třech oddílech k jedné Volbě | Oddíly jsou podle témat a jejich společný text (ti druzí, víra v posmrtný život) patří všem; jeden oddíl by vzal kroku mezititulky a kotvy |
| Štítek „Na tvé straně“ zůstává | Ladí s názvem kroku a říká, proč oddíl začíná právě touhle odpovědí |
| `vzdalenost()`: „To jsou asi tři lidské životy“ pro dva až čtyři životy | Gramatika; ostatní tvary beze změny |
| Nálezy k Slož argument, Kdo žil dřív? na medailoncích, probliknutí a Dvou životům jdou autorovi jako otázky (plán větve › Co rozhodnout po R) | Mění chování komponent a id bloků; záznam `docs/revize/interaktivita-v1-2026-10-31.md` |

## 30. 10. 2026: Interaktivita v1, krok T2 (Slož argument v cestě 8)

| Rozhodnutí | Důvod |
| --- | --- |
| Blok `cesta8-argument` má dvě premisy a závěr přesně z Dopisu Menoikeovi 124 (dobré i zlé je ve vnímání; smrt je ztráta vnímání; smrt se nás netýká), věta z 125 v kartách není | 124 je celý argument s ἐπεὶ; třetí premisa „když je tu smrt, nejsme tu už my“ by skrytý předpoklad vyslovila za studenta |
| Skrytý předpoklad: „Po smrti z nás nezbude nic, co by mohlo vnímat.“ Zpětná vazba ho ukazuje na tom, kdo věří, že duše žije dál: že mrtvé tělo nevnímá, uzná i on | Bez toho by mezera mezi „smrt je ztráta vnímání“ a závěrem vypadala jako slovíčkaření; Epikúros sám ho říká jinde (Hérodotovi 65–66) |
| Kde se dá napadnout: první premisa (zlé je jen to, co někdo zakouší), ne skrytý předpoklad | Tam míří námitka ztráty v krocích 4 až 6 (Nagel, Aristotelés, Plútarchos); blok ukáže místo, jak to udělali, nechává cestě |
| Blok stojí hned za citátem 124; pod ním nadpis „Věta, která v dopise chybí“ s kotvou, na kterou vede Kam dál bloku; text pod ním řekne, kde Epikúros předpoklad napsal, a citát 125 uvede „Dopis s tím počítá i v další větě“ | Student argument poprvé vidí celý v citátu 124; text pod blokem drží souvislost i bez složení a neříká, že dopis tu větu „říká ještě jednou“ |
| Věta „Celý argument stojí na jednom předpokladu: že smrtí všechno končí“ je pryč, zbyla „Kdo věří, že po smrti něco je, toho argument nepřesvědčí.“ | Předpoklad teď řekne blok a nadpis pod ním; potřetí by ho krok opakoval |
| Čas na štítku cesty 8: 35 minut (dřív 32) | `node scripts/slova-cesta.mjs proc-se-bat-smrti`: 34,7 min (blok přidal čtení i ovládání) |
| `scripts/slova-cesta.mjs` a `scripts/snimky-cesta.mjs` umí Slož argument (karty po řadě do řádků, kontrola, první možnost) | Bez toho skripty na kroku 3 spadly |

## 30. 10. 2026: Interaktivita v1, krok K3 (Slož argument)

| Rozhodnutí | Důvod |
| --- | --- |
| Nový druh bloku `argument` v YAML (`BlokArgument`), v MDX `<SlozArgument id="…" />`; logika v `src/lib/argument.ts` | Pravidlo bloků z 1. 10. 2026 a zadání K3 |
| Řádek s otazníkem není cíl: skrytý předpoklad student nehledá mezi kartami, odkryje se po kontrole | Oddíl 2 plánu větve; karta navíc by z bloku udělala hádanku s jednou správnou kartou |
| Na pořadí premis nezáleží; zpětná vazba rozlišuje jen, jestli závěr stojí v řádku Závěr, a řekne, kde ho student nechal | Logicky premisy pořadí nemají; zpětná vazba má vidět, co student složil, a nedávat známku |
| Karta na obsazený řádek se prohodí s tou, která tam ležela; výběr karty a pak řádku, tažení i klávesnice dělají totéž | Jeden model přesunu pro klepnutí, myš, prst i Tab; nic se neztratí |
| Kontrola je jedna: po ní se odkryje skrytý předpoklad i místo k napadení, i když student závěr nedal na místo; znovu jde přes Zkusit znovu | Zadání: zpětná vazba, pak odkrytí. Druhý pokus před odkrytím by z bloku dělal zkoušení |
| Do deníku jde jen volba „Kterou premisu bys napadl ty?“ s nepovinným důvodem; složení je jen stav bloku | Odpověď k otázce 8: volba je názor, pořadí karet úloha |
| Otázka zápisu je otázka bloku a za ní „Kterou premisu bys napadl ty?“ | V deníku musí být poznat, ke kterému argumentu zápis patří, i když jich bude víc |
| „Zkusit znovu“ místo „Začít znovu“ | Znění zadání K3; ostatní bloky mají „Začít znovu“, sjednotit se dá v kroku O |
| Podoby na plátně: celý blok, jen otázka a možnosti, otevřená otázka; v „možnostech“ karty, řádky, zpětná vazba a volba bez důvodu | Jako Volba a Spor; podobu ověřuje test v dílně, protože blok zatím na žádné stránce atlasu nestojí |
| Ukázka v dílně `dilna-sokrates-zemre` bez historických tvrzení a bez pramenů; skrytý předpoklad je skok od minulosti k budoucnosti | Zadání: obsah, který nečeká na ověření; klasický sylogismus „všichni lidé jsou smrtelní“ žádný skrytý předpoklad nemá |
| `scripts/snimky-prvek.mjs` umí proměnnou `DENIK` (soubor JSON s deníkem) | Snímky stavů po kontrole a po volbě bez klepání podle textu, který je v bloku víckrát |

## 29. 10. 2026: Interaktivita v1, krok K2 (Dva životy, Kdo žil dřív? na medailoncích)

| Rozhodnutí | Důvod |
| --- | --- |
| Pravidla výběru jsou čisté funkce v `src/lib/dvojice.ts`: výchozí dvojice Dvou životů je první učitel, jinak první žák, jinak nejbližší současník s vlastní stránkou podle poloviny života; druhý člověk Kdo žil dřív? na medailonku je nejbližší osoba s profilem nebo portrétem bez vztahu. Při shodě rozhoduje pořadí v `lide.yaml` | Zadání K2 a odpovědi k otázkám 6 a 7: pevně, ne náhodně, aby stránka, testy i zastavení v hodině byly pokaždé stejné |
| Dva životy stojí v Době a lidech pod mini osou, tedy na všech stránkách osob; společný profil srovnává hlavní osobu | Otázka 6; Doba a lidé je jedna komponenta, prvek vznikne jednou |
| Popisek osoby stránky stojí nad pruhy, popisek druhého pod nimi; společná léta a mezera leží jen mezi pruhy | První verze měla zvýraznění přes oba řádky a čárkovaný okraj přetínal jméno a roky |
| Nabídka je nativní `<select>` se skupinami „Z Doby a lidí“ a „Období N: název“, ukáže se až po hydrataci (`client:idle`) | Funguje klávesnicí, napsáním začátku jména i na telefonu bez vlastní logiky; bez JavaScriptu by nefunkční nabídka mátla |
| Současníci mini osy se počítají jednou funkcí (`soucasniciNaOse`), ze které bere i nabídka | Skupina „Z Doby a lidí“ musí ukázat právě ty lidi, které student na stránce viděl |
| `vzdalenost()` u dvou žen píše „Žily současně“ | Dva životy dovolí srovnat kohokoli s kýmkoli (pouceni › Co se skládá z dat: rod obou lidí) |
| Katalog hodin nese medailonky: celá stránka (`o:<id>`, příznak `medailonek`, štítek „Celý medailonek“) a blok Kdo žil dřív? pod ní | Zadání chtělo zastavení z medailonků s pevným id a podobami; dosud v katalogu medailonky nebyly vůbec |

## 29. 10. 2026: Interaktivita v1, krok K1 (Kdo je na tvé straně)

| Rozhodnutí | Důvod |
| --- | --- |
| Poslední krok se zastánci má obaly `<Strany blok="…">` a `<Strana odpoved="…">` v MDX; text v YAML není. Výjimka z pravidla o blocích je zapsaná v `docs/design.md` › Kdo je na tvé straně | Odpovědi autora k otázkám 3 až 5 (prázdné = souhlas); próza s citáty zůstává tam, kde ji autor čte |
| Kódy odpovědí: Volba písmena karet, Spor id osoby strany a `uprostred`, Změň jednu věc id možnosti; jeden odstavec smí patřit k víc odpovědím (`odpoved="C D"`). Špatný kód zastaví sestavení | Písmena vidí autor i student na kartách; id osoby se ve Sporu čte líp než „strana 1“ |
| Student ve Sporu uprostřed má v cestě 2 vlastní odstavec: Diotima („tentýž, a přitom ne stejný“) je nově odpověď `uprostred` | Krok ji už měl jako třetí odpověď; bez ní by student uprostřed dostal oddíl nepřeskládaný |
| Ostrov přeskládá oddíl až po hydrataci (`client:load`), nic nekreslí před ní; nadpisy oddílů stojí mimo ostrov | Zadání: sestavená stránka je celá a kotvy pro přípravu hodiny platí v obou stavech. Cena: kdo má zápis, uvidí první oddíl kroku krátce celý, než se sbalí (viz Po K1) |
| Nad studentovou odpovědí štítek „Na tvé straně“ v barvě období a linka 3 px; ostatní pod nativním `<details>` „Kdo hájil jiné odpovědi“ | Bez štítku by student nepoznal, proč oddíl začíná zrovna touhle odpovědí; `details` je přístupný bez vlastního kódu |
| V cestě 2, kroku 8 přepsané spojovací věty tak, aby každá odpověď stála sama: „máš taky Hobbese“ → „máš na své straně Hobbese“, oddíl Dvě lodě rozdělený na čtyři odpovědi, Senekova odpověď bez „v jiném spise“, Hobbesovo shrnutí s podmětem | Odstavec, který může stát první, nesmí navazovat na předchozí odpověď |

## 29. 10. 2026: Interaktivita v1, krok K0 (kontrola typů)

| Rozhodnutí | Důvod |
| --- | --- |
| Typ pluginu sazby se bere z balíčku satteri (`@type {MdastPluginDefinition}` v `src/lib/sazba.js`), ruční typ parametru je pryč; chování pluginu se nemění | Ručně psaný typ `ctx` se rozešel s `MdastVisitorContext` v knihovně (`parent` bere uzel mdast, ne `unknown`) a `astro check` hlásil ts(2322) v `astro.config.mjs` |
| `satteri` je přímo v devDependencies jako `^0.10.5` (verze z `package-lock.json`) | Kód na jeho typy odkazuje, tak ať se import typu nerozbije, až `@astrojs/markdown-satteri` změní závislost; zůstává jedna kopie, `@astrojs/markdown-satteri` chce `^0.10.3` |
| `"test": "astro check && vitest run && playwright test"` | Lokální `npm test` kontrolu typů nepouštěl, takže chyba prošla každou kontrolou na Macu; GitHub ji pouští vždy |
| Oprava dat: kontrola `kontroly.yml` na GitHubu je červená od prvního běhu 2. 10. 2026, ne od 17. 10.; záznam z 26. 10. zůstává, tohle je oprava | Všech 21 běhů je červených od č. 1 (commit 0f145eb); chybu zavedl commit da40801 (2. 10.) a lokálně se hlásí i na b883943 a a11d695 se stejnými verzemi závislostí |
| Zelené kontroly na GitHubu se ověří po pushi při uzavření větve; sestavení a Playwright tam poběží poprvé | `gh` na Macu není, a všechny dosavadní běhy skončily dřív než sestavení |

## 26. 10. 2026: Interaktivita v1, založení větve

| Rozhodnutí | Důvod |
| --- | --- |
| Větev `interaktivita-v1` z hlavní větve s commitem 6bb5180 (typ nadpisu v kartě týdne), který na GitHub půjde s ní | Pořadí z 26. 10. 2026; commit je jen typová oprava |
| Obsah: blok Kdo je na tvé straně (cesty 2, 7, 8, 33, 34), Slož argument (cesta 8, krok 3), Dva životy a Kdo žil dřív? z dat u medailonků; osa hlasů, Přehrát život a deník na konci období zůstávají na později | Revize antiky, oddíl 12 (tři nejlepší návrhy a Kdo žil dřív? u medailonků) a nález 4 |
| Prvním krokem K0 je oprava kontroly typů (`astro check` padá na typu pluginu sazby v `astro.config.mjs`) a `astro check` v `npm test` | Kontrola na GitHubu padá od 17. 10. 2026 a lokální `npm test` ji nepouštěl; nová chyba by v červených kontrolách zapadla |
| Pořadí K0, K1, T1, K2, K3, T2, R, O, Uzavření; komponenta vždy před texty | Kdo je na tvé straně má v revizi nejvyšší prioritu, prvky medailonků jsou nejlevnější, Slož argument jediný potřebuje nový obsah ověřený v pramenech |
| Navrženo k odsouhlasení před K0 (`docs/plany/interaktivita-v1.md`, otázky 1 až 9): text Kdo je na tvé straně v MDX s obaly, ne v YAML; prvky medailonků z pevného pravidla, ne náhodné; Dva životy v Době a lidech na všech stránkách osob | Prázdná odpověď znamená souhlas |

## 26. 10. 2026: Stoický týden, uzavření

| Rozhodnutí | Důvod |
| --- | --- |
| Stoický týden schválen, větev `stoicky-tyden` sloučena do hlavní větve a poslána na GitHub; plán a provedená zadání v archivu | Autor: „Schvaluju uzavření“ |
| Další větev je `interaktivita-v1` | Pořadí z 26. 10. 2026 (`docs/plan.md` › Další větve v pořadí) |

## 26. 10. 2026: Stoický týden, krok O

| Rozhodnutí | Důvod |
| --- | --- |
| Všech pět nálezů revize opraveno podle hotového znění; námitka nově „Epiktétos chtěl po svých žácích klid, a přesto jim říkal:“ | Odpovědi autora po R (obě prázdné, tedy souhlas) |
| Den 3 citát `seneca-ep-13-4` nese jako to, „jak to se strachem bývá“, ne jako odpověď na otázku, proč na nejhorší myslet. Opravuje důvod zapsaný u kroku T | Dopis 13, 4 je v Senekově dvojici rad „netrp předem“ (revize R, nález 3) |
| Mez dne 3 má jinou stavbu než meze dnů 2 a 4 („Nemoc, strach o někoho ani člověk, který ti ubližuje, sem nepatří“) | Znění z revize („Na … cvičení není“) by dalo tři dny po sobě stejnou větu |
| Meze dnů 1 až 4 a 7 říkají, komu to říct; hlídá to test v `tests/data/tydny.test.ts` | Pravidla týdne z podkladů, body 2 a 5 |

## 26. 10. 2026: Stoický týden, krok R

| Rozhodnutí | Důvod |
| --- | --- |
| Revize větve s verdiktem „po opravách“ (`docs/revize/stoicky-tyden-2026-10-26.md`): dva důležité nálezy (věta námitky, meze dnů 3 a 4) a tři drobné; opravy jdou do kroku O | Námitka upírala Epiktétovi klid, o který mu šlo; meze dnů 3 a 4 nedržely pravidla týdne z podkladů (nemoc a strach o někoho, „řekni to někomu“) |
| Nadtitulek karty týdne v Kam dál portrétů je „Zkus to žít · 7 dní“, stejně jako na stránce a kartě týdne | Jeden týden měl dva nadtitulky |

## 26. 10. 2026: Stoický týden, krok T

| Rozhodnutí | Důvod |
| --- | --- |
| Den týdne má nepovinné pole `poCitatu` (odstavce za citátem); den se skládá jako případ nebo otázka → citát → co uděláš ty. Text za citátem bez citátu zastaví sestavení | Bez něj by šest dnů ze sedmi končilo citátem jako tečkou a text by se k případu nevrátil (`atlas-psani` › Citáty) |
| Den 3 má citát `seneca-ep-13-4` (Seneca, Dopisy 13, 4) místo nepovinného `rukojet-3-hrnek` | Den je Senekův a citát odpovídá na otázku, proč na nejhorší myslet schválně; hrnek je o lásce k věci a její ztrátě. V atlasu tím zazní dvakrát (cesta 33, krok 5) |
| Den 5 má citát `seneca-ep-18-6-val` (Dopisy 18, 6) podle návrhu v podkladech; studentský text říká, že jídlo, pití, spánek, léky a teplo do cvičení nepatří | Odpovědi autora po P6 (2 a 4) |
| `seneca-ep-18-9` v cestě „Kolik je dost?“, krok 4, podává omezování jídla jako vzorné cvičení; doporučeno vyměnit ve větvi `antika-doplnky`, v tomto kroku beze změny | Odpověď autora po P6 (3): jen se podívat |

## 26. 10. 2026: Stoický týden, krok K, odpovědi autora

| Rozhodnutí | Důvod |
| --- | --- |
| Vstup z cest 5, 33 a 34 je karta týdne se sedmi dny (`TydenKarta.astro`): na posledním kroku pod závěrečným pravidlem a na přehledu cesty v Kam dál. Kde se ukáže, říká pole `nabizet.cesty` v datech týdne. Nahrazuje řádek v Kam dál z kroku K | Autor 26. 10. 2026: řádek v Kam dál je „dost nenápadně zahrabaný“, týden potřebuje přehlednou strukturu a místo, kde ho jde vidět. Pod pravidlem studenta neodvede dřív, než pravidlo napíše |
| Den 6 s jedním citátem, nadpis meze „Kdy přestat“ u všech dnů (mez dne 7 přepíše T), drobečky přes Lidé a směry, dokud nevznikne stránka směru | Autor 26. 10. 2026: souhlas s doporučeními 2 až 4 |

## 26. 10. 2026: Stoický týden, krok K

| Rozhodnutí | Důvod |
| --- | --- |
| Týden je data: kolekce `tydny` (`src/content/tydny/<id>.yaml`, schéma `src/lib/tydny-schema.ts`) a jedna šablona `/tyden/<id>/`. Sestavení zastaví chybějící citát, pramen nebo osoba a mezera v číslech dnů; test hlídá, že citát týdne nezazní víc než dvakrát v týdnu ani v týdnu a zbytku atlasu dohromady | Další týdny (epikurejský, sokratovský) přibudou bez přestavby; pravidlo „nejvýš dvakrát“ z `docs/pouceni.md` hlídá stroj |
| Přijetí týdne je výzva `tyden-<id>` (poznámka ze dne 7 u ní); hotové dny, den, na kterém student skončil, a věta sobě jsou v nepovinném poli deníku `tydny` s jedním časem změny `kdy`, dny žádná data nemají. Hotovo a psaní týden přijmou samy, Další den bez přijetí nic nezapíše | Rozhodnutí z 26. 10. 2026 (poznámky jen v deníku, značka hotových dnů bez dat a sérií); čas změny potřebuje spojení se souborem („vyhraje novější“), student ho nikde nevidí |
| Spojení deníku ze souboru: u téhož týdne vyhraje novější záznam celý (hotové dny se nesčítají); u výzvy zůstane dřívější přijetí a poznámka z té strany, kde se měnila později (`upraveno`) | Sečtení by vrátilo den, jehož značku student zrušil; poznámka bez času změny by se při spojení ztratila |
| Otevře se den, na kterém student skončil (po Hotovo další, po Další den ten, na který přešel), jinak den po posledním hotovém; odkaz `#den-N` otevře ten den. Stránka se sama neposune | „Student pokračuje dnem, na kterém skončil“ bez kalendáře; přeskočený den se nikde nepočítá |
| Vstupy: řádek v Kam dál na přehledu cest 5, 33 a 34 (kam vede Dokončit cestu) z pole `nabizet.cesty`, karta v Kam dál portrétů Seneky, Epiktéta a Marca, tichý odkaz v deníku, dokud týden není přijatý. Karty Věta pro sebe a Tři otázky večer beze změny | Poslední krok cesty končí závěrečným pravidlem; odkaz mezi textem a pravidlem by studenta odvedl dřív, než pravidlo napíše |
| V přípravě hodiny je týden jedno zastavení `t:<id>` (druh `tyden`, celá stránka); dny zastavením nejsou. Při promítání jde Hotovo i přijetí do deníku promítání | Zadání K: jeden odkaz, třída týden projde doma; promítání nic nezapíše |

## 26. 10. 2026: Stoický týden, založení větve

| Rozhodnutí | Důvod |
| --- | --- |
| Zkouška se studenty se odkládá, až autor studenty bude mít; pořadí větví pokračuje `stoicky-tyden`. Atlas zůstává zveřejněný s `noindex` | Autor zatím studenty nemá; ostatní větve na zkoušce nezávisí |
| Podklady P6 Stoického týdne (`docs/podklady/stoicky-tyden.md`): den 1 z Hovorů V, 1 místo II, 1; den 5 „Den bez jednoho pohodlí“ s Dopisem 18, 6 místo Dopisu 18, 5–9, s výslovnou větou, že jídlo, pití, spánek, léky a teplo do cvičení nepatří; den 7 jedna věta sobě a poznámka do deníku; dny 3 a 6 se převezmou z hotových karet a zkrátí; pořadí dnů z architektury; námitka „stoik beze citu“ jednou větou na první obrazovce a odkazem ve dni 2, bez nového Sporu; Gellius a Diogenés Laertios jen v listu pro učitele | Autor 26. 10. 2026: „Souhlasím s doporučeními“. Dopis 18, 5–9 je o nejhorším jídle a hladových dnech, což zadání zakázalo; II, 1 je výčet lidí, na které cvičení nesmí mířit |
| Poznámky Stoického týdne zůstávají jen v deníku v prohlížeči; týden přidá značku hotových dnů, bez dat a sérií; učitel poznámky nevidí a promítání do deníku nic nezapíše. Karet Zkus to žít je 18, ne 19 | Autor 26. 10. 2026 rozhodnutí přenechal mně. Deník je soukromý v localStorage a nic neodesílá; počet karet jsem přepočítal |

## 26. 10. 2026: Souhrnná revize antiky (P11), Uzavření: příprava zveřejnění

| Rozhodnutí | Důvod |
| --- | --- |
| Atlas se zveřejní na GitHub Pages v kořeni adresy `https://czempi123.github.io/`: repozitář `czempi123/atlas` se přejmenuje na `czempi123.github.io`, `astro.config` má `site`, `base` ne | Odpovědi po P13, otázka 3 (a): odkazy začínající `/` zůstanou, jak jsou; podadresa by znamenala úpravu asi 180 odkazů |
| Repozitář bude veřejný včetně `docs/`, `ucitel/`, podkladů a historie | Otázka 4: GitHub Pages na bezplatném účtu chce veřejný repozitář; kontrola repozitáře před zveřejněním nenašla nic, co veřejné být nemá |
| Do konce zkoušky se studenty má každá stránka `<meta name="robots" content="noindex">` ze základního rozvržení (dílna dál `noindex, nofollow`); `robots.txt` nic nezakazuje. Hlídá to `tests/e2e/noindex.spec.ts` | Otázka 5: vyhledávač musí stránku přečíst, aby značku viděl; po zkoušce ji sundá jeden commit i s testem |
| Web sestaví a nasadí `.github/workflows/pages.yml` po každém pushi do `main` (`npm ci`, `npm run build` s Pagefindem, `actions/deploy-pages`); `kontroly.yml` se nemění | Kontroly a nasazení zvlášť: nasazení nečeká na Playwright a kontroly běží jako dosud |
| Příběh s obrazem v kroku cesty ukazuje pod popiskem autora a licenci s odkazem na zdroj; profil je má dál v Pramenech. Hlídá to `tests/e2e/obrazky-licence.spec.ts` pro každou stránku v `dist/` | Kontrola licencí: čtyři vstupy cest (Stockdale, jeskyně, Cats, číše s loděmi) ukazovaly jen popisek. Licence všech 17 obrázků zveřejnění dovolují (CC0, volné dílo, CC BY-SA 2.5 u Sókrata, CC BY-NC-SA 4.0 u Seneky, obojí se jménem a licencí na stránce) |

## 26. 10. 2026: Souhrnná revize antiky (P11), krok P13

| Rozhodnutí | Důvod |
| --- | --- |
| Poučení z antiky jsou ve skillech, `docs/pouceni.md` má jen řádek s odkazem; `atlas-psani` zůstává jediným místem pro pravidla čtivosti | Zadání P13; skill je to, co se při psaní opravdu načte |
| `atlas-cesta`: stavba cesty podle látky (každé období aspoň jedna cesta jiné stavby, nové bloky dřív než další cesta stejné stavby); úvod a závěrečný odstavec naposledy a porovnané s cestami období; závěr se ptá na první tah; zastánci s mezititulky, nad asi 450 slov vždy; počty z jiných stránek do textu nepsat; číslo cesty jen v datech | Revize antiky, nálezy 1, 2, 4, 9, 10 a oddíl Monotónnost; závěr cesty 4 zastaral s novými hlasy |
| `atlas-revize`: nový krok Srovnej celek s ostatními cestami období; délka sama nález není | Šablona se v jednom celku neprojeví; autor nekrátí kvůli délce |
| `atlas-komponenta` a `docs/design.md`: zastavená kresba kreslí totéž co při omezeném pohybu, každá kresba s pohybem má test zastavení hned po načtení | Nález 5; pravidlo z Přesýpacích hodin platí pro všechny kresby |
| `atlas-osobnost`: scénu, kterou nese cesta, vypráví portrét kratší s odkazem na krok; u každé velké myšlenky otázka, jestli by jí student mohl pohnout. `atlas-data`: oddíl Prvky z dat | Nález 3; přání autora z 25. 10. 2026 (interaktivita všude, kde dává smysl, i u medailonků) |
| Poznámky pro budoucí skill `atlas-obdobi` v `skills/atlas-obdobi/poznamky.md` | Skill ještě není; poznámky leží tam, kde vznikne |
| `docs/design.md` dopsán i mimo kresby (čísla cest, hlavička na telefonu, Další cesta, `nenabizet`, délka cesty) | Krok O ho nechal po staru |

## 26. 10. 2026: Souhrnná revize antiky (P11), krok O

| Rozhodnutí | Důvod |
| --- | --- |
| Úvody a závěrečné odstavce všech deseti cest přepsané podle návrhů revize (s odchylkami v cestách 4, 6 a 34); závěr se ptá na první tah té cesty a nevyjmenovává, co student dělal | Odpověď 1 po S; jedna šablona v deseti cestách. Aristotelés se Sókratem nepřel (narodil se po jeho smrti), návrh pro cestu 6 opakoval otázku ze zpětné vazby kroku 2 |
| Poslední kroky se zastánci odpovědí mají mezititulky podle bloků; blok, který z deníku ukáže nejdřív zastánce studentových odpovědí, přijde ve větvi `interaktivita-v1` | Odpověď 2 po S |
| Číslo cesty student nevidí (Domů „První cesta“, karty a hlavičky „Cesta“); zůstává v datech, v přípravě hodiny a u velkých otázek | Odpověď 4 po S; cesty 33 a 34 nesou čísla z architektury |
| Na telefonu (pod 600 px) jsou cesty v hlavičce profilu řádek odkazů, od 600 px karty; společný profil má své malé karty | Odpověď 3 po S; u Seneky karty odsunuly desku pod první obrazovku |
| Kam dál hotové cesty nabízí Další cestu: první nehotovou podle deníku, nejdřív z téže otázky. Nové pole `nenabizet` v přehledu cesty; cesta 8 nenabízí cestu 33 | Nález 9; cesta 8 se slovu „nejhorší“ vyhýbá (test cesty 8) |
| Deník jde nahrát ze staženého souboru a spojí se s deníkem v prohlížeči: nic se nesmaže, u téhož vyhraje novější | Odpověď 8 po S: domácí průchody budou, protože se atlas před zkouškou zveřejní (odpověď 6) |
| Zastavená kresba kreslí obsah jako při omezeném pohybu (Třetí čára, Cesta ven), s testem zastavení hned po načtení | Nález 5 |
| Rozsah v `docs/architektura.md`: cesty 14 až 35 minut, průměrně 27, 35 cest kolem 16 hodin; štítek cesty 1 je 14 minut | Odpověď 7 po S; měřeno skriptem `slova-cesta` |
| Pořadí: P13 a uzavření této větve se zveřejněním na GitHub Pages (`noindex`), zkouška se studenty, `stoicky-tyden`, `interaktivita-v1`, `antika-doplnky`, skill `atlas-obdobi` a plán středověku (P12) | Odpovědi 5, 6, 10 a 11 po S |

## 25. 10. 2026: Souhrnná revize antiky (P11), krok S

| Rozhodnutí | Důvod |
| --- | --- |
| Verdikt souhrnné revize antiky: po opravách; záznam `docs/revize/antika-2026-10-25.md` s deseti nálezy (šest důležitých, čtyři drobné), žádný blokující | Antika drží historicky i argumentačně; napříč ji ale nese jedna šablona (úvody, závěry, poslední krok), nejdelší krok je na konci cest a dvě kresby po zastavení neukazují obsah |
| Úvody a závěrečné odstavce cest revize jen navrhla (hotové znění všech deseti), neopravila | Mění, co cesta studentovi slibuje; skill `atlas-psani` takové zásahy předává autorovi |
| Antika se kvůli stejnému pořadí bloků nepřestavuje; nové bloky (Dialog, Slož argument, Úryvek s otázkou) a jiné pořadí přijdou ve středověku | Cesty jsou schválené a každá zvlášť obstojí; přestavba by byla nový celek, ne oprava |
| Štítky času cest 1, 3, 5 a 6 přepočítané skriptem `slova-cesta` (15, 27, 23 a 19 minut) | Pocházely z doby před pravidlem, že se čas počítá, ne opisuje (`docs/pouceni.md`) |
| Nestálý test průchodu cesty 1: `pripravit` posune každý nehydratovaný ostrov do okna a čeká na hydrataci 15 s | Spadl při souběhu na nehydratovaném ostrovu kresby šatů; samotný prošel třikrát po sobě |
| Revize prošla všech devět bodů plánu, i když zadání v chatu mluvilo o osmi | Bod 9 (interaktivita) je v plánu větve od `004169c` jako přání autora |

## 25. 10. 2026: Skill atlas-psani

| Rozhodnutí | Důvod |
| --- | --- |
| Nový skill `atlas-psani` pro psaní i revizi každého studentského textu: co dělá dobrou knihu, úvody, citáty, příběh a informace dohromady, seznam strojových obratů, tři čtení po napsání | Autor chce, aby se atlas četl jako dobrá kniha, ne jako povinnost: příběhově a zároveň informativně, lidsky, s citáty navázanými na téma |
| Úvod (přehled cesty, profil, otázka) řekne, o čem text je, proč se studenta týká a co si odnese; osnovu kroků neshrnuje a nekončí v každé cestě stejnou formulí | Přání autora z 25. 10. 2026; dosavadní úvody cest často popisují stavbu cesty („Cesta začíná…“, „K člověku se dostaneme až potom“) |
| Citát odpovídá na otázku, kterou text těsně před ním položil, má uvozovací větu se situací a text se po něm vrací k případu; žádná sbírka citátů | Přání autora z 25. 10. 2026 |
| Oddíl Ať text nezní jako stroj žije jen v `atlas-psani` (doplněný podle Wikipedie o přechodníkové otevírky, trpný rod, stejnou délku vět, otázku se sebezodpovězením a stejnou šablonu napříč); `atlas-cesta`, `atlas-osobnost` a `atlas-revize` na něj odkazují, `atlas-data` a `atlas-overeni` jednou větou | Tři stejné kopie po padesáti řádcích se rozcházely a stály tokeny při každém načtení |
| Souhrnná revize antiky (P11) čte úvody, citáty a čtivost podle `atlas-psani` a navrhne nové znění úvodů všech deseti cest | Revize ještě neběžela a je první místo, kde jde pravidla použít napříč celou antikou |

## 25. 10. 2026: Interaktivita napříč atlasem

| Rozhodnutí | Důvod |
| --- | --- |
| Interaktivní kresby, animace a hry s myšlenkou patří všude, kde něco naučí: v cestách, profilech, na stránkách otázek, na mapě i u medailonků | Přání autora z 25. 10. 2026: interaktivní část je pro učení nejsilnější; jeskyně v cestě 3 a další kresby to potvrdily |
| Měřítko: student něco udělá a uvidí myšlenku, kterou by z textu pochopil hůř; ozdoba, body a pohyb bez obsahu ne; obsah vidět i v zastaveném obrázku | Navazuje na pravidla z celků 4 a 9 a na `CLAUDE.md` › Do atlasu nepatří |
| P11 přidává bod 9: inventura interaktivity na všech typech stránek a tabulka návrhů; nové komponenty vzniknou ve vlastní větvi (`interaktivita-v1`), P13 promítne hledání místa pro interaktivní prvek do skillů `atlas-osobnost` a `atlas-data` | U medailonků musí prvek vycházet z dat, aby posloužil všem osobám najednou, i v dalších obdobích |

## 25. 10. 2026: Souhrnná revize antiky (P11), plán větve

| Rozhodnutí | Důvod |
| --- | --- |
| Další krok je souhrnná revize antiky (P11) ve větvi `revize-antiky`, ne první cesta středověku | Autor zvolil 25. 10. 2026 z nabídky (P11, cesta 9, Stoický týden); pořadí z `docs/plan.md` |
| Stoický týden jako vlastní větev `stoicky-tyden` po P11, ne uvnitř revize | Nový obsah se sedmi cvičeními a nejspíš novou komponentou potřebuje vlastní podklady, psaní a revizi; revize jen řekne, kam se napojí |
| P11 jedním zadáním pro Fable 5.1 · high se záznamem psaným průběžně | Smysl P11 je srovnání napříč celky; rozdělení do více chatů by ho ztratilo |

## 25. 10. 2026: Celek 10 uzavřený

| Rozhodnutí | Důvod |
| --- | --- |
| Celek 10 „Co když přijde to nejhorší?“ je schválený, větev `celek-10` sloučená do hlavní větve (`7925ead`) a hlavní větev je na GitHubu; plán v `docs/archiv/plany/celek-10.md` | Autor nechal odpověď na schválení prázdnou; prázdná odpověď znamená souhlas |
| Nestálý test průchodu cesty 1 (`cesta.spec.ts:79`) se opraví v souhrnné revizi antiky (P11), ne v celku 10 | Prázdná odpověď, souhlas s doporučením; opravy celku 10 se cesty 1 netýkají |
| Hlavička Seneky se třemi cestami na telefonu zůstává beze změny do P11 | Prázdná odpověď, souhlas s doporučením; v P11 přibude Stoický týden |
| Další v pořadí je souhrnná revize antiky (P11) a Stoický týden, pak zkouška se studenty | Pořadí z `docs/plan.md`; cesta 33 byla poslední cesta antiky |

## 25. 10. 2026: Celek 10, opravy O

| Rozhodnutí | Důvod |
| --- | --- |
| Na tři otázky po P10 autor neodpověděl, platí doporučení: krok 2 podle nálezu 1; věta „Bránili svou vesnici.“ doplněna; portrét s Medailí cti zůstává | NHHC větu nese („villagers defending their community“, článek otevřen 25. 10. 2026); oříznutí nad límec by nechalo jen hlavu a medaile by z části zůstala |
| Všech sedm nálezů opraveno podle záznamu revize; karta „smich“ bez čárky před „a“ („Co z toho v rukou má a s čím by mu měl pomoct někdo jiný?“) | Dvě souřadné tázací věty spojené „a“ čárku nemají |
| V „Co by na to řekli“ kroku 7 navíc bez „nebát se předem“ (Dopis 98, 7) a se závěrem „samo trápení nepomáhá“ místo „trápit se dřív, než je nutné“ (98, 8) | Obě místa stála v celku třikrát (98, 7 i v krocích 5 a 8, 98, 8 ve Sporu a kroku 8); revize je nejmenovala, pravidlo o opakování je chytilo při přeměření |
| Zpětná vazba podmínky „los“ srovnaná s novým zněním („víc teď udělat nemůžeš“, „věc, kterou už neovlivníš“) | Stará věta „nemůžeš udělat nic“ opakovala rozpor, který nález 7 odstranil z podmínky |
| Čas cesty zůstává 29 minut | `slova-cesta.mjs` po opravách 3328 slov, 28,7 min |

## 25. 10. 2026: Celek 10, revize P10

| Rozhodnutí | Důvod |
| --- | --- |
| Verdikt „po opravách“; sedm nálezů jde do kroku O s hotovým zněním (`docs/revize/celek-10-2026-10-25.md`) | Čtyři důležité nálezy se týkají studenta, kterého k něčemu donutili, studenta s úzkostí, studenta, kterému někdo ubližuje, a opakování pramenů nad dvakrát |
| Jedenáct drobností opraveno rovnou (čísla let, přesnější podání Epiktéta a Seneky, pochvala na úvod zpětné vazby, krkolomná otázka Roztřiď, „vyzkoušel pod padákem“ v přehledu) | Jednoznačné opravy bez změny významu; testy tyto věty nehlídají |
| Nový pracovní skript `scripts/snimky-platno.mjs` fotí hodinu na plátně po zastaveních, u otevřené otázky i po Ukázat možnosti | Podoby na plátně se kontrolují v každé revizi; celek 9 na to měl jednorázový skript |

## 25. 10. 2026: Celek 10, krok P8 (cesta 33)

| Rozhodnutí | Důvod |
| --- | --- |
| Na devět otázek po P6 autor neodpověděl, platí tedy doporučení podkladů: Stockdalův paradox jen učiteli; Spor Seneca × Epikúros; pokus o sebevraždu, stolička a Medaile cti nikde, ani narážkou; bez řádku s Linkou bezpečí; kresba Maska; formální portrét U.S. Navy stažený; senátor (Agrippinus) bez jména; cvičení „Pět minut, jedna věc“ i do Stoického týdne; v portrétu Epiktéta jen karta cesty | Zadání P8: prázdná odpověď znamená souhlas (`docs/podklady/celek-10.md`, oddíl j) |
| Stockdalova slova („Pět let tam dole…“, laboratoř) stojí jen v textu kroků jako jeho vzpomínka („po letech napsal“), ne jako citát v datech | Schéma citátu vyžaduje osobu z dat a Stockdale do dat nepřibude (rozhodnutí z 23. 10. 2026); pramen `stockdale-courage` nese Volba v kroku 1 |
| Návrat má jeden případ, „Měsíc čekání“ (stěhování, o kterém se rozhodne za měsíc), ne tři | Schéma dovoluje jeden návrat na cestu; ze tří případů v podkladech je nejdál od nového případu Nominace (Finále by opakovalo sport, Zpráva fámu ze třetí podmínky) |
| Kroky 1, 2 a 3 mají blok před textem, který odpověď nese: Stockdalova věta, Epiktétova odpověď o studu a Epiktétův soud o senátorovi stojí pod blokem, ke kterému vede vlastní Kam dál | Citát nebo pointa před hlasováním by zněly jako odpověď předem (atlas-cesta, Poslední slovo před otázkou) |
| Kresba Maska: smyčka (maska drží na tváři, sjede stranou, leží vedle, zmizí a nasadí se znovu), dva pohledy (tvář menší, tvář skoro stejně velká); zastavená a při omezeném pohybu ukáže masku vedle tváře | Obsah kresby vzniká teprve pohybem, zamrzlý okamžik by tvář schoval (poučení z celku 9); druhá maska drží slabé místo Dopisu 24, 2 (slib „není to velké, nebo dlouhé“) |
| Roztřiď v kroku 5 má čtvrtý koš „Právem“ a jen cizí věty | Žádná karta nemusí skončit mezi zbytečnými strachy; vlastní karta by byla zpověď |
| Změň jednu věc v kroku 7 má třetí možnost „myslet na to každý den“ a jejím zastáncem v posledním kroku je Cicero (Tuskulské hovory III, 34) | Možnost, před kterou varuje námitka, je skutečný tah; Cicero ho v antice hájil, Seneca se k němu staví jen otázkou, jestli to je ještě promýšlení |
| Čas cesty 29 minut | `node scripts/slova-cesta.mjs` spočítal 28,7 min (3323 slov a ovládání) |

## 23. 10. 2026: Stockdale bez medailonku

| Rozhodnutí | Důvod |
| --- | --- |
| James Stockdale nedostane medailonek; jeho příběh nese jen text cesty 33. Architektura ho z medailonků období 8 vyřadila | Autor: „Ne, Stockdale nemá dostat medailonek“ |

## 23. 10. 2026: Celek 9 uzavřený

| Rozhodnutí | Důvod |
| --- | --- |
| Celek 9 „Kam mi mizí čas?“ je schválený, větev `celek-9` sloučená do hlavní větve (`390437e`) a hlavní větev je na GitHubu; plán v `docs/archiv/plany/celek-9.md` | Autor: „Ok tak schvaluju“ |
| Kontrola zastaveného pohybu u ostatních kreseb patří do souhrnné revize antiky (P11), ne do vlastní větve | Autor nechal odpověď prázdnou; prázdná odpověď znamená souhlas |
| Další v pořadí je cesta 33 jako celek 10, pak P11 a zkouška se studenty | Pořadí z `docs/plan.md` |

## 23. 10. 2026: Celek 9, krok O (opravy po revizi)

| Rozhodnutí | Důvod |
| --- | --- |
| Tři body Co rozhodnout po P10 platí, jak byly doporučené | Autor nechal odpovědi prázdné; prázdná odpověď znamená souhlas |
| Zastavené Přesýpací hodiny ukážou výsledek kola (písek dole po vrstvách), i když student pohyb zastaví hned po načtení; Pustit pohyb začne nové kolo. Odchylka od pravidla rámu „zastavená zůstane stát“, zapsaná v `docs/design.md` u kresby | Obsah kresby vzniká teprve pohybem; zamrzlý okamžik by ho studentovi nikdy neukázal a odporoval by textu pod kresbou |
| Spojencem studenta, pro kterého je volno výsada bohatých, je v kroku 8 Aristotelés s Politikou VII, 9 i s jejím závěrem; věta jmenuje řemeslo, obchod i práci na poli | Pramen (Ross, 1328b37–1329a2) vylučuje z občanství nejlepší obce i rolníky a důvod volna stojí právě u nich; navržené znění je vynechávalo |
| Vstup a přehled cesty 34 jsou bez Paulina a bez Dunaje; Paulinus a obilí zůstávají v kroku 1 a v portrétu Seneky | Vstup opakoval totéž třikrát a připisoval Paulinovi výzvu z 20, 1; IV, 3 se k místu vázat nedá |
| Posuvník a vrstva kresby „Někdo, něco“ (dřív „Někdo jiný“) | Hodiny, o kterých rozhodl telefon, v kresbě neměly jméno |

## 23. 10. 2026: Celek 9, revize P10

| Rozhodnutí | Důvod |
| --- | --- |
| Odpovědi po P8 platí, jak byly doporučené: kresba Přesýpací hodiny, jak je; Návrat s jedním případem; cesta 28 minut | Autor nechal odpovědi prázdné; prázdná odpověď znamená souhlas |
| Verdikt revize celku 9: po opravách; deset nálezů s hotovým zněním v `docs/revize/celek-9-2026-10-23.md`, pět drobností opravených rovnou (`58ecf8b`) | Blokující nález žádný; důležité jsou krok 4 a student, kterému je zle, zastavená kresba, spojenec pro námitku o bohatých, dvě zpětné vazby v Roztřiď a vstup cesty |
| Kde jsme kroku 1 je „Řím po smrti císaře Caliguly“, bez „několika let“ | Datace spisu je sporná (podklady a4) |

## 23. 10. 2026: Celek 9, krok P8 (cesta 34)

| Rozhodnutí | Důvod |
| --- | --- |
| Odpovědi v podkladech celku 9 (oddíl i) platí, jak byly doporučené: kresba Přesýpací hodiny, vstup bez obrázku, otázka 1 bez nového hlasu, starý správce obilí bez jména, čísla v kroku 5 slovy, Zkus to žít „Proč teď?“, slug `kam-mi-mizi-cas` | Autor nechal odpovědi prázdné; prázdná odpověď znamená souhlas |
| Kresba Přesýpací hodiny rozděluje hodiny dne podle toho, kdo o nich rozhodl (spánek, škola a rodina, tvoje volba, někdo jiný), ne podle činností; co student nerozdělí, „proteklo“ | Přiřadit činnosti „kdo rozhodl“ by za studenta musela kresba; telefon je jednou kamarádka, jindy další video |
| Návrat cesty 34 má jeden případ, Stěhování v sobotu; další dva případy z podkladů zůstávají v podkladech | Blok Návrat má jeden případ na cestu; děda v důchodu by opakoval starého správce, videohovor telefon z kroku 5 |
| Spor Seneca × Marcus jsou dvě rady dvěma lidem; prostřední poloha má za zastánce Seneku z O duševním klidu; pod Sporem jen žádost roku 62 jako Tacitovo podání | Podklady, oddíl d; pověst o roce 64 vynechána jako v celku 6 |
| Cesta 34 má na štítku 28 minut | Spočítáno skriptem `slova-cesta.mjs`; délka se kvůli délce nekrátí |

## 23. 10. 2026: Větev hodiny-v1 uzavřená

| Rozhodnutí | Důvod |
| --- | --- |
| Větev `hodiny-v1` (příprava hodiny) je schválená, sloučená do hlavní větve (`72e0e0b`) a hlavní větev je na GitHubu; plán v `docs/archiv/plany/hodiny-v1.md` | Autor: „Větev hodiny-v1 (příprava hodiny) schvaluji, vše po opravách (O) je v pořádku“ |
| Další v pořadí je celek 9 „Kam mi mizí čas?“, krok P8 (cesta 34 a doplnění otázky 1); P8 začne sloučením hlavní větve do `celek-9` | Zápis cesty čekal na sloučení hodin (plán celku 9); větev `celek-9` vznikla dřív a hodiny v ní zatím nejsou |

## 23. 10. 2026: Hodiny v1, krok O (opravy po revizi)

| Rozhodnutí | Důvod |
| --- | --- |
| Čtyři body Co rozhodnout po R platí, jak byly doporučené | Autor nechal odpovědi prázdné; prázdná odpověď znamená souhlas |
| Na stránce bez zastavení aktivní hodiny je lišta ve stavu mimo hodinu: „Hodina: Delfy · mimo hodinu“, Předchozí „Zpět na 2 z 8“ na poslední navštívené zastavení, Další na zastavení za ním, Přehled hodiny, Zavřít. Poslední navštívené zastavení je to, na jehož stránce student naposled stál, ať přišel jakkoli; drží ho aktivní hodina v `sessionStorage` (`posledni`) | Nejvýraznější tlačítko kroku (Další krok) i Kam dál z bloku vedou mimo hodinu; bez lišty by se student vrátil jen tlačítkem Zpět prohlížeče |
| Lištu mimo hodinu nemá stránka, dokud student na žádném zastavení nebyl, stránky `/hodina/…` (přehled hodiny a skladatel) a promítání | Přehled hodiny je cesta zpátky sám; na plátně se mimo hodinu nechodí |
| Návrat na přehled téže hodiny poslední navštívené zastavení nezapomene | Jinak by Přehled hodiny z lišty mimo hodinu lištu na dalších stránkách vypnul |
| Student na stránce hodiny vidí u bloku a kresby nadtitulek, jak stojí na stránce („Tvůj tah“, „Nejdřív sám“, „Zkus si to“); skladatel a tisk dál druh bloku. Katalog nese pole `nadtitulek`; výchozí nadtitulky komponent jsou na jednom místě (`src/lib/nadtitulky.ts`, `NADTITULKY_KRESEB` v `src/lib/kresby.ts`) a `scripts/hodiny-katalog.mjs` je ověří proti sestaveným stránkám | Učitel podle druhu vybírá, student podle něj nic nedělá; text komponenty a katalog se nesmějí rozejít |
| Hledání ve skladateli bere i štítek druhu zastavení („spor smrt“, „hlas seneca“), ne štítky předků | Učitel štítek u řádku vidí; štítek předka („Krok 4“) by k hledanému slovu přidal všechno v kroku |
| Na plátně je zbytek úseku menší než 32 px (asi jeden řádek) konec úseku: krok, po kterém by zbyl, dojede rovnou na konec, a z místa, odkud zbývá, jde stisk na další zastavení; obráceně při couvání | Posun o pár pixelů není na plátně vidět a učitel s klikačem neví, jestli stisk prošel |
| Roztřiď na plátně má Dát sem pod popisem koše přes jeho šířku, tlačítka v koších vedle sebe ve stejné výšce | Čtyři úzké koše lámaly název a popis po dvou slovech a Mám roztříděno bylo až na druhé obrazovce |
| Příchod na zastavení z lišty nebo ze stránky hodiny skočí na kotvu bez plynulého posunu (jednorázový příznak `skok` v aktivní hodině, třída `skok-na-zastaveni` na `<html>` do načtení stránky); Kam dál a obsah profilu se nemění | Na profilu Seneky stránka asi sekundu jela od začátku dolů přes všechny kapitoly |
| Promítat hodinu u studenta zůstává, jak je, dokud atlas není na webu | Doporučení revize; vrátit se k tomu s Režimem třídy |
| Tisk přehledu má pod názvem „Odkaz pro studenty: …“ s doménou; diakritika v názvu čitelně, mezera jako `%20` | Učitel s vytištěným přehledem má co napsat na tabuli; opsaná mezera by z adresy udělala hledání |

## 18. 10. 2026: Hodiny v1, revize R

| Rozhodnutí | Důvod |
| --- | --- |
| Pět bodů Co rozhodnout po H4 platí, jak byly navržené | Autor nechal odpovědi prázdné; prázdná odpověď znamená souhlas |
| Revize větve: verdikt po opravách, záznam `docs/revize/hodiny-v1-2026-10-18.md`; opravy jsou krok O, čtyři otázky v plánu větve › Co rozhodnout po R | Jeden důležitý nález (lišta po odbočce mimo hodinu zmizí) a sedm drobných |
| `scripts/kontrola-fokus.mjs` a `scripts/revize-axe.mjs` znají proměnnou `HODINA` (adresa stránky hodiny), aby kontrolované stránky měly lištu hodiny; průchody učitele a studenta drží `scripts/revize-hodiny*.mjs` | Lišta hodiny je jen v kartě, kde je hodina aktivní; bez toho kontrola fokusu lištu neviděla |

## 18. 10. 2026: Hodiny v1, krok H4 (podoba zastavení na plátně)

| Rozhodnutí | Důvod |
| --- | --- |
| Větev dostane krok H4 před revizí R: u bloku a kresby si učitel vybere podobu na plátně (celý blok, jen otázka a možnosti, otevřená otázka bez karet A–D, jen kresba). Podoba platí jen pro promítání, student doma vidí stránku celou | Autor: „hodit na plátno takovou horu textu je pořád trochu zavádějící“; chce si „natahat hlavně ty interaktivní prvky“ a celou stránku nechat jako možnost |
| Otevřená otázka skrývá karty A–D; zpětnou vazbu učitel ovládá už dnes tím, kdy klikne. Studenti hlasují rukou nebo si karty otevřou v telefonu přes odkaz hodiny a kdo si něco vybral, rozvede proč | Autor: „myslím ty karty A–D… třídní ankety a pak se o tom bavit“ |
| Každé promítání začíná s čistými bloky a nic z něj se nezapíše do deníku; během jednoho promítání se stav bloků drží v odděleném deníku promítání (sessionStorage). Student s lištou doma i ve třídě pracuje dál se svým deníkem | Autor: „aby to bylo na každou hodinu čisté“, výchozí stav 0; na učitelově počítači by jinak třída viděla volby minulé třídy. U studenta autor potvrdil: „u studentů to klidně nech, jde o to, jak to má být na plátně“ |
| Počty hlasů na plátně H4 nedělá | Statický web bez serveru hlasy z telefonů nesečte; patří k Režimu třídy |
| Podoby podle komponenty: Volba, Odkryj (Nejdřív sám), Spor, Změň jednu věc a Kdo žil dřív? mají celý blok, jen otázku a možnosti a otevřenou otázku; Roztřiď jen celý blok a možnosti; Závěr cesty jen celý blok; kresby celý blok a jen kresbu. Tabulka v `docs/design.md` › Podoba na plátně | Roztřiď bez karet nemá co ukázat; Závěr cesty je sám jen otázka a pole na vlastní pravidlo. U Odkryj jsou „možnosti“ skrytá část, ve skladateli proto „Jen otázka a odkrytí“ |
| Části bloku nesou pevné značky `data-cast` (hlava, scena, otazka, moznosti, akce, duvod, zpetna, dal, ulozeno, platno, popis); otevřená otázka ukáže z bloku jen přímé potomky `hlava` a `otazka` | Styly plátna nezávisí na třídách komponent; část, která do bloku přibude později, se v otevřené otázce neukáže, ani když ji nikdo neoznačí |
| V podobě „jen otázka a možnosti“ je skryté i vlastní psaní studenta (důvod, odpověď v Odkryj, vlastní karta, reflexe Sporu) | Ve třídě důvody zazní nahlas; pole na plátně by jen bralo místo. V celém bloku pole zůstává |
| Podoba jde do odkazu značkou za id (`~m`, `~o`, `~k`), verze odkazu zůstává 1; neznámá značka je celý blok | Ze stránky hodiny se promítá taky; starý odkaz bez značky platí dál |
| Ukázat možnosti platí jen pro právě promítané zastavení; přechodem jinam (i na téže stránce) se zapomene | Přání autora: při návratu na zastavení jsou karty zase skryté |
| Věta „… je uložený v deníku“ se na plátně neukazuje v žádné podobě | Na plátně by nebyla pravda: promítání píše do deníku promítání |
| Kresba v podobě Jen kresba vyplní plochu pod lištou; na plátně 4 : 3 a širším s ovládáním vpravo, široká kresba (víc než 1,8 : 1) s ovládáním pod sebou | Pod sebou by na 1280 × 720 zbylo na kresbu jen asi 185 px; vedle sebe se běžná kresba 340 × 240 zvětší přes celou výšku, široká by se vedle zmenšila |
| Na plátně užším než 1600 px mají Přehled hodiny a Celá obrazovka jen ikonu; pořadí „3 ze 4“ se nikdy nezkracuje | S tlačítkem Ukázat možnosti by se na 1280 px název i pořadí zkrátily na nic |
| Konec promítání (Esc, Ukončit promítání) stránku načte znovu; ta je do odchodu tichá (nezapíše otevřený krok, návštěvu, místo čtení ani dočtenou kapitolu) | Bez nového načtení by bloky dál ukazovaly volby třídy a s prvním klepnutím by je uložily do deníku. Nové načtení je běžná návštěva, kterou ale nikdo z žáků neudělal: deník po promítání zůstane, jak byl |
| Otevření stránky hodiny ji zapíše do oddílu Hodiny i učiteli, který z ní pak promítá; samo promítání nezapíše nic | Stránka hodiny neví, že učitel bude promítat; záznam „otevřená hodina“ je pravdivý a v deníku neškodí. Ze skladatele se promítá bez záznamu |
| Oprava z H3: u zastavení „celá stránka“ šlo couvat jen na začátek stránky, ne na předchozí zastavení | Začátek úseku ležel výš, než se stránka dá posunout (`horni` se teď drží nejméně na výšce lišty) |

## 17. 10. 2026: Hodiny v1, krok H3 (hodina pro studenta, lišta, promítání, tisk)

| Rozhodnutí | Důvod |
| --- | --- |
| Čtyři odpovědi v „Co rozhodnout po H2“ zůstaly prázdné, platí návrh: na telefonu výběr nad hodinou, nahraný soubor se neuloží sám, odkaz nese i zastavení, které v atlasu není, a lišta hodiny pozná hodinu ze `sessionStorage` | Prázdná odpověď znamená souhlas |
| Aktivní hodina karty je v `sessionStorage` pod `atlas-hodina-aktivni` i s adresami zastavení z katalogu (`src/lib/pruchod-hodiny.ts`). Stránka hodiny ji při každém otevření uloží znovu: zruší tím zavřenou lištu i promítání | Lišta na stránkách atlasu katalog nestahuje (335 zastavení, 107 kB) a skript v hlavičce pozná stránku se zastavením ještě před vykreslením |
| Lišta hodiny stojí nahoře, přilepená pod hlavičkou (48 px, `--hodina`), ne pevně dole. Lišta Obsah na profilu drží pod ní, `scroll-padding` a `scroll-margin` počítají s obojím; výšku hlavičky kroku cesty (o pár pixelů vyšší než token) skript měří | Dole už jsou spodní lišta telefonu a lišta kroku; plán větve lištu hodiny kreslil nahoře. Skript v `Zakladni.astro`, který hlídá fokus, dorovnává i prvek pod lištou hodiny při couvání tabulátorem |
| Aktuální zastavení na stránce: to, na které student přišel z lišty nebo ze stránky hodiny, pak to, na jehož kotvu ukazuje adresa, jinak první v pořadí hodiny. Odkaz na kotvu uvnitř stránky (Kam dál z bloku) aktuální zastavení přepíše | Zadání: „platí to, na které student přišel z lišty nebo podle kotvy“ |
| Předchozí a Další přeskočí zastavení, které v atlasu není; pořadí v liště („3 z 5“) ho počítá, aby sedělo s číslováním na stránce hodiny. Na kraji hodiny je tlačítko vypnuté (čárkovaný okraj). Předložka podle vysloveného čísla: „3 ze 7“, „1 z 5“ (`poradiZastaveni`) | Student nemá narazit na prázdnou stránku a číslo v liště má odpovídat přehledu |
| Mezi zastaveními na téže stránce (krok a blok v něm) se přechází bez nového načtení (`history.pushState`) | Bloky by po načtení přišly o rozepsanou odpověď v poli a promítání by probliklo |
| Zavřená lišta se v kartě neukáže, dokud student hodinu znovu neotevře ze stránky hodiny; v nové kartě hodina aktivní není | Zadání; hodina patří kartě, ve které ji student otevřel |
| Hlas otázky jako zastavení: s lištou zůstává stránka otázky, jak je (nejdřív Tvůj první názor), na plátně se hlasy ukážou hned | Doma platí „nejdřív student, pak filozof“; učitel, který hlas do hodiny vybral, ho promítá, a když chce nejdřív názor třídy, dá před hlas celou stránku otázky |
| Kapitola je dočtená (`prectene` v deníku, `kapitolaDoctena`), když byl vidět její konec a student v ní strávil aspoň tolik času, kolik trvá ji přelétnout při 500 slovech za minutu, nejméně 10 s. Čas běží, jen když je kapitola právě čtený oddíl lišty Obsah a karta je vidět; delší mezera (uspaný počítač) se počítá nejvýš 5 s | Sjetí na konec samo nestačí, to je přesně proletění. 500 slov za minutu je hranice, nad kterou se už jen přelétá; kapitola s 600 slovy chce asi 72 s |
| Doma projdi odškrtává textem „✓ prošel jsi“ u kroku (deník › cesty › navštívené kroky) a „✓ dočteno“ u kapitoly; skupina bez zbytku a hodina, která pokrývá celý profil, nic neukazuje | Zadání: odškrtnutí textem, ne barvou |
| Otevřené hodiny jsou v deníku v poli `hodiny` (adresa, název, kdy), nejnovější první, nejvýš deset; stejná adresa se přesune nahoru. Oddíl Hodiny stojí mezi Rozpracovanými a odpověďmi, Moje hodiny učitele zůstávají dole zvlášť | Zadání; deník zůstává verze 1 a starší deníky se načtou beze změny |
| Promítání zvětší písmo přes jediný token `--meritko` (1,5), kterým se násobí všechny velikosti písma v `tokens.css`; čtenářský sloupec má na plátně 1320 px, okraj 5 % šířky | Zadání: přes tokeny, ne zoomem prohlížeče. Na 1280 × 720 má text kroku 31 px a řádek kolem 70 znaků |
| Úsek zastavení s kotvou: předci úseku dostanou atribut a vložený styl skryje v obsahu stránky všechno ostatní (`:not(#kotva, #kotva *, [data-promitane-predek])`). U nadpisu oddílu (Doba a lidé, Myšlenky) je úsekem celý oddíl | Ostrov, který po hydrataci vykreslí blok znovu, by atribut na úseku ztratil; selektor podle id ho najde vždy |
| Obsah plátna je skrytý přes `display: none`, ne `visibility`, dokud skript neoznačí úsek a nenastaví polohu; obojí proběhne v jednom úkolu | Při omezeném pohybu `global.css` zkracuje přechody všech vlastností a `visibility` se pak objevila až po několika snímcích (axe hlásil tlačítka bez textu) |
| Šipka vpravo, PageDown a mezerník posunou o výšku plochy bez 12 % (nejméně 64 px, kus předchozí obrazovky zůstane vidět), nejvýš na konec úseku; na konci přejdou na začátek dalšího zastavení. Couvání přijde na předchozí zastavení **na jeho konec** | Couvání je tak přesný opak postupu: učitel se vrátí tam, kde před chvílí byl, a dalším stiskem jde po úseku nahoru |
| Posun na plátně je okamžitý, ne plynulý | Klikač se mačká rychle za sebou; plynulý posun by další stisk počítal z polohy uprostřed pohybu |
| Klávesy nesahají na pole, posuvník, přepínač a seznamy s vlastním ovládáním šipkami (`klavesaPatriPrvku`); tlačítku a odkazu patří mezerník a Enter. F funguje mimo pole; první Esc v celé obrazovce ji zavře (prohlížeč), další ukončí promítání. Ukončit promítání vrátí normální stránku na témže zastavení, fokus na Přehled hodiny | Zadání; v poli bloku se píše i písmeno f |
| Celou obrazovku (Fullscreen API) prohlížeč při přechodu na jinou stránku sám zavře. Atlas si přání pamatuje a zapne ji znovu první klávesou nebo klepnutím na nové stránce (bez nich to prohlížeč nedovolí) | Omezení prohlížeče. Pro plynulé promítání bez probliknutí doporučuju celou obrazovku prohlížeče (⌃⌘F na Macu, F11 ve Windows), ta přechody přežije |
| Promítat hodinu ve skladateli je jen u uložené hodiny a promítá pořadí, jak je zrovna ve skladateli; Přehled hodiny při promítání otevře stránku hodiny v normální podobě | Zadání („u uložené hodiny“); stránka hodiny je přehled, ne plátno |
| Tisk přehledu: jen na papíře (na obrazovce skrytý), číslo, štítek, kde stojí, název, celá adresa s doménou, poznámka; neznámé zastavení s id. Tokeny jsou v tisku vždy světlé (`@media print` v `tokens.css` s větší vahou než tmavý režim) | Tisk z tmavého režimu by dal na papír světlý text; přehled je pro učitele, poznámky tam patří |
| Stránka hodiny nemá drobečky a není v hledání (`hledat={false}`) | Otevírá se jen odkazem od učitele |

## 17. 10. 2026: Hodiny v1, promítání na plátně

| Rozhodnutí | Důvod |
| --- | --- |
| H3 dostane režim Promítat: ze stránky hodiny (a ze skladatele) se hodina promítá bez hlavičky a patičky, s větším písmem, jen s úsekem zastavení a s ovládáním klikačem (šipky, PageUp/PageDown, F, Esc). Odkrývání na pokyn, QR kód a jeden podnět na obrazovku zůstávají Režimu třídy | Autor: hodina má být „použitelná na plátně jako prezentace“. Stránky atlasu jsou psané na čtení zblízka a lišta hodiny by šla ovládat jen myší; klikač posílá šipky nebo PageUp/PageDown |

## 17. 10. 2026: Hodiny v1, krok H2 (skladatel hodiny)

| Rozhodnutí | Důvod |
| --- | --- |
| Tři body Co rozhodnout po H1 platí, jak byly navržené: id celých stránek s předponou bez části, Doba a lidé v katalogu, nepovinné pole `prectene` v deníku přidá H3 | Autor nechal odpovědi prázdné; prázdná odpověď znamená souhlas |
| Uložené hodiny jsou v localStorage pod `atlas-hodiny` jako `{ verze: 1, hodiny: [...] }` (`src/lib/hodiny-uloziste.ts`), odděleně od deníku; bez úložiště vydrží do zavření stránky. Každá položka se při čtení pročistí stejně jako soubor (`hodinaZeSouboru`) | Zadání H2; poškozená položka nesmí shodit seznam |
| Hodina dostane id při prvním uložení nebo stažení souboru, ne dřív; nahraná hodina si id ze souboru nechá, takže opakované nahrání téhož souboru hodinu přepíše, místo aby vznikla druhá | Stažený soubor a pozdější uložení musí mluvit o téže hodině |
| Nahraný soubor se otevře k úpravě jako neuložený; do úložiště se dostane až tlačítkem Uložit | Učitel nejdřív vidí, co nahrál; nic se nepřepíše samo |
| Hledání ve výběru počítá i s názvem stránky, kroku a kapitoly, do které zastavení patří („Epiktétos“ najde profil i s kapitolami, „Sókratés soud“ kapitolu Soud). Shoda filtru ukáže i předky jako souvislost slabším řezem | Při hledání jen v názvu zastavení ukázalo „Epiktétos“ jen řádek profilu a jeho hlasy; kapitoly nejmenují osobu |
| Náhled zastavení je jeho název jako odkaz do nové karty (šipka ↗, pro čtečky „otevře se v nové kartě“), ve výběru i v hodině; ne zvláštní tlačítko | Jedna zastávka tabulátoru méně u každého z 335 zastavení |
| Tlačítko u zastavení ve výběru je přepínač Přidat / Odebrat, jedno tlačítko, které změní text | Dvě různá tlačítka by po klepnutí vyměnila prvek s fokusem a fokus by se ztratil |
| Na telefonu je výběr nad hodinou (stejné pořadí jako v DOM a na notebooku) a počet zvolených zastavení drží řádek přilepený nad výběrem s odkazem K hodině; ne pevná lišta dole | Pořadí čtení a tabulátoru zůstane stejné jako na notebooku; dole už je spodní lišta webu a další pevná lišta by potřebovala úpravu skriptu, který hlídá fokus pod lištou |
| Smazání hodiny v deníku se potvrzuje přímo v řádku (Smazat hodinu · Nechat), ne dialogem prohlížeče | Vlastní potvrzení jde ovládat klávesnicí a vrací fokus; dialog prohlížeče testy ani čtečky dobře nesnesou |
| Odchod se skladatele s neuloženými změnami ohlídá dialog prohlížeče (`beforeunload`); hodinu nic neukládá samo | Zadání má Uložit jako akci; automatické ukládání by vytvářelo hodiny, které učitel uložit nechtěl |
| Vypnuté tiché tlačítko (`.blok__tl--tiche:disabled`) má v `global.css` čárkovaný okraj a tlumený text | Pravidlo z `atlas-komponenta`: vypnuté tlačítko musí vypadat vypnutě v každé variantě; tichá varianta styl neměla |
| `scripts/snimky-listy.mjs` umí `ULOZISTE` (hodnoty do localStorage před načtením) a `AKCE` (výraz ve stránce po načtení) | Skladatel a Moje hodiny bez uložené hodiny nic neukážou; snímky pro autora je potřebují naplněné |

## 17. 10. 2026: Hodiny v1, krok H1 (katalog zastavení a kotvy)

| Rozhodnutí | Důvod |
| --- | --- |
| Pět bodů plánu `hodiny-v1` platí, jak byly navržené | Autor nechal odpovědi prázdné; prázdná odpověď znamená souhlas |
| Katalog zastavení se skládá při sestavení (`katalogZastaveni` v `src/lib/hodiny.ts`, `/hodina/katalog.json`) z obsahu a dat; názvy bere ze stejných polí jako stránka a nic se v něm nepíše ručně. Kotvy proti `dist/` hlídá `scripts/hodiny-katalog.mjs` | Zadání H1; ručně psaný seznam by se rozešel s obsahem při první změně |
| Id zastavení má tvar `předpona:stránka[/část]`: `k:` cesta a krok, `o:` profil, kapitola a oddíl, `h:` otázka a hlas, `b:` blok, `p:` příběh. Celá stránka má předponu bez části (`k:<cesta>`, `o:<profil>`, `h:<otázka>`); autor to může v Co rozhodnout po H1 změnit | Plán dával id jen částem; stejná předpona pro stránku i její části drží, kam zastavení patří |
| V katalogu nejsou Moje stanovisko, Zkus to žít uvnitř kroku, Kam dál, Prameny, Návrat a medailonky; oddíl Doba a lidé v něm je | Stanovisko a výzva v kroku jsou části většího celku, Návrat nabízí jen deník; mini osa se současníky se do hodiny hodí |
| Názvy a kotvy oddílů profilu jsou v `src/lib/oddily.ts`, názvy kreseb v `src/lib/kresby.ts`, výchozí otázka Kdo žil dřív? v `otazkaKdoZil`; komponenty i katalog berou totéž | Dřív žily jen uvnitř komponent a katalog by je musel opsat |
| Závěr cesty (`ZaverCesty`) nese id bloku na kořeni v obou podobách, před hydratací i po ní | Jediné zastavení bez kotvy; bez ní by odkaz z hodiny skončil na začátku kroku |
| „Doma projdi“: krok nebo kapitola je v hodině, když v ní je sama nebo cokoli na ní; celý profil pokryje všechny kapitoly, přehled cesty kroky ne; stránky otázek se nepočítají | Odkaz na blok otevře celou stránku kroku, takže student krok v hodině viděl |
| Adresa hodiny nechává `:`, `/` a `,` v id nezakódované; nejvýš 60 zastavení a název do 120 znaků | Čitelný odkaz; zakódovanou adresu z prohlížeče funkce přečte taky |

## 17. 10. 2026: Větev hodiny-v1, plán

| Rozhodnutí | Důvod |
| --- | --- |
| Větev `hodiny-v1` má kroky H1 (katalog zastavení a kotvy), H2 (skladatel hodiny), H3 (hodina pro studenta), revizi, opravy a uzavření; plán je v `docs/plany/hodiny-v1.md` | Autor: „Ok, tak prosím napiš ho“ |
| Návrh k potvrzení (oddíl Co rozhodnout v plánu): zastavení jsou odkazy na místa v atlasu s lištou hodiny, ne poskládaná stránka; poznámky učitele nejdou do odkazu pro studenty; vstup pro učitele v patičce a v deníku; tisk jen jako přehled pro učitele; celé stránky jdou do hodiny bez kotvy, medailonky ne | Bloky jsou ostrovy se stavem v deníku a mimo svou stránku by přišly o souvislost; studentská navigace zůstává čistá. Prázdná odpověď autora znamená souhlas |
| Režim třídy není součástí větve; naváže na lištu hodiny | Plán v `docs/plan.md`: „Režim třídy na ni naváže“ |

## 17. 10. 2026: Větev medailonky uzavřena

| Rozhodnutí | Důvod |
| --- | --- |
| Autor větev `medailonky` (P9) schválil; je sloučená do hlavní větve slučovacím commitem bez přepisování historie a hlavní větev je na GitHubu. Plán je v `docs/archiv/plany/medailonky.md`, zadání v `docs/archiv/zadani/medailonky.md` | Autor: „Větev medailonky schvaluji: sluč ji do main a pošli main na GitHub.“ |
| Medailonek má 34 osob. Lucretius, Konfucius a Pýthagorás zůstávají bez stránky, dokud data nedoplní místo (Lucretius) nebo doložený vztah (Konfucius, Pýthagorás) | Medailonek se skládá jen z dat; bez místa nebo vztahu by měl prázdné oddíly a místo ani vztah se nevymýšlí |
| Další v pořadí je `hodiny-v1`, pak cesty 34 a 33 a souhrnná revize antiky (P11) se zkouškou se studenty | Pořadí z `docs/plan.md` beze změny |

## 17. 10. 2026: Medailonky, krok O (opravy po revizi)

| Rozhodnutí | Důvod |
| --- | --- |
| Autor nechal všechny čtyři odpovědi k nálezům 5, 6, 9 a 10 prázdné: platí návrhy revize (nové „proč“ Eudoxa, Démokrita a Anaxagora, „Otevřít stránku“) | Pravidlo: prázdná odpověď znamená souhlas |
| Nadtitulek karty Kam dál u medailonku říká, kdo je ve vztahu činný („Koho četl“, „Četla ho a navázala“, „S kým se přel na dálku“, „Přel se s jeho učením“, „S kým se přel“, „Polemizoval s ním“), s rodem obou lidí; funkce `roleNaKarte` v `src/lib/medailonek.ts`. Řádky Doby a lidí si dál berou `roleVztahu`, protože pod nadpisem skupiny se čtou správně | Karta stojí bez nadpisu skupiny a jméno pod nadtitulkem čte student jako podmět (nález 1) |
| Řádek Doby a lidí u tradovaného vztahu končí „ · vypráví se“ (stejné slovo jako karta v Mapě a čase a legenda, konstanta `LEGENDA_TRADOVANY`); platí i na schválených profilech (Sókratés, Platón, Prótagorás, Diogenés, Parmenidés) a na 17 medailoncích | Rozhodnutí M3 počítalo s tím, že stránka tradovaný vztah označí (nález 2) |
| `roleVztahu` zná rod podle toho, kdo je podmět (čtenář u vlivu přes texty, kritik u polemiky), a nadpisy skupin mají rod osoby stránky („Koho četla“, „Kdo se s ní přel později“, „Četli ji a navázali“). Společný profil Kratéta a Hipparchie má nadpisy beze změny (mužský rod), popisky řádků už s rodem | Nález 3; u dvojice nemají nadpisy jednoho podmětu a dnes tam žádná dotčená skupina nestojí |
| Poznámka vztahu Xenofón → Zénón z Kitia bez úvodního „vypráví se, že“ | Slovo teď přidává popisek tradovaného vztahu; jinak by se zdvojilo |
| Tlačítko karty v Mapě a čase je „Otevřít stránku“ pro portrét, profil i medailonek | Nález 9; atlas hloubky viditelně rozlišuje |
| Další v pořadí: uzavření větve po autorově schválení | Plán větve `docs/plany/medailonky.md` |

## 17. 10. 2026: Medailonky, krok R (revize větve)

| Rozhodnutí | Důvod |
| --- | --- |
| Autor nechal všech deset řádků Pro autora z vlny 3 prázdných: platí doporučení (Konfucius a Pýthagorás bez stránky, polemika s Pýthagorou se nezapisuje, Hypatia–Plótínos a tři vztahy z literárních scén jako tradované, Cicero bez směru, Plótínovo narození přibližné, nové věty Anaximandra a Aspasie, devět medailonků bez desky, Lucretius bez stránky) | Pravidlo: prázdná odpověď znamená souhlas |
| Verdikt revize: po opravách (`docs/revize/medailonky-2026-10-17.md`); větev se uzavře až po kroku O | Kam dál na osmi medailoncích obrací vztah, Doba a lidé neoznačuje tradované vztahy a u Hypatie nesedí rod; jsou to opravy v kódu, které mění i popisky na schválených profilech |
| Předpoklad z M3, že stránka označí tradovaný vztah slovem „vypráví se“, neplatí: dělá to jen karta v Mapě a čase. Oprava je v kroku O (řádky Doby a lidí dostanou „ · vypráví se“) | Řádky skupin příznak `tradovany` nečtou; souhlas autora s tradovanými vztahy z M3 na tom stál |
| Opraveno v revizi: Anaximandrovo „kdo“ („Thalétův krajan“), „roku 415 n. l.“ u Hypatie, čtyři poznámky vztahů čitelné z obou stran (Speusippos, Theofrastos, Zénón z Eleje, Aristofanés), pramen vztahu Xenofón → Zénón z Kitia (`dl-vii-2`), Britannica u Aristippa | IEP o deseti letech nemluví; poznámka se čte na obou stránkách vztahu; IEP o kynicích příběh se ztroskotáním nemá; Britannica potvrzuje rok úmrtí asi 355 |
| Navrženo autorovi: nové „proč“ Eudoxa (teorie poměrů), Démokrita (zvyk a atomy) a Anaxagora (za co ho obžalovali), „Otevřít stránku“ na kartě v Mapě a čase | Věta má říkat, proč si člověka pamatujeme, a neopakovat atribut; atlas dnes hloubky stránek viditelně rozlišuje |
| „Abdéra“ v datech a „z Abdér“ ve větě, „Akragás“ a „Akragantu“ zůstávají | Ustálené české tvary a správné skloňování, ne nesoulad |
| Další v pořadí: O (opravy po revizi), pak uzavření | Plán větve `docs/plany/medailonky.md` |

## 17. 10. 2026: Medailonky, krok M3 (data třetí vlny)

| Rozhodnutí | Důvod |
| --- | --- |
| Čtrnáct ze šestnácti osob dostalo medailonek; Konfucius a Pýthagorás ne | Nemají žádný vztah k nikomu, kdo v datech je, a bez vztahu medailonek nevznikne; kritérium se kvůli nim nemění |
| Jedenáct nových vztahů, z toho šest tradovaných (Empedoklés → Gorgiás, Gorgiás → Isokratés, Anaxagorás → Sókratés, Aspasie → Sókratés, Plótínos → Hypatia, Démokritos → Pyrrhón) | Každý má pramen, který jsem otevřel; tam, kde ho podává jen antická tradice nebo jedna literární scéna, je označený `tradovany` (podklady `docs/podklady/medailonky-vlna-3.md`) |
| Nezapsány: Karneadés → Cicero, Gorgiás → Aspasie, Platón → Isokratés, Plútarchos → Hypatia, polemika mezi současníky proti Pýthagorovi | Karneadés nic nenapsal; IEP říká jen „may have been“; můj pramen Platóna nejmenuje; BEA myslí Plútarcha z Athén; nadpis „Znali se a přeli se“ by tvrdil známost (komentář ve `vztahy.yaml`, celek 7) |
| Nové „proč“ u Anaximandra, Anaximena a Hypatie; nové „kdo“ u Anaximandra, Anaximena, Aspasie a Cicera | Věta nesmí podávat připisovanou zprávu jako fakt (mapa), obsahovat výhradu („snad“), opakovat atribut (astroláb), tvrdit, co pramen neříká („vzdělaná“), ani končit zkratkou letopočtu |
| Plótínovo narození je přibližné, Anaxagorův pobyt v Athénách přibližný | SEP rok narození jen vyvozuje; odchod z Athén klade mezi 436 a 430 |
| Cicero nemá směr Akademie | Přidá se s profilem, aby nepřibyl do výpisu směru bez textu o něm; IEP říká, že se k Akademii hlásil |
| Žádný atribut nepřibyl | Prameny nenesou předmět, který by seděl na hotovou ikonu; kámen (Anaxagorás) a gnómón (Anaximandros) by potřebovaly novou ikonu a jsou nejisté |
| Další v pořadí: R (revize větve), pak uzavření | Plán větve `docs/plany/medailonky.md` |

## 17. 10. 2026: Medailonky, krok M2 (data druhé vlny)

| Rozhodnutí | Důvod |
| --- | --- |
| Všech jedenáct osob druhé vlny dostalo medailonek; Zénón z Eleje s hloubkou `profil`, profil později | Data prošla kritérii a ověřením proti pramenům; stejný postup jako u Chrýsippa v M1 |
| Roky Eudoxa jako `rozmezi` (408–390, 355–340) při základním roce z MacTutoru | MacTutor (408–355) a SEP v hesle Archytas (ca. 390–340) se rozcházejí o osmnáct let; rozmezí ukáže rozpor, aniž by atlas vybíral |
| Věta „proč“ nesmí opakovat ani vztah, ani atribut; přepsáno u osmi osob | Na stránce stojí obojí pod sebou |
| Alkibiadovo „proč“ říká jeho vlastní čin (výprava na Sicílii, přeběh ke Spartě), ne ochranu Sókrata u Délia | Symposion 221a: Alkibiadés jel na koni a Sókrata nechránil, jen slíbil, že s ním zůstane |
| Medailonek bez atributu zůstává bez desky (pět osob), atribut se nevymýšlí | Prameny nenesou předmět, který by seděl na hotovou ikonu |
| Britannica údaje z dřívějšího ověření zůstávají, u Aristofana je podložen souhrn | Britannica `curl` nepustí; Wikipedii mezi prameny nezapisujeme |

## 17. 10. 2026: Medailonky, krok M1 (data první vlny)

| Rozhodnutí | Důvod |
| --- | --- |
| Sedm osob první vlny dostalo medailonek: Plútarchos, Chrýsippos, Antisthenés, Xenokratés, Chairefón, Démokritos, Kritón. Podklady jsou v `docs/podklady/medailonky-vlna-1.md` | Data prošla kritérii (`tests/data/medailonky.test.ts`) a byla ověřená proti pramenům, které jsem otevřel |
| Lucretius medailonek nedostal | SEP nezná jeho rodiště ani místo působení a test místo vyžaduje; místo z odhadu (Řím) by byl údaj bez pramene |
| Chairefón dostal medailonek, i když jeho rok narození (asi 470) nemá pramen v datech; Wikipedie mezi prameny nepřibyla | Rok je přibližný a test prošel; skill uznává SEP, IEP a Britannicu; otázka pro autora je v podkladech |
| Plútarchos nemá směr; studium v Athénách je od roku 66, přibližně | SEP: příslušnost k Akademii je sporná; rok je odhad z jeho vlastního svědectví (O delfském E 385B) |
| U Antisthena „kdo“ říká, že byl synem Athéňana a Thrákyně; místo Athény je z Diogena Laertia VI (nový pramen `dl-vi-1`) | IEP: byl `nothos` bez athénského občanství, samotné „Athéňan“ je nepřesné; IEP místo neuvádí |
| Nové „proč“ u Zénóna z Kitia (cíl života: soulad) a Plútarcha | Stará věta Zénóna opakovala atribut sloupoví, stará věta Plútarcha vztah k Epikúrovi; na stránce stojí pod sebou |
| Přehled cesty píše u odkazu na medailonek „Jméno: medailonek“, ne „celý příběh“ | Dvě věty z dat nejsou celý příběh; změnil se jen popisek v `src/pages/cesta/[cesta]/index.astro` |
| Odpovědi na tři otázky z M0 platí tak, jak byly navrženy (medailonek bez atributu má hlavičku bez desky, karta v Mapě a čase u medailonku říká „Otevřít portrét“, Kam dál má nejvýš tři položky) | Autor je v zadání M1 nechal prázdné, což znamená souhlas |
| Test Doba a lidé u Sókrata je obecný: odkaz mají právě ti, kdo mají stránku (čte se z `lide.yaml`) | Další vlny nemusí přepisovat jmenné výjimky v testu |
| Další v pořadí: M2 (druhá vlna, 11 osob) | Plán větve `docs/plany/medailonky.md` |

## 17. 10. 2026: Medailonky, krok M0 (inventura, skill atlas-data, šablona, plán)

| Rozhodnutí | Důvod |
| --- | --- |
| Medailonek je stránka `/osobnost/<id>/` složená jen z dat (`StrankaMedailonku.astro`): jméno, roky, místo, období, věty kdo a proč, cesty a otázky, deska s atributem, Doba a lidé, Kam dál, Prameny. Ručně se nepíše nic. | Zadání P9; medailonek „vzniká z dat“ už v `docs/plan.md` (Šablona osobnosti ve třech hloubkách). |
| Stránku zapíná příznak `medailonek: true` v `lide.yaml`, ne automaticky splněná kritéria. Kritéria (roky, místo narození či působení, jedna věta kdo a proč do 25 slov bez tykání, aspoň jeden vztah) hlídá `tests/data/medailonky.test.ts`. | Formálně by prošlo 23 osob z 35 i s neověřenými větami; stránka má vzniknout až po ověření dat. |
| Profil a medailonek sdílí jednu trasu `src/pages/osobnost/[id].astro`, která jen rozhoduje mezi `StrankaProfilu.astro` a `StrankaMedailonku.astro`. Osoba s profilem nesmí mít příznak; sestavení se zastaví. Adresu všude skládá `adresaStranekOsob()` (`src/lib/stranky-osob.ts`). | Dvě dynamické trasy na téže adrese Astro neumí; jedno místo pro adresu znamená, že odkazy na nový medailonek přibudou všude samy. |
| Medailonek bez atributu a bez obrazu nemá desku; věty kdo a proč stojí v hlavičce pod jménem. Kam dál má nejvýš tři položky (lidé se stránkou, Mapa a čas, do tří Lidé a směry). | Prázdná mince vypadala jako chybějící obrázek (iniciála je zakázaná); na telefonu jsou obě věty na první obrazovce; Kam dál má na notebooku tři sloupce. |
| První dva medailonky: Kleanthés a Zénón z Kitia (nejúplnější data), data beze změny. Zbylých 35 osob ve třech vlnách podle toho, kde jejich jméno už stojí bez odkazu: 8, 11 a 16 osob (`docs/plany/medailonky.md`). | Zadání M0: nejdřív ti, na které už vedou jména bez odkazu. |
| Skill `atlas-data` vznikl (`skills/atlas-data/`); vlny vyplňuje Sonnet 5.5 · medium, sporné prameny Opus 5.5 · high se skillem `atlas-overeni`. | Katalog promptů (P9); skill je psaný tak, aby hromadné vyplňování nepotřebovalo další vysvětlování. |

## 17. 10. 2026: Větev doba-odkazy uzavřena

| Rozhodnutí | Důvod |
| --- | --- |
| Autor schválil větev `doba-odkazy` (O1: jména v Době a lidech jako odkazy). Je sloučená do hlavní větve, plán větve je v `docs/archiv/plany/doba-odkazy.md` a hlavní větev je na GitHubu. | Pravidlo z 2. 10. 2026: GitHub po schválení autorem. |
| Další v pořadí: `medailonky` (P9). | Pořadí v `docs/plan.md`; medailonky autor chtěl 15. 10. 2026. |

## 17. 10. 2026: Jména v Době a lidech jako odkazy (větev doba-odkazy, O1)

| Rozhodnutí | Důvod |
| --- | --- |
| Jméno člověka s vlastní stránkou je v Době a lidech odkaz na ni, ve skupinách vztahů i v řetězu Kdo navazoval. Adresu dává `adresaOsoby` (Kratés i Hipparchia vedou na `/osobnost/krates-a-hipparchia/`). | Doporučení revize celku 8; autor potvrdil návrh prázdnými odpověďmi. Až P9 přidá medailonky, odkazy přibudou samy. |
| Odkaz je jen jméno: bez „Otevřít“ a bez šipky, inkoustový text s tenkým podtržením v barvě období (při najetí silnějším), stejné písmo jako jména bez odkazu. | Rozpoznatelný jako odkaz, ale tišší než nadpis; stejný jazyk jako jména vztahů na kartě v Mapě a čase. |
| Lidé bez stránky a osoby, o kterých stránka je, zůstávají prostým textem; osoba stránky v řetězu zůstává zvýrazněná tučně. Mince, mini osa a mini mapa se nemění. | Odkaz na stránku, na které člověk už je, by nikam nevedl; mince by zdvojila cíl dotyku. |
| Cíl dotyku odkazu je 24 px (inline-block a 2 px nahoře i dole), ne 44 px. | Jméno v seznamu je odkaz v textu, ne ovládací prvek; 44 px by roztáhlo řádky seznamu. WCAG 2.5.8 žádá 24 px. |

## 17. 10. 2026: Celek 8 uzavřen

| Rozhodnutí | Důvod |
| --- | --- |
| Autor schválil celek 8 „Čí život vlastně žiju?“ i s opravami po revizi („vše schvaluji“). Větev `celek-8` je sloučená do hlavní větve, plán větve je v `docs/archiv/plany/celek-8.md` a hlavní větev je na GitHubu. | Pravidlo z 2. 10. 2026: GitHub po závěrečné revizi celku a schválení autorem. |
| Další v pořadí: jména v Době a lidech jako odkazy (malý krok přes všechny profily), pak `medailonky` (P9). | Doporučení revize celku 8; medailonky autor chtěl 15. 10. 2026. |

## 16. 10. 2026: Opravy celku 8 po revizi

| Rozhodnutí | Důvod |
| --- | --- |
| Autor poslal zadání oprav se sedmi prázdnými řádky odpovědí: platí všech devět nálezů revize v hotových zněních a všechna doporučení k otevřeným bodům. | Pravidlo z 4. 10. 2026 (prázdné = souhlas s návrhem). |
| Krok 5: výtky Sókrata, Platóna a Epiktéta míří na pohrdání, které potřebuje diváky; „Kdo dělá opak jen proto, aby se vymezil, řídí se pořád tím, co se čeká.“ Ruší se „Ze všech tří výtek plyne totéž. Kdo dělá opak toho, co se čeká…“ | Student, který se od rodiny liší tím, kým je, nedělá opak kvůli divákům; „plyne totéž“ byl náš závěr podaný jako jejich. |
| Čas dávaný druhým je „tvůj, když víš, komu a proč ho dáváš“ (myšlenka 3, Zkus to žít „Čí byla ta hodina“, hlas Hipparchie na otázce 1). Ruší se „protože chceš“. Karta Zkus to žít připouští „klidně i kratší chvíli“. | Pečující student to dělá vědomě, ne proto, že chce; pravidlo podkladů zní „vědomě“. |
| Hipparchiini rodiče Kratéta jen požádali, ať jí to rozmluví (DL VI, 96). Nikde „svěřili rozhodnutí“, „nabídli“ ani „jeho přece poslechne“ (kroky 1, 7, 8, Volba `cesta7-komu-patri`, list pro učitele). | Silnější než pramen a dělalo z rodičů lidi, kteří rozhodují přes hlavu dcery. |
| Spor Kratés × Aristotelés: scéna říká i „dobrým se člověk stává zvykem“, Kratés odpovídá cvikem („I kynik se cvičí celý život, jako atlet nebo flétnista…“). Zdroje Sporu mají `dl-vi-69` (pramen DL VI, 69–75); `dl-vi-71` ze zadání je v datech id citátu, ne pramene. Komentář YAML říká, že výklad cviku je Diogenův (DL VI, 70–71) a strana mluví za kyniky. | Kynik má odpověď na nejsilnější Aristotelův argument a cesta ji sama říká v kroku 2. |
| Atribut Hipparchie „Proč člunek?“: „Od žen se čekalo, že stráví čas u stavu. Hipparchia si vybrala filozofii.“ Myšlenka 3 bez věty „Čas, který ji čekal u stavu, dala vzdělání.“ Znění revize („Patřil ke stavu, u kterého…“) je zkrácené. | Atribut prozrazoval pointu hostiny a obraz byl v celku čtyřikrát. Delší znění revize posunulo na 390 px první odstavec o řádek pod lištu (752 px, test `krates-hipparchia` hlídá 742); kratší drží 732 px jako dřív. |
| Krok 5: Zénónův stud je vysvětlený hrncem polévky („Takový stud chtěl kynik vyhnat. Epiktétův kynik se má stydět za to, co je špatné.“). Hrnec je v celku dvakrát (kapitola 03, krok 5). | Dva různé druhy studu pod jedním slovem; Zénón v cestě dřív nezazněl. |
| Krok 7: spojencem odpovědi „Kratétovi“ je Sókratés z Platónova Kritóna 47b–d (atlet podle lékaře nebo trenéra, ne podle mínění všech); ruší se Platón s Ústavou. List pro učitele to říká. Věta o rodičích končí „o pomoc požádali právě Kratéta“ (ne „jeho“), aby zájmeno nepadlo na Sókrata. | Kritón mluví přesně o tom, na koho dát; poučení o zájmenech za větou se dvěma muži. |
| Změň jednu věc „Nikdo se nedívá“: možnost „Jiná nadutost: potřebuje dokázat, že je nad věcí.“ | Možnost „chce, aby ho viděli“ v podmínce bez diváků nedávala smysl. |
| Krok 6: „Stačil k tomu kdokoli, kdo nahlas řekl, co vidí.“ | Spojenec u Asche nebyl kamarád; vylučovaný student to tak nemá číst. |
| Hlavička dvojice na telefonu, pointa „Dva lidé, jedna mošna.“, nadtitulek a kresba Třetí čára zůstávají; jména v Době a lidech jako odkazy jsou samostatný krok po sloučení celku 8. | Doporučení revize, autor nechal prázdné. |

## 16. 10. 2026: Revize celku 8 (P10)

| Rozhodnutí | Důvod |
| --- | --- |
| Autor nechal šest řádků odpovědí prázdných: revize ke všem dává doporučení (záznam `docs/revize/celek-8-2026-10-16.md`), nálezy čekají na schválení v zadání oprav. | Pravidlo z 4. 10. 2026; zásadní nálezy revize se bez autora neopravují. |
| Spojenec v kresbě Třetí čára sedí čtvrtý podle Asche 1951 (s. 231 přetisku: „The partner was always seated in the fourth position“). Ruší se věta záznamu z 16. 10. 2026 (P8), že čtvrté místo je náš obraz. Délky čar jsou z prvního kritického kola (Asch 1956, Tabulka 1, Trial 1), ne z „prvního kola“. | Revize četla Asche 1951 a 1956 v přetisku; atlas nemá připisovat sobě, co udělal autor pokusu (poučení z celku 7). |
| Diogenovo Kam dál vede i na cestu 7 a na společný profil; úvod jeho profilu říká „nedával jim takovou váhu jako přírodě“ (dřív „žádnou váhu“). | Diogenés je filozof cesty 7 a Kratétův učitel; DL VI, 71 dělá rozdíl, který cesta 7 drží. |
| Tentýž detail nejvýš dvakrát v celku platí i pro Péru, spoluobčana Diogena, Epiktétovu podmínku (III, 22, 19) a „hůl a velká ústa“ (III, 22, 50): třetí výskyty revize škrtla rovnou. „Čas u stavu“ (atribut, kapitola 05, myšlenka 3, hlas) čeká na nález 5. | Poučení „Celek“. |
| Doporučení: Platóna jako spojence odpovědi „Kratétovi“ nahradit Sókratem z Kritóna 47b–d; jména v Době a lidech jako odkazy samostatným krokem po sloučení celku 8; hlavička dvojice, pointa, nadtitulek, kresba a protihlas druhé Kratétovy myšlenky beze změny. | Kritón mluví přesně o tom, na koho dát, a je doložený; odkazy v Době a lidech mění všech dvanáct profilů. |

## 16. 10. 2026: Cesta 7, kresba Třetí čára a hlas Hipparchie (P8)

| Rozhodnutí | Důvod |
| --- | --- |
| Autor nechal všech pět řádků odpovědí prázdných: platí doporučení z podkladů a z oddílu Po P7. | Pravidlo z 4. 10. 2026 (bez mezikroku schvalování). |
| Cesta 7 má osm kroků podle Návrhu kroků v podkladech; zastánci (krok 7) a závěr (krok 8) jsou dva kroky, nový případ a zastánci taky. Čas 30 minut (`slova-cesta.mjs`: 3 427 slov, 29,3 minuty). | Poučení z celku 7: pod nadpisem případu student zastánce nenajde. |
| Vstup říká Kratétovu podmínku citátem `dl-vi-96-zenich` (v celku poprvé; profil ji má nepřímou řečí). Výbava se nevyjmenovává, plášť a hůl ukazuje jen rytina a její popisek. Výhrůžka z DL VI, 96 nikde. | Pramen má σκευή, ne seznam věcí; citlivá místa v podkladech. |
| Roztřiď „Kdo to po mně chce?“ (Tělo · Druzí · Já) je bez vlastní karty. | Pravidlo 6: vlastní karta by byla pole na psaní o rodině, víře nebo vztahu. |
| Spor: postoje „Zvyky mě člověkem nedělají.“ × „Bez obce a zvyků se člověkem nestanu.“ Na Kratétovy vypálené Théby odpovídá Aristotelés větou, že obec nejsou zdi, ale lidé a jejich uspořádání (výklad z Politiky III, 3). | Každá strana odpoví na nejsilnější námitku druhé; Kratétova domyšlená odpověď stojí jako „by mohl odpovědět“. |
| Krok 5 má tři výtky v pořadí Sókratés, Platón (verze „Kolik nadutosti… ukazuješ“), Epiktétos (III, 22, 50). Změň jednu věc má dvě podmínky: Nikdo se nedívá a Hosté to už čekají (náš krok); oddíl „Co by na to řekli“. Věta „Ze všech tří výtek plyne totéž“ je naše, ne jejich. | Rebelie není ctnost (pravidlo 3); co s příběhem děláme my, nepřipisujeme filozofům. |
| Krok 6: kresba nad Volbou, Volba vede vlastním Kam dál na `#co-vyslo`; čtvrtá možnost „Řeknu, co vidím, když to řekne ještě někdo“. Výsledky slovy, ne procenty (kromě „asi pět odpovědí ze sta“). | Kresba výsledek neprozrazuje; čtvrtá možnost dá slovo tomu, kdo by čekal na spojence. |
| Krok 7: odpověď „Kratétovi“ má spojence Platóna (v Ústavě vládnou ti, kdo nejvíc vědí) a rodiče z příběhu; ostatní odpovědi Aristotela, Epiktéta, Sókrata a Asche. | Spojenec má být jiný myslitel než kynik; podklady pro tuhle možnost nabízely jen Kratéta. |
| Hlas Hipparchie: odpověď „kdo určil, kam má tvůj čas patřit“, bez „pro sebe“; myšlenka bez nápadníků (ty už nesou profil a krok 1). Pořadí podle narození dává Hipparchii za Epikúra. | Citlivá místa (pečující student); detail nejvýš dvakrát v celku. |
| Hlavička dvojice na telefonu: cesta a otázka vedle sebe nad deskou, deska 2 : 1, titulek 34 px; délka cesty a šipky skryté. Začátek prvního odstavce na 732 px (lišta 772). | Zadání: upravit rozvržení, ne test; tlačítka pod sebou odsunula odstavec na 883 px. |
| Kresba Třetí čára: osm postav, student předposlední, spojenec čtvrtý (náš obraz), bez obličejů; délky čar z prvního kola Asche 1956. Animace má rozepsané vlastnosti. | Asch nezasvěceného posadil předposledního; zkratka `animation` bez jména se zminifikovala na `none`. |

## 16. 10. 2026: Společný profil Kratéta a Hipparchie (P7)

| Rozhodnutí | Důvod |
| --- | --- |
| Autor nechal všech šest řádků odpovědí prázdných: platí doporučení z podkladů. Obě rytiny z Rijksmusea (CC0) jsou stažené, citlivá místa podle návrhu (Theodórův čin studentům jen „Zkusil ji tedy zahanbit“), jedna stránka s polem `dalsi`, titulek „Kratés a Hipparchia“, hlas Hipparchie na otázce 1 až v P8, roky Kratéta po ověření | Pravidlo bez mezikroku schvalování (4. 10. 2026); u obrázků platí prázdný řádek jako souhlas podle zadání P7 |
| Roky Kratéta asi 365–285 př. n. l. (rozmezí 368–365 a 288–285) podle Oxford Classical Dictionary; Brill's New Pauly a Dorandi mají totéž. Ruší se 350–301 z Britanniky | Britannica nesedí s tím, že zemřel starý (DL VI, 92, 98); tři odborné chronologie se shodují |
| Společný profil: `src/content/osobnosti/krates-a-hipparchia.mdx`, `osoba: krates`, `dalsi: [hipparchia]`. Obě osoby zůstávají v datech samostatně (hloubka profil, atribut, obraz, `kdo`, `proc`) | Příběh se rozdělit nedá a Mapa a čas, Lidé a směry i Doba a lidé na cizích stránkách dál pracují s jednotlivými lidmi |
| Adresu stránky osoby skládá jen `adresaOsoby` (`src/lib/adresa-osoby.ts`): Lidé a směry, přehled cesty, stránka otázky, Mapa a čas. Osoba se dvěma stránkami zastaví sestavení | Dřív se adresa skládala na pěti místech dvěma způsoby a pro Hipparchii by vedla na neexistující `/osobnost/hipparchia/` |
| Odkaz na Hipparchii vede na začátek společné stránky, ne na kotvu její kapitoly (ani v Mapě a čase) | Hlavička i Doba a lidé patří oběma; kotva v jedné části webu a začátek v jiné by byly dvě pravidla pro tutéž věc |
| Hlavička dvojice: řádek dat pro každou osobu, „období 2“ jednou na prvním řádku; deska 6 : 5 (na telefonu 16 : 9 se středem výřezu na hlavách); pod ní atributy obou s mincí, pak popisek. Na telefonu menší titulek (38 px) a užší mezery | Jinak by na telefonu deska, dva atributy a první odstavec nebyly na první obrazovce (první odstavec začínal na 988 px, teď na 721 px při výšce 844) |
| Doba a lidé u dvojice: vztahy obou sloučené, vztah Kratés – Hipparchia se nevypíše, u učitele a žáka stojí čí („učitel Kratéta“), u ostatních typů jméno před rolí; mapa „narození Hipparchie“; nadpisy „S kým Kratés a Hipparchia žili“, „Kde žili“ (u ženy „žila“) | Na stránce dvou lidí musí být jasné, ke komu vztah patří; vztah mezi nimi říká úvodní věta oddílu |
| Myšlenky: tři (Kratés: „Co ses naučil, ti nikdo nevezme“ s Aristotelem EN IV, 1; „Pohrdat zvyky neznamená pohrdat lidmi“ s Epiktétovou podmínkou III, 22, 19; Hipparchia: „Rozhodnout o sobě znamená rozhodnout o svém čase“ s Aristotelem Politika I, 13 a Platónem Ústava V jako spojencem napůl). Komponenta `Myslenky` má titulek „Tři velké myšlenky“; třetí karta jde přes obě kolony a text v ní drží šířku čtenářského sloupce | Zadání: dvě Kratétovy a jedna Hipparchiina. Pro druhou Kratétovu myšlenku zadání námitku nejmenuje; Epiktétův citát III, 22, 50 nechávám cestě 7 (krok 5) a beru III, 22, 19 |
| Kapitoly: tři Kratétovy (Péra a dým, Otvírač dveří, Zénón a hrnec polévky) a tři Hipparchiiny (volba, hostina s hádankou Kde je chyba?, Ta filozofka s Epiktétovým „druhý Kratés“). Úvod scénou o rozdání jmění podle verze Antisthena z Rhodu | Stejný prostor pro oba; úvod podle doporučení zadání; verze o rozdání spoluobčanům je o dávání druhým, ne o ničení |
| Kapitola Hipparchiina volba je krátká a zatím bez odkazu na cestu 7; odkaz přidá P8 | Cesta 7 ještě neexistuje a test odkazů by spadl na neexistující stránce |
| Kam dál na přehledu cesty dává jeden odkaz na stránku, i když na ní stojí dva filozofové („Kratés a Hipparchia: celý příběh“) | Cesta 7 má v katalogu Diogena, Kratéta i Hipparchii; dva stejné odkazy pod sebou by mátly |
| Citát `rozpravy-iii-22-76` má vnitřní uvozovky ‚ ‘; místo u Kratétových veršů je „u Diogena Laertia VI, 85“ | Komponenta Citát přidává vnější uvozovky (vznikalo „„Ale…“); „Hravé verše Diogenés Laertios VI, 85“ se četlo jako jedno dílo |

## 15. 10. 2026: Opravy celku 7 po revizi

| Rozhodnutí | Důvod |
| --- | --- |
| Autor poslal zadání oprav s prázdnými řádky odpovědí; platí u každého bodu první nabízená možnost, totožná s doporučením revize | Pravidlo bez mezikroku schvalování (4. 10. 2026); autor řekne, co změnit |
| Cesta 2 má osm kroků: krok 7 „Jak staré je tvoje tělo“ (případ a Volba, která nabízí další krok sama) a krok 8 „Kdo je na tvé straně“ (zastánci odpovědí z kroků 1 a 4, karta Zkus to žít, Závěr cesty). Ruší se záznam z 10. 10. 2026 o kroku 7 se dvěma bloky | Krok dělal dvě nesouvisející práce a na telefonu měl sedm obrazovek pod nadpisem, který druhou půlku nepopisoval; cesty 3, 4 a 5 mají osm kroků. Čas 34,7 minuty, štítek 35 |
| Otázka Volby v kroku 7 je „Které pravidlo si na buňkách vyzkoušíš?“ (dřív „…si z toho vezmeš?“) | Text nad blokem říká, že z měření o člověku nic neplyne; otázka nesmí brát pravidlo o člověku z buněk |
| Marcus Aurelius (Hovory X, 7) v kroku 7 není | Citát staví tělo z toho, co „přiteklo z jídla“; student, který bojuje s tělem, by v kroku o těle četl právě tohle. A „všechno to přiteklo včera“ by krok musel hned opravit (neurony, srdce, čočka). Zadání říká: když si nejsi jistý, vynech |
| Poslední prkno Théseovy lodi je Hobbesovo, ne krok atlasu: text pod kresbou říká „až sem úlohu dovedl v 17. století Thomas Hobbes“ a krok 4, že Hobbes „dovedl výměnu až k poslednímu prknu a přidal druhou loď“. V kroku 1 zůstává poslední prkno krokem studenta. Ruší se věta „ten krok jsme přidali my“ a v tom smyslu i záznam z 10. 10. 2026 o vstupu cesty | Hobbes, Concerning Body II, 11, 7: „after all the Planks were changed“; atlas nemá připisovat sobě, co napsal filozof (revize celku 7, nález 4) |
| Vstupy osobnosti jsou dvě navigace: cesty pod jménem, velké otázky na telefonu až pod deskou, od 900 px pod cestou vlevo od desky | Aristotelés a Epikúros měli pod jménem sedm tlačítek a deska s prvním odstavcem byla až na druhé obrazovce; rozbalovací řádek by vstupy skrýval. Pořadí je na obou šířkách stejné |
| Obraz vstupu cesty 2 je užší výřez na jednu loď z originálu, nezvětšený (728 × 546 px), s popiskem „Loď pod uchem athénské číše…“; `scripts/obrazek-vyrez.mjs` už malý výřez nezvětšuje | Na telefonu vládlo širšímu výřezu černé ucho a lodě byly malé; zvětšení by nepřidalo kresbu, jen velikost souboru |
| „Asi“ stojí i u roku úmrtí v závorce bloku Kdo žil dřív?, když je rok v datech přibližný | Revize celku 7, nález 10; atlas jinde „asi“ drží |
| Seneca a Plútarchos zůstávají mimo `filozofove` cesty 2, Návrat bez studie, přístav jako obraz, Parmenidés bez obrazu, Poradna Vigvam v listu s poznámkou | Doporučení revize (oddíl Doporučení k otevřeným bodům) |

## 10. 10. 2026: Revize celku 7 (P10)

| Rozhodnutí | Důvod |
| --- | --- |
| Verdikt revize je „po opravách“: šest důležitých a čtyři drobné nálezy, žádný blokující. Záznam je v `docs/revize/celek-7-2026-10-10.md` | Skill `atlas-revize`; autor nálezy teprve schválí |
| Nezlomitelné mezery v textu pod kresbou doplňuje rám `Kresba.svelte`, ne jednotlivé kresby | Text jde z JavaScriptu a plugin pro MDX ho nevidí; rám to spraví pro všech deset kreseb naráz |
| `scripts/kontrola-fokus.mjs` před fokusem ohlásí stránce klávesu a počká na dorovnání; odkaz „Přeskočit na obsah“ přes hlavičku nehlásí | Stránka dorovnává prvek nad lištu jen po fokusu z klávesnice; skutečný tabulátor na šesti rozměrech okna nenašel nic |
| Drobné opravy znění (třináct, seznam v záznamu) šly do větve bez schvalování; nálezy, které mění význam, strukturu nebo rozhraní, čekají | Zadání P10 |
| Podkladový list a poznámka u pramene `quoidbach-2013` mají vzorek pokusu s lístky podle studie (170 dospělých z Amazon Mechanical Turk, koncert „příští týden“) | Plný text studie; bod z `k-overeni.md` (Po P8) |

## 10. 10. 2026: Cesta 2, kresba lodi a stránka otázky 5 (P8)

| Rozhodnutí | Důvod |
| --- | --- |
| Filozofové cesty 2 v datech jsou Hérakleitos a Parmenidés. Seneca a Plútarchos mluví ve Sporu, v `filozofove` ale nejsou | Katalog cest a Návrh dat. Seneca by jinak dostal do hlavičky portrétu cestu 2 před svou cestu 8 (řadí se podle čísla) a u Plútarcha by přibyla cesta na kartě v Lidech; cesta 8 Plútarcha mezi filozofy má, protože tam nese celou protistranu |
| Vstup cesty: příběh začíná „Plútarchos vypráví…“, poslední prkno je uvedené jako krok studenta („Dotáhni to do konce sám“, „Představ si…“). Kde loď stála, text jako Plútarchovo tvrzení neříká; přístav je jen v představě, v možnostech a v kresbě | Plútarchos neříká, že vyměnili všechna prkna, a neříká, kde loď byla |
| Obraz vstupu je výřez snímku DP278403 z Met (obě lodě pod uchem), ne hlavní snímek záznamu. Popisek říká jen „malíř, který žil ve stejné době jako Hérakleitos“ | Na hlavním snímku jsou z lodí jen kraje plachet. Číše je asi z roku 520 a Parmenidés se narodil kolem roku 515: věta „tehdy žil i Parmenidés“ by nemusela platit |
| Krok 2: zlomek B12 je citát, známé znění je jedna věta s odkazem na profil, dovětek „jsme i nejsme“ nepřímo jako pozdější podoba. Blok je Odkryj „Platí věta o řece i o lodi?“ a srovnání nese Aristotelovu větu o řekách z Politiky | Dvě znění věty, Kratyla a Aristotelovu odpověď vypráví profil. Aristotelés je první, kdo řeku v podkladech přenáší na něco jiného než řeku, a dává zastánce odpovědi „je to pořád ona“ |
| Krok 3: otázka bohyně je postavená na prkně lodi, banán jen odkazem. Most mezi Hérakleitem a Parmenidem je Platónova přetahovaná jako citát; věta „jestli jeden o druhém věděl, nevíme“ v cestě není. Blok je Roztřiď „tentýž × stejný“ bez vlastní karty | Zadání; věta o dvojici už zazněla dvakrát. Vlastní věta se slovem „stejný“ by snadno byla věta studenta o sobě |
| Krok 4: kresba má posuvník, ne tlačítko, a nic neukládá. Kde se student zastavil, se ptá kurzíva pod kresbou; otázku „Která z nich je Théseova?“ klade až Volba | Posuvník je pro pořadí a míru, jde vrátit a ovládat klávesnicí. Kresba není blok (design, Kresba s pohybem); podklady chtěly místo zastavení ukládat |
| Kresba nemá stěžeň ani vesla a prken má čtyřiadvacet; zdvižené konce lodi jsou součást krajních prken a mění se poslední | Všechno dřevo, které v kresbě je, se musí dát vyměnit, jinak věta „vyměnili i poslední prkno“ neplatí pro obraz |
| Krok 5: blok je Odkryj (co odpovíš hostovi a dlužníkovi), Diotima je až ve srovnání. Druhá Diotimina věta (o duši) je nepřímo | Podklady navrhovaly Roztřiď, co se na člověku mění; třídit tělo a povahu je blízko testu, který celek nemá mít. Tři citáty v kroku jsou strop |
| Krok 6: Senekův závěr a Plútarchova věta o obci jsou citáty v textu kroku, každý s otázkou hned za sebou; u Seneky navíc věta, že o ztrátě blízkého nemluví, a odkaz na cestu 8. Argumenty bloku je neopakují. Věta, kterou Plútarchos svěřil Ammóniovi, je až v posledním kroku jako zastánce odpovědi „už jsem někdo jiný“ | Odpověď autora po P6; text bloku Spor neumí citát s místem. Druhý blok v kroku (Odkryj „tentýž Plútarchos“) by krok o dvou těžkých větách přetížil |
| Krok 7 má dva bloky: Volbu „Které pravidlo si z toho vezmeš?“ s vlastním Kam dál na kotvu a Závěr cesty. Možnosti Volby jsou pravidla o totožnosti | Zadání chce sedm kroků; případ je o buňkách, ne o studentovi. Otázka „Pomáhá ti to?“ z podkladů by se ptala na něj |
| Čtyři odpovědi z prvního kroku mají v posledním kroku každá svého zastánce, žádný není Hérakleitos ani Parmenidés: Plútarchos a Aristotelés, druhá strana sporu a Epicharmova úvaha, Hobbes dvakrát. Hobbesova vlastní odpověď je až tady | Poučení z celků 2 až 6; podklady, Kdo dá za pravdu komu |
| Návrat (lístek na koncert) je bez čísel a bez studie; studie Quoidbacha, Gilberta a Wilsona je v listu pro učitele | Návrat je vymyšlený případ bez pramenů (schéma a test `navrat.test.ts`); číslo ze studie by z odhadu udělalo poučení, že se student změní |
| Čas na štítku je 34 minut; `scripts/slova-cesta.mjs` nově počítá i blok v posledním kroku před závěrečným pravidlem | Délka se kvůli délce nekrátí (rozhodnutí autora); skript dřív poslední krok bral jako krok bez bloků |
| Stránka otázky 5: sedm hlasů, žádný neříká „identita“, „vědomí“ ani „já“ jako podstatné jméno; Aristotelův přítel je „jako druhý ty“. Odpovědi jsou psané ke studentovi, ne v první osobě myslitele | Podklady (Jak stránka unese název); první osoba v odpovědi by vypadala jako citát |
| Hlas Marca Aurelia se v myšlence opírá i o sousední zápis XII, 4 (cizího mínění o sobě si ceníme víc než vlastního); pramen `marcus-hovory-promena` ho nově nese | Je to přesně otázka úvodního případu a hlas se díky tomu pozná. Čteno řecky při psaní |
| Hlas Epiktéta mluví o jménech, která člověk nese, a o poslušnosti mlčí; § 7 a § 17 kapitoly jsou jen v listu pro učitele | Podklady, tabulka lákavých citátů; odpověď autora po P6 |
| List pro učitele: oddíl o dětech z války se opírá o příručku NPI ČR z roku 2022 (Stresové a jiné zátěžové situace u dětí v době válečné krize); kontakty jsou ověřené 10. 10. 2026 a přibylo Centrum Anabell a poradna S barvou ven | Zadání P8; bod z `k-overeni.md` (Po P7) |

## 9. 10. 2026: Profily Hérakleita a Parmenida (P7)

| Rozhodnutí | Důvod |
| --- | --- |
| Zlomek B12 je velký citát profilu Hérakleita a jako citát na stránce stojí jen jednou. Roztřiď i Odkryj na něj ukazují slovy („věta z úvodu“; „řeky tytéž, vody jiné“) | Zlomek smí v celku zaznít dvakrát a podruhé ho ponese cesta 2 |
| Odkryj staví proti větě z úvodu známé znění „Dvakrát do téže řeky nevstoupíš“ bez autora; Platónův citát (Kratylos 402a) přijde až po odkrytí | Citát s údajem „Platón“ by odpověď prozradil dřív, než ji student zkusí |
| O hesle „všechno plyne“ říká profil dvě věty: mezi dochovanými větami není a připsali mu ho pozdější čtenáři. Profil nikde nepíše „učil, že“, „nikdy to neřekl“ ani „poprvé u“ | Celou knihu nemáme; doslovné znění se hledalo jen u Simplikia. Podrobnosti má list pro učitele |
| Úvod Hérakleita: scéna s kostkami nepřímo („vypráví se“), věta o Hermodórovi celá jako citát, bez dovětku. Profil věty staví vedle sebe a netvrdí, že historka z věty vznikla | Rozhodnutí autora po P6; tři citáty za sebou by student přeskakoval, proto je citátem jen zlomek |
| Zlomek o válce (B53) stojí v kapitole o protikladech za lukem, lyrou a mořem. Výklad je podaný jako výklad („kdo tu větu čte vedle luku a lyry, rozumí jí jinak“) a hned za ním je otázka, která nechává místo nesouhlasu | Zadání a odpověď autora; student, který zažil válku, nemá číst rozsudek, že válka svět drží |
| Aristotelova námitka (Metafyzika 1005b) je v profilu nepřímo a končí otázkou: spor, nebo dva ohledy? | Aristotelés sám říká jen, že si to o Hérakleitovi „někteří myslí“; profil nerozhoduje, co si Hérakleitos myslel |
| Roztřiď v obou profilech nemá vlastní kartu | U „co není“ by do ní student, kterému někdo zemřel, mohl napsat člověka a zpětná vazba by se ptala, o čem mluví; u „co se mění“ by to byla otázka na studenta |
| Kapitola o řece začíná na břehu, ne na mostě | První obrazovka očima studenta s myšlenkami na smrt (poučení z celku 6) |
| V Parmenidově profilu mluví bohyně; úvod říká, že báseň vypráví mladý muž, a život je rozdělený mezi úvod (Elea, rok, zákony) a oddíl Doba a lidé (Ameiniás, Xenofanés, Sókratés, Zénón) | Věta atributu v datech říká „vypráví, jak projel branou“: úvod s ní nesmí být v rozporu. Čtyři „vypráví se“ v jednom odstavci by scénu zadusily |
| Aristotelés u Parmenida „se na změnu díval jinak“; profil netvrdí, že Parmenidovi odpovídal. Démokritos jen odkazem na otázku 6 | Fyzika I, 2–3 a 8 nejsou přečtené; spojovací věta netvrdí spor, který podklady nedoložily |
| Dvojí čtení básně je v profilu spor čtenářů (Kólótés × Plútarchos, Měsíc, Simplikios) a kapitola končí otázkou. Atlas neříká „změnu popírá“ ani „nepopírá“ | Podklady, oddíl Jak číst druhou část básně; zadání autora |
| Věta o dvojici („jestli jeden o druhém věděl, nevíme“) je v oddíle Doba a lidé obou profilů; cesta 2 ji už opakovat nebude | Tentýž detail nejvýš dvakrát v celku |
| Disciplíny myšlenek: Hérakleitos Metafyzika a Argumentace, Parmenidés Poznání a Metafyzika | Jména z hotových stránek; „Metafyzika“ je ze stránky otázky 6 a na profilu je poprvé |
| Kam dál umí položku bez odkazu: karta s čárkovaným okrajem a slovem „připravujeme“. Oba profily tak jmenují cestu 2 | Zadání: cestu jmenovat bez odkazu; odkaz na stránku, která není, by shodil kontrolu odkazů. Slovo je stejné jako u připravovaných období v Mapě a čase |
| Obraz Hérakleita: španělská malba kolem 1630 z Art Institute of Chicago (CC0), zesvětlená gamou 1,9; popisek říká, že uplakaného filozofa z něj udělali až Římané. Parmenidés je bez obrazu | Souhlas autora; „plačící filozof“ smí být jen v popisku a s údajem, čí je to představa |
| Originály stažených obrázků se ukládají do `~/Pictures/Atlas-originaly/` na autorově Macu | Zadání chce originál mimo repozitář; dřívější originály zůstaly jen v pracovním prostoru sezení |
| Čtyři vztahy z Návrhu dat jsou zapsané; vztah Hérakleitos ↔ Parmenidés ani Hérakleitův spor s Pýthagorou a Xenofanem ne. Test `vztahy.test.ts` hlídá, že mezi Hérakleitem a Parmenidem žádný vztah není | Odpověď autora; podklady, oddíl Reagoval jeden na druhého? |

## 9. 10. 2026: Celek 7 po podkladech (P6): odpovědi autora

| Rozhodnutí | Důvod |
| --- | --- |
| Věta atributu u Hérakleita bude „Do týchž řek vstupujeme, a pořád na nás tečou jiné vody.“ (znění A z podkladů); zapíše ji P7 | „Do téže řeky nelze vstoupit dvakrát“ je Platónovo a Aristotelovo podání; dochovaný zlomek (B12) říká skoro opak. Autor souhlasil s doporučením |
| Stáhnout se smí Hérakleitos z Art Institute of Chicago (inv. 1897.296, CC0) a číše s loděmi z Met (inv. 56.171.36). Parmenidés je bez obrazu, dokud autor neověří bránu ve Velii na Wikimedia Commons | Autor souhlasil; stažení proběhne v P7 a P8, kde obraz dostane popisek a místo |
| Citlivé místo se vynechává jen tehdy, když není podstatné nebo když proti němu stojí víc než ohled. Co je důležité a chybělo by jen kvůli „vhodnosti“ nebo „slušnosti“, do atlasu patří | Autor: „Pokud je to důležitá věc a nevolíš ji pouze kvůli ‚vhodnosti‘ nebo ‚slušnosti‘, zahrni ji.“ |
| Podle toho jsou v celku 7 nově: zlomek o válce (B53) a celá věta o Hermodórovi v profilu Hérakleita, Senekův závěr o těle a strachu ze smrti a souvislost Plútarchova argumentu ve Sporu, Epiktétos jako hlas na stránce otázky 5 | Každé z nich nese kus argumentu nebo pointu scény a chybělo jen z ohledu na citlivého čtenáře. Jak je podat, je v podkladech (Citlivá místa) |
| Mimo zůstává: nemoc, demence, závislost a úraz jako příklad; věty, které tělem pohrdají; Hérakleitova smrt; hádanka o Diónovi a Theónovi; řádek s pomocí ve studentském textu | Příklad s nemocí antické prameny celku nemají a patří k Lockovi; podstatu vět o těle nesou jiné citáty a proti nim stojí doporučení k poruchám příjmu potravy; smrt je legenda bez pointy; hádanka je sporná a četl se jen Filón |
| Čtyři vztahy, které mění hotové stránky (Parmenidés – Sókratés, Aristotelés → Hérakleitos, Hérakleitos → Seneca a → Marcus Aurelius), se zapíšou v P7 | Autor: „Ano“ |
| Spor cesty 2 je Seneca × Plútarchos | Autor: „Spor“; ke kresbě lodi a k počtu hlasů se nevyjádřil, platí doporučení podkladů |

## 9. 10. 2026: Celek 7

| Rozhodnutí | Důvod |
| --- | --- |
| Sedmý celek je „Jsem pořád tentýž, když se měním?“: profily Hérakleita a Parmenida, cesta 2 a stránka velké otázky 5 „Kdo vlastně jsem?“. Větev `celek-7`, plán v `docs/plany/celek-7.md` | Autor vybral 9. 10. 2026 ze tří možností (cesta 2; cesta 7 s Diogenem, Kratétem a Hipparchií; cesta 34 se Senekou a Marcem Aureliem). Cestou 2 budou hotové všechny čtyři cesty klasického Řecka, oba myslitelé už jsou v datech a po celku o smrti je to lehčí téma |
| Cesta 33 (pilot Stockdale) se zatím nenabízí | Potřebuje novou osobu v datech a je znovu těžká; nové osoby se teď nepřidávají |

## 9. 10. 2026: Opravy a uzavření celku 6

| Rozhodnutí | Důvod |
| --- | --- |
| Autor schválil všech deset nálezů revize celku 6 i doporučení k otevřeným bodům a požádal o sloučení a GitHub. Celek 6 je tím uzavřený: opravy zapracované, větev `celek-6` sloučená do hlavní větve a hlavní větev poslaná na GitHub | „Super, vše schvaluji, slučme to na githubu a vymysleme další celek“ (9. 10. 2026) |
| Argument o konci vnímání říká cesta souměrně: „nezbude nikdo, kdo by cokoli zakoušel, dobré ani zlé“ (krok 3), „Dobré i zlé může být jen to, co někdo zakouší… pro nikoho nebude zlá ani dobrá“ (Spor), „necítili nic, dobré ani zlé“ (kresba) | Nálezy 1 a 5. „Nezbude nikdo, komu by mohlo být zle“ čte student, kterému je zle, jako úlevu; Epikúros sám mluví o dobrém i zlém (Dopis Menoikeovi 124) a táž věta je odpovědí na Plútarchův „dvojí metr“ |
| Aristotelův citát v kroku 5 má kratší podobu s vlastním id (`etika-1117b-bolest`), bez věty „takovému člověku nejvíc stojí za to žít“; plná podoba v datech zůstává | Nález 2. Obrácená říká studentovi, kterému se nedaří, že jeho život stojí za to míň; je to totéž srovnání, které rozhodnutí z 8. 10. vzalo Plútarchovi |
| Scéna Sporu a úvod kroku 6 netvrdí, že Plútarchos vyšel z Lucretiovy věty ani že námitku rozvedl „nejdůkladněji“ | Nález 3. Plútarchos Lucretia necituje; spojení obou míst je naše |
| Senekova myšlenka na stránce otázky 3 se drží Dopisu 61, 4 (k životu je všeho dost, a nám se pořád zdá, že něco chybí); věta o osudu z Dopisu 93, 2 se nepoužila | Nález 4. Výklad stojí v témže místě jako citát a pramen se nemění |
| Otevřené body podle doporučení revize: věta o Nagelovi zůstává a krok říká „podle ní“; profil Epikúra má větu s odkazem na cestu 8 a řádek v Kam dál; strana Sporu bez osoby zůstává ve schématu; vlastní překlady zůstávají a srovnání není podmínkou schválení; list pro učitele má tabulku výroků připisovaných Senekovi | Autor k nim nenapsal nic jiného; nic z toho není nevratné |
| List pro učitele uvádí i místo z Faidónu 61c–62c (člověk si život brát nemá), s větou, že totéž místo říká i to, že filozof se smrti nebrání | Ověřeno při opravách v anglickém překladu (PerseusDL); patří mezi místa, která táhnou opačným směrem než stoická obhajoba |

## 9. 10. 2026: Odpovědi autora po P8 a Plútarchos v datech

| Rozhodnutí | Důvod |
| --- | --- |
| Kresba Zrcadlo času, délka cesty 32 minut, vynechaná poslední věta Obrany, dílo „Dopis z posledního dne“, blok s oslavou v kroku 5 a vstup bez obrázku zůstávají, jak jsou. Stejně tak body, které trvaly z P7: výřez hermy na desce, portrét bez Rubensovy kresby, ochrana rodiny jen učiteli, tři karty velkých myšlenek, Lucanovo jméno | Autor 9. 10. v chatu: „všechno se mi líbí“ |
| Plútarchos je v datech jako medailonek s atributem; ve Sporu cesty 8 je strana osobou a mince není prázdná. Mění to záznam z 8. 10. (strana jen s označením) | Autor: „Plútarchovi dejme něco.“ Výjimka z pravidla „nové osoby teď ne“ platí jen pro něj |
| Atribut je trojnožka (kněz v Delfách), ne svitek ani dvojice životopisů | Je to věc z jeho příběhu, dá se nakreslit pár tahy a Delfy student zná od Sókrata; svitek už má Isokratés |
| Na mapě má jen Chairóneiu (narození a působení); Delfy nese věta „kdo“ | SEP: většinu života prožil v rodném městě. Chairóneia a Delfy leží asi třicet kilometrů od sebe a na mapě období by splývaly |
| Vztahy: Platón → Plútarchos (vliv textem) a Plútarchos × Epikúros (polemika na dálku s otázkou Sporu) | SEP ho uvádí jako platonika; spor je předmětem kroku 6 |
| Cesta 8 má Plútarcha mezi filozofy (`filozofove`), takže ho ukazuje přehled cesty | Ve Sporu mluví za jednu stranu; přehled má říct, koho student potká |
| Schéma Sporu dál dovoluje stranu jen s označením, obsah ji teď nepoužívá | Je otestovaná a popsaná; odebrat ji může revize |

## 8. 10. 2026: Cesta 8 a stránka otázky 3 (P8)

| Rozhodnutí | Důvod |
| --- | --- |
| Vstup cesty 8 je bez obrázku; papyrus ani lampa z Metropolitního muzea se nestahují. Portrét Seneky a výřez na desce zůstávají beze změny | Autor nechal tři řádky zadání prázdné; platí doporučení podkladů. První obrazovka má být dopis, ne obraz |
| Cesta má devět kroků a 32 minut; kroky Zrcadlo a Host u stolu nejsou spojené a krok Ti druzí stojí sám | Čas vyšel pod 35 minut, které podklady daly jako mez pro spojení; krok o smrti blízkých má být nejkratší a nemá ho nic přehlušit |
| Začátek cesty (Volba „Je rozumné bát se smrti?“) je v kroku 1 hned pod scénou, ne v kroku 2 | Scéna, ve které hrdina něco mlčky unese, má dostat otázku hned (`docs/pouceni.md`); panel Na začátku × Teď proto odkazuje na krok 1 |
| Čtvrtá možnost první Volby zní „Záleží na tom, co je po ní.“; podklady navrhovaly „Nevím, co po ní je, tak nevím, jestli se bát.“ | Takhle ji může zvolit i student, který věří, že smrtí nic nekončí; původní znění mělo místo jen pro toho, kdo neví |
| Roztřiď třídí osm cizích vět do košů „Na to, že nebude · Na umírání · Na to, o co přijde · Na ty druhé“ a nemá vlastní karty | Koše odpovídají na otázku „Na co ten, kdo to říká, myslí?“ stejným tvarem; vlastní karta by byla zpověď a otázka na vlastní bolest nemá mít pole na psaní |
| Dva citáty mají v datech kratší podobu s vlastním id: `lucretius-iii-972-zrcadlo` (bez „Není to klidnější než každý spánek?“) a `seneca-ep-54-5-lampa` (bez „hlubokého klidu“). Plné podoby v datech zůstávají | Klid a spánek jako to, co čeká, do cesty nepatří; komponenta Citát zkracovat neumí a opis mimo data by obešel kontrolu pramenů |
| Citáty z posledního Epikúrova dopisu mají dílo „Dopis z posledního dne“, ne „Dopis Ídomeneovi“ | Prameny se v adresátovi rozcházejí (Diogenés Laertios: Ídomeneus, Cicero: Hermarchos) a text říká „příteli“; jméno pod citátem by to rozhodlo |
| Strana Sporu smí mít jen `oznaceni` bez osoby z dat; mince je pak prázdný prstenec. Aspoň jedna strana musí být osoba | Plútarchos v datech není a nové osoby se teď nepřidávají; mince jiné osoby by tvrdila, že mluví někdo jiný |
| Plútarchova věta, že smrt bere víc šťastným než nešťastným (1106b–c), je v cestě bez srovnání: „čím víc dobrého člověk má, tím víc mu smrt bere“ | Obrácená říká studentovi, kterému je zle, že on moc neztratí |
| Poslední věta Obrany (42a) v cestě není, ačkoli ji podklady nabízely jako možný závěr; Senekovo „buď stráví, nebo svlékne“ (24, 18) je jen nepřímou řečí | Věta nechává otevřené, jestli je lepší žít, nebo zemřít, a druhá mluví o odloženém břemeni; nevědění nese citát 40c a věta, že Sókratés mezi možnostmi nerozhodl. Čeká na potvrzení autora |
| Krok Host u stolu má blok Změň jednu věc s oslavou (host od odpoledne × host, který právě přišel); podklady pro něj blok neměly | Námitku, že šestnáctiletý není nasycený host, si student vyzkouší sám; obraz hosta je Lucretiův a převod je uvedený „Představ si“ |
| Krok Ti druzí nemá blok ani Ciceronovu výtku (závěť proti učení); ta je v listu pro učitele jako otázka do hodiny | Nejtišší krok cesty; výtka je spor o důslednost, ne o strach, a přidala by další jméno |
| V cestě nejsou: věta o strachu a věku (Russac, Chopik), „umíráme každý den“, Vatikánský výrok 66, Ciceronova věta o dlouhých bolestech | První stojí jen na abstraktech; druhá patří cestě o čase; třetí jde číst jako „neplač“; čtvrtá odpovídá na útěchu, kterou cesta neuvádí |
| Kresba Zrcadlo času má dva pohledy: Zrcadlo s tlačítkem „Přiložit zrcadlo“ a Námitku s posuvníkem o pěti stupních. Nic neběží samo; výchozí stav je před přiložením i při omezeném pohybu. Vlevo jsou letopočty 1348, 1620 a 1914, vpravo žádný | Podklady počítaly se samočinným překlopením a se stavem „po překlopení“ při omezeném pohybu; s tlačítkem přiloží zrcadlo student sám a přechod se při omezeném pohybu jen zkrátí na nulu. Čeká na potvrzení autora (snímky poslány) |
| Návrat „Zpráva o půlnoci“ má případ z podkladů, ale ne čtyři hotové odpovědi: blok Návrat má pro všechny cesty možnosti Ano / Upravím ho / Nevím | Stavba bloku je společná; co kamarád potřebuje, se ptá věta po odpovědi |
| Stránka otázky 3: `pripad` je krátká otázka („Byl jejich život k něčemu?“) a fotografie je v úvodu; třetí odstavec úvodu říká, jak se ptali staří Řekové a Římané. Slovo „smysl“ nemá žádný hlas | Pole `pripad` je nadpis odpovědí; antickým autorům stránka moderní otázku nevkládá do úst |
| Přehled cesty odkazuje na stránku osobnosti jen u filozofů, kteří ji mají; ostatní jsou jménem bez odkazu a v Kam dál chybí | Lucretius je filozof cesty 8 a stránku nemá; odkaz vedl na neexistující adresu |
| Tichý řádek pomoci stojí na přehledu cesty pod úvodem a před tlačítkem Začít cestu, a na konci kroku Ti druzí | Nadtitulek s počtem kroků je mimo obsah, který cesta píše; pod úvodem je řádek první věc pod ním a zůstává na okraji |

## 8. 10. 2026: Portrét Seneky (P7)

| Rozhodnutí | Důvod |
| --- | --- |
| Rubensova kresba Pseudo-Seneky se nestahuje a motiv ochrany rodiny u Senekovy smrti zůstává jen v listu pro učitele | Autor nechal oba řádky zadání prázdné; platí doporučení podkladů. Tvář, kterou Evropa malovala, popisuje text slovy |
| Herma je v atlasu dvakrát z jedné fotografie: na desce výřez Senekovy hlavy (`seneca-smb.jpg`), v poslední kapitole celá dvojitá herma (`seneca-herma-smb.jpg`). Licence CC BY-NC-SA 4.0, fotograf v záznamech muzea není uveden; výřez je v Pramenech označený | Deska je na výšku a umí jen posunout střed: z celé fotografie by ukázala Seneku se Sókratovým týlem. Licence úpravy dovoluje pod stejnou licencí. Čeká na potvrzení autora |
| Senekova smrt: slovo „sebevražda“ stojí v textu jednou, ve větě „Takové smrti na rozkaz se říká vynucená sebevražda“; scéna má vypravěče (Tacitus) a hned po ní přijde, co po Senekovi zůstalo, a otázka, podle čeho ho posuzovat | Zadání chtělo rozkaz v téže větě; otázka se neptá studenta na vlastní smrt a drží osu slovo a život |
| Portrét má šest kapitol a čtyři bloky; kapitola o vyhnanství má místo bloku otázku kurzívou. Tři myšlenky jsou v oddíle myšlenek všechny (tři karty) | Tři bloky myšlenek určilo zadání, čtvrtý (zůstat, nebo odejít) žádají Citlivá místa; pátý blok by kapitole o dvou útěchách nic nepřidal |
| Volba „Co bys na Senekově místě udělal?“ nemá oddíl Co udělal a žádná možnost není označená jako jeho | Víme, že zůstal; proč, nevíme. Text za blokem říká jen „Seneca zůstal“ |
| Platónova zdvižená ruka a vtip o cizí mrtvole ve studentském textu nejsou; obojí má list pro učitele | Příběh o ruce končí potrestáním otroka a bere bití jako samozřejmost; vtip by v celku o smrti chtěl vysvětlení |
| Rada o odkladu a karta Zkus to žít říkají výslovně, že neplatí pro člověka, kterému někdo ubližuje | `docs/pouceni.md`: výzva nemíří na člověka, který ubližuje |
| Tichý řádek pomoci je komponenta `RadekPomoci` s jedním zněním; v portrétu stojí pod poslední kapitolou, za příběhem o hermě | Jedno znění na všech místech (rozhodnutí autora); cesta 8 ji použije také |
| List pro učitele (`ucitel/celek-6.md`) způsob Senekovy smrti nepopisuje a odkazuje na Tacita (XV, 63–64); učiteli nabízí jednu větu jako odpověď na otázku „a jak tedy zemřel?“ | Podkladový list způsob také nevypisuje; učitel si místo najde a ve třídě ho říkat nemá |
| Mini mapa osobnosti vynechá holý řádek role, když na témže místě stojí tentýž řádek s rokem | U Seneky stálo v Římě „působení“ a pod ním „působení 49 n. l.“ |

## 8. 10. 2026: Celek 6 po podkladech (P6): odpovědi autora

| Rozhodnutí | Důvod |
| --- | --- |
| Podobiznou Seneky bude berlínská dvojitá herma se jménem SENECA (Antikensammlung, SK 391); fotografie muzea má licenci CC BY-NC-SA | Autor ji vybral v chatu; je to jediná antická podobizna se jménem. Stáhne se v P7 po ověření verze licence a fotografa |
| Studentský text smí o Senekově smrti použít slovo „sebevražda“, vždy s rozkazem v téže větě („vynucená sebevražda“), ne „spáchal“; způsob se nepopisuje | Autor ji čte jako smrt na Neronův příkaz, kterou Seneca předešel popravě a následkům pro rodinu. Podklady navrhovaly slovo nepoužít. Příkaz je doložen (Tacitus, Letopisy XV, 61); ochranu pohřbu a závěti popisuje Tacitus jen obecně a pro dobu Tiberia (VI, 29). Jestli ten motiv zazní ve studentském textu, nebo jen u učitele, zbývá rozhodnout |
| Věta z Dopisu 78 („Poručil jsem si tedy žít. Někdy je totiž statečné i žít.“) patří do portrétu, do kapitoly o mládí | Autor souhlasil; je to příběh o tom, co člověka při životě udrželo |
| Portrét a cesta 8 nesou tichý řádek s Linkou bezpečí (116 111): jedno znění, bez výzvy a bez rámečku | Autor: „můžeš to tam dát tak jenom btw pro info“; WHO i NÚDZ kontakt doporučují |
| Spor cesty 8 je Epikúros × Plútarchos, i když Plútarchos není v datech (strana ponese označení). Nový případ je studie o blozích lidí, kteří umírali (2017), jen její první část | Autor: „nevadí“. Plútarchos jediný vede s Epikúrem spor o strach ze smrti; studie zkouší Epikúrovu větu o čekání |
| Ostatní volby podkladů platí bez mezikroku schvalování: osa a tři myšlenky portrétu, pět strachů, vstup cesty dopisem, kresba se zrcadlem, případ a hlasy otázky 3; Egypt do dat ne, Démokritos → Epikúros jako vliv textem | Rozhodnutí ze 4. 10. 2026; důvody jsou v `docs/podklady/celek-6-proc-se-bat-smrti.md` (Rozpory a rozhodnutí) |

## 8. 10. 2026: Celek 6

| Rozhodnutí | Důvod |
| --- | --- |
| Šestý celek je „Proč se bát smrti?“: portrét Seneky, cesta 8 a stránka velké otázky 3 „Má život smysl?“. Plán a zadání P6 jsou v `docs/plany/celek-6.md`, větev `celek-6` vychází z hlavní větve po sloučení celku 5 | Autor vybral ze tří nabídnutých možností (cesta 2 s Hérakleitem a Parmenidem, kterou doporučoval Claude; Seneca a smrt; Seneca a čas). Seneku potřebují tři cesty katalogu (8, 33 a 34) |
| Největší riziko celku 6 je útěcha, která zlehčuje: Epikúrův argument míří na strach z toho, že budu mrtvý, ne na smrt blízkých. Senekova smrt se ve studentském textu nepodává jako hrdinství ani řešení a stoická obhajoba dobrovolné smrti zůstává mimo něj, dokud podklady nenavrhnou jinak | Téma se bolestně týká studenta, kterému někdo zemřel, i studenta s myšlenkami na sebevraždu (`docs/pouceni.md`); u Epiktéta zůstalo „dveře jsou otevřené“ mimo studentský text už v celku 3 |
| Podklady celku 6 (P6) běží celé na Opusu 5.5 · high, ne na Sonnetu | Sporná nebo citlivá je většina kroku, ne jen jednotlivé prameny |
| Portrét Seneky nesmí být podruhé příběh učitele a vladaře z cesty 4; čas zůstává cestě 34 a představa nejhoršího cestě 33 | Překryv s hotovým celkem 5 a se dvěma cestami, které Seneku ještě čekají |

## 8. 10. 2026: Opravy a uzavření celku 5

| Rozhodnutí | Důvod |
| --- | --- |
| Autor schválil nálezy revize celku 5 v chatu a požádal o nahrání celku na GitHub. Celek 5 je tím uzavřený: opravy zapracované, větev `celek-5` sloučená do hlavní větve a hlavní větev poslaná na GitHub | „Ano, ty nálezy, které potřebuješ schválit, schvaluju, oprav je, nahrajme to zas celé na github“ (8. 10. 2026) |
| Otevřené body platí podle doporučení revize: vstup cesty 4 bez obrázku; třetí Aristotelův argument ve Sporu cesty 3 upravený podle Metafyziky 981a; složka `ucitel/` založená (`ucitel/celek-5.md`); Sókratés druhým filozofem cesty 4; karta Zkus to žít v posledním kroku zůstává a do skillu `atlas-cesta` jde jako možnost s podmínkou; graf zůstává s křivkami pojmenovanými podle tvaru; „hazarduje“ zůstává | Autor k nim nenapsal nic jiného; pravidlo bez mezikroku schvalování (4. 10. 2026). Nic z toho není nevratné |
| Kresba „Kde je střed?“ je na GitHubu s textem šestého stavu z nálezu 9 („Proud by ho mohl strhnout i s lanem“) | Schválený nález 9; samostatné potvrzení kresby autor nenapsal, případná změna je oprava po uzavření |
| Scéna Volby v kapitole 05 portrétu Aristotela si nechala větu o básni; z opakování vypadla jen věta o Athénách | Dvě možnosti Volby se na báseň odvolávají a scéna se ukládá do deníku |

## 8. 10. 2026: Revize celku 5 (P10)

| Rozhodnutí | Důvod |
| --- | --- |
| Verdikt revize je „po opravách“: jeden blokující nález (krok 7, chirurg „o návycích nepsal nic“), pět důležitých a čtyři drobné. Zásadní nálezy se neopravovaly; čekají na autora s hotovým zněním v `docs/revize/celek-5-2026-10-08.md` | Zadání P10: drobnosti opravit rovnou, zásadní seřadit podle dopadu a navrhnout |
| Kleitos je v kroku 1 cesty 4 jménem dvakrát („Přátelé Kleita vyvedou ven“), proti P8, kde měl zaznít jednou | Za větou „Pohádají se, oba opilí“ šlo zájmeno „ho“ číst jako Alexandra a příběh tím obrátit; test `cesta4.spec.ts` drží nové znění |
| Kresba „Kde je střed?“ zůstává nepotvrzená | Řádek o kresbě v zadání P10 přišel nevyplněný; revize k ní má nález 9 (důvod u šestého stavu) |
| Doporučení k otevřeným bodům: vstup cesty bez obrázku, Spor cesty 3 upravit podle Metafyziky 981a, `ucitel/` založit, Sókrata, kartu Zkus to žít, graf (po přejmenování křivek) a „hazarduje“ nechat | Zdůvodnění v záznamu revize; rozhodne autor v zadání oprav |

## 8. 10. 2026: Cesta 4 „Stačí vědět, co je správné?“ (P8)

| Rozhodnutí | Důvod |
| --- | --- |
| Vstup cesty je bez obrázku: deska s ornamentem a mincí. Pověst o Fyllidě v atlasu není. Třetí Aristotelův argument ve Sporu cesty 3 zůstal, jak je. Složka `ucitel/` nevznikla | Všechny čtyři odpovědi autora v zadání P8 zůstaly prázdné. Obrázek se bez souhlasu nestahuje; úprava hotové cesty 3 a složka `ucitel/` čekají na revizi celku nebo na autora |
| Filozofové cesty jsou Aristotelés a Sókratés (katalog cest měl jen Aristotela) | Sókratés nese celý krok 3 a polovinu Sporu. Cesta je tak dosažitelná i z jeho profilu: v hlavičce má cesty 1 a 4 |
| Začátek cesty je Volba bez pole „Proč právě tohle?“ (`bezDuvodu: true`, nové pole schématu Volby) | Otázka se ptá na chvíli, kdy student věděl, co je správné, a neudělal to. Důvod by byl zpověď uložená v deníku; ukládá se jen druh důvodu |
| Čtvrtá zpětná vazba začátku („nebylo to v mé moci“) se neptá, jestli by v jeho moci nebylo aspoň něco menšího, jak navrhovaly podklady. Ptá se po jiné chvíli pro zbytek cesty | U studenta, kterému někdo ubližuje, by otázka z podkladů zněla jako pochybnost o tom, co zažil |
| Krok 4: stejný správný čin z různých důvodů je zastání spolužáka, ne nalezená peněženka z podkladů | Peněženku má Návrat cesty 3. Zastání je navíc odvaha, na které stojí i kresba v kroku 6, a je mezi příklady v Aristotelově větě o staviteli |
| Krok 6 nemá blok s odpovědí; jeho úkolem je kresba „Kde je střed?“ a otázka pod ní | Návrh kroků v podkladech; tři Volby za sebou (kroky 6 a 7) by cestu zploštily. Námitku „kdo určí střed“ nese text kroku a závěr |
| Kresba „Kde je střed?“: výchozí stav je dobrý plavec u klidné vody; bod leží pro šest stavů na šesti místech a nikdy v půli; neplavec neskáče nikdy; kresba nemá čísla | Oba přepínače mají bodem pohnout hned; kresba nesmí vypadat jako měřák správné odpovědi. Polohy bodu jsou naše volba (`src/lib/stred.ts`, `k-overeni.md`) |
| Krajnost odvahy na straně „příliš“ se v cestě jmenuje slovesem „hazarduje“, ne „smělost“ ani „zbrklost“ | „Smělost“ zní česky jako pochvala; „zbrklost“ je v podkladech vyhrazená jednomu druhu neovládnutí |
| Opilý, který odříkává verše (1147a20), ve Sporu není; stojí tam jen ten, kdo se věc právě naučil | Opilost má v cestě jednu větu (zadání). Podklad to dovoluje: postoj strany stojí na `etika-1147a` |
| Studie o návycích: úkony se jmenují podle studie („vypít k obědu láhev vody“, „čtvrt hodiny běhat před večeří“), ne „sklenice vody po snídani“ z podkladů. Krok má vlastní graf dvou účastníků | V plném textu studie je „after breakfast“ jen příklad situace; uvedené příklady úkonů jsou tyhle. Graf je kresba směru: jedna křivka se zastaví brzy, druhá roste do konce pokusu |
| Poslední krok má výzvu jako kartu Zkus to žít („Kam tě to táhne?“), ne jako odstavec | Přijatá výzva se zapíše do deníku jako u profilů. Stojí na Aristotelově radě (1109b1–7) a výslovně dovoluje nezkoušet nic |
| „Patnáct let“ mezi Sókratovou smrtí a Aristotelovým narozením v cestě nestojí | Číslo má portrét dvakrát (Doba a lidé, Kdo žil dřív?); cesta říká jen, že se nepotkali |
| Čas cesty je 30 minut | Spočítáno skriptem `scripts/slova-cesta.mjs`: asi 3 470 slov a ovládání. Je to nejdelší cesta; kvůli délce se nekrátí (rozhodnutí autora) |

## 5. 10. 2026: Portrét Aristotela (P7)

| Rozhodnutí | Důvod |
| --- | --- |
| Obrázky portrétu: odlitek hlavy ze Statens Museum for Kunst (KAS825) na desku a Rembrandtův Aristotelés s bustou Homéra (The Met, 61.198) v kapitole 05. Rembrandt je zesvětlený (gama 1,9), jinak je v duotónu desky skoro černý | Autor souhlasil se stažením obou 5. 10. 2026. Popisek odlitku je bez slova „římská“: údaj se u vídeňského muzea nepodařilo ověřit |
| Polemika lidí, kteří se osobně přít nemohli, má v Době a lidech vlastní skupiny: „S kým se přel na dálku“ a „Kdo se s ním přel později“, s popiskem „přel se s jeho učením“ | Odpověď autora zůstala prázdná, platí doporučení podkladů. Názvy z podkladů („Přel se s jeho texty“) nesedí na Sókrata, který nic nenapsal. Hranice je společný rok, kdy bylo oběma aspoň patnáct: prosté překrytí životů by nechalo Karneada (7 let při Chrýsippově smrti) pod „Znali se a přeli se“ |
| Poznámka u vztahu sporu na dálku je otázka, o kterou šlo („stačí vědět, co je dobré?“), ne věta „nesouhlasil s ním, že…“ | Věta s podmětem čte na jedné ze dvou stránek obráceně (`docs/pouceni.md`, Co se skládá z dat) |
| Atribut Aristotela zní „Správná míra leží mezi dvěma krajnostmi a není pro každého stejná“ místo „Ctnost je střed mezi dvěma krajnostmi“ | Věta stojí u desky dřív, než kapitola 01 slovo ctnost vyloží, a „střed“ bez dovětku se čte jako průměr; návrh z podkladů |
| Portrét má pět kapitol podle zadání; Hermeiás stojí až v kapitole 04 jako přítel, kterému Aristotelés napsal báseň, a kapitola 05 se k básni vrací jako k zámince žaloby | Chronologicky patří Assos před Lesbos, ale příběh přítele nese myšlenku o přátelství a připravuje odchod z Athén |
| Otroctví a ženy stojí v kapitole 02 hned za zuby jako námitka k pozorování: jeho tvrzení, námitka odpůrců jeho citátem, tři místa, kde si nebyl jistý, a věta o Epiktétovi. Závěť říká jen fakta a „Otroky měl až do smrti“ | Podklady, Citlivá místa: žádná omluva a žádný soud naším hlasem; závěť nesmí znít jako polehčující okolnost, proto bez citátu `dl-v-15` |
| Blok „Co zbude?“ má jednoho vymyšleného spolužáka a tři podmínky, z nichž každá odmyslí jeden Aristotelův důvod (užitek, příjemnost, to, jaký je); podklady navrhovaly tři různé lidi | Změň jednu věc má jednu otázku; a většina skutečných přátelství stojí na všech třech důvodech zároveň |
| Kapitola 01 má Odkryj ke slovu ctnost a kapitola 05 Volbu „Co bys na Aristotelově místě udělal?“ s oddílem Co udělal, který říká jen doložený odchod do Chalkidy | Každá kapitola portrétu má blok; žaloba je tradovaná, proto ji scéna uvádí „Vypráví se“ a větu o Athéňanech vypráví až text |
| Dvě velké myšlenky jsou pozorování (Poznání) a přátelství (Etika); čtyři „proč“ mají kapitolu a blok, mezi myšlenkami nejsou | Skill žádá dvě myšlenky z různých disciplín, které jdou vyzkoušet na vlastním životě |
| Roztřiď řadí koše podle šířky bloku, ne obrazovky | V čtenářském sloupci profilu (680 px) se čtyři koše vedle sebe rozsypaly; v kroku cesty se nic nemění |
| Mini mapa posune a oddálí výřez, i když jsou všechna místa vidět, pokud by popisek vyjel z mapy | Pella má popisek vlevo kvůli Stageiře a na telefonu vyčníval přes okraj |
| Věta „Jsme to, co opakovaně děláme“ v portrétu není | Zadání ji dovoluje v jednom Odkryj; patří k návyku, který nese cesta 4 |

## 5. 10. 2026: Celek 5 a uzavření větve rozhrani-v2

| Rozhodnutí | Důvod |
| --- | --- |
| Celek 5 je Aristotelés a cesta 4 „Stačí vědět, co je správné?“; stránka otázky 1 se jen doplní | Autor: „vybrat další a připravit ho“; rozsah zvolil Claude. Aristotelés mluví na čtyřech stránkách otázek a ve dvou Sporech bez vlastní stránky, období 1 jím dostane třetí portrét. Druhá možnost byla cesta 2 (Théseova loď, otázka 5) |
| Větev `rozhrani-v2` je uzavřená jako schválená, bez samostatné revize větve; plán je v `docs/archiv/plany/rozhrani-v2.md` | Autor: „uzavři ji jako schválenou“. Větev je od 4. 10. 2026 sloučená a na GitHubu spolu s celkem 4 |

## 4. 10. 2026: Kresba „Zdvoj čtverec“ a oddíl Kresby v dílně

Dva samostatné kroky po uzavření celku 4 (doporučení revize, autor je zadal).

| Rozhodnutí | Důvod |
| --- | --- |
| Kresba stojí v kapitole 02 portrétu Platóna za odstavcem o úhlopříčkách, pod blokem Odkryj | Nad blokem by prozradila řešení. Odstavec o úhlopříčkách je první místo, kde se řešení v textu objeví, a kresba ho ukáže na mřížce |
| Tři pokusy jsou strana čtyři, strana tři a čtverec na úhlopříčce, v pořadí, v jakém je zkoušel chlapec | Menón 82b–85b: čtyři stopy dají obsah 16 (83b–c), tři stopy 9 (83d–e), úhlopříčky ve čtyřech čtvercích dají 8 (84d–85b). Ověřeno 4. 10. 2026 v anglickém překladu PerseusDL |
| Čtverečky si student nechá spočítat tlačítkem; před tím kresba výsledek neříká | Student nejdřív sám odhadne a ověří, teprve potom vidí počet. Čtverec na úhlopříčce se dá spočítat jako čtyři celé čtverečky a osm půlek, tedy bez odmocniny |
| Kresba nemá tlačítko pohybu (`maPohyb={false}`) | Nic v ní neběží samo; přepnutí pokusu je jen přechod |
| Dílna bloků dostala oddíl „Kresby s pohybem“ se všemi sedmi kresbami | Autor je uvidí na jedné stránce a revize je může fotit bez procházení cest |

## 4. 10. 2026: Tři kresby pokusů (vítr, dvě půlky, pohár)

Autor dodal tři samostatné návrhy interakcí jako Web Components (Prótagorův vítr, Epiktétovy dvě půlky, Epikúrovo „Kolik je dost?“; archiv `atlas-interakce.zip` v repozitáři není) a chtěl je rozdělit, sjednotit s grafikou atlasu, uhladit a zařadit.

| Rozhodnutí | Důvod |
| --- | --- |
| Tři návrhy jsou přepsané na kresby atlasu: ostrovy Svelte na rámu `Kresba.svelte`, tři tóny desky období, plátno 340 × 240, texty a stav v `src/lib/`. Web Components se Shadow DOM a skripty v `public/` se nepřebírají | Atlas má pro takové věci jednu formu. Návrhy měly vlastní kartu, nadpis, písma a barvy a ve tmavém režimu i vedle ostatních kreseb by vypadaly jako cizí prvek |
| Rozbalovací „Pramen“ s odkazem ven a věty o tom, co kresba není („není měřením štěstí“), v kresbách nejsou | Prameny má atlas na konci stránky; text pro studenta nenese výhrady ani poznámky o naší práci |
| Podrobné postavy z návrhu větru jsou překreslené na jednoduché siluety | Na plátně 340 jednotek by jemné šrafování na telefonu splynulo; ostatní kresby atlasu jsou siluety ve třech tónech |
| Vítr v kresbě běží sám (proudy, šály) a jde zastavit; u každého člověka se přepíná čekání / chůze | Pohyb větru drží pointu: mění se lidé, vítr ne. Přepínač ukazuje oba stavy naráz, tlačítko s měnícím se nápisem je schovávalo |
| „Stejný vítr“ stojí v profilu Prótagora pod blokem Volba a text pod kresbou neříká, kdo má pravdu | Student má nejdřív odpovědět sám. Závěr návrhu („výpověď o chladu záleží i na tom, kdo ho cítí“) je jedna z možností volby, ne věc kresby; pod kresbou je místo něj otázka |
| „Dvě půlky“ trhají tři karty z koše Zčásti z kroku 2 (Jestli mi odepíše, Známka ze čtvrtletky, Zdravý na zápas) místo scén Omluva, Známka, Závod z návrhu; omluva zůstala jako obsah zprávy | Krok 3 říká, že Epiktétos by roztrhl každou věc z prostředního koše. Student trhá karty, které sám třídil |
| „Dvě půlky“ stojí pod blokem Odkryj; blok k nim vede vlastním Kam dál („Co se stane s druhou půlkou“) | Nad blokem by kresba prozradila modelové odpovědi. Pod ním přidává to, co blok nemá: druhá půlka se mění, moje ne |
| „Kdy je dost?“ stojí v kroku 3 cesty 6 za odstavcem o stropu slasti, před volbou o bundě; u čáry jde dolévat dál | Kresba ukazuje myšlenku, kterou text označuje za divnou; volba ji pak zkouší na jiné věci. Kdo dojde k čáře, zkusí nejdřív dolít: hladina se nehne. Návrh nabízel jen změnu chuti |
| Krok 3 cesty 6 se jmenuje „Kde má slast strop?“ místo „Která bunda víc hřeje?“ | Autor: nadpis o bundě neseděl ke kroku, který teď začíná pohárem vody. Nový název kryje obojí: pohár i bunda jsou dva pokusy s týmž stropem |
| Nádoba je „pohár“, ne hrnek | Hrnek je v cestě 6 hrnek sýra z Epikúrova dopisu |
| Vzhled přepínače rámu je v `global.css` (`k-prepinac`) a kresby ho používají i ve svém ovládání (`k-volba`) | Vítr a dvě půlky potřebují stejný přepínač pod plátnem; styl by jinak byl dvakrát |
| Texty kreseb nepoužívají minulý čas v druhé osobě („čekal jsi“) | Rozhodnutí z 2. 10. o lomených tvarech: rod studenta se obchází, ne láme |

## 4. 10. 2026: Kresba s pohybem jako forma (po P8)

| Rozhodnutí | Důvod |
| --- | --- |
| Kresba s pohybem je forma atlasu a má se používat častěji. Kdy a jak, říkají skilly `atlas-cesta`, `atlas-osobnost`, `atlas-komponenta` a `atlas-revize` | Autor po kresbě jeskyně: „Ten javascript je úžasný. Používejme ho častěji, zakomponuj to i do skillů.“ |
| Kresby stojí na společném rámu `Kresba.svelte` (karta, přepínač pohledů, text pod kresbou, zastavení pohybu); kresba sama dodává jen scénu a případný posuvník | Druhá kresba by jinak opsala polovinu první. Zastavení a omezený pohyb řeší jedno místo |
| Krok 3 cesty 3 má kresbu `<JeskyneVen />`: řez s cestou ven a posuvník, kterým si oči venku zvykají | Autor: „Můžeš to udělat i v kroku 3.“ Pořadí šesti stupňů je z pramene (516a–b) a z textu se špatně představuje |
| Stupně venku mění student posuvníkem; samy neběží | Pořadí je pointa a student si ho má projít vlastní rukou. Pohyb zůstává dějem uvnitř pohledu (dvojice stoupá chodbou) |
| Kresba v kroku 3 stojí za odstavcem o zvykání očí; text kroku se kvůli ní neměnil | Kresba nenese nic, co neříká text; kdo ji přeskočí, o nic nepřijde |
| Krok 6 cesty 1 má kresbu `<Saty />` „Stejné šaty, jiné světlo“: šaty mají pořád stejné dvě barvy, posuvník mění jen světlo okolí | Autor: „Myslím, že ty šaty bychom mohli použít.“ Případ dosud stál jen na popisu, fotku atlas nepřebírá |
| Kresba šatů stojí pod blokem, ne nad ním. Blok k ní vede vlastním Kam dál, další krok nabízí lišta. Text pod blokem neříká, jaké šaty opravdu jsou | Nad blokem by vyzradila podmínku „Vědci vysvětlí, proč to vidíme jinak“ dřív, než student odpoví. Kdo vidí správně, nechává krok podmínkám v bloku |
| Kresba šatů má vlastní barvy mimo tokeny a nemá tlačítko pohybu (`maPohyb={false}`) | Je o barvě, tři tóny období na ni nestačí; nic v ní neběží samo |
| Text pod kresbou šatů neříká, co student vidí, ale co na fotce vidí ten, kdo dané světlo čeká | Podklad má výklad autorů studie o fotce. Jak silně zapůsobí naše kresba, ověřené není |
| Kresba šatů je místnost s postavou a věcmi známé barvy (bílý okraj obrazu, zlatý rám, modrá váza, černá kočka), ne šaty na ramínku před barevnou stěnou. Obě světla jsou dopočítaná tak, aby se šaty na krajích posuvníku s těmi věcmi shodly | Autor k první verzi: „ve skutečnosti nevypadají jinak v obou tónech“. Barevné okolí samo dojem nevyvolá; světlo se odhaduje podle věcí, jejichž barvu člověk zná |
| Otevřené body z P8 zůstávají, jak jsou: čtyři koše v kroku 2, rytina bez výřezu, karta „Jak vypadá válka“, „boj obrů“ v úvodu otázky 6 a Volba v kroku 7 | Autor: „Jinak můžeš nechat tam kde se ptáš.“ |

## 4. 10. 2026: Cesta 3, stránka otázky 6 a kresba jeskyně (P8)

| Rozhodnutí | Důvod |
| --- | --- |
| Cesta má osm kroků: jeskyně, Roztřiď, výstup, čtverec sám, Spor, pokus, návrat, pravidlo. Osnova se předem neschvalovala | Rozhodnutí autora ze 4. 10. 2026; kroky odpovídají osmi bodům zadání |
| Koše v kroku 2 jsou čtyři a odpovídají na „Odkud to vím?“ stejným tvarem: Ze zkušenosti · Od lidí · Z obrazovky · Z vlastní hlavy | Autor: původní názvy konceptuálně nesedí a „dvakrát dvě jsou čtyři“ se do nich nedá zakomponovat. Čtvrtý koš je návrh: dohad o spolužákovi i dvakrát dvě jsou „z hlavy“ a zpětná vazba se ptá, čím se liší (mínění a vědění) |
| Krok 1 má vedle rytiny vlastní kresbu jeskyně s pohybem (`<Jeskyne />`): pohled vězňů a pohled z boku | Autor chce vyzkoušet animaci jako formu a pomoct představivosti. Výchozí je pohled vězňů, aby student seděl dole; pohled z boku má větu „Tenhle pohled žádný z nich nemá.“ |
| Pohyb kresby běží po načtení, jde zastavit a při omezeném pohybu kresba stojí. Kresba nemá Kam dál ani třídu `.blok` a nic neukládá | Není to úkol, ale obraz k textu; automatický karusel to není (nic se nestřídá samo, jen stíny jdou po stěně) |
| Kresba jeskyně stojí uvnitř Příběhu před větou „Podobní nám“ | Scéna má tou větou končit (zadání); kresba přichází po popisu, který zobrazuje |
| Pokus na Facebooku je jeden krok se dvěma Volbami; první vede vlastním Kam dál na nadpis „Co vyšlo“ pod sebou | Zadání chce odhad, výsledek a čtení v jednom kroku. Blok jinak nabízí další krok a student by výsledek přeskočil |
| Výsledek pokusu se říká proti srovnávací skupině („než lidé, kterým vědci nic neubrali“), ne „než dřív“ | Ověřeno v článku: všechny výsledky jsou rozdíl mezi skupinami. Podklady měly „o to víc“ a „pár příspěvků“; zůstalo jich 36 % |
| `ustava-510d` stojí ve srovnání bloku Odkryj; krok 5 Platónovu odpověď opakuje větou v textu | Blok stojí před tím, co filozof řekl, a text drží souvislost i bez odkrytí |
| `ustava-517b` („Bůh ví…“) je citátem až v kroku 7; v kroku 3 jen nepřímo ve zpětné vazbě. `ustava-518c` otevírá krok 6, ne krok 3 | Citát těsně před Volbou „Podle čeho poznáš…“ by odpovídal předem (jistota, cesta, kterou projdu sám) |
| Glaukón má jméno jen při vstupu; dál je „posluchač“ | `docs/styl.md`, pravidlo 6 |
| Ve scéně stojí „Kdo vězně spoutal, Sókratés neříká. Neříká ani, že je lidé za zídkou chtějí klamat.“ | Chrání před čtením o manipulátorech, které pramen nemá; je to věta o příběhu, ne o naší práci |
| Karta „Že mě má někdo rád“ je bez slova „doma“; karta o válce zůstává a má vlastní zpětnou vazbu pro toho, kdo ji zažil | Student, který to doma nemá, a student, který válku viděl |
| Krok 7 má Volbu „Kdo má podle tebe rozhodovat o tom, co je skutečné?“ | Krok o návratu a ušlechtilé lži je pro tón celku nejdůležitější a bez bloku by v něm student jen četl |
| Věta o Akademii („asi sedmnáctiletý… dvacet let“) je v textu kroku 5, ne ve scéně Sporu ani v kroku 8 | Tentýž detail nejvýš dvakrát v celku; portrét ho má jednou |
| Závěrečná otázka: „Jak poznáš, co je skutečné, a co se jen tak jeví? Napiš svoje pravidlo.“ | Pravidlo musí jít použít na případ v Návratu; otázka cesty sama je ano/ne |
| Návrat „U šaten“: kamarád u cizí bundy, viděl jsem to jen já | Jiný druh než pokus (obrazovka, studie) a duha (příroda); posoudí ho pravidlo, které očím věří, i to, které ne |
| Otázka 6: úvod začíná duhou, „boj obrů“ stojí za ní a úvod končí otázkou | Scéna před citátem; první názor se ptá na duhu |
| Démokritova odpověď: „Kapky tam jsou, barvy ne. Barvu jim dává jen zvyk; doopravdy jsou to částice a prázdno.“ | Věta „ve skutečnosti jsou atomy a prázdno“ stojí hned pod hlasem jako citát; odpověď ji nemá opakovat |
| Portrét vede na cestu odkazem u věty o jeskyni, ne kartou; z Kam dál vypadl Diogenés | Karta by do portrétu přinesla vstup cesty s větou „podobní nám“, kterou portrét nechává cestě; Diogenés má odkaz v kapitole 03 |
| Rytina na desce Příběhu zůstává celá (poměr 4 : 3) | Deska ji neořezává; výřez bez latinských veršů by byl nový soubor a rozhodne o něm autor |

## 4. 10. 2026: Úspornější práce a konec předběžného schvalování

| Rozhodnutí | Důvod |
| --- | --- |
| Osnovy a návrhy se neposílají předem ke schválení. Claude zvolí nejlepší cestu, práci dokončí a na konci napíše, nad čím váhal a co by šlo jinak | Autor: návrhy se mu většinou líbí tak, jak jsou, a mezikrok stojí čas i tokeny. Předem se dál ptá jen na GitHub a slučování větví, stahování obrázků, nové osoby v datech a mazání |
| Hotové plány větví (základ, celky 1 až 3), záznamy revizí, provedená zadání celku 4 a starší rozhodnutí jsou v `docs/archiv/`; archiv se bez pokynu nečte | Autor: číst jen to, co je pro krok podstatné. Čím víc hotových celků, tím víc by se četlo zbytečně |
| Poučení z revizí je na jednom místě v `docs/pouceni.md`; zadání už neposílají číst záznamy revizí | Tři záznamy měly přes 60 000 znaků a zadání je nechávala číst celé |
| `CLAUDE.md` má oddíl Co číst a jak šetřit; `docs/plan.md` a `docs/architektura.md` se čtou jen po oddílech, na které zadání odkáže | Dřív se oba soubory četly celé na začátku každého chatu |
| V projektu Claude zůstávají jen `docs/plan.md`, `docs/architektura.md` a plán běžící větve | Dokumenty projektu se načítají do každého chatu; `docs/design.md`, plány hotových větví a záznamy revizí jsou v repozitáři |
| Skripty na snímky jsou v `scripts/` (`snimky-listy.mjs`, `snimky-montaz.mjs`) | Každý chat si je psal znovu; Playwright navíc maže `test-results/` |
| Po přidání stránky, bloku nebo změně dat se restartuje běžící `npm run dev` | Náhled spuštěný 3. 10. ukazoval Platónův portrét bez obsahu a odkaz na Spor nikam nevedl |

## 4. 10. 2026: Portrét Platóna (P7)

| Rozhodnutí | Důvod |
| --- | --- |
| Portrét má pět kapitol: Příbuzní u moci, Chlapec a čtverec, Stůl a stolovost, Prsten a tři síly, Třikrát do Syrákús | Autor schválil osnovu. Každá kapitola má jeden blok a ten stojí před tím, co Platón udělal nebo napsal |
| Hlavní citát je `faidon-59b` („Platón, myslím, stonal“) a pointa „Muž, který ve vlastních rozhovorech nemluví.“; `menon-86b` stojí na konci scény s chlapcem | Úvod je scéna soudu a vězení a citát ji uzavírá. Věta, že Sókratés za nauku neručí, má váhu až po závěru o duši |
| Volba v kapitole 01 nemá oddíl Co udělal, Volba v kapitole 05 ho má | Že Platóna příbuzní zvali a co ho odradilo, stojí jen v Sedmém listu; nadpis „Co udělal Platón“ by z toho dělal fakt. Druhá cesta do Syrákús je doložená |
| Odkryj se čtvercem řešení neprozradí; úhlopříčka stojí v textu za blokem, popsaná jako matematika | Text musí držet i bez odkrytí bloku. Jak přesně Sókratés kreslil, podklady nemají |
| Spor Platón × Diogenés stojí v kapitole 03 Platónova portrétu; scéna říká Diogenovu námitku nepřímo předem | Na telefonu čte student Platónovu stranu první a jeho druhý argument na námitku odpovídá (poučení z revize celku 3) |
| `ustava-433a` je uvedená jako věta o obci, kterou Platón přenáší na duši | V prameni ji Sókratés říká o obci (433a); o duši až 441d–444a |
| O strážcích bez majetku a rodiny portrét nemluví vůbec | Jedna věta by vyvolala otázky, na které studentský text podle rozdělení citlivých míst odpovídat nesmí |
| Otázka „a kdyby takový prsten měli všichni?“ stojí ve zpětné vazbě první podmínky, pro posun i pro stejnou odpověď | Změň jednu věc nemá zpětnou vazbu podle možnosti; takhle otázku dostane každý a žádná možnost není pokáraná |
| Kdo žil dřív? je Platón × Aristotelés (vzdálenost) | Dvojice na žádné hotové stránce není a oba mají v datech přesné roky; u Parmenida je rok smrti jen „nejdřív“ |
| Kam dál: Sókratés, Diogenés a Marcus Aurelius; v Sókratově portrétu nahradil Platón odkaz do mapy | Cesta 3 a otázka 6 přibudou v P8; do mapy vede Kdo žil dřív? (rozhodnutí z 3. 10. 2026) |
| Odlitek má na telefonu vlastní střed výřezu (`vyrezNaSirku: 50% 16%`); na notebooku zůstává 50% 36% | Deska na šířku s původním středem uřízla čelo. Teď zůstane čelo i oči a deska přijde o špičku vousů |
| V kapitole 02 je Aristotelés jen „Platónův žák“; „dvacet let“ říká až kapitola 03 | Tentýž doložený detail nejvýš dvakrát v celku a cesta 3 ho ve Sporu potřebuje |
| Platón má vlastní test v prohlížeči (`tests/e2e/platon.spec.ts`) | Hlídá přesun Sporu, bloky kapitol na obou šířkách a v obou režimech, pravidla textu (dopis, kdo mluví, co do portrétu nepatří), desku, mini mapu a skupiny v Době a lidech |

## 4. 10. 2026: Celek 4 po podkladech: odpovědi autora

| Rozhodnutí | Důvod |
| --- | --- |
| Platónův obrázek je sádrový odlitek ze Statens Museum for Kunst (inv. KAS2111), ne fotografie busty z Wikimedia Commons | Autor: „odlitek“. Licenci uvádí přímo muzeum (Public Domain); popisek říká, že jde o odlitek římské kopie |
| Obraz jeskyně je rytina Jana Saenredama z roku 1604 (National Gallery of Art); popisek říká, že lidé na ní nemají pouta a místo ohně visí lampa | Autor dal souhlas se stažením. Je to představa z roku 1604, ne ilustrace textu: verše na listu dělí lidi na dav ve tmě a hrstku vidoucích, u Platóna jsou vězni „podobní nám“ |
| Gygův prsten bude v P7 blok Změň jednu věc v Platónově portrétu | Autor souhlasil s doporučením: portrét dostane vlastní pokus k duši a spravedlnosti; samostatná stránka pokusu blok později převezme |
| Stránka otázky 6 vznikne v P8 a její úvodní případ je duha, ne lavice | Autor: „duha“. Aristotelés o duze sám psal (Meteorologika III, 2 a 4), takže jeho hlas stojí na doloženém textu |
| Části duše se v atlasu jmenují rozum, hněv a žádostivost | Autor: „rozum, hněv, žádostivost“ |
| Citlivá místa Ústavy: cenzura básníků a ušlechtilá lež do studentského textu, společné děti strážců učiteli, výběr dětí jen učiteli | Autor souhlasil s rozdělením z podkladů |
| Studentovi, který s Platónem nesouhlasí, dává v cestě 3 za pravdu Aristotelés; Isokratés v cestě nebude | Autor: „stačí Aristoteles“. Isokratovy citáty zůstávají v datech pro jeho profil |
| Nové vztahy (Aristotelés → Platón a Diogenés → Platón jako polemika, Parmenidés a Hérakleitos → Platón jako vliv přes texty) zůstávají v datech | Autor souhlasil; ukážou se v Době a lidech u hotových profilů |

## 4. 10. 2026: Mapa a čas: události nad posuvníkem a pás období

| Rozhodnutí | Důvod |
| --- | --- |
| Dějinné události nad posuvníkem mají řádek názvů a pod ním řádek značek; událost jednoho roku je tečka, ne svislá čárka | Čárky bitev protínaly pruh války a čárka Sókratova procesu zasahovala do názvu Peloponéské války; autor: události se překrývají |
| Názvy rozmisťuje čistá funkce podle šířek změřených v prohlížeči, ne podle odhadu z počtu znaků | Odhad se mýlil o desítky pixelů a názvy se potkávaly |
| Název období smí ustoupit ke konci svého pruhu, když tím uvolní místo události jednoho roku těsně za ním | Sókratův proces je hlavní událost období 1 a na notebooku má být vidět jménem, ne jen jako tečka |
| Číslo a název v pásu období na mapě stojí na štítku v plné barvě desky, text je skoro bílý a tučný | Ornament v barvě textu probíhal přímo písmem a u připravovaných období i šrafování; autor: text splývá, chce větší kontrast |

## 3. 10. 2026: Podklady celku 4 (P6)

| Rozhodnutí | Důvod |
| --- | --- |
| Spor v cestě 3 je Platón × Aristotelés | Skutečný střet učitele a žáka po dvaceti letech v Akademii; Aristotelova námitka je v pramenech (Metafyzika I, 9; Etika Nikomachova I, 6) a dává za pravdu studentovi, podle kterého jsou „stíny“ skutečné dost |
| Spor Platón × Diogenés se v P7 přesune ze Sókratova portrétu do Platónova; první Platónův argument bude bez jeskyně a Diogenés dostane repliku | Revize celku 1: Spor není o Sókratovi; obraz jeskyně by se v celku opakoval potřetí; v prameni má poslední slovo Platón |
| Nový případ cesty 3 je pokus na Facebooku z roku 2020 (Nature 2023) | Doložený pokus, který se dá vyprávět přímo; představu bublin zpochybňuje a vrací jeskyni k otázce, kam se člověk dívá |
| Čtyři hlasy stránky otázky 6: Parmenidés, Démokritos, Platón a Aristotelés | Každý říká něco jiného než na ostatních stránkách; Aristotelés dává za pravdu smyslům |
| Větev `rozhrani-v2` je commitnutá a na GitHub půjde až s celkem 4 | Autor: „do githubu ho pak nahrajeme až s tímto celkem“ |
| Citáty z dialogů celku 4 jsou v datech vedeny pod Platónem jako autorem; kdo větu v dialogu říká, stojí v poli `podle` a ve studentském textu ve větě před citátem | Kontrola hlasů na stránce otázky chce citát téže osoby; pravidlo „u dialogu řekni, kdo mluví“ |
| Soubory, které se nevyplatí přepisovat terminálem, se do repozitáře zapisují přes připojenou složku Atlas; příkazy, testy a commity běží dál přes Desktop Commander | Podkladový list má přes sto tisíc znaků; autor přístup ke složce povolil |

## 3. 10. 2026: Rozhraní v2, krok R2 (reflexe ve Sporu, Na začátku × Teď, Návrat)

| Rozhodnutí | Důvod |
| --- | --- |
| Reflexe ve Sporu je zavřený řádek pod zpětnou vazbou („Který argument druhé strany byl nejsilnější?“ · Nepovinné), ne součást jejího rámečku, a ukládá se sama | „Další krok“ zůstává vidět bez ní. Rámeček zpětné vazby čtečka ohlašuje; formulář uvnitř by se četl při každé změně. Stejný vzor má „Co kdybys zvolil jinak?“ ve Volbě |
| Zpětná vazba Sporu otázku neklade, jen k reflexi dovede („I strana, kterou hájí Epikúros, má argument, který stojí za odpověď.“). „Který argument tě posunul?“ vypadlo | Otázka má zaznít jednou, na řádku reflexe; na posun se ptá pole před zápisem polohy. Jméno v 1. pádě za „kterou hájí“ sedí na všech osm stran včetně „kynici“ |
| Ve výběru stojí začátek argumentu (celé věty asi do 110 znaků), ne celý text ani nový popisek v YAML | Argumenty mají až tři odstavce a YAML Sporů se měnit neměl |
| Reflexe ukládá text vybraného argumentu, ne pořadí. Když ho autor později změní, uvidí student svůj původní výběr jako zvláštní možnost | Argumenty nemají id; uložená reflexe nesmí nikdy ukázat jiný argument |
| „Teď“ v závěru cesty je přímo pole s pravidlem, ne kopie textu pod ním | Pravidlo by jinak stálo na stránce dvakrát; schválil autor |
| „Na začátku“ se čte ze zápisu v deníku (text, jak ho student uložil) a rozkládá se podle druhu bloku: tah bez písmene a „Proč“, koše s kartami po řádcích | Stav bloku ukazuje na pořadí možností a po změně YAML by ukázal jinou; zápis je to, co student opravdu uložil. Nic se neukládá podruhé |
| Začátek cesty říká pole `zacatek` v přehledu cesty; u cesty 5 je to Roztřiď z kroku 2 | První vlastní pokus studenta; další cesta přidá jeden řádek a sestavení ho hlídá |
| Věty posledního kroku zní „Vrať se ke svému tahu / ke svým košům z kroku 2“ | Text kroku je pevný a musí sedět s panelem i bez něj; schválil autor |
| Otázka „Co se změnilo, nebo proč si myslíš totéž?“ se ukáže, až je pravidlo napsané | Dřív není co srovnávat; změna názoru se nečeká a otázka se ptá i na důvod, proč zůstal |
| Cesta je dokončená, když má student otevřené všechny kroky; čas se zapíše jednou do `cesty[slug].dokonceno` | Stejné měřítko, podle kterého deník už psal „prošel jsi celou“. Klepnutí na Dokončit cestu by minulo studenty, kteří odejdou jinudy |
| Starý deník bez `dokonceno` se řídí časem naposledy otevřeného kroku a při příští návštěvě kroku si ho zapíše natrvalo | Nejbližší údaj, který deník má; nic se nerozbije a deník zůstává verze 1 |
| Návrat se otevírá přímo v deníku, ne na vlastní stránce. Nabízí se nejvýš jeden (cesta dokončená nejdéle) a určí se jednou při otevření deníku | Jedno klepnutí a žádná další stránka; po odpovědi nebo odložení se hned nenabídne další. Schválil autor |
| Později vrátí nabídku za tři dny, Už nenabízet ji skryje natrvalo; obojí je ve stavu bloku návratu (`bloky[id]`), ne v nové části deníku | Schválil autor; export i starší deníky zůstávají beze změny tvaru |
| Případ je v YAML (`druh: navrat`: `cesta`, `pravidlo`, `nazev`, `scena`, `po`); otázku „Platí tvoje pravidlo i tady?“ a možnosti Ano / Upravím ho / Nevím píše blok | Jsou pro všechny návraty stejné; autor píše jen případ a tři věty, které se ptají dál |
| Návrat cesty 5 je „Kamarád se stěhuje“ | Ztráta, o které rozhodl někdo jiný: neopakuje výkon (známka, zápas) ani urážku (snímek z chatu). Schválil autor |

## 3. 10. 2026: Rozhraní v2, krok R1 (Domů, obsah profilu, ovládání mapy)

| Rozhodnutí | Důvod |
| --- | --- |
| Domů má jedinou výzvu k začátku: hlavní tlačítko „Začít první cestu“ na krok 1 cesty 1 s údajem z dat cesty. Karta cesty a Příběh na začátek jsou spojené do jednoho panelu bez tlačítka, který stojí vpravo vedle úvodu (na telefonu pod ním) a vede na tentýž krok | O začátek se hlásily tři prvky a dva z nich vyprávěly tutéž věštbu z Delf. Umístění panelu vybral autor: „můžeme to dát asi vpravo vedle úvodu“ |
| Kdo má první cestu hotovou a nic rozpracovaného, dostane „Vybrat další cestu“ do přehledu otázek, ne další cestu podle čísla | Autor: „není to nějak lineární, že by to muselo jít 1, 2, 3“; student si vybírá podle otázky |
| Kdo má cestu rozpracovanou (kteroukoli, bere se naposledy otevřená), dostane „Pokračovat v cestě“ na naposledy otevřený krok; Pokračuj tu cestu ani blok v ní vedle tlačítka neopakuje | Jedno tlačítko vede tam, kde student právě je; dvě nabídky téže cesty vedle sebe by zase soupeřily |
| Nadpis Domů má token `h1` (64 / 44 px), ne `display-2` | S `display-2` zbývalo na 1280 × 720 pod tlačítkem s údajem 85 px a řádek Pokračuj by další obsah vytlačil pod ohyb; s `h1` zbývá 214 px |
| Co se při načtení mění podle deníku (tlačítko na Domů, „Pokračovat ve čtení“ na profilu), přepíše skript hned za prvkem ještě před vykreslením. Rozhoduje čistá funkce z `src/lib`, kterou volá i sestavení; do stránky se vkládá její text, proto nesmí sahat na nic mimo sebe | Bez probliknutí a s jedinou logikou, která má jednotkové testy; stejný postup už používá stránka otázky |
| Obsah profilu je i na notebooku kompaktní lišta pod hlavičkou, ne sloupec v okraji. V klidu zůstává pod hlavičkou profilu řádek odkazů jako dřív | Vedle čtenářského sloupce je na 1440 px 300 px, na 1280 px 230 px a pod 1200 px se sloupec nevejde; ve druhé půlce stránky by ležel přes široké oddíly. Zadání pro ten případ žádalo kompaktní podobu z telefonu |
| Obsah se skládá ze sestavené stránky: oddíl se hlásí atributem `data-oddil` se svým názvem. V obsahu proto stojí „Dvě velké myšlenky“, jak zní nadpis na stránce, ne obecné „Velké myšlenky“ | Zadání: názvy ze stránky, ne ze seznamu v kódu; oddíl, který profil nemá, v obsahu není |
| Deník zůstává verze 1; naposledy čtený oddíl je v nepovinném poli `cteni` (adresa profilu → kotva), nejvýš třicet stránek, zapisuje se při změně oddílu | Starší deníky se načtou beze změny, pole je v exportu a nic dalšího se o čtení neukládá |
| „Pokračovat ve čtení“ stojí v hlavičce profilu pod letopočty, nad vstupy do cest | Na telefonu je tak vidět bez posouvání; pod deskou s portrétem by vidět nebyl |
| `stinOdkazu`: u polemiky dostává stín ten, s kým se žijící pře, ne zesnulý kritik | Kód bral směr obráceně než jeho vlastní komentář, takže polemika stín nikdy nezapnula; autor opravu schválil. Vysvětlení v mapě proto smí říkat „nebo se s ním přel“ |
| Legenda čar je na notebooku stále viditelný řádek pod řekou (24 px), na telefonu panel za tlačítkem Legenda | Čára bez vysvětlení odporuje principu 3 z `docs/design.md`; na notebooku se řádek vejde, na telefonu ne |
| Zpráva po klepnutí na připravované období zní „Středověk: připravujeme.“ (s dvojtečkou; návrh byl bez ní) | „Po válce a dnes připravujeme.“ se bez dvojtečky četlo špatně |
| Názvy moří na mapě jsou v `--ink-2`, ne v `--muted` | `--muted` má na světlém moři kontrast 4,49 : 1, těsně pod AA; pár je nově v testu kontrastu |
| Hlavička řeky je na telefonu 44 px místo 26 px a tlačítka v ní 32 px | Dotykový cíl 44 px se jinak nevešel: nad hlavičkou leží záložky, které by rozšířený cíl překrývaly |

## 3. 10. 2026: Celek 4 a skilly po revizi celku 3

| Rozhodnutí | Důvod |
| --- | --- |
| Čtvrtý celek je „Platón a jeskyně“: portrét Platóna, cesta 3 „Je to, co vidím, celá skutečnost?“ a stránka velké otázky 6 „Co je skutečné?“. Plán a zadání P6 jsou v `docs/archiv/plany/celek-4.md` | Autor vybral z nabídnutých možností (Seneca a čas, strach ze smrti, Aristotelés, Platón a jeskyně) |
| Celek 4 a větev `rozhrani-v2` běží vedle sebe: úpravy rozhraní projde autor zvlášť, podklady (P6) na ně nečekají. Před P7 se do `celek-4` sloučí hlavní větev, pokud v ní `rozhrani-v2` už bude | Autor: „já si ještě sjedu tu obecnou úpravu, ale měli bychom mít další celek“; podklady se rozhraní netýkají |
| Největší riziko celku 4 je tón: jeskyně nesmí studentovi lichotit, že on vidí a ostatní spí | Stejný obraz používají konspirační weby; u celku 3 bylo obdobným rizikem smíření s křivdou |
| Poučení z revize celku 3 je ve skillech `atlas-revize`, `atlas-cesta` a `atlas-osobnost`: čtení očima studenta, kterému někdo ubližuje; citát o ráně nepatří na začátek kroku; výzva Zkus to žít nemíří na člověka, který ubližuje; čte se i to, co se skládá z dat; shrnutí studie drží i pokyn skupině; spojovací věta netvrdí spor, který nebyl | Autor: „Revizi do skillů klidně dej“ |
| Kopie skillů ve `skills/` odpovídají verzím v účtu: jeden soubor `SKILL.md` včetně oddílu Ať text nezní jako stroj a kontrolního seznamu; `skills/atlas-revize/references/kontrolni-seznam.md` je zrušený | Verze v účtu byly novější než kopie v repozitáři (přibyl oddíl o strojovém textu a šestá perspektiva revize) |
| Skilly a plán celku 4 jdou do hlavní větve a na GitHub hned, ne až s dalším celkem | Autor: „Ano, poslat“; větve `rozhrani-v2` i `celek-4` tak vyjdou ze stavu, který je na GitHubu |
