# Plán dalšího postupu (po auditu, verze 2)

12. 11. 2026 · Fable 5.2 · nahrazuje verzi 1 z téhož dne. Podklad: `docs/revize/audit-2026-11-12.md`, `docs/revize/recenze-obsahu-2026-11-12.md`, `docs/revize/recenze-mapa-denik-2026-11-12.md` a odpovědi autora z 12. 11. Krok A0 plán 12. 11. 2026 zapsal do `docs/archiv/plany/design-v2.md` (fáze 1), `docs/plany/stredovek.md` (fáze 4), `docs/plan.md` (Další větve v pořadí, větve, modely), `docs/rozhodnuti.md` a `docs/navraty.md`; kde se tyhle soubory s tímto plánem liší, platí ony. Tady zůstává zdůvodnění, katalog aktivit a fáze 2, 3 a 5, dokud je nepřevezmou jejich větve.

## Co platí (autor, 12. 11. 2026)

- **Nejdřív dodělat design** v plném rozsahu, jak je navržený.
- **Průchod atlasem má být hlavně zábavný a pestrý:** text, interaktivní lekce, videa, zvuk, testy, hry; čím víc různých forem a druhů paměti, tím líp. Stejná aktivita na každé stránce (Kdo žil dřív?) není cíl.
- **Hotový obsah se teď nemění.** Revize obsahu je samostatná fáze, až bude atlas celý. Do té doby se postřehy jen sbírají (`docs/navraty.md`).
- **Zkoušku dělá autor sám** proklikáváním; zkouška se čtenáři přijde s revizí obsahu.
- **Závěrečná práce počká,** až bude projekt hotový.

## Fáze

| Fáze | Co | Větve | Kdy |
| --- | --- | --- | --- |
| 1 | Dokončit design a dotáhnout ho pro hry | `design-v2` | teď |
| 2 | Herna: knihovna nových aktivit | `herna-v1`, `denik-v2`, `film-0` (jen film; zvuk později) | po sloučení designu |
| 3 | Úklid skillů a plánů, pravidla pestrosti do skillů | `uklid-v1` | před celkem 11 |
| 4 | Období 3 až 8, každé s rozpisem aktivit | `celek-11` a dál | potom |
| 5 | Revize obsahu celého atlasu, zkouška se čtenáři, zveřejnění, závěrečná práce | později | až bude atlas celý |

## Fáze 1: design dotáhnout

Zapsáno v `docs/archiv/plany/design-v2.md` (tabulka kroků, oddíly Po auditu, Vizuální zlepšení, Mapa a deník: funkce, zadání D5, K4a a K4b). Rozsah zůstává celý včetně mapy jako výstřižku, kreseb jako koláže a pojmů. Návrh z verze 1 zmenšit K7 beru zpět: kresby jsou to, co má atlas nejzábavnějšího, a mají vypadat nejlíp.

## Fáze 2: herna

### Zásada

Autor, 12. 11. 2026: aktivita je tu od toho, aby si z ní student něco vzal, a nesmí ho nechat jen přijímat. Každá projde čtyřmi otázkami:

1. **Odnese si něco?** Po aktivitě umí říct jednou větou, co se dozvěděl o filozofovi nebo o sobě.
2. **Přemýšlí sám?** Něco rozhoduje, tvoří, hledá nebo hádá; jen číst a klikat Dál nestačí.
3. **Zůstává otevřená?** Smí skončit bez hotové odpovědi. Má podnítit vlastní názor, hodnoty a kritické myšlení, ne ověřit shodu s filozofem.
4. **Chtěl by ji udělat, i kdyby nemusel?** Když ne, hledá se jiná forma téže myšlenky.

Recenze antiky (`docs/revize/recenze-obsahu-2026-11-12.md`) ukázala, že body 1 a 3 atlas plní už dnes a dobře. Slabé jsou forma (z 90 míst, kde student v cestách něco dělá, je jen 13 hraček; zbytek je volba, věta do pole a třídění) a bod 4. Nejvíc baví čtyři druhy: **vytvoř** (ceník po Kratétovi), **spočítej o sobě** (spočítej si den), **zažij** (třetí čára), **hádej a zjisti** (otrok, nebo císař?).

### Katalog aktivit

Katalog (tučně hotové aktivity) má od úklidu jediný domov v `skills/atlas-cesta/references/aktivity.md` › Katalog aktivit (`uklid-v1`, 29. 11. 2026).

### Hračky podle období (výhled)

- **3 Středověk:** Parta (posuvník: kolik kamarádů je u toho?), Kolo Štěstěny, Ockhamova břitva (škrtni, co výklad nepotřebuje), Cesta knihy, Buridanův osel.
- **4 Renesance:** Descartův démon (škrtej, čím si ještě můžeš být jistý), Jsi poradce vladaře (rozhodovací příběh), Pascalova sázka jako tabulka.
- **5 Osvícenství:** Vrah za dveřmi (Dialog s Kantem), Dva obrazy (je krása věc vkusu?), Ostrov (napiš tři pravidla, pak přijde spor).
- **6 19. století:** Panoptikon (díváš se, nebo jsi viděn), Buď, anebo (rozhodovací příběh), Tvůj týden znovu a znovu.
- **7 20. století:** Je to věda? (detektiv s Popperem), Sartrův student, Brouk v krabičce (hra pro dvojici ve třídě).
- **8 Dnes:** Tramvaj s výhybkou, Závoj nevědomosti (navrhni společnost, pak si vylosuj místo v ní), Čínský pokoj (odpovídej podle pravidel na znaky, kterým nerozumíš), Poznáš člověka? (předepsané odpovědi, bez AI).

### Pravidla pestrosti

Platí od celku 11. Čtrnáct pravidel má od úklidu jediný domov v `skills/atlas-cesta/references/aktivity.md` › Pravidla pestrosti (`uklid-v1`, 29. 11. 2026); čísla pravidel, na která odkazují plány, zůstala stejná.

### Větve

| Větev | Co postaví | Zkouška na obsahu |
| --- | --- | --- |
| `herna-v1` | Formáty z dat: Kdo to řekl? a Kdo by to řekl?, Tipni si, Seřaď na ose, Kde to bylo?, Doplň citát, Páry, Pravý, nebo podvržený?, Najdi slabé místo; střídání malých aktivit na stránkách osob; na mapě Výpravy a Přehrát období | každý formát jednou v dílně a na jednom místě antiky jako přídavek; hotový text se nepřepisuje |
| `denik-v2` | Co ti zůstalo? pro antiku, kartičky s rozestupem, vystřižené citáty | Tvoje antika |
| v celcích | Dialog, Úryvek s otázkou, Porota, Příběh v obrazech a hračky (Poslechni si až se zvukem, viz odpověď 4) | vzniknou v celku, který je první potřebuje |
| `film-0` (zkouška) | Jedna animovaná scéna do minuty s titulky (Augustinovy hrušky); po obratu 26. 11. 2026 blok Video se dvěma vlastními videi z YouTube | hotovo 28. 11. 2026: film dostane každý celek (`docs/rozhodnuti.md`); zvuk se řeší později (odpověď 4) |

**Video a zvuk.** Vložené cizí video odporuje pravidlu, že atlas nic nenačítá zvenku, a odkazy stárnou. `film-0` proto začala scénou v kódu; autor ji 26. 11. 2026 nahradil vlastními videi na kanálu atlasu, která se načtou až po klepnutí studenta (výjimka v `CLAUDE.md` › Technika, blok Video). Zvuk (Poslechni si) je odložený na později; autor ho možná namluví sám, rozhodne se až pak.

## Fáze 3: úklid

**Hotovo (uklid-v1)**, 29. 11. 2026; stav popisuje `docs/plan.md` › Sada skillů a CLAUDE.md. Jako ve verzi 1: skilly do 8 kB s referencemi, `pouceni.md` na tři části, krátké plány větví, katalog modelů (Fable 5.2, Opus 5.5, Sonnet 5.5, Haiku 5.5; v `docs/plan.md` opravený už v A0). Navíc: katalog aktivit a pravidla pestrosti jako reference skillu `atlas-cesta`, rozpis aktivit jako povinná část plánu období ve skillu `atlas-obdobi`, pravidlo rytmu vět v `atlas-psani` (audit, nález 5). Model: Fable 5.2 · high.

## Fáze 4: středověk s rozpisem aktivit

Zapsáno v `docs/plany/stredovek.md` › Po auditu (rozpis aktivit celků 11 až 15 a pravidla pestrosti). `antika-dluh` zůstává v plánu období, kde je. Po souhrnné revizi středověku se změří, co období stálo, a rozhodne se hloubka období 4 až 8.

## Fáze 5: revize obsahu (později)

Do té doby se nic hotového nepřepisuje. Postřehy z autorova proklikávání i z auditu (rytmus vět, stejné konce úvodů, dlouhý poslední krok, aktivity do antiky) se zapisují do `docs/navraty.md`: kde, co, jedna věta. Fáze 5 pak: revize antiky i dalších období podle zápisníku, doplnění aktivit do antiky, zkouška se čtenáři (skill `atlas-zkouska`), zrušení `noindex`, závěrečná práce.

**Na co se při proklikávání dívat:** kde jsi přeskočil text, kde ses nudil, kterou aktivitu bys udělal znovu, kde jsi nevěděl, co máš dělat, co bylo na telefonu malé nebo pomalé, a kde sis řekl „tohle už tu bylo“.

## Kurikulum (14. 11. 2026)

Autor 14. 11. 2026 schválil plán `docs/plany/kurikulum.md` (vize jako nosný pilíř, pod ní Strategie 2030+, RVP G 2021 a ŠVP Gymnázia Třinec). Zvláštní zadání nemá; k fázím přidává:

- **Fáze 2, `herna-v1`:** karta **Do hodiny** (jedna otázka do dvojice a jedna pro třídu; komponenta, v dílně a jednou v antice jako přídavek, třeba u cesty 1), krátké **sebehodnocení** na konci cesty (co už umím, v čem si jistý nejsem; bez bodů, do deníku) a stránka **Argumentační klamy a manipulace** postavená na formátech Najdi slabé místo a Pravý, nebo podvržený?. Hotové texty cest se nepřepisují.
- **Fáze 3, `uklid-v1`:** sedm otázek kontroly kurikula jako reference skillů `atlas-cesta`, `atlas-obdobi` a `atlas-revize`; do tvaru plánu celku řádek kompetencí, společná aktivita, jádro a list pro učitele s Otázkami do hodiny.
- **Fáze 4:** každý celek od 11 projde kontrolou kurikula; návrh pro celky 11 až 15 je v `docs/plany/kurikulum.md` › Středověk. Po středověku větev `trida-v1`: cíl hodiny a jeho zhodnocení v přípravě hodiny, lístek z cesty pro učitele, hry pro dvojici a hlasování třídy.
- **Fáze 5:** antika podle kontroly kurikula a nálezů se zdrojem K v `docs/navraty.md`: jádro období 1 a 2, společná aktivita a karta Do hodiny v cestách, listy pro učitele k celkům 1 až 4, 9 a 10.

## Co rozhodnout

Prázdná odpověď znamená souhlas s doporučením. Autor 12. 11. 2026: „U otázek souhlasím, může to tak být.“

1. **Deník jako zápisník se sbírkou** (razítka, pahýly lístků, vystřižené citáty) už v K6? Doporučuji ano.
   Odpověď: souhlasím (12. 11. 2026)

2. **Kvíz Co ti zůstalo? a kartičky:** výsledek bez bodů, jen „víš“ a „zopakuj si“ s odkazem zpět? Doporučuji ano; zásada bez bodů za názory zůstává, tady jde o znalost.
   Odpověď: souhlasím (12. 11. 2026)

3. **Přídavky v antice při stavbě herny** (každý nový formát na jednom místě, nic se nepřepisuje)? Doporučuji ano.
   Odpověď: souhlasím (12. 11. 2026)

4. **Zvuk namluvíš sám?** Doporučuji ano, zkouška ve `film-0`. Když ne, zůstane zvuk na později.
   Odpověď: zvuk zatím nechat na později; možná ho namluvím, ale řešit až pak (12. 11. 2026)

5. **Odkazy na cizí videa** jako karta „Podívej se jinde“ (otevře se v novém okně, nic se nevkládá)? Doporučuji ne; raději vlastní scény.
   Odpověď: souhlasím s doporučením, tedy ne (12. 11. 2026)

6. **Klidný režim jako přepínač v záhlaví?** Doporučuji ano.
   Odpověď: souhlasím (12. 11. 2026)

7. **Tichá tečka u ikony Deník, když čeká Návrat?** Doporučuji ano. Jde proti rozhodnutí z 2. 10. (Návrat nabízí jen deník, jinde nic); bez ní ale Návrat uvidí jen ten, kdo deník otevře sám. Tady prázdná odpověď souhlas není.
   Odpověď: souhlasím, ano (12. 11. 2026)

## Zadání A0: zápis plánu do repozitáře

Hotovo 12. 11. 2026 (Opus 5.5 · medium). Zadání je v historii tohoto souboru v Projektu Claude a v gitu.
