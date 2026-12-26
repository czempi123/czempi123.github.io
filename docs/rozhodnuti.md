# Rozhodnutí

Zásadní rozhodnutí projektu, nejnovější nahoře. Každé má datum, rozhodnutí a stručný důvod. Změna rozhodnutí se zapisuje jako nový záznam, starý zůstává.

Starší záznamy (29. 9. – 3. 10. 2026: základ projektu a celky 1 až 3) jsou v `docs/archiv/rozhodnuti-2026-09-29-az-2026-10-03.md`. Co z nich platí pořád, drží `CLAUDE.md`, `docs/styl.md`, `docs/design.md`, `docs/pouceni.md` a skilly.

Záznamy 4. 10. – 11. 11. 2026 (celky 4 až 10, větve mezi nimi a začátek `design-v2`) a čtyři pozdější záznamy z 3. 10. 2026 jsou v `docs/archiv/rozhodnuti-2026-10-04-az-2026-11-11.md`.

## 24. 12. 2026: Přehrát období vypráví (prehrat-obdobi)

| Rozhodnutí | Důvod |
| --- | --- |
| Přehrát období vede studenta po zastaveních s příběhem místo minuty zrychlených let | Autor 24. 12. 2026: má to období opravdu přehrát, ukázat, co se kdy dělo a kdo s čím přišel, a vysvětlit to |
| Nadpis zastavení je otázka, se kterou člověk přišel | Student si spíš odnese otázku než jméno směru |
| Vyprávění bere všechny hlavní postavy a k nim ty, bez kterých by nit chyběla (Parmenidés, Chrýsippos, Plótínos, Averroes, Hildegarda) | Samotné hlavní postavy by nevysvětlily, na koho kdo navázal |
| Skoky po desetiletích zmizely; při omezeném pohybu student obrací scény | Deset let dělají šipky u roku a scéna řekne víc než prázdné desetiletí |
| Na mapě je u hlavní postavy napřed velké jméno a plné pole, ostatní místa mají jen tón doby | Tučné jméno autorovi nestačilo; na telefonu jména nebyla vůbec |

## 24. 12. 2026: Koho z Asie atlas přidá a koho mají studenti znát (jinde-asie, T1)

| Rozhodnutí | Důvod |
| --- | --- |
| Do dat smí Buddha, Čuang-c’ i Lao-c’; Lao-c’ jen s tradičním datem a text řekne, že není jisté, že žil | Volba autora na kartičce |
| Velkou kartu v oknech (`okno: hlavni`) mají jen Buddha a Konfucius, ostatní jsou Další lidé | Volba autora na kartičce; studenti mají poznat, koho opravdu znát |
| Kdo nemá vlastní stránku, vede v okně a u hlasu velké otázky na stránku svého náboženství | Buddha dostane medailonek až se vztahem k Šankarovi (T3), do té doby by karta nikam nevedla |

## 24. 12. 2026: Achilles, ne Achilleus (antika-dluh, R1)

| Rozhodnutí | Důvod |
| --- | --- |
| Atlas píše Achilles, 2. pád Achilla, i v adrese pokusu a v podkladech | Přání autora; běžnější podoba jména |

## 24. 12. 2026: Profily Zénóna z Eleje, Démokrita a Pyrrhóna (antika-dluh, P7a)

| Rozhodnutí | Důvod |
| --- | --- |
| Pyrrhónův profil po Vahách sám řekne, že u křivdy mlčení pomáhá silnějšímu, a výzva Den bez verdiktu má pro ni výjimku | Student, kterému někdo ubližuje, nesmí na stránce najít radu mlčet |
| Srázy vypráví profil jen jako vyprávění a hned s odpovědí pozdějšího skeptika | Nejspíš jde o pomluvu; bez odpovědi by Pyrrhón vyšel jako blázen |
| Most od Achilla k odkládanému úkolu říká „Zénón o ní nemluvil“ | Myšlenka je užitečná, ale Zénónovi nepatří |

## 24. 12. 2026: Kresby k antickým profilům (antika-dluh, K1)

| Rozhodnutí | Důvod |
| --- | --- |
| Ve druhé situaci Vah váží i čas: každý položený důvod je další den křivdy a leží na misce Ozvat se | Pyrrhón nesmí vyznít jako rada mlčet. Lehčí důvody na jedné misce by působily jako podvod, den navíc je pravda o situaci |
| Závod s želvou se po každém doběhu přiblíží, místo aby se obě postavy scvrkly k jednomu bodu | Student vidí to, co důkaz tvrdí: situace je po každém doběhu stejná. Celou dráhu ukáže až spuštěný čas |

## 24. 12. 2026: Hlavní postavy každého období (klicove-osoby)

| Rozhodnutí | Důvod |
| --- | --- |
| Každé hotové období má šest hlavních postav: 1) Thalés, Hérakleitos, Démokritos, Sókratés, Platón, Aristotelés; 2) Diogenés, Epikúros, Zénón z Kitia, Seneca, Epiktétos, Marcus Aurelius; 3) Augustin, Avicenna, Anselm, Tomáš Akvinský, Ockham, Hus | Autor 24. 12. 2026: atlas je široký a student má poznat, koho by opravdu znát měl. Výběr schválil na kartě |
| Nikdo z atlasu nemizí, ostatní stojí v druhé řadě (Další lidé té doby) | Šířka atlasu není na škodu, chyběla přehlednost |
| Hlavní postavu určuje vlastní příznak `hlavni` v `lide.yaml` (4 až 7 na období), ne délka stránky | Dlouhý profil má i člověk, u kterého student začínat nemusí, a naopak |
| Mapa umí ukázat jen hlavní postavy; vypnuté je to po každém načtení | Kdo přijde na mapu, má vidět celou dobu a zúžit si ji sám |
| Stránky otázek a hlavičky profilů hlavní postavy neoznačují | U otázky má každý hlas stejnou váhu |

## 23. 12. 2026: Průvodce pro toho, kdo je tu poprvé (pruvodce)

| Rozhodnutí | Důvod |
| --- | --- |
| Průvodce je stránka `/pruvodce/`, ne okno přes web ani bubliny u tlačítek | Kdo přijde z odkazu od učitele rovnou na cestu, nesmí narazit na okno. Na stránku se dá vrátit a poslat ji třídě |
| Nejdřív představení (co je Agora, co tu najdeš), potom ukázka na jednom příběhu: čtyři zastavení a na každém si student něco vyzkouší | Autor po první verzi: začít představením projektu, ukázka až po něm. Ukázka pak předvede, jak atlas funguje: nejdřív student, potom filozof |
| Co tu najdeš je mozaika pěti dílků, každý s kouskem toho, co v té části je, a každý na ni vede. Barvu doby nese jen dílek s věcí z té doby | Autor chtěl místo seznamu obraz; pravidlo 1 světů dob platí i tady |
| Texty netvrdí, na co se čtenář ptá ani co si myslí („řeší skoro každý, možná i ty“) | Autor 23. 12. 2026: jsou to věci, které v životě řeší každý, a návštěvník možná taky |
| Každá obrazovka se na počítači od výšky okna 600 px vejde celá a kliknutím nemění výšku: Sókratova odpověď nahradí zadání, pravidlo leží přes výstřižek | Autor 23. 12. 2026: po rozkliknutí stránka přetekla dolů. Hlídá `pruvodce.spec.ts` |
| Domů nabízí „Jsem tu poprvé“ jen tomu, kdo průvodce neotevřel a nemá nic v deníku; v patě je „Jak to tu chodí“ pořád | Vracejícímu se studentovi nabídka překáží |
| Odpověď z průvodce se opravdu zapíše do deníku (kapitola Napříč obdobími) | Zastavení Můj deník ukazuje skutečný deník, ne ukázku |

## 23. 12. 2026: Revize medailonků středověku (medailonky-stredovek, R + O)

| Rozhodnutí | Důvod |
| --- | --- |
| Kresba na medailonku nahrazuje malou hru z dat a stojí vedle karty (mění druhý řádek záznamu níž) | Tipni si se u Buridana ptalo na totéž jako u Rogera Bacona a osel, kvůli kterému stránka vznikla, byl až pod ním |
| Vztah má nepovinné pole `naDalku` pro spor lidí, kteří žili zároveň, ale setkání doložené není | Stránka jinak tvrdila, že se Ockham s Dunsem Scotem přeli osobně |

## 23. 12. 2026: Kresba na medailonku (medailonky-stredovek, K)

| Rozhodnutí | Důvod |
| --- | --- |
| Medailonek smí mít jednu kresbu navíc: pole `kresba` v `lide.yaml`, vykreslí ji `KresbaOsoby.astro` mezi hlavičkou a Dobou a lidmi | Stránka zůstává celá z dat a další medailonek přidá kresbu jedním řádkem; z Buridana se kvůli oslovi nestal profil |
| Malá hra z dat vedle hlavičky zůstala | Ptá se na jinou věc (kdy žil) a její výběr drží pestrost sousedních stránek |

## 22. 12. 2026: Každá doba má svůj svět, část 4: středověk a úklid (revize-atlasu)

| Rozhodnutí | Důvod |
| --- | --- |
| Štítky na mapě jsou ústřižky s barevným polem doby a ikonou člověka nebo počtem lidí | Autor chtěl hezčí štítky; barva řekne dobu a číslo, že je tu lidí víc |
| Výstřižek dostali Hus, Hildegarda a dvojice Abelárd a Héloïsa. Tomáš, Avicenna, Maimonides a Kratés s Hipparchií zůstávají jako celý obraz | Tomáš je na obraze drobný, ostatní obrazy jsou rukopisy a rytina; výstřižek by byl rozmazaný nebo by z nich zbyl kousek |
| Společná hlavička dvojice má pole doby jako ostatní lidé a karty obou leží pod ním | Stránka dvojice byla jediný profil bez světa doby |
| Mapa se přiblíží k životu vybraného člověka, když by jeho zastávky ležely na sobě | Hus žil mezi Prahou a Kostnicí a na mapě od Bagdádu po Oxford byla jeho cesta vidět jako jeden bod |
| Pásky, tečky, sponky, špendlíky a vytržené okraje v kódu končí. Citát na listu je ústřižek v tónu doby, každý čtvrtý krátký zůstává na okraji | Pravidlo 5: papír sjednocuje, nedominuje. Citát se teď pozná podle barvy doby, ne podle ozdoby |

## 22. 12. 2026: Každá doba má svůj svět, část 3: velká mapa a inkoust (revize-atlasu)

Autor po části 2: mapa je malá, a proto nepřehledná; má být větší, rozklikávací a lépe se v ní orientovat. Nový vzhled ještě není všude.

| Rozhodnutí | Důvod |
| --- | --- |
| Mapa je plocha celé stránky a ostatní leží nad ní; řeka životů a karta jsou zásuvky | Mapa měla na notebooku nejvýš polovinu okna, protože si místo dělila s řekou a kartou, i když je student nepotřeboval |
| Mapa se posouvá a přibližuje; po přiblížení ukáže podrobnosti a místa, kde právě nikdo není | Přehled a podrobnost nejde dát do jednoho pohledu, aniž by se popisky mačkaly |
| Vlastní kamera nad naším podkladem, ne mapová knihovna | Podklad je kreslený po obdobích a nic se nenačítá zvenku; knihovna by přidala stovky kB |
| Lísteček se otevírá tam, kde je místo, a mapa si uhne | Lísteček přes ovládání nebo za okrajem okna je nepřehlednost, kterou autor viděl |
| Štítek místa je ústřižek s polem v barvě doby a ikonou člověka, lesklý špendlík zmizel; bod místa leží vedle štítku | Autor 22. 12.: štítky chtěl hezčí; stejný papír jako na zbytku stránek a místo pod štítkem nezmizí |
| Hledání člověka a místa přímo na mapě | Kdo někoho hledá, nemá listovat roky |
| Přepínač navazujících má vysvětlení rovnou u sebe v panelu Co na mapě ukázat, otazník zmizel | Panel se otevírá, jen když ho student chce; druhé rozklikávání nemá smysl |
| Tlačítko „Víc“ zmizelo; mapa si pamatuje jen otevřenou řeku a sbalenou výpravu | První i další návštěva mají stejné rozvržení |
| Deník, sbírka, hodina, dílna a 404 mají inkoustové pole | Nepatří žádné době; barva by lhala, bílá hlavička by z atlasu vypadla |

## 22. 12. 2026: Každá doba má svůj svět, část 2: papír a výstřižky (revize-atlasu)

Autor po části 1: směr Domů se mu líbí, doby chce jako jednu velkou mozaiku, papír jako lehce sjednocující téma, klidně výstřižky, a nový vzhled i pro mapu, osobnosti a interaktivní prvky.

| Rozhodnutí | Důvod |
| --- | --- |
| Papír nesou zrno, střižená hrana a výstřižky; pásky, tečky a natržené okraje se nevracejí | Papír má sjednocovat, ne dominovat; starý vzhled měl papírových nápadů víc, než stránka unesla |
| Doby na Domů jsou jedna mozaika: tři otevřené velké s předmětem, pět dalších menších s ornamentem | Celé dějiny jsou vidět najednou a je poznat, kam se dá vejít |
| Osobnost stojí jako výstřižek na poli své doby a přesahuje na list; obraz, který vystřihnout nejde, leží celý s okrajem papíru | Člověk je první, co student vidí; rukopis ani dvojici nejde vyříznout bez ztráty smyslu |
| Tváře jsou i na kartách v Lidech a směrech, kdo obraz nemá, má dál razítko | Lidé se poznají dřív podle tváře než podle ikony; nic se nedomýšlí |
| Každá stránka má svět: svého období, nebo neutrální list | Jeden vzhled v celém atlase místo dvou vedle sebe |
| Mapa mění barvu hlavičky, moře a pásu podle roku | Posuvník roku má být poznat i jinak než číslem |
| Blok má nahoře štítek přes celou šířku v barvě doby s ornamentem, možnosti mají písmeno na čtverečku a zvolené dál kroužkuje pero | Podle štítku student pozná, že teď hraje on; chování bloků se nezměnilo |
| Logo Agora zůstává ze skládaných útržků papíru, velké A je na kusu v barvě doby | Autor 22. 12.: papírky se mu líbily víc než prostý nápis; k výstřižkům patří |
| Kalamem je jen to, co píše student (`.ruka-studenta`, `.blok__pole`, `.blok__ruka`), a písmo se nepřednačítá | Ruka na stránce pak vždy znamená studenta; první obrazovka se načte dřív |
| Skoro všechno je v `vystrizky.css`, značky se měnily jen nezbytně | Celek 15 mění tytéž komponenty osob a sloučení má být klidné |

## 22. 12. 2026: Každá doba má svůj svět, část 1 (revize-atlasu)

Autor schválil celý směr podle vzorníku. Pravidla a postup: `docs/svety.md`.

| Rozhodnutí | Důvod |
| --- | --- |
| Domů otevírá otázka „Jak mám žít?“ a svět zvolené doby; barva, ornament a předmět patří době | Papír byl všude stejný a doba na něm nebyla poznat; tři odpovědi na jednu otázku ukážou, co atlas dělá, dřív než popis |
| Pod polem je neutrální list, na Domů a Otázkách bez pásek, teček a stínů | Barva pak znamená jedině dobu a text se čte v klidu |
| Hlavní tlačítko na Domů začíná cestu zvolené doby; první cesta atlasu je níž pod „Nevíš, kde začít?“ | Student, kterého zaujala odpověď, pokračuje k ní; kdo neví, má svůj začátek |
| Období 2 je zelené (verde antico) a období 6 převzalo purpur (mauvein) | Tři hotové doby musí jít rozeznat na první pohled, terakota a purpur vedle sebe splývaly |
| Obrazy mají své barvy, sépiový filtr zmizel | Barva sochy, kodexu a vázy je první informace o době |
| Obrázky mají menší verze WebP v repozitáři (`npm run obrazky`) | Telefon stahoval plný JPEG; web je statický a nic nenačítá zvenku |
| Profily, období a kroky cest zůstaly v části 1 na papíře (změnila část 2) | Celky 14 a 15 na nich právě pracovaly |

## 22. 12. 2026: Po revizi celku 15 (R a O)

| Rozhodnutí | Důvod |
| --- | --- |
| V Porotě mluví místo krále Zikmunda neznámý člen koncilu, který Husovi radil odvolat, a stojí i v kroku 8 u odpovědi „Podepíšu“ | Autor 22. 12. 2026; žaloba neměla svůj nejsilnější důvod a student, který by podepsal, neměl zastánce |
| Prohlášení na konci cesty 11 se ptá „Na čem trváš a co by tě přimělo to odvolat?“ | Autor 22. 12. 2026; staré znění uměl vyplnit jen ten, kdo by neodvolal |
| Kvíz Co ti zůstalo? a kartičky vysvětlují hlas důvodem z myšlenky, citát je doplněk | Krátký citát („Lepší je mlčet.“) neřekne, proč je odpověď správná |

## 22. 12. 2026: Deník Tvoje středověk (celek 15, K3)

| Rozhodnutí | Důvod |
| --- | --- |
| Deník na konci období je jedna šablona (`StrankaObdobiDeniku.astro`) a texty v `TVOJE_OBDOBI`; vstupy, kartičky a Moje filozofie berou všechna období odtud | Další období přidá jen svoje texty a stránku |
| Hlas z Poroty do přehledu nepatří, zůstává jen v Můj deník | Student soudí Husovu věc, ne sebe, a Porota zastánce schválně nemá; kdo stojí s ním, říká krok 8 z Voleb a Sporu |
| Středověk ukáže otázku až se stopou z období (závěr, odpověď v cestě, zvolený člověk středověku na ose); antika dál i s názorem ze stránky otázky | Kdo má jen antiku, neuvidí svoje antické odpovědi pod středověkem |
| Závěr cesty se jmenuje podle své formy, víc forem u jedné otázky „Tvoje závěry z cest“ | Středověk pravidla nepíše |
| Můj deník vede jen na deníky období, ze kterých student něco má | Zadání K3; prázdná stránka není k čemu |
| Kolo kvízu se ze středověku nedoplňuje: 12 otázek, po jediné cestě pozvánka místo kola | Otázky vznikají jen z hotových dat |

## 22. 12. 2026: Profil Thaléta a kresba Stín pyramidy (thales)

| Rozhodnutí | Důvod |
| --- | --- |
| Profil Thaléta má tři kapitoly podle tří věcí (stín, voda, magnet) a společnou nit: jedno měřítko přiložené k věci, na kterou člověk nestačí. Studna a lisy na olivy zůstávají na stránce Co je filozofie?, profil na ni odkazuje | Příběhy se neopakují a stránka má vlastní myšlenku |
| Kresba Stín pyramidy: student měří sám a výšku se dozví, až když najde chvíli i místo, odkud měřit. Čísla jsou skutečná, výšku studenta kresba neukládá. Na notebooku vystoupí ze sloupce textu (nejvýš 1040 px) a na telefonu má vlastní rozvržení | Délka stínu je obsah kresby a do 520 px se nevejde |

## 21. 12. 2026: Profily Averroa a Maimonida (celek 14, P7b)

| Rozhodnutí | Důvod |
| --- | --- |
| Dva životy berou volitelné `druhy` (výchozí druhý člověk ručně); Averroes ho má nastavené na Maimonida | Pravidla `vychoziDvojice` by daly Aristotela (četl); plán celku staví Dva životy Averroa a Maimonida na obou stránkách. Výjimka se píše jen tam, kde ji plán celku chce |
| Malá aktivita Averroa je Tipni si (Aristotelés × Averroes), Maimonida Kde to bylo? (Fez) | Pravidlo 4 pestrosti: Avicenna už má Kdo žil dřív? |
| Jeruzalém u Maimonida zůstává v mini mapě | Test mini mapy překryv s Fezem nehlásí |
| Výřez hlavičky Averroa na levou půlku listu | Na pravé půlce Knihy o bylinách je Porfyrios |

## 18. 12. 2026: Pět lidí islámského a židovského středověku v datech (celek 14, P7a)

| Rozhodnutí | Důvod |
| --- | --- |
| Afšana a Buchara zůstávají v mini mapě Avicenny dvě místa | Bod 6 plánu celku 14: sloučit jen při překryvu; test mini mapy překryv nehlásí |
| al-Ghazálí nemá v datech Jeruzalém | Na 390 px se popisek tloukl s Bagdádem; pobyt asi 1096 je jen zastávka na cestě, odchod nese Damašek |
| Tomáš → Maimonides je polemika, ne vliv textem | Summa I, q. 13, a. 2 Maimonidův výklad jmen Boha cituje a odmítá |
| Pokus Létající člověk bez srovnání s Descartem | Podklady srovnání pramenem neověřily |
| Atributy Avicenny, Averroa a Maimonida (lampa, váhy, loď) z ikon antiky; al-Ghazálí bez atributu | Autor 18. 12. 2026 na kartičce: nechat; věty k atributům sedí na prameny |

## 18. 12. 2026: Cesta 11, scholastika a hlasy na otázce 2 (celek 15, P8)

| Rozhodnutí | Důvod |
| --- | --- |
| Závěr cesty 11 má novou formu `prohlaseni` („Tvoje prohlášení“ ve dvou větách: co odvolám a na čem budu trvat) | Cesty 9, 10, 12 a 36 mají otázku, větu, odpověď a dopis; prohlášení vychází z Husova listu koncilu z 1. 7. 1415 |
| Změň jednu věc umí `ukladat: false`: blok nic neukládá do prohlížeče ani do deníku a řekne to studentovi | Citlivý krok 7 (někdo blízký žádá něco, co student považuje za špatné) nemá nechat stopu; třetí Volba by porušila pestrost |
| Cesta 11 má ve `filozofove` Husa a Abelárda, Tomáše ne | Tomáš je v cestě jen strana Sporu a zastánce odpovědi; jeho cesta je cesta 9 |
| Porota `kostnice` bez kOvereni, s prameny z P7a; upálení jen jednou větou ve výsledku | Zadání P8; Kostnice se vypráví jako soud, ne jako poprava |
| Pravý, nebo podvržený? se čtyřmi Husovými větami (Pravda vítězí přepsaná, Hledej pravdu a Milujte se pravé, labuť nedoložená); „Svatá prostoto!“ ne | Věta o stařence u hranice by vrátila upálení do kroku, který je o pramenech |
| Počítání týdne v kroku 3 jen v textu (spočítej si v duchu), ne jako nový blok | Atlas obecné počítadlo nemá a krok nese Volba o brigádě |
| Osa hlasů otázky 2 smí mít pět řádků (ostatní otázky čtyři) | Pět antických hlasů v jednom století vedle Héloïsy a Husa se na osu do roku 1415 nevejde jinak; přerušená osa by byla nová komponenta |

## 18. 12. 2026: Společný portrét Abelárda a Héloïsy (celek 15, P7b)

| Rozhodnutí | Důvod |
| --- | --- |
| Šest kapitol jako dopisy, po třech: Abelárd píše skutečným adresátům svých děl (příteli v Příběhu mých útrap, tomu, kdo chce poznat sám sebe, v Etice, čtenáři v Ano a ne), Héloïsa Abelárdovi (dopisy 2 a 4, řehole a otázky) | Abelárdovy dopisy Héloïse podklady neověřily; forma dopisů nemá nic vymýšlet |
| Úvod začíná u Héloïsy a velký citát je její věta o vině v úmyslu; text dvakrát říká, že ji napsala dřív než Abelárd Etiku | Héloïsa jako plný hlas, ne postava jeho příběhu (zadání P7b, plán celku) |
| Sluha a pán s mečem v portrétu jako Změň jednu věc; Páry cesty 11 ho nahradí dnešní situací | Portrét má mít Spor, nebo Změň jednu věc, a Spor Abelárd × Tomáš patří cestě; příklad se nemá opakovat |
| Obraz z Románu o růži pod kartami na výšku 3 : 4 do 320 px | Odpověď autora po P7a, bod 2 (obraz má jen 324 × 431 px) |
| Kdo žil dřív? v portrétu ne | Odpověď autora po K2 (14. 12. 2026) |

## 15. 12. 2026: Profil Jana Husa a tři osoby v datech (celek 15, P7a)

| Rozhodnutí | Důvod |
| --- | --- |
| Profil Husa ve formě rozhodnutí: Betlém (kázání přes zákaz), Mezi dvěma (odejít z Prahy, Odkryj), Glejt (Kostnice krátce, obraz odvádění z města, ne hranice) | Kostnici a rozhodnutí neodvolat vypráví cesta 11 (P8); profil ukazuje dřívější volbu, kterou cesta nemá, a neopakuje Ockhamovo Odkryj o autoritě |
| Velké myšlenky „Vyvrať mě, nenuť mě“ (Výklad viery, list univerzitě 27. 6. 1415) a „Pravda pro každého“ (kázat a psát česky); velký citát z českého listu z 10. 6. 1415 | Myšlenka, kterou nese pramen v Husových slovech; staročeské znění ověřeno v Novotného a Erbenově edici, do dnešní češtiny vlastní převod |
| Kdo žil dřív? Hus, nebo Ockham, i když Ockham už stojí v téže hře u Tomáše | Oba se postavili papeži, otázka u Husa míří jinam (útěk × neodvolat); jiná dvojice by neměla s Husem co společného |
| Abelárd a Héloïsa jedním vztahem `ucitel` s poznámkou o manželství a dopisech | Jeden vztah mezi dvěma lidmi jednou (`skills/atlas-data/references/schema-a-priklady.md`) |
| Sens v datech 1141, roky Abelárda a Héloïsy podle Britanniky (Saint-Gildas 1125, Héloïsa v Paříži kolem 1118) | Odpověď autora po P6, bod 5; SEP roky míst neuvádí |

## 14. 12. 2026: Společný portrét rovnocenné dvojice (celek 15, K2)

| Rozhodnutí | Důvod |
| --- | --- |
| Dvojici pozná šablona z frontmatteru stránky (`osoba`, `dalsi` a `rovnocenni: true`), ne z nového pole v `lide.yaml`. Dopis je kapitola s `od` a `komu` (nebo `adresat` pro adresáta mimo dvojici). | Kdo má jakou stránku, dnes říká jen kolekce `osobnosti` (adresaOsoby); druhé místo v datech by se mohlo rozejít. Vztah mezi nimi nese `vztahy.yaml`. |
| V rovnocenné dvojici nic neříká, kdo je hlavní: karty, dopisy i Dva životy jdou v časovém pořadí (dřív narozený vlevo), obě strany vypadají stejně. Adresa každé osoby vede na společnou stránku s kotvou její karty (`#abelard`, `#heloisa`). | Zadání K2: Héloïsa ani Abelárd nesmějí být hlavní a vedlejší; pořadí podle data je jediné, které nic neznamená. |

## 14. 12. 2026: Portrét Tomáše Akvinského (celek-13, P7b)

| Rozhodnutí | Důvod |
| --- | --- |
| Titulky kapitol jsou námitky „Zdá se, že…“, text kapitoly vypráví, co Tomáš udělal; skutečný článek je jen blok Článek (Summa I, q. 2, a. 3) | Forma portrétu podle života (pravidlo pestrosti 11); Tomášovi se nepřipisuje nic, co nenapsal |
| Malá aktivita z dat Kdo žil dřív? Tomáš, nebo Ockham (námitka, které se dnes říká Ockhamova břitva), ne Dva životy | Dva životy stojí v Době a lidech na každé stránce samy; otázka navazuje na kapitolu Summa a odpověď překvapí |
| Velké myšlenky z Výkladu Metafyziky III, l. 1 (uzel) a Summy proti pohanům I, 7 (pravda neodporuje pravdě), velký citát o soudci z téže lekce | Pět cest a Anselm × Tomáš nese cesta 9, etiku a svědomí celek 15, štěstí Boëthius (celek 12) |
| Albertova věta o němém volovi jen nepřímo a s „vypráví se“ | Vilém z Tocca nečten (`docs/podklady/k-overeni.md` › Celek 13) |

## 12. 12. 2026: Minuta ve vzduchu a telefonní výřez středověku (celek 14, K2)

| Rozhodnutí | Důvod |
| --- | --- |
| Minuta ve vzduchu je kresba na rámu `Kresba.svelte`, ne blok: nic neukládá, nenabízí Kam dál; tlačítko Zastavit pohyb rám nemá, pohyb zastavuje odpočet sám (Začít minutu, Zastavit, Pokračovat, Začít znovu) | Dvě tlačítka na zastavení by se pletla; zastavená minuta je zároveň klidový stav kresby |
| Odpočet běží i při omezeném pohybu, jen bez pohybu: člověk se nevznáší, oblouk kolem něj chybí a čas nese číslo | Minuta je úkol, ne ozdoba; omezený pohyb nesmí studentovi pokus vzít |
| Na konci minuty žádný zvuk ani vyskakující okno: člověk sundá pásku, plátno se projasní papírem období a pod kresbou je otázka do dalšího kroku | Student má zavřené oči; změnu má uvidět, až je otevře, a nic ho nemá vyrušit |
| **Změna 13. 12. 2026:** na konci minuty zazní tichý tón (dva měkké údery skládané v prohlížeči, `src/lib/ton.ts`), kde to jde, telefon krátce zavibruje; pokyn zní „Až uslyšíš tichý tón, otevři oči.“ | Autor: se zavřenýma očima student odpočet nevidí a nepozná, že minuta uplynula |
| Období 3 má vlastní výřez pro telefon (pole `mapa.telefon` v `obdobi.yaml`: střed 26° v. d., 38,5° s. š., měřítko 310), ostatní období dál odvozený | Odvozený výřez nechal Bagdád, Persii a Bucharu za okrajem; středověk sahá od Córdoby po Bucharu (bod 6 plánu období) |

## 12. 12. 2026: Blok Cesta knihy (celek 14, K1)

| Rozhodnutí | Důvod |
| --- | --- |
| Cesta knihy je blok v rámu aktivity bez odpovědi: neukládá do deníku, krok cesty na něj nečeká; uloží se jen zastávka, kam student došel | Je to hračka, ne názor; po návratu do hodiny student nemá procházet deset zastávek znovu |
| Mapa bloku má vlastní výřez podle zastávek (`vyrezPodleMist`), ne výřez období | Na 390 px musí být vidět Paříž, Bagdád i Buchara (podklady celku 14, oddíl p) |
| Popisek jen u běžící a příští zastávky, prošlá místa jsou tečky | Blízká města (Córdoba a Toledo, Alexandrie a Fustát) by se na telefonu překrývala |

## 12. 12. 2026: Břitva a Slož argument s výměnou (celek-13, K2)

| Rozhodnutí | Důvod |
| --- | --- |
| Břitva je kresba na rámu `Kresba.svelte`, ale s plátnem z HTML (nové pole `platno`) | Student klepe na předpoklady; v SVG s rolí obrázku by čtečka tlačítka neviděla. Rám (zastavení pohybu, text pod kresbou, přepínač) zůstal jeden |
| Předpoklady jsou visačky z kartonu na provázcích (jazyk visaček činu), odříznuté leží dole a jdou vrátit | Klikatelné má vypadat klikatelně samo; vrácení dovolí zkoušet obě strany dvojice |
| Ve třetím případě visí dvojice, která si odporuje (Bůh drží zákony × zákony prostě jsou); břitva uřízne kterýkoli, ale ne oba | Břitva řeže oběma směry a sama nerozhodne, co je navíc; hračka nesmí vyznít, že dokazuje, že Bůh není (podklady › l) |
| Slož argument s ostrovem je druhá instance bloku s novým polem `vymena`, ne jiný blok | Druhá instance sama zvýraznit neumí; pole je malé, nepovinné a blok použije i další argument se stejnou stavbou |

## 10. 12. 2026: Blok Článek (celek-13, K1)

| Rozhodnutí | Důvod |
| --- | --- |
| Student na hlavní námitku nejdřív vybírá ze dvou až čtyř odpovědí; „Odpovím po svém“ s polem je jen jedna z možností | Pravidlo pestrosti 8: volba je hra a zpětná vazba může mířit na důvod; kdo chce psát, může |
| Odkrývá se ve dvou krocích: s potvrzením odpovědi Naproti tomu a Odpovídám, pak odpovědi k námitkám a zpětná vazba | Student první a pořadí Summy; zpětná vazba až vedle Tomášovy odpovědi na tutéž námitku, aby šla porovnat |
| Námitky i odpovědi k nim stojí vždy v původním pořadí; ty, na které student neodpovídá, jsou na místě zavřené | Pořadí je tvar článku; přeskládání by z něj udělalo jiný text |
| Blok umí i tvar bez Odpovídám a bez odpovědí k námitkám, s vlastními nadpisy částí | Abelárdovo Ano a ne (celek 15) použije týž blok |

## 10. 12. 2026: Dialog víc než dvakrát v cestě z rozhovoru (celek 12, O)

| Rozhodnutí | Důvod |
| --- | --- |
| Cesta 12 má Dialog šestkrát. Výjimka z pravidla pestrosti 1 platí pro cestu, která vypráví rozhovor z pramene: každý Dialog dělá jinou práci a mezi Dialogy stojí aspoň dva jiné bloky. | Útěcha filozofií je rozhovor; revize R (`docs/revize/celek-12.md`, nález 2) prošla cestu jako student a nudu nenašla. Autor souhlasil s doporučením po R. |
| Možnost „Šance začít něco jiného“ v kroku 7 cesty 12 má zastánce Aristotela (EN I, 10, 1101a1–6) místo protiargumentu. | Revize R, nález 1: student, který věří v nový začátek, má najít myslitele na své straně. |

## 9. 12. 2026: Bez dalších filmů (celek 12, V)

| Rozhodnutí | Důvod |
| --- | --- |
| Atlas další filmy nedostává; zůstává jen Augustinovy hrušky v cestě 10 (`film-0`). Ruší pravidlo z 28. 11. 2026, že film má každý celek, a filmy na stránkách osobností (`filmy-osobnosti`). Krok V se do plánů celků nedává. | Autor po zhlédnutí namluveného filmu Návštěva (celek 12): koncept se mu nelíbí. Film stojí den práce a výsledek nenese víc než text a Dialog. |
| Kdyby se film někdy vrátil, vypravěč má svůj hlas a každá postava s přímou řečí svůj vlastní (autor 8. 12. 2026). | Rozhovor zní jako rozhovor; přímá řeč dál jen z pramene. |

## 8. 12. 2026: Kolo Štěstěny a stránka jen s hlasy (celek 12, K2)

| Rozhodnutí | Důvod |
| --- | --- |
| Kolo Štěstěny spojuje kolo (Útěcha II) a kruhy kolem středu (IV, 6) do jednoho kola s paprsky; text pod kresbou ve středu říká, že pro Boëthia je střed Bůh, a ptá se studenta | Podklady P6 › c a Pozor na kruhy: most je náš, ne Boëthiův, a kresba ho nesmí vydávat za jeho. |
| Zastavená kresba i omezený pohyb ukážou tři postavičky na jednom paprsku se šipkami výkyvu; postavička studenta je barevná | Zastavená kresba kreslí obsah, ne okamžik smyčky; srovnání okraje, půle a středu nese myšlenku i bez pohybu. |
| Stránka jen s hlasy se hlídá při sestavení: úvod otázkou, možnosti úvodního případu se zastánci, hlas jen pro lidi s vlastní stránkou | Plán středověku (bod 4): otázka 10 stojí bez cesty, takže nic jiného ji nedrží pohromadě. |
| Otázka 10 stojí v K2 na své adrese se třemi hlasy, které v datech už jsou (Platón, Aristotelés, Augustin), a čtyřmi možnostmi; Boëthius, Hildegarda a pátá možnost přibudou v P8 | Šablona se tak zkouší na skutečné stránce se všemi návaznostmi (hlavičky profilů, osa, deník); do hlavní větve jde až schválený celek, takže pracovní znění studenti neuvidí. |

## 8. 12. 2026: Mapa při čtení u dalších osobností (mapa-pri-cteni)

| Rozhodnutí | Důvod |
| --- | --- |
| Místo a rok dostane jen kapitola, jejíž scéna se odehrává na doloženém místě osoby v doloženém roce (text nebo `lide.yaml`); kapitola o myšlence zůstane bez místa a mapa v ní drží předchozí místo | Mapa nesmí vymýšlet: rok bez opory by student četl jako fakt |
| Mapu teď mají Sókratés (Délion, Athény), Platón (Athény, Syrákúsy), Aristotelés (Stageira, Lesbos, Athény), Marcus Aurelius (Řím, Carnuntum) a Seneca (Corduba, Korsika, Řím). Diogenés, Epikúros, Epiktétos, Hérakleitos, Parmenidés a Prótagorás ne: nemají dvě kapitoly s doloženým místem i rokem | Pravidlo z 4. 12.: mapa s jedním bodem nic neukazuje |
| Přibližný rok kapitoly nese pole `priblizne: true`; lišta a popisek pak píšou „asi 345 př. n. l.“ jako jinde v atlasu | Rok z dat s `priblizne` nesmí na liště vypadat přesně |
| Nálada stránky zůstává jen Augustinovi | Pokyn autora z 8. 12. (P7 celku 12) |
| Na stránce s Mapou při čtení stojí poznámky pojmů jako lístky po klepnutí, ne rukou na pravém okraji (`src/scripts/pojmy.ts`) | Pravý okraj drží po celou dobu čtení lepkavá mapa a poznámky by ležely pod ní; citát rukou na okraji už stejně ustupuje doleva |

## 7. 12. 2026: Blok Dialog (celek 12, K1)

| Rozhodnutí | Důvod |
| --- | --- |
| Dialog je scénář napsaný předem, bez AI a bez pole na psaní; větvení na jednu úroveň s jedním doplňkem u volby a návratem do jedné linie | Podklady P6 (oddíl b, devět požadavků); AI chat s filozofy do atlasu zatím nepatří (`CLAUDE.md`). |
| Nic se neukládá, ani stav bloku a aktivita; výslovně označený uzel (nejvýš jeden v bloku) jde do deníku jako zápis `dialog` | Většina uzlů je odpověď za vězně, ne za studenta, a některé jsou citlivé; závěr cesty potřebuje připomenout jen jednu odpověď. Rozhovor se proto po obnovení stránky začíná znovu. |
| Přepis jako scénář hry na čistém listu: jméno mluvčího vlevo (pod 520 px nad replikou), student „Ty“ perem studenta, popis děje kurzívou | Mluvčí se pozná jménem, ne barvou; co student zvolí, je v atlasu vždy jeho perem. |
| Kresba mezi uzly se neřeší slotem; krok se rozdělí na dva Dialogy s kresbou mezi nimi | Doporučení P6 (požadavek 9): jednodušší blok, stejný účinek. |

## 7. 12. 2026: Další krok v liště cesty (oprava-dal)

| Rozhodnutí | Důvod |
| --- | --- |
| Čekající Další krok (krok s blokem, na který student ještě neodpověděl) je vedlejší karton jako Předchozí, ne tiché tlačítko podtržené tužkou; po odpovědi přejde na hlavní na inkoustu | Autor při proklikávání: od druhého kroku tlačítko nevypadalo jako předmět, ale jako podtržený text se šipkou. Karton drží pravidlo redesignu, že vše klikací je předmět, a hlavním činem zůstává blok. |

## 5. 12. 2026: Systematický redesign (redesign-v4)

| Rozhodnutí | Důvod |
| --- | --- |
| Ovládání je výřez z tužšího papíru: obrys tužkou, pod hranou tloušťka kartonu (`--karton`), zvolené zatlačené s obrysem inkoustu 2 px | Měkký neumorfismus neměl hranici 3 : 1 a v noci se tlačítka slévala s papírem; karton papírový styl zesiluje a hranici dává i bez stínu. |
| Hlavní tlačítko má hranu v barvě období | Hlavní čin patří do doby, ve které student je; tisk z redesign-v3 zůstal jen tady. |
| Komponenty berou velikost písma ze stupňů (`--fs-titulek`, `--fs-listek`, `--fs-maly`, `--fs-drobny`…), ne v pixelech | 25 různých velikostí (9 až 34 px) dělalo atlas poskládaným; stupně drží jeden hlas a rostou s `--meritko` při promítání. |
| Vstupy (Mapa a čas, Otázky, Lidé a směry, Můj deník) stojí na Domů hned pod úvodem | Autor: navigace musí být dobrá hned z Domů. |
| Bez plovoucí průsvitné lišty, velkého jména v patě a obřích čísel | Sklo není papír; čísla a strukturované oddíly autor odmítl u redesign-v3. |
| Hraní na čtverečkovaném pracovním listu, čtení na čistém listu; deník jako kroužkový sešit; lidé v Době a lidech jako lístky | Krok R7: každá stránka dostala předmět z konceptu stolu místo holých seznamů a rámů; rozdíl čtení a hraní je vidět na první pohled (princip 3 v docs/design.md). |
| Titulky přímo na papíře, vstupy jako záložky zápisníku, činy jako visačky, nadpisy ve Fraunces, teplejší papír | Autor: „můžeš změnit všechno krom funkčnosti“ a redesign má být celého webu; titul na papíře sjednocuje stránky s Domů, záložky a visačky jsou předměty z konceptu zápisníku místo obecných tlačítek a odkazů. |
| Titul Domů s osou dějin, busta Sókrata v koláži, papír se zrnem a světlem lampy | Autor po druhé verzi: slabé pozadí, titul „nic moc“, Sókratés divně překrytý; koncept titulu řekne „dlouhé dějiny“ obrazem a obrázky se nepřekrývají. |

## 5. 12. 2026: Opravy po revizi celku 11 (krok O)

| Rozhodnutí | Důvod |
| --- | --- |
| Cesta 10 končí větou na odchod („Parta řekne „Pojďme!“ a ty nechceš. Jakou větou odejdeš?“), ne pravidlem. Přehled cesty má nové pole `zaver: veta` (výchozí `pravidlo`); podle něj Návrat, nabídka v deníku a sebehodnocení mluví o „větě“ (`src/lib/zaver.ts › SLOVA_ZAVERU`) | Pravidlo pestrosti 9; odpověď 3 po R. Pole místo textu v každém bloku: forma závěru je vlastnost cesty a další formy přibudou jedním řádkem ve slovech |
| Id zápisu `cesta10-moje-pravidlo` zůstává | Přejmenování by smazalo vazbu na zápisy, které už v deníku jsou; id student nevidí |
| Na telefonu leží pod lištou Mapy při čtení pás papíru na celou šířku až ke spodní liště; s lištou ustoupí | Odpověď 5 po R: řádek textu se neusekne vedle lišty |
| Aréna končí Augustinovým vlastním výkladem z VI, 8, 13 včetně „a ne na Boha“; O svobodné vůli se datuje 388 až asi 395 a „mladý Augustin“ z textu zmizel | Odpovědi 1 a 2 po R; latina ověřena v O (podklady › e, řádek 7) |

## 4. 12. 2026: Mapa při čtení a nálada stránky (celek 11, K3)

| Rozhodnutí | Důvod |
| --- | --- |
| Mapa při čtení je režim mini mapy (`MiniMapa.astro`, vlastnost `cteni`), ne druhá mapa: stejný výřez a sdílený obrys jako v Době a lidech, ale jen místa kapitol, název jen u čteného místa a oblouky mezi kapitolami (`obloukTrasy` sdílený s trasami mini mapy) | Nic se nepíše dvakrát a stránka nenese druhý obrys pobřeží; v mapě široké 268 px by stálé popisky všech míst nešly přečíst |
| Ukáže se u každého portrétu a profilu jedné osoby, který má aspoň dvě napsané kapitoly s místem a rokem; společný profil (dvojice) zatím ne | Mapa s jedním bodem nic neukazuje; dvojice by potřebovala dvě barvy cest a zatím ji nikdo nemá |
| Notebook od 1100 px: mapa lepkavě vpravo vedle sloupce; kde se vedle středového sloupce nevejde (asi do 1300 px), posune se sloupec doleva. S koncem poslední kapitoly mapa odjede nahoru | Sloupec zůstává středem stránky, kde je místo; široké oddíly (Doba a lidé) mapa nikdy nepřekryje |
| Telefon a užší okno: lišta s číslem kapitoly, místem a rokem nad spodní lištou, jen když se čte kapitola; ustoupí, když pod ní leží blok nebo kresba; mapu rozbalí klepnutí | Zadání: lišta nesmí zakrýt tlačítka bloků; Obsah nahoře už kapitolu jmenuje, lišta přidává místo a rok |
| Tužka dotáhne trasu jen při čtení dopředu; při couvání a omezeném pohybu stojí hotová | Pohyb odpovídá na čin studenta (posun dál), couvání nemá vypadat jako nová cesta |
| Nálada mění papír, list a tužku přes `color-mix` mezi čistou hodnotou a hodnotou nálady (tokeny `--papir-nalada`, `--list-nalada`, `--tuzka-nalada`), po krocích 0,02. Ve dne tmavne, v noci se zesvětlí. V Klidném režimu a v tisku nic | Kontrast AA všech inkoustů na papíře i listu nálady hlídá test tokenů; tmavší noční papír by nebyl vidět, proto se v noci jas mění obráceně; Klidný režim je čistý papír |
| Ve dne je nejtemnější papír jen o stupeň tmavší (`#E5DFD3`); na notebooku navíc tmavnou okraje okna kolem textu (vrstva nad stránkou s `mix-blend-mode` násobit, v noci rozjasnit; uprostřed průhledná, skript mění jen její průhlednost) | Víc pod textem nedovolí kontrast popisků, inkoustů období a per; okraje nesou náladu tam, kde text neleží (autor 4. 12. 2026: tmavnutí nebylo vidět) |
| Místa na Mapě při čtení přibývají s příběhem: místo, kam čtení ještě nedošlo, na mapě není | Autor 4. 12. 2026: mapa se má plnit, jak příběh postupuje |

## 4. 12. 2026: Portrét jako jeden příběh, pole pro Mapu při čtení a náladu (celek 11, P9)

| Rozhodnutí | Důvod |
| --- | --- |
| Stránka osobnosti má volitelné pole `myslenka` (ústřední myšlenka jednou větou) a kapitola volitelná pole `misto` (id z `mista.yaml`, jedno z míst osoby), `rok` a `nalada` (0 světlá až 1 nejtemnější). Schéma je v `src/lib/osobnost-schema.ts`, hlídá ho `tests/data/osobnosti.test.ts` | Odpověď 3 po připomínkách (pole `myslenka`); Mapa při čtení a nálada stránky (K3) potřebují místo, rok a náladu kapitoly z dat, ne z textu |
| Nálada je buď u všech kapitol stránky, nebo u žádné; místo kapitoly musí mít i rok | Nálada se mění plynule mezi kapitolami a lišta Mapy při čtení ukazuje místo s rokem |
| Nálada stránky (tmavnutí papíru) zůstává jen u Augustina, kde nese jeho příběh; další profily ji nemají a jejich stránky nesou interaktivní prvky (bloky, kresby). Profily Boëthia a Hildegardy ji v P7 celku 12 dostaly a zase ztratily | Autor 8. 12. 2026 ve vlákně P7: tmavnutí mělo podpořit jediný příběh, jinde by se z něj stal efekt |
| Augustinův portrét drží šest kapitol: obrat (Victorinus, úředníci v Trevíru) nese kapitola Zahrada, ne nová kapitola | Skill `atlas-osobnost`: portrét má 4 až 6 kapitol; oba příběhy se Augustin dozvěděl těsně před zahradou a Ponticianus přišel týž den |
| Slova lidí, o kterých Augustin vypráví (Victorinus, úředník v Trevíru), a zosobněné hlasy zvyku jsou v portrétu nepřímou řečí, ne citátem | `CLAUDE.md` › přímá řeč jen jako citát z pramene; autorova připomínka 3. 12. (krátká slova postavy do věty, ne citát bokem) |

## 2. 12. 2026: Augustin v datech, lidé tradice a shluky na mini mapě (celek 11, P7)

| Rozhodnutí | Důvod |
| --- | --- |
| Osoba má pole `nabozenstvi` (id stránek tradic), stránka tradice z něj skládá oddíl Lidé v atlasu (`LideTradice.astro`) a medailonek z něj vede v Kam dál na tradici; `tradice` zůstává civilizace | `tradice: zapadni` by na křesťanství přivedla každou západní osobu a nese ji herna; seznam v MDX by se s každým celkem rozcházel s daty (podklady krestanstvi.md › f, odpověď 1 po P6N) |
| Místa, jejichž popisky se na mini mapě potkají i po rozmístění a leží blíž než 60 jednotek výřezu, mají jeden společný popisek se jmény od severu k jihu, bez rolí a roků (`popiskyMist` v `src/lib/mapa.ts`) | Thagaste, Madaura a Hippo leží do 90 km od sebe: tři popisky s rolemi se nevejdou při žádném výřezu; role a roky nese popis mapy pro čtečku a Přehrát život. Hotové stránky antiky se nemění (jejich popisky se nepotkají) |
| Stránka období, jejíž rok mapy leží i v okně jiného období (410 v obdobích 2 a 3), dá do odkazu `obdobi=` | Jinak by Mapa a čas ze stránky Středověk otevřela Helenismus a Řím |

## 2. 12. 2026: Úryvek s otázkou, Řetěz a Volba bez ukládání (celek 11, K1)

| Rozhodnutí | Důvod |
| --- | --- |
| Odpovědi v plánu celku 11 › Co rozhodnout po P6 a po P6N zůstaly prázdné: platí doporučení (u bodů 2 po P6N a 12 po P6, stahování obrázků, souhlas není a nic se nestáhlo) | Pravidlo plánu: prázdná odpověď znamená souhlas s doporučením |
| **Úryvek s otázkou je nový blok** (druh `uryvek`): věty jako prvky s rolí button v toku odstavce, ne `<button>` | Tlačítko se přes řádek nezalomí; věta musí téct jako text i na 390 px (podklady celek 11 › d) |
| Proč zrovna tahle? se ptá **až po potvrzení první věty** a věty se do odpovědi nedají měnit | Důvody nabídnuté před potvrzením by napovídaly, které věty odpovídají (atlas-komponenta › Nic neodkrývej dřív) |
| Do deníku jde jen první potvrzená věta; důvod a další zkoušené věty jen do stavu bloku | Podklady › d: pro Návrat a „dřív a teď“ stačí první volba |
| **Volba s `ukladat: false` neukládá vůbec nic**, ani stav bloku: po obnovení stránky začne znovu | Odpověď 8 po P6: citlivá Volba se nikde neukládá ani nesčítá; i stav bloku je v exportu deníku. Pravidlo „každé zastavení vydrží obnovení“ tu ustupuje soukromí |
| Řetěz je kresba s posuvníkem (student přidává články chtění, touha, zvyk, nutnost; až nutnost se zachytí o kůl), sám se hýbe jen člověk natahující se ke dveřím | Hračka cesty 10 (pravidlo pestrosti 1, odpověď 5 po P6): student řetěz skládá sám, pohyb jen ukazuje, že táhne marně |

## 29. 11. 2026: Odpovědi k plánu středověku (krok Z)

| Rozhodnutí | Důvod |
| --- | --- |
| Odpovědi 1 a 3 až 9 v `docs/plany/stredovek.md` › Co rozhodnout zůstaly prázdné (v repozitáři i v Projektu): platí doporučení. Dluh antiky souběžně (`antika-dluh` mezi celky 12 a 13, buddhismus a čínská tradice v `jinde-asie`); pořadí celků 11 až 15 podle oddílu 3; výřez středověku se schválí v K2 celku 11, telefon pro východ v celku 14; stránku dostanou směry islámská filozofie a scholastika, ostatní zůstanou štítkem; spory Augustin × Epiktétos, Boëthius × Aristotelés, Anselm × Tomáš, Averroes × al-Ghazálí, Abelárd × Tomáš (P6 každého celku může navrhnout jiný) | Pravidlo plánu: prázdná odpověď znamená souhlas s doporučením |
| **Cesta 36 „Co když si víra a rozum odporují?“** (období 3, otázka 7) je celek 14. **Mění architekturu:** 36 cest místo 35 (`docs/architektura.md`: Shrnutí, Katalog cest, Mapa otázek a období, Rozsah) | Bez ní by islámská a židovská filozofie, kterou architektura bere jako páteř středověku, nenesla ani jednu cestu |
| **Stránka otázky 10** vznikne už v celku 12 s hlasy Platóna, Aristotela, Augustina, Boëthia a Hildegardy; cestu dostane až v osvícenství (cesta 19) | Zaplní mezeru o dvě období dřív a Hildegarda dostane hlas, který nese její hudbu |
| **Bod 2: autor 29. 11. 2026 na dotaz „Ano, všech 21“.** Do dat smí přijít 21 lidí z Kostry osobností středověku (Augustin, Boëthius, Hildegarda, Anselm, Tomáš, Ockham, Avicenna, Maimonides, Averroes, al-Ghazálí, al-Fárábí, Hus, Abelárd, Héloïsa, Eriugena, Roger Bacon, Duns Scotus, Mistr Eckhart, Buridan, Christine de Pizan, Šankara), každý až v celku, kde poprvé mluví; nikdo mimo Kostru. **Mění rozhodnutí ze 2. 10. 2026** (nové osoby zatím ne) pro období 3; o lidech dalších období se rozhodne v jejich plánu | Bez nich středověk nestojí; v bodě 2 prázdná odpověď souhlas nebyla, proto otázka v kroku Z |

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

## 24. 12. 2026: Kresby do ruky (`herna-v2`)

Podklad: přání autora z 24. 12. 2026 (udělat některé interaktivní prvky v herně lepší) a průchod všemi prvky na `/dilna/bloky/`. Popis v `docs/design.md` › Kresba do ruky.

| Rozhodnutí | Důvod |
| --- | --- |
| Přestavělo se pět kreseb: Kdy je dost?, Strhni masku, Roztrhni kartu, Třetí čára a Loď po prknech | Hlavní děj v nich proběhl sám nebo po stisku tlačítka; přitom je to přesně to, co má student udělat rukou |
| V Třetí čáře student nejdřív označí stejnou čáru a teprve pak mluví ostatní | V Aschově pokusu je podstatné, že člověk správnou odpověď vidí, než ho skupina znejistí |
| V Lodi jde označit hranici „Tady už to není Théseova loď“; nic ji nehodnotí a neukládá se | Otázka nemá jednu správnou odpověď; hranice dá studentovi něco, co musí obhájit |
| Loď v přístavu stojí nad břehem, ne vedle něj; při promítání má ovládání vedle sebe | Prkna jsou dvakrát větší a dá se do nich na telefonu trefit |
| Texty kroků, zdroje a bloky, které ukládají, se neměnily | Mění se jen to, jak kresba drží v ruce |

## 24. 12. 2026: Okno do Asie, krok K1 (`jinde-asie`)

| Rozhodnutí | Důvod |
| --- | --- |
| Okno je vlastní kolekce MDX (`src/content/okna/`), jeden soubor na období. Pole `jinde` platí, dokud soubor nevznikne | Scéna potřebuje bloky a kresby, do pole v YAML se nevejdou; stránky se můžou měnit po jedné |
| Výřez mapky sahá na západ až k Římu (asi 10–125° v. d.), plán počítal s 20–125° | Řím je kotva období 3 a do užšího výřezu by se nevešel |
| Hlavní lidé okna mají vlastní příznak `okno: hlavni`. Zatím ho nemá nikdo | `hlavni` má strop sedmi na období a nesmí být jen medailonek; koho označit, rozhodne autor |
| Meng (Čuang-c’) v datech míst není, Ságala je „nejspíš Sijálkot“ | Prameny se na Mengu neshodnou; u Ságaly jde o většinový názor bez důkazu |
| Rozeber vůz ukáže rozhovor z pramene až po poslední odpovědi a u pohledu Ty dá slovo i Šankarovi | Student se má rozhodnout sám a atlas neurčuje, která tradice má pravdu |

## 24. 12. 2026: Prvky druhé třetiny antiky (`antika-dluh`, K2)

| Rozhodnutí | Důvod |
| --- | --- |
| Příběh v obrazech a Obhaj opak jsou bloky s obsahem v YAML, Válec je kresba | Oba formáty se mají použít i u dalších lidí a odpověď studenta patří do deníku; Válec nic neukládá |
| Otázka v Příběhu v obrazech dál nepustí bez odpovědi | Co udělal Zénón, by jinak odpověď prozradilo |
| V Obhaj opak vidí student sílu a slabinu důvodů až po výběru a nic se nehodnotí | Má vybírat sám; „nejsilnější“ důvod nemá jedno správné řešení |
| Rozhovor u Válce je výtka po zápase, ne ubližování | Válec je odpověď tomu, kdo se vymlouvá, ne rada tomu, komu někdo ublížil |

## 24. 12. 2026: Stránky druhé třetiny antiky (`antika-dluh`, P7b)

| Rozhodnutí | Důvod |
| --- | --- |
| Kdo je na tvé straně smí stát hned pod svým blokem a čeká na odpověď | Student nejdřív volí sám; jméno zastánce by odpověď napovědělo |
| Změň jednu věc smí mít čtyři změny místo tří | Karneadova deska je potřebuje: svědek, vlastnictví, dva naráz a viník jsou čtyři různé důvody |
| Stránka pokusu smí mít hru herny pod hlasy (`hra`) | Kdo by to řekl? zkouší hlasy, které student právě četl |
| U desky se ptáme „Smíš si desku vzít?“, ne „Co bys udělal?“ | Posuzuje se pravidlo, ne odvaha studenta; nic nechválí sebeobětování |
| Ciceronovy popravy bez soudu mají vlastní kapitolu | Kdo učí slyšet obě strany, toho je poctivé změřit jeho vlastním pravidlem |

## 24. 12. 2026: Hinduismus, Šankara a okno středověku (`jinde-asie`, T3)

| Rozhodnutí | Důvod |
| --- | --- |
| Desátý u řeky jsou poutníci, ne děti | Tak příběh vypráví vydání, které jsme četli; Šankara sám na něj jen naráží, proto „vypráví se“ |
| Kresba v okně má devět lidí a nikde neříká, že chybí student | Desátého má najít student sám; zpětná vazba se jen ptá |
| U Šankary stojí Kaladi jako přibližné rodiště | Jiné místo doložené není a legendu text přiznává |
| Spor s buddhisty nese důvod z paměti a hned po něm odpověď se svíčkou | Obě strany mají nejsilnější verzi a rozhoduje student |
| U karmy stojí věta „je to jeho čin, ne tvůj“ | Karma se dá použít proti tomu, komu někdo ubližuje |
| Ke Gítě stojí, že Krišna přemlouvá k válce | Bez toho by z citátu byla rada na dobrou náladu |
| Kasty nesou příběh Satjakámy, Šankarův zákaz a dnešní čísla | Student vidí střet uvnitř tradice, ne soud zvenčí |

## 24. 12. 2026: Kresby třetí třetiny antiky (`antika-dluh`, K3)

| Rozhodnutí | Důvod |
| --- | --- |
| Socha: dláto se u tří ze šesti vět zastaví a řekne „Tohle není nános“ | Plótínos odsekává závist a zbabělost, ne povahu ani smutek; student, který se nemá rád, nesmí odejít s tím, že má ubírat ze sebe |
| Kdo nechá nános být, dostane důvod a dláto může použít později | Nic se nehodnotí a kresba nesmí nutit k jedné odpovědi |
| Socha na konci nemá tvář | Hotová tvář by slíbila dokonalé já; podle Plótína se tesat nepřestává |
| Astroláb: Arktúros 38 a za půl hodiny 44 stupňů | Odpovídá obloze nad Alexandrií kolem roku 500 (výpočet je v testu); Polárka tehdy sever neukazovala |
| Astroláb popisuje měření podle učence „asi sto let po Hypatii“ | U Hypatie ani v Synésiově spisu měření výšky doložené není |

## 24. 12. 2026: Stránky třetí třetiny antiky (`antika-dluh`, P7c)

| Rozhodnutí | Důvod |
| --- | --- |
| Citáty o Hypatii mají `bezOsoby: true` | Její slova se nedochovala; autoři v datech nejsou a jejich věty se jí nesmí připsat |
| Kde to bylo? smí ukázat místo, kde osoba nebyla, s vlastní větou (`veta`) a pramenem | Otázka „odkud k ní jezdili“ říká o učitelce víc než její jediné město |
| Smrt Hypatie: „dav křesťanů“, hned za tím odsudek křesťana, bez podrobností a bez bloku | Přesné, a přitom to nevyzní jako spor víry s vědou |
| Citát o soše stojí jako Úryvek s otázkou, ne jako citát | Student sám najde, co kresba neukazuje: narovnat a rozjasnit |

## 24. 12. 2026: Vzorové hodiny (`vzorove-hodiny`)

| Rozhodnutí | Důvod |
| --- | --- |
| Plány hodin pro učitele jsou na webu (`/hodina/vzory/`), odděleně od stránek pro studenty | Autor chce, aby je mohl kterýkoli učitel převzít; `ucitel/` zůstává podkladem v repozitáři |
| Na plátně je co nejméně textu, k výkladu jen krátké body | Autor 24. 12. 2026: textu nebude moc a v hodině bude i výklad |
| Prvky pro třídu ukládají počty jen do karty prohlížeče, ne do deníku | Je to výsledek třídy, ne odpověď studenta |
| Nic se neboduje a neurčuje se vítěz hlasování | Hodnotí se důvody, ne názory |
| Odkaz v patičce a v průvodci vede na vzorové hodiny, odtud na skládání vlastní | Učitel, který přijde poprvé, spíš hledá hotovou hodinu |

## 26. 12. 2026: Hlasování telefonem (`hlasovani-qr`)

| Rozhodnutí | Důvod |
| --- | --- |
| Hlasy z telefonů sbírá vlastní malá služba na Cloudflare (`sluzba/`); je to druhá výjimka z pravidla „žádné externí závislosti za běhu“ | Autor 26. 12. 2026 ji vybral z karty; web je statický a hlasy přijmout neumí |
| Stránka se ke službě připojí, až když učitel pustí hlasování nebo student otevře `/hlas/` s kódem | Kdo nehlasuje, od toho nic neodchází |
| Služba nezná jméno, účet ani text; hlasy drží jen u běžící otázky a místnost po čtyřech hodinách maže | Hlasují studenti od patnácti let |
| Plátno ukazuje výsledek až po zavření hlasování | Průběžný výsledek by napovídal |
| Hlasování rukama zůstává a počty jsou společné | Hodina musí jít i bez telefonů a bez signálu |
