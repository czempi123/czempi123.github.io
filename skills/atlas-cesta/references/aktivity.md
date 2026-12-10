# Aktivity a pestrost

Katalog aktivit, ze kterých se skládá cesta, a pravidla pestrosti, podle kterých se vybírají; obojí má domov tady a ostatní skilly sem odkazují.

## Katalog aktivit

Tučně jsou hotové. Formáty se staví jednou a plní se z dat nebo z YAML; hračky jsou jedinečné a patří jedné myšlence.

| Co cvičí | Aktivity |
| --- | --- |
| Rozhodnutí a důvod | **Volba, Změň jednu věc, Spor, Kdo je na tvé straně**; Porota (vyslechneš žalobu a obhajobu, hlasuješ, pak uvidíš, jak to dopadlo: Sókratés, Hus, Galilei, Eichmann); Obhaj opak (dostaneš stranu, se kterou nesouhlasíš, a vybereš její dva nejsilnější důvody) |
| Vybavení z paměti | **Kdo to řekl?**; **Kdo by to řekl?** (dnešní věta, který filozof by ji podepsal); **Doplň citát**; **Co ti zůstalo?** (kvíz na konci období s vysvětlením, bez bodů); **kartičky v deníku s rozestupem** |
| Odhad a překvapení | **Kdo žil dřív?**; **Tipni si** (posuvník: kolik let je dělí, kolik lidí v pokusu poslechlo; pak odhalení) |
| Čas | **Dva životy, osa hlasů**; **Seřaď na ose** (pět karet do pořadí) |
| Prostor | **Přehrát život**; **Kde to bylo?** (klepni do slepé mapy); Cesta knihy (táhni Aristotela z Athén přes Bagdád a Córdobu do Paříže) |
| Stavba myšlenky | **Slož argument, Roztřiď**; **Najdi slabé místo** (klepni na premisu, kterou odmítáš, a uvidíš, kdo ji odmítl taky); **Páry** (pojem a situace, ne pojem a definice); **Pravý, nebo podvržený?** (citát z internetu: řekl to, nebo ne) |
| Čtení pramene | **Odkryj**; Úryvek s otázkou (označ větu); Dialog (rozhovor, který se větví) |
| Obraz a pohyb | **třináct kreseb**, **minutový film** (blok Video: vlastní video z YouTube o dvou částech, mezi nimi prostor na zamyšlení s tipy a vlastními slovy, pod každou částí Video slovy; jen Augustinovy hrušky v cestě 10, další filmy se nedělají, rozhodnutí 9. 12. 2026); Příběh v obrazech (čtyři až šest panelů koláže, student sám listuje) |
| Sluch | Poslechni si (příběh nebo báseň nahlas, s přepisem) |
| Zkušenost | **Zkus to žít, Stoický týden, Návrat**; Zeptej se tří lidí; minuta s časovačem (pohled shora, Létající člověk se zavřenýma očima) |
| Tvorba | Napiš s formou (ceník, heslo, zákon pro partu, dopis filozofovi); Totéž znovu (stejné třídění před výkladem a po něm) |
| Vlastní čísla | **Spočítej si den**; další počítadla z vlastního života (kolik z toho, co víš, jsi viděl sám) |
| Sbírání | deník jako zápisník (fáze 1, K6) |

## Pravidla pestrosti

Platí od celku 11. Hotová antika se podle nich nepřepisuje; to je fáze 5 (`docs/plany/po-auditu.md`).

1. Cesta má aspoň čtyři různé druhy aktivit a aspoň jednu hračku. Žádný formát víc než dvakrát. Výjimka: Dialog smí nést celou cestu, když cesta vypráví rozhovor z pramene (cesta 12, Útěcha filozofií). Každý Dialog pak dělá jinou práci a mezi Dialogy stojí aspoň dva jiné bloky.
2. Dvě cesty po sobě nemají stejnou kostru; Spor už není povinný v každé.
3. Každé období přinese aspoň dva formáty, které předchozí nemělo.
4. Stránka osoby nemá vždy totéž: malou aktivitu z dat vybírá atlas podle toho, co je u člověka zajímavé (překvapivý současník: Kdo žil dřív?; daleká cesta: Kde to bylo?; slavná věta: Kdo to řekl?), a sousední stránky se liší.
5. V každé cestě student aspoň jednou čte, rozhoduje, něčím hýbe a něco si vybavuje.
6. V každé cestě je aspoň jedna aktivita z každé čtveřice: vytvoř, spočítej o sobě, zažij, hádej a zjisti.
7. První čin přijde do 120 slov a první obrazovka je scéna nebo otázka na studenta. Kde je scéna daleko (úředník, královský dvůr), začíná cesta studentem.
8. Než vznikne pole na psaní, zkusí se z nápadu udělat hra: hádat, skládat, hledat chybu, tvořit s formou (ceník, heslo, dopis, zákon).
9. Závěr cesty má pokaždé jinou formu (pravidlo, rada kamarádovi, dopis, „dřív a teď“, otázka, kterou si odnáším, místo na škále, věta na odchod); vždy otevřený a do deníku. Před psaním závěru vypiš otázky `<ZaverCesty>` všech cest (`grep -rho '<ZaverCesty[^>]*' src/content/cesty`) a vyber formu, která tam ještě není: cesta 10 skončila po jedenácti „pravidlech“ zase pravidlem, ač se její krok sám jmenoval „Věta na odchod“. Forma jiná než pravidlo patří i do pole `zaver` přehledu cesty, aby Návrat, deník a sebehodnocení neříkaly „pravidlo“ (zatím `pravidlo` a `veta`, slova v `src/lib/zaver.ts › SLOVA_ZAVERU`; novou formu tam přidej).
10. Poslední krok je jedna obrazovka: studentovy odpovědi a kdo stál s ním, jako lístek do deníku. Ostatní zastánci jsou na rozkliknutí.
11. Portrét má formu podle života (zpověď, dopisy, námitka a odpověď, rozhovor), ne jednu kostru; aspoň jedna hračka na portrét.
12. Aspoň jednou v cestě totéž znovu po výkladu, aby student viděl vlastní posun; kde to jde, příběh na pokračování přes všechny kroky.
13. Každý typ stránky (i směr, tradice, období) má místo k činu aspoň jednou za 250 slov.
14. Důvod jít dál, který není povinnost: sbírka v deníku, vstupy na pět minut (pokusy) viditelné z Domů, volba, kudy cestou jít.

Každá aktivita navíc projde čtyřmi otázkami (autor, 12. 11. 2026): odnese si student něco, přemýšlí sám, zůstává otevřená, chtěl by ji udělat, i kdyby nemusel.
